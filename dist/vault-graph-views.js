var VaultGraphViews=(()=>{var cc=Object.defineProperty;var Np=Object.getOwnPropertyDescriptor;var Fp=Object.getOwnPropertyNames;var Dp=Object.prototype.hasOwnProperty;var Lp=(i,t)=>{for(var e in t)cc(i,e,{get:t[e],enumerable:!0})},kp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fp(t))!Dp.call(i,s)&&s!==e&&cc(i,s,{get:()=>t[s],enumerable:!(n=Np(t,s))||n.enumerable});return i};var Bp=i=>kp(cc({},"__esModule",{value:!0}),i);var zM={};Lp(zM,{RETIRED:()=>Up,VIEWS:()=>OM,bench:()=>Pp,check:()=>hc,checkInputs:()=>uc,mountViews:()=>VM});var yr={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},Op={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Vp={guide:"string",where:"string",notes:"array"},zp={ids:"array",level:"array",edges:"array",stats:"object"},Gp={lines:"array",stations:"array"};var je=i=>Array.isArray(i)?"array":i===null?"null":typeof i,fi=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))je(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${je(e[s])}`)};function hc(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(fi(t,"data",i,yr.top),t.length)return t;i.nodes[0]&&fi(t,"nodes[0]",i.nodes[0],yr.node),i.links[0]&&fi(t,"links[0]",i.links[0],yr.link),i.clusters[0]&&fi(t,"clusters[0]",i.clusters[0],yr.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var su=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function uc(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(je(r)!=="object")return[`data.strand should be object, is ${je(r)}`];if(fi(n,"data.strand",r,yr.strand),je(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${je(s.fold)}`);if(fi(n,"inputs.fold",s.fold,Op),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(je(s.web)!=="object")return n.concat(`inputs.web should be object, is ${je(s.web)}`);if(fi(n,"inputs.web",s.web,zp),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),su(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${je(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(je(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${je(s.subway)}`);if(fi(n,"inputs.subway",s.subway,Gp),je(s.subway.lines)!=="array"||je(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),su(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(je(s.scan)!=="object")return[`inputs.scan should be object, is ${je(s.scan)}`];fi(n,"inputs.scan",s.scan,Vp),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${je(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${je(s.night)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${je(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${je(s.selected)}`),n}var Hp=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"];function Bo(i){return Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:Hp},i||{})}var Ou=0,Xc=1,Vu=2;var $r=1,ja=2,Qs=3,ji=0,ze=1,Ae=2,Ai=0,Ks=1,qn=2,Jc=3,jc=4,zu=5;var fs=100,Gu=101,Hu=102,Wu=103,Zu=104,Yu=200,Xu=201,Ju=202,ju=203,qc=204,Qc=205,qu=206,Qu=207,Ku=208,$u=209,td=210,ed=211,nd=212,id=213,sd=214,da=0,fa=1,pa=2,Vs=3,ma=4,ga=5,xa=6,ya=7,to=0,rd=1,od=2,ri=0,eo=1,no=2,io=3,so=4,ps=5,ro=6,oo=7;var Kc=300,ms=301,$s=302,qa=303,Qa=304,zs=1e3,ni=1001,_a=1002,Xe=1003,ad=1004;var ao=1005;var Sn=1006,Ka=1007;var Ri=1008;var An=1009,$c=1010,th=1011,tr=1012,$a=1013,Qn=1014,Wn=1015,Ke=1016,tl=1017,el=1018,gs=1020,eh=35902,nh=35899,ih=1021,sh=1022,Kn=1023,Mi=1026,Ci=1027,nl=1028,il=1029,qi=1030,sl=1031;var rl=1033,lo=33776,co=33777,ho=33778,uo=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37488,pl=37489,fo=37490,ml=37491,gl=37808,xl=37809,yl=37810,_l=37811,Ml=37812,vl=37813,Sl=37814,bl=37815,wl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Il=36492,Pl=36494,Ul=36495,Nl=36283,Fl=36284,po=36285,Dl=36286;var Cr=2300,Ma=2301,ha=2302,Bc=2303,Oc=2400,Vc=2401,zc=2402;var ld=3200;var er=0,cd=1,Ii="",rn="srgb",Ir="srgb-linear",Pr="linear",Ee="srgb";var ua=7680;var hd=519,ud=512,dd=513,fd=514,rh=515,pd=516,md=517,oh=518,ah=519,gd=35044;var lh="300 es",Vn=2e3,Gs=2001;function Wp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=Ur("canvas");return i.style.display="block",i}var ru={},Hs=null;function ch(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=yd(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=yd(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tr(...i){let t=i.join(" ");t in ru||(ru[t]=!0,oe(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Md={[da]:da,[pa]:xa,[ma]:ma,[Vs]:ga,[fa]:fa,[xa]:pa,[ya]:ya,[ga]:Vs},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,va=180/Math.PI;function mo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Yp(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function vd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(i,t){if(t.constructor===Float32Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jp(i,t){if(t.constructor===Float32Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],m=r[o+0],g=r[o+1],u=r[o+2],M=r[o+3];if(d!==M||l!==m||h!==g||c!==u){let x=l*m+h*g+c*u+d*M;x<0&&(m=-m,g=-g,u=-u,M=-M,x=-x);let f=1-a;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);f=Math.sin(f*y)/S,a=Math.sin(a*y)/S,l=l*f+m*a,h=h*f+g*a,c=c*f+u*a,d=d*f+M*a}else{l=l*f+m*a,h=h*f+g*a,c=c*f+u*a,d=d*f+M*a;let y=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=y,h*=y,c*=y,d*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[o],m=r[o+1],g=r[o+2],u=r[o+3];return t[e]=a*u+c*d+l*g-h*m,t[e+1]=l*u+c*m+h*d-a*g,t[e+2]=h*u+c*g+a*m-l*d,t[e+3]=c*u-a*d-l*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),d=a(r/2),m=l(n/2),g=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=m*c*d+h*g*u,this._y=h*g*d-m*c*u,this._z=h*c*u+m*g*d,this._w=h*c*d-m*g*u;break;case"YXZ":this._x=m*c*d+h*g*u,this._y=h*g*d-m*c*u,this._z=h*c*u-m*g*d,this._w=h*c*d+m*g*u;break;case"ZXY":this._x=m*c*d-h*g*u,this._y=h*g*d+m*c*u,this._z=h*c*u+m*g*d,this._w=h*c*d-m*g*u;break;case"ZYX":this._x=m*c*d-h*g*u,this._y=h*g*d+m*c*u,this._z=h*c*u-m*g*d,this._w=h*c*d+m*g*u;break;case"YZX":this._x=m*c*d+h*g*u,this._y=h*g*d+m*c*u,this._z=h*c*u-m*g*d,this._w=h*c*d-m*g*u;break;case"XZY":this._x=m*c*d-h*g*u,this._y=h*g*d-m*c*u,this._z=h*c*u+m*g*d,this._w=h*c*d+m*g*u;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10],m=n+a+d;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(c-l)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(c-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+c)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(l+c)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new H,ou=new Je,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],m=n[2],g=n[5],u=n[8],M=s[0],x=s[3],f=s[6],y=s[1],S=s[4],_=s[7],E=s[2],w=s[5],p=s[8];return r[0]=o*M+a*y+l*E,r[3]=o*x+a*S+l*w,r[6]=o*f+a*_+l*p,r[1]=h*M+c*y+d*E,r[4]=h*x+c*S+d*w,r[7]=h*f+c*_+d*p,r[2]=m*M+g*y+u*E,r[5]=m*x+g*S+u*w,r[8]=m*f+g*_+u*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=c*o-a*h,m=a*l-c*r,g=h*r-o*l,u=e*d+n*m+s*g;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/u;return t[0]=d*M,t[1]=(s*h-c*n)*M,t[2]=(a*n-s*o)*M,t[3]=m*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*l-h*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new ue,au=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:au,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ge=jp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Ur("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=mo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Qp=0,xc=new H,bn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=Sn,o=Ri,a=Kn,l=An,h=i.DEFAULT_ANISOTROPY,c=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=mo(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Kc;bn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],m=l[1],g=l[5],u=l[9],M=l[2],x=l[6],f=l[10];if(Math.abs(c-m)<.01&&Math.abs(d-M)<.01&&Math.abs(u-x)<.01){if(Math.abs(c+m)<.1&&Math.abs(d+M)<.1&&Math.abs(u+x)<.1&&Math.abs(h+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,_=(g+1)/2,E=(f+1)/2,w=(c+m)/4,p=(d+M)/4,b=(u+x)/4;return S>_&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=p/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-u)*(x-u)+(d-M)*(d-M)+(m-c)*(m-c));return Math.abs(y)<.001&&(y=1),this.x=(x-u)/y,this.y=(d-M)/y,this.z=(m-c)/y,this.w=Math.acos((h+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,d,m,g,u,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,d,m,g,u,M,x)}set(t,e,n,s,r,o,a,l,h,c,d,m,g,u,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=m,f[3]=g,f[7]=u,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=o*c,g=o*d,u=a*c,M=a*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=g+u*h,e[5]=m-M*h,e[9]=-a*l,e[2]=M-m*h,e[6]=u+g*h,e[10]=o*l}else if(t.order==="YXZ"){let m=l*c,g=l*d,u=h*c,M=h*d;e[0]=m+M*a,e[4]=u*a-g,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=g*a-u,e[6]=M+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*c,g=l*d,u=h*c,M=h*d;e[0]=m-M*a,e[4]=-o*d,e[8]=u+g*a,e[1]=g+u*a,e[5]=o*c,e[9]=M-m*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*c,g=o*d,u=a*c,M=a*d;e[0]=l*c,e[4]=u*h-g,e[8]=m*h+M,e[1]=l*d,e[5]=M*h+m,e[9]=g*h-u,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,g=o*h,u=a*l,M=a*h;e[0]=l*c,e[4]=M-m*d,e[8]=u*d+g,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=g*d+u,e[10]=m-M*d}else if(t.order==="XZY"){let m=o*l,g=o*h,u=a*l,M=a*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=m*d+M,e[5]=o*c,e[9]=g*d-u,e[2]=u*d-g,e[6]=a*c,e[10]=M*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,$p)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Li.crossVectors(n,Cn),Li.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Li.crossVectors(n,Cn)),Li.normalize(),Oo.crossVectors(Cn,Li),s[0]=Li.x,s[4]=Oo.x,s[8]=Cn.x,s[1]=Li.y,s[5]=Oo.y,s[9]=Cn.y,s[2]=Li.z,s[6]=Oo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],m=n[9],g=n[13],u=n[2],M=n[6],x=n[10],f=n[14],y=n[3],S=n[7],_=n[11],E=n[15],w=s[0],p=s[4],b=s[8],R=s[12],T=s[1],D=s[5],F=s[9],V=s[13],A=s[2],B=s[6],G=s[10],Y=s[14],z=s[3],j=s[7],nt=s[11],st=s[15];return r[0]=o*w+a*T+l*A+h*z,r[4]=o*p+a*D+l*B+h*j,r[8]=o*b+a*F+l*G+h*nt,r[12]=o*R+a*V+l*Y+h*st,r[1]=c*w+d*T+m*A+g*z,r[5]=c*p+d*D+m*B+g*j,r[9]=c*b+d*F+m*G+g*nt,r[13]=c*R+d*V+m*Y+g*st,r[2]=u*w+M*T+x*A+f*z,r[6]=u*p+M*D+x*B+f*j,r[10]=u*b+M*F+x*G+f*nt,r[14]=u*R+M*V+x*Y+f*st,r[3]=y*w+S*T+_*A+E*z,r[7]=y*p+S*D+_*B+E*j,r[11]=y*b+S*F+_*G+E*nt,r[15]=y*R+S*V+_*Y+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],d=t[6],m=t[10],g=t[14],u=t[3],M=t[7],x=t[11],f=t[15],y=l*g-h*m,S=a*g-h*d,_=a*m-l*d,E=o*g-h*c,w=o*m-l*c,p=o*d-a*c;return e*(M*y-x*S+f*_)-n*(u*y-x*E+f*w)+s*(u*S-M*E+f*p)-r*(u*_-M*w+x*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=t[9],m=t[10],g=t[11],u=t[12],M=t[13],x=t[14],f=t[15],y=e*a-n*o,S=e*l-s*o,_=e*h-r*o,E=n*l-s*a,w=n*h-r*a,p=s*h-r*l,b=c*M-d*u,R=c*x-m*u,T=c*f-g*u,D=d*x-m*M,F=d*f-g*M,V=m*f-g*x,A=y*V-S*F+_*D+E*T-w*R+p*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return t[0]=(a*V-l*F+h*D)*B,t[1]=(s*F-n*V-r*D)*B,t[2]=(M*p-x*w+f*E)*B,t[3]=(m*w-d*p-g*E)*B,t[4]=(l*T-o*V-h*R)*B,t[5]=(e*V-s*T+r*R)*B,t[6]=(x*_-u*p-f*S)*B,t[7]=(c*p-m*_+g*S)*B,t[8]=(o*F-a*T+h*b)*B,t[9]=(n*T-e*F-r*b)*B,t[10]=(u*w-M*_+f*y)*B,t[11]=(d*_-c*w-g*y)*B,t[12]=(a*R-o*D-l*b)*B,t[13]=(e*D-n*R+s*b)*B,t[14]=(M*S-u*E-x*y)*B,t[15]=(c*E-d*S+m*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,d=a+a,m=r*h,g=r*c,u=r*d,M=o*c,x=o*d,f=a*d,y=l*h,S=l*c,_=l*d,E=n.x,w=n.y,p=n.z;return s[0]=(1-(M+f))*E,s[1]=(g+_)*E,s[2]=(u-S)*E,s[3]=0,s[4]=(g-_)*w,s[5]=(1-(m+f))*w,s[6]=(x+y)*w,s[7]=0,s[8]=(u+S)*p,s[9]=(x-y)*p,s[10]=(1-(m+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let h=1/o,c=1/a,d=1/l;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=c,Yn.elements[5]*=c,Yn.elements[6]*=c,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),u,M;if(l)u=r/(o-r),M=o*r/(o-r);else if(a===Vn)u=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Gs)u=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=d,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-s),m=-(e+t)/(e-t),g=-(n+s)/(n-s),u,M;if(l)u=1/(o-r),M=o/(o-r);else if(a===Vn)u=-2/(o-r),M=-(o+r)/(o-r);else if(a===Gs)u=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=d,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=u,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new H,Yn=new ie,Kp=new H(0,0,0),$p=new H(1,1,1),Li=new H,Oo=new H,Cn=new H,cu=new ie,hu=new Je,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,g),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tm=0,uu=new H,As=new Je,pi=new ie,Vo=new H,_r=new H,em=new H,nm=new Je,du=new H(1,0,0),fu=new H(0,1,0),pu=new H(0,0,1),mu={type:"added"},im={type:"removed"},Rs={type:"childadded",child:null},yc={type:"childremoved",child:null},hn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new wn,n=new Je,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new ue}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(_r,Vo,this.up):pi.lookAt(Vo,_r,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(pi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),m=o(t.skeletons),g=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new H(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(h,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=c.position.distanceTo(d.position),g=.02,u=.005;h.inputState.pinching&&m>g+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},zo={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Yp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ge.workingToColorSpace(gn.copy(this),t),Math.round(_e(gn.r*255,0,255))*65536+Math.round(_e(gn.g*255,0,255))*256+Math.round(_e(gn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=rn){ge.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(zo);let n=fc(ki.h,zo.h,e),s=fc(ki.s,zo.s,e),r=fc(ki.l,zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new It;It.NAMES=Sd;var Dr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new H,mi=new H,Mc=new H,gi=new H,Cs=new H,Is=new H,gu=new H,vc=new H,Sc=new H,bc=new H,wc=new Be,Ec=new Be,Tc=new Be,zi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Mc.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(mi),l=Xn.dot(Mc),h=mi.dot(mi),c=mi.dot(Mc),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,g=(h*l-a*c)*m,u=(o*c-a*l)*m;return r.set(1-g-u,u,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Is.subVectors(r,n),vc.subVectors(t,n);let l=Cs.dot(vc),h=Is.dot(vc);if(l<=0&&h<=0)return e.copy(n);Sc.subVectors(t,s);let c=Cs.dot(Sc),d=Is.dot(Sc);if(c>=0&&d<=c)return e.copy(s);let m=l*d-c*h;if(m<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Cs,o);bc.subVectors(t,r);let g=Cs.dot(bc),u=Is.dot(bc);if(u>=0&&g<=u)return e.copy(r);let M=g*h-l*u;if(M<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(n).addScaledVector(Is,a);let x=c*u-g*d;if(x<=0&&d-c>=0&&g-u>=0)return gu.subVectors(r,s),a=(d-c)/(d-c+(g-u)),e.copy(s).addScaledVector(gu,a);let f=1/(x+M+m);return o=M*f,a=m*f,e.copy(n).addScaledVector(Cs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),Ho.subVectors(this.max,Mr),Ps.subVectors(t.a,Mr),Us.subVectors(t.b,Mr),Ns.subVectors(t.c,Mr),Bi.subVectors(Us,Ps),Oi.subVectors(Ns,Us),ss.subVectors(Ps,Ns);let e=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!Ac(e,Ps,Us,Ns,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Ps,Us,Ns,Ho))?!1:(Wo.crossVectors(Bi,Oi),e=[Wo.x,Wo.y,Wo.z],Ac(e,Ps,Us,Ns,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,Go=new zn,Ps=new H,Us=new H,Ns=new H,Bi=new H,Oi=new H,ss=new H,Mr=new H,Ho=new H,Wo=new H,rs=new H;function Ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rs.fromArray(i,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),h=e.dot(rs),c=n.dot(rs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Ye=new H,Zo=new zt,rm=0,Pn=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jp(t,this.array)}};var Lr=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kr=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},om=new zn,vr=new H,Rc=new H,si=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):om.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Rc)),this.expandByPoint(vr.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},am=0,On=new ie,Cc=new hn,Fs=new H,In=new zn,Sr=new zn,sn=new H,me=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wp(t)?kr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(In.min,Sr.min),In.expandByPoint(sn),sn.addVectors(In.max,Sr.max),In.expandByPoint(sn)):(In.expandByPoint(Sr.min),In.expandByPoint(Sr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)sn.fromBufferAttribute(a,h),l&&(Fs.fromBufferAttribute(t,h),sn.add(Fs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new H,l[R]=new H;let c=new H,d=new H,m=new H,g=new zt,u=new zt,M=new zt,x=new H,f=new H;function y(R,T,D){h[R]=h[T]=h[D]=1,c.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),m.fromBufferAttribute(n,D),g.fromBufferAttribute(r,R),u.fromBufferAttribute(r,T),M.fromBufferAttribute(r,D),d.sub(c),m.sub(c),u.sub(g),M.sub(g);let F=1/(u.x*M.y-M.x*u.y);isFinite(F)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(m,-u.y).multiplyScalar(F),f.copy(m).multiplyScalar(u.x).addScaledVector(d,-M.x).multiplyScalar(F),a[R].add(x),a[T].add(x),a[D].add(x),l[R].add(f),l[T].add(f),l[D].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,T=S.length;R<T;++R){let D=S[R],F=D.start,V=D.count;for(let A=F,B=F+V;A<B;A+=3)y(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new H,E=new H,w=new H,p=new H;function b(R){w.fromBufferAttribute(s,R),p.copy(w);let T=a[R];_.copy(T),_.sub(w.multiplyScalar(w.dot(T))).normalize(),E.crossVectors(p,T);let F=E.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,F)}for(let R=0,T=n.count;R<T;++R)h[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,h=new H,c=new H,d=new H;if(t)for(let m=0,g=t.count;m<g;m+=3){let u=t.getX(m+0),M=t.getX(m+1),x=t.getX(m+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),a.add(c),l.add(c),h.add(c),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,d=a.normalized,m=new h.constructor(l.length*c),g=0,u=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*c;for(let f=0;f<c;f++)m[u++]=h[g++]}return new Pn(m,c,d)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let m=h[c],g=t(m,n);l.push(g)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,m=h.length;d<m;d++){let g=h[d];c.push(g.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let m=0,g=d.length;m<g;m++)c.push(d[m].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new H,lm=new H,cm=new ue,jn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hm=0,Gn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=Ks,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Qc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new H,Pc=new H,Yo=new H,Xo=new H,Ys=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=Xo.dot(this.direction),l=-Xo.dot(Yo),h=Xo.lengthSq(),c=Math.abs(1-o*o),d,m,g,u;if(c>0)if(d=o*l-a,m=o*a-l,u=r*c,d>=0)if(m>=-u)if(m<=u){let M=1/c;d*=M,m*=M,g=d*(d+o*m+2*a)+m*(o*d+m+2*l)+h}else m=r,d=Math.max(0,-(o*m+a)),g=-d*d+m*(m+2*l)+h;else m=-r,d=Math.max(0,-(o*m+a)),g=-d*d+m*(m+2*l)+h;else m<=-u?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+m*(m+2*l)+h):m<=u?(d=0,m=Math.min(Math.max(-r,-l),r),g=m*(m+2*l)+h):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+m*(m+2*l)+h);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),g=-d*d+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(Yo,m),g}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),c>=0?(r=(t.min.y-m.y)*c,o=(t.max.y-m.y)*c):(r=(t.max.y-m.y)*c,o=(t.min.y-m.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,d=t.x-o.x,m=t.y-o.y,g=t.z-o.z,u=e.x-o.x,M=e.y-o.y,x=e.z-o.z,f=n.x-o.x,y=n.y-o.y,S=n.z-o.z,_=Math.abs(l),E=Math.abs(h),w=Math.abs(c),p,b,R,T,D,F,V,A,B,G,Y,z;if(_>=E&&_>=w?(R=l,F=d,B=u,z=f,l>=0?(p=h,b=c,T=m,D=g,V=M,A=x,G=y,Y=S):(p=c,b=h,T=g,D=m,V=x,A=M,G=S,Y=y)):E>=w?(R=h,F=m,B=M,z=y,h>=0?(p=c,b=l,T=g,D=d,V=x,A=u,G=S,Y=f):(p=l,b=c,T=d,D=g,V=u,A=x,G=f,Y=S)):(R=c,F=g,B=x,z=S,c>=0?(p=l,b=h,T=d,D=m,V=u,A=M,G=f,Y=y):(p=h,b=l,T=m,D=d,V=M,A=u,G=y,Y=f)),R===0)return null;let j=p/R,nt=b/R,st=1/R,q=T-j*F,J=D-nt*F,X=V-j*B,P=A-nt*B,O=G-j*z,ht=Y-nt*z,ut=O*P-ht*X,xt=q*ht-J*O,Mt=X*J-P*q;if(s){if(ut<0||xt<0||Mt<0)return null}else if((ut<0||xt<0||Mt<0)&&(ut>0||xt>0||Mt>0))return null;let wt=ut+xt+Mt;if(wt===0)return null;let Dt=st*(ut*F+xt*B+Mt*z);return(wt>0?Dt<0:Dt>0)?null:this.at(Dt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new ie,os=new Ys,Jo=new si,yu=new H,jo=new H,qo=new H,Qo=new H,Uc=new H,Ko=new H,_u=new H,$o=new H,ce=class extends hn{constructor(t=new me,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(Uc.fromBufferAttribute(d,t),o?Ko.addScaledVector(Uc,c):Ko.addScaledVector(Uc.sub(e),c))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Jo.containsPoint(os.origin)===!1&&(os.intersectSphere(Jo,yu)===null||os.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(xu.copy(r).invert(),os.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,m=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,M=m.length;u<M;u++){let x=m[u],f=o[x.materialIndex],y=Math.max(x.start,g.start),S=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let _=y,E=S;_<E;_+=3){let w=a.getX(_),p=a.getX(_+1),b=a.getX(_+2);s=ta(this,f,t,n,h,c,d,w,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let u=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let x=u,f=M;x<f;x+=3){let y=a.getX(x),S=a.getX(x+1),_=a.getX(x+2);s=ta(this,o,t,n,h,c,d,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,M=m.length;u<M;u++){let x=m[u],f=o[x.materialIndex],y=Math.max(x.start,g.start),S=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let _=y,E=S;_<E;_+=3){let w=_,p=_+1,b=_+2;s=ta(this,f,t,n,h,c,d,w,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let u=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let x=u,f=M;x<f;x+=3){let y=x,S=x+1,_=x+2;s=ta(this,o,t,n,h,c,d,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function um(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ji,a),l===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo($o);return h<e.near||h>e.far?null:{distance:h,point:$o.clone(),object:i}}function ta(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,jo),i.getVertexPosition(l,qo),i.getVertexPosition(h,Qo);let c=um(i,t,e,n,jo,qo,Qo,_u);if(c){let d=new H;zi.getBarycoord(_u,jo,qo,Qo,d),s&&(c.uv=zi.getInterpolatedAttribute(s,a,l,h,d,new zt)),r&&(c.uv1=zi.getInterpolatedAttribute(r,a,l,h,d,new zt)),o&&(c.normal=zi.getInterpolatedAttribute(o,a,l,h,d,new H),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let m={a,b:l,c:h,normal:new H,materialIndex:0};zi.getNormal(jo,qo,Qo,m.normal),c.face=m,c.barycoord=d}return c}var Br=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Xe,c=Xe,d,m){super(null,o,a,l,h,c,s,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new ie,Mu=new ie,ea=[],vu=new zn,dm=new ie,br=new ce,wr=new si,fe=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),vu.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),wr.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Mu.multiplyMatrices(n,Ds),br.matrixWorld=Mu,br.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,nl,Wn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new si,fm=new zt(.5,.5),na=new H,Gi=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],d=r[5],m=r[6],g=r[7],u=r[8],M=r[9],x=r[10],f=r[11],y=r[12],S=r[13],_=r[14],E=r[15];if(s[0].setComponents(h-o,g-c,f-u,E-y).normalize(),s[1].setComponents(h+o,g+c,f+u,E+y).normalize(),s[2].setComponents(h+a,g+d,f+M,E+S).normalize(),s[3].setComponents(h-a,g-d,f-M,E-S).normalize(),n)s[4].setComponents(l,m,x,_).normalize(),s[5].setComponents(h-l,g-m,f-x,E-_).normalize();else if(s[4].setComponents(h-l,g-m,f-x,E-_).normalize(),e===Vn)s[5].setComponents(h+l,g+m,f+x,E+_).normalize();else if(e===Gs)s[5].setComponents(l,m,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=fm.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new ie,Ea=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qe=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ta=new H,Aa=new H,bu=new ie,Er=new Ys,ia=new si,Nc=new H,wu=new H,Vr=class extends hn{constructor(t=new me,e=new Qe){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s-1),Aa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new Jt(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;bu.copy(s).invert(),Er.copy(t.ray).applyMatrix4(bu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,m=n.attributes.position;if(c!==null){let g=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let M=g,x=u-1;M<x;M+=h){let f=c.getX(M),y=c.getX(M+1),S=sa(this,t,Er,l,f,y,M);S&&e.push(S)}if(this.isLineLoop){let M=c.getX(u-1),x=c.getX(g),f=sa(this,t,Er,l,M,x,u-1);f&&e.push(f)}}else{let g=Math.max(0,o.start),u=Math.min(m.count,o.start+o.count);for(let M=g,x=u-1;M<x;M+=h){let f=sa(this,t,Er,l,M,M+1,M);f&&e.push(f)}if(this.isLineLoop){let M=sa(this,t,Er,l,u-1,g,u-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ta.fromBufferAttribute(a,s),Aa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ta,Aa,Nc,wu)>n)return;Nc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Nc);if(!(h<t.near||h>t.far))return{distance:h,point:wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Eu=new H,Tu=new H,un=class extends Vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eu.fromBufferAttribute(e,s),Tu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eu.distanceTo(Tu);t.setAttribute("lineDistance",new Jt(n,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends Vr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Au=new ie,Gc=new Ys,ra=new si,oa=new H,cs=class extends hn{constructor(t=new me,e=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Au.copy(s).invert(),Gc.copy(t.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let u=m,M=g;u<M;u++){let x=h.getX(u);oa.fromBufferAttribute(d,x),Ru(oa,x,l,s,t,e,this)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let u=m,M=g;u<M;u++)oa.fromBufferAttribute(d,u),Ru(oa,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ru(i,t,e,n,s,r,o){let a=Gc.distanceSqToPoint(i);if(a<e){let l=new H;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gr=class extends bn{constructor(t=[],e=ms,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vi=class extends bn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends bn{constructor(t,e,n=Qn,s,r,o,a=Xe,l=Xe,h,c=Mi,d=1){if(c!==Mi&&c!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends Si{constructor(t,e=Qn,n=ms,s,r,o=Xe,a=Xe,l,h=Mi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],m=0,g=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(d,2));function u(M,x,f,y,S,_,E,w,p,b,R){let T=_/p,D=E/b,F=_/2,V=E/2,A=w/2,B=p+1,G=b+1,Y=0,z=0,j=new H;for(let nt=0;nt<G;nt++){let st=nt*D-V;for(let q=0;q<B;q++){let J=q*T-F;j[M]=J*y,j[x]=st*S,j[f]=A,h.push(j.x,j.y,j.z),j[M]=0,j[x]=0,j[f]=w>0?1:-1,c.push(j.x,j.y,j.z),d.push(q/p),d.push(1-nt/b),Y+=1}}for(let nt=0;nt<b;nt++)for(let st=0;st<p;st++){let q=m+st+B*nt,J=m+st+B*(nt+1),X=m+(st+1)+B*(nt+1),P=m+(st+1)+B*nt;l.push(q,J,P),l.push(J,X,P),z+=6}a.addGroup(g,z,R),g+=z,m+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bi=class i extends me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new H,c=new zt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,m=3;d<=e;d++,m+=3){let g=n+d/e*s;h.x=t*Math.cos(g),h.y=t*Math.sin(g),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[m]/t+1)/2,c.y=(o[m+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],m=[],g=[],u=0,M=[],x=n/2,f=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(m,3)),this.setAttribute("uv",new Jt(g,2));function y(){let _=new H,E=new H,w=0,p=(e-t)/n;for(let b=0;b<=r;b++){let R=[],T=b/r,D=T*(e-t)+t;for(let F=0;F<=s;F++){let V=F/s,A=V*l+a,B=Math.sin(A),G=Math.cos(A);E.x=D*B,E.y=-T*n+x,E.z=D*G,d.push(E.x,E.y,E.z),_.set(B,p,G).normalize(),m.push(_.x,_.y,_.z),g.push(V,1-T),R.push(u++)}M.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let T=M[R][b],D=M[R+1][b],F=M[R+1][b+1],V=M[R][b+1];(t>0||R!==0)&&(c.push(T,D,V),w+=3),(e>0||R!==r-1)&&(c.push(D,F,V),w+=3)}h.addGroup(f,w,0),f+=w}function S(_){let E=u,w=new zt,p=new H,b=0,R=_===!0?t:e,T=_===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,x*T,0),m.push(0,T,0),g.push(.5,.5),u++;let D=u;for(let F=0;F<=s;F++){let A=F/s*l+a,B=Math.cos(A),G=Math.sin(A);p.x=R*G,p.y=x*T,p.z=R*B,d.push(p.x,p.y,p.z),m.push(0,T,0),w.x=B*.5+.5,w.y=G*.5*T+.5,g.push(w.x,w.y),u++}for(let F=0;F<s;F++){let V=E+F,A=D+F;_===!0?c.push(A,A+1,V):c.push(A+1,A,V),b+=3}h.addGroup(f,b,_===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class i extends me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new H,_=new H,E=new H;for(let w=0;w<e.length;w+=3)g(e[w+0],S),g(e[w+1],_),g(e[w+2],E),l(S,_,E,y)}function l(y,S,_,E){let w=E+1,p=[];for(let b=0;b<=w;b++){p[b]=[];let R=y.clone().lerp(_,b/w),T=S.clone().lerp(_,b/w),D=w-b;for(let F=0;F<=D;F++)F===0&&b===w?p[b][F]=R:p[b][F]=R.clone().lerp(T,F/D)}for(let b=0;b<w;b++)for(let R=0;R<2*(w-b)-1;R++){let T=Math.floor(R/2);R%2===0?(m(p[b][T+1]),m(p[b+1][T]),m(p[b][T])):(m(p[b][T+1]),m(p[b+1][T+1]),m(p[b+1][T]))}}function h(y){let S=new H;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function c(){let y=new H;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let _=x(y)/2/Math.PI+.5,E=f(y)/Math.PI+.5;o.push(_,1-E)}u(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],E=o[y+4],w=Math.max(S,_,E),p=Math.min(S,_,E);w>.9&&p<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function m(y){r.push(y.x,y.y,y.z)}function g(y,S){let _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function u(){let y=new H,S=new H,_=new H,E=new H,w=new zt,p=new zt,b=new zt;for(let R=0,T=0;R<r.length;R+=9,T+=6){y.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),w.set(o[T+0],o[T+1]),p.set(o[T+2],o[T+3]),b.set(o[T+4],o[T+5]),E.copy(y).add(S).add(_).divideScalar(3);let D=x(E);M(w,T+0,y,D),M(p,T+2,S,D),M(b,T+4,_,D)}}function M(y,S,_,E){E<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=E/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],m=n[s+1]-c,g=(o-c)/m;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new ie;for(let g=0;g<=t;g++){let u=g/t;s[g]=this.getTangentAt(u,new H)}r[0]=new H,o[0]=new H;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),m<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(_e(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,u))}o[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(_e(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(g=-g);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],g*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,g=h-this.aY;l=m*c-g*d+this.aX,h=m*d+g*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends Zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let m=(o-r)/h-(a-r)/(h+c)+(a-o)/c,g=(a-o)/c-(l-o)/(c+d)+(l-a)/d;m*=c,g*=c,s(o,a,m,g)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Cu=new H,Iu=new H,Fc=new uh,Dc=new uh,Lc=new uh,Xs=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),h=Iu);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,u=Math.pow(h.distanceToSquared(d),g),M=Math.pow(d.distanceToSquared(m),g),x=Math.pow(m.distanceToSquared(c),g);M<1e-4&&(M=1),u<1e-4&&(u=M),x<1e-4&&(x=M),Fc.initNonuniformCatmullRom(h.x,d.x,m.x,c.x,u,M,x),Dc.initNonuniformCatmullRom(h.y,d.y,m.y,c.y,u,M,x),Lc.initNonuniformCatmullRom(h.z,d.z,m.z,c.z,u,M,x)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(h.x,d.x,m.x,c.x,this.tension),Dc.initCatmullRom(h.y,d.y,m.y,c.y,this.tension),Lc.initCatmullRom(h.z,d.z,m.z,c.z,this.tension));return n.set(Fc.calc(l),Dc.calc(l),Lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function pm(i,t){let e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function Ar(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function xm(i,t){let e=1-i;return e*e*e*t}function ym(i,t){let e=1-i;return 3*e*e*i*t}function _m(i,t){return 3*(1-i)*i*i*t}function Mm(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return xm(i,t)+ym(i,e)+_m(i,n)+Mm(i,s)}var Ia=class extends Hn{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends Hn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Hn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Hn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Hn{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends Hn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,s.x,r.x,o.x),Ar(t,s.y,r.y,o.y),Ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,l.x,h.x,c.x,d.x),Pu(a,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},vm=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Xs,CubicBezierCurve:Ia,CubicBezierCurve3:Pa,EllipseCurve:Zr,LineCurve:Ua,LineCurve3:Na,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:wi,SplineCurve:Da});var Ei=class i extends Ra{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ti=class i extends me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,d=t/a,m=e/l,g=[],u=[],M=[],x=[];for(let f=0;f<c;f++){let y=f*m-o;for(let S=0;S<h;S++){let _=S*d-r;u.push(_,-y,0),M.push(0,0,1),x.push(S/a),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let S=y+h*f,_=y+h*(f+1),E=y+1+h*(f+1),w=y+1+h*f;g.push(S,_,w),g.push(_,E,w)}this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(M,3)),this.setAttribute("uv",new Jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class i extends me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],d=t,m=(e-t)/s,g=new H,u=new zt;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;g.x=d*Math.cos(f),g.y=d*Math.sin(f),l.push(g.x,g.y,g.z),h.push(0,0,1),u.x=(g.x/e+1)/2,u.y=(g.y/e+1)/2,c.push(u.x,u.y)}d+=m}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let y=f+x,S=y,_=y+n+1,E=y+n+2,w=y+1;a.push(S,_,w),a.push(_,E,w)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xe=class i extends me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new H,m=new H,g=[],u=[],M=[],x=[];for(let f=0;f<=n;f++){let y=[],S=f/n,_=o+S*a,E=t*Math.cos(_),w=Math.sqrt(t*t-E*E),p=0;f===0&&o===0?p=.5/e:f===n&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let R=b/e,T=s+R*r;d.x=-w*Math.cos(T),d.y=E,d.z=w*Math.sin(T),u.push(d.x,d.y,d.z),m.copy(d).normalize(),M.push(m.x,m.y,m.z),x.push(R+p,1-S),y.push(h++)}c.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let S=c[f][y+1],_=c[f][y],E=c[f+1][y],w=c[f+1][y+1];(f!==0||o>0)&&g.push(S,_,w),(f!==n-1||l<Math.PI)&&g.push(_,E,w)}this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(M,3)),this.setAttribute("uv",new Jt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Un=class i extends me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],m=new H,g=new H,u=new H;for(let M=0;M<=n;M++){let x=o+M/n*a;for(let f=0;f<=s;f++){let y=f/s*r;g.x=(t+e*Math.cos(x))*Math.cos(y),g.y=(t+e*Math.cos(x))*Math.sin(y),g.z=e*Math.sin(x),h.push(g.x,g.y,g.z),m.x=t*Math.cos(y),m.y=t*Math.sin(y),u.subVectors(g,m).normalize(),c.push(u.x,u.y,u.z),d.push(f/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){let f=(s+1)*M+x-1,y=(s+1)*(M-1)+x-1,S=(s+1)*(M-1)+x,_=(s+1)*M+x;l.push(f,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Zi=class i extends me{constructor(t=new wi(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,h=new zt,c=new H,d=[],m=[],g=[],u=[];M(),this.setIndex(u),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(m,3)),this.setAttribute("uv",new Jt(g,2));function M(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),y(),f()}function x(S){c=t.getPointAt(S/e,c);let _=o.normals[S],E=o.binormals[S];for(let w=0;w<=s;w++){let p=w/s*Math.PI*2,b=Math.sin(p),R=-Math.cos(p);l.x=R*_.x+b*E.x,l.y=R*_.y+b*E.y,l.z=R*_.z+b*E.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let E=(s+1)*(S-1)+(_-1),w=(s+1)*S+(_-1),p=(s+1)*S+_,b=(s+1)*(S-1)+_;u.push(E,w,b),u.push(w,p,b)}}function y(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)h.x=S/e,h.y=_/s,g.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new vm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Pi={clone:xs,merge:yn},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Js=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=er,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dn=class extends Gn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=er,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var us=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=er,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,a=2*e-n;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=t,l=2*n-e;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,g=this._weightNext,u=(n-e)/(s-e),M=u*u,x=M*u,f=-m*x+2*m*M-m*u,y=(1+m)*x+(-1.5-2*m)*M+(-.5+m)*u+1,S=(-1-g)*x+(1.5+g)*M+.5*u,_=g*x-g*M;for(let E=0;E!==a;++E)r[E]=f*o[c+E]+y*o[h+E]+S*o[l+E]+_*o[d+E];return r}},Oa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),d=1-c;for(let m=0;m!==a;++m)r[m]=o[h+m]*d+o[l+m]*c;return r}},Va=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let u=(n-e)/(s-e),M=1-u;for(let x=0;x!==a;++x)r[x]=o[h+x]*M+o[l+x]*u;return r}let m=a*2,g=t-1;for(let u=0;u!==a;++u){let M=o[h+u],x=o[l+u],f=g*m+u*2,y=d[f],S=d[f+1],_=t*m+u*2,E=c[_],w=c[_+1],p=Tm(n,e,y,E,s);r[u]=bd(p,M,S,w,x)}return r}};function bd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Em(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Tm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=bd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Em(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),aa(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;aa(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;aa(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){he("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){he("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zp(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){he("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let d=a*n,m=d-n,g=d+n;for(let u=0;u!==n;++u){let M=e[d+u];if(M!==e[m+u]||M!==e[g+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,m=o*n;for(let g=0;g!==n;++g)e[m+g]=e[d+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Ma;var Xi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Cr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var Ha=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Je.slerpFlat(r,0,o,h-a,o,h,l);return r}},Yr=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Cr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,m=h.length;d<m;d+=2){let g=h[d],u=h[d+1];if(g.global&&(g.lastIndex=0),g.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new Ya,Xa=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var kc=new ie,Du=new H,Lu=new H,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},la=new H,ca=new Je,ei=new H,Jr=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(la,ca,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new H,ku=new zt,Bu=new zt,xn=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Bu),e.subVectors(Bu,ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hc=class extends Xr{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ds=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends Xr{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Qr=class extends js{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ks=-90,Bs=1,qs=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(ks,Bs,t,e);s.layers=this.layers,this.add(s);let r=new xn(ks,Bs,t,e);r.layers=this.layers,this.add(r);let o=new xn(ks,Bs,t,e);o.layers=this.layers,this.add(o);let a=new xn(ks,Bs,t,e);a.layers=this.layers,this.add(a);let l=new xn(ks,Bs,t,e);l.layers=this.layers,this.add(l);let h=new xn(ks,Bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,m,g),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ja=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Kr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Am.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Am(){this._document.hidden===!1&&this.reset()}var fh="\\[\\]\\.:\\/",Rm=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Cm="[^"+fh.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",ph),Pm=/(WCOD+)?/.source.replace("WCOD",Cm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Fm=new RegExp("^"+Im+Pm+Um+Nm+"$"),Dm=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(t){let e=Fm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;he("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Zc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=Lm(n);switch(e){case ih:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case qi:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case fo:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case An:case $c:return{byteLength:1,components:1};case tr:case th:case Ke:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Qn:case $a:case Wn:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bm(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,c),a.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,c);else{d.sort((g,u)=>g.start-u.start);let m=0;for(let g=1;g<d.length;g++){let u=d[m],M=d[g];M.start<=u.start+u.count+1?u.count=Math.max(u.count,M.start+M.count-u.start):(++m,d[m]=M)}d.length=m+1;for(let g=0,u=d.length;g<u;g++){let M=d[g];i.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform float backgroundBlurriness;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,X0=`#define DISTANCE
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Om,alphahash_pars_fragment:Vm,alphamap_fragment:zm,alphamap_pars_fragment:Gm,alphatest_fragment:Hm,alphatest_pars_fragment:Wm,aomap_fragment:Zm,aomap_pars_fragment:Ym,batching_pars_vertex:Xm,batching_vertex:Jm,begin_vertex:jm,beginnormal_vertex:qm,bsdfs:Qm,iridescence_fragment:Km,bumpmap_pars_fragment:$m,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:dg,emissivemap_pars_fragment:fg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Ig,envmap_vertex:Mg,fog_vertex:vg,fog_pars_vertex:Sg,fog_fragment:bg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Lg,lights_fragment_begin:kg,lights_fragment_maps:Bg,lights_fragment_end:Og,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Wg,map_fragment:Zg,map_pars_fragment:Yg,map_particle_fragment:Xg,map_particle_pars_fragment:Jg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Qg,morphcolor_vertex:Kg,morphnormal_vertex:$g,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:v0,shadowmap_vertex:S0,shadowmask_pars_fragment:b0,skinbase_vertex:w0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:F0,uv_pars_vertex:D0,uv_vertex:L0,worldpos_vertex:k0,background_vert:B0,background_frag:O0,backgroundCube_vert:V0,backgroundCube_frag:z0,cube_vert:G0,cube_frag:H0,depth_vert:W0,depth_frag:Z0,distance_vert:Y0,distance_frag:X0,equirect_vert:J0,equirect_frag:j0,linedashed_vert:q0,linedashed_frag:Q0,meshbasic_vert:K0,meshbasic_frag:$0,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:rx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:dx,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:xx},Gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ai={basic:{uniforms:yn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:yn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:yn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:yn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:yn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new It(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:yn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:yn([Gt.points,Gt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:yn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:yn([Gt.common,Gt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:yn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:yn([Gt.sprite,Gt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:yn([Gt.common,Gt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:yn([Gt.lights,Gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ai.physical={uniforms:yn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Ll={r:0,b:0,g:0},yx=new ie,Xd=new ue;Xd.set(-1,0,0,0,1,0,0,0,1);function _x(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,l,h,c=null,d=0,m=null;function g(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=t.get(S,_)}return S}function u(y){let S=!1,_=g(y);_===null?x(o,a):_&&_.isColor&&(x(_,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,S){let _=g(S);_&&_.isCubeTexture?(h===void 0&&(h=new ce(new Ue(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:xs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xd),h.material.toneMapped=ge.getTransfer(_.colorSpace)!==Ee,(c!==_||d!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,d=_.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ce(new Ti(2,2),new on({name:"BackgroundMaterial",uniforms:xs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ge.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||d!==_.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,d=_.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,S){y.getRGB(Ll,dh(i)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,S,r)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,x(o,a)},render:u,addToRenderList:M,dispose:f}}function Mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(D,F,V,A,B){let G=!1,Y=d(D,A,V,F);r!==Y&&(r=Y,h(r.object)),G=g(D,A,V,B),G&&u(D,A,V,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(D,F,V,A),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function h(D){return i.bindVertexArray(D)}function c(D){return i.deleteVertexArray(D)}function d(D,F,V,A){let B=A.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let Y=D.isInstancedMesh===!0?D.id:0,z=G[Y];z===void 0&&(z={},G[Y]=z);let j=z[V.id];j===void 0&&(j={},z[V.id]=j);let nt=j[B];return nt===void 0&&(nt=m(l()),j[B]=nt),nt}function m(D){let F=[],V=[],A=[];for(let B=0;B<e;B++)F[B]=0,V[B]=0,A[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:A,object:D,attributes:{},index:null}}function g(D,F,V,A){let B=r.attributes,G=F.attributes,Y=0,z=V.getAttributes();for(let j in z)if(z[j].location>=0){let st=B[j],q=G[j];if(q===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),st===void 0||st.attribute!==q||q&&st.data!==q.data)return!0;Y++}return r.attributesNum!==Y||r.index!==A}function u(D,F,V,A){let B={},G=F.attributes,Y=0,z=V.getAttributes();for(let j in z)if(z[j].location>=0){let st=G[j];st===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let q={};q.attribute=st,st&&st.data&&(q.data=st.data),B[j]=q,Y++}r.attributes=B,r.attributesNum=Y,r.index=A}function M(){let D=r.newAttributes;for(let F=0,V=D.length;F<V;F++)D[F]=0}function x(D){f(D,0)}function f(D,F){let V=r.newAttributes,A=r.enabledAttributes,B=r.attributeDivisors;V[D]=1,A[D]===0&&(i.enableVertexAttribArray(D),A[D]=1),B[D]!==F&&(i.vertexAttribDivisor(D,F),B[D]=F)}function y(){let D=r.newAttributes,F=r.enabledAttributes;for(let V=0,A=F.length;V<A;V++)F[V]!==D[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function S(D,F,V,A,B,G,Y){Y===!0?i.vertexAttribIPointer(D,F,V,B,G):i.vertexAttribPointer(D,F,V,A,B,G)}function _(D,F,V,A){M();let B=A.attributes,G=V.getAttributes(),Y=F.defaultAttributeValues;for(let z in G){let j=G[z];if(j.location>=0){let nt=B[z];if(nt===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){let st=nt.normalized,q=nt.itemSize,J=t.get(nt);if(J===void 0)continue;let X=J.buffer,P=J.type,O=J.bytesPerElement,ht=P===i.INT||P===i.UNSIGNED_INT||nt.gpuType===$a;if(nt.isInterleavedBufferAttribute){let ut=nt.data,xt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Mt=nt.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let wt=0;wt<j.locationSize;wt++)f(j.location+wt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let wt=0;wt<j.locationSize;wt++)x(j.location+wt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let wt=0;wt<j.locationSize;wt++)S(j.location+wt,q/j.locationSize,P,st,xt*O,(Mt+q/j.locationSize*wt)*O,ht)}else{if(nt.isInstancedBufferAttribute){for(let ut=0;ut<j.locationSize;ut++)f(j.location+ut,nt.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<j.locationSize;ut++)x(j.location+ut);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ut=0;ut<j.locationSize;ut++)S(j.location+ut,q/j.locationSize,P,st,q*O,q/j.locationSize*ut*O,ht)}}else if(Y!==void 0){let st=Y[z];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(j.location,st);break;case 3:i.vertexAttrib3fv(j.location,st);break;case 4:i.vertexAttrib4fv(j.location,st);break;default:i.vertexAttrib1fv(j.location,st)}}}}y()}function E(){R();for(let D in n){let F=n[D];for(let V in F){let A=F[V];for(let B in A){let G=A[B];for(let Y in G)c(G[Y].object),delete G[Y];delete A[B]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let V in F){let A=F[V];for(let B in A){let G=A[B];for(let Y in G)c(G[Y].object),delete G[Y];delete A[B]}}delete n[D.id]}function p(D){for(let F in n){let V=n[F];for(let A in V){let B=V[A];if(B[D.id]===void 0)continue;let G=B[D.id];for(let Y in G)c(G[Y].object),delete G[Y];delete B[D.id]}}}function b(D){for(let F in n){let V=n[F],A=D.isInstancedMesh===!0?D.id:0,B=V[A];if(B!==void 0){for(let G in B){let Y=B[G];for(let z in Y)c(Y[z].object),delete Y[z];delete B[G]}delete V[A],Object.keys(V).length===0&&delete n[F]}}}function R(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function vx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let m=0;for(let g=0;g<c;g++)m+=h[g];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Sx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==An&&p!==Wn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(oe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:u,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:E,samples:w}}function bx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let g=d.length!==0||m||n!==0||s;return s=m,n=d.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=c(d,m,0)},this.setState=function(d,m,g){let u=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,f=i.get(d);if(!s||u===null||u.length===0||r&&!x)r?c(null):h();else{let y=r?0:n,S=y*4,_=f.clippingState||null;l.value=_,_=c(u,m,S,g);for(let E=0;E!==S;++E)_[E]=e[E];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,m,g,u){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,u!==!0||x===null){let f=g+M*4,y=m.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<f)&&(x=new Float32Array(f));for(let S=0,_=g;S!==M;++S,_+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var yo=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Ai});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Sn),new qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ed=256,wx=3,Ex=20,Jd=256,jd=16,Tx=3,Ax=new H,Rx=new It,ir=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new ce(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ax}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,m=l.autoClearColor,g=l.autoClearDepth,u=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Rx));let x=new qs(n,s,c);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=m,l.autoClearDepth=g,l.autoClearStencil=u,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ed,vd(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===$s?this._setSize(t.image.length===0?Ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Td(t,!1,!1),n=Math.log2(t)-wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Ix());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Tx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Td(i,t,e){return new yo(i,{minFilter:Ri,generateMipmaps:t,type:Ke,colorSpace:Ir,depthBuffer:e})}function _o(i,t,e){return new on({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:ze,blending:Ai,depthTest:!1,depthWrite:!1})}function Cx(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Ix(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function Px(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function Ad(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rd(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ux(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?o(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===qa||g===Qa)if(t.has(m)){let u=t.get(m).texture;return a(u,m.mapping)}else{let u=m.image;if(u&&u.height>0){let M=new yo(u.height);return M.fromEquirectangularTexture(i,m),t.set(m,M),m.addEventListener("dispose",h),a(M.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,u=g===qa||g===Qa,M=g===ms||g===$s;if(u||M){let x=e.get(m),f=x!==void 0?x.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==f)return n===null&&(n=new ir(i)),x=u?n.fromEquirectangular(m,x):n.fromCubemap(m,x),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),x.texture;if(x!==void 0)return x.texture;{let y=m.image;return u&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new ir(i)),x=u?n.fromEquirectangular(m):n.fromCubemap(m),x.texture.pmremVersion=m.pmremVersion,e.set(m,x),m.addEventListener("dispose",c),x.texture):null}}}return m}function a(m,g){return g===qa?m.mapping=ms:g===Qa&&(m.mapping=$s),m}function l(m){let g=0,u=6;for(let M=0;M<u;M++)m[M]!==void 0&&g++;return g===u}function h(m){let g=m.target;g.removeEventListener("dispose",h);let u=t.get(g);u!==void 0&&(t.delete(g),u.dispose())}function c(m){let g=m.target;g.removeEventListener("dispose",c);let u=e.get(g);u!==void 0&&(e.delete(g),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Nx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("WebGLRenderer: "+n+" extension not supported."),s}}}function Fx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let M=r.get(u);M&&(t.remove(M),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function h(u,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function c(u){let M=u.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function d(u){let M=u.index,x=u.attributes.position,f=0;if(x===void 0)return;let y=M!==null?M.array.length:x.array.length/3-1,S=x.count>=65535?kr:Lr,_=new S(Math.ceil(y/3)*6,1),E=_.array;if(M!==null){let p=M.array;f=M.version;for(let b=0,R=0;b<y;b+=3){let T=p[b+0],D=p[b+1],F=p[b+2];E[R++]=T,E[R++]=D,E[R++]=D,E[R++]=F,E[R++]=F,E[R++]=T}}else{f=x.version;for(let p=0,b=0;p<y;p+=3){let R=p+0,T=p+1,D=p+2;E[b++]=R,E[b++]=T,E[b++]=T,E[b++]=D,E[b++]=D,E[b++]=R}}_.version=f;let w=r.get(u);w&&t.remove(w),r.set(u,_)}function m(u){let M=r.get(u);if(M){let x=u.index;x!==null&&M.version<x.version&&d(u)}else d(u);return r.get(u)}function g(){for(let u in s){let M=s[u].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:m,dispose:g}}function Dx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function h(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function c(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let M=0;for(let x=0;x<g;x++)M+=m[x];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kx(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,m=n.get(a);if(m===void 0||m.count!==d){let R=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",R)};m!==void 0&&m.texture.dispose();let g=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;g===!0&&(S=1),u===!0&&(S=2),M===!0&&(S=3);let _=a.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*d),p=new Nr(w,_,E,d);p.type=Wn,p.needsUpdate=!0;let b=S*4;for(let T=0;T<d;T++){let D=x[T],F=f[T],V=y[T],A=_*E*4*T;for(let B=0;B<D.count;B++){let G=B*b;g===!0&&(s.fromBufferAttribute(D,B),w[A+G+0]=s.x,w[A+G+1]=s.y,w[A+G+2]=s.z,w[A+G+3]=0),u===!0&&(s.fromBufferAttribute(F,B),w[A+G+4]=s.x,w[A+G+5]=s.y,w[A+G+6]=s.z,w[A+G+7]=0),M===!0&&(s.fromBufferAttribute(V,B),w[A+G+8]=s.x,w[A+G+9]=s.y,w[A+G+10]=s.z,w[A+G+11]=V.itemSize===4?s.w:1)}}m={count:d,texture:p,size:new zt(_,E)},n.set(a,m),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<h.length;M++)g+=h[M];let u=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Bx(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,d=h.geometry,m=t.get(h,d);if(r.get(m)!==c&&(t.update(m),r.set(m,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return m}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Ox={[eo]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[ro]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[ps]:"CUSTOM_TONE_MAPPING"};function Vx(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new me;c.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let d=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ce(c,d),g=new ds(-1,1,1,-1,0,1),u=null,M=null,x=!1,f,y=null,S=[],_=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let p=0;p<S.length;p++){let b=S[p];b.setSize&&b.setSize(E,w)}},this.setEffects=function(E){S=E,_=S.length>0&&S[0].isRenderPass===!0;let w=o.width,p=o.height;S.length>0&&a===null&&(a=new He(w,p,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new He(w,p,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&h===null&&(h=new Si(w,p),r===!0&&(h.format=Ci,h.type=gs)),o.dispose(),o.depthTexture=b?h:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<S.length;R++){let T=S[R];T.setSize&&T.setSize(w,p),b&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(h)}},this.begin=function(E,w){if(x||E.toneMapping===ri&&S.length===0)return!1;if(y=w,w!==null){let p=w.width,b=w.height;(o.width!==p||o.height!==b)&&this.setSize(p,b)}return _===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=ri,!0},this.hasRenderPass=function(){return _},this.end=function(E,w){E.toneMapping=f,x=!0;let p=o,b=a;for(let R=0;R<S.length;R++){let T=S[R];T.enabled!==!1&&(T.render(E,b,p,w),T.needsSwap!==!1&&(p=b,b=b===a?l:a))}if(u!==E.outputColorSpace||M!==E.toneMapping){u=E.outputColorSpace,M=E.toneMapping,d.defines={},ge.getTransfer(u)===Ee&&(d.defines.SRGB_TRANSFER="");let R=Ox[M];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=p.texture,E.setRenderTarget(y),E.render(m,g),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var qd=new bn,Qd=new Si(1,1),Kd=new Hr(1),$d=new Nr,tf=new wa,ef=new Gr,Cd=[],Id=[],Pd=new Float32Array(16),Ud=new Float32Array(9),Nd=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=Id[t];e===void 0&&(e=new Int32Array(t),Id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),tn(e,n)}}function Yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),tn(e,n)}}function Xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if($e(e,n))return;Pd.set(n),i.uniformMatrix4fv(this.addr,!1,Pd),tn(e,n)}}function Jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(Qd):r=qd,e.setTexture2D(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tf,s)}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(Kd):r=ef,e.setTextureCube(t||r,s)}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function oy(i){switch(i){case 5126:return zx;case 35664:return Gx;case 35665:return Hx;case 35666:return Wx;case 35674:return Zx;case 35675:return Yx;case 35676:return Xx;case 5124:case 35670:return Jx;case 35667:case 35671:return jx;case 35668:case 35672:return qx;case 35669:case 35673:return Qx;case 5125:return Kx;case 36294:return $x;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function ay(i,t){i.uniform1fv(this.addr,t)}function ly(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function cy(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function hy(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function uy(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dy(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fy(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function py(i,t){i.uniform1iv(this.addr,t)}function my(i,t){i.uniform2iv(this.addr,t)}function gy(i,t){i.uniform3iv(this.addr,t)}function xy(i,t){i.uniform4iv(this.addr,t)}function yy(i,t){i.uniform1uiv(this.addr,t)}function _y(i,t){i.uniform2uiv(this.addr,t)}function My(i,t){i.uniform3uiv(this.addr,t)}function vy(i,t){i.uniform4uiv(this.addr,t)}function Sy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vl(Qd):o=qd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function by(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tf,r[o])}function wy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vl(Kd):o=ef;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$d,r[o])}function Ty(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return _y;case 36295:return My;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oy(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Fd(i,t){i.seq.push(t),i.map[t.id]=t}function Ay(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Fd(e,h===void 0?new yh(a,i,t):new _h(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Mh(a),Fd(e,d)),e=d}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ay(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ry=37297,Cy=0;function Iy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ld=new ue;function Py(i){ge._getMatrix(Ld,ge.workingColorSpace,i);let t=`mat3( ${Ld.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Iy(i.getShaderSource(t),a)}else return r}function Uy(i,t){let e=Py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[eo]:"Linear",[no]:"Reinhard",[io]:"Cineon",[so]:"ACESFilmic",[ro]:"AgX",[oo]:"Neutral",[ps]:"Custom"};function Fy(i,t){let e=Ny[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new H;function Dy(){ge.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function By(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xo(i){return i!==""}function Bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Oy,Vy)}function Vy(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(zy,Gy)}function Gy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Hy={[$r]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Wy(i){return Hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[$s]:"ENVMAP_MODE_REFRACTION"};function Yy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[to]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function Jy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[i.combine]||"ENVMAP_BLENDING_NONE"}function jy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Wy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Yy(e),d=Jy(e),m=Ly(e),g=ky(r),u=s.createProgram(),M,x,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xo).join(`
`),x.length>0&&(x+=`
`)):(M=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),x=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?pe.tonemapping_pars_fragment:"",e.toneMapping!==ri?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),o=vh(o),o=Bd(o,e),o=Od(o,e),a=vh(a),a=Bd(a,e),a=Od(a,e),o=Vd(o),a=Vd(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=f+M+o,S=f+x+a,_=Dd(s,s.VERTEX_SHADER,y),E=Dd(s,s.FRAGMENT_SHADER,S);s.attachShader(u,_),s.attachShader(u,E),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function w(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(u)||"",F=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",A=D.trim(),B=F.trim(),G=V.trim(),Y=!0,z=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,_,E);else{let j=kd(s,_,"vertex"),nt=kd(s,E,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+j+`
`+nt)}else A!==""?oe("WebGLProgram: Program Info Log:",A):(B===""||G==="")&&(z=!1);z&&(T.diagnostics={runnable:Y,programLog:A,vertexShader:{log:B,prefix:M},fragmentShader:{log:G,prefix:x}})}s.deleteShader(_),s.deleteShader(E),p=new nr(s,u),b=By(s,u)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(u,Ry)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=E,this}var qy=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=qy++,this.code=t,this.usedTimes=0}};function Qy(i){return i===qi||i===fo||i===po}function Ky(i,t,e,n,s,r){let o=new Fr,a=new Sh,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function u(p,b,R,T,D,F){let V=T.fog,A=D.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Y=t.get(p.envMap||B,G),z=m[p.type],j=n.precision;p.precision!==null&&(j=n.getMaxPrecision(p.precision),j!==p.precision&&oe("WebGLProgram.getParameters:",p.precision,"not supported, using",j,"instead."));let nt=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,st=nt!==void 0?nt.length:0,q=0;A.morphAttributes.position!==void 0&&(q=1),A.morphAttributes.normal!==void 0&&(q=2),A.morphAttributes.color!==void 0&&(q=3);let J,X,P,O;if(z){let Tt=ai[z];J=Tt.vertexShader,X=Tt.fragmentShader}else{J=p.vertexShader,X=p.fragmentShader;let Tt=a.getVertexShaderStage(p),te=a.getFragmentShaderStage(p);a.update(p,Tt,te),P=Tt.id,O=te.id}let ht=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),xt=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,wt=!!p.map,Dt=!!p.matcap,bt=!!Y,Ft=bt&&Y.isPMREMTexture===!0,Xt=!!p.aoMap,Ht=!!p.lightMap,Bt=!!p.bumpMap&&p.wireframe===!1,Zt=!!p.normalMap,$=!!p.displacementMap,Pt=!!p.emissiveMap,Nt=!!p.metalnessMap,Kt=!!p.roughnessMap,ne=p.anisotropy>0,K=p.clearcoat>0,ye=p.diffuseRoughness>0,re=p.dispersion>0,ae=p.retroreflectivity>0,N=p.iridescence>0,_t=p.sheen>0,pt=p.transmission>0,Q=ne&&!!p.anisotropyMap,I=K&&!!p.clearcoatMap,v=K&&!!p.clearcoatNormalMap,L=K&&!!p.clearcoatRoughnessMap,Z=ye&&!!p.diffuseRoughnessMap,tt=N&&!!p.iridescenceMap,lt=N&&!!p.iridescenceThicknessMap,ct=_t&&!!p.sheenColorMap,et=_t&&!!p.sheenRoughnessMap,at=!!p.specularMap,Ct=!!p.specularColorMap,C=!!p.specularIntensityMap,rt=pt&&!!p.transmissionMap,ot=pt&&!!p.thicknessMap,yt=!!p.gradientMap,Et=!!p.alphaMap,Ut=p.alphaTest>0,W=!!p.alphaHash,vt=!!p.extensions,dt=ri;p.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Rt=Ft?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,At={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:J,fragmentShader:X,defines:p.defines,customVertexShaderID:P,customFragmentShaderID:O,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:j,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:xt,instancingColor:xt&&D.instanceColor!==null,instancingMorph:xt&&D.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:wt,matcap:Dt,envMap:bt,envMapMode:bt&&Y.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Rt.length-1:null,envMapSize:Ft?Rt[0].width:null,aoMap:Xt,lightMap:Ht,bumpMap:Bt,normalMap:Zt,displacementMap:$,emissiveMap:Pt,normalMapObjectSpace:Zt&&p.normalMapType===cd,normalMapTangentSpace:Zt&&p.normalMapType===er,packedNormalMap:Zt&&p.normalMapType===er&&Qy(p.normalMap.format),metalnessMap:Nt,roughnessMap:Kt,anisotropy:ne,anisotropyMap:Q,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:v,clearcoatRoughnessMap:L,diffuseRoughness:ye,diffuseRoughnessMap:Z,dispersion:re,retroreflection:ae,iridescence:N,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:_t,sheenColorMap:ct,sheenRoughnessMap:et,specularMap:at,specularColorMap:Ct,specularIntensityMap:C,transmission:pt,transmissionMap:rt,thicknessMap:ot,gradientMap:yt,opaque:p.transparent===!1&&p.blending===Ks&&p.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ut,alphaHash:W,combine:p.combine,mapUv:wt&&g(p.map.channel),aoMapUv:Xt&&g(p.aoMap.channel),lightMapUv:Ht&&g(p.lightMap.channel),bumpMapUv:Bt&&g(p.bumpMap.channel),normalMapUv:Zt&&g(p.normalMap.channel),displacementMapUv:$&&g(p.displacementMap.channel),emissiveMapUv:Pt&&g(p.emissiveMap.channel),metalnessMapUv:Nt&&g(p.metalnessMap.channel),roughnessMapUv:Kt&&g(p.roughnessMap.channel),anisotropyMapUv:Q&&g(p.anisotropyMap.channel),clearcoatMapUv:I&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:et&&g(p.sheenRoughnessMap.channel),specularMapUv:at&&g(p.specularMap.channel),specularColorMapUv:Ct&&g(p.specularColorMap.channel),specularIntensityMapUv:C&&g(p.specularIntensityMap.channel),transmissionMapUv:rt&&g(p.transmissionMap.channel),thicknessMapUv:ot&&g(p.thicknessMap.channel),alphaMapUv:Et&&g(p.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Zt||ne),vertexNormals:!!A.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(wt||Et),fog:!!V,useFog:p.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||A.attributes.normal===void 0&&Zt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:wt&&p.map.isVideoTexture===!0&&ge.getTransfer(p.map.colorSpace)===Ee,decodeVideoTextureEmissive:Pt&&p.emissiveMap.isVideoTexture===!0&&ge.getTransfer(p.emissiveMap.colorSpace)===Ee,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ae,flipSided:p.side===ze,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&p.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)b.push(R),b.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(x(b,p),f(b,p),b.push(i.outputColorSpace)),b.push(p.customProgramCacheKey),b.join()}function x(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbes),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function f(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let b=m[p.type],R;if(b){let T=ai[b];R=Pi.clone(T.uniforms)}else R=p.uniforms;return R}function S(p,b){let R=c.get(b);return R!==void 0?++R.usedTimes:(R=new jy(i,b,p,s),h.push(R),c.set(b,R)),R}function _(p){if(--p.usedTimes===0){let b=h.indexOf(p);h[b]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function E(p){a.remove(p)}function w(){a.dispose()}return{getParameters:u,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:E,programs:h,dispose:w}}function $y(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function a(m,g,u,M,x,f){let y=i[t];return y===void 0?(y={id:m.id,object:m,geometry:g,material:u,materialVariant:o(m),groupOrder:M,renderOrder:m.renderOrder,z:x,group:f},i[t]=y):(y.id=m.id,y.object=m,y.geometry=g,y.material=u,y.materialVariant=o(m),y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=x,y.group=f),t++,y}function l(m,g,u,M,x,f,y){y.reversedDepth===!0&&(x=-x);let S=a(m,g,u,M,x,f);u.transmission>0?n.push(S):u.transparent===!0?s.push(S):e.push(S)}function h(m,g,u,M,x,f){let y=a(m,g,u,M,x,f);u.transmission>0?n.unshift(y):u.transparent===!0?s.unshift(y):e.unshift(y)}function c(m,g){e.length>1&&e.sort(m||t_),n.length>1&&n.sort(g||Gd),s.length>1&&s.sort(g||Gd)}function d(){for(let m=t,g=i.length;m<g;m++){let u=i[m];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function e_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new It};break;case"SpotLight":e={position:new H,direction:new H,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function i_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){let t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,r=new ie,o=new ie;function a(h){let c=0,d=0,m=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let g=0,u=0,M=0,x=0,f=0,y=0,S=0,_=0,E=0,w=0,p=0,b=0,R=0,T=0;h.sort(r_);for(let F=0,V=h.length;F<V;F++){let A=h[F],B=A.color,G=A.intensity,Y=A.distance,z=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===qi?z=A.shadow.map.texture:z=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=B.r*G,d+=B.g*G,m+=B.b*G;else if(A.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(A.sh.coefficients[j],G);T++}else if(A.isSunLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let nt=A.shadow,st=e.get(A);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[u]=st,n.sunShadowMap[u]=z;let q=nt.getViewportCount();for(let J=0;J<q;J++)n.sunShadowMatrix[M+J]=nt.getMatrix(J),n.sunShadowCascade[M+J]=nt._cascadeData[J];M+=q,u++}n.sun[g]=j,g++}else if(A.isDirectionalLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let nt=A.shadow,st=e.get(A);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[x]=st,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=A.shadow.matrix,E++}n.directional[x]=j,x++}else if(A.isSpotLight){let j=t.get(A);j.position.setFromMatrixPosition(A.matrixWorld),j.color.copy(B).multiplyScalar(G),j.distance=Y,j.coneCos=Math.cos(A.angle),j.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),j.decay=A.decay,n.spot[y]=j;let nt=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,nt.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[y]=nt.matrix,A.castShadow){let st=e.get(A);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[y]=st,n.spotShadowMap[y]=z,p++}y++}else if(A.isRectAreaLight){let j=t.get(A);j.color.copy(B).multiplyScalar(G),j.halfWidth.set(A.width*.5,0,0),j.halfHeight.set(0,A.height*.5,0),n.rectArea[S]=j,S++}else if(A.isPointLight){let j=t.get(A);if(j.color.copy(A.color).multiplyScalar(A.intensity),j.distance=A.distance,j.decay=A.decay,A.castShadow){let nt=A.shadow,st=e.get(A);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[f]=st,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=A.shadow.matrix,w++}n.point[f]=j,f++}else if(A.isHemisphereLight){let j=t.get(A);j.skyColor.copy(A.color).multiplyScalar(G),j.groundColor.copy(A.groundColor).multiplyScalar(G),n.hemi[_]=j,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=m;let D=n.hash;(D.sunLength!==g||D.directionalLength!==x||D.pointLength!==f||D.spotLength!==y||D.rectAreaLength!==S||D.hemiLength!==_||D.numSunShadows!==u||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==p||D.numSpotMaps!==b||D.numLightProbes!==T)&&(n.sun.length=g,n.directional.length=x,n.spot.length=y,n.rectArea.length=S,n.point.length=f,n.hemi.length=_,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,D.sunLength=g,D.directionalLength=x,D.pointLength=f,D.spotLength=y,D.rectAreaLength=S,D.hemiLength=_,D.numSunShadows=u,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=p,D.numSpotMaps=b,D.numLightProbes=T,n.version=s_++)}function l(h,c){let d=0,m=0,g=0,u=0,M=0,x=0,f=c.matrixWorldInverse;for(let y=0,S=h.length;y<S;y++){let _=h[y];if(_.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(f),d++}else if(_.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),m++}else if(_.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),u++}else if(_.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(f),g++}else if(_.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function Wd(i){let t=new o_(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function a_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wd(i),t.set(s,[a])):r>=o.length?(a=new Wd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zd=new ie,go=new H,xh=new H;function d_(i,t,e){let n=new Gi,s=new zt,r=new zt,o=new Be,a=new La,l=new ka,h={},c=e.maxTextureSize,d={[ji]:ze,[ze]:ji,[Ae]:Ae},m=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let u=new me;u.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ce(u,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let f=this.type;this.render=function(w,p,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===ja&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ai),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=f!==this.type;V&&p.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(B=>B.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,B=w.length;A<B;A++){let G=w[A],Y=G.shadow;if(Y===void 0){oe("WebGLShadowMap:",G,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let z=Y.getFrameExtents();s.multiply(z),r.copy(Y.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/z.x),s.x=r.x*z.x,Y.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/z.y),s.y=r.y*z.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Qs){if(G.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new He(s.x,s.y,{format:qi,type:Ke,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),Y.map.texture.name=G.name+".shadowMap",Y.map.depthTexture=new Si(s.x,s.y,Wn),Y.map.depthTexture.name=G.name+".shadowMapDepth",Y.map.depthTexture.format=Mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe}else G.isPointLight?(Y.map=new yo(s.x),Y.map.depthTexture=new Hr(s.x,Qn)):(Y.map=new He(s.x,s.y),Y.map.depthTexture=new Si(s.x,s.y,Qn)),Y.map.depthTexture.name=G.name+".shadowMap",Y.map.depthTexture.format=Mi,this.type===$r?(Y.map.depthTexture.compareFunction=j?oh:rh,Y.map.depthTexture.minFilter=Sn,Y.map.depthTexture.magFilter=Sn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let nt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();G.isPointLight!==!0&&Y.updateMatrices(G,b);let st=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let q=0;q<nt;q++){let J=Y.getCamera(q);if(G.isPointLight){let X=Y.camera,P=Y.matrix,O=G.distance||X.far;O!==X.far&&(X.far=O,X.updateProjectionMatrix()),go.setFromMatrixPosition(G.matrixWorld),X.position.copy(go),xh.copy(X.position),xh.add(h_[q]),X.up.copy(u_[q]),X.lookAt(xh),X.updateMatrixWorld(),P.makeTranslation(-go.x,-go.y,-go.z),Zd.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Zd,X.coordinateSystem,X.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,q),i.clear();else{q===0&&(i.setRenderTarget(Y.map),i.clear());let X=Y.getViewport(q);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),F.viewport(o)}n=Y.getFrustum(q),_(p,b,J,G,st,this.type)}Y.isPointLightShadow!==!0&&this.type===Qs&&y(Y,b),Y.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(R,T,D)};function y(w,p){let b=t.update(M);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new He(s.x,s.y,{format:qi,type:Ke}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,b,m,M,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,b,g,M,null)}function S(w,p,b,R){let T=null,D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)T=D;else if(T=b.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=T.uuid,V=p.uuid,A=h[F];A===void 0&&(A={},h[F]=A);let B=A[V];B===void 0&&(B=T.clone(),A[V]=B,p.addEventListener("dispose",E)),T=B}if(T.visible=p.visible,T.wireframe=p.wireframe,R===Qs?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:d[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=b}return T}function _(w,p,b,R,T,D){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Qs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let A=t.update(w),B=w.material;if(Array.isArray(B)){let G=A.groups;for(let Y=0,z=G.length;Y<z;Y++){let j=G[Y],nt=B[j.materialIndex];if(nt&&nt.visible){let st=S(w,nt,R,D);w.onBeforeShadow(i,w,p,b,A,st,j),i.renderBufferDirect(b,null,A,st,w,j),w.onAfterShadow(i,w,p,b,A,st,j)}}}else if(B.visible){let G=S(w,B,R,D);w.onBeforeShadow(i,w,p,b,A,G,null),i.renderBufferDirect(b,null,A,G,w,null),w.onAfterShadow(i,w,p,b,A,G,null)}}let V=w.children;for(let A=0,B=V.length;A<B;A++)_(V[A],p,b,R,T,D)}function E(w){w.target.removeEventListener("dispose",E);for(let b in h){let R=h[b],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function f_(i,t){function e(){let C=!1,rt=new Be,ot=null,yt=new Be(0,0,0,0);return{setMask:function(Et){ot!==Et&&!C&&(i.colorMask(Et,Et,Et,Et),ot=Et)},setLocked:function(Et){C=Et},setClear:function(Et,Ut,W,vt,dt){dt===!0&&(Et*=vt,Ut*=vt,W*=vt),rt.set(Et,Ut,W,vt),yt.equals(rt)===!1&&(i.clearColor(Et,Ut,W,vt),yt.copy(rt))},reset:function(){C=!1,ot=null,yt.set(-1,0,0,0)}}}function n(){let C=!1,rt=!1,ot=null,yt=null,Et=null;return{setReversed:function(Ut){if(rt!==Ut){let W=t.get("EXT_clip_control");Ut?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),rt=Ut;let vt=Et;Et=null,this.setClear(vt)}},getReversed:function(){return rt},setTest:function(Ut){Ut?ut(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Ut){ot!==Ut&&!C&&(i.depthMask(Ut),ot=Ut)},setFunc:function(Ut){if(rt&&(Ut=Md[Ut]),yt!==Ut){switch(Ut){case da:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Ut}},setLocked:function(Ut){C=Ut},setClear:function(Ut){Et!==Ut&&(Et=Ut,rt&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){C=!1,ot=null,yt=null,Et=null,rt=!1}}}function s(){let C=!1,rt=null,ot=null,yt=null,Et=null,Ut=null,W=null,vt=null,dt=null;return{setTest:function(Rt){C||(Rt?ut(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Rt){rt!==Rt&&!C&&(i.stencilMask(Rt),rt=Rt)},setFunc:function(Rt,At,Tt){(ot!==Rt||yt!==At||Et!==Tt)&&(i.stencilFunc(Rt,At,Tt),ot=Rt,yt=At,Et=Tt)},setOp:function(Rt,At,Tt){(Ut!==Rt||W!==At||vt!==Tt)&&(i.stencilOp(Rt,At,Tt),Ut=Rt,W=At,vt=Tt)},setLocked:function(Rt){C=Rt},setClear:function(Rt){dt!==Rt&&(i.clearStencil(Rt),dt=Rt)},reset:function(){C=!1,rt=null,ot=null,yt=null,Et=null,Ut=null,W=null,vt=null,dt=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},d={},m={},g=new WeakMap,u=[],M=null,x=!1,f=null,y=null,S=null,_=null,E=null,w=null,p=null,b=new It(0,0,0),R=0,T=!1,D=null,F=null,V=null,A=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,z=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=z>=1):j.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=z>=2);let nt=null,st={},q=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),X=new Be().fromArray(q),P=new Be().fromArray(J);function O(C,rt,ot,yt){let Et=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(C,Ut),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let W=0;W<ot;W++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(rt+W,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ut}let ht={};ht[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Vs),Bt(!1),Zt(Xc),ut(i.CULL_FACE),Xt(Ai);function ut(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function xt(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function Mt(C,rt){return m[C]!==rt?(i.bindFramebuffer(C,rt),m[C]=rt,C===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=rt),C===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function wt(C,rt){let ot=u,yt=!1;if(C){ot=g.get(rt),ot===void 0&&(ot=[],g.set(rt,ot));let Et=C.textures;if(ot.length!==Et.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,W=Et.length;Ut<W;Ut++)ot[Ut]=i.COLOR_ATTACHMENT0+Ut;ot.length=Et.length,yt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ot)}function Dt(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let bt={[fs]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};bt[Wu]=i.MIN,bt[Zu]=i.MAX;let Ft={[Yu]:i.ZERO,[Xu]:i.ONE,[Ju]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(C,rt,ot,yt,Et,Ut,W,vt,dt,Rt){if(C===Ai){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),C!==zu){if(C!==f||Rt!==T){if((y!==fs||E!==fs)&&(i.blendEquation(i.FUNC_ADD),y=fs,E=fs),Rt)switch(C){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",C);break}else switch(C){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",C);break}S=null,_=null,w=null,p=null,b.set(0,0,0),R=0,f=C,T=Rt}return}Et=Et||rt,Ut=Ut||ot,W=W||yt,(rt!==y||Et!==E)&&(i.blendEquationSeparate(bt[rt],bt[Et]),y=rt,E=Et),(ot!==S||yt!==_||Ut!==w||W!==p)&&(i.blendFuncSeparate(Ft[ot],Ft[yt],Ft[Ut],Ft[W]),S=ot,_=yt,w=Ut,p=W),(vt.equals(b)===!1||dt!==R)&&(i.blendColor(vt.r,vt.g,vt.b,dt),b.copy(vt),R=dt),f=C,T=!1}function Ht(C,rt){C.side===Ae?xt(i.CULL_FACE):ut(i.CULL_FACE);let ot=C.side===ze;rt&&(ot=!ot),Bt(ot),C.blending===Ks&&C.transparent===!1?Xt(Ai):Xt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let yt=C.stencilWrite;a.setTest(yt),yt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Pt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function Zt(C){C!==Ou?(ut(i.CULL_FACE),C!==F&&(C===Xc?i.cullFace(i.BACK):C===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),F=C}function $(C){C!==V&&(Y&&i.lineWidth(C),V=C)}function Pt(C,rt,ot){C?(ut(i.POLYGON_OFFSET_FILL),(A!==rt||B!==ot)&&(A=rt,B=ot,o.getReversed()&&(rt=-rt,ot=-ot),i.polygonOffset(rt,ot))):xt(i.POLYGON_OFFSET_FILL)}function Nt(C){C?ut(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Kt(C){C===void 0&&(C=i.TEXTURE0+G-1),nt!==C&&(i.activeTexture(C),nt=C)}function ne(C,rt,ot){ot===void 0&&(nt===null?ot=i.TEXTURE0+G-1:ot=nt);let yt=st[ot];yt===void 0&&(yt={type:void 0,texture:void 0},st[ot]=yt),(yt.type!==C||yt.texture!==rt)&&(nt!==ot&&(i.activeTexture(ot),nt=ot),i.bindTexture(C,rt||ht[C]),yt.type=C,yt.texture=rt)}function K(){let C=st[nt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function ae(){try{i.texSubImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function N(){try{i.texSubImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function pt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function Q(){try{i.texStorage2D(...arguments)}catch(C){he("WebGLState:",C)}}function I(){try{i.texStorage3D(...arguments)}catch(C){he("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){he("WebGLState:",C)}}function L(){try{i.texImage3D(...arguments)}catch(C){he("WebGLState:",C)}}function Z(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function tt(C,rt){d[C]!==rt&&(i.pixelStorei(C,rt),d[C]=rt)}function lt(C){X.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),X.copy(C))}function ct(C){P.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),P.copy(C))}function et(C,rt){let ot=h.get(rt);ot===void 0&&(ot=new WeakMap,h.set(rt,ot));let yt=ot.get(C);yt===void 0&&(yt=i.getUniformBlockIndex(rt,C.name),i.uniformBlockBinding(rt,yt,yt),ot.set(C,yt))}function at(C,rt,ot){let Et=h.get(rt).get(C);l[Et]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ot),l[Et]=ot)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},nt=null,st={},m={},l={},g=new WeakMap,u=[],M=null,x=!1,f=null,y=null,S=null,_=null,E=null,w=null,p=null,b=new It(0,0,0),R=0,T=!1,D=null,F=null,V=null,A=null,B=null,X.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:xt,bindFramebuffer:Mt,drawBuffers:wt,useProgram:Dt,setBlending:Xt,setMaterial:Ht,setFlipSided:Bt,setCullFace:Zt,setLineWidth:$,setPolygonOffset:Pt,setScissorTest:Nt,activeTexture:Kt,bindTexture:ne,unbindTexture:K,compressedTexImage2D:ye,compressedTexImage3D:re,texImage2D:v,texImage3D:L,pixelStorei:tt,getParameter:Z,updateUBOMapping:et,uniformBlockBinding:at,texStorage2D:Q,texStorage3D:I,texSubImage2D:ae,texSubImage3D:N,compressedTexSubImage2D:_t,compressedTexSubImage3D:pt,scissor:lt,viewport:ct,reset:Ct}}function p_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,c=new WeakMap,d=new Set,m,g=new WeakMap,u=new Set,M=new FinalizationRegistry(I=>u.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(I,v){return x?new OffscreenCanvas(I,v):Ur("canvas")}function y(I,v,L){let Z=1,tt=Q(I);if((tt.width>L||tt.height>L)&&(Z=L/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(Z*tt.width),ct=Math.floor(Z*tt.height);m===void 0&&(m=f(lt,ct));let et=v?f(lt,ct):m;return et.width=lt,et.height=ct,et.getContext("2d").drawImage(I,0,0,lt,ct),oe("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ct+")."),et}else return"data"in I&&oe("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function S(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,v,L,Z,tt,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ct;Z&&(ct=t.get("EXT_texture_norm16"),ct||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=v;if(v===i.RED&&(L===i.FLOAT&&(et=i.R32F),L===i.HALF_FLOAT&&(et=i.R16F),L===i.UNSIGNED_BYTE&&(et=i.R8),L===i.UNSIGNED_SHORT&&ct&&(et=ct.R16_EXT),L===i.SHORT&&ct&&(et=ct.R16_SNORM_EXT)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(et=i.R8UI),L===i.UNSIGNED_SHORT&&(et=i.R16UI),L===i.UNSIGNED_INT&&(et=i.R32UI),L===i.BYTE&&(et=i.R8I),L===i.SHORT&&(et=i.R16I),L===i.INT&&(et=i.R32I)),v===i.RG&&(L===i.FLOAT&&(et=i.RG32F),L===i.HALF_FLOAT&&(et=i.RG16F),L===i.UNSIGNED_BYTE&&(et=i.RG8),L===i.UNSIGNED_SHORT&&ct&&(et=ct.RG16_EXT),L===i.SHORT&&ct&&(et=ct.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(et=i.RG8UI),L===i.UNSIGNED_SHORT&&(et=i.RG16UI),L===i.UNSIGNED_INT&&(et=i.RG32UI),L===i.BYTE&&(et=i.RG8I),L===i.SHORT&&(et=i.RG16I),L===i.INT&&(et=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(et=i.RGB8UI),L===i.UNSIGNED_SHORT&&(et=i.RGB16UI),L===i.UNSIGNED_INT&&(et=i.RGB32UI),L===i.BYTE&&(et=i.RGB8I),L===i.SHORT&&(et=i.RGB16I),L===i.INT&&(et=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),L===i.UNSIGNED_INT&&(et=i.RGBA32UI),L===i.BYTE&&(et=i.RGBA8I),L===i.SHORT&&(et=i.RGBA16I),L===i.INT&&(et=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_SHORT&&ct&&(et=ct.RGB16_EXT),L===i.SHORT&&ct&&(et=ct.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),v===i.RGBA){let at=lt?Pr:ge.getTransfer(tt);L===i.FLOAT&&(et=i.RGBA32F),L===i.HALF_FLOAT&&(et=i.RGBA16F),L===i.UNSIGNED_BYTE&&(et=at===Ee?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&ct&&(et=ct.RGBA16_EXT),L===i.SHORT&&ct&&(et=ct.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function p(I,v){let L;return I?v===null||v===Qn||v===gs?L=i.DEPTH24_STENCIL8:v===Wn?L=i.DEPTH32F_STENCIL8:v===tr&&(L=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===gs?L=i.DEPTH_COMPONENT24:v===Wn?L=i.DEPTH_COMPONENT32F:v===tr&&(L=i.DEPTH_COMPONENT16),L}function b(I,v){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xe&&I.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function R(I){let v=new WeakRef(I);n.get(I).__ref=v,u.add(v),M.register(I,v,v)}function T(I){let v=n.get(I).__ref;v!==void 0&&(u.delete(v),M.unregister(v))}function D(I){V(I.target)}function F(I){A(I.target)}function V(I){I.removeEventListener("dispose",D),T(I),G(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&d.delete(I)}function A(I){I.removeEventListener("dispose",F),T(I),z(I)}function B(){for(let I of u){let v=I.deref();v!==void 0&&(v.isRenderTarget===!0?A(v):V(v))}u.clear(),d.clear()}function G(I){let v=n.get(I);if(v.__webglInit===void 0)return;let L=I.source,Z=g.get(L);if(Z){let tt=Z[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&Y(I),Object.keys(Z).length===0&&g.delete(L)}n.remove(I)}function Y(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let L=I.source,Z=g.get(L);delete Z[v.__cacheKey],o.memory.textures--}function z(I){let v=n.get(I);v.__depthDisposeCallback&&v.__depthDisposeCallback();let L=I.depthTexture;if(L&&L.renderTarget===I&&V(L),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let lt=0;lt<v.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[tt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Z=I.textures;for(let tt=0,lt=Z.length;tt<lt;tt++){let ct=n.get(Z[tt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(Z[tt])}n.remove(I)}let j=0;function nt(){j=0}function st(){return j}function q(I){j=I}function J(){let I=j;return I>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,I}function X(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.mipmapsAutoUpdate),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function P(I,v){let L=n.get(I);if(I.isVideoTexture&&_t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&L.__version!==I.version){let Z=I.image;if(Z===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(L,I,v);return}}else I.isExternalTexture&&(L.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function O(I,v){let L=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&L.__version!==I.version){Ht(L,I,v);return}else I.isExternalTexture&&(L.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function ht(I,v){let L=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&L.__version!==I.version){Ht(L,I,v);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function ut(I,v){let L=n.get(I);if(I.version>0&&L.__version!==I.version){Bt(L,I,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let xt={[zs]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},Mt={[Xe]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},wt={[ud]:i.NEVER,[ah]:i.ALWAYS,[dd]:i.LESS,[rh]:i.LEQUAL,[fd]:i.EQUAL,[oh]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function Dt(I,v){if(v.type===Wn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===Ka||v.magFilter===ao||v.magFilter===Ri||v.minFilter===Sn||v.minFilter===Ka||v.minFilter===ao||v.minFilter===Ri)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,xt[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,xt[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,xt[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Mt[v.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Mt[v.minFilter]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xe||v.minFilter!==ao&&v.minFilter!==Ri||v.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function bt(I,v){let L=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",D),R(v));let Z=v.source,tt=g.get(Z);tt===void 0&&(tt={},g.set(Z,tt));let lt=X(v);if(lt!==I.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),tt[lt].usedTimes++;let ct=tt[I.__cacheKey];ct!==void 0&&(tt[I.__cacheKey].usedTimes--,ct.usedTimes===0&&Y(v)),I.__cacheKey=lt,I.__webglTexture=tt[lt].texture}return L}function Ft(I,v,L){return Math.floor(Math.floor(I/L)/v)}function Xt(I,v,L,Z){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,Z,v.data);else{lt.sort((C,rt)=>C.start-rt.start);let ct=0;for(let C=1;C<lt.length;C++){let rt=lt[ct],ot=lt[C],yt=rt.start+rt.count,Et=Ft(ot.start,v.width,4),Ut=Ft(rt.start,v.width,4);ot.start<=yt+1&&Et===Ut&&Ft(ot.start+ot.count-1,v.width,4)===Et?rt.count=Math.max(rt.count,ot.start+ot.count-rt.start):(++ct,lt[ct]=ot)}lt.length=ct+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,rt=lt.length;C<rt;C++){let ot=lt[C],yt=Math.floor(ot.start/4),Et=Math.ceil(ot.count/4),Ut=yt%v.width,W=Math.floor(yt/v.width),vt=Et,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Ut,W,vt,dt,L,Z,v.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Ht(I,v,L){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=bt(I,v),lt=v.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+L);let ct=n.get(lt);if(lt.version!==ct.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let dt=ge.getPrimaries(ge.workingColorSpace),Rt=v.colorSpace===Ii?null:ge.getPrimaries(v.colorSpace),At=v.colorSpace===Ii||dt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let at=y(v.image,!1,s.maxTextureSize);at=pt(v,at);let Ct=r.convert(v.format,v.colorSpace),C=r.convert(v.type),rt=w(v.internalFormat,Ct,C,v.normalized,v.colorSpace,v.isVideoTexture);Dt(Z,v);let ot,yt=v.mipmaps,Et=v.isVideoTexture!==!0,Ut=ct.__version===void 0||tt===!0,W=lt.dataReady,vt=b(v,at);if(v.isDepthTexture)rt=p(v.format===Ci,v.type),Ut&&(Et?e.texStorage2D(i.TEXTURE_2D,1,rt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,rt,at.width,at.height,0,Ct,C,null));else if(v.isDataTexture)if(yt.length>0){Et&&Ut&&e.texStorage2D(i.TEXTURE_2D,vt,rt,yt[0].width,yt[0].height);for(let dt=0,Rt=yt.length;dt<Rt;dt++)ot=yt[dt],Et?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Ct,C,ot.data):e.texImage2D(i.TEXTURE_2D,dt,rt,ot.width,ot.height,0,Ct,C,ot.data);v.generateMipmaps=!1}else Et?(Ut&&e.texStorage2D(i.TEXTURE_2D,vt,rt,at.width,at.height),W&&Xt(v,at,Ct,C)):e.texImage2D(i.TEXTURE_2D,0,rt,at.width,at.height,0,Ct,C,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Et&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,rt,yt[0].width,yt[0].height,at.depth);for(let dt=0,Rt=yt.length;dt<Rt;dt++)if(ot=yt[dt],v.format!==Kn)if(Ct!==null)if(Et){if(W)if(v.layerUpdates.size>0){let At=mh(ot.width,ot.height,v.format,v.type);for(let Tt of v.layerUpdates){let te=ot.data.subarray(Tt*At/ot.data.BYTES_PER_ELEMENT,(Tt+1)*At/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Tt,ot.width,ot.height,1,Ct,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,at.depth,Ct,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,rt,ot.width,ot.height,at.depth,0,ot.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,at.depth,Ct,C,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,rt,ot.width,ot.height,at.depth,0,Ct,C,ot.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Et&&Ut&&e.texStorage2D(i.TEXTURE_2D,vt,rt,yt[0].width,yt[0].height);for(let dt=0,Rt=yt.length;dt<Rt;dt++)ot=yt[dt],v.format!==Kn?Ct!==null?Et?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Ct,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,rt,ot.width,ot.height,0,ot.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Ct,C,ot.data):e.texImage2D(i.TEXTURE_2D,dt,rt,ot.width,ot.height,0,Ct,C,ot.data)}else if(v.isDataArrayTexture)if(Et){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,rt,at.width,at.height,at.depth),W)if(v.layerUpdates.size>0){let dt=mh(at.width,at.height,v.format,v.type);for(let Rt of v.layerUpdates){let At=at.data.subarray(Rt*dt/at.data.BYTES_PER_ELEMENT,(Rt+1)*dt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,at.width,at.height,1,Ct,C,At)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Ct,C,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,at.width,at.height,at.depth,0,Ct,C,at.data);else if(v.isData3DTexture)Et?(Ut&&e.texStorage3D(i.TEXTURE_3D,vt,rt,at.width,at.height,at.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Ct,C,at.data)):e.texImage3D(i.TEXTURE_3D,0,rt,at.width,at.height,at.depth,0,Ct,C,at.data);else if(v.isFramebufferTexture){if(Ut)if(Et)e.texStorage2D(i.TEXTURE_2D,vt,rt,at.width,at.height);else{let dt=at.width,Rt=at.height;for(let At=0;At<vt;At++)e.texImage2D(i.TEXTURE_2D,At,rt,dt,Rt,0,Ct,C,null),dt>>=1,Rt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),at.parentNode!==dt){dt.appendChild(at),d.add(v),dt.onpaint=Rt=>{let At=Rt.changedElements;for(let Tt of d)At.includes(Tt.image)&&(Tt.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let At=i.RGBA,Tt=i.RGBA,te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,At,Tt,te,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Et&&Ut){let dt=Q(yt[0]);e.texStorage2D(i.TEXTURE_2D,vt,rt,dt.width,dt.height)}for(let dt=0,Rt=yt.length;dt<Rt;dt++)ot=yt[dt],Et?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Ct,C,ot):e.texImage2D(i.TEXTURE_2D,dt,rt,Ct,C,ot);v.generateMipmaps=!1}else if(Et){if(Ut){let dt=Q(at);e.texStorage2D(i.TEXTURE_2D,vt,rt,dt.width,dt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,C,at)}else e.texImage2D(i.TEXTURE_2D,0,rt,Ct,C,at);S(v)&&v.mipmapsAutoUpdate===!0&&_(Z),ct.__version=lt.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Bt(I,v,L){if(v.image.length!==6)return;let Z=bt(I,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+L);let lt=n.get(tt);if(tt.version!==lt.__version||Z===!0){e.activeTexture(i.TEXTURE0+L);let ct=ge.getPrimaries(ge.workingColorSpace),et=v.colorSpace===Ii?null:ge.getPrimaries(v.colorSpace),at=v.colorSpace===Ii||ct===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,rt=[];for(let Tt=0;Tt<6;Tt++)!Ct&&!C?rt[Tt]=y(v.image[Tt],!0,s.maxCubemapSize):rt[Tt]=C?v.image[Tt].image:v.image[Tt],rt[Tt]=pt(v,rt[Tt]);let ot=rt[0],yt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),Ut=w(v.internalFormat,yt,Et,v.normalized,v.colorSpace),W=v.isVideoTexture!==!0,vt=lt.__version===void 0||Z===!0,dt=tt.dataReady,Rt=b(v,ot);Dt(i.TEXTURE_CUBE_MAP,v);let At;if(v.isDepthTexture){if(Ut=p(v.format===Ci,v.type),vt)if(W)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,ot.width,ot.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,ot.width,ot.height,0,yt,Et,null)}else if(Ct){W&&vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Ut,ot.width,ot.height);for(let Tt=0;Tt<6;Tt++){At=rt[Tt].mipmaps;for(let te=0;te<At.length;te++){let Le=At[te];v.format!==Kn?yt!==null?W?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,Le.width,Le.height,yt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,Ut,Le.width,Le.height,0,Le.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,Le.width,Le.height,yt,Et,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,Ut,Le.width,Le.height,0,yt,Et,Le.data)}}}else{if(At=v.mipmaps,W&&vt){At.length>0&&Rt++;let Tt=Q(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Ut,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(C){W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt[Tt].width,rt[Tt].height,yt,Et,rt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,rt[Tt].width,rt[Tt].height,0,yt,Et,rt[Tt].data);for(let te=0;te<At.length;te++){let Ln=At[te].image[Tt].image;W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,Ln.width,Ln.height,yt,Et,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,Ut,Ln.width,Ln.height,0,yt,Et,Ln.data)}}else{W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,yt,Et,rt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,yt,Et,rt[Tt]);for(let te=0;te<At.length;te++){let Le=At[te];W?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,yt,Et,Le.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,Ut,yt,Et,Le.image[Tt])}}}S(v)&&v.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Zt(I,v,L,Z,tt,lt){let ct=r.convert(L.format,L.colorSpace),et=r.convert(L.type),at=w(L.internalFormat,ct,et,L.normalized,L.colorSpace),Ct=n.get(v),C=n.get(L);if(C.__renderTarget=v,!Ct.__hasExternalTextures){let rt=Math.max(1,v.width>>lt),ot=Math.max(1,v.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,at,rt,ot,v.depth,0,ct,et,null):e.texImage2D(tt,lt,at,rt,ot,0,ct,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,C.__webglTexture,0,ae(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,C.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(I,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let Z=v.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,lt=p(v.stencilBuffer,tt),ct=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(v),lt,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,I)}else{let Z=v.textures;for(let tt=0;tt<Z.length;tt++){let lt=Z[tt],ct=r.convert(lt.format,lt.colorSpace),et=r.convert(lt.type),at=w(lt.internalFormat,ct,et,lt.normalized,lt.colorSpace);N(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(v),at,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(v),at,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,at,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(I,v,L){let Z=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(v.depthTexture);tt.__renderTarget=v;let lt=Z?v.depthTexture.image[0]:v.depthTexture.image;(!tt.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),Z?ut(v.depthTexture,0):P(v.depthTexture,0);let ct=tt.__webglTexture,et=ae(v),at=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,Ct=v.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mi)N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,at,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,at,ct,0);else if(v.depthTexture.format===Ci)N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,at,ct,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,at,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(I){let v=n.get(I),L=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=Z}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(L)for(let Z=0;Z<6;Z++)Pt(v.__webglFramebuffer[Z],I,Z);else I.texture.mipmaps.length>0?Pt(v.__webglFramebuffer[0],I,0):Pt(v.__webglFramebuffer,I,0);else if(L){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),$(v.__webglDepthbuffer[Z],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),$(v.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(I,v,L){let Z=n.get(I);v!==void 0&&Zt(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Nt(I)}function ne(I){let v=I.texture,L=n.get(I),Z=n.get(v);I.addEventListener("dispose",F),R(I);let tt=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ct=tt.length>1;if(ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),lt){L.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps.length>0){L.__webglFramebuffer[et]=[];for(let at=0;at<v.mipmaps.length;at++)L.__webglFramebuffer[et][at]=i.createFramebuffer()}else L.__webglFramebuffer[et]=i.createFramebuffer()}else{if(v.mipmaps.length>0){L.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)L.__webglFramebuffer[et]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ct)for(let et=0,at=tt.length;et<at;et++){let Ct=n.get(tt[et]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&N(I)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let et=0;et<tt.length;et++){let at=tt[et];L.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[et]);let Ct=r.convert(at.format,at.colorSpace),C=r.convert(at.type),rt=w(at.internalFormat,Ct,C,at.normalized,at.colorSpace,I.isXRRenderTarget===!0),ot=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,L.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),$(L.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)Zt(L.__webglFramebuffer[et][at],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,at);else Zt(L.__webglFramebuffer[et],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(v)?_(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let et=0,at=tt.length;et<at;et++){let Ct=tt[et],C=n.get(Ct),rt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,C.__webglTexture),Dt(rt,Ct),Zt(L.__webglFramebuffer,I,Ct,i.COLOR_ATTACHMENT0+et,rt,0),S(Ct)&&_(rt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Z.__webglTexture),Dt(et,v),v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)Zt(L.__webglFramebuffer[at],I,v,i.COLOR_ATTACHMENT0,et,at);else Zt(L.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,et,0);S(v)?_(et):v.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Nt(I)}function K(I){let v=I.textures;for(let L=0,Z=v.length;L<Z;L++){let tt=v[L];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let lt=E(I),ct=n.get(tt).__webglTexture;e.bindTexture(lt,ct),_(lt),e.unbindTexture()}}}let ye=[];function re(I){if(I.samples>0){if(N(I)===!1){let v=I.textures,L=I.width,Z=I.height,tt=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(I),et=v.length>1;if(et)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Ct]);let C=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,L,Z,0,0,L,Z,tt,i.NEAREST),l===!0&&(ye.length=0,ye.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ye.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ct.__webglColorRenderbuffer[Ct]);let C=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ae(I){return Math.min(s.maxSamples,I.samples)}function N(I){let v=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(I){let v=o.render.frame;c.get(I)!==v&&(c.set(I,v),I.update())}function pt(I,v){let L=I.colorSpace,Z=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||L!==Ir&&L!==Ii&&(ge.getTransfer(L)===Ee?(Z!==Kn||tt!==An)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",L)),v}function Q(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=q,this.setTexture2D=P,this.setTexture2DArray=O,this.setTexture3D=ht,this.setTextureCube=ut,this.rebindTextures=Kt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=N,this.dispose=B}function m_(i,t){function e(n,s=Ii){let r,o=ge.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===th)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Ke)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===Kn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===fo||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===yl||n===_l||n===Ml||n===vl||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===po||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,m=null,g=null,u=null,M=typeof XRWebGLBinding<"u",x=new wh,f={},y=e.getContextAttributes(),S=null,_=null,E=[],w=[],p=new zt,b=null,R=null,T=new xn;T.viewport=new Be;let D=new xn;D.viewport=new Be;let F=[T,D],V=new Ja,A=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let P=E[X];return P===void 0&&(P=new Zs,E[X]=P),P.getTargetRaySpace()},this.getControllerGrip=function(X){let P=E[X];return P===void 0&&(P=new Zs,E[X]=P),P.getGripSpace()},this.getHand=function(X){let P=E[X];return P===void 0&&(P=new Zs,E[X]=P),P.getHandSpace()};function G(X){let P=w.indexOf(X.inputSource);if(P===-1)return;let O=E[P];O!==void 0&&(O.update(X.inputSource,X.frame,h||o),O.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",z);for(let X=0;X<E.length;X++){let P=w[X];P!==null&&(w[X]=null,E[X].disconnect(P))}A=null,B=null,x.reset();for(let X in f)delete f[X];if(t.setRenderTarget(S),g=null,m=null,d=null,s=null,_=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,ht=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=y.stencil?Ci:Mi,ht=y.stencil?gs:Qn);let xt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(xt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new He(m.textureWidth,m.textureHeight,{format:Kn,type:An,depthTexture:new Si(m.textureWidth,m.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let O={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new He(g.framebufferWidth,g.framebufferHeight,{format:Kn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(X){for(let P=0;P<X.removed.length;P++){let O=X.removed[P],ht=w.indexOf(O);ht>=0&&(w[ht]=null,E[ht].disconnect(O))}for(let P=0;P<X.added.length;P++){let O=X.added[P],ht=w.indexOf(O);if(ht===-1){for(let xt=0;xt<E.length;xt++)if(xt>=w.length){w.push(O),ht=xt;break}else if(w[xt]===null){w[xt]=O,ht=xt;break}if(ht===-1)break}let ut=E[ht];ut&&ut.connect(O)}}function j(X,P){P===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(P.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let P=X.near,O=X.far;x.texture!==null&&(x.depthNear>0&&(P=x.depthNear),x.depthFar>0&&(O=x.depthFar)),V.near=D.near=T.near=P,V.far=D.far=T.far=O,(A!==V.near||B!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),A=V.near,B=V.far),V.layers.mask=X.layers.mask|6,T.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let ht=X.parent,ut=V.cameras;j(V,ht);for(let xt=0;xt<ut.length;xt++)j(ut[xt],ht);V.projectionMatrix.copy(T.projectionMatrix),V.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),nt(X,V,ht)};function nt(X,P,O){O===null?X.matrix.copy(P.matrixWorld):(X.matrix.copy(O.matrixWorld),X.matrix.invert(),X.matrix.multiply(P.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=va*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&g===null))return l},this.setFoveation=function(X){l=X,m!==null&&(m.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(X){return f[X]};let st=null;function q(X,P){if(c=P.getViewerPose(h||o),u=P,c!==null){let O=c.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let ht=!1;O.length!==V.cameras.length&&(V.cameras.length=0,ht=!0);for(let wt=0;wt<O.length;wt++){let Dt=O[wt],bt=null;if(g!==null)bt=g.getViewport(Dt);else{let Xt=d.getViewSubImage(m,Dt);bt=Xt.viewport,wt===0&&(t.setRenderTargetTextures(_,Xt.colorTexture,Xt.depthStencilTexture),t.setRenderTarget(_))}let Ft=F[wt];Ft===void 0&&(Ft=new xn,Ft.layers.enable(wt),Ft.viewport=new Be,F[wt]=Ft),Ft.matrix.fromArray(Dt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Dt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(bt.x,bt.y,bt.width,bt.height),wt===0&&(V.matrix.copy(Ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ht===!0&&V.cameras.push(Ft)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let wt=d.getDepthInformation(O[0]);wt&&wt.isValid&&wt.texture&&x.init(wt,s.renderState)}if(ut&&ut.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let wt=0;wt<O.length;wt++){let Dt=O[wt].camera;if(Dt){let bt=f[Dt];bt||(bt=new Wr,f[Dt]=bt);let Ft=d.getCameraImage(Dt);bt.sourceTexture=Ft}}}}for(let O=0;O<E.length;O++){let ht=w[O],ut=E[O];ht!==null&&ut!==void 0&&ut.update(ht,P,h||o)}st&&st(X,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),u=null}let J=new Yd;J.setAnimationLoop(q),this.setAnimationLoop=function(X){st=X},this.dispose=function(){}}},y_=new ie,nf=new ue;nf.set(-1,0,0,0,1,0,0,0,1);function __(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,dh(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,y,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),d(x,f)):f.isMeshPhongMaterial?(r(x,f),c(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),m(x,f),f.isMeshPhysicalMaterial&&g(x,f,_)):f.isMeshMatcapMaterial?(r(x,f),u(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?l(x,f,y,S):f.isSpriteMaterial?h(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===ze&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===ze&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let y=t.get(f),S=y.envMap,_=y.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(nf),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,y,S){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*y,x.scale.value=S*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function d(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function m(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function g(x,f,y){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function u(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let y=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,t,e,n){let s={},r={};function o(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,S){let _=s[y.id];_===void 0&&(u(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",x));let E=S.program;n.updateUBOMapping(y,E);let w=t.render.frame;r[y.id]!==w&&(h(y),r[y.id]=w)}function l(y){let S=i.createBuffer(),_=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(y){let S=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,p=_.length;w<p;w++){let b=_[w];if(Array.isArray(b))for(let R=0,T=b.length;R<T;R++)c(b[R],w,R,E);else c(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,S,_,E){if(m(y,S,_,E)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let R=0;R<p.length;R++){let T=p[R],D=M(T,!0);d(T,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function m(y,S,_,E){let w=y.value,p=S+"_"+_;if(Array.isArray(w)){E[p]===void 0&&(E[p]=[]);let b=E[p],R=!1;for(let T=0;T<w.length;T++)g(w[T],b,T)===!0&&(R=!0);return R}return g(w,E,p)}function g(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let E=S[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function u(y){let S=y.uniforms,_=0,E=16;for(let p=0,b=S.length;p<b;p++){let R=Array.isArray(S[p])?S[p]:[S[p]];for(let T=0,D=R.length;T<D;T++){let F=R[T],V=Array.isArray(F.value)?F.value:[F.value],A=Array.isArray(S[p])||Array.isArray(F.value),B=_;for(let Y=0,z=V.length;Y<z;Y++){let j=V[Y],nt=M(j,A),st=_%E,q=st%nt.boundary,J=st+q;_+=q,J!==0&&E-J<nt.storage&&(_+=E-J),Y===0&&(B=_),_+=nt.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((_-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let w=_%E;return w>0&&(_+=E-w),y.__size=_,y.__cache={},this}function M(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(y){let S=y.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function S_(){return oi===null&&(oi=new Br(v_,16,16,qi,Ke),oi.name="DFG_LUT",oi.minFilter=Sn,oi.magFilter=Sn,oi.wrapS=ni,oi.wrapT=ni,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Bl=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:g=An}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let M=g,x=new Set([rl,sl,il]),f=new Set([An,Qn,tr,gs,tl,el]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,w=null,p=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,F=null,V=null,A=null,B=null;this._outputColorSpace=rn;let G=0,Y=0,z=null,j=-1,nt=null,st=new Be,q=new Be,J=null,X=new It(0),P=0,O=e.width,ht=e.height,ut=1,xt=null,Mt=null,wt=new Be(0,0,O,ht),Dt=new Be(0,0,O,ht),bt=!1,Ft=new Gi,Xt=new Ea,Ht=!1,Bt=!1,Zt=new ie,$=new H,Pt=new Be,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ne(){return z===null?ut:1}let K=n;function ye(U,it){return e.getContext(U,it)}let re,ae,N,_t,pt,Q,I,v,L,Z,tt,lt,ct,et,at,Ct,C,rt,ot,yt,Et,Ut,W;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),K===null){let it="webgl2";if(K=ye(it,U),K===null)throw ye(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(U){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),he("WebGLRenderer: "+U.message),U}function vt(){re=new Nx(K),re.init(),Et=new m_(K,re),ae=new Sx(K,re,t,Et),N=new f_(K,re),ae.reversedDepthBuffer&&m&&N.buffers.depth.setReversed(!0),V=K.createFramebuffer(),A=K.createFramebuffer(),B=K.createFramebuffer(),_t=new Lx(K),pt=new $y,Q=new p_(K,re,N,pt,ae,Et,_t),I=new Ux(T),v=new Bm(K),Ut=new Mx(K,v),L=new Fx(K,v,_t,Ut),Z=new Bx(K,L,v,Ut,_t),rt=new kx(K,ae,Q),at=new bx(pt),tt=new Ky(T,I,re,ae,Ut,at),lt=new __(T,pt),ct=new e_,et=new a_(re),C=new _x(T,I,N,Z,u,l),Ct=new d_(T,Z,ae),W=new M_(K,_t,ae,N),ot=new vx(K,re,_t),yt=new Dx(K,re,_t),_t.programs=tt.programs,T.capabilities=ae,T.extensions=re,T.properties=pt,T.renderLists=ct,T.shadowMap=Ct,T.state=N,T.info=_t}M!==An&&(R=new Vx(M,e.width,e.height,a,s,r));let dt=new Eh(T,K);this.xr=dt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let U=re.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=re.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(U){U!==void 0&&(ut=U,this.setSize(O,ht,!1))},this.getSize=function(U){return U.set(O,ht)},this.setSize=function(U,it,gt=!0){if(dt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}O=U,ht=it,e.width=Math.floor(U*ut),e.height=Math.floor(it*ut),gt===!0&&(e.style.width=U+"px",e.style.height=it+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(O*ut,ht*ut).floor()},this.setDrawingBufferSize=function(U,it,gt){O=U,ht=it,ut=gt,e.width=Math.floor(U*gt),e.height=Math.floor(it*gt),this.setViewport(0,0,U,it)},this.setEffects=function(U){if(M===An){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let it=0;it<U.length;it++)if(U[it].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(st)},this.getViewport=function(U){return U.copy(wt)},this.setViewport=function(U,it,gt,ft){U.isVector4?wt.set(U.x,U.y,U.z,U.w):wt.set(U,it,gt,ft),N.viewport(st.copy(wt).multiplyScalar(ne()).round())},this.getScissor=function(U){return U.copy(Dt)},this.setScissor=function(U,it,gt,ft){U.isVector4?Dt.set(U.x,U.y,U.z,U.w):Dt.set(U,it,gt,ft),N.scissor(q.copy(Dt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(U){N.setScissorTest(bt=U)},this.setOpaqueSort=function(U){xt=U},this.setTransparentSort=function(U){Mt=U},this.getClearColor=function(U){return U.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(U=!0,it=!0,gt=!0){let ft=0;if(U){let mt=!1;if(z!==null){let Vt=z.texture.format;mt=x.has(Vt)}if(mt){let Vt=z.texture.type,jt=f.has(Vt),Ot=C.getClearColor(),Wt=C.getClearAlpha(),ee=Ot.r,de=Ot.g,Me=Ot.b;jt?(y[0]=ee,y[1]=de,y[2]=Me,y[3]=Wt,K.clearBufferuiv(K.COLOR,0,y)):(S[0]=ee,S[1]=de,S[2]=Me,S[3]=Wt,K.clearBufferiv(K.COLOR,0,S))}else ft|=K.COLOR_BUFFER_BIT}it&&(ft|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ft|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&K.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),F=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C.dispose(),ct.dispose(),et.dispose(),Q.dispose(),pt.dispose(),I.dispose(),Z.dispose(),L.dispose(),Ut.dispose(),W.dispose(),tt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",kt),dt.removeEventListener("sessionend",se),le.stop()};function Rt(U){U.preventDefault(),ch("WebGLRenderer: Context Lost."),D=!0}function At(){ch("WebGLRenderer: Context Restored."),D=!1;let U=_t.autoReset,it=Ct.enabled,gt=Ct.autoUpdate,ft=Ct.needsUpdate,mt=Ct.type;vt(),_t.autoReset=U,Ct.enabled=it,Ct.autoUpdate=gt,Ct.needsUpdate=ft,Ct.type=mt}function Tt(U){he("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function te(U){let it=U.target;it.removeEventListener("dispose",te),Le(it)}function Le(U){Ln(U),pt.remove(U)}function Ln(U){let it=pt.get(U).programs;it!==void 0&&(it.forEach(function(gt){tt.releaseProgram(gt)}),U.isShaderMaterial&&tt.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,gt,ft,mt,Vt){it===null&&(it=Nt);let jt=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Ot=Fi(U,it,gt,ft,mt);N.setMaterial(ft,jt);let Wt=gt.index,ee=1;if(ft.wireframe===!0){if(Wt=L.getWireframeAttribute(gt),Wt===void 0)return;ee=2}let de=gt.drawRange,Me=gt.attributes.position,qt=de.start*ee,ve=(de.start+de.count)*ee;Vt!==null&&(qt=Math.max(qt,Vt.start*ee),ve=Math.min(ve,(Vt.start+Vt.count)*ee)),Wt!==null?(qt=Math.max(qt,0),ve=Math.min(ve,Wt.count)):Me!=null&&(qt=Math.max(qt,0),ve=Math.min(ve,Me.count));let Ze=ve-qt;if(Ze<0||Ze===1/0)return;Ut.setup(mt,ft,Ot,gt,Wt);let Pe,Ce=ot;if(Wt!==null&&(Pe=v.get(Wt),Ce=yt,Ce.setIndex(Pe)),mt.isMesh)ft.wireframe===!0?(N.setLineWidth(ft.wireframeLinewidth*ne()),Ce.setMode(K.LINES)):Ce.setMode(K.TRIANGLES);else if(mt.isLine){let fn=ft.linewidth;fn===void 0&&(fn=1),N.setLineWidth(fn*ne()),mt.isLineSegments?Ce.setMode(K.LINES):mt.isLineLoop?Ce.setMode(K.LINE_LOOP):Ce.setMode(K.LINE_STRIP)}else mt.isPoints?Ce.setMode(K.POINTS):mt.isSprite&&Ce.setMode(K.TRIANGLES);if(mt.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ce.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let fn=mt._multiDrawStarts,Qt=mt._multiDrawCounts,vn=mt._multiDrawCount,Te=Wt?v.get(Wt).bytesPerElement:1,ns=pt.get(ft).currentProgram.getUniforms();for(let pn=0;pn<vn;pn++)ns.setValue(K,"_gl_DrawID",pn),Ce.render(fn[pn]/Te,Qt[pn])}else if(mt.isInstancedMesh)Ce.renderInstances(qt,Ze,mt.count);else if(gt.isInstancedBufferGeometry){let fn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,Qt=Math.min(gt.instanceCount,fn);Ce.renderInstances(qt,Ze,Qt)}else Ce.render(qt,Ze)};function k(U,it,gt,ft){F!==null&&U.isNodeMaterial&&F.setObject(ft,U),Ht===!0&&at.setState(U,gt,!1),U.transparent===!0&&U.side===Ae&&U.forceSinglePass===!1?(U.side=ze,U.needsUpdate=!0,Bn(U,it,ft),U.side=ji,U.needsUpdate=!0,Bn(U,it,ft),U.side=Ae):Bn(U,it,ft)}this.compile=function(U,it,gt=null){gt===null&&(gt=U),F!==null&&F.renderStart(U,it,gt),w=et.get(gt),w.init(it),b.push(w),gt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(w.pushLight(mt),mt.castShadow&&w.pushShadow(mt))}),U!==gt&&U.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(w.pushLight(mt),mt.castShadow&&w.pushShadow(mt))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Bt=this.localClippingEnabled,Ht=at.init(this.clippingPlanes,Bt),Ht===!0&&at.setGlobalState(this.clippingPlanes,it),F!==null&&Ct.render(w.state.shadowsArray,gt,it);let ft=new Set;return U.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Vt=mt.material;if(Vt)if(Array.isArray(Vt))for(let jt=0;jt<Vt.length;jt++){let Ot=Vt[jt];k(Ot,gt,it,mt),ft.add(Ot)}else k(Vt,gt,it,mt),ft.add(Vt)}),w=b.pop(),F!==null&&F.renderEnd(),ft},this.compileAsync=function(U,it,gt=null){let ft=this.compile(U,it,gt);return new Promise(mt=>{function Vt(){if(ft.forEach(function(jt){let Wt=pt.get(jt).currentProgram;(Wt===void 0||Wt.isReady())&&ft.delete(jt)}),ft.size===0){mt(U);return}setTimeout(Vt,10)}re.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Lt=null;function Yt(U){Lt&&Lt(U)}function kt(){le.stop()}function se(){le.start()}let le=new Yd;le.setAnimationLoop(Yt),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(U){Lt=U,dt.setAnimationLoop(U),U===null?le.stop():le.start()},dt.addEventListener("sessionstart",kt),dt.addEventListener("sessionend",se),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(U,it);let gt=dt.enabled===!0&&dt.isPresenting===!0,ft=R!==null&&(z===null||gt)&&R.begin(T,z);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(it),it=dt.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,it,z),w=et.get(U,b.length),w.init(it),w.state.textureUnits=Q.getTextureUnits(),b.push(w),Zt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Xt.setFromArrayCamera(it):Ft.setFromProjectionMatrix(Zt,Vn,it.reversedDepth),Bt=this.localClippingEnabled,Ht=at.init(this.clippingPlanes,Bt),E=ct.get(U,p.length),E.init(),p.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let jt=T.xr.getDepthSensingMesh();jt!==null&&Re(jt,it,-1/0,T.sortObjects)}Re(U,it,0,T.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(xt,Mt),Kt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Kt&&C.addToRenderList(E,U),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&at.beginShadows();let mt=w.state.shadowsArray;if(Ct.render(mt,U,it),Ht===!0&&at.endShadows(),(ft&&R.hasRenderPass())===!1){let jt=E.opaque,Ot=E.transmissive;if(w.setupLights(),it.isArrayCamera){let Wt=it.cameras;if(Ot.length>0)for(let ee=0,de=Wt.length;ee<de;ee++){let Me=Wt[ee];kn(jt,Ot,U,Me)}Kt&&C.render(U);for(let ee=0,de=Wt.length;ee<de;ee++){let Me=Wt[ee];Ge(E,U,Me,Me.viewport)}}else Ot.length>0&&kn(jt,Ot,U,it),Kt&&C.render(U),Ge(E,U,it)}z!==null&&Y===0&&(Q.updateMultisampleRenderTarget(z),Q.updateRenderTargetMipmap(z)),ft&&R.end(T),U.isScene===!0&&U.onAfterRender(T,U,it),Ut.resetDefaultState(),j=-1,nt=null,b.pop(),b.length>0?(w=b[b.length-1],Q.setTextureUnits(w.state.textureUnits),Ht===!0&&at.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,F!==null&&F.renderEnd()};function Re(U,it,gt,ft){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)gt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)w.pushLight(U),U.castShadow&&w.pushShadow(U);else if(U.isSprite){let jt=it.isArrayCamera?Xt:Ft;if(!U.frustumCulled||U.intersectsFrustum(jt)){ft&&Pt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Zt);let Ot=Z.update(U),Wt=U.material;Wt.visible&&E.push(U,Ot,Wt,gt,Pt.z,null,it)}}else if(U.isMesh||U.isLine||U.isPoints){let jt=it.isArrayCamera?Xt:Ft;if(!U.frustumCulled||U.intersectsFrustum(jt)){let Ot=Z.update(U),Wt=U.material;if(ft&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Pt.copy(U.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Pt.copy(Ot.boundingSphere.center)),Pt.applyMatrix4(U.matrixWorld).applyMatrix4(Zt)),Array.isArray(Wt)){let ee=Ot.groups;for(let de=0,Me=ee.length;de<Me;de++){let qt=ee[de],ve=Wt[qt.materialIndex];ve&&ve.visible&&E.push(U,Ot,ve,gt,Pt.z,qt,it)}}else Wt.visible&&E.push(U,Ot,Wt,gt,Pt.z,null,it)}}}let Vt=U.children;for(let jt=0,Ot=Vt.length;jt<Ot;jt++)Re(Vt[jt],it,gt,ft)}function Ge(U,it,gt,ft){let{opaque:mt,transmissive:Vt,transparent:jt}=U;w.setupLightsView(gt),Ht===!0&&at.setGlobalState(T.clippingPlanes,gt),ft&&N.viewport(st.copy(ft)),mt.length>0&&ke(mt,it,gt),Vt.length>0&&ke(Vt,it,gt),jt.length>0&&ke(jt,it,gt),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function kn(U,it,gt,ft){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ft.id]===void 0){let qt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ft.id]=new He(1,1,{generateMipmaps:!0,type:qt?Ke:An,minFilter:Ri,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Vt=w.state.transmissionRenderTarget[ft.id],jt=ft.viewport||st;Vt.setSize(jt.z*T.transmissionResolutionScale,jt.w*T.transmissionResolutionScale);let Ot=T.getRenderTarget(),Wt=T.getActiveCubeFace(),ee=T.getActiveMipmapLevel();T.setRenderTarget(Vt),T.getClearColor(X),P=T.getClearAlpha(),P<1&&T.setClearColor(16777215,.5),T.clear(),Kt&&C.render(gt);let de=T.toneMapping;T.toneMapping=ri;let Me=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),w.setupLightsView(ft),Ht===!0&&at.setGlobalState(T.clippingPlanes,ft),ke(U,gt,ft),Q.updateMultisampleRenderTarget(Vt),Q.updateRenderTargetMipmap(Vt),re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ve=0,Ze=it.length;ve<Ze;ve++){let Pe=it[ve],{object:Ce,geometry:fn,material:Qt,group:vn}=Pe;if(Qt.side===Ae&&Ce.layers.test(ft.layers)){let Te=Qt.side;Qt.side=ze,Qt.needsUpdate=!0,Oe(Ce,gt,ft,fn,Qt,vn),Qt.side=Te,Qt.needsUpdate=!0,qt=!0}}qt===!0&&(Q.updateMultisampleRenderTarget(Vt),Q.updateRenderTargetMipmap(Vt))}T.setRenderTarget(Ot,Wt,ee),T.setClearColor(X,P),Me!==void 0&&(ft.viewport=Me),T.toneMapping=de}function ke(U,it,gt){let ft=it.isScene===!0?it.overrideMaterial:null;for(let mt=0,Vt=U.length;mt<Vt;mt++){let jt=U[mt],{object:Ot,geometry:Wt,group:ee}=jt,de=jt.material;de.allowOverride===!0&&ft!==null&&(de=ft),Ot.layers.test(gt.layers)&&Oe(Ot,it,gt,Wt,de,ee)}}function Oe(U,it,gt,ft,mt,Vt){F!==null&&mt.isNodeMaterial&&F.setObject(U,mt),U.onBeforeRender(T,it,gt,ft,mt,Vt),U.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),mt.onBeforeRender(T,it,gt,ft,U,Vt),mt.transparent===!0&&mt.side===Ae&&mt.forceSinglePass===!1?(mt.side=ze,mt.needsUpdate=!0,T.renderBufferDirect(gt,it,ft,mt,U,Vt),mt.side=ji,mt.needsUpdate=!0,T.renderBufferDirect(gt,it,ft,mt,U,Vt),mt.side=Ae):T.renderBufferDirect(gt,it,ft,mt,U,Vt),U.onAfterRender(T,it,gt,ft,mt,Vt)}function Tn(U){let it=0;for(let gt of U)gt.texture!==null&&it++;return it}function Bn(U,it,gt){it.isScene!==!0&&(it=Nt);let ft=pt.get(U),mt=w.state.lights,Vt=w.state.shadowsArray,jt=mt.state.version,Ot=tt.getParameters(U,mt.state,Vt,it,gt,w.state.lightProbeGridArray),Wt=tt.getProgramCacheKey(Ot),ee=ft.programs;ft.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?it.environment:null,ft.fog=it.fog;let de=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ft.envMap=I.get(U.envMap||ft.environment,de),ft.envMapRotation=ft.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,ee===void 0&&(U.addEventListener("dispose",te),ee=new Map,ft.programs=ee,ft.programVariants=new Map);let Me=ee.get(Wt);if(Me!==void 0){if(ft.currentProgram===Me&&ft.lightsStateVersion===jt)return ws(U,Ot),Me}else Ot.uniforms=tt.getUniforms(U),F!==null&&U.isNodeMaterial&&F.build(U,gt,Ot),U.onBeforeCompile(Ot,T),Me=tt.acquireProgram(Ot,Wt),ee.set(Wt,Me),ft.uniforms=Ot.uniforms;let qt=ft.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(qt.clippingPlanes=at.uniform),ws(U,Ot),ft.needsLights=Lo(U),ft.lightsStateVersion=jt,ft.needsLights&&(qt.ambientLightColor.value=mt.state.ambient,qt.lightProbe.value=mt.state.probe,qt.sunLights.value=mt.state.sun,qt.sunLightShadows.value=mt.state.sunShadow,qt.directionalLights.value=mt.state.directional,qt.directionalLightShadows.value=mt.state.directionalShadow,qt.spotLights.value=mt.state.spot,qt.spotLightShadows.value=mt.state.spotShadow,qt.rectAreaLights.value=mt.state.rectArea,qt.ltc_1.value=mt.state.rectAreaLTC1,qt.ltc_2.value=mt.state.rectAreaLTC2,qt.pointLights.value=mt.state.point,qt.pointLightShadows.value=mt.state.pointShadow,qt.hemisphereLights.value=mt.state.hemi,qt.sunShadowMatrix.value=mt.state.sunShadowMatrix,qt.sunShadowCascade.value=mt.state.sunShadowCascade,qt.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,qt.spotLightMatrix.value=mt.state.spotLightMatrix,qt.spotLightMap.value=mt.state.spotLightMap,qt.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=Tn(w.state.lightProbeGridArray),ft.currentProgram=Me,ft.uniformsList=null,Me}function ui(U,it,gt,ft,mt){let Vt=pt.get(U),jt=Vt.currentProgram.id+","+ft+","+mt,Ot=Vt.programVariants.get(jt);return Ot===void 0?(Ot=Bn(U,it,gt),Vt.programVariants.set(jt,Ot)):(Vt.currentProgram=Ot,Vt.uniformsList=null,Vt.outputColorSpace=ft,Vt.toneMapping=mt),Ot}function bs(U){if(U.uniformsList===null){let it=U.currentProgram.getUniforms();U.uniformsList=nr.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function ws(U,it){let gt=pt.get(U);gt.outputColorSpace=it.outputColorSpace,gt.batching=it.batching,gt.batchingColor=it.batchingColor,gt.instancing=it.instancing,gt.instancingColor=it.instancingColor,gt.instancingMorph=it.instancingMorph,gt.skinning=it.skinning,gt.morphTargets=it.morphTargets,gt.morphNormals=it.morphNormals,gt.morphColors=it.morphColors,gt.morphTargetsCount=it.morphTargetsCount,gt.numClippingPlanes=it.numClippingPlanes,gt.numIntersection=it.numClipIntersection,gt.vertexAlphas=it.vertexAlphas,gt.vertexTangents=it.vertexTangents,gt.toneMapping=it.toneMapping}function Fi(U,it,gt,ft,mt){it.isScene!==!0&&(it=Nt),Q.resetTextureUnits();let Vt=it.fog,jt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?it.environment:null,Ot=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ge.workingColorSpace,Wt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ee=I.get(ft.envMap||jt,Wt),de=ft.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Me=!!gt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),qt=!!gt.morphAttributes.position,ve=!!gt.morphAttributes.normal,Ze=!!gt.morphAttributes.color,Pe=ri;ft.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Pe=T.toneMapping);let Ce=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,fn=Ce!==void 0?Ce.length:0,Qt=pt.get(ft),vn=w.state.lights;if(Ht===!0&&(Bt===!0||U!==nt)){let Ve=U===nt&&ft.id===j;at.setState(ft,U,Ve)}let Te=!1,ns=!1;ft.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==vn.state.version||mt.isBatchedMesh&&Qt.batching===!1||!mt.isBatchedMesh&&Qt.batching===!0||mt.isBatchedMesh&&Qt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&Qt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&Qt.instancing===!1||!mt.isInstancedMesh&&Qt.instancing===!0||mt.isSkinnedMesh&&Qt.skinning===!1||!mt.isSkinnedMesh&&Qt.skinning===!0||mt.isInstancedMesh&&Qt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&Qt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&Qt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&Qt.instancingMorph===!1&&mt.morphTexture!==null||Qt.envMap!==ee||ft.fog===!0&&Qt.fog!==Vt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==at.numPlanes||Qt.numIntersection!==at.numIntersection)||Qt.vertexAlphas!==de||Qt.vertexTangents!==Me||Qt.morphTargets!==qt||Qt.morphNormals!==ve||Qt.morphColors!==Ze||Qt.morphTargetsCount!==fn||Qt.numLightProbeGrids!==Tn(w.state.lightProbeGridArray)?Te=!0:(Qt.outputColorSpace!==Ot||Qt.toneMapping!==Pe)&&(ns=!0):(Te=!0,Qt.__version=ft.version);let pn=Qt.currentProgram;(Te===!0||ns===!0)&&(pn=ns===!0?ui(ft,it,mt,Ot,Pe):Bn(ft,it,mt),F&&ft.isNodeMaterial&&F.onUpdateProgram(ft,pn,Qt));let ko=!1,Di=!1,is=!1,be=pn.getUniforms(),cn=Qt.uniforms;if(N.useProgram(pn.program)&&(ko=!0,Di=!0,is=!0),ft.id!==j&&(j=ft.id,Di=!0),ko||nt!==U){N.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),be.setValue(K,"projectionMatrix",U.projectionMatrix),be.setValue(K,"viewMatrix",U.matrixWorldInverse);let nn=be.map.cameraPosition;nn!==void 0&&nn.setValue(K,$.setFromMatrixPosition(U.matrixWorld)),ae.logarithmicDepthBuffer&&be.setValue(K,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&be.setValue(K,"isOrthographic",U.isOrthographicCamera===!0),nt!==U&&(nt=U,Di=!0,is=!0)}if(Qt.needsLights&&(vn.state.sunShadowMap.length>0&&be.setValue(K,"sunShadowMap",vn.state.sunShadowMap,Q),vn.state.directionalShadowMap.length>0&&be.setValue(K,"directionalShadowMap",vn.state.directionalShadowMap,Q),vn.state.spotShadowMap.length>0&&be.setValue(K,"spotShadowMap",vn.state.spotShadowMap,Q),vn.state.pointShadowMap.length>0&&be.setValue(K,"pointShadowMap",vn.state.pointShadowMap,Q)),mt.isSkinnedMesh){be.setOptional(K,mt,"bindMatrix"),be.setOptional(K,mt,"bindMatrixInverse");let Ve=mt.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),be.setValue(K,"boneTexture",Ve.boneTexture,Q))}mt.isBatchedMesh&&(be.setOptional(K,mt,"batchingTexture"),be.setValue(K,"batchingTexture",mt._matricesTexture,Q),be.setOptional(K,mt,"batchingIdTexture"),be.setValue(K,"batchingIdTexture",mt._indirectTexture,Q),be.setOptional(K,mt,"batchingColorTexture"),mt._colorsTexture!==null&&be.setValue(K,"batchingColorTexture",mt._colorsTexture,Q));let Zn=gt.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&rt.update(mt,gt,pn),(Di||Qt.receiveShadow!==mt.receiveShadow)&&(Qt.receiveShadow=mt.receiveShadow,be.setValue(K,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&it.environment!==null&&(cn.envMapIntensity.value=it.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=S_()),Di){if(be.setValue(K,"toneMappingExposure",T.toneMappingExposure),Qt.needsLights&&Do(cn,is),Vt&&ft.fog===!0&&lt.refreshFogUniforms(cn,Vt),lt.refreshMaterialUniforms(cn,ft,ut,ht,w.state.transmissionRenderTarget[U.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ve=_,nn=0;for(let di of w.state.lightProbeGridArray)di.texture!==null&&(Ve.textures[nn]=di.texture,Ve.min[nn]=di.boundingBox.min,Ve.max[nn]=di.boundingBox.max,Ve.resolution[nn]=di.resolution,nn++);for(let di in Ve)Ve[di].length=nn;cn.probesSH.value=Ve.textures,cn.probesMin.value=Ve.min,cn.probesMax.value=Ve.max,cn.probesResolution.value=Ve.resolution}nr.upload(K,bs(Qt),cn,Q)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(nr.upload(K,bs(Qt),cn,Q),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&be.setValue(K,"center",mt.center),be.setValue(K,"modelViewMatrix",mt.modelViewMatrix),be.setValue(K,"normalMatrix",mt.normalMatrix),be.setValue(K,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let Ve=ft.uniformsGroups;for(let nn=0,di=Ve.length;nn<di;nn++){let iu=Ve[nn];W.update(iu,pn),W.bind(iu,pn)}}return pn}function Do(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.sunLights.needsUpdate=it,U.sunLightShadows.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function Lo(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,it,gt){let ft=pt.get(U);ft.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),pt.get(U.texture).__webglTexture=it,pt.get(U.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:gt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,it){let gt=pt.get(U);gt.__webglFramebuffer=it,gt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(U,it=0,gt=0){z=U,G=it,Y=gt;let ft=null,mt=!1,Vt=!1;if(U){let Ot=pt.get(U);if(Ot.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(K.FRAMEBUFFER,Ot.__webglFramebuffer),st.copy(U.viewport),q.copy(U.scissor),J=U.scissorTest,N.viewport(st),N.scissor(q),N.setScissorTest(J),j=-1;return}else if(Ot.__webglFramebuffer===void 0)Q.setupRenderTarget(U);else if(Ot.__hasExternalTextures)Q.rebindTextures(U,pt.get(U.texture).__webglTexture,pt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let de=U.depthTexture;if(Ot.__boundDepthTexture!==de){if(de!==null&&pt.has(de)&&(U.width!==de.image.width||U.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(U)}}let Wt=U.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Vt=!0);let ee=pt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(ee[it])?ft=ee[it][gt]:ft=ee[it],mt=!0):U.samples>0&&Q.useMultisampledRTT(U)===!1?ft=pt.get(U).__webglMultisampledFramebuffer:Array.isArray(ee)?ft=ee[gt]:ft=ee,st.copy(U.viewport),q.copy(U.scissor),J=U.scissorTest}else st.copy(wt).multiplyScalar(ut).floor(),q.copy(Dt).multiplyScalar(ut).floor(),J=bt;if(gt!==0&&(ft=V),N.bindFramebuffer(K.FRAMEBUFFER,ft)&&N.drawBuffers(U,ft),N.viewport(st),N.scissor(q),N.setScissorTest(J),mt){let Ot=pt.get(U.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ot.__webglTexture,gt)}else if(Vt){let Ot=it;for(let Wt=0;Wt<U.textures.length;Wt++){let ee=pt.get(U.textures[Wt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Wt,ee.__webglTexture,gt,Ot)}}else if(U!==null&&gt!==0){let Ot=pt.get(U.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ot.__webglTexture,gt)}j=-1};function nu(U){let it=pt.get(U);return(it.__readFormat!==U.format||it.__readType!==U.type)&&(it.__readFormat=U.format,it.__readType=U.type,it.__formatReadable=ae.textureFormatReadable(U.format),it.__typeReadable=ae.textureTypeReadable(U.type)),it}this.readRenderTargetPixels=function(U,it,gt,ft,mt,Vt,jt,Ot=0){if(!(U&&U.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&jt!==void 0&&(Wt=Wt[jt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt){N.bindFramebuffer(K.FRAMEBUFFER,Wt);try{let ee=U.textures[Ot],de=ee.format,Me=ee.type;U.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ot);let qt=nu(ee);if(qt.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-ft&&gt>=0&&gt<=U.height-mt&&K.readPixels(it,gt,ft,mt,Et.convert(de),Et.convert(Me),Vt)}finally{let ee=z!==null?pt.get(z).__webglFramebuffer:null;N.bindFramebuffer(K.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(U,it,gt,ft,mt,Vt,jt,Ot=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&jt!==void 0&&(Wt=Wt[jt],Array.isArray(Wt)&&(Wt=Wt[0])),Wt)if(it>=0&&it<=U.width-ft&&gt>=0&&gt<=U.height-mt){N.bindFramebuffer(K.FRAMEBUFFER,Wt);let ee=U.textures[Ot],de=ee.format,Me=ee.type;U.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ot);let qt=nu(ee);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ve),K.bufferData(K.PIXEL_PACK_BUFFER,Vt.byteLength,K.STREAM_READ),K.readPixels(it,gt,ft,mt,Et.convert(de),Et.convert(Me),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Ze=z!==null?pt.get(z).__webglFramebuffer:null;N.bindFramebuffer(K.FRAMEBUFFER,Ze);let Pe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await _d(K,Pe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ve),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Vt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ve),K.deleteSync(Pe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,it=null,gt=0){let ft=Math.pow(2,-gt),mt=Math.floor(U.image.width*ft),Vt=Math.floor(U.image.height*ft),jt=it!==null?it.x:0,Ot=it!==null?it.y:0;Q.setTexture2D(U,0),K.copyTexSubImage2D(K.TEXTURE_2D,gt,0,0,jt,Ot,mt,Vt),N.unbindTexture()},this.copyTextureToTexture=function(U,it,gt=null,ft=null,mt=0,Vt=0){let jt,Ot,Wt,ee,de,Me,qt,ve,Ze,Pe=U.isCompressedTexture?U.mipmaps[Vt]:U.image;if(gt!==null)jt=gt.max.x-gt.min.x,Ot=gt.max.y-gt.min.y,Wt=gt.isBox3?gt.max.z-gt.min.z:1,ee=gt.min.x,de=gt.min.y,Me=gt.isBox3?gt.min.z:0;else{let be=Math.pow(2,-mt);jt=Math.floor(Pe.width*be),Ot=Math.floor(Pe.height*be),U.isDataArrayTexture?Wt=Pe.depth:U.isData3DTexture?Wt=Math.floor(Pe.depth*be):Wt=1,ee=0,de=0,Me=0}ft!==null?(qt=ft.x,ve=ft.y,Ze=ft.z):(qt=0,ve=0,Ze=0);let Ce=Et.convert(it.format),fn=Et.convert(it.type),Qt;it.isData3DTexture?(Q.setTexture3D(it,0),Qt=K.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Q.setTexture2DArray(it,0),Qt=K.TEXTURE_2D_ARRAY):(Q.setTexture2D(it,0),Qt=K.TEXTURE_2D),N.activeTexture(K.TEXTURE0),N.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,it.flipY),N.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),N.pixelStorei(K.UNPACK_ALIGNMENT,it.unpackAlignment);let vn=N.getParameter(K.UNPACK_ROW_LENGTH),Te=N.getParameter(K.UNPACK_IMAGE_HEIGHT),ns=N.getParameter(K.UNPACK_SKIP_PIXELS),pn=N.getParameter(K.UNPACK_SKIP_ROWS),ko=N.getParameter(K.UNPACK_SKIP_IMAGES);N.pixelStorei(K.UNPACK_ROW_LENGTH,Pe.width),N.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Pe.height),N.pixelStorei(K.UNPACK_SKIP_PIXELS,ee),N.pixelStorei(K.UNPACK_SKIP_ROWS,de),N.pixelStorei(K.UNPACK_SKIP_IMAGES,Me);let Di=U.isDataArrayTexture||U.isData3DTexture,is=it.isDataArrayTexture||it.isData3DTexture;if(U.isDepthTexture){let be=pt.get(U),cn=pt.get(it),Zn=pt.get(be.__renderTarget),Ve=pt.get(cn.__renderTarget);N.bindFramebuffer(K.READ_FRAMEBUFFER,Zn.__webglFramebuffer),N.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let nn=0;nn<Wt;nn++)Di&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.get(U).__webglTexture,mt,Me+nn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,pt.get(it).__webglTexture,Vt,Ze+nn)),K.blitFramebuffer(ee,de,ee+jt,de+Ot,qt,ve,qt+jt,ve+Ot,K.DEPTH_BUFFER_BIT,K.NEAREST);N.bindFramebuffer(K.READ_FRAMEBUFFER,null),N.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(mt!==0||U.isRenderTargetTexture||pt.has(U)){let be=pt.get(U),cn=pt.get(it);N.bindFramebuffer(K.READ_FRAMEBUFFER,A),N.bindFramebuffer(K.DRAW_FRAMEBUFFER,B);for(let Zn=0;Zn<Wt;Zn++)Di?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,be.__webglTexture,mt,Me+Zn):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,be.__webglTexture,mt),is?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,cn.__webglTexture,Vt,Ze+Zn):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,cn.__webglTexture,Vt),mt!==0?K.blitFramebuffer(ee,de,ee+jt,de+Ot,qt,ve,qt+jt,ve+Ot,K.COLOR_BUFFER_BIT,K.NEAREST):is?K.copyTexSubImage3D(Qt,Vt,qt,ve,Ze+Zn,ee,de,jt,Ot):K.copyTexSubImage2D(Qt,Vt,qt,ve,ee,de,jt,Ot);N.bindFramebuffer(K.READ_FRAMEBUFFER,null),N.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else is?U.isDataTexture||U.isData3DTexture?K.texSubImage3D(Qt,Vt,qt,ve,Ze,jt,Ot,Wt,Ce,fn,Pe.data):it.isCompressedArrayTexture?K.compressedTexSubImage3D(Qt,Vt,qt,ve,Ze,jt,Ot,Wt,Ce,Pe.data):K.texSubImage3D(Qt,Vt,qt,ve,Ze,jt,Ot,Wt,Ce,fn,Pe):U.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Vt,qt,ve,jt,Ot,Ce,fn,Pe.data):U.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Vt,qt,ve,Pe.width,Pe.height,Ce,Pe.data):K.texSubImage2D(K.TEXTURE_2D,Vt,qt,ve,jt,Ot,Ce,fn,Pe);N.pixelStorei(K.UNPACK_ROW_LENGTH,vn),N.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Te),N.pixelStorei(K.UNPACK_SKIP_PIXELS,ns),N.pixelStorei(K.UNPACK_SKIP_ROWS,pn),N.pixelStorei(K.UNPACK_SKIP_IMAGES,ko),Vt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&K.generateMipmap(Qt),N.unbindTexture()},this.initRenderTarget=function(U){pt.get(U).__webglFramebuffer===void 0&&Q.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Q.setTextureCube(U,0):U.isData3DTexture?Q.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Q.setTexture2DArray(U,0):Q.setTexture2D(U,0),N.unbindTexture()},this.resetState=function(){G=0,Y=0,z=null,N.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},b_=new ds(-1,1,1,-1,0,1),Th=class extends me{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},w_=new Th,Qi=class{constructor(t){this._mesh=new ce(w_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,b_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var zl=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pi.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mo=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Hl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new zt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zl(rr),this.copyPass.material.blending=Ai,this.timer=new Kr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(o instanceof Mo?n=!0:o instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var sf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var or=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,o,{type:Ke,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new He(r,o,{type:Ke,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new He(r,o,{type:Ke,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+c,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=sf;this.highPassUniforms=Pi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new zt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pi.clone(rr.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:rr.vertexShader,fragmentShader:rr.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new Se,this._fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new zt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new on({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};or.BlurDirectionX=new zt(1,0);or.BlurDirectionY=new zt(0,1);var vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Zl=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pi.clone(vo.uniforms),this.material=new Js({name:vo.name,uniforms:this.uniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader}),this._fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===eo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===no?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===io?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===so?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ro?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ps&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ah={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},E_=/swiftshader|llvmpipe|softpipe|software|basic render/i,rf=({gpu:i="",phone:t=!1}={})=>E_.test(i)?"plain":t?"light":"full";function of(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var So=null;function af(){if(So!=null)return So;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return So="";let t=i.getExtension("WEBGL_debug_renderer_info");return So=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),So}var Rh={matte:i=>new Ne({color:i,roughness:.85,metalness:0}),metal:i=>new Ne({color:i,roughness:.28,metalness:.9}),glass:i=>new Ne({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new Se({color:i})};function T_(i){let t=new xe(50,32,24),e=t.getAttribute("position"),n=[],s=new It,r=new H,o=new It("#cfd8ea"),a=new It("#5b6478"),l=new It("#14161c"),h=new It("#fff2dc"),c=[new H(.6,.55,.55).normalize(),new H(-.8,.3,-.2).normalize()];for(let M=0;M<e.count;M++){r.fromBufferAttribute(e,M).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let x of c)s.lerp(h,Math.max(0,r.dot(x)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new Jt(n,3));let d=new ls,m=new ce(t,new Se({vertexColors:!0,side:ze}));d.add(m);let g=new ir(i),u=g.fromScene(d,.02);return g.dispose(),t.dispose(),m.material.dispose(),u}function lf({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=T_(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=ja,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let h=l.reduce((d,m)=>Math.max(d,m.distanceTo(a)),1)*1.4+2,c=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,h*2),c.left=c.bottom=-h,c.right=c.top=h,c.near=.1,c.far=h*4,c.updateProjectionMatrix(),t.traverse(d=>{!d.isMesh||!d.material.isMeshStandardMaterial||(d.receiveShadow=!0,d.castShadow=!d.userData.backdrop&&!d.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function cf(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new vi(s),a=new fe(new Ti(1,1).rotateX(-Math.PI/2),new Se({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new ie;return i.forEach((h,c)=>a.setMatrixAt(c,l.makeScale(h.w*e,1,h.d*e).setPosition(h.x,t,h.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var bo=50,hf=9,A_=1.12;pe.tonemapping_pars_fragment=pe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function Yl(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:h=2.2,around:c=1,watch:d=a==null,clock:m=()=>performance.now()}={}){let g=a||rf({gpu:af(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),u=Ah[g],M=[],x=d,f=new Bl({antialias:u.samples>0});f.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,u.ratio)),f.setClearColor(new It(t.bg)),i.appendChild(f.domElement),r&&(f.toneMapping=ps);let y=new ls;e&&(y.fog=new Dr(new It(t.bg),e[0],e[1]));let S=new xn(bo,1,.1,400);y.add(new Qr(16777215,l?s*.35:s));let _=new qr(16777215,h);n==="camera"?(_.position.set(-.5,.9,.45),S.add(_),S.add(_.target),_.target.position.set(0,0,-1),y.add(S)):(_.position.set(20,30,25),y.add(_));let E=l?lf({renderer:f,scene:y,sun:_,size:u.shadows,around:c}):null;function w(){let P=i.clientWidth||300,O=i.clientHeight||300;f.setSize(P,O),p&&(p.setPixelRatio(f.getPixelRatio()),p.setSize(P,O)),S.aspect=P/O,S.updateProjectionMatrix()}let p=null;r&&(p=new Hl(f,new He(1,1,{type:Ke,samples:u.samples})),p.addPass(new Wl(y,S)),p.addPass(new or(new zt(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),p.addPass(new Zl)),w();function b(P){if(g=P,u=Ah[g],f.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,u.ratio)),_.shadow.map?.dispose(),_.shadow.map=null,u.shadows?_.shadow.mapSize.set(u.shadows,u.shadows):f.shadowMap.enabled&&(f.shadowMap.enabled=!1,y.traverse(O=>{O.material&&(O.material.needsUpdate=!0)})),p)for(let O of[p.renderTarget1,p.renderTarget2])O.samples=u.samples,O.dispose();w()}let R=new H,T=new H,D=new zn,F=new H,V=new ie,A=new H,B=1,G="",Y=[0,0],z=()=>{let P=0;return y.traverse(O=>{(O.isMesh||O.isLine||O.isPoints)&&!O.userData.backdrop&&(P+=1+(O.isInstancedMesh?O.count:0)+(O.geometry&&O.geometry.attributes.position?O.geometry.attributes.position.count:0))}),P},j=o?0:.02,nt=o?1:.98,st=P=>{P.sort((ht,ut)=>ht-ut);let O=P.length;return(P[Math.floor(O*j)]+P[Math.min(O-1,Math.floor(O*nt))])/2};function q(){y.updateMatrixWorld(!0);let P=[];return y.traverse(O=>{if(!(!(O.isMesh||O.isLine||O.isPoints)||O.userData.backdrop)){if(O.isInstancedMesh)for(let ht=0;ht<O.count;ht++)O.getMatrixAt(ht,V),P.push(F.setFromMatrixPosition(V).applyMatrix4(O.matrixWorld).clone());else if(D.makeEmpty().expandByObject(O),!D.isEmpty())for(let ht=0;ht<8;ht++)P.push(A.set(ht&1?D.max.x:D.min.x,ht&2?D.max.y:D.min.y,ht&4?D.max.z:D.min.z).clone())}}),P.filter(O=>Number.isFinite(O.x+O.y+O.z))}function J({dist:P,yaw:O,pitch:ht,long:ut=!1,room:xt,fill:Mt=.92,also:wt=[],keep:Dt=[]}){let bt=q().concat(wt.map(v=>new H(v[0],v[1],v[2])));if(G=z(),Y=[0,0],B=1,!bt.length)return R.set(0,0,0),0;R.set(st(bt.map(v=>v.x)),st(bt.map(v=>v.y)),st(bt.map(v=>v.z)));let Ft=f.domElement.clientWidth||1,Xt=f.domElement.clientHeight||1,Ht=xt?xt.top:0,Bt=xt?xt.bottom:Xt,Zt=Math.max(.3*Xt,Bt-Ht),$=Math.sin(O),Pt=Math.cos(O),Nt=Math.sin(ht),Kt=Math.cos(ht),ne=bt.concat(Dt.map(v=>new H(v[0],v[1],v[2]))).map(v=>{let L=v.x-R.x,Z=v.y-R.y,tt=v.z-R.z;return[L*$*Kt+Z*Nt+tt*Pt*Kt,L*Pt-tt*$,-L*$*Nt+Z*Kt-tt*Pt*Nt]}),K=ut?hf:bo,ye=Math.tan(K*Math.PI/360),re=Math.tan(bo*Math.PI/360)/ye,ae=v=>{let L=v.slice(bt.length),Z=v.slice(0,bt.length).sort((at,Ct)=>at-Ct),tt=Z[Math.floor(Z.length*j)],lt=Z[Math.min(Z.length-1,Math.floor(Z.length*nt))],[ct,et]=Z[Z.length-1]-Z[0]<=(lt-tt)*A_?[Z[0],Z[Z.length-1]]:[tt,lt];return[Math.min(ct,...L),Math.max(et,...L)]},N=v=>{let L=v*re,Z=[],tt=[];for(let[lt,ct,et]of ne){let at=L-lt;if(at<=S.near)return null;Z.push(ct/(at*ye*(Ft/Xt))),tt.push(et/(at*ye))}return{x:ae(Z),y:ae(tt)}},_t=v=>!!v&&v.x[1]-v.x[0]<=2*Mt&&v.y[1]-v.y[0]<=2*Mt*Zt/Xt,pt=0,Q=1;for(;!_t(N(Q))&&Q<1e7;)Q*=2;for(let v=0;v<30;v++){let L=(pt+Q)/2;_t(N(L))?Q=L:pt=L}let I=N(Q);return I?(E?.cover(R,bt),B=Q/P,Y=[(I.x[0]+I.x[1])/2*(Ft/2),(1-(I.y[0]+I.y[1])/2)/2*Xt-(Ht+Zt/2)],(I.x[1]-I.x[0])/2*((I.y[1]-I.y[0])/2)*(Xt/Zt)):0}let X=null;return{kinds:Rh,material:(P,O)=>Rh[P](O),contact:cf,get quality(){return g},renderer:f,scene:y,camera:S,resize:w,canvas:f.domElement,fit:J,changed:()=>z()!==G,centre:R,extent(){S.updateMatrixWorld();let P=f.domElement.clientWidth,O=f.domElement.clientHeight,ht=[],ut=[];for(let Ft of q())Ft.applyMatrix4(S.matrixWorldInverse),!(-Ft.z<=S.near)&&(Ft.applyMatrix4(S.projectionMatrix),ht.push((Ft.x+1)/2*P),ut.push((1-Ft.y)/2*O));if(!ht.length)return null;let xt=(Ft,Xt)=>(Ft.sort((Ht,Bt)=>Ht-Bt),[Ft[Math.floor(Ft.length*j)],Ft[Math.min(Ft.length-1,Math.floor(Ft.length*nt))]].map(Ht=>Math.max(0,Math.min(Xt,Ht)))),[Mt,wt]=xt(ht,P),[Dt,bt]=xt(ut,O);return{left:Mt,top:Dt,right:wt,bottom:bt,width:P,height:O}},orbit(P,O,ht,ut,xt=!1){let Mt=B,wt=ht*Mt,Dt=xt?hf:bo,bt=wt*(Math.tan(bo*Math.PI/360)/Math.tan(Dt*Math.PI/360)),Ft=bt-wt,Xt=Math.max(400,bt*3),Ht=f.domElement.clientWidth||1,Bt=f.domElement.clientHeight||1,Zt=S.view;(S.fov!==Dt||S.far!==Xt||!Zt||Zt.offsetX!==Y[0]||Zt.offsetY!==Y[1]||Zt.fullWidth!==Ht||Zt.fullHeight!==Bt)&&(S.fov=Dt,S.far=Xt,S.setViewOffset(Ht,Bt,Y[0],Y[1],Ht,Bt));let $=ut?(T.set(R.x+ut.x*wt,R.y,R.z+ut.z*wt),T):R;e&&(y.fog.near=e[0]*Mt+Ft,y.fog.far=e[1]*Mt+Ft),S.position.set($.x+Math.sin(P)*Math.cos(O)*bt,$.y+Math.sin(O)*bt,$.z+Math.cos(P)*Math.cos(O)*bt),S.lookAt($),X&&X.position.copy(S.position),S.updateMatrixWorld()},sky({top:P,haze:O,stars:ht=0,starColor:ut="#ffffff"}){X&&(y.remove(X),X.traverse(Ht=>{Ht.geometry&&(Ht.geometry.dispose(),Ht.material.dispose())}));let xt=300,Mt=new xe(xt,24,16),wt=Mt.getAttribute("position"),Dt=[],bt=new It(O),Ft=new It(P),Xt=new It;for(let Ht=0;Ht<wt.count;Ht++){let Bt=Math.max(0,Math.min(1,wt.getY(Ht)/xt/.5));Xt.copy(bt).lerp(Ft,Bt*Bt*(3-2*Bt)),Dt.push(Xt.r,Xt.g,Xt.b)}if(Mt.setAttribute("color",new Jt(Dt,3)),X=new ce(Mt,new Se({vertexColors:!0,side:ze,fog:!1,depthTest:!1,depthWrite:!1})),X.renderOrder=-10,X.frustumCulled=!1,X.userData.backdrop=!0,ht>0){let Ht=[];for(let Zt=0;Zt<ht;Zt++){let $=Zt*2654435761%6283/1e3,Pt=.12+Zt*40503%1e3/1e3*.85,Nt=Math.sqrt(1-Pt*Pt);Ht.push(Math.cos($)*Nt*xt*.98,Pt*xt*.98,Math.sin($)*Nt*xt*.98)}let Bt=new cs(new me().setAttribute("position",new Jt(Ht,3)),new Hi({color:ut,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Bt.renderOrder=-9,Bt.frustumCulled=!1,Bt.userData.backdrop=!0,X.add(Bt)}y.add(X),X.position.copy(S.position),f.setClearColor(bt),e&&y.fog.color.copy(bt)},render(){let P=x&&g!=="plain",O=P?m():0;if(p&&y.children.some(ut=>ut.isMesh||ut.isPoints||ut.isLine||ut.isGroup)?p.render():f.render(y,S),!P||(f.getContext().finish(),M.push(m()-O),M.length<20))return;let ht=of(g,M);ht===g?x=!1:(M.length=0,b(ht),this.render())},cost(){let P=f.info;P.autoReset=!1,P.reset();let O=performance.now();this.render(),f.getContext().finish();let ht={calls:P.render.calls,triangles:P.render.triangles,ms:performance.now()-O};return P.autoReset=!0,ht},snapshot(){return this.render(),f.domElement.toDataURL("image/png")},dispose(){y.traverse(P=>{P.geometry&&P.geometry.dispose(),P.material&&P.material.dispose(),P.isInstancedMesh&&P.dispose()}),p&&p.dispose(),E?.dispose(),f.dispose(),f.domElement.remove()}}}function uf(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:d}){let m=i.canvas,g={yaw:t,pitch:e,dist:n,x:0,z:0},u=new Map,M=1.55,x=.75,f=l?{pitch:e,yaw:t}:{pitch:M,yaw:0},y={pitch:e},S=!1,_=!l,E=!1,w=null,p=0;m.style.touchAction="none";let b=A=>Math.max(s,Math.min(r,A)),R=A=>Math.max(o,Math.min(a,A)),T=A=>Math.max(-.7,Math.min(.7,A)),D=(A,B)=>{let G=2*Math.tan(25*Math.PI/180)/(m.clientHeight||300);g.x=T(g.x-(Math.cos(g.yaw)*A+Math.sin(g.yaw)*B)*G),g.z=T(g.z+(Math.sin(g.yaw)*A-Math.cos(g.yaw)*B)*G)},F=()=>{let[A,B]=[...u.values()];return Math.hypot(A.x-B.x,A.y-B.y)},V={pointerdown(A){u.set(A.pointerId,{x:A.clientX,y:A.clientY});try{m.setPointerCapture(A.pointerId)}catch{}u.size===1?(E=!1,w={x:A.clientX,y:A.clientY}):(E=!0,p=F())},pointermove(A){let B=u.get(A.pointerId);if(!B){A.pointerType==="mouse"&&d&&d(A.clientX,A.clientY);return}let G=A.clientX-B.x,Y=A.clientY-B.y;if(B.x=A.clientX,B.y=A.clientY,u.size===2){let z=F();p>0&&z>0&&(g.dist=b(g.dist*p/z),S=!0,h()),p=z;return}!E&&Math.abs(A.clientX-w.x)+Math.abs(A.clientY-w.y)>4&&(E=!0),E&&(S=!0,_?(g.yaw-=G*.008,g.pitch=R(g.pitch+Y*.008)):D(G,Y),h())},pointerup(A){u.delete(A.pointerId)&&!E&&!u.size&&c&&c(A.clientX,A.clientY)},pointercancel(A){u.delete(A.pointerId)},wheel(A){A.preventDefault(),S=!0,g.dist=b(g.dist*(1+Math.sign(A.deltaY)*.08)),h()}};for(let[A,B]of Object.entries(V))m.addEventListener(A,B,{passive:A!=="wheel"});return{get yaw(){return g.yaw},get pitch(){return g.pitch},get dist(){return g.dist},get x(){return g.x},get z(){return g.z},rest:()=>_?{yaw:t,pitch:l?R(x):y.pitch,long:!1}:{...f,long:!l},open(A){y.pitch=A==null?e:R(A),!S&&_&&!l&&(g.pitch=y.pitch)},set(A){Object.assign(g,A),g.dist=b(g.dist),g.pitch=_?R(g.pitch):f.pitch,g.x=T(g.x),g.z=T(g.z),h()},get tilted(){return _},tilt(A=!_){return _=!!A,_?l?g.pitch=R(x):(S=!1,Object.assign(g,{yaw:t,pitch:y.pitch,x:0,z:0})):Object.assign(g,f),h(),_},apply(){i.orbit(g.yaw,g.pitch,g.dist,g,!l&&!_)},dispose(){for(let[A,B]of Object.entries(V))m.removeEventListener(A,B)}}}var wo=new H;function ar(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;wo.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-wo.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return wo.applyMatrix4(e.projectionMatrix),{x:(wo.x+1)/2*n,y:(1-wo.y)/2*s,depth:r,px:o/r}}function df(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let d of t){let m=ar(i,d.at);if(!m)continue;let g=Math.hypot(m.x-e,m.y-n),u=d.r*m.px;g<=u&&d.under?m.depth<l&&(l=m.depth,a=d.key):g<=u?m.depth<o&&(o=m.depth,r=d.key):g-u<=s&&g-u<c&&(c=g-u,h=d.key)}return r||a||h}var Eo=(i,t)=>(Object.assign(i.style,t),i),R_=30,C_=7,I_=4,P_=500;function Ch(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(F,V,A)=>{let B=document.createElement(F);return Eo(B,V),(A||r).appendChild(B),B},r=Eo(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let d=s("div",{position:"absolute",inset:"0"});d.className="vgv-labels";let m=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});m.className="vgv-rings";let g=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});g.className="vgv-controls";let u=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});u.className="vgv-tip",r.appendChild(h);let M=40,x=24;function f(F,{label:V,title:A,run:B,off:G},Y){let z=s("button",Object.assign({pointerEvents:G?"none":"auto",cursor:"pointer",minHeight:M+"px",height:"auto",minWidth:M+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:G?"0.35":"1",lineHeight:"1.2"},Y||{}),F);return z.type="button",z.textContent=V,z.disabled=!!G,A&&(z.title=A,z.setAttribute("aria-label",A)),z.addEventListener("click",j=>{j.stopPropagation(),B()}),z}let y=F=>{let V=F.canvas.getBoundingClientRect(),A=r.getBoundingClientRect();return{x:V.left-A.left,y:V.top-A.top}},S=null,_=[],E=null,w=!1,p={},b=null,R=[],T=()=>{let F=l.querySelector(".vgv-mark");if(F&&F.remove(),!b)return;let V=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);V.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},V),V.append(b)},D=()=>{if(h.style.display=E&&w?"flex":"none",h.replaceChildren(),!(!E||!w)){if(E.plain){let F=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);F.textContent=E.plain}E.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=E.about);for(let F of E.insights||[]){let V=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},V).textContent=F.text;let A=[...F.run?[{label:F.label||"Show",title:F.title||F.label||"Show",run:F.run}]:[],...F.extra||[]];for(let B of A)f(V,B,{minHeight:M+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(F){a.textContent=F||""},explain(F){E=F||null,l.replaceChildren();for(let V of E&&E.legend||[]){let A=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:V.color,display:"inline-block",flex:"none"},A),s("span",{},A).textContent=V.text}E||(w=!1),T(),D(),this.controls(p)},card(F){w=!!F&&!!E,D(),this.controls(p)},mark(F){b=F||null,T()},rings(F,V){for(;R.length<F.length;){let z=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},m);R.push(z)}let A=y(V),B=F.length>R_,G=i.clientWidth<P_?I_:C_,Y=l.querySelector(".vgv-mark i");Y&&(Y.style.background=B?t.warn:""),R.forEach((z,j)=>{let nt=F[j],st=nt&&ar(V,nt.at);if(!st){z.style.display="none";return}st.x+=A.x,st.y+=A.y;let q=Math.max(4,Math.min(24,nt.r*st.px))+4,J=B?G:2*q+(nt.n>1?8:0);B&&(st.x+=(q-4)*.7,st.y-=(q-4)*.7),Eo(z,{display:"",width:J+"px",height:J+"px",border:`2px solid ${t.warn}`,background:B?t.warn:"",boxShadow:nt.n>1&&!B?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(st.x-J/2)}px, ${Math.round(st.y-J/2)}px)`})})},controls(F={}){p=F;let{at:V="bottom",lines:A=[],buttons:B=[]}=F,G=E&&V==="bottom"?[...B,{label:w?"Close":"Insights",title:w?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{w=!w,D(),this.controls(p)}}]:B;if(g.replaceChildren(),Eo(g,V==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),A.forEach((Y,z)=>{s("div",{textAlign:"center",textShadow:e,color:z||V!=="centre"?t.muted:t.fg,fontWeight:z||V!=="centre"?"400":"600",fontSize:z||V!=="centre"?"13px":"14px"},g).textContent=Y}),G.length){let Y=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},g);G.forEach(z=>f(Y,z,z.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(F,V){c.replaceChildren(),c.style.display=F?"flex":"none",F&&f(c,{label:`${F}  \u2715`,title:`${F}. Clear`,run:V},{borderRadius:"18px",fontWeight:"400"})},labels(F){d.replaceChildren(),_=F.map(V=>{let A={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:V.color||t.fg,textShadow:e,font:`${V.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},B=V.run?f(d,{label:V.text,title:V.title,run:V.run},Object.assign(A,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",A,d);return V.run||(B.textContent=V.text),{l:V,n:B,w:B.offsetWidth,h:B.offsetHeight}})},tip(F,V,A){u.style.display=F?"block":"none",F&&(u.textContent=F,Eo(u,{left:Math.max(4,Math.min(r.clientWidth-264,V+14))+"px",top:Math.max(4,A+16)+"px"}))},room(F){let V=y(F),A=F.canvas.clientHeight,B=g.firstElementChild,G=B&&p.at!=="centre"?g.offsetTop+B.offsetTop-V.y:A;return{top:Math.max(0,o.offsetTop+o.offsetHeight-V.y),bottom:Math.min(A,G)}},under(F){S=F},place(F){let V=r.clientWidth,A=r.clientHeight,B=[],G=y(F);for(let{l:Y,n:z,w:j,h:nt}of _){let st=ar(F,Y.at);st&&(st.x+=G.x,st.y+=G.y);let q=!!st&&st.x>-j&&st.x<V+j&&st.y>-nt&&st.y<A+nt,J=0,X=0;if(q){J=Math.max(6,Math.min(V-j-6,Y.side==="right"?st.x+(Y.dx||0):st.x-j/2)),X=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(A-110,st.y+(Y.dy||0)-nt/2));let P=()=>B.find(O=>J<O[0]+O[2]&&J+j>O[0]&&X<O[1]+O[3]&&X+nt>O[1]);for(let O=0,ht=P();Y.stack&&ht&&O<3;O++,ht=P())X=ht[1]+ht[3]+2;q=!P()}z.style.display=q?"":"none",q&&(z.style.transform=`translate(${Math.round(J)}px, ${Math.round(X)}px)`,B.push([J,X,j,nt])),Y.run&&(z.style.pointerEvents=q&&S&&S.x+G.x>=J&&S.x+G.x<=J+j&&S.y+G.y>=X&&S.y+G.y<=X+nt?"none":"auto")}},dispose(){r.remove()}}}function Ki(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function U_(i,t,e){let n=Ch(i,e.theme),s=e.onAction||(()=>{}),r=Ki(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function ff(i,t,e){let n;try{n=Yl(i,e.theme,typeof t.stage=="function"?t.stage(e.inputs):t.stage)}catch(R){return console.warn("vault-graph-views: no 3D graphics:",R.message),U_(i,t,e)}let s=Ch(i,e.theme),r=0,o=!1,a=null,l=new Map,h=!1,c=0,d=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{h=!0}),n.canvas.addEventListener("pointerleave",()=>{h=!1});let m=()=>s.rings(l.size?w.targets().filter(R=>R.key.kind==="note"&&l.has(R.key.id)).map(R=>({at:R.at,r:R.r,n:l.get(R.key.id)})):[],n),g=null,u=()=>{let R=s.room(n);return!g||Math.abs(R.top-g.top)>12||Math.abs(R.bottom-g.bottom)>12},M=()=>{(n.changed()||u())&&b(),_.apply(),w.frame&&w.frame(),s.place(n),m()},x=()=>{if(r=0,!o){if(d){let R=performance.now(),T=Math.min(.1,(R-c)/1e3);c=R,w.tick&&w.tick(R/1e3,T),t.drift&&!h&&_.tilted&&_.set({yaw:_.yaw+T*t.drift})}M(),n.render(),d&&f()}},f=()=>{!r&&!o&&(r=requestAnimationFrame(x))},y=(R,T)=>{let D=n.canvas.getBoundingClientRect();return _.apply(),df(n,w.targets(),R-D.left,T-D.top)},S=()=>{s.tip(null),s.under(null),a=null},_=uf(n,{...t.home,onChange:f,onClick(R,T){let D=y(R,T);D&&(w.click(D),S(),f())},onHover(R,T){let D=y(R,T),F=n.canvas.getBoundingClientRect();n.canvas.style.cursor=D?"pointer":"",s.tip(D&&D.tip?D.tip:null,R-F.left,T-F.top),s.under(D?{x:R-F.left,y:T-F.top}:null),f(),(D&&D.kind+D.id)!==(a&&a.kind+a.id)&&(a=D,w.hover&&(w.hover(D),f()))}}),E=()=>{_.tilt(),w.relabel&&w.relabel(),b(),e.onTilt&&e.onTilt(_.tilted)},w=t.build({stage:n,frame:s,orbit:_,invalidate:f,lift:E,...e}),p=R=>n.fit({...R,dist:t.home&&t.home.dist||48,room:s.room(n),fill:t.home&&t.home.fill,also:w.framing&&w.framing(),keep:w.keep&&w.keep()}),b=()=>{_.open(null);let R=_.rest();if(_.tilted&&!R.long&&(n.camera.aspect||1)<.85){let T=[0,.2,.4].map(V=>({...R,pitch:Math.min(t.home&&t.home.maxPitch||1.4,R.pitch+V)})),D=T.map(p),F=0;for(let V=1;V<D.length;V++)D[V]>D[F]*1.12&&(F=V);_.open(T[F].pitch)}p(_.rest()),g=s.room(n)};return b(),f(),{view:t.id,resize(){n.resize(),b(),f()},fits:()=>!w.fits||w.fits(n.camera.aspect||1),keyAt:y,noteAt(R,T){let D=y(R,T);return D&&D.kind==="note"?D.id:null},pageAt(R){_.apply();let T=ar(n,R),D=n.canvas.getBoundingClientRect();return T&&{x:T.x+D.left,y:T.y+D.top}},mark(R,T){l=R instanceof Map?R:new Map(Object.entries(R||{})),s.mark(l.size?T||"needs attention":null),f()},update(R){w.update(R||{}),S(),b(),f()},stat:()=>w.stat(),today:()=>w.today?w.today():null,turn(R){return R&&_.set(R),{yaw:_.yaw,pitch:_.pitch,dist:_.dist}},snapshot(){return M(),n.snapshot()},extent(){return M(),n.extent()},cost(){return M(),n.cost()},tilt(R){return R!==void 0&&!!R!==_.tilted&&(_.tilt(R),w.relabel&&w.relabel(),b(),f()),_.tilted},api:w.api||{},dispose(){o=!0,cancelAnimationFrame(r),_.dispose(),w.dispose&&w.dispose(),s.dispose(),n.dispose()}}}var pf={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var We=i=>!!(i.person||i.ghost||i.moc);function an(i){let t=i.filter(s=>!We(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var en=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},lr=i=>{let t=Math.max(1,...i.filter(e=>!We(e)).map(e=>e.recent||0));return e=>We(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},$i=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!We(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var ln={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function mf(i,t,e,n){let s=new Float64Array(t*12),r=(y,S)=>y[0]*S[0]+y[1]*S[1]+y[2]*S[2],o=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]],a=y=>{let S=Math.hypot(y[0],y[1],y[2])||1;return[y[0]/S,y[1]/S,y[2]/S]},l=(y,S,_)=>{let E=Math.cos(_),w=Math.sin(_);return[y.map((p,b)=>E*p+w*S[b]),S.map((p,b)=>E*p-w*y[b])]},h=i.o.slice(),c=a(i.z),d=a(i.x),m=o(c,d),g=0,u=null,M=null,x=0,f=0;if(n){let y=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+y*y)),f=x*y;let S=n.axis,_=r(S,c);M=a([S[0]-_*c[0],S[1]-_*c[1],S[2]-_*c[2]]),u=o(M,c)}for(let y=0;y<t;y++){let S=i.phase+y*e.turn,_=Math.cos(S),E=Math.sin(S),w=y*12;for(let p=0;p<3;p++)s[w+p]=h[p],s[w+3+p]=_*d[p]+E*m[p],s[w+6+p]=_*m[p]-E*d[p],s[w+9+p]=c[p];if(n&&g>=n.lead){let p=Math.min(1,(g-n.lead)/(n.ease||1)+1e-9),b=p*p*(3-2*p);[c,u]=l(c,u,x*b*e.rise),[u,M]=l(u,M,f*b*e.rise),c=a(c);let R=r(d,c);d=a([d[0]-R*c[0],d[1]-R*c[1],d[2]-R*c[2]]),m=o(c,d)}for(let p=0;p<3;p++)h[p]+=c[p]*e.rise;g+=e.rise}return s}var Ih=null;function To(){if(Ih)return Ih;let i=pf,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let _=0;_<e*3;_++)n[_]=t.charCodeAt(_)*i.q+i.lo[_%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((_,E)=>_.forEach(([w,p])=>{for(let b=0;b<p;b++,l++)s[l]=E+1,r[l]=w})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let _=0;_<e;_++)i.flank.forEach(([E,w],p)=>{(s[_]===2&&r[_]===E||s[_]===3&&r[_]===w)&&(o[_]=p)});let h=12,c=new Map,d=_=>`${Math.floor(n[_*3]/h)},${Math.floor(n[_*3+1]/h)},${Math.floor(n[_*3+2]/h)}`,m=new Uint16Array(e);for(let _=0;_<e;_++){let E=d(_);c.has(E)||c.set(E,[]),c.get(E).push(_)}for(let _=0;_<e;_++){let E=n[_*3],w=n[_*3+1],p=n[_*3+2],b=Math.floor(E/h),R=Math.floor(w/h),T=Math.floor(p/h),D=0;for(let F=-1;F<=1;F++)for(let V=-1;V<=1;V++)for(let A=-1;A<=1;A++)for(let B of c.get(`${b+F},${R+V},${T+A}`)||[]){let G=n[B*3]-E,Y=n[B*3+1]-w,z=n[B*3+2]-p;G*G+Y*Y+z*z<h*h&&D++}m[_]=D}let g=Array.from(m).sort((_,E)=>_-E),u=g[Math.floor(e*.08)],M=g[Math.floor(e*.97)];for(let _=0;_<e;_++)a[_]=1-.72*Math.max(0,Math.min(1,(m[_]-u)/Math.max(1,M-u)));let x=_=>{let E=[0,0,0],w=0;for(let p=0;p<e;p++)_(p)&&(E[0]+=n[p*3],E[1]+=n[p*3+1],E[2]+=n[p*3+2],w++);return E.map(p=>p/(w||1))},f=(_,E)=>{let w=-1,p=-1/0;for(let b=0;b<e;b++)if(_(b)){let R=E(b);R>p&&(p=R,w=b)}return[n[w*3],n[w*3+1],n[w*3+2]]},y=i.pair.map(([_,E,w,p,b])=>({x:_,y:E,z:w,strand:p,base:b,r:ln.ATOM})),S=[];for(let _ of[0,1])for(let E of[0,1]){let w=y.filter(b=>b.strand===_&&b.base===E),p=b=>w.reduce((R,T)=>R+T[b],0)/w.length;S.push({x:p("x"),y:p("y"),z:p("z"),strand:_,base:E,r:E?3.3:3.6})}return Ih={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:y,beads:S,base:[ln.PROTEIN,ln.RNA,ln.TARGET,ln.OTHER],flankAt:i.flank.map((_,E)=>x(w=>o[w]===E)),held:x(_=>s[_]===1&&r[_]<=i.spacer+1||s[_]===2&&r[_]>30-i.spacer),labels:{protein:f(_=>s[_]===0,_=>-n[_*3+1]),rna:f(_=>s[_]===1,_=>Math.hypot(n[_*3],n[_*3+1],n[_*3+2]))}}}function gf(i,t,e){let n=To(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(_=>!We(_)&&(!r||r.has(_.id))).sort((_,E)=>_.id<E.id?-1:_.id>E.id?1:0),l=new Set(a.map(_=>_.id));t&&t.notes.forEach(_=>{l.has(_.path)&&o.set(_.path,_.hits?"hit":"near")});let h=a.filter(_=>o.get(_.id)==="hit"),c=h.find(_=>_.id===e)||h[0]||null,d=c?a.indexOf(c):a.length>>1,m=a.slice(c?d+1:d),g=m.slice(0,s.flank.length).map(_=>_.id),u=m.slice(s.flank.length).map(_=>_.id),M=a.slice(0,d).reverse().map(_=>_.id),x=mf(s.tails.near,u.length,s.step,{...ln.COIL,axis:ln.NEAR_AXIS}),f=mf(s.tails.far,M.length,s.step,{...ln.COIL,axis:ln.FAR_AXIS}),y=new Map,S=new Map;return c&&(y.set(c.id,n.held),S.set(c.id,"held")),g.forEach((_,E)=>{y.set(_,n.flankAt[E]),S.set(_,"flank")}),[[u,x,"near"],[M,f,"far"]].forEach(([_,E,w])=>_.forEach((p,b)=>{y.set(p,[E[b*12],E[b*12+1],E[b*12+2]]),S.set(p,w)})),{pos:y,where:S,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:g,nearIds:u,farIds:M,near:x,far:f,scan:t||null}}var N_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],St=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,$t=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,$n=i=>{let[,t,e]=i.split("-");return`${N_[+t-1]} ${+e}`},Xl=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var Ao=ln.SCALE,Ph=28,F_=.3,cr=i=>[i[0]*Ao,-i[1]*Ao,-i[2]*Ao];function Uh(i,t,e){let n=new qe,s=new fe(t,e,i.n),r=new ie,o=new It;for(let a=0;a<i.n;a++){r.makeScale(ln.ATOM,ln.ATOM,ln.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],rn).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(Ao),n.add(s),{root:n,mesh:s}}var xf={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=To(),l=new Map(e.nodes.map(q=>[q.id,q])),h=q=>l.get(q)?l.get(q).name:q,c=new Ei(1,1),d=new us,{root:m,mesh:g}=Uh(a,c,d);i.scene.add(m);let u=new ie,M=new It,x=(q,J)=>M.setRGB(q[0],q[1],q[2],rn).multiplyScalar(J),f=null,y=null,S=[],_={atoms:0,pairs:0,fine:0,beads:0},E=n.scan||null,w=n.selected||null,p=null,b=null,R=q=>{let J=y.hits.get(q);return J==="hit"?ln.HIT:J==="near"?ln.NEAR:null},T=q=>b&&!b.has(q)?F_:1;function D(){for(let q=0;q<a.n;q++){let J=a.flank[q]>=0?y.flankIds[a.flank[q]]:null,X=J?R(J):null;g.setColorAt(q,x(X||a.base[a.kind[q]],a.shade[q]*(J?T(J):1)))}g.instanceColor.needsUpdate=!0}function F(){f&&(m.remove(f),f.dispose());let q=[y.nearIds,y.farIds].reduce((X,P)=>X+Math.min(P.length,Ph)*a.pair.length+Math.max(0,P.length-Ph)*a.beads.length,0);f=new fe(c,d,Math.max(q,1)),f.count=q;let J=0;_={atoms:a.n,pairs:y.nearIds.length+y.farIds.length,fine:0,beads:0},[[y.nearIds,y.near,!0],[y.farIds,y.far,!1]].forEach(([X,P,O])=>X.forEach((ht,ut)=>{let xt=ut<Ph,Mt=ut*12,wt=R(ht),Dt=T(ht);xt?_.fine++:_.beads++;for(let bt of xt?a.pair:a.beads){u.makeScale(bt.r,bt.r,bt.r).setPosition(P[Mt]+P[Mt+3]*bt.x+P[Mt+6]*bt.y+P[Mt+9]*bt.z,P[Mt+1]+P[Mt+4]*bt.x+P[Mt+7]*bt.y+P[Mt+10]*bt.z,P[Mt+2]+P[Mt+5]*bt.x+P[Mt+8]*bt.y+P[Mt+11]*bt.z),f.setMatrixAt(J,u);let Ft=bt.strand===0===O?ln.OTHER:ln.TARGET;f.setColorAt(J++,x(wt&&(bt.base||!xt)?wt:Ft,(bt.base?.78:1)*Dt))}})),_.atoms+=J,m.add(f)}let V=()=>{if(!E)return`${St(y.all.length,"note")} \xB7 no guide`;let q=`\u201C${E.guide}\u201D${E.where?" "+E.where:""}`,J=[...y.hits.values()].filter(X=>X==="near").length;return y.sites.length?`${q}: exact in ${St(y.sites.length,"note")} of ${y.all.length}${J?` \xB7 look-alikes in ${J}`:""}`:`${q}: no match in ${St(y.all.length,"note")}`},A={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},B=()=>y.sites.findIndex(q=>q.id===y.site);function G(q){let J=y.sites.length;J&&(p=y.sites[(B()+q+J)%J].id,nt(),o())}function Y(q){y.hits.get(q)==="hit"&&(p=q,nt(),o())}function z(){t.stat(V());let q=[{text:"Cas9 protein",at:cr(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:E?`RNA \xB7 ${$t(E.guide,24)}`:"RNA",at:cr(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:cr(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:y.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!y.sites.length)return r("guide-scan");b=new Set(y.sites.map(X=>X.id)),j(),o()}}],J=y.site||(w&&y.pos.has(w)?w:null);if(J&&q.unshift({text:$t(h(J),34),at:cr(y.pos.get(J)),strong:!0,dy:30,run:()=>s(J),title:`Open ${h(J)}`}),t.labels(q),t.chip(b?`Exact matches of \u201C${$t(E.guide,24)}\u201D`:null,()=>{b=null,j(),o()}),!E)t.controls({lines:[`${St(y.all.length,"note")}, a base pair each. No guide yet.`],buttons:[A]});else if(!y.sites.length)t.controls({lines:[`No \u201C${$t(E.guide,24)}\u201D in these ${St(y.all.length,"note")}.`],buttons:[A]});else{let X=y.sites.length===1;t.controls({lines:[`Site ${B()+1} of ${y.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:X,run:()=>G(-1)},{label:h(y.site),title:`Open ${h(y.site)}`,wide:!0,run:()=>s(y.site)},{label:"\u203A",title:"Next site",off:X,run:()=>G(1)}]})}}function j(){D(),F(),z()}function nt(){y=gf(e.nodes,E,p),b&&!y.sites.length&&(b=null),S=[];for(let[q,J]of y.pos){let X=y.where.get(q);S.push({at:cr(J),r:(X==="held"?14:X==="flank"?6:7)*Ao,key:{kind:"note",id:q,tip:h(q)}})}j()}function st(){w&&y.hits.get(w)==="hit"&&y.site!==w?(p=w,nt()):p=y.site}return nt(),st(),{targets:()=>S,click(q){w=q.id,y.hits.get(q.id)==="hit"?(p=q.id,nt()):z(),s(q.id)},update(q){"scan"in q&&(E=q.scan||null,b=null),"selected"in q&&(w=q.selected||null),nt(),st()},stat:V,today(){if(!y.site)return null;let q=y.sites.length;return{text:`Cas9 is on ${h(y.site)}: site ${B()+1} of ${q} for \u201C${E.guide}\u201D`,label:q>1?"Next site":"Open it",run:()=>q>1?G(1):s(y.site)}},api:{layout:()=>y,drew:()=>_,at:q=>y.pos.has(q)?cr(y.pos.get(q)):null,step:G,go:Y,highlighted:()=>b?[...b]:null}}}};var D_=new H(0,1,0),Nh=new H,Jl=new H,yf=new H,L_=new H,_f=new Je,k_=new It;function ys(i,t,e,n){Nh.set(t[0],t[1],t[2]),Jl.set(e[0],e[1],e[2]).sub(Nh);let s=Jl.length()||1e-6;return yf.copy(Nh).addScaledVector(Jl,.5),_f.setFromUnitVectors(D_,Jl.multiplyScalar(1/s)),i.compose(yf,_f,L_.set(n,s,n))}function Dn(i,t,e,n){let s=new fe(i,t,Math.max(1,e.length)),r=new ie;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,k_.set(l))}),s}var Fh=null;function B_(){if(Fh||typeof document>"u")return Fh;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Fh=new vi(i)}function Ie(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new me().setAttribute("position",new Jt(new Float32Array(Math.max(1,i)*3),3)),o=new cs(r,new Hi({color:n,size:e*2,map:B_(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:qn,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let d=t(c,l);h.setXYZ(c,d[0],d[1],d[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function Ui(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var Fe=(i,t,e)=>"#"+new It(i).lerp(new It(t),e).getHexString();var jl=18,Mf=4,ql="#facc15",vf="#7dd3fc",Sf=10,O_=6,Ql=34,V_=6.5,z_=2.5,Dh=12;function G_(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([f,y],S)=>{for(let _=f;_<=y&&_<t.n;_++)s[_]=S});let a=t.X.map(f=>[f[0]*jl,f[1]*jl,(f[2]||0)*jl]),l=a.map(f=>[...f]),h=[],c=e?1:0,d=e?0:1,m=e?-1:1,g=0;n.forEach((f,y)=>{let S=l.map((b,R)=>R).filter(b=>s[b]===y),_=[0,1,2].map(b=>S.reduce((R,T)=>R+a[T][b]/S.length,0)),E=V_*Math.cbrt(S.length/(t.n/n.length)),w=Math.max(0,...S.map(b=>Math.hypot(...a[b].map((R,T)=>R-_[T])))),p=[0,0,0];p[c]=m*(g+E),p[d]=(y%2?-1:1)*E*(e?1.5:.3),p[2]=(y%2?1:-1)*E*.25,g+=2*E+z_,S.forEach((b,R)=>{let T=w>1e-9?a[b].map((D,F)=>(D-_[F])*(E/w)):[Math.cos(R*2.4)*E*.6,(R/S.length-.5)*E,Math.sin(R*2.4)*E*.6];l[b]=T.map((D,F)=>D+p[F])}),h.push({c:p,r:E})});let u=t.loops.map(f=>{let y=l[f.a],S=l[f.b],_=[0,1,2].map(E=>(y[E]+S[E])/2);return _[d]+=Math.hypot(...y.map((E,w)=>E-S[w]))*(e?.28:.42),_}),M=[...l,...t.loops.map((f,y)=>u[y].map((S,_)=>(S+(l[f.a][_]+l[f.b][_])/2)/2))],x=[0,1,2].map(f=>(Math.min(...M.map(y=>y[f]))+Math.max(...M.map(y=>y[f])))/2);for(let f of[...l,...u,...h.map(y=>y.c)])for(let y=0;y<3;y++)f[y]-=x[y];i.rows.forEach((f,y)=>{for(let S of new Set(f)){let _=i.ids[S];r.has(_)||r.set(_,[]),r.get(_).push(y)}});for(let[f,y]of r){let S=h.map((D,F)=>y.filter(V=>s[V]===F).length),_=S.lastIndexOf(Math.max(...S)),E=y.filter(D=>s[D]===_),w=[0,0,0],p=en(f),b=p%628/100,R=(p>>>10)%314/100-1.57,T=jl*.07;for(let D of E)for(let F=0;F<3;F++)w[F]+=l[D][F]/E.length;o.set(f,[w[0]+Math.cos(b)*Math.cos(R)*T,w[1]+Math.sin(R)*T,w[2]+Math.sin(b)*Math.cos(R)*T])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:u}}function H_(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var bf={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,d=r.fold,m=d.n;if(m<Mf){let W=()=>`${St(m,"day")} of journals`;return t.stat(W()),t.controls({at:"centre",lines:[`Genome fold needs ${Mf} days of journals that name notes.`,`${St(m,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:W,today:()=>null,api:{empty:!0}}}let g=(i.camera.aspect||1)<1,u=G_(c,d,g),M=new Map(s.nodes.map(W=>[W.id,W])),x=an(s.nodes),f=[...u.notes.keys()].filter(W=>M.has(W)),y=new Map(f.map(W=>[W,x(M.get(W))])),S=W=>.12+.34*Math.sqrt(Math.max(0,y.get(W))),_=l.palette,E=W=>_[W%_.length],w=new ie,p=new It,b=W=>(i.scene.add(W),W),R=g,T=new Xs(u.beads.map(W=>new H(...W)),!1,"centripetal");T.getPointAt=(W,vt)=>T.getPoint(W,vt),T.getTangentAt=(W,vt)=>T.getTangent(W,vt);let D=(m-1)*Dh,F=10,V=new Zi(T,D,.13,F),A=[];for(let W=0;W<=D;W++){let vt=Math.min(Math.floor(W/Dh),m-2),dt=u.domainOf[vt],Rt=u.domainOf[vt+1],At=W/Dh-vt;p.set(E(At<.5?dt:Rt)),dt!==Rt&&p.lerp(new It(l.bg),.55*Math.sin(Math.PI*At));for(let Tt=0;Tt<=F;Tt++)A.push(p.r,p.g,p.b)}V.setAttribute("color",new Jt(A,3));let B=b(new ce(V,new Ne({vertexColors:!0,roughness:.4,metalness:.15}))),G=b(new fe(new xe(1,20,14),new Ne({roughness:.35,metalness:.15}),m)),Y=b(new fe(new xe(1,16,12),new Ne({roughness:.4}),Math.max(f.length,1)));Y.count=f.length,Y.frustumCulled=G.frustumCulled=!1;function z(W,vt){let dt=[...new Set(c.rows[W].filter(Tt=>c.rows[vt].includes(Tt)))].map(Tt=>c.ids[Tt]),Rt=Xl(c.days[W],c.days[vt]),At=`${$n(c.days[W])} and ${$n(c.days[vt])}`;return{a:W,b:vt,ids:dt,apart:Rt,pair:At,tip:`${At}: ${St(dt.length,"note")} named on both, ${St(Rt,"day")} apart`}}let j=new Se({color:ql,transparent:!0,opacity:.8}),nt=new xe(.24,12,8),st=d.loops.map((W,vt)=>{let dt=u.beads[W.a],Rt=u.beads[W.b],At=new wi(new H(...dt),new H(...u.arcs[vt]),new H(...Rt)),Tt=At.getPoint(.5),te=b(new ce(new Zi(At,32,.035+.015*Math.min(4,W.count),6),j)),Le=b(new ce(nt,j));return Le.position.copy(Tt),{...z(W.a,W.b),k:vt,count:W.count,arc:At,body:te,dot:Le,mid:[Tt.x,Tt.y,Tt.z]}}),q=[...st].sort((W,vt)=>vt.count-W.count||vt.apart-W.apart||W.k-vt.k),J=new hs(1,1.18,40),X=W=>b(new ce(J,new Se({color:W,side:Ae,fog:!1}))),P=X(l.fg),O=X(l.accent);P.position.set(...u.beads[m-1]),P.scale.setScalar(.62);let ht=b(new un(new me,new Qe({color:l.accent,transparent:!0,opacity:.7})));ht.frustumCulled=!1;let ut=Ql/m,xt=W=>-Ql/2+(W+.5)*ut,Mt=(W,vt)=>[xt(W),0,xt(vt)],wt=H_(c.rows),Dt=wt.reduce((W,vt)=>Math.max(W,vt.count),1),bt=[...u.beads.map((W,vt)=>({i:vt,j:vt})),...wt.flatMap(W=>[{i:W.a,j:W.b,count:W.count},{i:W.b,j:W.a,count:W.count}])],Ft=new Set(st.map(W=>`${W.a}-${W.b}`)),Xt=b(new fe(new Ue(ut*.88,.1,ut*.88),new Se({fog:!1,toneMapped:!1}),bt.length));Xt.frustumCulled=!1;let Ht=[];d.domains.forEach(([W,vt],dt)=>{let Rt=xt(W)-ut/2,At=xt(Math.min(vt,m-1))+ut/2,Tt=[Rt,.1,Rt,At,.1,Rt,At,.1,Rt,At,.1,At,At,.1,At,Rt,.1,At,Rt,.1,At,Rt,.1,Rt];Ht.push(b(new un(new me().setAttribute("position",new Jt(Tt,3)),new Qe({color:E(dt),fog:!1}))))});let Bt=r.selected||null,Zt=null,$=null,Pt=!e.tilted,Nt=[],Kt=()=>Zt&&u.notes.has(Zt)?Zt:Bt&&u.notes.has(Bt)?Bt:null,ne=null;function K(){let W=Kt();if($)return st.filter(dt=>dt.a===$.a&&dt.b===$.b);let vt=ne===null?[]:st.filter(dt=>dt.a===ne||dt.b===ne);return vt.length?vt:W?st.filter(dt=>dt.ids.includes(W)):q.slice(0,Sf)}let ye=7,re=Ie(ye,(W,vt)=>T.getPoint(((vt*5-W*.18)%m+m)%m/m).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ae=Sf*2,N=Ie(ae,(W,vt)=>{let dt=Nt.length,Rt=W%Math.max(1,2*dt),At=Nt[Rt%Math.max(1,dt)];return At?At.arc.getPoint((vt*.12+(Rt>=dt?.5:0)+Rt%dt*.137)%1).toArray():u.beads[m-1]},{size:4,color:ql,opacity:1}),_t=[re,N],pt=0;for(let W of _t)b(W.object);i.sky({top:"#04060c",haze:"#0e121c"});let Q=W=>M.get(W)?M.get(W).name:W,I=()=>`${St(m,"day")} \xB7 ${St(d.domains.length,"stretch","stretches")} \xB7 ${St(d.loops.length,"loop")}`,v=q[0]||null,L=[...f].sort((W,vt)=>y.get(vt)-y.get(W)).slice(0,R?4:O_),Z=W=>W.filter(vt=>M.has(vt));function tt(){let W=Kt(),vt=W?new Set(u.daysOf.get(W)):null,dt=$?new Set($.ids):null;for(let At=0;At<m;At++){let Tt=$&&($.a===At||$.b===At),te=Tt?.55:vt&&vt.has(At)?.45:.24;w.makeScale(te,te,te).setPosition(...u.beads[At]),G.setMatrixAt(At,w),G.setColorAt(At,p.set(E(u.domainOf[At])).multiplyScalar(vt&&!vt.has(At)||$&&!Tt?.35:1))}f.forEach((At,Tt)=>{let te=S(At)*(At===W||dt&&dt.has(At)?1.35:1);w.makeScale(te,te,te).setPosition(...u.notes.get(At)),Y.setMatrixAt(Tt,w),Y.setColorAt(Tt,p.set(_[(M.get(At).cluster||0)%_.length]).multiplyScalar(dt&&!dt.has(At)||W&&At!==W?.25:.8))});for(let At of[G,Y])At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0),At.boundingSphere=null;let Rt=[];if(W)for(let At of u.daysOf.get(W))Rt.push(...u.notes.get(W),...u.beads[At]);ht.geometry.dispose(),ht.geometry=new me().setAttribute("position",new Jt(Rt,3))}function lt(){let W=Kt(),vt=W?new Set(u.daysOf.get(W)):null;bt.forEach((dt,Rt)=>{let At=$&&(dt.i===$.a&&dt.j===$.b||dt.i===$.b&&dt.j===$.a),Tt=!$&&!vt?!0:At||vt&&vt.has(dt.i)&&vt.has(dt.j)||$&&dt.i===dt.j&&(dt.i===$.a||dt.i===$.b);dt.i===dt.j?p.set(E(u.domainOf[dt.i])):p.set(Fe(l.bg,Ft.has(`${Math.min(dt.i,dt.j)}-${Math.max(dt.i,dt.j)}`)?ql:vf,.3+.7*(dt.count/Dt))),At&&p.set(l.fg),Tt||p.lerp(new It(l.bg),.75),w.makeScale(1,1,1).setPosition(...Mt(dt.i,dt.j)),Xt.setMatrixAt(Rt,w),Xt.setColorAt(Rt,p)}),Xt.instanceMatrix.needsUpdate=!0,Xt.instanceColor&&(Xt.instanceColor.needsUpdate=!0),Xt.boundingSphere=null}let ct=W=>({title:`Open the journal of ${c.days[W]}`,run:()=>o(c.paths[W])});function et(){let W=Kt(),vt=[],dt=(Rt,At)=>({text:$t(Q(Rt),26),at:u.notes.get(Rt),dy:14,run:()=>ot(Rt),title:`Open ${Q(Rt)}`,...At});if(Pt){d.domains.forEach(([At,Tt],te)=>{Tt-At>=3&&vt.push({text:$n(c.days[At]),at:[xt(At),0,-Ql/2-1],color:E(te)})});let Rt=$?[$.a,$.b]:W?u.daysOf.get(W).slice(-3):[0,m-1];for(let At of Rt)vt.push({text:$n(c.days[At]),at:[-Ql/2-2.6,0,xt(At)],strong:!!$,...$?ct(At):{}})}else{if(W&&vt.push(dt(W,{text:$t(Q(W),34),strong:!0,dy:-22})),$)for(let Rt of[$.a,$.b])vt.push({text:$n(c.days[Rt]),at:u.beads[Rt],strong:!0,dy:-20,...ct(Rt)});$||d.domains.forEach(([Rt,At],Tt)=>{let te=u.knots[Tt];At-Rt>=3&&vt.push({text:`${$n(c.days[Rt])} \u2013 ${$n(c.days[Math.min(At,m-1)])}`,at:[te.c[0],te.c[1]-te.r,te.c[2]],color:E(Tt),dy:16,strong:!0})});for(let Rt of $?Z($.ids).slice(0,6):W?[]:L)Rt!==W&&vt.push(dt(Rt))}t.labels(vt)}function at(){let W=Bt&&u.notes.has(Bt)&&M.has(Bt)?Bt:null,vt={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},dt={label:"Clear",title:"Show the whole strand",run:()=>rt(null)},Rt=Pt?"A square is two days: press one":"Pick a day, a note or a loop",At=v?[{label:"Strongest loop",title:v.tip,run:()=>C(v)}]:[];if($){let Tt=Z($.ids);Rt=Tt.length?`${$.pair} both name ${$t(Tt.map(Q).join(", "),R?40:80)}`:`${$.pair} name no note in common`,At=[...Tt.slice(0,R?1:3).map(te=>({label:$t(Q(te),18),title:`Open ${Q(te)}`,run:()=>ot(te)})),...R?[]:[$.a,$.b].map(te=>({label:$n(c.days[te]),...ct(te)})),dt]}else if(W){let Tt=st.filter(te=>te.ids.includes(W));Rt=`${$t(Q(W),40)} \xB7 named on ${St(u.daysOf.get(W).length,"day")} \xB7 in ${St(Tt.length,"loop")}`,At=[...Tt.length?[{label:"Its strongest loop",title:Tt[0].tip,run:()=>C(q.find(te=>te.ids.includes(W)))}]:[],dt]}t.controls({lines:[Rt],buttons:[...At,vt]})}function Ct(){Nt=Pt?[]:K();for(let W of st)W.body.visible=W.dot.visible=Nt.includes(W);for(let W of[B,G,Y,ht,re.object])W.visible=!Pt;P.visible=!Pt,N.object.visible=!Pt&&Nt.length>0,Xt.visible=Pt;for(let W of Ht)W.visible=Pt;O.visible=!Pt&&!!(Bt&&u.notes.has(Bt)&&M.has(Bt)),O.visible&&(O.position.set(...u.notes.get(Bt)),O.scale.setScalar(S(Bt)+.25)),Pt?lt():tt(),N.tick(pt),et(),at(),t.stat(I())}function C(W){$=W,ne=null,Ct(),h()}function rt(W){Bt=W,$=null,Ct(),h()}function ot(W){Bt=W,$=null,Ct(),h(),o(W)}let yt=W=>`${c.days[W]} \xB7 ${St(new Set(c.rows[W]).size,"note")} named`,Et=[...u.beads.map((W,vt)=>({at:W,r:.4,key:{kind:"day",id:vt,tip:yt(vt)}})),...f.map(W=>({at:u.notes.get(W),r:S(W),key:{kind:"note",id:W,tip:Q(W)}}))],Ut=[...u.beads.map((W,vt)=>({at:Mt(vt,vt),r:ut*.45,key:{kind:"day",id:vt,tip:yt(vt)}})),...wt.flatMap(W=>{let vt=z(W.a,W.b).tip;return[[W.a,W.b],[W.b,W.a]].map(([dt,Rt])=>({at:Mt(dt,Rt),r:ut*.45,key:{kind:"cell",id:`${dt}-${Rt}`,tip:vt}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${d.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:E(0),text:"a day; one colour a stretch"},{color:ql,text:"a loop: far-apart days, same notes"},{color:vf,text:"grid: notes two days share"}],insights:v?[{text:`Strongest loop: ${v.pair} name the same ${St(v.count,"note")}, ${St(v.apart,"day")} apart.`,label:"Show it",run:()=>C(v)}]:[]}),Ct(),{targets:()=>Pt?Ut:[...Et,...Nt.map(W=>({at:W.mid,r:.7,under:!0,key:{kind:"loop",id:W.k,tip:W.tip}}))],click(W){if(W.kind==="note")ot(W.id);else if(W.kind==="day")o(c.paths[W.id]);else if(W.kind==="loop")C(st[W.id]);else{let[vt,dt]=W.id.split("-").map(Number),Rt=Math.min(vt,dt),At=Math.max(vt,dt);C(st.find(Tt=>Tt.a===Rt&&Tt.b===At)||z(Rt,At))}},hover(W){let vt=W&&W.kind==="note"?W.id:null,dt=!Pt&&W&&W.kind==="day"?W.id:null;W&&W.kind==="loop"||(vt!==Zt||dt!==ne)&&(Zt=vt,ne=dt,Ct())},frame(){P.quaternion.copy(i.camera.quaternion),O.quaternion.copy(i.camera.quaternion)},relabel(){Pt=!e.tilted,ne=Zt=null,Ct(),h()},update(W){"selected"in W&&(Bt=W.selected||null,$=null,Ct())},tick(W){pt=W;for(let vt of _t)vt.tick(W)},fits:W=>W<1===R,stat:I,today:()=>v?{text:`Strongest loop: ${v.pair} name the same ${St(v.count,"note")}, ${St(v.apart,"day")} apart`,label:"Show them",run:()=>C(v)}:null,api:{layout:()=>u,loops:()=>st.map(W=>({a:W.a,b:W.b,count:W.count,ids:W.ids,mid:W.mid})),drawn:()=>Nt.map(W=>W.k).sort((W,vt)=>W-vt),shown:()=>$&&$.k!==void 0?$.k:null,pair:()=>$?{a:$.a,b:$.b,ids:$.ids}:null,cell:Mt,selected:()=>Bt,notes:()=>f,show:W=>C(st[W])},dispose(){for(let W of _t)i.scene.remove(W.object),W.object.geometry.dispose(),W.object.material.dispose();j.dispose(),nt.dispose(),J.dispose()}}}};var Ms=18,ts="#60a5fa",_s="#f59e0b",Ro=864e5,ti=Ms*.8,W_=600,Z_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Y_=140,Kl={long:40,across:24,tallLong:42,tallAcross:20};function X_(i,t){let e=new Map;for(let o of i)!We(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/Ro);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function tc(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var $l=i=>2+.45*Math.abs(i),Ef=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},Tf=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function Af(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var Rf=i=>{let t=Af(i);return e=>(t(e)-.5)*ti*2},Cf=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function wf(i,t,e=null){let{from:n,to:s}=Ef(t),r=Rf(t),{byId:o,clusters:a}=Tf(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((u,M)=>({cluster:u,angle:M*l})),c=e&&t.day.has(e)?tc(t.older,e):null,d=c&&tc(t.newer,e),m=c?r(t.day.get(e)):0,g=new Map;for(let u of t.day.keys()){let[M,x]=Cf(en(u)),f=a.indexOf(o.get(u).cluster||0)*l+(M-.5)*l*.8,y=r(t.day.get(u)),S=Ms*(.25+.65*x);if(c){let _=$l(y-m);S=u===e?0:c.has(u)||d.has(u)?_*(.2+.65*x):Math.max(S,_+2+3*x)}g.set(u,[Math.cos(f)*S,y,Math.sin(f)*S])}return{pos:g,from:n,to:s,sectors:h,axis:[[0,-ti,0],[0,ti,0]]}}function J_(i,t,e){let{from:n,to:s}=Ef(t),r=Af(t),{byId:o,clusters:a}=Tf(i,t),l=e?Kl.tallLong:Kl.long,h=e?Kl.tallAcross:Kl.across,c=h/Math.max(a.length,1),d=a.map((u,M)=>({cluster:u,at:-h/2+(M+.5)*c,width:c})),m=u=>(r(u)-.5)*l,g=new Map;for(let u of t.day.keys()){let[M]=Cf(en(u)),x=d[a.indexOf(o.get(u).cluster||0)],f=m(t.day.get(u)),y=x.at+(M-.5)*x.width*.7;g.set(u,e?[y,0,f]:[f,0,y])}return{pos:g,lanes:d,long:l,across:h,from:n,to:s,timeAt:m}}function j_(i,t){let e=new Date(i*Ro),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/Ro<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/Ro;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${Z_[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var Lh=i=>new Date(i*Ro).toISOString().slice(0,10),If={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let d=X_(s.nodes,s.links),m=[...d.day.keys()];if(m.length<2){let v=()=>St(m.length,"dated note");return t.stat(v()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${St(m.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:v,today:()=>null,api:{empty:!0}}}let g=new Map(s.nodes.map(v=>[v.id,v])),u=an(s.nodes),M=v=>g.get(v).name,x=new Map((s.clusters||[]).map(v=>[v.id,v.name])),f=v=>.28+.62*Math.sqrt(Math.max(0,u(g.get(v)))),y=h.palette,S=v=>y[(g.get(v).cluster||0)%y.length],_=new ie,E=new It,w=(v,L=i.scene)=>(L.add(v),v),p=(v,L,Z)=>new un(new me().setAttribute("position",new Jt(v,3)),new Qe({color:L,transparent:!0,opacity:Z,depthWrite:!1})),b=v=>{for(let L of[...v.children])v.remove(L),L.geometry&&L.geometry.dispose(),L.material&&L.material.dispose()},R=(i.camera.aspect||1)<1,T=J_(s.nodes,d,R),{from:D,to:F}=T,V=Rf(d),A=j_(D,F).reduceRight((v,L)=>!v.length||V(v[0].day)-V(L.day)>ti*.16?[L,...v]:v,[]),B=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),G=r.selected&&d.day.has(r.selected)?r.selected:null,Y=null,z=!e.tilted,j=wf(s.nodes,d,G),nt=()=>z?T.pos:j.pos,st=new Map(m.map(v=>[v,[...nt().get(v)]])),q=null,J=new Map,X=v=>(J.has(v)||J.set(v,{past:tc(d.older,v),future:tc(d.newer,v)}),J.get(v)),P=()=>G||Y,O=w(new fe(new xe(1,20,14),new Ne({roughness:.35,metalness:.15}),m.length));O.frustumCulled=!1;let ht=[];for(let[v,L]of d.older)for(let Z of L)ht.push([Z,v]);let ut=w(p(new Array(ht.length*6).fill(0),h.muted,.14));ut.frustumCulled=!1;let xt=w(new qe),Mt=w(new qe),wt=w(new qe),Dt=[],bt=null,Ft=Ie(24,(v,L)=>[0,((v/24+L*.03)%1-.5)*ti*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});w(Ft.object),i.sky({top:"#03050b",haze:"#0b1020"});let Xt=A.map(()=>[0,0,0]);function Ht(){if(b(wt),z){let L=T.across/2,Z=[],tt=(lt,ct)=>R?[ct,-.4,lt]:[lt,-.4,ct];for(let lt of A){let ct=T.timeAt(lt.day);Z.push(...tt(ct,-L),...tt(ct,L))}for(let lt of T.lanes)Z.push(...tt(-T.long/2,lt.at-lt.width/2),...tt(T.long/2,lt.at-lt.width/2));Z.push(...tt(-T.long/2,L),...tt(T.long/2,L)),w(p(Z,h.muted,.22),wt);return}w(p([...j.axis[0],...j.axis[1]],h.muted,.5),wt),[-ti,...A.map(L=>V(L.day))].forEach((L,Z)=>{let tt=[],lt=Ms*1.05;for(let et=0;et<96;et++)tt.push(Math.cos(et/96*Math.PI*2)*lt,L,Math.sin(et/96*Math.PI*2)*lt);w(new zr(new me().setAttribute("position",new Jt(tt,3)),new Qe({color:ts,transparent:!0,opacity:Z?.22:.45,depthWrite:!1})),wt);let ct=w(new ce(new bi(lt,96),new Se({color:"#16233f",transparent:!0,opacity:Z?.05:.4,side:Ae,depthWrite:!1})),wt);ct.rotation.x=-Math.PI/2,ct.position.y=L})}function Bt(){if(b(Mt),!G||z)return;let v=j.pos.get(G)[1],L=X(G);for(let[Z,tt,lt,ct]of[[v+ti,ts,-1,L.past.size],[ti-v,_s,1,L.future.size]]){if(Z<.5||!ct)continue;let et=$l(0),at=$l(Z),Ct=w(new ce(new we(lt>0?at:et,lt>0?et:at,Z,72,1,!0),new Ne({color:tt,emissive:tt,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:Ae,depthWrite:!1})),Mt);Ct.position.y=v+lt*Z/2;let C=[];for(let rt=0;rt<72;rt++){let ot=rt/72*Math.PI*2,yt=(rt+1)/72*Math.PI*2;for(let[Et,Ut]of[[at,v+lt*Z],[et,v]])C.push(Math.cos(ot)*Et,Ut,Math.sin(ot)*Et,Math.cos(yt)*Et,Ut,Math.sin(yt)*Et);rt%6===0&&C.push(Math.cos(ot)*et,v,Math.sin(ot)*et,Math.cos(ot)*at,v+lt*Z,Math.sin(ot)*at)}w(p(C,tt,.28),Mt)}}function Zt([v,L]){let Z=new H(...st.get(v)),tt=new H(...st.get(L)),lt=Z.clone().add(tt).multiplyScalar(.5),ct=Z.distanceTo(tt)*.14;if(z)lt.add(R?new H(ct,0,0):new H(0,0,-ct));else{let et=new H(lt.x,0,lt.z);et.lengthSq()>.01&&lt.add(et.normalize().multiplyScalar(ct))}return new wi(Z,lt,tt)}function $(){b(xt),bt&&(bt.object.removeFromParent(),bt.object.geometry.dispose(),bt.object.material.dispose(),bt=null);let v=P(),L=v?X(v):null;if(Dt=v?ht.filter(([et,at])=>L.past.has(et)&&(at===v||L.past.has(at))||L.future.has(at)&&(et===v||L.future.has(et))):[],ut.material.opacity=v?.04:.14,!Dt.length)return;let Z=Dt.map(Zt),tt=[[],[]];Dt.forEach(([et,at],Ct)=>{let C=L.future.has(at),rt=et===v||at===v;if(Dt.length<=Y_)w(new ce(new Zi(Z[Ct],20,rt?.1:.05,6),new Se({color:C?_s:ts,transparent:!0,opacity:rt?.95:.6})),xt);else{let ot=Z[Ct].getPoints(12);for(let yt=0;yt<12;yt++)tt[C?1:0].push(...ot[yt].toArray(),...ot[yt+1].toArray())}}),tt.forEach((et,at)=>{et.length&&w(p(et,at?_s:ts,.7),xt)});let lt=Math.min(Z.length,80),ct=new H;bt=Ie(lt*2,(et,at)=>Z[et%lt].getPoint((at*.25+Math.floor(et/lt)*.5+et%lt*.137)%1,ct).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),w(bt.object),bt.tick(0)}function Pt(){let v=P(),L=v?X(v):null;m.forEach((tt,lt)=>{let ct=!L||tt===v||L.past.has(tt)||L.future.has(tt),et=f(tt)*(tt===v?1.4:ct?1:.6)*(z?.75:1);_.makeScale(et,et,et).setPosition(...st.get(tt)),O.setMatrixAt(lt,_),L?tt===v?E.set(h.accent):L.past.has(tt)?E.set(ts):L.future.has(tt)?E.set(_s):E.set(S(tt)).multiplyScalar(.25):E.set(S(tt)),O.setColorAt(lt,E)}),O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0),O.boundingSphere=null;let Z=ut.geometry.attributes.position;ht.forEach(([tt,lt],ct)=>{Z.array.set(st.get(tt),ct*6),Z.array.set(st.get(lt),ct*6+3)}),Z.needsUpdate=!0,ut.geometry.computeBoundingSphere()}let Nt=()=>G?`${M(G)} \xB7 ${St(X(G).past.size,"note")} in its past \xB7 ${St(X(G).future.size,"note")} in its future`:`${St(m.length,"dated note")} \xB7 ${St(ht.length,"link")} \xB7 ${Xl(Lh(D),Lh(F))} days`,Kt=v=>[...v].sort((L,Z)=>u(g.get(Z))-u(g.get(L)));function ne(){let v=P(),L=v?X(v):null,Z=[],tt=[],lt=(ct,et)=>({text:$t(M(ct),28),at:st.get(ct),dy:-16,run:()=>Q(ct),title:`Open ${M(ct)}`,...et});if(v){Z.push(lt(v,{text:$t(M(v),34),strong:!0,dy:-20}));for(let[ct,et,at]of[[d.older.get(v),ts,16],[d.newer.get(v),_s,-16]])for(let Ct of Kt(ct).slice(0,4))Z.push(lt(Ct,{color:et,dy:at}));z||(L.past.size&&Z.push({text:`Rested on ${L.past.size}`,at:[0,-ti,0],dy:16,color:ts,strong:!0}),L.future.size&&Z.push({text:`Could have touched ${L.future.size}`,at:[0,ti,0],dy:-16,color:_s,strong:!0}))}if(A.forEach((ct,et)=>Z.push({text:ct.text,at:Xt[et],color:h.muted,dy:z&&!R?14:0})),z)T.lanes.forEach((ct,et)=>{let at=-T.long/2-.6,Ct=ct.at;tt.push({text:$t(x.get(ct.cluster)||"No topic",R?12:22),at:R?[Ct,0,at]:[at,0,Ct-ct.width*.32],color:y[ct.cluster%y.length],...R?{dy:-(et%3)*22}:{side:"right",dx:12}})});else if(!v)for(let ct of j.sectors.slice(0,6))Z.push({text:$t(x.get(ct.cluster)||"No topic",20),at:[Math.cos(ct.angle)*Ms*.95,ti+3,Math.sin(ct.angle)*Ms*.95],color:y[ct.cluster%y.length]});if(!v)for(let ct of Kt(m).slice(0,4))Z.push(lt(ct));Z.splice(v?1:Z.length,0,...tt),t.labels(Z)}function K(){A.forEach((v,L)=>{let Z=Xt[L];if(z){let tt=T.timeAt(v.day),lt=-T.across/2-.7;Z.splice(0,3,...R?[T.across/2+.6,0,tt]:[tt,0,-lt])}else Z.splice(0,3,-Math.cos(e.yaw)*Ms*1.1,V(v.day),Math.sin(e.yaw)*Ms*1.1)})}function ye(){let v=G,L=(ct,et)=>[...ct].sort((at,Ct)=>et*(d.day.get(at)-d.day.get(Ct)))[0],Z=v&&L(d.older.get(v),-1),tt=v&&L(d.newer.get(v),1),lt=re();t.controls({lines:v?[`${$t(M(v),40)} \xB7 ${$n(Lh(d.day.get(v)))}`]:["Pick a note to open its cones"],buttons:[...Z?[{label:"Earlier",title:`Step back to ${M(Z)}`,run:()=>Q(Z)}]:[],...tt?[{label:"Later",title:`Step on to ${M(tt)}`,run:()=>Q(tt)}]:[],...v?[{label:"Clear",title:"Show every note",run:()=>pt(null)}]:lt?[{label:"Furthest reach",title:`Show ${M(lt)}`,run:()=>Q(lt)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let re=()=>{let v=m.reduce((L,Z)=>L&&X(L).future.size>=X(Z).future.size?L:Z,null);return v&&X(v).future.size?v:null};function ae(){$(),Pt(),ne(),t.stat(Nt()),ye()}function N(){j=wf(s.nodes,d,G),q={start:performance.now(),from:new Map(m.map(v=>[v,[...st.get(v)]]))},Ft.object.visible=!z,Bt(),c()}function _t(){if(!q)return;let v=B?1:Math.min(1,(performance.now()-q.start)/W_),L=v*v*(3-2*v),Z=nt();for(let tt of m){let lt=q.from.get(tt),ct=Z.get(tt),et=st.get(tt);for(let at=0;at<3;at++)et[at]=lt[at]+(ct[at]-lt[at])*L}v>=1&&(q=null),$(),Pt(),q&&c()}function pt(v){G=v&&d.day.has(v)?v:null,Y=null,N(),ae()}function Q(v){pt(v),a(v)}let I=re();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:ts,text:"what it rested on"},{color:_s,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:I?[{text:`${$t(M(I),40)} reaches the most: ${St(X(I).future.size,"note")} in its future.`,label:"Show it",run:()=>Q(I)}]:[]}),b(Mt),Ht(),Bt(),K(),Ft.object.visible=!z,ae(),{targets:()=>m.map(v=>({at:st.get(v),r:f(v),key:{kind:"note",id:v,tip:`${M(v)} \xB7 ${g.get(v).born}`}})),tick(v){Ft.tick(v),bt&&bt.tick(v)},frame(){_t(),K()},click(v){v.kind==="note"&&Q(v.id)},hover(v){let L=v&&v.kind==="note"?v.id:null;L!==Y&&(Y=L,G||($(),Pt(),ne()))},update(v){"selected"in v&&v.selected!==G&&pt(v.selected)},relabel(){z=!e.tilted,Ht(),N(),K(),ae()},fits:v=>v<1===R,keep:()=>z&&R?[[0,0,-T.long/2-T.long*.13]]:[],stat:Nt,today:()=>{let v=re();return v?{text:`${M(v)} reaches the most: ${St(X(v).future.size,"note")} in its future`,label:"Show it",run:()=>{pt(v),c()}}:null},api:{layout:()=>j,graph:()=>d,cones:v=>X(v),selected:()=>G,notes:()=>m,pos:()=>Object.fromEntries(st),settled:()=>!q,lit:()=>G?Dt.length:0,walls:()=>Mt.children.filter(v=>v.isMesh).length,curves:()=>xt.children.length,coneRadius:$l},dispose(){b(xt),b(Mt),b(wt)}}}};function Co(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!We(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function hr(i,t,{max:e=120,hubs:n=0}={}){let s=an(i),{own:r,adj:o}=Co(i,t,{hubs:!!n}),a=new Set,l=[];for(let M of[...o.keys()].sort()){if(a.has(M)||!o.get(M).size)continue;let x=[M];a.add(M);for(let f=0;f<x.length;f++)for(let y of o.get(x[f]))a.has(y)||(a.add(y),x.push(y));x.length>l.length&&(l=x)}let h=(M,x)=>s(r.get(x))-s(r.get(M))||(M<x?-1:1),c=M=>!!r.get(M).moc,m=[...l.filter(c).sort((M,x)=>o.get(x).size-o.get(M).size||(M<x?-1:1)).slice(0,n),...l.filter(M=>!c(M)).sort(h)].slice(0,e),g=new Map(m.map((M,x)=>[M,x])),u=[];for(let M of m)for(let x of o.get(M))g.has(x)&&g.get(M)<g.get(x)&&u.push([g.get(M),g.get(x)]);return{ids:m,bars:u,own:r,imp:s}}function ur(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=en(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let d=r[h][0]-r[c][0],m=r[h][1]-r[c][1],g=6/(d*d+m*m+.01);a[h][0]+=d*g,a[h][1]+=m*g,a[c][0]-=d*g,a[c][1]-=m*g}for(let[h,c]of t){let d=r[c][0]-r[h][0],m=r[c][1]-r[h][1],g=Math.hypot(d,m)||1e-6,u=(g-n)*.08;a[h][0]+=d*u,a[h][1]+=m*u,a[c][0]-=d*u,a[c][1]-=m*u}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,d=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*d,r[h][1]+=a[h][1]*d}}return r}function q_(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let d=(s[c][c]-s[h][h])/(2*s[h][c]),m=Math.sign(d||1)/(Math.abs(d)+Math.sqrt(d*d+1)),g=1/Math.sqrt(m*m+1),u=m*g;for(let M=0;M<n;M++){let x=s[M][h],f=s[M][c];s[M][h]=g*x-u*f,s[M][c]=u*x+g*f}for(let M=0;M<n;M++){let x=s[h][M],f=s[c][M];s[h][M]=g*x-u*f,s[c][M]=u*x+g*f}for(let M=0;M<n;M++){let x=r[M][h],f=r[M][c];r[M][h]=g*x-u*f,r[M][c]=u*x+g*f}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function Q_(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function K_(i,t){let{values:e,vectors:n}=q_(Q_(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var Pf=.05,vs=(i,t=Pf)=>i>t?1:i<-t?-1:0;function kh(i,t=Pf){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][vs(r,t)+1].push(o)),{up:e,down:n,rest:s}}function Uf(i,t,{max:e=100}={}){let{ids:n,bars:s}=hr(i,t,{max:e});return{ids:n,bars:s,pos:ur(n,s),modes:n.length>=3?K_(n.length,s):[]}}var Nf=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function Ff({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=Nf(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${St(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let d=h.map((m,g)=>[m,g]).filter(([m,g])=>m===1&&!e.includes(g)).length;return d&&c.push({text:`${St(d,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function Df({bars:i,vector:t,freq:e,k:n,count:s},r){let o=u=>vs(t[u]),a=t.filter((u,M)=>o(M)>0).length,l=t.filter((u,M)=>o(M)<0).length,h=i.filter(([u,M])=>o(u)*o(M)<0).length,c=t.indexOf(Math.max(...t)),d=t.indexOf(Math.min(...t)),m=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${St(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==d&&m.push({text:`${r(c)} and ${r(d)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let g=t.filter((u,M)=>o(M)===0).length;return g&&m.push({text:`${St(g,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:m,freq:e,count:s}}function Lf({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([d,m],g)=>{e[g]&&(o[d]++,o[m]++)});let a=s.filter(d=>!o[d]&&!n.includes(d)),l=Nf(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${St(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${St(a.length,"note")} are off the backbone. ${r(a[0])} has ${St(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function kf({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let _ of e)l[_]=0;let h=t.map(([_,E])=>{let w=[0,1,2].map(b=>i[E][b]-i[_][b]),p=Math.hypot(...w)||1e-9;return{L:p,c:w.map(b=>b/p)}}),c=o,d=_=>{let E=new Float64Array(3*a);t.forEach(([w,p],b)=>{let{L:R,c:T}=h[b],D=0;for(let F=0;F<3;F++)D+=T[F]*(_[3*p+F]-_[3*w+F]);D/=R;for(let F=0;F<3;F++)E[3*p+F]+=T[F]*D,E[3*w+F]-=T[F]*D});for(let w=0;w<a;w++)for(let p=0;p<3;p++)E[3*w+p]=l[w]?E[3*w+p]+c*_[3*w+p]:0;return E},m=new Float64Array(3*a),g=0;for(let _=0;_<a;_++)if(l[_]&&n[_])for(let E=0;E<3;E++)m[3*_+E]=n[_][E],g+=m[3*_+E]**2;let u=new Float64Array(3*a),M=Float64Array.from(m),x=Float64Array.from(m),f=M.reduce((_,E)=>_+E*E,0);for(let _=0;_<s&&f>r*Math.max(g,1e-30);_++){let E=d(x),w=0;for(let T=0;T<x.length;T++)w+=x[T]*E[T];if(w<=0)break;let p=f/w,b=0;for(let T=0;T<u.length;T++)u[T]+=p*x[T],M[T]-=p*E[T],b+=M[T]*M[T];let R=b/f;f=b;for(let T=0;T<x.length;T++)x[T]=M[T]+R*x[T]}let y=Array.from({length:a},(_,E)=>[u[3*E],u[3*E+1],u[3*E+2]]),S=t.map(([_,E],w)=>{let{L:p,c:b}=h[w],R=0;for(let T=0;T<3;T++)R+=b[T]*(y[E][T]-y[_][T]);return R/p});return{u:y,force:S,residual:g?Math.sqrt(f/g):0}}function Bf(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=hr(i,t,{max:e}),l=s.length,h=ur(s,r),c=Math.max(1e-9,...s.map(x=>a(o.get(x)))),d=10,m=s.map((x,f)=>[h[f][0],(.5-a(o.get(x))/c)*2*d,h[f][1]]),g=Math.min(l,Math.max(3,Math.round(l*n))),u=[...Array(g).keys()],M=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:m,bars:r,fixed:u,loads:M.map(x=>[0,-x,0]),weight:M,ground:u.map(x=>s[x])}}function Of(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var $_=.01,Vf="#60a5fa",Bh="#f87171",zf="#f59e0b",Gf={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Bf(e.nodes,e.links);if(l.ids.length<4){let P=()=>St(l.ids.length,"linked note");return t.stat(P()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${St(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:P,today:()=>null,api:{empty:!0}}}let h=kf(l,{sway:$_}),c=Of(l,h),d=new Map(e.nodes.map(P=>[P.id,P])),m=an(e.nodes),g=l.ids.length,u=P=>d.get(l.ids[P]).name,M=new Map(l.ids.map((P,O)=>[P,O])),x=P=>.3+.55*Math.sqrt(Math.max(0,m(d.get(l.ids[P])))),f=Math.max(...c.carry,1e-9),y=o.palette,S=new ie,_=new Je,E=new It,w=new H(0,1,0),p=P=>(i.scene.add(P),P),b=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let R=[!1,!0].map(P=>{let O=[];l.bars.forEach(([xt,Mt],wt)=>{if(h.force[wt]<0!==P)return;let Dt=Math.min(6,Math.round(1+5*c.carry[wt]/f));for(let bt=0;bt<Dt;bt++)O.push({i:xt,j:Mt,phase:(wt*.618+bt/Dt)%1,dir:P?-1:1})});let ht=(xt,Mt)=>{let wt=O[xt],Dt=((wt.phase+wt.dir*Mt*.12)%1+1)%1,bt=l.pos[wt.i],Ft=l.pos[wt.j];return[bt[0]+(Ft[0]-bt[0])*Dt,bt[1]+(Ft[1]-bt[1])*Dt,bt[2]+(Ft[2]-bt[2])*Dt]},ut=Ie(O.length,ht,{color:P?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return p(ut.object),ut}),T=p(new fe(new xe(1,16,12),new Ne({roughness:.45}),g)),D=p(new fe(new we(1,1,1,8,1),new Ne({roughness:.6}),Math.max(l.bars.length,1))),F=P=>.03+.17*Math.sqrt(c.carry[P]/f),V=n.selected&&M.has(n.selected)?M.get(n.selected):null,A=null,B=null,G=P=>l.bars.map((O,ht)=>O[0]===P||O[1]===P?ht:-1).filter(O=>O>=0),Y=P=>h.force[P]<0?"pushed":"pulled",z=P=>c.carry[P].toFixed(c.carry[P]<10?2:1),j=()=>{if(A!=null)return`${u(l.bars[A][0])} \u2013 ${u(l.bars[A][1])} \xB7 ${Y(A)} with ${z(A)}`;let P=B??V;if(P!=null){let O=G(P),ht=O.reduce((ut,xt)=>ut+c.carry[xt],0);return`${u(P)} \xB7 ${b.has(P)?"ground":`sags ${c.sag[P].toFixed(2)}`} \xB7 ${St(O.length,"bar")} carrying ${ht.toFixed(1)}`}return`${St(g,"note")} \xB7 ${St(l.bars.length,"bar")} \xB7 ${St(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((O,ht)=>O+ht,0).toFixed(1)}`};function nt(){let P=B??V,O=new Set(P!=null?G(P):A!=null?[A]:[]),ht=new Set(A!=null?l.bars[A]:[]);for(let Mt=0;Mt<g;Mt++){let wt=x(Mt)*(Mt===P?1.4:1);S.makeScale(wt,wt,wt).setPosition(...l.pos[Mt]),T.setMatrixAt(Mt,S);let Dt=(P!=null||A!=null)&&Mt!==P&&!ht.has(Mt)&&!G(Mt).some(bt=>O.has(bt));E.set(b.has(Mt)?zf:y[(d.get(l.ids[Mt]).cluster||0)%y.length]),Mt===P&&E.set(o.fg),Dt&&E.multiplyScalar(.25),T.setColorAt(Mt,E)}l.bars.forEach(([Mt,wt],Dt)=>{let bt=new H(...l.pos[Mt]),Ft=new H(...l.pos[wt]),Xt=Ft.clone().sub(bt),Ht=Xt.length()||1e-6,Bt=F(Dt)*(O.has(Dt)?1.6:1);_.setFromUnitVectors(w,Xt.normalize()),S.compose(bt.add(Ft).multiplyScalar(.5),_,new H(Bt,Ht,Bt)),D.setMatrixAt(Dt,S),E.set(h.force[Dt]<0?Bh:Vf),(P!=null||A!=null)&&!O.has(Dt)&&E.multiplyScalar(.25),D.setColorAt(Dt,E)});for(let Mt of[T,D])Mt.instanceMatrix.needsUpdate=!0,Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0);let ut=[],xt=(Mt,wt,Dt)=>ut.push({text:$t(wt,34),at:l.pos[Mt],dy:-14,color:Dt});if(P!=null)ut.push({text:$t(u(P),34),at:l.pos[P],strong:!0,dy:-18,run:()=>st(P),title:`Open ${u(P)}`});else if(A==null){if(c.sag[c.sagging]>0&&xt(c.sagging,`${u(c.sagging)} sags most`,o.fg),c.weakest>=0){let[Mt,wt]=l.bars[c.weakest];xt(c.sag[Mt]>=c.sag[wt]?Mt:wt,"closest to buckling",Bh)}}else for(let Mt of l.bars[A])xt(Mt,u(Mt),o.fg);t.labels(ut),t.stat(j())}function st(P){V=P,A=null,nt(),a(),s(l.ids[P])}let q=P=>[0,1,2].map(O=>(l.pos[l.bars[P][0]][O]+l.pos[l.bars[P][1]][O])/2),J=[...l.ids.map((P,O)=>({at:l.pos[O],r:x(O),key:{kind:"note",id:P,tip:`${u(O)} \xB7 ${b.has(O)?"ground":`sags ${c.sag[O].toFixed(2)}`}`}})),...l.bars.map((P,O)=>({at:q(O),r:Math.max(F(O)*2,.35),key:{kind:"bar",id:String(O),tip:`${u(P[0])} \u2013 ${u(P[1])} \xB7 ${Y(O)} with ${z(O)}`}}))];return(()=>{let P=Ff({n:g,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},u);t.explain({plain:P.plain,about:P.about,legend:[{color:Vf,text:"pulled"},{color:Bh,text:"pushed"},{color:zf,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:P.insights.map(O=>({text:O.text,label:O.label,run:()=>{O.bar!=null?(A=O.bar,V=null,nt(),a()):st(O.note)}}))})})(),nt(),{targets:()=>J,tick(P){for(let O of R)O.tick(P)},click(P){P.kind==="note"?st(M.get(P.id)):P.kind==="bar"&&(A=+P.id,V=null,nt(),a())},hover(P){let O=P&&P.kind==="note"?M.get(P.id):null;O!==B&&(B=O,nt())},update(P){"selected"in P&&(V=P.selected&&M.has(P.selected)?M.get(P.selected):null,A=null,nt())},stat:j,today:()=>c.busiest<0?null:{text:`${u(l.bars[c.busiest][0])} \u2013 ${u(l.bars[c.busiest][1])} carries the most (${z(c.busiest)}), ${Y(c.busiest)}`,label:"Show it",run:()=>{A=c.busiest,V=null,nt(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>V==null?null:l.ids[V],bar:()=>A,notes:()=>l.ids},dispose(){T.material.dispose(),D.material.dispose()}}}};var Oh="#f59e0b",Vh="#38bdf8",tM=6,eM=.18,Hf=44,Wf={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Uf(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let Q=()=>St(h,"linked note");return t.stat(Q()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${St(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Q,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(Q=>[Q.id,Q])),d=Q=>c.get(l.ids[Q]).name,m=new Map(l.ids.map((Q,I)=>[Q,I])),g=new It(Oh),u=new It(Vh),M=new It(o.bg).lerp(new It(o.muted),.12),x=new ie,f=new It,y=Q=>(i.scene.add(Q),Q),S=l.pos.map(Q=>Q[0]),_=l.pos.map(Q=>Q[1]),E=2,w=Math.min(...S)-E,p=Math.max(...S)+E,b=Math.min(..._)-E,R=Math.max(..._)+E,T=(w+p)/2,D=(b+R)/2,F=p-w,V=R-b,A=Q=>[l.pos[Q][0]-T,l.pos[Q][1]-D],B=Math.max(tM,eM*Math.max(F,V)),G=new Ti(F,V,Hf,Hf).rotateX(-Math.PI/2),Y=G.attributes.position.count,z=new Float32Array(Y*h);for(let Q=0;Q<Y;Q++){let I=G.attributes.position.getX(Q),v=G.attributes.position.getZ(Q),L=0;for(let Z=0;Z<h;Z++){let[tt,lt]=A(Z),ct=1/((I-tt)**2+(v-lt)**2+4);z[Q*h+Z]=ct,L+=ct}for(let Z=0;Z<h;Z++)z[Q*h+Z]/=L}G.setAttribute("color",new Jt(new Float32Array(Y*3),3));let j=y(new ce(G,new Ne({vertexColors:!0,roughness:.55,metalness:.05,side:Ae,transparent:!0,opacity:.9}))),nt=y(new ce(G,new Ne({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),st=y(new fe(new xe(1,16,12),new Ne({roughness:.4}),h)),q=new me;q.setAttribute("position",new Pn(new Float32Array(l.bars.length*6),3));let J=y(new un(q,new Qe({color:o.fg,transparent:!0,opacity:.55})));J.frustumCulled=st.frustumCulled=j.frustumCulled=nt.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let X=Q=>.4+(Q<6?.2:0),P=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,O=!1,ht=0,ut=0,xt=!P,Mt=P?.25:0,wt=null,Dt=n.selected&&m.has(n.selected)?m.get(n.selected):null,bt=null,Ft=()=>l.modes[ut],Xt=()=>Math.sin(Mt*2*Math.PI),Ht=new Float64Array(h),Bt=()=>kh(Ft().vector),Zt=Q=>Ft().vector[Q],$=()=>{let Q=bt??Dt;if(Q!=null)return`${d(Q)} \xB7 ${["swings down","on a nodal line","swings up"][vs(Zt(Q))+1]} ${Math.abs(Zt(Q)).toFixed(2)} in mode ${ut+1}`;let I=Bt();return`Mode ${ut+1} of ${l.modes.length} \xB7 ${I.up.length} up, ${I.down.length} down \xB7 frequency ${Ft().freq.toFixed(2)}`};function Pt(){let Q=Bt(),I=[ut===0?"The cleanest cut of the vault into two halves":`${St(Q.up.length,"note")} swinging up, ${St(Q.down.length,"note")} down, ${St(Q.rest.length,"note")} on a nodal line`];t.controls({lines:I,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:ut===0,run:()=>re(ut-1)},{label:`Mode ${ut+1}`,title:"Back to mode 1, the slowest",run:()=>re(0)},{label:"\u25B6",title:"Next mode (faster)",off:ut===l.modes.length-1,run:()=>re(ut+1)},{label:xt?"Hold":"Ring",title:xt?"Hold the sheet still":"Let the sheet ring",run:()=>{xt=!xt,wt=null,Pt(),a()}}]})}function Nt(){let Q=[],I=Ft().vector,v=I.indexOf(Math.max(...I)),L=I.indexOf(Math.min(...I)),Z=bt??Dt,tt=(lt,ct,et)=>Q.push({text:$t(ct,34),at:[A(lt)[0],0,A(lt)[1]],dy:-14,color:et});Z!=null?Q.push({text:$t(d(Z),34),at:[A(Z)[0],0,A(Z)[1]],strong:!0,dy:-18,run:()=>ae(Z),title:`Open ${d(Z)}`}):(tt(v,d(v),Oh),L!==v&&tt(L,d(L),Vh)),t.labels(Q)}function Kt(){let Q=Ft().vector,I=G.attributes.color;for(let v=0;v<Y;v++){let L=0;for(let Z=0;Z<h;Z++)L+=z[v*h+Z]*Q[Z];f.copy(M).lerp(L>=0?g:u,Math.min(1,Math.abs(L)**.8*1.25)),I.setXYZ(v,f.r,f.g,f.b)}I.needsUpdate=!0,K()}function ne(){let Q=Df({bars:l.bars,vector:Ft().vector,freq:Ft().freq,k:ut,count:l.modes.length},d);t.explain({plain:Q.plain,about:Q.about,legend:[{color:Oh,text:"swings up"},{color:Vh,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:Q.insights.map(I=>({text:I.text,label:I.label,run:()=>{I.note!=null?ae(I.note):(Dt=null,re(ut))}}))})}function K(){Nt(),t.stat($())}function ye(){let Q=Ft().vector,I=Xt(),v=G.attributes.position;for(let Z=0;Z<Y;Z++){let tt=0;for(let lt=0;lt<h;lt++)tt+=z[Z*h+lt]*Q[lt];v.setY(Z,tt*B*I)}v.needsUpdate=!0,G.computeVertexNormals();let L=q.attributes.position;for(let Z=0;Z<h;Z++)Ht[Z]=Q[Z]*B*I;l.bars.forEach(([Z,tt],lt)=>{let[ct,et]=A(Z),[at,Ct]=A(tt);L.setXYZ(2*lt,ct,Ht[Z]+.05,et),L.setXYZ(2*lt+1,at,Ht[tt]+.05,Ct)}),L.needsUpdate=!0;for(let Z=0;Z<h;Z++){let[tt,lt]=A(Z),ct=Z===(bt??Dt),et=X(Z)*(ct?1.5:1);x.makeScale(et,et,et).setPosition(tt,Ht[Z]+et*.6,lt),st.setMatrixAt(Z,x),vs(Q[Z])?f.copy(M).lerp(Q[Z]>0?g:u,Math.min(1,Math.abs(Q[Z])**.8*1.25+.25)):f.set(o.muted),ct&&f.set(o.fg),st.setColorAt(Z,f)}st.instanceMatrix.needsUpdate=!0,st.instanceColor&&(st.instanceColor.needsUpdate=!0)}function re(Q){ut=Math.max(0,Math.min(l.modes.length-1,Q)),Kt(),ne(),Pt(),ye(),a()}function ae(Q){Dt=Q,K(),ye(),a(),s(l.ids[Q])}let N=()=>l.ids.map((Q,I)=>{let[v,L]=A(I);return{at:[v,Ht[I]+.4,L],r:X(I)*1.2,key:{kind:"note",id:Q,tip:`${d(I)} \xB7 ${["down","still","up"][vs(Zt(I))+1]} ${Math.abs(Zt(I)).toFixed(2)}`}}}),_t=()=>{O=!0,clearTimeout(ht)},pt=()=>{clearTimeout(ht),ht=setTimeout(()=>{O=!1,wt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",_t,!0),addEventListener("pointerup",pt),addEventListener("pointercancel",pt),ne(),Kt(),Pt(),ye(),{targets:N,click(Q){Q.kind==="note"&&ae(m.get(Q.id))},hover(Q){let I=Q&&Q.kind==="note"?m.get(Q.id):null;I!==bt&&(bt=I,K(),ye())},update(Q){"selected"in Q&&(Dt=Q.selected&&m.has(Q.selected)?m.get(Q.selected):null,K(),ye())},frame(){if(xt&&!O){let Q=performance.now();wt!=null&&(Mt=(Mt+(Q-wt)/1e3*.5*Math.min(2.2,.45+Ft().freq*.8))%1),wt=Q,ye(),a()}else wt=null},stat:$,today:()=>{let Q=kh(l.modes[0].vector);return{text:`The vault's cleanest cut is ${Q.up.length} notes against ${Q.down.length}`,label:"Show it",run:()=>{Dt=null,re(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>ut,setMode:re,playing:()=>xt,moving:()=>xt&&!O,hold(Q){xt=!1,Q!=null&&(Mt=Q),ye(),Pt(),a()},span:()=>Math.max(F,V),rise:()=>B,selected:()=>Dt==null?null:l.ids[Dt],heights:()=>Array.from(Ht),sheetHeights:()=>Array.from(G.attributes.position.array.filter((Q,I)=>I%3===1)),split:Bt,tones:()=>l.ids.map((Q,I)=>(st.getColorAt(I,f),f.getHexString()))},dispose(){clearTimeout(ht),i.canvas.removeEventListener("pointerdown",_t,!0),removeEventListener("pointerup",pt),removeEventListener("pointercancel",pt);for(let Q of[j,nt,st,J])Q.material.dispose();G.dispose(),q.dispose()}}}};function zh(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,d],m)=>{let g=e[m];for(let[u,M]of[[c,d],[d,c]])o[u]>=0&&(l[o[u]][o[u]]+=g,o[M]>=0&&(l[o[u]][o[M]]-=g))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let d=c;for(let g=c+1;g<a;g++)Math.abs(l[g][c])>Math.abs(l[d][c])&&(d=g);[l[c],l[d]]=[l[d],l[c]];let m=l[c][c];if(!(Math.abs(m)<1e-300))for(let g=c+1;g<a;g++){let u=l[g][c]/m;if(u)for(let M=c;M<=a;M++)l[g][M]-=u*l[c][M]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let d=l[c][a];for(let m=c+1;m<a;m++)d-=l[c][m]*h[m];h[c]=Math.abs(l[c][c])<1e-300?0:d/l[c][c]}return Array.from({length:i},(c,d)=>o[d]>=0?h[o[d]]:0)}function nM(i,t,e,n,s,r){let o=zh(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function iM(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],d=Math.max(1,Math.floor(s/(a-1)));for(let m=0;m<s&&n.length;m++){let[g,u]=n[m%n.length],M=nM(i,t,h,l,g,u);for(let x=0;x<h.length;x++)h[x]=Math.max(o,h[x]+r*(Math.abs(M[x])-h[x]));(m+1)%d===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function sM(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var rM=24;function Zf(i,t,{max:e=80,hubs:n=6,hubMax:s=rM,steps:r=200}={}){let{ids:o,bars:a,own:l}=hr(i,t,{max:e,hubs:s}),h=o.map((f,y)=>l.get(f).moc?y:-1).filter(f=>f>=0),c=h.length>=2?"hubs":"top",d=o.map((f,y)=>y).filter(f=>!h.includes(f)),m=c==="hubs"?h:d.slice(0,Math.min(n,d.length)),g=[];for(let f=0;f<m.length;f++)for(let y=f+1;y<m.length;y++)g.push([m[f],m[y]]);let u=g.length?iM(o.length,a,{pairs:g,steps:Math.max(r,g.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:M,kept:x}=sM(u.D);return{ids:o,bars:a,pos:ur(o,a),hubs:m,fed:c,D:u.D,frames:u.frames,share:M,kept:x}}function Yf(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xf(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function ec(i,t,e){if(e.length<2)return 0;let n=Xf(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:zh(i,t,s,e[a],e[l])[e[a]];return r/o}function Jf(i,t,e){if(i<2)return null;let n=Xf(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let u=0;u<i;u++)r.has(n[u])?s[u]=o++:r.add(n[u]);let a=Array.from({length:o},(u,M)=>{let x=new Float64Array(2*o);return x[o+M]=1,x});for(let[u,M]of t){let x=s[u],f=s[M];x>=0&&a[x][x]++,f>=0&&a[f][f]++,x>=0&&f>=0&&(a[x][f]--,a[f][x]--)}for(let u=0;u<o;u++){let M=u;for(let f=u+1;f<o;f++)Math.abs(a[f][u])>Math.abs(a[M][u])&&(M=f);[a[u],a[M]]=[a[M],a[u]];let x=a[u][u];for(let f=u;f<2*o;f++)a[u][f]/=x;for(let f=0;f<o;f++){if(f===u||!a[f][u])continue;let y=a[f][u];for(let S=u;S<2*o;S++)a[f][S]-=y*a[u][S]}}let l=(u,M)=>s[u]<0||s[M]<0?0:a[s[u]][o+s[M]],h=(u,M)=>l(u,u)+l(M,M)-2*l(u,M),c=[];for(let u=0;u<e.length;u++)for(let M=u+1;M<e.length;M++)c.push([e[u],e[M]]);let d=(u,M)=>n[u]!==n[M],m=(u,M)=>d(u,M)?i:h(u,M),g=u=>c.length?c.reduce((M,[x,f])=>M+u(x,f),0)/c.length:0;return{base:g(m),after:([u,M])=>{if(d(u,M))return g((f,y)=>n[f]===n[u]&&n[y]===n[M]?h(f,u)+1+h(M,y):n[f]===n[M]&&n[y]===n[u]?h(f,M)+1+h(u,y):m(f,y));let x=h(u,M);return g((f,y)=>{if(d(f,y)||n[f]!==n[u])return m(f,y);let S=l(f,u)-l(f,M)-l(y,u)+l(y,M);return h(f,y)-S*S/(1+x)})}}}var dr=(i,t)=>i<t?i+","+t:t+","+i;function oM(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(dr(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function aM(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?Jf(i,t,e):o,h=l?l.base:ec(i,t,e),c=f=>l?l.after(f):ec(i,[...t,f],e),d=new Set(t.map(([f,y])=>dr(f,y))),m=a&&a.length?new Set(a):null;if(n[0]===n[1]||d.has(dr(n[0],n[1]))||m&&(m.has(n[0])||m.has(n[1])))return{gain:0,p:1,valid:!1};let g=h-c(n),u=Yf(r),M=0,x=new Set(d);x.add(dr(n[0],n[1]));for(let f=0;f<s;f++){let y=oM(i,x,u,m);if(!y)break;h-c(y)>=g&&M++}return{gain:g,p:(1+M)/(1+s),valid:!0}}function lM(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=Jf(i,t,e);return n.map(c=>({link:c,...aM(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,d)=>d.gain-c.gain||c.p-d.p)}function cM(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>dr(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(dr(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=Yf(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function jf(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([g,u])=>[g,u]),d=[],m=ec(i,c,e);for(let g=0;g<n;g++){let u=lM(i,c,e,cM(i,c,{max:s,seed:o+g,skip:h}),{shuffles:r,seed:o+g,alpha:a,minGain:l,skip:h})[0];if(!u)break;c=[...c,u.link],d.push(u)}return{added:d,before:m,after:ec(i,c,e)}}var hM=8,Gh=.1,qf={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Zf(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let C=()=>St(h,"linked note");return t.stat(C()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${St(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:C,today:()=>null,api:{empty:!0}}}let d=new Map(e.nodes.map(C=>[C.id,C])),m=C=>d.get(l.ids[C]).name,g=new Map(l.ids.map((C,rt)=>[C,rt])),u=l.fed==="hubs"?"hubs":"most linked notes",M=new Set(l.hubs),x=Math.max(...l.D,1e-12),f=C=>(i.scene.add(C),C),y=l.pos.map(C=>C[0]),S=l.pos.map(C=>C[1]),_=(Math.min(...y)+Math.max(...y))/2,E=(Math.min(...S)+Math.max(...S))/2,w=20,p=Math.max(1e-9,...l.pos.map(C=>Math.hypot(C[0]-_,C[1]-E))),b=w/p,R=C=>[(l.pos[C][0]-_)*b,(l.pos[C][1]-E)*b],T=9,D=new Float64Array(h),F=[],V=C=>[R(C)[0],D[C],R(C)[1]],A=()=>{let C=new Float64Array(h);l.bars.forEach(([ot,yt],Et)=>{let Ut=Bt[Et]/x;C[ot]+=Ut,C[yt]+=Ut});let rt=Math.max(...C,1e-9);for(let ot=0;ot<h;ot++)D[ot]=T*Math.sqrt(C[ot]/rt)*(M.has(ot)?1:.85)},B=new ie,G=new It,Y=new It(o.bg).lerp(new It(o.muted),.55),z=new It("#f59e0b"),j=new It(o.accent||"#38bdf8"),nt=new It(o.fg),st=new H(0,1,0),q=new H,J=new H,X=new Je,P=new H,O=f(new fe(new we(1,1,1,10,1),new Ne({roughness:.5}),l.bars.length)),ht=f(new fe(new xe(1,16,12),new Ne({roughness:.4}),h));O.frustumCulled=ht.frustumCulled=!1;let ut=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,xt=ut?c:0,Mt=!ut,wt=null,Dt=n.selected&&g.has(n.selected)?g.get(n.selected):null,bt=null,Ft=()=>{let C=l.frames[Math.floor(xt)],rt=l.frames[Math.min(c,Math.floor(xt)+1)],ot=xt-Math.floor(xt);return Array.from(C,(yt,Et)=>yt+(rt[Et]-yt)*ot)},Xt=C=>C.filter(rt=>rt/x>=Gh).length,Ht=C=>M.has(C)?.75:.4,Bt=Ft(),Zt=new Float64Array(h),$=new Float64Array(h).fill(1/0);for(let C=0;C<=c;C++)Bt=l.frames[C],A(),D.forEach((rt,ot)=>{Zt[ot]=Math.max(Zt[ot],rt),$[ot]=Math.min($[ot],rt)});Bt=Ft(),A();let Pt=2,Nt=[...M],Kt=Ie(Math.max(1,Nt.length),C=>Nt[C]===void 0?[0,-99,0]:V(Nt[C]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),ne=Ie(l.bars.length*Pt,(C,rt)=>{let ot=C%l.bars.length,[yt,Et]=l.bars[ot],Ut=Bt[ot]/x>=Gh,[W,vt]=D[yt]<=D[Et]?[yt,Et]:[Et,yt];if(!Ut)return V(W);let dt=(rt*.35+Math.floor(C/l.bars.length)/Pt+ot*.173)%1,Rt=V(W),At=V(vt);return[0,1,2].map(Tt=>Rt[Tt]+(At[Tt]-Rt[Tt])*dt)},{size:8,color:"#fde68a",opacity:.95}),K=[Kt,ne];for(let C of K)f(C.object);i.sky({top:"#04060c",haze:"#0e121c"});let ye=()=>{let C=bt??Dt;if(C!=null){let rt=l.bars.map((yt,Et)=>yt[0]===C||yt[1]===C?Et:-1).filter(yt=>yt>=0),ot=rt.filter(yt=>Bt[yt]/x>=Gh).length;return`${m(C)} \xB7 ${M.has(C)?"hub \xB7 ":""}${ot} of ${St(rt.length,"link")} carry on`}return`${Xt(Bt)} of ${St(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${u} \xB7 step ${Math.round(xt)} of ${c}`};function re(){let C=xt>=c;t.controls({lines:[C?`The links that carry flow between the ${u}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:Mt&&!C?"Hold":C?"Grow again":"Play",title:Mt&&!C?"Hold the growth":C?"Start again from tubes of equal width":"Let the mould grow",run:()=>{xt>=c&&(xt=0),Mt=!(Mt&&!C),wt=null,N(),a()}},{label:"Start",title:"Back to tubes of equal width",off:xt===0,run:()=>{xt=0,Mt=!1,wt=null,N(),a()}},{label:"End",title:"Jump to the finished backbone",off:xt>=c,run:()=>{xt=c,Mt=!1,N(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${u}, and test each against random links`,run:et}]})}function ae(){let C=[],rt=bt??Dt;F.length=0;let ot=(yt,Et)=>{Et.at=V(yt),F.push([yt,Et.at]),C.push(Et)};for(let yt of l.hubs.slice(0,4))yt!==rt&&ot(yt,{text:$t(m(yt),30),dy:-16,color:o.accent});rt!=null&&ot(rt,{text:$t(m(rt),34),strong:!0,dy:-20,run:()=>pt(rt),title:`Open ${m(rt)}`}),t.labels(C)}function N(){Bt=Ft(),_t(),ae(),re(),t.stat(ye())}function _t(){A(),l.bars.forEach(([C,rt],ot)=>{let[yt,Et,Ut]=V(C),[W,vt,dt]=V(rt),Rt=Math.min(1,Bt[ot]/x),At=.05+.4*Math.sqrt(Rt);q.set(W-yt,vt-Et,dt-Ut);let Tt=q.length()||1e-6;q.normalize(),J.set((yt+W)/2,(Et+vt)/2,(Ut+dt)/2),X.setFromUnitVectors(st,q),P.set(At,Tt,At),B.compose(J,X,P),O.setMatrixAt(ot,B),G.copy(Y).lerp(z,Math.min(1,Math.sqrt(Rt)*1.1)),O.setColorAt(ot,G)}),O.instanceMatrix.needsUpdate=!0,O.instanceColor&&(O.instanceColor.needsUpdate=!0);for(let C=0;C<h;C++){let[rt,ot,yt]=V(C),Et=C===(bt??Dt),Ut=Ht(C)*(Et?1.4:1);B.makeScale(Ut,Ut,Ut).setPosition(rt,ot,yt),ht.setMatrixAt(C,B),G.copy(M.has(C)?j:Y).lerp(nt,M.has(C)?0:.35),Et&&G.copy(nt),ht.setColorAt(C,G)}for(let[C,rt]of F)rt[1]=D[C];ht.instanceMatrix.needsUpdate=!0,ht.instanceColor&&(ht.instanceColor.needsUpdate=!0)}function pt(C){Dt=C,N(),a(),s(l.ids[C])}let Q=()=>l.ids.flatMap((C,rt)=>[Zt[rt],$[rt]].map(ot=>[R(rt)[0],ot,R(rt)[1]])),I=()=>l.ids.map((C,rt)=>({at:V(rt),r:Ht(rt)*1.3,key:{kind:"note",id:C,tip:`${m(rt)}${M.has(rt)?" \xB7 hub":""}`}})),v=Lf({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((C,rt)=>rt)},m),L=null,Z=new Set,tt=()=>{Z.clear();for(let C of n.declined||[])Z.add(C.from+">"+C.to)};tt();let lt=()=>L?L.rows.filter(C=>!Z.has(C.from+">"+C.to)):[],ct=C=>{let rt=C.from+">"+C.to,ot=[g.get(C.from),g.get(C.to)],yt=`about 1 in ${Math.max(2,Math.round(1/C.p))}`;return{text:`Link ${m(ot[0])} to ${m(ot[1])}: routes between your ${u} get ${Math.max(1,Math.round(C.pct*100))}% shorter. A random link would do this ${yt} times.`,label:"Add link",title:`Add a link between ${m(ot[0])} and ${m(ot[1])}`,run:()=>{Z.add(rt),at(),r("add-link",{from:C.from,to:C.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{Z.add(rt),at(),r("decline-link",{from:C.from,to:C.to})}},{label:"Show",title:`Show ${m(ot[0])}`,run:()=>pt(ot[0])}]}};function et(){let C=jf(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),rt=C.before;L={rows:C.added.map(yt=>{let Et={from:l.ids[yt.link[0]],to:l.ids[yt.link[1]],p:yt.p,pct:rt>0?yt.gain/rt:0};return rt-=yt.gain,Et})},tt(),at(),t.card(!0)}function at(){let C=lt(),rt=L&&!C.length?[{text:L.rows.length?"No more links to test.":`No link does better than a random one would. Your ${u} already reach each other about as well as links can.`,label:"Show it",run:()=>{Dt=null,xt=c,Mt=!1,N(),a()}}]:[];t.explain({plain:v.plain,about:v.about,legend:Ct,insights:[...C.map(ct),...rt,...v.insights.map(ot=>({text:ot.text,label:ot.label,run:()=>{ot.note!=null?pt(ot.note):(Dt=null,xt=c,Mt=!1,N(),a())}}))]})}let Ct=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return at(),N(),{targets:I,framing:Q,keep:()=>l.hubs.flatMap(C=>[[R(C)[0],Zt[C],R(C)[1]],[R(C)[0],$[C],R(C)[1]]]),click(C){C.kind==="note"&&pt(g.get(C.id))},hover(C){let rt=C&&C.kind==="note"?g.get(C.id):null;rt!==bt&&(bt=rt,N())},update(C){"declined"in C&&(n={...n,declined:C.declined},L&&(tt(),at())),"selected"in C&&(Dt=C.selected&&g.has(C.selected)?g.get(C.selected):null,N())},frame(){if(Mt&&xt<c){let C=performance.now();wt!=null&&(xt=Math.min(c,xt+(C-wt)/1e3*hM)),wt=C,xt>=c?(Mt=!1,N()):(Bt=Ft(),_t(),t.stat(ye())),a()}else wt=null},tick(C){for(let rt of K)rt.tick(C)},stat:ye,today:()=>({text:`${Xt(l.frames[c])} of ${St(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${u}`,label:"Show it",run:()=>{Dt=null,xt=c,Mt=!1,N()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(C=>l.ids[C]),step:()=>xt,steps:()=>c,playing:()=>Mt&&xt<c,widths:()=>Array.from(Bt),final:()=>Array.from(l.D),setStep(C){xt=Math.max(0,Math.min(c,C)),Mt=!1,N(),a()},hold(){Mt=!1,N()},selected:()=>Dt==null?null:l.ids[Dt],carrying:()=>Xt(Bt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(V)},dispose(){for(let C of K)i.scene.remove(C.object),C.object.geometry.dispose(),C.object.material.dispose();for(let C of[O,ht])C.material.dispose(),C.geometry.dispose()}}}};function nc(i,{linkedOnly:t=!0}={}){let e=an(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!We(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var Hh=(i,t=1)=>{let e=Math.max(1,Math.ceil(Math.sqrt(i*t)));return{cols:e,rows:Math.ceil(i/e)}},fr=i=>{let t=en(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};function Qf(i,t=Hh(i).cols){let e=Math.ceil(i/t),n=(t-1)/2,s=(e-1)/2,r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++)r.push([a-n,o-s]);return r.sort((o,a)=>Math.hypot(o[0],o[1])-Math.hypot(a[0],a[1])||o[1]-a[1]||o[0]-a[0]).slice(0,i)}var Po=2.4,uM=(i,t,e)=>e(i)?0:t(i)>.3?2:1,pr=1.7,tp=1.2;function dM(i){let t=o=>o*Po+3,e=o=>o*Po+3+tp,n=o=>{let a=Math.max(Hh(o.notes.length).rows,2);return{rows:a,cols:Math.max(2,Math.ceil(o.notes.length/a))}},s=Math.sqrt(i.reduce((o,a)=>o+t(n(a).cols)*e(n(a).rows),0)*1.4),r=[];for(let o of i){let a=r[r.length-1],l=a?Math.max(2,Math.ceil(o.notes.length/a.rows)):0;if(a&&a.width+t(l)<=s&&o.notes.length>=a.rows)a.list.push({d:o,cols:l}),a.width+=t(l);else{let h=n(o);r.push({rows:h.rows,deep:e(h.rows),width:t(h.cols),list:[{d:o,cols:h.cols}]})}}return r}function fM(i,{now:t=Date.now()}={}){let e=an(i.nodes),n=lr(i.nodes),s=$i(i),r=nc(i),o=dM(r),a=[],l=[],h=new Set,c=Math.max(...o.map(p=>p.width),12),d=o.reduce((p,b)=>p+b.deep,0)||12,m=-d/2,g=0;for(let p of o){let b=Math.min(1.25,c/p.width),R=-(p.width*b)/2;for(let{d:T,cols:D}of p.list){let F=(D*Po+3)*b,V=R+F/2,A=m+p.deep/2;R+=F,T.x=V,T.z=A-tp/2;let B={x:V,z:A,w:F-1.2,deep:p.deep-1.2,d:g};l.push(B),T.nameAt=[V,0,A+B.deep/2];let G=Qf(T.notes.length,D);T.notes.forEach((Y,z)=>{let j=Math.max(.7,Math.min(1.8,.35+Math.log1p(Y.words||0)*.2)),nt=.9+9*Math.sqrt(Math.max(0,e(Y))),[st,q]=G[z];a.push({n:Y,x:V+st*Po,z:T.z+q*Po,w:j,h:nt,kind:"tower",d:g,level:uM(Y,n,s)}),h.add(Y.id)}),T.moc&&(a.push({n:T.moc,x:V,z:A+p.deep/2-1.5,w:1.4,h:1.1,kind:"hall",d:g,level:2}),h.add(T.moc.id)),T.cars=Math.round(2+10*Math.min(1,T.notes.reduce((Y,z)=>Y+n(z),0)/6)),g++}m+=p.deep}let u=i.nodes.filter(p=>!We(p)&&!h.has(p.id)).sort((p,b)=>en(p.id)-en(b.id)||(p.id<b.id?-1:1)),M=m+3,x=Math.max(1,Math.min(Math.floor((c-2)/pr),Math.max(8,Math.ceil(Math.sqrt(u.length*6))))),f=Math.ceil(u.length/x);u.forEach((p,b)=>{let R=Math.floor(b/x),T=Math.min(x,u.length-R*x);a.push({n:p,x:(b%x-(T-1)/2)*pr,z:M+R*pr,w:.7,h:.8,kind:"stall",d:-1,level:1})});let y=u.length?{x:0,z:M+(f-1)*pr/2,w:Math.min(c,Math.min(x,u.length)*pr+.4),deep:f*pr+.8,notes:u.length}:null,S=t-7*864e5,_=p=>typeof p.n.born=="string"?Date.parse(p.n.born):NaN,E=a.filter(p=>p.kind==="tower"&&_(p)>=S).sort((p,b)=>_(b)-_(p)).slice(0,15).map(p=>p.n.id),w=a.filter(p=>p.kind==="tower").sort((p,b)=>b.h-p.h||(p.n.id<b.n.id?-1:1)).slice(0,3).map(p=>p.n.id);return{towers:a,pads:l,districts:r,front:M,fresh:E,landmarks:w,market:y,bounds:{x:[-c/2,c/2],z:[-d/2,y?y.z+y.deep/2+.5:M]}}}function pM(i,t){let e=(l,h)=>{let c=document.createElement("canvas");c.width=c.height=128;let d=c.getContext("2d");d.fillStyle=l,d.fillRect(0,0,128,128);for(let g=0;g<8;g++)for(let u=0;u<8;u++){let M=en(`${i}:${u}:${g}`)%1e3/1e3,x=M<i;h(d,x,M,u,g)}let m=new vi(c);return m.wrapS=m.wrapT=zs,m.magFilter=Xe,m},n=(l,h,c)=>l.fillRect(h*16+3,c*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,h,c,d,m)=>{l.fillStyle=h?t.lit[(d+m*3)%t.lit.length]:t.pane,l.globalAlpha=h?s(c):.75,n(l,d,m),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(d*16+3,m*16+2,10,1),l.fillStyle="#fff",l.fillRect(d*16+2,m*16+14,12,1)}),o=e("#000",(l,h,c,d,m)=>{h&&(l.globalAlpha=s(c),l.fillStyle=t.lit[(d+m*3)%t.lit.length],n(l,d,m))}),a=e("#e8e8e8",(l,h,c,d,m)=>{l.fillStyle=h?"#808080":"#202020",n(l,d,m)});return r.colorSpace=o.colorSpace=rn,{colour:r,shine:o,gloss:a}}var Rn=(i,t,e)=>new It(i).lerp(new It(t),e),Wh=2.4,Zh="#e5e7eb",Io="#facc15",Kf="#5e626d",mM="#6b7280",gM={night:!1,stage:{fog:[55,170],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",ground:"#6b8f71",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:Kf,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Rn(i,Kf,.72):Rn(i,"#ffffff",.18),cars:["#f87171","#fef08a"],awnings:["#b91c1c","#0f766e","#b45309"],kerb:0,tint:.86},xM={night:!0,stage:{fog:[55,170],ambient:.55,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:mM,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Rn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"],awnings:["#f472b6","#22d3ee","#facc15"],kerb:.85,tint:.7},$f=i=>i&&i.night?xM:gM,yM=i=>({stat:t=>`${St(t.towers,"building")} \xB7 ${t.fresh} new this week \xB7 tallest: ${t.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:Io,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:Zh,text:"hall = the topic's map"}]}),ep={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...$f(i).stage,quality:i&&i.quality||null}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=$f(n),h=yM(l),c=fM(e),d=c.towers,m=d.filter(k=>k.kind!=="stall");if(m.length<3){let k=()=>St(d.length,"note");return t.stat(k()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${St(m.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:k,today:()=>null,api:{empty:!0}}}let g=new Map(d.map(k=>[k.n.id,k])),u=k=>k.n.name,M=k=>(i.scene.add(k),k),x=k=>k.kind==="stall"?l.stall:k.kind==="hall"?Zh:o.palette[(k.n.cluster||0)%o.palette.length],f=new Map,y=(k,Lt)=>{f.has(k)||f.set(k,new Set),f.get(k).add(Lt)};for(let k of e.links)k.kind!=="wanted"&&g.has(k.source)&&g.has(k.target)&&(y(k.source,k.target),y(k.target,k.source));let S=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,_=new ie,E=typeof n.hour=="number"?n.hour:new Date().getHours(),w=E<5||E>=21,p=new It(o.bg).getHSL({}).l<.5,b=l.sky?l.sky(E):null,R=null;!b&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),b&&(i.sky({top:Rn(o.bg,b,p?0:.3),haze:Rn(o.bg,b,p?.025:.1),stars:w&&p?160:0}),R=M(new ce(new bi(Math.max(c.bounds.x[1]-c.bounds.x[0],c.bounds.z[1]-c.bounds.z[0],24)*4,48).rotateX(-Math.PI/2),i.material("matte",Rn(l.ground,o.bg,p?.94:.45)))),R.position.set((c.bounds.x[0]+c.bounds.x[1])/2,-.16,c.front),R.userData.backdrop=!0);let T=()=>i.material("matte","#ffffff"),D=M(new fe(new Ue(1,.1,1),T(),c.pads.length));c.pads.forEach((k,Lt)=>{D.setMatrixAt(Lt,_.makeScale(k.w,1,k.deep).setPosition(k.x,-.05,k.z)),D.setColorAt(Lt,Rn(o.palette[c.districts[k.d].cluster%o.palette.length],o.bg,l.tint))});let F=c.market||{x:0,z:c.front,w:0,deep:0},V=M(new ce(new Ue(1,.1,1),i.material("matte",Rn(l.stall,o.bg,.8))));V.scale.set(F.w,1,F.deep),V.position.set(F.x,-.06,F.z),V.visible=!!c.market;let A=l.kerb?c.pads.flatMap(k=>[[k.x,k.z-k.deep/2,k.w,.14,k.d],[k.x,k.z+k.deep/2,k.w,.14,k.d],[k.x-k.w/2,k.z,.14,k.deep,k.d],[k.x+k.w/2,k.z,.14,k.deep,k.d]]):[],B=M(new fe(new Ue(1,.06,1),i.material("light","#ffffff"),Math.max(A.length,1)));B.count=A.length,B.frustumCulled=!1,B.userData.backdrop=!0;let G=k=>new It(o.palette[c.districts[k].cluster%o.palette.length]).multiplyScalar(l.kerb);A.forEach(([k,Lt,Yt,kt,se],le)=>{B.setMatrixAt(le,_.makeScale(Yt,1,kt).setPosition(k,.03,Lt)),B.setColorAt(le,G(se))});let Y=[],z=[];for(let k of c.pads){let Lt=k.w/2+.55,Yt=k.deep/2+.55;for(let kt of[-1,1]){Y.push([k.x,k.z+kt*Yt,k.w+2.2,1.1],[k.x+kt*Lt,k.z,1.1,k.deep]);for(let se=-Lt+.4;se<Lt;se+=1.2)z.push([k.x+se,k.z+kt*Yt,.5,.06]);for(let se=-Yt+.4;se<Yt;se+=1.2)z.push([k.x+kt*Lt,k.z+se,.06,.5])}}let j=(k,Lt,Yt)=>{let kt=M(new fe(new Ue(1,.04,1),i.material("matte",Yt),Math.max(k.length,1)));return k.forEach(([se,le,Re,Ge],kn)=>kt.setMatrixAt(kn,_.makeScale(Re,1,Ge).setPosition(se,Lt,le))),kt.count=k.length,kt.frustumCulled=!1,kt.userData.backdrop=!0,kt},nt=k=>p?Rn(k,o.bg,.45):new It(k),st=j(Y,-.1,nt(l.road)),q=j(z,-.075,nt(l.paint)),J=M(i.contact(d.map(k=>({x:k.x,z:k.z,w:k.w,d:k.w})),{y:.012,spread:2.1,strength:.45})),X=[0,1,2].map(k=>{let Lt=d.filter(ke=>ke.level===k&&ke.kind==="tower"),Yt=[],kt=[],se=[];Lt.forEach(ke=>{let Oe=ke.w/2,Tn=en(ke.n.id)%8/8;for(let[Bn,ui,bs,ws]of[[-Oe,-Oe,Oe,-Oe],[Oe,-Oe,Oe,Oe],[Oe,Oe,-Oe,Oe],[-Oe,Oe,-Oe,-Oe]]){let Fi=Yt.length/3,Do=Math.hypot(bs-Bn,ws-ui)/4,Lo=ke.h/4;Yt.push(ke.x+Bn,0,ke.z+ui,ke.x+bs,0,ke.z+ws,ke.x+bs,ke.h,ke.z+ws,ke.x+Bn,ke.h,ke.z+ui),kt.push(Tn,0,Tn+Do,0,Tn+Do,Lo,Tn,Lo),se.push(Fi,Fi+2,Fi+1,Fi,Fi+3,Fi+2)}});let le=new me().setAttribute("position",new Jt(Yt,3)).setAttribute("uv",new Jt(kt,2)).setAttribute("color",new Jt(new Float32Array(Yt.length),3));le.setIndex(se),le.computeVertexNormals();let Re=pM([.04,.28,.7][k],l.sheet),Ge=i.material("matte","#ffffff");Object.assign(Ge,{map:Re.colour,emissiveMap:Re.shine,roughnessMap:Re.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),Ge.emissive.set("#ffffff");let kn=M(new ce(le,Ge));return kn.frustumCulled=!1,{list:Lt,geo:le,mesh:kn}}),P=M(new fe(new Ue(1,1,1),T(),d.length));P.frustumCulled=!1;let O=d.filter(k=>k.n.tasks>0),ht=M(new fe(new xe(1,10,8),i.material("light",l.beacon.color),Math.max(O.length,1)));ht.count=O.length,ht.frustumCulled=!1;let ut=k=>k.kind==="tower"&&k.h>4?Math.min(1.4,k.h*.12):0;O.forEach((k,Lt)=>ht.setMatrixAt(Lt,_.makeScale(.28,.28,.28).setPosition(k.x,k.h+ut(k)+(k.kind==="stall"?.75:.35),k.z)));let xt=d.filter(k=>ut(k)>0),Mt=M(new fe(new Ue(1,1,1),T(),Math.max(xt.length,1)));Mt.count=xt.length,Mt.frustumCulled=!1,xt.forEach((k,Lt)=>{let Yt=ut(k);Mt.setMatrixAt(Lt,_.makeScale(k.w*.66,Yt,k.w*.66).setPosition(k.x,k.h+.12+Yt/2,k.z)),Mt.setColorAt(Lt,l.wall(x(k),k.level).multiplyScalar(.7))});let wt=c.landmarks.map(k=>g.get(k)),Dt=xt.filter(k=>en(k.n.id)%3===0&&!wt.includes(k)),bt=M(new fe(new Ue(1,1,1),i.material("metal","#ffffff"),Math.max(Dt.length,1)));bt.count=Dt.length,bt.frustumCulled=!1,Dt.forEach((k,Lt)=>{let Yt=1.2+en(k.n.id)%5*.35;bt.setMatrixAt(Lt,_.makeScale(.05,Yt,.05).setPosition(k.x,k.h+.12+ut(k)+Yt/2,k.z)),bt.setColorAt(Lt,Rn(x(k),"#ffffff",.4))});let Ft=M(new fe(new Wi(.2,1,6),i.material("metal",Io),Math.max(wt.length,1)));Ft.count=wt.length,Ft.frustumCulled=!1,wt.forEach((k,Lt)=>Ft.setMatrixAt(Lt,_.makeScale(1,Wh,1).setPosition(k.x,k.h+.12+ut(k)+Wh/2,k.z)));let Xt=d.filter(k=>k.kind==="stall"),Ht=M(new fe(new Wi(Math.SQRT1_2,1,4).rotateY(Math.PI/4),T(),Math.max(Xt.length,1)));Ht.count=Xt.length,Ht.frustumCulled=!1,Xt.forEach((k,Lt)=>{Ht.setMatrixAt(Lt,_.makeScale(k.w*1.5,.42,k.w*1.5).setPosition(k.x,k.h+.21,k.z)),Ht.setColorAt(Lt,new It(l.awnings[en(k.n.id)%l.awnings.length]))});let Bt=c.districts.flatMap((k,Lt)=>Array.from({length:k.cars},(Yt,kt)=>{let[se,le]=fr(`car:${k.cluster}:${kt}`),Re=c.pads[Lt],Ge=kt%2?1:-1;return{pad:Re,u:se,v:(.02+le*.05)*Ge,y:.06,z:Ge*(Re.deep/2+.3),c:l.cars[kt%2]}})),Zt=M(new fe(new Ue(.62,.22,.3),i.material(l.night?"light":"matte","#ffffff"),Math.max(Bt.length,1)));Zt.count=Bt.length,Zt.frustumCulled=!1,Bt.forEach((k,Lt)=>Zt.setColorAt(Lt,new It(k.c)));let $=M(new un(new me,new Qe({color:l.arc,transparent:!0,opacity:.9})));$.frustumCulled=!1;let Pt=c.fresh.map(k=>g.get(k)),Nt=d.filter(k=>k.kind==="hall"),Kt=[];for(let k of Pt)Kt.push([k.x+k.w/2,k.h+.8,k.z+k.w/2,.09,1.6,.09,Io],[k.x+k.w/2-.45,k.h+1.55,k.z+k.w/2,1.5,.09,.09,Io]);for(let k of Nt)Kt.push([k.x,k.h+.7,k.z,.07,1.4,.07,"#94a3b8"],[k.x+.32,k.h+1.2,k.z,.6,.36,.05,o.palette[c.districts[k.d].cluster%o.palette.length]]);for(let k of d)if(k.kind==="tower"&&!ut(k)){let[Lt,Yt]=fr(`roof:${k.n.id}`);Kt.push([k.x+(Lt-.5)*k.w*.4,k.h+.24,k.z+(Yt-.5)*k.w*.4,k.w*.3,.24,k.w*.24,"#8b92a3"])}let ne=M(new fe(new Ue(1,1,1),T(),Math.max(Kt.length,1)));ne.count=Kt.length,ne.frustumCulled=!1,Kt.forEach(([k,Lt,Yt,kt,se,le,Re],Ge)=>{ne.setMatrixAt(Ge,_.makeScale(kt,se,le).setPosition(k,Lt,Yt)),ne.setColorAt(Ge,new It(Re))});let K=M(new fe(new Wi(Math.SQRT1_2,1,4).rotateY(Math.PI/4),T(),Math.max(Nt.length,1)));K.count=Nt.length,K.frustumCulled=!1,Nt.forEach((k,Lt)=>{K.setMatrixAt(Lt,_.makeScale(k.w*1.12,.5,k.w*1.12).setPosition(k.x,k.h+.25,k.z)),K.setColorAt(Lt,new It(Zh).multiplyScalar(.75))});let ye=(k,Lt)=>d.some(Yt=>Math.abs(k-Yt.x)<Yt.w/2+.35&&Math.abs(Lt-Yt.z)<Yt.w/2+.35),re=[];for(let k of c.pads){let Lt=k.w/2-.75,Yt=k.deep/2-.75,kt=[];for(let se=-Lt;se<=Lt;se+=1.5)kt.push([k.x+se,k.z-Yt],[k.x+se,k.z+Yt]);for(let se=-Yt+1.5;se<Yt;se+=1.5)kt.push([k.x-Lt,k.z+se],[k.x+Lt,k.z+se]);for(let[se,le]of kt){let[Re,Ge]=fr(`tree:${se.toFixed(1)}:${le.toFixed(1)}`);Re>.4&&!ye(se,le)&&re.push([se,le,.75+Ge*.5])}}let ae=M(new fe(new Wi(.26,.7,7),T(),Math.max(re.length,1)));ae.count=re.length,ae.frustumCulled=!1,ae.userData.backdrop=!1,re.forEach(([k,Lt,Yt],kt)=>{ae.setMatrixAt(kt,_.makeScale(Yt,Yt,Yt).setPosition(k,.35*Yt,Lt)),ae.setColorAt(kt,Rn(kt%3?"#4f8f5b":"#6da34d",o.bg,p?.18:0))});let N=d.filter(k=>k.kind==="tower").sort((k,Lt)=>Lt.h-k.h)[0]||null,_t=n.selected&&g.has(n.selected)?n.selected:null,pt=null,Q=null,I=S,v=()=>pt||_t,L=new Set,Z=k=>(Q==null||k.d===Q||k.d<0)&&(!v()||L.has(k.n.id)),tt=d.filter(k=>k.kind==="tower"&&k.level===0),lt=k=>tt.filter(Lt=>Lt.d===k),ct=()=>{let k=v()&&g.get(v());return k&&k.kind==="hall"?`${u(k)} \xB7 map of ${St(c.districts[k.d].notes.length,"note")}`:k?`${u(k)} \xB7 ${St(k.n.inlinks||0,"link")} in \xB7 ${k.level===0?"dark":k.level===2?"busy":"dim"}${k.n.tasks?` \xB7 ${St(k.n.tasks,"open task")}`:""}`:h.stat({towers:d.filter(Lt=>Lt.kind==="tower").length,dark:tt.length,districts:c.districts.length,fresh:c.fresh.length,tallest:N?$t(u(N),22):""})};function et(){let k=v();if(L.clear(),k){L.add(k);for(let kt of f.get(k)||[])L.add(kt)}for(let kt of X){let se=kt.geo.getAttribute("color"),le=0;kt.list.forEach(Re=>{let Ge=l.wall(x(Re),Re.level).multiplyScalar(Z(Re)?1:.16);for(let kn=0;kn<16;kn++)se.setXYZ(le++,Ge.r,Ge.g,Ge.b)}),se.needsUpdate=!0}d.forEach((kt,se)=>{let le=kt.kind==="stall"||kt.kind==="hall",Re=le?kt.w:kt.w*1.04;P.setMatrixAt(se,_.makeScale(Re,le?kt.h:.12,Re).setPosition(kt.x,le?kt.h/2:kt.h+.06,kt.z)),P.setColorAt(se,Rn(x(kt),o.bg,Z(kt)?kt.level===0?.55:0:.85))}),P.instanceMatrix.needsUpdate=!0,P.instanceColor.needsUpdate=!0;let Lt=[];if(k){let kt=g.get(k);for(let se of f.get(k)||[]){let le=g.get(se),Re=[kt.x,kt.h,kt.z],Ge=[le.x,le.h,le.z],kn=[(kt.x+le.x)/2,Math.max(kt.h,le.h)+3+Math.hypot(kt.x-le.x,kt.z-le.z)*.25,(kt.z+le.z)/2],ke=Re;for(let Oe=1;Oe<=12;Oe++){let Tn=Oe/12,Bn=[0,1,2].map(ui=>(1-Tn)*(1-Tn)*Re[ui]+2*(1-Tn)*Tn*kn[ui]+Tn*Tn*Ge[ui]);Lt.push(...ke,...Bn),ke=Bn}}}$.geometry.setAttribute("position",new Jt(Lt,3)),$.visible=Lt.length>0;let Yt=c.districts.map((kt,se)=>({d:kt,i:se})).filter(kt=>Q==null||Q===kt.i).map(({d:kt})=>({text:$t(kt.name,28)+(kt.moc?"":" \xB7 no map"),at:kt.nameAt,color:Rn(o.palette[kt.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(c.market&&Q==null&&Yt.push({text:`No topic \xB7 ${St(c.market.notes,"note")}`,at:[c.market.x,0,c.market.z+c.market.deep/2],dy:12}),!k)for(let kt of wt.filter(se=>Q==null||se.d===Q))Yt.unshift({text:$t(u(kt),28),at:[kt.x,kt.h+ut(kt)+Wh+.4,kt.z],strong:!0,stack:!0,color:Rn(Io,o.fg,p?.55:.75).getStyle(),dy:-8,run:()=>at(kt.n.id),title:`Open ${u(kt)}`});if(k){let kt=g.get(k);Yt.unshift({text:$t(u(kt),34),at:[kt.x,kt.h,kt.z],strong:!0,dy:-18,run:()=>at(k),title:`Open ${u(kt)}`})}t.labels(Yt),t.stat(ct()),t.chip(Q==null?null:`District: ${$t(c.districts[Q].name,24)}`,()=>{Q=null,et(),a()})}function at(k){_t=k,et(),a(),s(k)}let Ct=k=>{Q=null,_t=k,et(),a()},C=k=>{Q=k,_t=null,et(),a()},rt=c.districts.map((k,Lt)=>[lt(Lt).length,Lt]).sort((k,Lt)=>Lt[0]-k[0])[0],ot=d.filter(k=>k.kind==="stall"),yt=[...tt].sort((k,Lt)=>Lt.h-k.h)[0],Et=[];rt&&rt[0]&&Et.push({text:`${c.districts[rt[1]].name} is the darkest district: ${St(rt[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>C(rt[1])}),yt&&yt.h>3&&Et.push({text:`${u(yt)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${yt.n.age} days.`,label:"Open note",run:()=>at(yt.n.id)}),O.length&&Et.push({text:`${St(O.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>at([...O].sort((k,Lt)=>Lt.h-k.h)[0].n.id)}),ot.length&&Et.push({text:`${St(ot.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>at(ot[0].n.id)}),N&&Et.unshift({text:`${u(N)} is the tallest building: ${St(N.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>Ct(N.n.id)}),Pt.length&&Et.push({text:`${St(Pt.length,"building")} went up this week, each with a crane. The newest is ${u(Pt[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>at(Pt[0].n.id)});let Ut=c.districts.filter(k=>!k.moc);Ut.length&&Et.push({text:`${St(Ut.length,"district")} have no town hall: the topic has no map note. The biggest is ${Ut[0].name}.`,label:"Show district",run:()=>C(c.districts.indexOf(Ut[0]))}),t.explain({plain:h.plain,about:h.about,legend:h.legend,insights:Et}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night})}]}),et();let W=performance.now(),vt=(k,Lt)=>[k.pad.x+(((k.u+k.v*Lt)%1+1)%1-.5)*k.pad.w,k.y,k.pad.z+k.z],dt=([k,Lt,Yt])=>Lt<.5&&c.pads.some(kt=>Math.abs(k-kt.x)<=kt.w/2+1.1&&Math.abs(Math.abs(Yt-kt.z)-(kt.deep/2+.55))<=.55),Rt=[],At=4.8;for(let k of c.pads)for(let Lt=0;Lt<=Math.floor(k.w/At);Lt++){let Yt=-k.w/2+.3+Lt*At;Rt.push([k.x+Yt,.5,k.z-k.deep/2+.3],[k.x+Yt,.5,k.z+k.deep/2-.3])}let Tt=Ie(Rt.length,k=>Rt[k],{size:3,color:l.lamp,opacity:.8});M(Tt.object);let te=Ie(Bt.length,(k,Lt)=>vt(Bt[k],Lt),{size:3.5,color:l.glow,opacity:.9});M(te.object);let Le=k=>{te.tick(k),Bt.forEach((Lt,Yt)=>Zt.setMatrixAt(Yt,_.makeTranslation(...vt(Lt,k)))),Zt.instanceMatrix.needsUpdate=!0,Zt.instanceColor&&(Zt.instanceColor.needsUpdate=!0)};Le(0);let Ln=0;return{targets:()=>d.filter(k=>Q==null||k.d===Q||k.d<0).map(k=>({at:[k.x,k.h/2,k.z],r:Math.max(k.w*.7,Math.min(k.h*.3,1.5)),key:{kind:"note",id:k.n.id,tip:`${u(k)}${k.level===0?" \xB7 dark":""}${k.n.tasks?` \xB7 ${St(k.n.tasks,"open task")}`:""}`}})),click(k){k.kind==="note"&&at(k.id)},hover(k){let Lt=k&&k.kind==="note"?k.id:null;Lt!==pt&&(pt=Lt,et())},update(k){"selected"in k&&(_t=k.selected&&g.has(k.selected)?k.selected:null,et())},frame(){if(I)return;let k=(performance.now()-W)/1e3;ht.visible=Math.sin(k*4)>-.3,Le(k),clearTimeout(Ln),Ln=setTimeout(a,33)},stat:ct,today:()=>rt&&rt[0]?{text:`Darkest district: ${c.districts[rt[1]].name} \xB7 ${St(rt[0],"stale note")}`,label:"Go there",run:()=>C(rt[1])}:null,api:{surfaces:()=>{let k=[D,V,st,q,ae,K,Ft,Ht,...R?[R]:[],P,Mt,bt,ne,...X.map(Yt=>Yt.mesh)],Lt=0;for(let Yt of X){let kt=Yt.geo.getAttribute("position"),se=Yt.geo.getAttribute("normal");for(let le=0;le<kt.count;le+=4){let Re=Yt.list[Math.floor(le/16)];((kt.getX(le)+kt.getX(le+1))/2-Re.x)*se.getX(le)+((kt.getZ(le)+kt.getZ(le+1))/2-Re.z)*se.getZ(le)<=0&&Lt++}}return{spires:Ft.count,awnings:Ht.count,kerbs:B.count,kerbTints:new Set(A.map(Yt=>G(Yt[4]).getHexString())).size,cars:Bt.length,carsOffRoad:Bt.filter(Yt=>!dt(vt(Yt,0))).length,trees:ae.count,treesInside:re.filter(([Yt,kt])=>d.some(se=>Math.abs(Yt-se.x)<se.w/2&&Math.abs(kt-se.z)<se.w/2)).length,gables:K.count,flat:k.filter(Yt=>!Yt.material.isMeshStandardMaterial).map(Yt=>Yt.material.type),inward:Lt,glow:X[0].mesh.material.emissiveIntensity,feet:J.count,roads:st.count,shadows:i.renderer.shadowMap.enabled,casting:X.every(Yt=>Yt.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>b?{hour:E,glow:b,stars:w&&p}:null,layout:()=>c,selected:()=>_t,district:()=>Q==null?null:c.districts[Q].cluster,hold(){I=!0,ht.visible=!0,a()},towers:()=>d.filter(k=>k.kind==="tower").length,stalls:()=>ot.length,dark:()=>tt.length,halls:()=>Nt.length,cranes:()=>Pt.length,tallest:()=>N?N.n.id:null},dispose(){I=!0,clearTimeout(Ln);for(let k of[J,...X.map(Lt=>Lt.mesh)])for(let Lt of[k.material.map,k.material.emissiveMap,k.material.roughnessMap])Lt&&Lt.dispose()}}}};var sc=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ip=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],mr=3.2,Uo=1.5,sp=1.2,_M=2.2,Yh=12,rp=3,ic="#fde047",np="#f87171",Ni=90,Jh=-1,es=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:Ni,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],jh=i=>es.findIndex(t=>i<=t.upTo),_n=i=>(i.taskAge!=null?i.taskAge:i.age)||0,MM=[{key:"wd",n:7,name:"WEEK",labels:sc},{key:"mo",n:12,name:"YEAR",labels:ip}],vM={key:"age",n:es.length,name:"WAITING",labels:es.map(i=>i.short)},li=(i,t)=>i/t*2*Math.PI-Math.PI/2;function SM(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!We(c)&&c.tasks>0),n=(c,d,m,g)=>({cluster:c,name:d,wd:m?m.wd:new Array(7).fill(0),mo:m?m.mo:new Array(12).fill(0),tot:m?m.wd.reduce((u,M)=>u+M,0):0,tasked:[...g].sort((u,M)=>_n(M)-_n(u)||(u.id<M.id?-1:1)),tasks:g.reduce((u,M)=>u+M.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(d=>d.cluster===c))).filter(c=>c.tot>=rp||c.tasks).sort((c,d)=>c.tot-d.tot||c.tasks-d.tasks||c.cluster-d.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-Yh).some(c=>c.tasks),l=r.slice(-(a?Yh-1:Yh));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(Jh,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function bM(i,t=new Date,e=!1){let n=SM(i),s=mr+n.length*Uo,r=2*s+6,o=n.some(u=>u.tot>=rp),a=n.flatMap(u=>u.tasked),l=[...o?MM:[],...a.length?[vM]:[]],h=[],c=l.map((u,M)=>{let x=new Array(u.n).fill(0);n.forEach((y,S)=>{let _=u.key==="age"?es.map((p,b)=>y.tasked.filter(R=>jh(_n(R))===b)):null,E=_?_.map(p=>p.length):y[u.key],w=Math.max(1,...E);for(let p=0;p<u.n;p++){let b=E[p],R=b/w;x[p]+=b,h.push({dial:M,ring:S,s:p,v:b,t:R,cluster:y.cluster,a0:li(p,u.n),a1:li(p+1,u.n),r0:mr+S*Uo,r1:mr+S*Uo+sp,h:b?.15+_M*R:.04,..._?{tasks:_[p].reduce((T,D)=>T+D.tasks,0),holding:b>0&&es[p].upTo>Ni}:{}})}});let f=(M-(l.length-1)/2)*r;return{...u,centre:e?[0,f]:[f,0],totals:x,peak:x.indexOf(Math.max(...x))}}),d=(t.getDay()+6)%7,m=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),g=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:d,mo:g,frac:{wd:(d+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(g+(t.getDate()-1+t.getHours()/24)/m)/12}},tasks:a.reduce((u,M)=>u+M.tasks,0),notes:a.length,holding:a.filter(u=>_n(u)>Ni).length}}var Xh=(i,t)=>i[t].indexOf(Math.max(...i[t])),op={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,d=bM(s,r.now||new Date,c),m=N=>(i.scene.add(N),N);if(d.rings.length<1){let N=()=>"Nothing to show yet";return t.stat(N()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:N,today:()=>null,api:{empty:!0}}}let g=N=>N===Jh?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(_t=>_t.id===N))%l.palette.length],u=d.dials.filter(N=>N.key!=="age"),M=new It("#1f2933"),x=new It("#1a2027"),f=new It,y=new It,S=(N,_t,pt)=>[N.centre[0]+Math.cos(_t)*pt,N.centre[1]+Math.sin(_t)*pt];i.sky({top:"#02040a",haze:"#070b14"});let _=[],E=[],w=N=>N.n<9?3:2,p=(...N)=>{for(let _t of N)_.push(_t[0],_t[1],_t[2])};for(let N of d.cells){let _t=d.dials[N.dial],pt=_.length/3,Q=w(_t),I=(N.a1-N.a0)/Q,v=.012,L=(lt,ct,et)=>{let[at,Ct]=S(_t,lt,ct);return[at,et,Ct]};for(let lt=0;lt<Q;lt++){let ct=N.a0+lt*I+(lt===0?v:0),et=N.a0+(lt+1)*I-(lt===Q-1?v:0);p(L(ct,N.r0,N.h),L(et,N.r0,N.h),L(et,N.r1,N.h),L(ct,N.r0,N.h),L(et,N.r1,N.h),L(ct,N.r1,N.h)),p(L(ct,N.r1,0),L(et,N.r1,0),L(et,N.r1,N.h),L(ct,N.r1,0),L(et,N.r1,N.h),L(ct,N.r1,N.h)),p(L(ct,N.r0,0),L(et,N.r0,N.h),L(et,N.r0,0),L(ct,N.r0,0),L(ct,N.r0,N.h),L(et,N.r0,N.h))}let Z=N.a0+v,tt=N.a1-v;p(L(Z,N.r0,0),L(Z,N.r1,0),L(Z,N.r1,N.h),L(Z,N.r0,0),L(Z,N.r1,N.h),L(Z,N.r0,N.h)),p(L(tt,N.r0,0),L(tt,N.r1,N.h),L(tt,N.r1,0),L(tt,N.r0,0),L(tt,N.r0,N.h),L(tt,N.r1,N.h)),E.push([pt,_.length/3-pt,Q*6])}let b=new me().setAttribute("position",new Jt(_,3)),R=new Jt(new Float32Array(_.length),3);b.setAttribute("color",R),m(new ce(b,new Se({vertexColors:!0,side:Ae}))).frustumCulled=!1;let T=[],D=(N,_t,pt)=>{for(let Q=0;Q<96;Q++){let[I,v]=S(N,Q/96*2*Math.PI,_t),[L,Z]=S(N,(Q+1)/96*2*Math.PI,_t);pt.push(I,.02,v,L,.02,Z)}};d.dials.forEach(N=>{D(N,mr-.6,T),D(N,d.rOut+.7,T);for(let _t=0;_t<N.n;_t++){let pt=li(_t,N.n),[Q,I]=S(N,pt,d.rOut+.7),[v,L]=S(N,pt,d.rOut+1.1);T.push(Q,.02,I,v,.02,L)}});{let N=new me().setAttribute("position",new Jt(T,3));m(new un(N,new Qe({color:"#94a3b8",transparent:!0,opacity:.55})))}let F=[],V=[];u.forEach(N=>{let _t=d.now.frac[N.key],pt=li(_t*N.n,N.n),Q=d.now[N.key],I=mr-.6,v=d.rOut+.4,[L,Z]=S(N,pt,I),[tt,lt]=S(N,pt,v);F.push(L,.3,Z,tt,.3,lt);for(let ct of[li(Q,N.n),li(Q+1,N.n)]){let[et,at]=S(N,ct,I),[Ct,C]=S(N,ct,v);V.push(et,.3,at,Ct,.3,C)}});let A=(N,_t)=>{let pt=new me().setAttribute("position",new Jt(N,3));return m(new un(pt,new Qe({color:ic,transparent:!0,opacity:_t})))};A(F,1);let B=A(V,.55),G=u.map(N=>{let _t=li(d.now.frac[N.key]*N.n,N.n),[pt,Q]=S(N,_t,d.rOut+.4),I=m(new ce(new xe(.4,12,8),new Se({color:ic})));return I.position.set(pt,.3,Q),I}),Y=new Map(d.rings.map(N=>[N.cluster,N])),z=N=>(N===Jh?Y.get(N).tasked:s.nodes.filter(_t=>_t.cluster===N&&!We(_t))).slice().sort((_t,pt)=>pt.inlinks+pt.outlinks-(_t.inlinks+_t.outlinks)||(_t.id<pt.id?-1:1)),j=new Map(d.rings.flatMap(N=>N.tasked.map(_t=>[_t.id,{n:_t,cluster:N.cluster}]))),nt=null,st=null,q=null,J=null,X=N=>d.dials[N.dial].key==="age",P=N=>X(N)?es[N.s].long:d.dials[N.dial].labels[N.s],O=N=>Math.round(100*N.v/Math.max(1,Y.get(N.cluster).tot)),ht=new Map(d.cells.map((N,_t)=>[`${N.dial}:${N.ring}:${N.s}`,_t])),ut=N=>{let _t=j.get(N);return _t&&d.cells.find(pt=>X(pt)&&pt.cluster===_t.cluster&&pt.s===jh(_n(_t.n)))},xt=N=>Y.get(N.cluster).tasked.filter(_t=>jh(_n(_t))===N.s),Mt=N=>`${$t(Y.get(N.cluster).name,28)} \xB7 ${P(N)} \xB7 `+(X(N)?`${St(N.v,"note")} \xB7 ${St(N.tasks,"open task")}`:St(N.v,"mention")),wt=()=>u.map(N=>N.labels[N.peak]).join(" \xB7 "),Dt=()=>{if(J!=null)return Mt(d.cells[J]);if(q){let N=j.get(q).n;return`${$t(N.name,28)} \xB7 ${St(N.tasks,"open task")} \xB7 waiting ${St(_n(N),"day")}`}if(st!=null)return Mt(d.cells[st]);if(nt!=null){let N=Y.get(nt);return[$t(N.name,28),...N.tot?[`busiest ${sc[Xh(N,"wd")]} \xB7 ${ip[Xh(N,"mo")]} \xB7 ${St(N.tot,"mention")}`]:[],...N.tasks?[St(N.tasks,"open task")]:[]].join(" \xB7 ")}return[St(d.rings.length,"topic"),...u.length?[`busiest ${wt()}`]:[],...d.tasks?[St(d.tasks,"open task")]:[]].join(" \xB7 ")};function bt(){let N=R.array;d.cells.forEach((pt,Q)=>{let I=nt==null||pt.cluster===nt,[v,L,Z]=E[Q],tt=Q===J||Q===st;pt.v?y.copy(M).lerp(f.set(pt.holding?np:g(pt.cluster)),pt.holding?.45+.55*pt.t:.15+.85*pt.t):y.copy(x),I||y.multiplyScalar(.3),tt&&y.lerp(f.set(l.fg),.35);for(let lt=0;lt<L;lt++){let ct=lt<Z?1:.62;N[(v+lt)*3]=y.r*ct,N[(v+lt)*3+1]=y.g*ct,N[(v+lt)*3+2]=y.b*ct}}),R.needsUpdate=!0;let _t=[];if(d.dials.forEach(pt=>{let Q=pt.key==="age"?null:d.now[pt.key];pt.labels.forEach((I,v)=>{let L=(li(v,pt.n)+li(v+1,pt.n))/2,[Z,tt]=S(pt,L,d.rOut+1.6);_t.push({text:I,at:[Z,0,tt],color:v===Q?ic:pt.key==="age"&&es[v].upTo>Ni?"#fecaca":"#e2e8f0"})}),_t.push({text:pt.name,at:[pt.centre[0],0,pt.centre[1]],dy:-11,color:"#94a3b8"},{text:pt.key==="age"?`${d.holding} past ${Ni} days`:`busiest: ${pt.labels[pt.peak]}`,at:[pt.centre[0],0,pt.centre[1]],dy:11,color:"#f8fafc"})}),nt!=null){let pt=z(nt)[0],Q=Y.get(nt),I=d.dials[0],v=d.rings.indexOf(Q),[L,Z]=S(I,li(0,I.n),mr+v*Uo+sp/2);_t.push({text:$t(Q.name,26),at:[L,.5,Z],strong:!0,dy:-10,...pt?{run:()=>o(pt.id),title:`Open ${pt.name}`}:{}})}if(q){let pt=ut(q),Q=d.dials[pt.dial],[I,v]=S(Q,(pt.a0+pt.a1)/2,(pt.r0+pt.r1)/2),L=j.get(q).n;_t.unshift({text:$t(L.name,30),at:[I,pt.h+.5,v],strong:!0,dy:-18,run:()=>$(q),title:`Open ${L.name}`})}t.labels(_t),t.stat(Dt())}let Ft=()=>{bt(),re(),h()};function Xt(N){nt=nt===N&&st==null&&!q?null:N,st=q=null,Ft()}function Ht(N){let _t=d.cells[N],pt=st===N&&!q;st=pt?null:N,nt=pt?null:_t.cluster,q=null,Ft()}function Bt(){nt=st=q=null,Ft()}function Zt(N){let _t=j.get(N);_t&&(q=N,nt=_t.cluster,st=J=null,Ft())}function $(N){Zt(N),o(N)}let Pt=()=>a("triage"),Nt=d.rings.flatMap(N=>N.tasked).filter(N=>_n(N)>Ni).sort((N,_t)=>_n(_t)-_n(N)),Kt=d.rings.flatMap(N=>N.tasked).sort((N,_t)=>_n(_t)-_n(N))[0],ne=d.rings.filter(N=>N.tot>=10).map(N=>({r:N,k:Math.max(...N.wd)/N.tot})).sort((N,_t)=>_t.k-N.k)[0],K=[];Nt.length&&K.push({text:`${St(Nt.length,"note")} ${Nt.length===1?"has":"have"} a task waiting more than ${Ni} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:Pt}),Kt&&_n(Kt)>30&&K.push({text:`${$t(Kt.name,40)} has waited longest: ${_n(Kt)} days.`,label:"Open note",run:()=>$(Kt.id)}),u.length&&K.push({text:`Mentions peak on ${u[0].labels[u[0].peak]} and in ${u[1].labels[u[1].peak]}.`,label:"Busiest topic",run:()=>Xt(d.rings[d.rings.length-1].cluster)}),ne&&ne.k>.3&&K.push({text:`${ne.r.name} clusters on ${sc[Xh(ne.r,"wd")]}: ${Math.round(ne.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Xt(ne.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...d.tasks?[{color:np,text:`tasks waiting ${Ni}+ days`}]:[],...u.length?[{color:ic,text:"now"}]:[]],insights:K});let ye=N=>{let _t=((s.timeline||{}).clusters||{})[N];return!_t||_t.length<2?[]:[`This week ${St(_t[_t.length-1],"mention")} \xB7 usual ${(_t.slice(0,-1).reduce((pt,Q)=>pt+Q,0)/(_t.length-1)).toFixed(1)}`]};function re(){let N=st!=null||q,_t=nt!=null&&!N?z(nt)[0]:null,pt=q?ut(q):st!=null?d.cells[st]:null,Q=pt?xt(pt).slice(0,3):[];t.controls({lines:pt?[`${Y.get(pt.cluster).name} \xB7 ${es[pt.s].long}`,...ye(pt.cluster)]:nt!=null?[Y.get(nt).name,...ye(nt)]:["Pick a cell to see its topic"],buttons:[...Q.map(I=>({label:$t(I.name,18),title:`Open ${I.name}, ${St(I.tasks,"open task")}, waiting ${St(_n(I),"day")}`,run:()=>$(I.id)})),..._t?[{label:`Open ${$t(_t.name,18)}`,title:`Open ${_t.name}, the topic's most linked note`,run:()=>o(_t.id)}]:[],...d.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:Pt}]:[],...nt!=null?[{label:"Clear",title:"Show every topic again",run:Bt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Zt(r.selected),re(),bt();let ae=d.rings[d.rings.length-1];return{targets:()=>d.cells.map((N,_t)=>{let pt=d.dials[N.dial],Q=(N.a0+N.a1)/2,[I,v]=S(pt,Q,(N.r0+N.r1)/2),L=(N.a1-N.a0)*(N.r0+N.r1)/2,Z=`${Y.get(N.cluster).name} \xB7 ${P(N)} \xB7 `+(X(N)?`${St(N.v,"note")}, ${St(N.tasks,"open task")}`:`${St(N.v,"mention")} (${O(N)}%)`);return{at:[I,N.h/2,v],r:Math.max(.55,Math.min(Uo*.6,L*.4)),key:{kind:"ring",id:N.cluster,cell:_t,tip:Z}}}),click(N){if(N.kind!=="ring")return;let _t=d.cells[N.cell];X(_t)&&_t.v?Ht(N.cell):Xt(N.id)},hover(N){let _t=N&&N.kind==="ring"?N.cell:null;_t!==J&&(J=_t,bt())},update(N){!("selected"in N)||N.selected===q||(j.has(N.selected)?Zt(N.selected):q&&Bt())},tick(N){let _t=.5+.5*Math.sin(N*2*Math.PI/4);G.forEach(pt=>pt.scale.setScalar(.85+.45*_t)),B.material.opacity=.3+.5*_t},stat:Dt,today(){if(Nt.length)return{text:`${St(Nt.length,"note")} ${Nt.length===1?"has":"have"} tasks waiting ${Ni}+ days \xB7 oldest: ${$t(Nt[0].name,30)} (${_n(Nt[0])} days)`,label:"Triage",run:Pt};if(!u.length)return null;let N=d.now.wd,_t=d.rings.filter(Q=>Q.tot).map(Q=>({r:Q,k:Q.wd[N]/Q.tot})).sort((Q,I)=>I.k-Q.k)[0],pt=_t&&z(_t.r.cluster)[0];return _t&&_t.k>0?{text:`It is ${sc[N]}: ${$t(_t.r.name,30)} usually comes up most on this day (${Math.round(_t.k*100)}% of its mentions)`,label:pt?"Open note":"Show ring",run:()=>pt?o(pt.id):Xt(_t.r.cluster)}:null},relabel:()=>re(),fits:N=>N<1===c,api:{beadScale:()=>G[0]?G[0].scale.x:null,layout:()=>d,focus:()=>nt,selected:()=>q,hovered:()=>J,tilted:()=>e.tilted,rings:()=>d.rings.length,cells:()=>d.cells.length,vertical:()=>c,cell:(N,_t,pt)=>ht.get(`${N}:${_t}:${pt}`),top:()=>ae&&ae.cluster},dispose(){}}}};var wM=4,EM=1.3,TM=1.15,up=4,ap="#f87171",lp="#fde047",cp="#22d3ee",AM=2.399963;function RM(i,t){let e=new Map(t.ids.map((u,M)=>[u,M])),n=an(i.nodes),s=$i(i),r=new Map,o=new Map,a=(u,M,x)=>{u.has(M)||u.set(M,[]),u.get(M).push(x)};for(let[u,M]of t.edges)a(r,t.ids[u],t.ids[M]),a(o,t.ids[M],t.ids[u]);let l=i.nodes.filter(u=>e.has(u.id)&&!We(u)&&!u.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(u=>t.level[e.get(u.id)])))),c=Array.from({length:h},()=>[]);for(let u of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(u.id)])-1))].push(u);let d=[];c.forEach((u,M)=>{u.sort((x,f)=>x.cluster-f.cluster||n(f)-n(x)),u.forEach((x,f)=>{let y=t.level[e.get(x.id)],S=TM*Math.sqrt(f+.5)*1.5,_=f*AM,E=(o.get(x.id)||[]).length;d.push({n:x,x:S*Math.cos(_),z:S*Math.sin(_),y:y-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:y,band:M,reliedOn:E,leansOn:(r.get(x.id)||[]).length,endangered:E>=up&&s(x)})})});let m=Math.max(4,...d.map(u=>Math.hypot(u.x,u.z)))+2,g=Math.max(wM,EM*m/(h-1));for(let u of d)u.y*=g;return{notes:d,bands:c.map(u=>u.length),radius:m,gap:g,up:u=>o.get(u)||[],down:u=>r.get(u)||[]}}var hp=(i,t,e)=>new It(i).lerp(new It(t),e),dp={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=RM(e,n.web),h=l.notes,c=n.web.stats,d=z=>(i.scene.add(z),z);if(h.length<3){let z=()=>St(h.length,"note");return t.stat(z()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${St(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:z,today:()=>null,api:{empty:!0}}}let m=new Map(h.map(z=>[z.n.id,z])),g=z=>z.n.name,u=new ie,M=z=>z.endangered?ap:o.palette[(z.n.cluster||0)%o.palette.length],x=l.bands.map((z,j)=>{if(!z)return null;let nt=d(new ce(new bi(l.radius,48),new Se({color:hp(o.palette[j%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:Ae})));return nt.rotation.x=-Math.PI/2,nt.position.y=j*l.gap-.4,nt.frustumCulled=!1,nt}),f=d(new fe(new xe(1,14,10),new Se,h.length));f.frustumCulled=!1;let y=z=>d(new un(new me,new Qe({color:z,transparent:!0,opacity:.9}))),S=y(lp),_=y(cp);S.frustumCulled=_.frustumCulled=!1;let E=n.selected&&m.has(n.selected)?n.selected:null,w=null,p=()=>w||E,b=new Set,R=h.filter(z=>z.endangered),T=z=>z.endangered?" \xB7 stale, others rest on it":"",D=()=>{let z=p()&&m.get(p());return z?`${g(z)} \xB7 rests on ${St(z.leansOn,"note")} \xB7 ${St(z.reliedOn,"note")} rest on it${T(z)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${St(R.length,"endangered note")}`},F=(z,j,nt)=>nt.push(z.x,z.y,z.z,j.x,j.y,j.z);function V(){let z=p();b.clear(),z&&(b.add(z),l.up(z).forEach(q=>b.add(q)),l.down(z).forEach(q=>b.add(q))),h.forEach((q,J)=>{f.setMatrixAt(J,u.makeScale(q.r,q.r,q.r).setPosition(q.x,q.y,q.z)),f.setColorAt(J,hp(M(q),o.bg,!z||b.has(q.n.id)?0:.8))}),f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0;let j=[],nt=[];if(z){let q=m.get(z);l.up(z).forEach(J=>m.has(J)&&F(m.get(J),q,j)),l.down(z).forEach(J=>m.has(J)&&F(q,m.get(J),nt))}S.geometry.setAttribute("position",new Jt(j,3)),S.visible=j.length>0,_.geometry.setAttribute("position",new Jt(nt,3)),_.visible=nt.length>0;let st=l.bands.map((q,J)=>q?{text:`${J===0?"Level 1 \xB7 the base":"Level "+(J+1)} (${q})`,at:[-l.radius,J*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(z){let q=m.get(z);st.unshift({text:$t(g(q),34),at:[q.x,q.y+q.r,q.z],strong:!0,dy:-18,run:()=>A(z),title:`Open ${g(q)}`})}t.labels(st),t.stat(D())}function A(z){E=z,V(),a(),s(z)}let B=[...R].sort((z,j)=>j.reliedOn-z.reliedOn)[0],G=[...h].filter(z=>z.band===0).sort((z,j)=>j.reliedOn-z.reliedOn)[0],Y=[];return B&&Y.push({text:`${g(B)} holds up ${St(B.reliedOn,"note")} and has not been edited in ${B.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>A(B.n.id)}),G&&G.reliedOn&&Y.push({text:`${g(G)} is the most relied-on note at the base: ${St(G.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>A(G.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${up} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:ap,text:"stale, and others rest on it"},{color:lp,text:"rests on the picked note"},{color:cp,text:"the picked note rests on"}],insights:Y}),t.controls({lines:["Pick a note to see what rests on it"]}),V(),{targets:()=>h.map(z=>({at:[z.x,z.y,z.z],r:Math.max(z.r*1.2,.9),key:{kind:"note",id:z.n.id,tip:`${g(z)} \xB7 level ${z.level.toFixed(1)}${T(z)}`}})),click(z){z.kind==="note"&&A(z.id)},hover(z){let j=z&&z.kind==="note"?z.id:null;j!==w&&(w=j,V())},update(z){"selected"in z&&(E=z.selected&&m.has(z.selected)?z.selected:null,V())},stat:D,today:()=>B?{text:`${g(B)} is stale and ${St(B.reliedOn,"note")} rest on it`,label:"Open note",run:()=>A(B.n.id)}:null,api:{layout:()=>l,selected:()=>E,hold(){},notes:()=>h.length},dispose(){for(let z of[...x.filter(Boolean),f,S,_])z.geometry.dispose(),z.material.dispose()}}}};var qh=18,CM=1.15,IM=1.3,PM=7,UM=.16,NM=.55,pp=1.25,rc="#f8fafc",FM=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function DM(i,t){let e=new Map(i.nodes.map(f=>[f.id,f])),n=new Map(t.stations.filter(f=>e.has(f.id)).map(f=>[f.id,f])),s=t.lines.map(f=>({...f,stops:f.stops.filter(y=>n.has(y))})).filter(f=>f.stops.length>1),r=[...new Set(s.flatMap(f=>f.stops))],o=r.map(f=>n.get(f).x),a=r.map(f=>n.get(f).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(f=>Math.hypot(n.get(f).x-l,n.get(f).y-h))),d=qh/c,m=f=>[(n.get(f).x-l)*d,(n.get(f).y-h)*d],g=Math.min(PM,Math.max(IM,CM*qh/Math.max(1,s.length-1))),u=s.map((f,y)=>{let S=(s.length-1-y)*g,_=[];return f.stops.forEach((E,w)=>{let p=m(E);if(!w)_.push([p[0],S,p[1]]);else for(let[b,R]of FM(m(f.stops[w-1]),p))_.push([b,S,R])}),{c:f.c,name:f.name,y:S,stops:f.stops,track:_}}),M=new Map;for(let f of s)f.stops.forEach((y,S)=>{if(!S)return;let _=m(y),E=m(f.stops[S-1]),w=Math.hypot(_[0]-E[0],_[1]-E[1]);for(let p of[y,f.stops[S-1]])M.set(p,Math.min(M.has(p)?M.get(p):1/0,w))});let x=r.map(f=>{let y=e.get(f),S=u.map((w,p)=>w.stops.includes(f)?p:-1).filter(w=>w>=0),[_,E]=m(f);return{id:f,n:y,x:_,z:E,lines:S,ys:S.map(w=>u[w].y),r:Math.max(UM,Math.min(NM,.26+(y.recent||0)*.02,M.get(f)*.45/pp)),connects:S.length>1||!!y.bridge}});return{lines:u,stations:x,gap:g,radius:qh}}var fp=(i,t,e)=>new It(i).lerp(new It(t),e),mp={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=DM(e,n.subway),h=J=>(i.scene.add(J),J.frustumCulled=!1,J);if(!l.lines.length){let J=()=>"No lines yet";return t.stat(J()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:J,today:()=>null,api:{empty:!0}}}let c=J=>o.palette[(l.lines[J].c||0)%o.palette.length],d=new Map(l.stations.map(J=>[J.id,J])),m=new ie,g=new Je,u=new H(0,1,0),M=new H,x=new H,f=new H,y=new H,S=new H,_=[];l.lines.forEach((J,X)=>J.track.forEach((P,O)=>{O&&_.push({from:J.track[O-1],to:P,r:.13,line:X})}));for(let J of l.stations)J.ys.length>1&&_.push({from:[J.x,Math.min(...J.ys),J.z],to:[J.x,Math.max(...J.ys),J.z],r:.07,shaft:J});let E=h(new fe(new we(1,1,1,8),new Se,_.length)),w=l.stations.flatMap(J=>J.lines.map(X=>({s:J,line:X,y:l.lines[X].y}))),p=h(new fe(new xe(1,14,10),new Se,w.length));_.forEach((J,X)=>{M.set(...J.from),x.set(...J.to),y.subVectors(x,M);let P=y.length();E.setMatrixAt(X,m.compose(f.addVectors(M,x).multiplyScalar(.5),g.setFromUnitVectors(u,P?y.normalize():u),S.set(J.r,Math.max(.001,P),J.r)))}),w.forEach((J,X)=>{let P=J.s.r*(J.s.connects?pp:1);p.setMatrixAt(X,m.makeScale(P,P,P).setPosition(J.s.x,J.y,J.s.z))});let b=n.selected&&d.has(n.selected)?n.selected:null,R=null,T=null,D=()=>R||b,F=l.stations.filter(J=>J.connects),V=()=>T!=null?[T]:D()?d.get(D()).lines:null,A=()=>{let J=D()&&d.get(D());return J?`${$t(J.n.name,40)} \xB7 on ${J.lines.map(X=>l.lines[X].name).join(" and ")}`:T!=null?`${l.lines[T].name} \xB7 ${St(l.lines[T].stops.length,"station")}`:`${St(l.lines.length,"line")} \xB7 ${St(l.stations.length,"station")} \xB7 ${F.length} connect topics`};function B(){let J=V(),X=(P,O)=>fp(P,o.bg,O?0:.82);_.forEach((P,O)=>E.setColorAt(O,P.shaft?X(rc,!J||P.shaft.lines.some(ht=>J.includes(ht))):X(c(P.line),!J||J.includes(P.line)))),w.forEach((P,O)=>p.setColorAt(O,X(P.s.connects?rc:fp(c(P.line),rc,.45),!J||J.includes(P.line)))),E.instanceColor.needsUpdate=!0,p.instanceColor.needsUpdate=!0,t.stat(A())}function G(){let J=b&&d.get(b),X=l.lines.map((P,O)=>({text:P.name,at:P.track[0],color:c(O),dy:-16,run:()=>z(O),title:`Show the ${P.name} line alone`}));if(T!=null)for(let P of l.lines[T].stops){let O=d.get(P);X.push({text:$t(O.n.name,28),at:[O.x,l.lines[T].y,O.z],dy:18,run:()=>Y(P),title:`Open ${O.n.name}`})}J&&X.unshift({text:$t(J.n.name,34),at:[J.x,Math.max(...J.ys),J.z],strong:!0,dy:-20,run:()=>Y(J.id),title:`Open ${J.n.name}`}),t.labels(X),t.chip(T!=null?`Line: ${l.lines[T].name}`:null,()=>z(T))}function Y(J){b=J,B(),G(),a(),s(J)}function z(J){T=T===J?null:J,T!=null&&(b=R=null),B(),G(),a()}let j=J=>l.lines[J].stops.reduce((X,P)=>X+(d.get(P).n.recent||0),0),nt=l.lines.map((J,X)=>X).sort((J,X)=>j(X)-j(J))[0],st=[...l.stations].sort((J,X)=>X.lines.length-J.lines.length)[0],q=[];return j(nt)&&q.push({text:`${l.lines[nt].name} is the busiest line: ${St(j(nt),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>z(nt)}),st.lines.length>1&&q.push({text:`${st.n.name} is on ${st.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>Y(st.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:rc,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:q}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),B(),G(),{targets:()=>w.map(J=>({at:[J.s.x,J.y,J.s.z],r:Math.max(J.s.r*1.3,.8),key:{kind:"note",id:J.s.id,tip:`${J.s.n.name} \xB7 ${l.lines[J.line].name}`}})),click(J){J.kind==="note"&&Y(J.id)},hover(J){let X=J&&J.kind==="note"?J.id:null;X!==R&&(R=X,B())},update(J){"selected"in J&&(b=J.selected&&d.has(J.selected)?J.selected:null,b&&(T=null),B(),G())},stat:A,today:()=>j(nt)?{text:`Busiest line: ${l.lines[nt].name} \xB7 ${St(j(nt),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>z(nt)}:null,api:{layout:()=>l,selected:()=>b,only:()=>T},dispose(){for(let J of[E,p])J.geometry.dispose(),J.material.dispose()}}}};var Kh=[8,18,32],ci=[6,9,12],yp=40,gp="#ef4444",oc="#60a5fa",ac=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],LM=2.399963,No=.95;function Qh(i,t){let{own:e,adj:n}=Co(i.nodes,i.links),s=an(i.nodes),r=(p,b)=>s(e.get(b))-s(e.get(p))||(p<b?-1:1),o=[...e.keys()].filter(p=>n.get(p).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let p=0;p<h.length;p++)for(let b of n.get(h[p]))l.has(b)||(l.set(b,l.get(h[p])+1),h.push(b));let c=Kh.map((p,b)=>{let R=h.filter(T=>l.get(T)===b+1).sort(r);return{all:R.length,ids:R.slice(0,p)}}),d=new Set,m=new Set;for(let p of i.links)p.kind==="link"&&p.source!==p.target&&e.has(p.source)&&e.has(p.target)&&(p.target===a&&d.add(p.source),p.source===a&&m.add(p.target));let g=d.size,u=m.size,M=g+u,x=Math.min(M,yp),f=M?Math.max(g?1:0,Math.min(x-(u?1:0),Math.round(x*g/M))):0,y=[];for(let p=0,b=0;p<x;p++){let R=x>1?No*.92*Math.cbrt(p+.35):0,T=1-2*((p*.618034+.5)%1),D=Math.sqrt(1-T*T),F=p*LM,V=Math.floor((p+1)*f/x)>b;V&&b++,y.push({at:[R*D*Math.cos(F),R*T,R*D*Math.sin(F)],proton:V})}let S=new H,_=[];c.forEach((p,b)=>{let R=new wn(...ac[b]);p.ids.forEach((T,D)=>{let F=D/p.ids.length*Math.PI*2+b*.7;S.set(ci[b]*Math.cos(F),ci[b]*Math.sin(F),0).applyEuler(R),_.push({id:T,shell:b,at:[S.x,S.y,S.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(T))))})})});let E=c.map((p,b)=>{let R=.5/Math.max(1,p.ids.length)*Math.PI*2+b*.7+Math.PI;return S.set(ci[b]*Math.cos(R),ci[b]*Math.sin(R),0).applyEuler(new wn(...ac[b])),[S.x,S.y,S.z]}),w=h[h.length-1];return{centre:a,own:e,protons:g,neutrons:u,shells:c,electrons:_,gaps:E,nucleus:y,nucleusR:No*(1+.92*Math.cbrt(Math.max(x,1))),dist:p=>l.has(p)?l.get(p):null,within:h.filter(p=>l.get(p)>=1&&l.get(p)<=Kh.length).length,linked:o.length,unreached:o.filter(p=>!l.has(p)),far:{id:w,d:l.get(w)}}}var xp=["one link away","two links away","three links away"],_p={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Qh(e,n.selected),h=null,c=null,d=null,m=null,g=[];if(!l.centre)return Ki(t,r,St(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let u=w=>l.own.get(w).name,M=w=>o.palette[(l.own.get(w).cluster||0)%o.palette.length],x=[],f=()=>new dn({color:"#ffffff",specular:"#777777",shininess:55}),y=()=>`${u(l.centre)} \xB7 ${St(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(w=>w.all).join(", ")} notes one, two and three links away`;function S(){h&&Ui(i.scene,h),h=new qe;let w=()=>new xe(1,24,16);h.add(Dn(w(),f(),l.nucleus,(A,B,G)=>(G.makeScale(No,No,No).setPosition(...A.at),A.proton?gp:oc))),g=[[1.35,.16],[1.9,.07]].map(([A,B])=>{let G=new ce(new xe(l.nucleusR*A,32,16),new Se({color:oc,transparent:!0,opacity:B,blending:qn,depthWrite:!1,side:ze}));return h.add(G),G});let p=ac.map(A=>new wn(...A)),b=new H;c=Ie(9,(A,B)=>{let G=Math.floor(A/3),Y=B*(.9-.25*G)+A%3*Math.PI*2/3;return b.set(ci[G]*Math.cos(Y),ci[G]*Math.sin(Y),0).applyEuler(p[G]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),d=Ie(63,(A,B)=>{let G=A%9,Y=Math.floor(A/9)+1,z=Math.floor(G/3),j=B*(.9-.25*z)+G%3*Math.PI*2/3-Y*.09;return b.set(ci[z]*Math.cos(j),ci[z]*Math.sin(j),0).applyEuler(p[z]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(d.object);let R=720,T=A=>[ci[A%3],(A*2654435761>>>0)%10007/10007,(A*40503>>>0)%7919/7919,(A*69069>>>0)%6007/6007];m=Ie(R,(A,B)=>{let[G,Y,z,j]=T(A),nt=Y*Math.PI*2+.05*B*(1+A%3),st=Math.acos(2*z-1),q=G*(1+.16*(j-.5)+.02*Math.sin(B*2+A));return[q*Math.sin(st)*Math.cos(nt),q*Math.cos(st),q*Math.sin(st)*Math.sin(nt)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(m.object),l.shells.forEach((A,B)=>{let G=new ce(new Un(ci[B],.16-.04*B,8,160),new Se({color:Fe(oc,o.fg,.35+.15*B),transparent:!0,opacity:A.ids.length?.85-.2*B:.25}));G.rotation.set(...ac[B]),h.add(G)}),h.add(Dn(w(),f(),l.electrons,(A,B,G)=>(G.makeScale(A.r,A.r,A.r).setPosition(...A.at),M(A.id)))),i.scene.add(h);let D=[{text:$t(u(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${u(l.centre)}`}];l.shells.forEach((A,B)=>{A.ids.length&&D.push({text:`${xp[B]} (${A.ids.length<A.all?`${A.ids.length} of ${A.all}`:A.all})`,at:l.gaps[B],color:o.muted,dy:14})});for(let A of l.electrons.filter(B=>B.shell===0).slice(0,4))D.push({text:$t(u(A.id),22),at:A.at,dy:-16,run:()=>T(A.id),title:`Open ${u(A.id)}`});t.labels(D),t.stat(y());let F=l.unreached[0],V=[];V.push({text:`${l.within} of ${St(l.linked-1,"other linked note")} are within three links of ${u(l.centre)}.${l.far.d>3?` The farthest, ${u(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>T(l.far.id)}:{}}),l.shells[0].all===1&&V.push({text:`One link holds ${u(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>T(l.shells[0].ids[0])}),F&&V.push({text:`${St(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${u(F)} is the most relied-on of them.`,label:"Open note",run:()=>T(F)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${u(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${yp} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${Kh.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:gp,text:"a note that links to it"},{color:oc,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:V}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=Qh(e,x.pop()),S(),a()}},{label:u(l.centre),title:`Open ${u(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function _(w){if(w===l.centre||!l.own.has(w))return;let p=Qh(e,w);p.centre===w&&(x.push(l.centre),l=p,S())}function E(w){_(w),a(),s(w)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),S(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${u(l.centre)} \xB7 ${St(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(w=>({at:w.at,r:Math.max(w.r*1.3,.9),key:{kind:"note",id:w.id,tip:`${u(w.id)} \xB7 ${xp[w.shell]}`}}))],click(w){w.kind==="note"&&E(w.id)},update(w){"selected"in w&&w.selected&&_(w.selected)},stat:y,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(w){c&&c.tick(w),d&&d.tick(w),m&&m.tick(w),g.forEach((p,b)=>p.scale.setScalar(1+.05*Math.sin(w*1.6+b)))},dispose(){h&&Ui(i.scene,h)}}}};var Mn=9,En=1.8,$h=48,Sp=40,Mp="#fbbf24";function vp(i,t){let e=nc(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(S=>S.cluster===t)),s=e[n],{adj:r}=Co(i.nodes,i.links,{hubs:!0}),o=an(i.nodes),a=lr(i.nodes),l=$i(i),h=s.moc||s.notes[0],c=s.notes.filter(S=>S!==h),d=new Set(c.map(S=>S.id)),m=r.get(h.id)||new Set,g=S=>({id:S.id,state:l(S)?"stale":a(S)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(S)))}),u={docked:[],second:[],adrift:[]};for(let S of c)(m.has(S.id)?u.docked:[...r.get(S.id)||[]].some(_=>d.has(_))?u.second:u.adrift).push(S);let M=u.docked.slice(0,$h).map((S,_,E)=>{let w=_/E.length*Math.PI*2+Math.PI/2;return{...g(S),a:w,at:[Mn*Math.cos(w),Mn*Math.sin(w),En]}}),x=new Map(M.map(S=>[S.id,S.a])),f=u.second.slice(0,$h).map(S=>({...g(S),anchor:[...r.get(S.id)].filter(_=>x.has(_)).sort((_,E)=>x.get(_)-x.get(E))[0]||null})).sort((S,_)=>(S.anchor?x.get(S.anchor):99)-(_.anchor?x.get(_.anchor):99)||(S.id<_.id?-1:1)).map((S,_,E)=>{let w=_/E.length*Math.PI*2+Math.PI/2;return{...S,a:w,at:[Mn*Math.cos(w),Mn*Math.sin(w),-En]}}),y=u.adrift.slice(0,Sp).map(S=>{let[_,E]=fr(S.id),w=_*Math.PI*2,p=Mn+4.5+4*E;return{...g(S),at:[p*Math.cos(w),p*Math.sin(w),(en(S.id)%100/100-.5)*8]}});return{topics:e.map(S=>({cluster:S.cluster,name:S.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:M,second:f,adrift:y,counts:{docked:u.docked.length,second:u.second.length,adrift:u.adrift.length}}}var bp={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(E=>[E.id,E])),h=E=>l.has(E)?l.get(E).cluster:void 0,c=vp(e,h(n.selected)),d=null,m=null,g=null;if(!c.core)return Ki(t,r,St(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let u=E=>l.get(E).name,M=(E,w)=>E.length<w?`${E.length} of ${w}`:`${w}`,x=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function f(){d&&Ui(i.scene,d),d=new qe;let E=o.palette[(c.cluster||0)%o.palette.length],w=Fe(o.muted,o.bg,.25),p=Fe(o.muted,o.fg,.3),b=$=>$.state==="stale"?w:$.state==="active"?Mp:E,R=$=>new dn({color:$,specular:"#888888",shininess:40}),T=($,Pt,Nt,Kt)=>{let ne=new ce($,Pt);return ne.position.set(...Nt),Kt&&ne.rotation.set(...Kt),d.add(ne),ne},D=Fe(p,"#000000",.45),F=Fe(E,"#ffffff",.1),V=new H,A=new Je,B=new ie,G=($,Pt,Nt,Kt)=>d.add(Dn($,Pt,Nt,Kt));T(new we(1.5,1.5,7,28),R(p),[0,0,0],[Math.PI/2,0,0]),T(new xe(1.5,28,16),R(E),[0,0,3.5]),T(new xe(1.5,28,16),R(D),[0,0,-3.5]),T(new we(.22,.22,16,10),R(p),[0,0,0],[Math.PI/2,0,0]);for(let $ of[-2.7,-.9,.9,2.7])T(new Un(1.56,.07,6,40),R(D),[0,0,$]);for(let $ of[En,-En])T(new we(2.1,2.1,.22,36),R(D),[0,0,$],[Math.PI/2,0,0]),T(new Un(2.1,.06,6,48),new dn({color:F,emissive:F,emissiveIntensity:.6}),[0,0,$+($>0?.12:-.12)]);G(new we(.16,.26,.5,8),R(D),Array.from({length:6},($,Pt)=>Pt),($,Pt,Nt)=>Nt.makeRotationZ($/6*Math.PI*2).multiply(B.makeTranslation(1.05,0,-4.8)).multiply(B.makeRotationX(Math.PI/2)));let Y=new xe(1.5,24,8,0,Math.PI*2,0,.8);Y.rotateX(-Math.PI/2),T(Y,new dn({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:Ae}),[0,0,8.4]),T(new we(.05,.05,1.2,6),R(p),[0,0,8.7],[Math.PI/2,0,0]);let z=new dn({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),j=[];for(let $ of[7.2,-7.2]){T(new we(.12,.12,13,8),R(p),[0,0,$],[0,0,Math.PI/2]);for(let Pt of[4,-4]){T(new Ue(5,2.6,.08),z,[Pt,0,$]);for(let Nt=-2;Nt<=2;Nt++)j.push({at:[Pt+Nt*.83,0,$+.06],sc:[.04,2.6,.05]});for(let Nt of[-.86,.86,1.3,-1.3])j.push({at:[Pt,Nt,$+.06],sc:[5,.04,.05]})}}G(new Ue(1,1,1),R("#ffffff"),j,($,Pt,Nt)=>(Nt.compose(V.set(...$.at),A.identity(),new H(...$.sc)),"#6f84ad"));for(let $ of[En,-En]){T(new Un(Mn,.16,8,96),R(p),[0,0,$]);for(let Nt of[.55,-.55])T(new Un(Mn-.15,.05,6,96),R(D),[0,0,$+Nt]);let Pt=T(new we(Mn-.8,Mn-.8,.9,96,1,!0),new dn({color:D,specular:"#555555",shininess:30,side:Ae}),[0,0,$],[Math.PI/2,0,0]);Pt.material.transparent=!0,Pt.material.opacity=.85}let nt=Array.from({length:96},($,Pt)=>({a:Pt/96*Math.PI*2,z:Pt%2?En:-En}));G(new Ue(1,1,1),R("#ffffff"),nt,($,Pt,Nt)=>(Nt.makeRotationZ($.a).setPosition(Mn*Math.cos($.a),Mn*Math.sin($.a),$.z).multiply(B.makeScale(.12,.12,1.15)),D));let st=Array.from({length:12},($,Pt)=>Pt/12*Math.PI*2);G(new Ue(1,1,1),R("#ffffff"),st,($,Pt,Nt)=>(Nt.makeRotationZ($).setPosition((Mn-.8)*Math.cos($),(Mn-.8)*Math.sin($),0).multiply(B.makeScale(.28,.28,En*2+.6)),p));let q=[...c.docked,...c.second],J=new H,X=($,Pt,Nt,Kt)=>Pt.makeRotationZ($.a).setPosition(...$.at).multiply(B.compose(V.set(Nt[0],Nt[1],Nt[2]),A.identity(),J.set(Kt[0],Kt[1],Kt[2]))),P=$=>$.rotateZ(Math.PI/2);G(new Ue(1,1,1),R("#ffffff"),q,($,Pt,Nt)=>(X($,Nt,[0,0,0],[.85*$.size,1.15*$.size,1.1*$.size]),b($))),G(P(new we(.34,.42,1,10)),R("#ffffff"),q,($,Pt,Nt)=>(X($,Nt,[-.42*$.size-.3,0,0],[.6,$.size,$.size]),D)),G(P(new we(.03,.03,1,5)),R("#ffffff"),q,($,Pt,Nt)=>(X($,Nt,[.42*$.size+.5+Pt%3*.25,0,.2],[1+Pt%3*.5,1,1]),"#8a96ad")),G(new Ue(1,1,1),R("#ffffff"),q,($,Pt,Nt)=>(X($,Nt,[0,0,Math.sign($.at[2])*(.55*$.size+.5)],[.7*$.size,1*$.size,.04]),Fe(b($),"#000000",.35))),G(new Ue(1,1,1),new Se,q,($,Pt,Nt)=>(X($,Nt,[.43*$.size,0,0],[.03,.85*$.size,.14*$.size]),$.state==="stale"?"#3a3f4c":"#c9a05a"));let O=new Map(c.docked.map($=>[$.id,$.at])),ht=()=>new we(1,1,1,6),ut=()=>new dn({color:p,transparent:!0,opacity:.35,depthWrite:!1});d.add(Dn(ht(),ut(),c.docked,($,Pt,Nt)=>{ys(Nt,[0,0,En],$.at,.05)})),d.add(Dn(ht(),ut(),c.second.filter($=>$.anchor),($,Pt,Nt)=>{ys(Nt,$.at,O.get($.anchor),.05)}));let xt=new Ei(1,1),Mt=xt.getAttribute("position");for(let $=0;$<Mt.count;$++){let Pt=Mt.getX($),Nt=Mt.getY($),Kt=Mt.getZ($),ne=1+.28*Math.sin(Pt*4.1+Nt*2.3)*Math.cos(Kt*3.7+Pt*1.9)+.12*Math.sin(Nt*9+Kt*7);Mt.setXYZ($,Pt*ne,Nt*ne,Kt*ne)}xt.computeVertexNormals(),d.add(Dn(xt,new dn({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,($,Pt,Nt)=>(Nt.makeRotationZ(Pt).scale(J.set(.6*$.size,.45*$.size,.5*$.size)).setPosition(...$.at),$.state==="stale"?w:Fe(E,w,.6))));let wt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];d.add(Ie(wt.length,$=>wt[$],{size:5,color:"#ff8a7a"}).object);let Dt=[...c.docked.map($=>[[0,0,En],$.at]),...c.second.filter($=>$.anchor).map($=>[O.get($.anchor),$.at])];m=Ie(Dt.length,($,Pt)=>{let[Nt,Kt]=Dt[$],ne=(Pt*.35+$*.618)%1;return[Nt[0]+(Kt[0]-Nt[0])*ne,Nt[1]+(Kt[1]-Nt[1])*ne,Nt[2]+(Kt[2]-Nt[2])*ne]},{size:4,color:"#ffe9a8"}),d.add(m.object);let bt=150;g=Ie(bt,($,Pt)=>{let Nt=$/bt*Math.PI*2,Kt=$%2?En:-En,ne=Mn+($%3-1)*.35;return[ne*Math.cos(Nt),ne*Math.sin(Nt),Kt+.45*($%5===0?1:-1)*(.6+.4*Math.sin(Pt*2.5+$*7)*($%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),d.add(g.object),i.scene.add(d);let Ft=$=>({run:()=>s($.id),title:`Open ${u($.id)}`}),Xt=[{text:$t(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let $ of c.docked.slice(0,5))Xt.push({text:$t(u($.id),22),at:$.at,dy:-14,...Ft($)});c.docked.length&&Xt.push({text:`docked (${M(c.docked,c.counts.docked)})`,at:[0,-Mn,En],color:o.muted,dy:16}),c.second.length&&Xt.push({text:`second ring (${M(c.second,c.counts.second)})`,at:[Mn,0,-En],color:o.muted,dy:16}),c.adrift.length&&Xt.push({text:`adrift (${M(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(Xt),t.stat(x());let Ht=[],Bt=c.counts.docked+c.counts.second+c.counts.adrift;Bt&&Ht.push({text:`${c.counts.docked} of ${St(Bt,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${$t(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&Ht.push({text:`${St(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${u(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&Ht.push({text:`${St(c.counts.adrift,"note")} link with nothing in ${c.name}. ${u(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${$h} modules and ${Sp} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:Mp,text:"edited lately"},{color:E,text:"a note of the topic"},{color:w,text:"stale"},{color:p,text:"spoke or strut = a link"}],insights:Ht});let Zt=$=>()=>{y(c.topics[(c.index+$+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:Zt(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:Zt(1)}]})}function y(E){if(E===void 0||E===c.cluster)return;let w=vp(e,E);w.cluster===E&&(c=w,f())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),f();let S={active:"edited lately",steady:"",stale:"stale"},_=(E,w)=>[u(E.id),w,S[E.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(E=>({at:E.at,r:.9*E.size,key:{kind:"note",id:E.id,tip:_(E,"docked")}})),...c.second.map(E=>({at:E.at,r:.9*E.size,key:{kind:"note",id:E.id,tip:_(E,"second ring")}})),...c.adrift.map(E=>({at:E.at,r:.8*E.size,key:{kind:"note",id:E.id,tip:_(E,"adrift")}}))],click(E){E.kind==="note"&&s(E.id)},update(E){"selected"in E&&E.selected&&y(h(E.selected))},stat:x,today:()=>c.adrift.length?{text:`${u(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:E=>{y(E),a()}},tick(E){m&&m.tick(E),g&&g.tick(E)},dispose(){d&&Ui(i.scene,d)}}}};var xr=30,Ap=37,Rp=12,Cp=4,wp=1.5,Ep="#ef4444",tu="#3b82f6",Fo=.6,gr=2.1,hi=7.2,Ss=5;function Tp(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=wp*(o+a/2),h=wp*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function kM(i){let t=i.nodes.filter(y=>!We(y)),e=lr(i.nodes),n=$i(i),s=i.quality&&i.quality.stale_days||180,r=(y,S)=>y.id<S.id?-1:1,o=t.filter(y=>(y.age||0)<=xr).sort((y,S)=>e(S)-e(y)||r(y,S)),a=t.filter(n),l=a.filter(y=>y.age<=s+xr),h=Tp(3),c=Tp(3,[1/3,2/3]),d=o.slice(0,Ap).map((y,S)=>({id:y.id,cluster:y.cluster,heat:e(y),at:h[S],h:2.2+3.2*e(y)})),m=a.filter(y=>y.inlinks>0).sort((y,S)=>S.inlinks-y.inlinks||r(y,S)),g=m.length?m[0].inlinks:1,u=m.slice(0,Rp).map((y,S)=>({id:y.id,cluster:y.cluster,links:y.inlinks,depth:.25+.75*(y.inlinks/g),at:c[S]})),M=new Map;for(let y of o)M.set(y.cluster,(M.get(y.cluster)||0)+1);let x=new Map(i.clusters.map(y=>[y.id,y.label||y.name])),f=[...M].sort((y,S)=>S[1]-y[1]||y[0]-S[0]).slice(0,Cp).map(([y,S])=>({cluster:y,name:x.get(y)||`Topic ${y}`,edited:S,share:S/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:m.length,fuel:d,control:u,loops:f}}var Ip={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:Fo,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=kM(e),l=new Map(e.nodes.map(p=>[p.id,p])),h=p=>l.get(p).name;if(!a.fuel.length&&!a.control.length)return Ki(t,s,St(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${xr} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,d=null,m=null,g=null,u=null,M=null,x=p=>r.palette[(p||0)%r.palette.length],f=()=>`${St(a.edited,"note")} edited in ${xr} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:St(a.leaned,"control rod")}`,y=p=>Fo+Math.PI+(p-(a.loops.length-1)/2)*1,S=(p,b,R)=>[b*Math.sin(p),R,b*Math.cos(p)];function _(){c&&Ui(i.scene,c),c=new qe;let p=Fe("#5b6b86",r.bg,.25),b=Fe("#1b2742",r.bg,.2),R=Fe(r.fg,r.bg,.25),T=P=>d==null||d===P?0:.82,D=(P,O)=>new dn({color:P,specular:"#666666",shininess:35,...O}),F=(P,O,ht)=>{let ut=new ce(P,O);return ut.position.y=ht,c.add(ut),ut},V=(P,O)=>new we(P,P,O,64,1,!0,Fo+gr/2,Math.PI*2-gr),A=(P,O)=>new xe(P,64,20,Fo+gr/2+Math.PI/2,Math.PI*2-gr,O?0:Math.PI/2,Math.PI/2);F(new we(19,19,1,64),D(b),-5.5);let B=(P,O,ht=Ae)=>new Se({color:P,transparent:!0,opacity:O,blending:qn,depthWrite:!1,side:ht});[8,12.5,16,18.4].forEach((P,O)=>{let ht=F(new hs(P-.07,P+.07,96),B(O===3?"#38bdf8":"#1d4ed8",.55-O*.08),-4.98);ht.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(P=>{let O=F(new Un(18,.045,6,128),B("#3b82f6",.5),P-1);O.rotation.x=Math.PI/2});for(let P=0;P<12;P++){let O=F(new Un(18,.045,6,64,Math.PI/2),B("#3b82f6",.38),12);O.scale.y=.6,O.rotation.order="YXZ",O.rotation.y=P/12*Math.PI*2,O.rotation.z=0}let G=new jr("#38bdf8",90,40,1.6);G.position.set(0,3.5,0),c.add(G),F(new we(5.9,5.9,hi,48,1,!0),B("#22d3ee",.16,ze),hi/2);let Y={side:Ae,transparent:!0,opacity:.3,depthWrite:!1};F(V(18,17),D(b,Y),3.5),F(A(18,!0),D(b,Y),12).scale.y=.6,F(V(6.2,12),D(p,{side:Ae}),3),F(A(6.2,!1),D(p,{side:Ae}),-3).scale.y=.5,F(A(6.2,!0),D(p,{side:Ae}),9).scale.y=.5,F(new we(5.9,5.9,.3,48),D(R),-.2),F(new we(5.9,5.9,.3,48),D(R),hi),F(new we(5.8,5.8,hi,48,1,!1,Fo+gr/2,Math.PI*2-gr),new dn({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:Ae}),hi/2);let z=P=>new we(1,1,1,P);c.add(Dn(z(12),new dn({color:"#ffffff",shininess:70}),a.fuel,(P,O,ht)=>(ys(ht,[P.at[0],0,P.at[1]],[P.at[0],P.h,P.at[1]],.42),Fe(Fe(R,x(P.cluster),.5+.5*P.heat),r.bg,T(P.cluster))))),c.add(Dn(z(8),D("#ffffff"),a.control,(P,O,ht)=>{let ut=hi-Ss*P.depth;return ys(ht,[P.at[0],ut,P.at[1]],[P.at[0],ut+Ss+1.4,P.at[1]],.2),Fe(R,r.bg,T(P.cluster))})),c.add(Dn(new xe(1,12,8),D("#ffffff"),a.control,(P,O,ht)=>(ht.makeScale(.36,.36,.36).setPosition(P.at[0],hi-Ss*P.depth+Ss+1.4,P.at[1]),Fe(R,r.bg,T(P.cluster)))));let j=[];a.loops.forEach((P,O)=>{let ht=y(O),ut=.28+.5*P.share,xt=T(P.cluster),Mt=S(ht,13.5,0),wt=S(ht+.2,10.5,0),Dt=new ce(new we(1.9,1.4,12,24),D(Fe(x(P.cluster),r.bg,xt)));Dt.position.set(Mt[0],1,Mt[2]),c.add(Dt);let bt=new ce(new xe(1.9,24,12,0,Math.PI*2,0,Math.PI/2),D(Fe(x(P.cluster),r.bg,xt)));bt.position.set(Mt[0],7,Mt[2]),c.add(bt);let Ft=new ce(new we(.9,.9,3.4,16),D(Fe(p,r.bg,xt)));Ft.position.set(wt[0],1.2,wt[2]),c.add(Ft),j.push({from:S(ht-.07,6.1,5),to:S(ht-.05,12.4,5),w:ut,c:Fe(Ep,r.bg,xt)},{from:S(ht+.05,12.6,1),to:[wt[0],1,wt[2]],w:ut,c:Fe(tu,r.bg,xt)},{from:[wt[0],2.4,wt[2]],to:S(ht+.12,6.1,3.2),w:ut,c:Fe(tu,r.bg,xt)})});let nt=a.fuel.slice(0,48);m=Ie(nt.length,(P,O)=>{let ht=nt[P],ut=(O*(.18+.1*(P*7%5)/5)+P*.37)%1;return[ht.at[0]+.35*Math.sin(O*2+P),ut*hi,ht.at[1]+.35*Math.cos(O*2+P)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(m.object);let st=a.fuel.map(P=>[P.at[0],P.h,P.at[1]]);g=Ie(st.length,(P,O)=>[st[P][0],st[P][1]+.1+.05*Math.sin(O*3+P),st[P][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(g.object);let q=a.loops.map((P,O)=>S(y(O),13.5,8));u=q.length?Ie(q.length*14,(P,O)=>{let ht=q[P%q.length],ut=(O*.12+P*.173)%1;return[ht[0]+.9*Math.sin(P*2.3+ut*4),ht[1]+ut*6,ht[2]+.9*Math.cos(P*1.7+ut*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,u&&c.add(u.object),M=j.length?Ie(j.length*4,(P,O)=>{let ht=j[P%j.length],ut=(O*.22+Math.floor(P/j.length)/4)%1;return[0,1,2].map(xt=>ht.from[xt]+(ht.to[xt]-ht.from[xt])*ut)},{size:4,color:"#fff1c2",opacity:.95}):null,M&&c.add(M.object),c.add(Dn(z(12),D("#ffffff"),j,(P,O,ht)=>(ys(ht,P.from,P.to,P.w),P.c))),i.scene.add(c);let J=a.loops.map((P,O)=>({text:`${$t(P.name,20)} (${P.edited})`,at:S(y(O),13.5,9),dy:-14,run:()=>E(P.cluster),title:`Only ${P.name}`}));for(let P of a.fuel.slice(0,3))J.push({text:$t(h(P.id),22),at:[P.at[0],P.h,P.at[1]],dy:-14,run:()=>n(P.id),title:`Open ${h(P.id)}`});a.control[0]&&J.push({text:$t(h(a.control[0].id),22),at:[a.control[0].at[0],hi+Ss+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(J),t.stat(f());let X=d==null?null:a.loops.find(P=>P.cluster===d);t.chip(X?`Only ${X.name}`:null,()=>E(null))}function E(p){d=p===d?null:p,_(),o()}let w=[];return w.push({text:`${St(a.edited,"note")} edited in the last ${xr} days, and ${a.wentStale?`${St(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&w.push({text:`${St(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${St(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&w.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>E(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${xr} days, taller and brighter the livelier it is; the ${Ap} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Rp} most linked are drawn. Each coolant loop is one of the ${Cp} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:Fe(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:Ep,text:"hot leg"},{color:tu,text:"cold leg, back to the vessel"}],insights:w}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),_(),{targets:()=>[...a.fuel.map(p=>({at:[p.at[0],p.h*.6,p.at[1]],r:.7,key:{kind:"note",id:p.id,tip:`${h(p.id)} \xB7 edited ${St(l.get(p.id).age||0,"day")} ago`}})),...a.control.map(p=>({at:[p.at[0],hi-Ss*p.depth+Ss+1.4,p.at[1]],r:.6,key:{kind:"note",id:p.id,tip:`${h(p.id)} \xB7 stale \xB7 ${St(p.links,"note")} link to it`}})),...a.loops.map((p,b)=>({at:S(y(b),13.5,4),r:2.4,key:{kind:"loop",id:p.cluster,tip:`${p.name} \xB7 ${St(p.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(p){p.kind==="note"?n(p.id):p.kind==="loop"&&E(p.id)},update(){},stat:f,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${St(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:E,only:()=>d},tick(p){for(let b of[m,g,u,M])b&&b.tick(p)},dispose(){c&&Ui(i.scene,c)}}}};var lc={low:0,medium:1,high:2},BM=i=>20*(i+1)**2;async function Pp({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in lc))throw new Error(`bench: detail is one of ${Object.keys(lc).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=To(),o=Yl(i,Bo(),{fog:!1});try{o.scene.add(Uh(r,new Ei(1,lc[t]),e?new Ne({roughness:.6}):new us).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(y=>requestAnimationFrame(y)),d=performance.now(),m=d,g=d,u=0,M=0,x=0;for(;m-d<n+s;)m=await c(),o.orbit(m/2e3,.3,42),o.render(),m-d>=n&&(x?(u++,M=Math.max(M,m-g)):x=m),g=m;let f=m-x;return{atoms:r.n,detail:t,triangles:r.n*BM(lc[t]),light:e?"pbr":"basic",fps:f>0?Math.round(u*1e3/f*10)/10:0,worstMs:Math.round(M*10)/10,frames:u,gpu:h}}finally{o.dispose()}}var eu={cas9:xf,genome:bf,cones:If,loadpaths:Gf,modes:Wf,slime:qf,clock:op,foodweb:dp,subway:mp,city:ep,atom:_p,station:bp,reactor:Ip},OM=Object.values(eu).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),Up={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function VM(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=Up[t];h&&(t=h.view,n={...h.inputs,...n});let c=eu[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(eu).join(", ")})`);let d=hc(e);if(d.length||d.push(...uc(t,e,n)),d.length)throw new Error("vault-graph-views: "+d.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return ff(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:Bo(a)})}return Bp(zM);})();
