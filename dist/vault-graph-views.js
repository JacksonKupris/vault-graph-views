var VaultGraphViews=(()=>{var tc=Object.defineProperty;var Pp=Object.getOwnPropertyDescriptor;var Up=Object.getOwnPropertyNames;var Np=Object.prototype.hasOwnProperty;var Fp=(i,t)=>{for(var e in t)tc(i,e,{get:t[e],enumerable:!0})},Dp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Up(t))!Np.call(i,s)&&s!==e&&tc(i,s,{get:()=>t[s],enumerable:!(n=Pp(t,s))||n.enumerable});return i};var Lp=i=>Dp(tc({},"__esModule",{value:!0}),i);var OM={};Fp(OM,{RETIRED:()=>Tp,VIEWS:()=>kM,bench:()=>Ep,check:()=>ec,checkInputs:()=>nc,mountViews:()=>BM});var dr={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},kp={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Bp={guide:"string",where:"string",notes:"array"},Op={ids:"array",level:"array",edges:"array",stats:"object"},Vp={lines:"array",stations:"array"};var Ge=i=>Array.isArray(i)?"array":i===null?"null":typeof i,oi=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))Ge(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${Ge(e[s])}`)};function ec(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(oi(t,"data",i,dr.top),t.length)return t;i.nodes[0]&&oi(t,"nodes[0]",i.nodes[0],dr.node),i.links[0]&&oi(t,"links[0]",i.links[0],dr.link),i.clusters[0]&&oi(t,"clusters[0]",i.clusters[0],dr.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var Kh=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function nc(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(Ge(r)!=="object")return[`data.strand should be object, is ${Ge(r)}`];if(oi(n,"data.strand",r,dr.strand),Ge(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${Ge(s.fold)}`);if(oi(n,"inputs.fold",s.fold,kp),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(Ge(s.web)!=="object")return n.concat(`inputs.web should be object, is ${Ge(s.web)}`);if(oi(n,"inputs.web",s.web,Op),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),Kh(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${Ge(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(Ge(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${Ge(s.subway)}`);if(oi(n,"inputs.subway",s.subway,Vp),Ge(s.subway.lines)!=="array"||Ge(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),Kh(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(Ge(s.scan)!=="object")return[`inputs.scan should be object, is ${Ge(s.scan)}`];oi(n,"inputs.scan",s.scan,Bp),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${Ge(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${Ge(s.night)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${Ge(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${Ge(s.selected)}`),n}var zp=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"];function Co(i){return Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:zp},i||{})}var Nu=0,Bc=1,Fu=2;var Xr=1,Va=2,Zs=3,Vi=0,Fe=1,Se=2,Mi=0,Ys=1,Gn=2,Oc=3,Vc=4,Du=5;var os=100,Lu=101,ku=102,Bu=103,Ou=104,Vu=200,zu=201,Gu=202,Hu=203,zc=204,Gc=205,Wu=206,Zu=207,Yu=208,Xu=209,Ju=210,ju=211,qu=212,Qu=213,Ku=214,ia=0,sa=1,ra=2,Ns=3,oa=4,aa=5,la=6,ca=7,Jr=0,$u=1,td=2,Qn=0,jr=1,qr=2,Qr=3,Kr=4,as=5,$r=6,to=7;var Hc=300,ls=301,Xs=302,za=303,Ga=304,Fs=1e3,Jn=1001,ha=1002,Ve=1003,ed=1004;var eo=1005;var gn=1006,Ha=1007;var vi=1008;var vn=1009,Wc=1010,Zc=1011,Js=1012,Wa=1013,Hn=1014,Ln=1015,Ze=1016,Za=1017,Ya=1018,cs=1020,Yc=35902,Xc=35899,Jc=1021,jc=1022,Wn=1023,fi=1026,Si=1027,Xa=1028,Ja=1029,zi=1030,ja=1031;var qa=1033,no=33776,io=33777,so=33778,ro=33779,Qa=35840,Ka=35841,$a=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,oo=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,yl=37819,_l=37820,Ml=37821,vl=36492,Sl=36494,bl=36495,wl=36283,El=36284,ao=36285,Tl=36286;var br=2300,ua=2301,ea=2302,Cc=2303,Ic=2400,Pc=2401,Uc=2402;var nd=3200;var js=0,id=1,bi="",qe="srgb",wr="srgb-linear",Er="linear",Me="srgb";var na=7680;var sd=519,rd=512,od=513,ad=514,qc=515,ld=516,cd=517,Qc=518,Kc=519,hd=35044;var $c="300 es",Un=2e3,Ds=2001;function Gp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Tr("canvas");return i.style.display="block",i}var $h={},Ls=null;function th(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function dd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=dd(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=dd(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mr(...i){let t=i.join(" ");t in $h||($h[t]=!0,te(...i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pd={[ia]:ia,[ra]:la,[oa]:oa,[Ns]:aa,[sa]:sa,[la]:ra,[ca]:ca,[aa]:Ns},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,da=180/Math.PI;function lo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Wp(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(i,t){if(t.constructor===Float32Array)return i;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yp(i,t){if(t.constructor===Float32Array)return i;let e=eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],p=r[o+0],m=r[o+1],d=r[o+2],M=r[o+3];if(u!==M||l!==p||h!==m||c!==d){let x=l*p+h*m+c*d+u*M;x<0&&(p=-p,m=-m,d=-d,M=-M,x=-x);let f=1-a;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);f=Math.sin(f*y)/S,a=Math.sin(a*y)/S,l=l*f+p*a,h=h*f+m*a,c=c*f+d*a,u=u*f+M*a}else{l=l*f+p*a,h=h*f+m*a,c=c*f+d*a,u=u*f+M*a;let y=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=y,h*=y,c*=y,u*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],p=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+c*u+l*m-h*p,t[e+1]=l*d+c*p+h*u-a*m,t[e+2]=h*d+c*m+a*p-l*u,t[e+3]=c*d-a*u-l*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),p=l(n/2),m=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*c*u+h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u-p*m*d;break;case"YXZ":this._x=p*c*u+h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u+p*m*d;break;case"ZXY":this._x=p*c*u-h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u-p*m*d;break;case"ZYX":this._x=p*c*u-h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u+p*m*d;break;case"YZX":this._x=p*c*u+h*m*d,this._y=h*m*u+p*c*d,this._z=h*c*d-p*m*u,this._w=h*c*u-p*m*d;break;case"XZY":this._x=p*c*u-h*m*d,this._y=h*m*u-p*c*d,this._z=h*c*d+p*m*u,this._w=h*c*u+p*m*d;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(c-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new H,tu=new ze,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],p=n[2],m=n[5],d=n[8],M=s[0],x=s[3],f=s[6],y=s[1],S=s[4],_=s[7],w=s[2],b=s[5],g=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*x+a*S+l*b,r[6]=o*f+a*_+l*g,r[1]=h*M+c*y+u*w,r[4]=h*x+c*S+u*b,r[7]=h*f+c*_+u*g,r[2]=p*M+m*y+d*w,r[5]=p*x+m*S+d*b,r[8]=p*f+m*_+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,p=a*l-c*r,m=h*r-o*l,d=e*u+n*p+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=u*M,t[1]=(s*h-c*n)*M,t[2]=(a*n-s*o)*M,t[3]=p*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=m*M,t[7]=(n*l-h*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new re,eu=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var de=Xp();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Tr("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jp=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ac(s[o].image)):r.push(ac(s[o]))}else r=ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var jp=0,lc=new H,xn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=gn,o=vi,a=Wn,l=vn,h=i.DEFAULT_ANISOTROPY,c=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=lo(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Hc;xn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],p=l[1],m=l[5],d=l[9],M=l[2],x=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(u-M)<.01&&Math.abs(d-x)<.01){if(Math.abs(c+p)<.1&&Math.abs(u+M)<.1&&Math.abs(d+x)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,_=(m+1)/2,w=(f+1)/2,b=(c+p)/4,g=(u+M)/4,E=(d+x)/4;return S>_&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=g/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-d)*(x-d)+(u-M)*(u-M)+(p-c)*(p-c));return Math.abs(y)<.001&&(y=1),this.x=(x-d)/y,this.y=(u-M)/y,this.z=(p-c)/y,this.w=Math.acos((h+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,u,p,m,d,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,p,m,d,M,x)}set(t,e,n,s,r,o,a,l,h,c,u,p,m,d,M,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=p,f[3]=m,f[7]=d,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*c,m=o*u,d=a*c,M=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=m+d*h,e[5]=p-M*h,e[9]=-a*l,e[2]=M-p*h,e[6]=d+m*h,e[10]=o*l}else if(t.order==="YXZ"){let p=l*c,m=l*u,d=h*c,M=h*u;e[0]=p+M*a,e[4]=d*a-m,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=m*a-d,e[6]=M+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*c,m=l*u,d=h*c,M=h*u;e[0]=p-M*a,e[4]=-o*u,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*c,e[9]=M-p*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*c,m=o*u,d=a*c,M=a*u;e[0]=l*c,e[4]=d*h-m,e[8]=p*h+M,e[1]=l*u,e[5]=M*h+p,e[9]=m*h-d,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*h,d=a*l,M=a*h;e[0]=l*c,e[4]=M-p*u,e[8]=d*u+m,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=m*u+d,e[10]=p-M*u}else if(t.order==="XZY"){let p=o*l,m=o*h,d=a*l,M=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=p*u+M,e[5]=o*c,e[9]=m*u-d,e[2]=d*u-m,e[6]=a*c,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Qp)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(n,Sn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(n,Sn)),Ri.normalize(),Io.crossVectors(Sn,Ri),s[0]=Ri.x,s[4]=Io.x,s[8]=Sn.x,s[1]=Ri.y,s[5]=Io.y,s[9]=Sn.y,s[2]=Ri.z,s[6]=Io.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],p=n[9],m=n[13],d=n[2],M=n[6],x=n[10],f=n[14],y=n[3],S=n[7],_=n[11],w=n[15],b=s[0],g=s[4],E=s[8],R=s[12],A=s[1],L=s[5],D=s[9],B=s[13],T=s[2],O=s[6],G=s[10],j=s[14],V=s[3],Q=s[7],et=s[11],rt=s[15];return r[0]=o*b+a*A+l*T+h*V,r[4]=o*g+a*L+l*O+h*Q,r[8]=o*E+a*D+l*G+h*et,r[12]=o*R+a*B+l*j+h*rt,r[1]=c*b+u*A+p*T+m*V,r[5]=c*g+u*L+p*O+m*Q,r[9]=c*E+u*D+p*G+m*et,r[13]=c*R+u*B+p*j+m*rt,r[2]=d*b+M*A+x*T+f*V,r[6]=d*g+M*L+x*O+f*Q,r[10]=d*E+M*D+x*G+f*et,r[14]=d*R+M*B+x*j+f*rt,r[3]=y*b+S*A+_*T+w*V,r[7]=y*g+S*L+_*O+w*Q,r[11]=y*E+S*D+_*G+w*et,r[15]=y*R+S*B+_*j+w*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],p=t[10],m=t[14],d=t[3],M=t[7],x=t[11],f=t[15],y=l*m-h*p,S=a*m-h*u,_=a*p-l*u,w=o*m-h*c,b=o*p-l*c,g=o*u-a*c;return e*(M*y-x*S+f*_)-n*(d*y-x*w+f*b)+s*(d*S-M*w+f*g)-r*(d*_-M*b+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],p=t[10],m=t[11],d=t[12],M=t[13],x=t[14],f=t[15],y=e*a-n*o,S=e*l-s*o,_=e*h-r*o,w=n*l-s*a,b=n*h-r*a,g=s*h-r*l,E=c*M-u*d,R=c*x-p*d,A=c*f-m*d,L=u*x-p*M,D=u*f-m*M,B=p*f-m*x,T=y*B-S*D+_*L+w*A-b*R+g*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/T;return t[0]=(a*B-l*D+h*L)*O,t[1]=(s*D-n*B-r*L)*O,t[2]=(M*g-x*b+f*w)*O,t[3]=(p*b-u*g-m*w)*O,t[4]=(l*A-o*B-h*R)*O,t[5]=(e*B-s*A+r*R)*O,t[6]=(x*_-d*g-f*S)*O,t[7]=(c*g-p*_+m*S)*O,t[8]=(o*D-a*A+h*E)*O,t[9]=(n*A-e*D-r*E)*O,t[10]=(d*b-M*_+f*y)*O,t[11]=(u*_-c*b-m*y)*O,t[12]=(a*R-o*L-l*E)*O,t[13]=(e*L-n*R+s*E)*O,t[14]=(M*S-d*w-x*y)*O,t[15]=(c*w-u*S+p*y)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,p=r*h,m=r*c,d=r*u,M=o*c,x=o*u,f=a*u,y=l*h,S=l*c,_=l*u,w=n.x,b=n.y,g=n.z;return s[0]=(1-(M+f))*w,s[1]=(m+_)*w,s[2]=(d-S)*w,s[3]=0,s[4]=(m-_)*b,s[5]=(1-(p+f))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(d+S)*g,s[9]=(x-y)*g,s[10]=(1-(p+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Bn.copy(this);let h=1/o,c=1/a,u=1/l;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Un,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),d,M;if(l)d=r/(o-r),M=o*r/(o-r);else if(a===Un)d=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Ds)d=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),d,M;if(l)d=1/(o-r),M=o/(o-r);else if(a===Un)d=-2/(o-r),M=-(o+r)/(o-r);else if(a===Ds)d=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new H,Bn=new $t,qp=new H(0,0,0),Qp=new H(1,1,1),Ri=new H,Io=new H,Sn=new H,iu=new $t,su=new ze,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,ru=new H,Ms=new ze,ai=new $t,Po=new H,fr=new H,$p=new H,tm=new ze,ou=new H(1,0,0),au=new H(0,1,0),lu=new H(0,0,1),cu={type:"added"},em={type:"removed"},vs={type:"childadded",child:null},cc={type:"childremoved",child:null},en=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new yn,n=new ze,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new re}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(fr,Po,this.up):ai.lookAt(Po,fr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(ai),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),vs.child=t,this.dispatchEvent(vs),vs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),p=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new H(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),f=this._getHandJoint(h,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],p=c.position.distanceTo(u.position),m=.02,d=.005;h.inputState.pinching&&p>m+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Wp(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hc(o,r,t+1/3),this.g=hc(o,r,t),this.b=hc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return de.workingToColorSpace(cn.copy(this),t),Math.round(pe(cn.r*255,0,255))*65536+Math.round(pe(cn.g*255,0,255))*256+Math.round(pe(cn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=qe){de.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Uo);let n=sc(Ci.h,Uo.h,e),s=sc(Ci.s,Uo.s,e),r=sc(Ci.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Ct;Ct.NAMES=gd;var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new H,li=new H,uc=new H,ci=new H,Ss=new H,bs=new H,hu=new H,dc=new H,fc=new H,pc=new H,mc=new Pe,gc=new Pe,xc=new Pe,Ni=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),li.subVectors(n,e),uc.subVectors(t,e);let o=On.dot(On),a=On.dot(li),l=On.dot(uc),h=li.dot(li),c=li.dot(uc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(h*l-a*c)*p,d=(o*c-a*l)*p;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(xc,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),bs.subVectors(r,n),dc.subVectors(t,n);let l=Ss.dot(dc),h=bs.dot(dc);if(l<=0&&h<=0)return e.copy(n);fc.subVectors(t,s);let c=Ss.dot(fc),u=bs.dot(fc);if(c>=0&&u<=c)return e.copy(s);let p=l*u-c*h;if(p<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Ss,o);pc.subVectors(t,r);let m=Ss.dot(pc),d=bs.dot(pc);if(d>=0&&m<=d)return e.copy(r);let M=m*h-l*d;if(M<=0&&h>=0&&d<=0)return a=h/(h-d),e.copy(n).addScaledVector(bs,a);let x=c*d-m*u;if(x<=0&&u-c>=0&&m-d>=0)return hu.subVectors(r,s),a=(u-c)/(u-c+(m-d)),e.copy(s).addScaledVector(hu,a);let f=1/(x+M+p);return o=M*f,a=p*f,e.copy(n).addScaledVector(Ss,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),Fo.subVectors(this.max,pr),ws.subVectors(t.a,pr),Es.subVectors(t.b,pr),Ts.subVectors(t.c,pr),Ii.subVectors(Es,ws),Pi.subVectors(Ts,Es),Qi.subVectors(ws,Ts);let e=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return!yc(e,ws,Es,Ts,Fo)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,ws,Es,Ts,Fo))?!1:(Do.crossVectors(Ii,Pi),e=[Do.x,Do.y,Do.z],yc(e,ws,Es,Ts,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,No=new Nn,ws=new H,Es=new H,Ts=new H,Ii=new H,Pi=new H,Qi=new H,pr=new H,Fo=new H,Do=new H,Ki=new H;function yc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),h=e.dot(Ki),c=n.dot(Ki);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Oe=new H,Lo=new Ot,im=0,wn=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yp(t,this.array)}};var Ir=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=new Nn,mr=new H,_c=new H,qn=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(_c)),this.expandByPoint(mr.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rm=0,Pn=new $t,Mc=new en,As=new H,bn=new Nn,gr=new Nn,je=new H,ce=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gp(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(bn.min,gr.min),bn.expandByPoint(je),je.addVectors(bn.max,gr.max),bn.expandByPoint(je)):(bn.expandByPoint(gr.min),bn.expandByPoint(gr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)je.fromBufferAttribute(a,h),l&&(As.fromBufferAttribute(t,h),je.add(As)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new H,l[R]=new H;let c=new H,u=new H,p=new H,m=new Ot,d=new Ot,M=new Ot,x=new H,f=new H;function y(R,A,L){h[R]=h[A]=h[L]=1,c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),p.fromBufferAttribute(n,L),m.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),M.fromBufferAttribute(r,L),u.sub(c),p.sub(c),d.sub(m),M.sub(m);let D=1/(d.x*M.y-M.x*d.y);isFinite(D)&&(x.copy(u).multiplyScalar(M.y).addScaledVector(p,-d.y).multiplyScalar(D),f.copy(p).multiplyScalar(d.x).addScaledVector(u,-M.x).multiplyScalar(D),a[R].add(x),a[A].add(x),a[L].add(x),l[R].add(f),l[A].add(f),l[L].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,A=S.length;R<A;++R){let L=S[R],D=L.start,B=L.count;for(let T=D,O=D+B;T<O;T+=3)y(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let _=new H,w=new H,b=new H,g=new H;function E(R){b.fromBufferAttribute(s,R),g.copy(b);let A=a[R];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),w.crossVectors(g,A);let D=w.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,A=n.count;R<A;++R)h[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,h=new H,c=new H,u=new H;if(t)for(let p=0,m=t.count;p<m;p+=3){let d=t.getX(p+0),M=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),a.add(c),l.add(c),h.add(c),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,p=new h.constructor(l.length*c),m=0,d=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*c;for(let f=0;f<c;f++)p[d++]=h[m++]}return new wn(p,c,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let p=h[c],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,p=h.length;u<p;u++){let m=h[u];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let p=0,m=u.length;p<m;p++)c.push(u[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new H,om=new H,am=new re,zn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||am.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lm=0,Fn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=Ys,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Gc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new H,Sc=new H,ko=new H,Bo=new H,Os=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Bo.dot(this.direction),l=-Bo.dot(ko),h=Bo.lengthSq(),c=Math.abs(1-o*o),u,p,m,d;if(c>0)if(u=o*l-a,p=o*a-l,d=r*c,u>=0)if(p>=-d)if(p<=d){let M=1/c;u*=M,p*=M,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+h}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+h);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sc).addScaledVector(ko,p),m}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),c>=0?(r=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(r=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,p=t.y-o.y,m=t.z-o.z,d=e.x-o.x,M=e.y-o.y,x=e.z-o.z,f=n.x-o.x,y=n.y-o.y,S=n.z-o.z,_=Math.abs(l),w=Math.abs(h),b=Math.abs(c),g,E,R,A,L,D,B,T,O,G,j,V;if(_>=w&&_>=b?(R=l,D=u,O=d,V=f,l>=0?(g=h,E=c,A=p,L=m,B=M,T=x,G=y,j=S):(g=c,E=h,A=m,L=p,B=x,T=M,G=S,j=y)):w>=b?(R=h,D=p,O=M,V=y,h>=0?(g=c,E=l,A=m,L=u,B=x,T=d,G=S,j=f):(g=l,E=c,A=u,L=m,B=d,T=x,G=f,j=S)):(R=c,D=m,O=x,V=S,c>=0?(g=l,E=h,A=u,L=p,B=d,T=M,G=f,j=y):(g=h,E=l,A=p,L=u,B=M,T=d,G=y,j=f)),R===0)return null;let Q=g/R,et=E/R,rt=1/R,q=A-Q*D,J=L-et*D,X=B-Q*O,U=T-et*O,z=G-Q*V,gt=j-et*V,pt=z*U-gt*X,Mt=q*gt-J*z,vt=X*J-U*q;if(s){if(pt<0||Mt<0||vt<0)return null}else if((pt<0||Mt<0||vt<0)&&(pt>0||Mt>0||vt>0))return null;let Tt=pt+Mt+vt;if(Tt===0)return null;let Pt=rt*(pt*D+Mt*O+vt*V);return(Tt>0?Pt<0:Pt>0)?null:this.at(Pt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends Fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Jr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uu=new $t,$i=new Os,Oo=new qn,du=new H,Vo=new H,zo=new H,Go=new H,bc=new H,Ho=new H,fu=new H,Wo=new H,ne=class extends en{constructor(t=new ce,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(bc.fromBufferAttribute(u,t),o?Ho.addScaledVector(bc,c):Ho.addScaledVector(bc.sub(e),c))}e.add(Ho)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Oo.containsPoint($i.origin)===!1&&($i.intersectSphere(Oo,du)===null||$i.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(uu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(uu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,M=p.length;d<M;d++){let x=p[d],f=o[x.materialIndex],y=Math.max(x.start,m.start),S=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let _=y,w=S;_<w;_+=3){let b=a.getX(_),g=a.getX(_+1),E=a.getX(_+2);s=Zo(this,f,t,n,h,c,u,b,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let x=d,f=M;x<f;x+=3){let y=a.getX(x),S=a.getX(x+1),_=a.getX(x+2);s=Zo(this,o,t,n,h,c,u,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,M=p.length;d<M;d++){let x=p[d],f=o[x.materialIndex],y=Math.max(x.start,m.start),S=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let _=y,w=S;_<w;_+=3){let b=_,g=_+1,E=_+2;s=Zo(this,f,t,n,h,c,u,b,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=d,f=M;x<f;x+=3){let y=x,S=x+1,_=x+2;s=Zo(this,o,t,n,h,c,u,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function cm(i,t,e,n,s,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Wo);return h<e.near||h>e.far?null:{distance:h,point:Wo.clone(),object:i}}function Zo(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Vo),i.getVertexPosition(l,zo),i.getVertexPosition(h,Go);let c=cm(i,t,e,n,Vo,zo,Go,fu);if(c){let u=new H;Ni.getBarycoord(fu,Vo,zo,Go,u),s&&(c.uv=Ni.getInterpolatedAttribute(s,a,l,h,u,new Ot)),r&&(c.uv1=Ni.getInterpolatedAttribute(r,a,l,h,u,new Ot)),o&&(c.normal=Ni.getInterpolatedAttribute(o,a,l,h,u,new H),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new H,materialIndex:0};Ni.getNormal(Vo,zo,Go,p.normal),c.face=p,c.barycoord=u}return c}var Ur=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Ve,c=Ve,u,p){super(null,o,a,l,h,c,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new $t,pu=new $t,Yo=[],mu=new Nn,hm=new $t,xr=new ne,yr=new qn,ue=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),mu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),yr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),pu.multiplyMatrices(n,Rs),xr.matrixWorld=pu,xr.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Xa,Ln));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new qn,um=new Ot(.5,.5),Xo=new H,Fi=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],p=r[6],m=r[7],d=r[8],M=r[9],x=r[10],f=r[11],y=r[12],S=r[13],_=r[14],w=r[15];if(s[0].setComponents(h-o,m-c,f-d,w-y).normalize(),s[1].setComponents(h+o,m+c,f+d,w+y).normalize(),s[2].setComponents(h+a,m+u,f+M,w+S).normalize(),s[3].setComponents(h-a,m-u,f-M,w-S).normalize(),n)s[4].setComponents(l,p,x,_).normalize(),s[5].setComponents(h-l,m-p,f-x,w-_).normalize();else if(s[4].setComponents(h-l,m-p,f-x,w-_).normalize(),e===Un)s[5].setComponents(h+l,m+p,f+x,w+_).normalize();else if(e===Ds)s[5].setComponents(l,p,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=um.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new $t,ga=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var We=class extends Fn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xa=new H,ya=new H,xu=new $t,_r=new Os,Jo=new qn,wc=new H,yu=new H,Fr=class extends en{constructor(t=new ce,e=new We){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xa.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xa.distanceTo(ya);t.setAttribute("lineDistance",new Yt(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;xu.copy(s).invert(),_r.copy(t.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let M=m,x=d-1;M<x;M+=h){let f=c.getX(M),y=c.getX(M+1),S=jo(this,t,_r,l,f,y,M);S&&e.push(S)}if(this.isLineLoop){let M=c.getX(d-1),x=c.getX(m),f=jo(this,t,_r,l,M,x,d-1);f&&e.push(f)}}else{let m=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let M=m,x=d-1;M<x;M+=h){let f=jo(this,t,_r,l,M,M+1,M);f&&e.push(f)}if(this.isLineLoop){let M=jo(this,t,_r,l,d-1,m,d-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),ya.fromBufferAttribute(a,r),e.distanceSqToSegment(xa,ya,wc,yu)>n)return;wc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(wc);if(!(h<t.near||h>t.far))return{distance:h,point:yu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _u=new H,Mu=new H,nn=class extends Fr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_u.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_u.distanceTo(Mu);t.setAttribute("lineDistance",new Yt(n,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Dr=class extends Fr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Di=class extends Fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new $t,Nc=new Os,qo=new qn,Qo=new H,ns=class extends en{constructor(t=new ce,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;vu.copy(s).invert(),Nc.copy(t.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let d=p,M=m;d<M;d++){let x=h.getX(d);Qo.fromBufferAttribute(u,x),Su(Qo,x,l,s,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let d=p,M=m;d<M;d++)Qo.fromBufferAttribute(u,d),Su(Qo,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Su(i,t,e,n,s,r,o){let a=Nc.distanceSqToPoint(i);if(a<e){let l=new H;Nc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Lr=class extends xn{constructor(t=[],e=ls,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends xn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends xn{constructor(t,e,n=Hn,s,r,o,a=Ve,l=Ve,h,c=fi,u=1){if(c!==fi&&c!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends mi{constructor(t,e=Hn,n=ls,s,r,o=Ve,a=Ve,l,h=fi){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Br=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],p=0,m=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2));function d(M,x,f,y,S,_,w,b,g,E,R){let A=_/g,L=w/E,D=_/2,B=w/2,T=b/2,O=g+1,G=E+1,j=0,V=0,Q=new H;for(let et=0;et<G;et++){let rt=et*L-B;for(let q=0;q<O;q++){let J=q*A-D;Q[M]=J*y,Q[x]=rt*S,Q[f]=T,h.push(Q.x,Q.y,Q.z),Q[M]=0,Q[x]=0,Q[f]=b>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(q/g),u.push(1-et/E),j+=1}}for(let et=0;et<E;et++)for(let rt=0;rt<g;rt++){let q=p+rt+O*et,J=p+rt+O*(et+1),X=p+(rt+1)+O*(et+1),U=p+(rt+1)+O*et;l.push(q,J,U),l.push(J,X,U),V+=6}a.addGroup(m,V,R),m+=V,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new H,c=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let m=n+u/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[p]/t+1)/2,c.y=(o[p+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],p=[],m=[],d=0,M=[],x=n/2,f=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(m,2));function y(){let _=new H,w=new H,b=0,g=(e-t)/n;for(let E=0;E<=r;E++){let R=[],A=E/r,L=A*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,T=B*l+a,O=Math.sin(T),G=Math.cos(T);w.x=L*O,w.y=-A*n+x,w.z=L*G,u.push(w.x,w.y,w.z),_.set(O,g,G).normalize(),p.push(_.x,_.y,_.z),m.push(B,1-A),R.push(d++)}M.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let A=M[R][E],L=M[R+1][E],D=M[R+1][E+1],B=M[R][E+1];(t>0||R!==0)&&(c.push(A,L,B),b+=3),(e>0||R!==r-1)&&(c.push(L,D,B),b+=3)}h.addGroup(f,b,0),f+=b}function S(_){let w=d,b=new Ot,g=new H,E=0,R=_===!0?t:e,A=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,x*A,0),p.push(0,A,0),m.push(.5,.5),d++;let L=d;for(let D=0;D<=s;D++){let T=D/s*l+a,O=Math.cos(T),G=Math.sin(T);g.x=R*G,g.y=x*A,g.z=R*O,u.push(g.x,g.y,g.z),p.push(0,A,0),b.x=O*.5+.5,b.y=G*.5*A+.5,m.push(b.x,b.y),d++}for(let D=0;D<s;D++){let B=w+D,T=L+D;_===!0?c.push(T,T+1,B):c.push(T+1,T,B),E+=3}h.addGroup(f,E,_===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new H,_=new H,w=new H;for(let b=0;b<e.length;b+=3)m(e[b+0],S),m(e[b+1],_),m(e[b+2],w),l(S,_,w,y)}function l(y,S,_,w){let b=w+1,g=[];for(let E=0;E<=b;E++){g[E]=[];let R=y.clone().lerp(_,E/b),A=S.clone().lerp(_,E/b),L=b-E;for(let D=0;D<=L;D++)D===0&&E===b?g[E][D]=R:g[E][D]=R.clone().lerp(A,D/L)}for(let E=0;E<b;E++)for(let R=0;R<2*(b-E)-1;R++){let A=Math.floor(R/2);R%2===0?(p(g[E][A+1]),p(g[E+1][A]),p(g[E][A])):(p(g[E][A+1]),p(g[E+1][A+1]),p(g[E+1][A]))}}function h(y){let S=new H;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function c(){let y=new H;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let _=x(y)/2/Math.PI+.5,w=f(y)/Math.PI+.5;o.push(_,1-w)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],w=o[y+4],b=Math.max(S,_,w),g=Math.min(S,_,w);b>.9&&g<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,S){let _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function d(){let y=new H,S=new H,_=new H,w=new H,b=new Ot,g=new Ot,E=new Ot;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),b.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),E.set(o[A+4],o[A+5]),w.copy(y).add(S).add(_).divideScalar(3);let L=x(w);M(b,A+0,y,L),M(g,A+2,S,L),M(E,A+4,_,L)}}function M(y,S,_,w){w<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],p=n[s+1]-c,m=(o-c)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new $t;for(let m=0;m<=t;m++){let d=m/t;s[m]=this.getTangentAt(d,new H)}r[0]=new H,o[0]=new H;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(pe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,d))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(pe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],m*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*c-m*u+this.aX,h=p*u+m*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ma=class extends Or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let p=(o-r)/h-(a-r)/(h+c)+(a-o)/c,m=(a-o)/c-(l-o)/(c+u)+(l-a)/u;p*=c,m*=c,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var bu=new H,wu=new H,Ec=new nh,Tc=new nh,Ac=new nh,zs=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),h=wu);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(h.distanceToSquared(u),m),M=Math.pow(u.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(c),m);M<1e-4&&(M=1),d<1e-4&&(d=M),x<1e-4&&(x=M),Ec.initNonuniformCatmullRom(h.x,u.x,p.x,c.x,d,M,x),Tc.initNonuniformCatmullRom(h.y,u.y,p.y,c.y,d,M,x),Ac.initNonuniformCatmullRom(h.z,u.z,p.z,c.z,d,M,x)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(h.x,u.x,p.x,c.x,this.tension),Tc.initCatmullRom(h.y,u.y,p.y,c.y,this.tension),Ac.initCatmullRom(h.z,u.z,p.z,c.z,this.tension));return n.set(Ec.calc(l),Tc.calc(l),Ac.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dm(i,t){let e=1-i;return e*e*t}function fm(i,t){return 2*(1-i)*i*t}function pm(i,t){return i*i*t}function vr(i,t,e,n){return dm(i,t)+fm(i,e)+pm(i,n)}function mm(i,t){let e=1-i;return e*e*e*t}function gm(i,t){let e=1-i;return 3*e*e*i*t}function xm(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return mm(i,t)+gm(i,e)+xm(i,n)+ym(i,s)}var va=class extends Dn{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends Dn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends Dn{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Dn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Dn{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xi=class extends Dn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y),vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eu(a,l.x,h.x,c.x,u.x),Eu(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},_m=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:zs,CubicBezierCurve:va,CubicBezierCurve3:Sa,EllipseCurve:Or,LineCurve:ba,LineCurve3:wa,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:xi,SplineCurve:Ta});var yi=class i extends _a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,p=e/l,m=[],d=[],M=[],x=[];for(let f=0;f<c;f++){let y=f*p-o;for(let S=0;S<h;S++){let _=S*u-r;d.push(_,-y,0),M.push(0,0,1),x.push(S/a),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let S=y+h*f,_=y+h*(f+1),w=y+1+h*(f+1),b=y+1+h*f;m.push(S,_,b),m.push(_,w,b)}this.setIndex(m),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},is=class i extends ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,p=(e-t)/s,m=new H,d=new Ot;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let f=r+x/n*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),h.push(0,0,1),d.x=(m.x/e+1)/2,d.y=(m.y/e+1)/2,c.push(d.x,d.y)}u+=p}for(let M=0;M<s;M++){let x=M*(n+1);for(let f=0;f<n;f++){let y=f+x,S=y,_=y+n+1,w=y+n+2,b=y+1;a.push(S,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fe=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new H,p=new H,m=[],d=[],M=[],x=[];for(let f=0;f<=n;f++){let y=[],S=f/n,_=o+S*a,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),g=0;f===0&&o===0?g=.5/e:f===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){let R=E/e,A=s+R*r;u.x=-b*Math.cos(A),u.y=w,u.z=b*Math.sin(A),d.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),x.push(R+g,1-S),y.push(h++)}c.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let S=c[f][y+1],_=c[f][y],w=c[f+1][y],b=c[f+1][y+1];(f!==0||o>0)&&m.push(S,_,b),(f!==n-1||l<Math.PI)&&m.push(_,w,b)}this.setIndex(m),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(M,3)),this.setAttribute("uv",new Yt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],p=new H,m=new H,d=new H;for(let M=0;M<=n;M++){let x=o+M/n*a;for(let f=0;f<=s;f++){let y=f/s*r;m.x=(t+e*Math.cos(x))*Math.cos(y),m.y=(t+e*Math.cos(x))*Math.sin(y),m.z=e*Math.sin(x),h.push(m.x,m.y,m.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),d.subVectors(m,p).normalize(),c.push(d.x,d.y,d.z),u.push(f/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){let f=(s+1)*M+x-1,y=(s+1)*(M-1)+x-1,S=(s+1)*(M-1)+x,_=(s+1)*M+x;l.push(f,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Li=class i extends ce{constructor(t=new xi(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,h=new Ot,c=new H,u=[],p=[],m=[],d=[];M(),this.setIndex(d),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(p,3)),this.setAttribute("uv",new Yt(m,2));function M(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),y(),f()}function x(S){c=t.getPointAt(S/e,c);let _=o.normals[S],w=o.binormals[S];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,E=Math.sin(g),R=-Math.cos(g);l.x=R*_.x+E*w.x,l.y=R*_.y+E*w.y,l.z=R*_.z+E*w.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let w=(s+1)*(S-1)+(_-1),b=(s+1)*S+(_-1),g=(s+1)*S+_,E=(s+1)*(S-1)+_;d.push(w,b,E),d.push(b,g,E)}}function y(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)h.x=S/e,h.y=_/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new _m[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var wi={clone:hs,merge:un},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gs=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ae=class extends Fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends Fn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ct(16777215),this.specular=new Ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ss=class extends Fn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Jr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends Fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,a=2*e-n;break;case Uc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=t,l=2*n-e;break;case Uc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),M=d*d,x=M*d,f=-p*x+2*p*M-p*d,y=(1+p)*x+(-1.5-2*p)*M+(-.5+p)*d+1,S=(-1-m)*x+(1.5+m)*M+.5*d,_=m*x-m*M;for(let w=0;w!==a;++w)r[w]=f*o[c+w]+y*o[h+w]+S*o[l+w]+_*o[u+w];return r}},Ia=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let p=0;p!==a;++p)r[p]=o[h+p]*u+o[l+p]*c;return r}},Pa=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let d=(n-e)/(s-e),M=1-d;for(let x=0;x!==a;++x)r[x]=o[h+x]*M+o[l+x]*d;return r}let p=a*2,m=t-1;for(let d=0;d!==a;++d){let M=o[h+d],x=o[l+d],f=m*p+d*2,y=u[f],S=u[f+1],_=t*p+d*2,w=c[_],b=c[_+1],g=wm(n,e,y,w,s);r[d]=xd(g,M,S,b,x)}return r}};function xd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function bm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=bm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ko(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ko(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ko(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){se("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Hp(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){se("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,m=u+n;for(let d=0;d!==n;++d){let M=e[u+d];if(M!==e[p+d]||M!==e[m+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ua;var Bi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=br;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Fa=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="number";var Da=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)ze.slerpFlat(r,0,o,h-a,o,h,l);return r}},Vr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=br;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,p=h.length;u<p;u+=2){let m=h[u],d=h[u+1];if(m.global&&(m.lastIndex=0),m.test(c))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yd=new ka,Ba=class{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Rc=new $t,Cu=new H,Iu=new H,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Ds||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$o=new H,ta=new ze,Xn=new H,Gr=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($o,ta,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,ta,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($o,ta,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,ta,Xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new H,Pu=new Ot,Uu=new Ot,hn=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Uu),e.subVectors(Uu,Pu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fc=class extends zr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Hs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},rs=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dc=class extends zr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zr=class extends Hs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Is=-90,Ps=1,Ws=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new hn(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new hn(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new hn(Is,Ps,t,e);a.layers=this.layers,this.add(a);let l=new hn(Is,Ps,t,e);l.layers=this.layers,this.add(l);let h=new hn(Is,Ps,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,p,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Oa=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Yr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Em.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Em(){this._document.hidden===!1&&this.reset()}var sh="\\[\\]\\.:\\/",Tm=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Am="[^"+sh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",rh),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Um=new RegExp("^"+Rm+Cm+Im+Pm+"$"),Nm=["material","materials","bones","map"],Lc=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;se("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Lc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var kc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function oh(i,t,e,n){let s=Fm(n);switch(e){case Jc:return i*t;case Xa:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case ja:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case qa:return i*t*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case $a:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case oo:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case Sl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wl:case El:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ao:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case vn:case Wc:return{byteLength:1,components:1};case Js:case Zc:case Ze:return{byteLength:2,components:1};case Za:case Ya:return{byteLength:2,components:4};case Hn:case Wa:case Ln:return{byteLength:4,components:1};case Yc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,c),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((m,d)=>m.start-d.start);let p=0;for(let m=1;m<u.length;m++){let d=u[p],M=u[m];M.start<=d.start+d.count+1?d.count=Math.max(d.count,M.start+M.count-d.start):(++p,u[p]=M)}u.length=p+1;for(let m=0,d=u.length;m<d;m++){let M=u[m];i.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,ex=`#define MATCAP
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
}`,nx=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,sx=`#define PHONG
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
}`,rx=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,lx=`#define TOON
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
}`,cx=`#define TOON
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
}`,hx=`uniform float size;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,px=`uniform float rotation;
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
}`,mx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:km,alphahash_pars_fragment:Bm,alphamap_fragment:Om,alphamap_pars_fragment:Vm,alphatest_fragment:zm,alphatest_pars_fragment:Gm,aomap_fragment:Hm,aomap_pars_fragment:Wm,batching_pars_vertex:Zm,batching_vertex:Ym,begin_vertex:Xm,beginnormal_vertex:Jm,bsdfs:jm,iridescence_fragment:qm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:Mg,fog_fragment:vg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Ag,lights_toon_fragment:Cg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Pg,lights_phong_pars_fragment:Ug,lights_physical_fragment:Ng,lights_physical_pars_fragment:Fg,lights_fragment_begin:Dg,lights_fragment_maps:Lg,lights_fragment_end:kg,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Gg,map_fragment:Hg,map_pars_fragment:Wg,map_particle_fragment:Zg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:jg,morphcolor_vertex:qg,morphnormal_vertex:Qg,morphtarget_pars_vertex:Kg,morphtarget_vertex:$g,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:_0,shadowmap_vertex:M0,shadowmask_pars_fragment:v0,skinbase_vertex:S0,skinning_pars_vertex:b0,skinning_vertex:w0,skinnormal_vertex:E0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:U0,uv_pars_vertex:N0,uv_vertex:F0,worldpos_vertex:D0,background_vert:L0,background_frag:k0,backgroundCube_vert:B0,backgroundCube_frag:O0,cube_vert:V0,cube_frag:z0,depth_vert:G0,depth_frag:H0,distance_vert:W0,distance_frag:Z0,equirect_vert:Y0,equirect_frag:X0,linedashed_vert:J0,linedashed_frag:j0,meshbasic_vert:q0,meshbasic_frag:Q0,meshlambert_vert:K0,meshlambert_frag:$0,meshmatcap_vert:tx,meshmatcap_frag:ex,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ox,meshphysical_frag:ax,meshtoon_vert:lx,meshtoon_frag:cx,points_vert:hx,points_frag:ux,shadow_vert:dx,shadow_frag:fx,sprite_vert:px,sprite_frag:mx},Vt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},$n={basic:{uniforms:un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:un([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:un([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:un([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:un([Vt.points,Vt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:un([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:un([Vt.common,Vt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:un([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:un([Vt.sprite,Vt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:un([Vt.common,Vt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:un([Vt.lights,Vt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Al={r:0,b:0,g:0},gx=new $t,zd=new re;zd.set(-1,0,0,0,1,0,0,0,1);function xx(i,t,e,n,s,r){let o=new Ct(0),a=s===!0?0:1,l,h,c=null,u=0,p=null;function m(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=t.get(S,_)}return S}function d(y){let S=!1,_=m(y);_===null?x(o,a):_&&_.isColor&&(x(_,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,S){let _=m(S);_&&_.isCubeTexture?(h===void 0&&(h=new ne(new Ie(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:hs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(zd),h.material.toneMapped=de.getTransfer(_.colorSpace)!==Me,(c!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ne(new _i(2,2),new Qe({name:"BackgroundMaterial",uniforms:hs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,S){y.getRGB(Al,ih(i)),e.buffers.color.setClear(Al.r,Al.g,Al.b,S,r)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,x(o,a)},render:d,addToRenderList:M,dispose:f}}function yx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(L,D,B,T,O){let G=!1,j=u(L,T,B,D);r!==j&&(r=j,h(r.object)),G=m(L,T,B,O),G&&d(L,T,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(L,D,B,T),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function c(L){return i.deleteVertexArray(L)}function u(L,D,B,T){let O=T.wireframe===!0,G=n[D.id];G===void 0&&(G={},n[D.id]=G);let j=L.isInstancedMesh===!0?L.id:0,V=G[j];V===void 0&&(V={},G[j]=V);let Q=V[B.id];Q===void 0&&(Q={},V[B.id]=Q);let et=Q[O];return et===void 0&&(et=p(l()),Q[O]=et),et}function p(L){let D=[],B=[],T=[];for(let O=0;O<e;O++)D[O]=0,B[O]=0,T[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:T,object:L,attributes:{},index:null}}function m(L,D,B,T){let O=r.attributes,G=D.attributes,j=0,V=B.getAttributes();for(let Q in V)if(V[Q].location>=0){let rt=O[Q],q=G[Q];if(q===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),rt===void 0||rt.attribute!==q||q&&rt.data!==q.data)return!0;j++}return r.attributesNum!==j||r.index!==T}function d(L,D,B,T){let O={},G=D.attributes,j=0,V=B.getAttributes();for(let Q in V)if(V[Q].location>=0){let rt=G[Q];rt===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(rt=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(rt=L.instanceColor));let q={};q.attribute=rt,rt&&rt.data&&(q.data=rt.data),O[Q]=q,j++}r.attributes=O,r.attributesNum=j,r.index=T}function M(){let L=r.newAttributes;for(let D=0,B=L.length;D<B;D++)L[D]=0}function x(L){f(L,0)}function f(L,D){let B=r.newAttributes,T=r.enabledAttributes,O=r.attributeDivisors;B[L]=1,T[L]===0&&(i.enableVertexAttribArray(L),T[L]=1),O[L]!==D&&(i.vertexAttribDivisor(L,D),O[L]=D)}function y(){let L=r.newAttributes,D=r.enabledAttributes;for(let B=0,T=D.length;B<T;B++)D[B]!==L[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function S(L,D,B,T,O,G,j){j===!0?i.vertexAttribIPointer(L,D,B,O,G):i.vertexAttribPointer(L,D,B,T,O,G)}function _(L,D,B,T){M();let O=T.attributes,G=B.getAttributes(),j=D.defaultAttributeValues;for(let V in G){let Q=G[V];if(Q.location>=0){let et=O[V];if(et===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let rt=et.normalized,q=et.itemSize,J=t.get(et);if(J===void 0)continue;let X=J.buffer,U=J.type,z=J.bytesPerElement,gt=U===i.INT||U===i.UNSIGNED_INT||et.gpuType===Wa;if(et.isInterleavedBufferAttribute){let pt=et.data,Mt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,vt=et.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Tt=0;Tt<Q.locationSize;Tt++)f(Q.location+Tt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<Q.locationSize;Tt++)x(Q.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Tt=0;Tt<Q.locationSize;Tt++)S(Q.location+Tt,q/Q.locationSize,U,rt,Mt*z,(vt+q/Q.locationSize*Tt)*z,gt)}else{if(et.isInstancedBufferAttribute){for(let pt=0;pt<Q.locationSize;pt++)f(Q.location+pt,et.meshPerAttribute);L.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<Q.locationSize;pt++)x(Q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pt=0;pt<Q.locationSize;pt++)S(Q.location+pt,q/Q.locationSize,U,rt,q*z,q/Q.locationSize*pt*z,gt)}}else if(j!==void 0){let rt=j[V];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Q.location,rt);break;case 3:i.vertexAttrib3fv(Q.location,rt);break;case 4:i.vertexAttrib4fv(Q.location,rt);break;default:i.vertexAttrib1fv(Q.location,rt)}}}}y()}function w(){R();for(let L in n){let D=n[L];for(let B in D){let T=D[B];for(let O in T){let G=T[O];for(let j in G)c(G[j].object),delete G[j];delete T[O]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let B in D){let T=D[B];for(let O in T){let G=T[O];for(let j in G)c(G[j].object),delete G[j];delete T[O]}}delete n[L.id]}function g(L){for(let D in n){let B=n[D];for(let T in B){let O=B[T];if(O[L.id]===void 0)continue;let G=O[L.id];for(let j in G)c(G[j].object),delete G[j];delete O[L.id]}}}function E(L){for(let D in n){let B=n[D],T=L.isInstancedMesh===!0?L.id:0,O=B[T];if(O!==void 0){for(let G in O){let j=O[G];for(let V in j)c(j[V].object),delete j[V];delete O[G]}delete B[T],Object.keys(B).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function _x(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let p=0;for(let m=0;m<c;m++)p+=h[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let E=g===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==vn&&g!==Ln&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(te("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new zn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=c(u,p,0)},this.setState=function(u,p,m){let d=u.clippingPlanes,M=u.clipIntersection,x=u.clipShadows,f=i.get(u);if(!s||d===null||d.length===0||r&&!x)r?c(null):h();else{let y=r?0:n,S=y*4,_=f.clippingState||null;l.value=_,_=c(d,p,S,m);for(let w=0;w!==S;++w)_[w]=e[w];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,p,m,d){let M=u!==null?u.length:0,x=null;if(M!==0){if(x=l.value,d!==!0||x===null){let f=m+M*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<f)&&(x=new Float32Array(f));for(let S=0,_=m;S!==M;++S,_+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var uo=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Mi});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=gn),new Ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_d=256,Sx=3,bx=20,Gd=256,Hd=16,wx=3,Ex=new H,Tx=new Ct,Qs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new ne(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ex}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Tx));let x=new Ws(n,s,c);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=d,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_d,md(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Xs?this._setSize(t.image.length===0?_d:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Md(t,!1,!1),n=Math.log2(t)-Sx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Md(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ls||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ax(),this._integrationMaterial=Rx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-wx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Gd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Md(i,t,e){return new uo(i,{minFilter:vi,generateMipmaps:t,type:Ze,colorSpace:wr,depthBuffer:e})}function fo(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Fe,blending:Mi,depthTest:!1,depthWrite:!1})}function Ax(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function Rx(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function Cx(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bx}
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
	`)}function vd(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sd(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===za||m===Ga)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let M=new uo(d.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",h),a(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,d=m===za||m===Ga,M=m===ls||m===Xs;if(d||M){let x=e.get(p),f=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new Qs(i)),x=d?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let y=p.image;return d&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new Qs(i)),x=d?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",c),x.texture):null}}}return p}function a(p,m){return m===za?p.mapping=ls:m===Ga&&(p.mapping=Xs),p}function l(p){let m=0,d=6;for(let M=0;M<d;M++)p[M]!==void 0&&m++;return m===d}function h(p){let m=p.target;m.removeEventListener("dispose",h);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function c(p){let m=p.target;m.removeEventListener("dispose",c);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Px(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ux(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let M=r.get(d);M&&(t.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function c(d){let M=d.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function u(d){let M=d.index,x=d.attributes.position,f=0;if(x===void 0)return;let y=M!==null?M.array.length:x.array.length/3-1,S=x.count>=65535?Pr:Ir,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(M!==null){let g=M.array;f=M.version;for(let E=0,R=0;E<y;E+=3){let A=g[E+0],L=g[E+1],D=g[E+2];w[R++]=A,w[R++]=L,w[R++]=L,w[R++]=D,w[R++]=D,w[R++]=A}}else{f=x.version;for(let g=0,E=0;g<y;g+=3){let R=g+0,A=g+1,L=g+2;w[E++]=R,w[E++]=A,w[E++]=A,w[E++]=L,w[E++]=L,w[E++]=R}}_.version=f;let b=r.get(d);b&&t.remove(b),r.set(d,_)}function p(d){let M=r.get(d);if(M){let x=d.index;x!==null&&M.version<x.version&&u(d)}else u(d);return r.get(d)}function m(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:p,dispose:m}}function Nx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function h(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),e.update(p,n,m))}function c(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let M=0;for(let x=0;x<m;x++)M+=p[x];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Fx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dx(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,p=n.get(a);if(p===void 0||p.count!==u){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;m===!0&&(S=1),d===!0&&(S=2),M===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*u),g=new Ar(b,_,w,u);g.type=Ln,g.needsUpdate=!0;let E=S*4;for(let A=0;A<u;A++){let L=x[A],D=f[A],B=y[A],T=_*w*4*A;for(let O=0;O<L.count;O++){let G=O*E;m===!0&&(s.fromBufferAttribute(L,O),b[T+G+0]=s.x,b[T+G+1]=s.y,b[T+G+2]=s.z,b[T+G+3]=0),d===!0&&(s.fromBufferAttribute(D,O),b[T+G+4]=s.x,b[T+G+5]=s.y,b[T+G+6]=s.z,b[T+G+7]=0),M===!0&&(s.fromBufferAttribute(B,O),b[T+G+8]=s.x,b[T+G+9]=s.y,b[T+G+10]=s.z,b[T+G+11]=B.itemSize===4?s.w:1)}}p={count:u,texture:g,size:new Ot(_,w)},n.set(a,p),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let M=0;M<h.length;M++)m+=h[M];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Lx(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,u=h.geometry,p=t.get(h,u);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return p}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var kx={[jr]:"LINEAR_TONE_MAPPING",[qr]:"REINHARD_TONE_MAPPING",[Qr]:"CINEON_TONE_MAPPING",[Kr]:"ACES_FILMIC_TONE_MAPPING",[$r]:"AGX_TONE_MAPPING",[to]:"NEUTRAL_TONE_MAPPING",[as]:"CUSTOM_TONE_MAPPING"};function Bx(i,t,e,n,s,r){let o=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new ce;c.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let u=new Gs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ne(c,u),m=new rs(-1,1,1,-1,0,1),d=null,M=null,x=!1,f,y=null,S=[],_=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let g=0;g<S.length;g++){let E=S[g];E.setSize&&E.setSize(w,b)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let b=o.width,g=o.height;S.length>0&&a===null&&(a=new Le(b,g,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new Le(b,g,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(R=>R.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&h===null&&(h=new mi(b,g),r===!0&&(h.format=Si,h.type=cs)),o.dispose(),o.depthTexture=E?h:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let R=0;R<S.length;R++){let A=S[R];A.setSize&&A.setSize(b,g),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(w,b){if(x||w.toneMapping===Qn&&S.length===0)return!1;if(y=b,b!==null){let g=b.width,E=b.height;(o.width!==g||o.height!==E)&&this.setSize(g,E)}return _===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=f,x=!0;let g=o,E=a;for(let R=0;R<S.length;R++){let A=S[R];A.enabled!==!1&&(A.render(w,E,g,b),A.needsSwap!==!1&&(g=E,E=E===a?l:a))}if(d!==w.outputColorSpace||M!==w.toneMapping){d=w.outputColorSpace,M=w.toneMapping,u.defines={},de.getTransfer(d)===Me&&(u.defines.SRGB_TRANSFER="");let R=kx[M];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(p,m),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Wd=new xn,Zd=new mi(1,1),Yd=new kr(1),Xd=new Ar,Jd=new ma,jd=new Lr,bd=[],wd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Il(i,t){let e=wd[t];e===void 0&&(e=new Int32Array(t),wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(Ye(e,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),Xe(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(Ye(e,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Xe(e,n)}}function Zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(Ye(e,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Xe(e,n)}}function Yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Pl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pl(Zd):r=Wd,e.setTexture2D(t||r,s)}function ey(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jd,s)}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pl(Yd):r=jd,e.setTextureCube(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function sy(i){switch(i){case 5126:return Ox;case 35664:return Vx;case 35665:return zx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return Zx;case 5124:case 35670:return Yx;case 35667:case 35671:return Xx;case 35668:case 35672:return Jx;case 35669:case 35673:return jx;case 5125:return qx;case 36294:return Qx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}function ry(i,t){i.uniform1fv(this.addr,t)}function oy(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function ay(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function ly(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function cy(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hy(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uy(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dy(i,t){i.uniform1iv(this.addr,t)}function fy(i,t){i.uniform2iv(this.addr,t)}function py(i,t){i.uniform3iv(this.addr,t)}function my(i,t){i.uniform4iv(this.addr,t)}function gy(i,t){i.uniform1uiv(this.addr,t)}function xy(i,t){i.uniform2uiv(this.addr,t)}function yy(i,t){i.uniform3uiv(this.addr,t)}function _y(i,t){i.uniform4uiv(this.addr,t)}function My(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pl(Zd):o=Wd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jd,r[o])}function Sy(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pl(Yd):o=jd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function by(i,t,e){let n=this.cache,s=t.length,r=Il(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xd,r[o])}function wy(i){switch(i){case 5126:return ry;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return hy;case 35676:return uy;case 5124:case 35670:return dy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return xy;case 36295:return yy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}var ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sy(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Rd(i,t){i.seq.push(t),i.map[t.id]=t}function Ey(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),o=ah.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Rd(e,h===void 0?new ch(a,i,t):new hh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new uh(a),Rd(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ey(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Cd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ty=37297,Ay=0;function Ry(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new re;function Cy(i){de._getMatrix(Id,de.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ry(i.getShaderSource(t),a)}else return r}function Iy(i,t){let e=Cy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Py={[jr]:"Linear",[qr]:"Reinhard",[Qr]:"Cineon",[Kr]:"ACESFilmic",[$r]:"AgX",[to]:"Neutral",[as]:"Custom"};function Uy(i,t){let e=Py[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new H;function Ny(){de.getLuminanceCoefficients(Rl);let i=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Dy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function Ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(ky,By)}function By(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(Oy,Vy)}function Vy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var zy={[Xr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Gy(i){return zy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hy={[Xs]:"ENVMAP_MODE_REFRACTION"};function Wy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zy={[Jr]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zy[i.combine]||"ENVMAP_BLENDING_NONE"}function Xy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Gy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Wy(e),u=Yy(e),p=Fy(e),m=Dy(r),d=s.createProgram(),M,x,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ho).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ho).join(`
`),x.length>0&&(x+=`
`)):(M=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),x=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?le.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Uy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=dh(o),o=Ud(o,e),o=Nd(o,e),a=dh(a),a=Ud(a,e),a=Nd(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=f+M+o,S=f+x+a,_=Cd(s,s.VERTEX_SHADER,y),w=Cd(s,s.FRAGMENT_SHADER,S);s.attachShader(d,_),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",T=L.trim(),O=D.trim(),G=B.trim(),j=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,w);else{let Q=Pd(s,_,"vertex"),et=Pd(s,w,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+T+`
`+Q+`
`+et)}else T!==""?te("WebGLProgram: Program Info Log:",T):(O===""||G==="")&&(V=!1);V&&(A.diagnostics={runnable:j,programLog:T,vertexShader:{log:O,prefix:M},fragmentShader:{log:G,prefix:x}})}s.deleteShader(_),s.deleteShader(w),g=new qs(s,d),E=Ly(s,d)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(d,Ty)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ay++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=w,this}var Jy=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function jy(i){return i===zi||i===oo||i===ao}function qy(i,t,e,n,s,r){let o=new Rr,a=new fh,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,E,R,A,L,D){let B=A.fog,T=L.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||O,G),V=p[g.type],Q=n.precision;g.precision!==null&&(Q=n.getMaxPrecision(g.precision),Q!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",Q,"instead."));let et=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,rt=et!==void 0?et.length:0,q=0;T.morphAttributes.position!==void 0&&(q=1),T.morphAttributes.normal!==void 0&&(q=2),T.morphAttributes.color!==void 0&&(q=3);let J,X,U,z;if(V){let ft=$n[V];J=ft.vertexShader,X=ft.fragmentShader}else{J=g.vertexShader,X=g.fragmentShader;let ft=a.getVertexShaderStage(g),Dt=a.getFragmentShaderStage(g);a.update(g,ft,Dt),U=ft.id,z=Dt.id}let gt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Mt=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,Tt=!!g.map,Pt=!!g.matcap,wt=!!j,Nt=wt&&j.isPMREMTexture===!0,Ht=!!g.aoMap,zt=!!g.lightMap,Bt=!!g.bumpMap&&g.wireframe===!1,Wt=!!g.normalMap,K=!!g.displacementMap,It=!!g.emissiveMap,Ut=!!g.metalnessMap,Kt=!!g.roughnessMap,Zt=g.anisotropy>0,$=g.clearcoat>0,he=g.diffuseRoughness>0,ee=g.dispersion>0,oe=g.retroreflectivity>0,F=g.iridescence>0,bt=g.sheen>0,yt=g.transmission>0,nt=Zt&&!!g.anisotropyMap,P=$&&!!g.clearcoatMap,v=$&&!!g.clearcoatNormalMap,k=$&&!!g.clearcoatRoughnessMap,Z=he&&!!g.diffuseRoughnessMap,tt=F&&!!g.iridescenceMap,ct=F&&!!g.iridescenceThicknessMap,dt=bt&&!!g.sheenColorMap,st=bt&&!!g.sheenRoughnessMap,ut=!!g.specularMap,Rt=!!g.specularColorMap,I=!!g.specularIntensityMap,lt=yt&&!!g.transmissionMap,at=yt&&!!g.thicknessMap,St=!!g.gradientMap,At=!!g.alphaMap,Ft=g.alphaTest>0,W=!!g.alphaHash,C=!!g.extensions,Y=Qn;g.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Y=i.toneMapping);let ht=Nt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ot={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:J,fragmentShader:X,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Q,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&L.instanceColor!==null,instancingMorph:Mt&&L.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:Pt,envMap:wt,envMapMode:wt&&j.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?ht.length-1:null,envMapSize:Nt?ht[0].width:null,aoMap:Ht,lightMap:zt,bumpMap:Bt,normalMap:Wt,displacementMap:K,emissiveMap:It,normalMapObjectSpace:Wt&&g.normalMapType===id,normalMapTangentSpace:Wt&&g.normalMapType===js,packedNormalMap:Wt&&g.normalMapType===js&&jy(g.normalMap.format),metalnessMap:Ut,roughnessMap:Kt,anisotropy:Zt,anisotropyMap:nt,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:he,diffuseRoughnessMap:Z,dispersion:ee,retroreflection:oe,iridescence:F,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:bt,sheenColorMap:dt,sheenRoughnessMap:st,specularMap:ut,specularColorMap:Rt,specularIntensityMap:I,transmission:yt,transmissionMap:lt,thicknessMap:at,gradientMap:St,opaque:g.transparent===!1&&g.blending===Ys&&g.alphaToCoverage===!1,alphaMap:At,alphaTest:Ft,alphaHash:W,combine:g.combine,mapUv:Tt&&m(g.map.channel),aoMapUv:Ht&&m(g.aoMap.channel),lightMapUv:zt&&m(g.lightMap.channel),bumpMapUv:Bt&&m(g.bumpMap.channel),normalMapUv:Wt&&m(g.normalMap.channel),displacementMapUv:K&&m(g.displacementMap.channel),emissiveMapUv:It&&m(g.emissiveMap.channel),metalnessMapUv:Ut&&m(g.metalnessMap.channel),roughnessMapUv:Kt&&m(g.roughnessMap.channel),anisotropyMapUv:nt&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(g.sheenRoughnessMap.channel),specularMapUv:ut&&m(g.specularMap.channel),specularColorMapUv:Rt&&m(g.specularColorMap.channel),specularIntensityMapUv:I&&m(g.specularIntensityMap.channel),transmissionMapUv:lt&&m(g.transmissionMap.channel),thicknessMapUv:at&&m(g.thicknessMap.channel),alphaMapUv:At&&m(g.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Wt||Zt),vertexNormals:!!T.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!T.attributes.uv&&(Tt||At),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||T.attributes.normal===void 0&&Wt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:q,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Se,flipSided:g.side===Fe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:C&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C&&g.extensions.multiDraw===!0||vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function M(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)E.push(R),E.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(x(E,g),f(E,g),E.push(i.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function x(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function f(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let E=p[g.type],R;if(E){let A=$n[E];R=wi.clone(A.uniforms)}else R=g.uniforms;return R}function S(g,E){let R=c.get(E);return R!==void 0?++R.usedTimes:(R=new Xy(i,E,g,s),h.push(R),c.set(E,R)),R}function _(g){if(--g.usedTimes===0){let E=h.indexOf(g);h[E]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:b}}function Qy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ky(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ld(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,d,M,x,f){let y=i[t];return y===void 0?(y={id:p.id,object:p,geometry:m,material:d,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:x,group:f},i[t]=y):(y.id=p.id,y.object=p,y.geometry=m,y.material=d,y.materialVariant=o(p),y.groupOrder=M,y.renderOrder=p.renderOrder,y.z=x,y.group=f),t++,y}function l(p,m,d,M,x,f,y){y.reversedDepth===!0&&(x=-x);let S=a(p,m,d,M,x,f);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function h(p,m,d,M,x,f){let y=a(p,m,d,M,x,f);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function c(p,m){e.length>1&&e.sort(p||Ky),n.length>1&&n.sort(m||Ld),s.length>1&&s.sort(m||Ld)}function u(){for(let p=t,m=i.length;p<m;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function $y(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ct};break;case"SpotLight":e={position:new H,direction:new H,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n_=0;function i_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s_(i){let t=new t_,e=e_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,r=new $t,o=new $t;function a(h){let c=0,u=0,p=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let m=0,d=0,M=0,x=0,f=0,y=0,S=0,_=0,w=0,b=0,g=0,E=0,R=0,A=0;h.sort(i_);for(let D=0,B=h.length;D<B;D++){let T=h[D],O=T.color,G=T.intensity,j=T.distance,V=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===zi?V=T.shadow.map.texture:V=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=O.r*G,u+=O.g*G,p+=O.b*G;else if(T.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(T.sh.coefficients[Q],G);A++}else if(T.isSunLight){let Q=t.get(T);if(Q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let et=T.shadow,rt=e.get(T);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[d]=rt,n.sunShadowMap[d]=V;let q=et.getViewportCount();for(let J=0;J<q;J++)n.sunShadowMatrix[M+J]=et.getMatrix(J),n.sunShadowCascade[M+J]=et._cascadeData[J];M+=q,d++}n.sun[m]=Q,m++}else if(T.isDirectionalLight){let Q=t.get(T);if(Q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let et=T.shadow,rt=e.get(T);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.directionalShadow[x]=rt,n.directionalShadowMap[x]=V,n.directionalShadowMatrix[x]=T.shadow.matrix,w++}n.directional[x]=Q,x++}else if(T.isSpotLight){let Q=t.get(T);Q.position.setFromMatrixPosition(T.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=j,Q.coneCos=Math.cos(T.angle),Q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Q.decay=T.decay,n.spot[y]=Q;let et=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,et.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[y]=et.matrix,T.castShadow){let rt=e.get(T);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=V,g++}y++}else if(T.isRectAreaLight){let Q=t.get(T);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(T.width*.5,0,0),Q.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=Q,S++}else if(T.isPointLight){let Q=t.get(T);if(Q.color.copy(T.color).multiplyScalar(T.intensity),Q.distance=T.distance,Q.decay=T.decay,T.castShadow){let et=T.shadow,rt=e.get(T);rt.shadowIntensity=et.intensity,rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,n.pointShadow[f]=rt,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=T.shadow.matrix,b++}n.point[f]=Q,f++}else if(T.isHemisphereLight){let Q=t.get(T);Q.skyColor.copy(T.color).multiplyScalar(G),Q.groundColor.copy(T.groundColor).multiplyScalar(G),n.hemi[_]=Q,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=p;let L=n.hash;(L.sunLength!==m||L.directionalLength!==x||L.pointLength!==f||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==_||L.numSunShadows!==d||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==g||L.numSpotMaps!==E||L.numLightProbes!==A)&&(n.sun.length=m,n.directional.length=x,n.spot.length=y,n.rectArea.length=S,n.point.length=f,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,L.sunLength=m,L.directionalLength=x,L.pointLength=f,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=_,L.numSunShadows=d,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=g,L.numSpotMaps=E,L.numLightProbes=A,n.version=n_++)}function l(h,c){let u=0,p=0,m=0,d=0,M=0,x=0,f=c.matrixWorldInverse;for(let y=0,S=h.length;y<S;y++){let _=h[y];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),u++}else if(_.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),p++}else if(_.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(_.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),m++}else if(_.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function Bd(i){let t=new s_(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function r_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(i),t.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`,l_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],c_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Od=new $t,co=new H,lh=new H;function h_(i,t,e){let n=new Fi,s=new Ot,r=new Ot,o=new Pe,a=new Aa,l=new Ra,h={},c=e.maxTextureSize,u={[Vi]:Fe,[Fe]:Vi,[Se]:Se},p=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let d=new ce;d.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ne(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let f=this.type;this.render=function(b,g,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Va&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==this.type;B&&g.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(O=>O.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,O=b.length;T<O;T++){let G=b[T],j=G.shadow;if(j===void 0){te("WebGLShadowMap:",G,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let V=j.getFrameExtents();s.multiply(V),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/V.x),s.x=r.x*V.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/V.y),s.y=r.y*V.y,j.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Q,j.map===null||B===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Zs){if(G.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Le(s.x,s.y,{format:zi,type:Ze,minFilter:gn,magFilter:gn,generateMipmaps:!1}),j.map.texture.name=G.name+".shadowMap",j.map.depthTexture=new mi(s.x,s.y,Ln),j.map.depthTexture.name=G.name+".shadowMapDepth",j.map.depthTexture.format=fi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ve,j.map.depthTexture.magFilter=Ve}else G.isPointLight?(j.map=new uo(s.x),j.map.depthTexture=new kr(s.x,Hn)):(j.map=new Le(s.x,s.y),j.map.depthTexture=new mi(s.x,s.y,Hn)),j.map.depthTexture.name=G.name+".shadowMap",j.map.depthTexture.format=fi,this.type===Xr?(j.map.depthTexture.compareFunction=Q?Qc:qc,j.map.depthTexture.minFilter=gn,j.map.depthTexture.magFilter=gn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ve,j.map.depthTexture.magFilter=Ve);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let et=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();G.isPointLight!==!0&&j.updateMatrices(G,E);let rt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:E.layers;for(let q=0;q<et;q++){let J=j.getCamera(q);if(G.isPointLight){let X=j.camera,U=j.matrix,z=G.distance||X.far;z!==X.far&&(X.far=z,X.updateProjectionMatrix()),co.setFromMatrixPosition(G.matrixWorld),X.position.copy(co),lh.copy(X.position),lh.add(l_[q]),X.up.copy(c_[q]),X.lookAt(lh),X.updateMatrixWorld(),U.makeTranslation(-co.x,-co.y,-co.z),Od.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Od,X.coordinateSystem,X.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,q),i.clear();else{q===0&&(i.setRenderTarget(j.map),i.clear());let X=j.getViewport(q);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),D.viewport(o)}n=j.getFrustum(q),_(g,E,J,G,rt,this.type)}j.isPointLightShadow!==!0&&this.type===Zs&&y(j,E),j.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(R,A,L)};function y(b,g){let E=t.update(M);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Le(s.x,s.y,{format:zi,type:Ze}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,E,p,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,E,m,M,null)}function S(b,g,E,R){let A=null,L=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=E.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=A.uuid,B=g.uuid,T=h[D];T===void 0&&(T={},h[D]=T);let O=T[B];O===void 0&&(O=A.clone(),T[B]=O,g.addEventListener("dispose",w)),A=O}if(A.visible=g.visible,A.wireframe=g.wireframe,R===Zs?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=E}return A}function _(b,g,E,R,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Zs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let T=t.update(b),O=b.material;if(Array.isArray(O)){let G=T.groups;for(let j=0,V=G.length;j<V;j++){let Q=G[j],et=O[Q.materialIndex];if(et&&et.visible){let rt=S(b,et,R,L);b.onBeforeShadow(i,b,g,E,T,rt,Q),i.renderBufferDirect(E,null,T,rt,b,Q),b.onAfterShadow(i,b,g,E,T,rt,Q)}}}else if(O.visible){let G=S(b,O,R,L);b.onBeforeShadow(i,b,g,E,T,G,null),i.renderBufferDirect(E,null,T,G,b,null),b.onAfterShadow(i,b,g,E,T,G,null)}}let B=b.children;for(let T=0,O=B.length;T<O;T++)_(B[T],g,E,R,A,L)}function w(b){b.target.removeEventListener("dispose",w);for(let E in h){let R=h[E],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function u_(i,t){function e(){let I=!1,lt=new Pe,at=null,St=new Pe(0,0,0,0);return{setMask:function(At){at!==At&&!I&&(i.colorMask(At,At,At,At),at=At)},setLocked:function(At){I=At},setClear:function(At,Ft,W,C,Y){Y===!0&&(At*=C,Ft*=C,W*=C),lt.set(At,Ft,W,C),St.equals(lt)===!1&&(i.clearColor(At,Ft,W,C),St.copy(lt))},reset:function(){I=!1,at=null,St.set(-1,0,0,0)}}}function n(){let I=!1,lt=!1,at=null,St=null,At=null;return{setReversed:function(Ft){if(lt!==Ft){let W=t.get("EXT_clip_control");Ft?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),lt=Ft;let C=At;At=null,this.setClear(C)}},getReversed:function(){return lt},setTest:function(Ft){Ft?pt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Ft){at!==Ft&&!I&&(i.depthMask(Ft),at=Ft)},setFunc:function(Ft){if(lt&&(Ft=pd[Ft]),St!==Ft){switch(Ft){case ia:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Ft}},setLocked:function(Ft){I=Ft},setClear:function(Ft){At!==Ft&&(At=Ft,lt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){I=!1,at=null,St=null,At=null,lt=!1}}}function s(){let I=!1,lt=null,at=null,St=null,At=null,Ft=null,W=null,C=null,Y=null;return{setTest:function(ht){I||(ht?pt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(ht){lt!==ht&&!I&&(i.stencilMask(ht),lt=ht)},setFunc:function(ht,ot,ft){(at!==ht||St!==ot||At!==ft)&&(i.stencilFunc(ht,ot,ft),at=ht,St=ot,At=ft)},setOp:function(ht,ot,ft){(Ft!==ht||W!==ot||C!==ft)&&(i.stencilOp(ht,ot,ft),Ft=ht,W=ot,C=ft)},setLocked:function(ht){I=ht},setClear:function(ht){Y!==ht&&(i.clearStencil(ht),Y=ht)},reset:function(){I=!1,lt=null,at=null,St=null,At=null,Ft=null,W=null,C=null,Y=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},u={},p={},m=new WeakMap,d=[],M=null,x=!1,f=null,y=null,S=null,_=null,w=null,b=null,g=null,E=new Ct(0,0,0),R=0,A=!1,L=null,D=null,B=null,T=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,V=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=V>=1):Q.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=V>=2);let et=null,rt={},q=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),X=new Pe().fromArray(q),U=new Pe().fromArray(J);function z(I,lt,at,St){let At=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(I,Ft),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let W=0;W<at;W++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(lt+W,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ft}let gt={};gt[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Ns),Bt(!1),Wt(Bc),pt(i.CULL_FACE),Ht(Mi);function pt(I){c[I]!==!0&&(i.enable(I),c[I]=!0)}function Mt(I){c[I]!==!1&&(i.disable(I),c[I]=!1)}function vt(I,lt){return p[I]!==lt?(i.bindFramebuffer(I,lt),p[I]=lt,I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=lt),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Tt(I,lt){let at=d,St=!1;if(I){at=m.get(lt),at===void 0&&(at=[],m.set(lt,at));let At=I.textures;if(at.length!==At.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,W=At.length;Ft<W;Ft++)at[Ft]=i.COLOR_ATTACHMENT0+Ft;at.length=At.length,St=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,St=!0);St&&i.drawBuffers(at)}function Pt(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let wt={[os]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};wt[Bu]=i.MIN,wt[Ou]=i.MAX;let Nt={[Vu]:i.ZERO,[zu]:i.ONE,[Gu]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Zu]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(I,lt,at,St,At,Ft,W,C,Y,ht){if(I===Mi){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),I!==Du){if(I!==f||ht!==A){if((y!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,w=os),ht)switch(I){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Oc:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",I);break}S=null,_=null,b=null,g=null,E.set(0,0,0),R=0,f=I,A=ht}return}At=At||lt,Ft=Ft||at,W=W||St,(lt!==y||At!==w)&&(i.blendEquationSeparate(wt[lt],wt[At]),y=lt,w=At),(at!==S||St!==_||Ft!==b||W!==g)&&(i.blendFuncSeparate(Nt[at],Nt[St],Nt[Ft],Nt[W]),S=at,_=St,b=Ft,g=W),(C.equals(E)===!1||Y!==R)&&(i.blendColor(C.r,C.g,C.b,Y),E.copy(C),R=Y),f=I,A=!1}function zt(I,lt){I.side===Se?Mt(i.CULL_FACE):pt(i.CULL_FACE);let at=I.side===Fe;lt&&(at=!at),Bt(at),I.blending===Ys&&I.transparent===!1?Ht(Mi):Ht(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let St=I.stencilWrite;a.setTest(St),St&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),It(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function Wt(I){I!==Nu?(pt(i.CULL_FACE),I!==D&&(I===Bc?i.cullFace(i.BACK):I===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),D=I}function K(I){I!==B&&(j&&i.lineWidth(I),B=I)}function It(I,lt,at){I?(pt(i.POLYGON_OFFSET_FILL),(T!==lt||O!==at)&&(T=lt,O=at,o.getReversed()&&(lt=-lt,at=-at),i.polygonOffset(lt,at))):Mt(i.POLYGON_OFFSET_FILL)}function Ut(I){I?pt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Kt(I){I===void 0&&(I=i.TEXTURE0+G-1),et!==I&&(i.activeTexture(I),et=I)}function Zt(I,lt,at){at===void 0&&(et===null?at=i.TEXTURE0+G-1:at=et);let St=rt[at];St===void 0&&(St={type:void 0,texture:void 0},rt[at]=St),(St.type!==I||St.texture!==lt)&&(et!==at&&(i.activeTexture(at),et=at),i.bindTexture(I,lt||gt[I]),St.type=I,St.texture=lt)}function $(){let I=rt[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function oe(){try{i.texSubImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function F(){try{i.texSubImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function nt(){try{i.texStorage2D(...arguments)}catch(I){se("WebGLState:",I)}}function P(){try{i.texStorage3D(...arguments)}catch(I){se("WebGLState:",I)}}function v(){try{i.texImage2D(...arguments)}catch(I){se("WebGLState:",I)}}function k(){try{i.texImage3D(...arguments)}catch(I){se("WebGLState:",I)}}function Z(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function tt(I,lt){u[I]!==lt&&(i.pixelStorei(I,lt),u[I]=lt)}function ct(I){X.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),X.copy(I))}function dt(I){U.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),U.copy(I))}function st(I,lt){let at=h.get(lt);at===void 0&&(at=new WeakMap,h.set(lt,at));let St=at.get(I);St===void 0&&(St=i.getUniformBlockIndex(lt,I.name),i.uniformBlockBinding(lt,St,St),at.set(I,St))}function ut(I,lt,at){let At=h.get(lt).get(I);l[At]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,at),l[At]=at)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},et=null,rt={},p={},l={},m=new WeakMap,d=[],M=null,x=!1,f=null,y=null,S=null,_=null,w=null,b=null,g=null,E=new Ct(0,0,0),R=0,A=!1,L=null,D=null,B=null,T=null,O=null,X.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Mt,bindFramebuffer:vt,drawBuffers:Tt,useProgram:Pt,setBlending:Ht,setMaterial:zt,setFlipSided:Bt,setCullFace:Wt,setLineWidth:K,setPolygonOffset:It,setScissorTest:Ut,activeTexture:Kt,bindTexture:Zt,unbindTexture:$,compressedTexImage2D:he,compressedTexImage3D:ee,texImage2D:v,texImage3D:k,pixelStorei:tt,getParameter:Z,updateUBOMapping:st,uniformBlockBinding:ut,texStorage2D:nt,texStorage3D:P,texSubImage2D:oe,texSubImage3D:F,compressedTexSubImage2D:bt,compressedTexSubImage3D:yt,scissor:ct,viewport:dt,reset:Rt}}function d_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ot,c=new WeakMap,u=new Set,p,m=new WeakMap,d=new Set,M=new FinalizationRegistry(P=>d.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,v){return x?new OffscreenCanvas(P,v):Tr("canvas")}function y(P,v,k){let Z=1,tt=nt(P);if((tt.width>k||tt.height>k)&&(Z=k/Math.max(tt.width,tt.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(Z*tt.width),dt=Math.floor(Z*tt.height);p===void 0&&(p=f(ct,dt));let st=v?f(ct,dt):p;return st.width=ct,st.height=dt,st.getContext("2d").drawImage(P,0,0,ct,dt),te("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+dt+")."),st}else return"data"in P&&te("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function S(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,v,k,Z,tt,ct=!1){if(P!==null){if(i[P]!==void 0)return i[P];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt;Z&&(dt=t.get("EXT_texture_norm16"),dt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=v;if(v===i.RED&&(k===i.FLOAT&&(st=i.R32F),k===i.HALF_FLOAT&&(st=i.R16F),k===i.UNSIGNED_BYTE&&(st=i.R8),k===i.UNSIGNED_SHORT&&dt&&(st=dt.R16_EXT),k===i.SHORT&&dt&&(st=dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(st=i.R8UI),k===i.UNSIGNED_SHORT&&(st=i.R16UI),k===i.UNSIGNED_INT&&(st=i.R32UI),k===i.BYTE&&(st=i.R8I),k===i.SHORT&&(st=i.R16I),k===i.INT&&(st=i.R32I)),v===i.RG&&(k===i.FLOAT&&(st=i.RG32F),k===i.HALF_FLOAT&&(st=i.RG16F),k===i.UNSIGNED_BYTE&&(st=i.RG8),k===i.UNSIGNED_SHORT&&dt&&(st=dt.RG16_EXT),k===i.SHORT&&dt&&(st=dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(st=i.RG8UI),k===i.UNSIGNED_SHORT&&(st=i.RG16UI),k===i.UNSIGNED_INT&&(st=i.RG32UI),k===i.BYTE&&(st=i.RG8I),k===i.SHORT&&(st=i.RG16I),k===i.INT&&(st=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(st=i.RGB8UI),k===i.UNSIGNED_SHORT&&(st=i.RGB16UI),k===i.UNSIGNED_INT&&(st=i.RGB32UI),k===i.BYTE&&(st=i.RGB8I),k===i.SHORT&&(st=i.RGB16I),k===i.INT&&(st=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),k===i.UNSIGNED_INT&&(st=i.RGBA32UI),k===i.BYTE&&(st=i.RGBA8I),k===i.SHORT&&(st=i.RGBA16I),k===i.INT&&(st=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&dt&&(st=dt.RGB16_EXT),k===i.SHORT&&dt&&(st=dt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),v===i.RGBA){let ut=ct?Er:de.getTransfer(tt);k===i.FLOAT&&(st=i.RGBA32F),k===i.HALF_FLOAT&&(st=i.RGBA16F),k===i.UNSIGNED_BYTE&&(st=ut===Me?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&dt&&(st=dt.RGBA16_EXT),k===i.SHORT&&dt&&(st=dt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function g(P,v){let k;return P?v===null||v===Hn||v===cs?k=i.DEPTH24_STENCIL8:v===Ln?k=i.DEPTH32F_STENCIL8:v===Js&&(k=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hn||v===cs?k=i.DEPTH_COMPONENT24:v===Ln?k=i.DEPTH_COMPONENT32F:v===Js&&(k=i.DEPTH_COMPONENT16),k}function E(P,v){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ve&&P.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function R(P){let v=new WeakRef(P);n.get(P).__ref=v,d.add(v),M.register(P,v,v)}function A(P){let v=n.get(P).__ref;v!==void 0&&(d.delete(v),M.unregister(v))}function L(P){B(P.target)}function D(P){T(P.target)}function B(P){P.removeEventListener("dispose",L),A(P),G(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&u.delete(P)}function T(P){P.removeEventListener("dispose",D),A(P),V(P)}function O(){for(let P of d){let v=P.deref();v!==void 0&&(v.isRenderTarget===!0?T(v):B(v))}d.clear(),u.clear()}function G(P){let v=n.get(P);if(v.__webglInit===void 0)return;let k=P.source,Z=m.get(k);if(Z){let tt=Z[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&j(P),Object.keys(Z).length===0&&m.delete(k)}n.remove(P)}function j(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let k=P.source,Z=m.get(k);delete Z[v.__cacheKey],o.memory.textures--}function V(P){let v=n.get(P);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=P.depthTexture;if(k&&k.renderTarget===P&&B(k),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let ct=0;ct<v.__webglFramebuffer[tt].length;ct++)i.deleteFramebuffer(v.__webglFramebuffer[tt][ct]);else i.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[tt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Z=P.textures;for(let tt=0,ct=Z.length;tt<ct;tt++){let dt=n.get(Z[tt]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Z[tt])}n.remove(P)}let Q=0;function et(){Q=0}function rt(){return Q}function q(P){Q=P}function J(){let P=Q;return P>=s.maxTextures&&te("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,P}function X(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.mipmapsAutoUpdate),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function U(P,v){let k=n.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){let Z=P.image;if(Z===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(k,P,v);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function z(P,v){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){zt(k,P,v);return}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function gt(P,v){let k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){zt(k,P,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function pt(P,v){let k=n.get(P);if(P.version>0&&k.__version!==P.version){Bt(k,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Mt={[Fs]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},vt={[Ve]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Tt={[rd]:i.NEVER,[Kc]:i.ALWAYS,[od]:i.LESS,[qc]:i.LEQUAL,[ad]:i.EQUAL,[Qc]:i.GEQUAL,[ld]:i.GREATER,[cd]:i.NOTEQUAL};function Pt(P,v){if(v.type===Ln&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===gn||v.magFilter===Ha||v.magFilter===eo||v.magFilter===vi||v.minFilter===gn||v.minFilter===Ha||v.minFilter===eo||v.minFilter===vi)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Mt[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Mt[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Mt[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,vt[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,vt[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Tt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==eo&&v.minFilter!==vi||v.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function wt(P,v){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",L),R(v));let Z=v.source,tt=m.get(Z);tt===void 0&&(tt={},m.set(Z,tt));let ct=X(v);if(ct!==P.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),tt[ct].usedTimes++;let dt=tt[P.__cacheKey];dt!==void 0&&(tt[P.__cacheKey].usedTimes--,dt.usedTimes===0&&j(v)),P.__cacheKey=ct,P.__webglTexture=tt[ct].texture}return k}function Nt(P,v,k){return Math.floor(Math.floor(P/k)/v)}function Ht(P,v,k,Z){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,Z,v.data);else{ct.sort((I,lt)=>I.start-lt.start);let dt=0;for(let I=1;I<ct.length;I++){let lt=ct[dt],at=ct[I],St=lt.start+lt.count,At=Nt(at.start,v.width,4),Ft=Nt(lt.start,v.width,4);at.start<=St+1&&At===Ft&&Nt(at.start+at.count-1,v.width,4)===At?lt.count=Math.max(lt.count,at.start+at.count-lt.start):(++dt,ct[dt]=at)}ct.length=dt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let I=0,lt=ct.length;I<lt;I++){let at=ct[I],St=Math.floor(at.start/4),At=Math.ceil(at.count/4),Ft=St%v.width,W=Math.floor(St/v.width),C=At,Y=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,Ft,W,C,Y,k,Z,v.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function zt(P,v,k){let Z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=i.TEXTURE_3D);let tt=wt(P,v),ct=v.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+k);let dt=n.get(ct);if(ct.version!==dt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Y=de.getPrimaries(de.workingColorSpace),ht=v.colorSpace===bi?null:de.getPrimaries(v.colorSpace),ot=v.colorSpace===bi||Y===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ut=y(v.image,!1,s.maxTextureSize);ut=yt(v,ut);let Rt=r.convert(v.format,v.colorSpace),I=r.convert(v.type),lt=b(v.internalFormat,Rt,I,v.normalized,v.colorSpace,v.isVideoTexture);Pt(Z,v);let at,St=v.mipmaps,At=v.isVideoTexture!==!0,Ft=dt.__version===void 0||tt===!0,W=ct.dataReady,C=E(v,ut);if(v.isDepthTexture)lt=g(v.format===Si,v.type),Ft&&(At?e.texStorage2D(i.TEXTURE_2D,1,lt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,lt,ut.width,ut.height,0,Rt,I,null));else if(v.isDataTexture)if(St.length>0){At&&Ft&&e.texStorage2D(i.TEXTURE_2D,C,lt,St[0].width,St[0].height);for(let Y=0,ht=St.length;Y<ht;Y++)at=St[Y],At?W&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,Rt,I,at.data):e.texImage2D(i.TEXTURE_2D,Y,lt,at.width,at.height,0,Rt,I,at.data);v.generateMipmaps=!1}else At?(Ft&&e.texStorage2D(i.TEXTURE_2D,C,lt,ut.width,ut.height),W&&Ht(v,ut,Rt,I)):e.texImage2D(i.TEXTURE_2D,0,lt,ut.width,ut.height,0,Rt,I,ut.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){At&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,C,lt,St[0].width,St[0].height,ut.depth);for(let Y=0,ht=St.length;Y<ht;Y++)if(at=St[Y],v.format!==Wn)if(Rt!==null)if(At){if(W)if(v.layerUpdates.size>0){let ot=oh(at.width,at.height,v.format,v.type);for(let ft of v.layerUpdates){let Dt=at.data.subarray(ft*ot/at.data.BYTES_PER_ELEMENT,(ft+1)*ot/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ft,at.width,at.height,1,Rt,Dt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,at.width,at.height,ut.depth,Rt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,lt,at.width,at.height,ut.depth,0,at.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,at.width,at.height,ut.depth,Rt,I,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,lt,at.width,at.height,ut.depth,0,Rt,I,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{At&&Ft&&e.texStorage2D(i.TEXTURE_2D,C,lt,St[0].width,St[0].height);for(let Y=0,ht=St.length;Y<ht;Y++)at=St[Y],v.format!==Wn?Rt!==null?At?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,Rt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,lt,at.width,at.height,0,at.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?W&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,at.width,at.height,Rt,I,at.data):e.texImage2D(i.TEXTURE_2D,Y,lt,at.width,at.height,0,Rt,I,at.data)}else if(v.isDataArrayTexture)if(At){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,C,lt,ut.width,ut.height,ut.depth),W)if(v.layerUpdates.size>0){let Y=oh(ut.width,ut.height,v.format,v.type);for(let ht of v.layerUpdates){let ot=ut.data.subarray(ht*Y/ut.data.BYTES_PER_ELEMENT,(ht+1)*Y/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,ut.width,ut.height,1,Rt,I,ot)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Rt,I,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ut.width,ut.height,ut.depth,0,Rt,I,ut.data);else if(v.isData3DTexture)At?(Ft&&e.texStorage3D(i.TEXTURE_3D,C,lt,ut.width,ut.height,ut.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Rt,I,ut.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ut.width,ut.height,ut.depth,0,Rt,I,ut.data);else if(v.isFramebufferTexture){if(Ft)if(At)e.texStorage2D(i.TEXTURE_2D,C,lt,ut.width,ut.height);else{let Y=ut.width,ht=ut.height;for(let ot=0;ot<C;ot++)e.texImage2D(i.TEXTURE_2D,ot,lt,Y,ht,0,Rt,I,null),Y>>=1,ht>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),ut.parentNode!==Y){Y.appendChild(ut),u.add(v),Y.onpaint=ht=>{let ot=ht.changedElements;for(let ft of u)ot.includes(ft.image)&&(ft.needsUpdate=!0)},Y.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let ot=i.RGBA,ft=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,ft,Dt,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(At&&Ft){let Y=nt(St[0]);e.texStorage2D(i.TEXTURE_2D,C,lt,Y.width,Y.height)}for(let Y=0,ht=St.length;Y<ht;Y++)at=St[Y],At?W&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Rt,I,at):e.texImage2D(i.TEXTURE_2D,Y,lt,Rt,I,at);v.generateMipmaps=!1}else if(At){if(Ft){let Y=nt(ut);e.texStorage2D(i.TEXTURE_2D,C,lt,Y.width,Y.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,I,ut)}else e.texImage2D(i.TEXTURE_2D,0,lt,Rt,I,ut);S(v)&&v.mipmapsAutoUpdate===!0&&_(Z),dt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Bt(P,v,k){if(v.image.length!==6)return;let Z=wt(P,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);let ct=n.get(tt);if(tt.version!==ct.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);let dt=de.getPrimaries(de.workingColorSpace),st=v.colorSpace===bi?null:de.getPrimaries(v.colorSpace),ut=v.colorSpace===bi||dt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Rt=v.isCompressedTexture||v.image[0].isCompressedTexture,I=v.image[0]&&v.image[0].isDataTexture,lt=[];for(let ft=0;ft<6;ft++)!Rt&&!I?lt[ft]=y(v.image[ft],!0,s.maxCubemapSize):lt[ft]=I?v.image[ft].image:v.image[ft],lt[ft]=yt(v,lt[ft]);let at=lt[0],St=r.convert(v.format,v.colorSpace),At=r.convert(v.type),Ft=b(v.internalFormat,St,At,v.normalized,v.colorSpace),W=v.isVideoTexture!==!0,C=ct.__version===void 0||Z===!0,Y=tt.dataReady,ht=E(v,at);Pt(i.TEXTURE_CUBE_MAP,v);let ot;if(v.isDepthTexture){if(Ft=g(v.format===Si,v.type),C)if(W)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,at.width,at.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ft,at.width,at.height,0,St,At,null)}else if(Rt){W&&C&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ft,at.width,at.height);for(let ft=0;ft<6;ft++){ot=lt[ft].mipmaps;for(let Dt=0;Dt<ot.length;Dt++){let ie=ot[Dt];v.format!==Wn?St!==null?W?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,0,0,ie.width,ie.height,St,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,Ft,ie.width,ie.height,0,ie.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,0,0,ie.width,ie.height,St,At,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt,Ft,ie.width,ie.height,0,St,At,ie.data)}}}else{if(ot=v.mipmaps,W&&C){ot.length>0&&ht++;let ft=nt(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Ft,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(I){W?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,lt[ft].width,lt[ft].height,St,At,lt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ft,lt[ft].width,lt[ft].height,0,St,At,lt[ft].data);for(let Dt=0;Dt<ot.length;Dt++){let be=ot[Dt].image[ft].image;W?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,0,0,be.width,be.height,St,At,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,Ft,be.width,be.height,0,St,At,be.data)}}else{W?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,St,At,lt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ft,St,At,lt[ft]);for(let Dt=0;Dt<ot.length;Dt++){let ie=ot[Dt];W?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,0,0,St,At,ie.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Dt+1,Ft,St,At,ie.image[ft])}}}S(v)&&v.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ct.__version=tt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Wt(P,v,k,Z,tt,ct){let dt=r.convert(k.format,k.colorSpace),st=r.convert(k.type),ut=b(k.internalFormat,dt,st,k.normalized,k.colorSpace),Rt=n.get(v),I=n.get(k);if(I.__renderTarget=v,!Rt.__hasExternalTextures){let lt=Math.max(1,v.width>>ct),at=Math.max(1,v.height>>ct);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,ut,lt,at,v.depth,0,dt,st,null):e.texImage2D(tt,ct,ut,lt,at,0,dt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),F(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,tt,I.__webglTexture,0,oe(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,tt,I.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(P,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let Z=v.depthTexture,tt=Z&&Z.isDepthTexture?Z.type:null,ct=g(v.stencilBuffer,tt),dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;F(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(v),ct,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(v),ct,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ct,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,P)}else{let Z=v.textures;for(let tt=0;tt<Z.length;tt++){let ct=Z[tt],dt=r.convert(ct.format,ct.colorSpace),st=r.convert(ct.type),ut=b(ct.internalFormat,dt,st,ct.normalized,ct.colorSpace);F(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(v),ut,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(v),ut,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ut,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,v,k){let Z=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(v.depthTexture);tt.__renderTarget=v;let ct=Z?v.depthTexture.image[0]:v.depthTexture.image;(!tt.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),Z?pt(v.depthTexture,0):U(v.depthTexture,0);let dt=tt.__webglTexture,st=oe(v),ut=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Rt=v.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)F(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ut,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ut,dt,0);else if(v.depthTexture.format===Si)F(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ut,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ut,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(P){let v=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let Z=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",tt)};Z.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=Z}if(P.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let Z=0;Z<6;Z++)It(v.__webglFramebuffer[Z],P,Z);else P.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],P,0):It(v.__webglFramebuffer,P,0);else if(k){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=i.createRenderbuffer(),K(v.__webglDepthbuffer[Z],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),K(v.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,v,k){let Z=n.get(P);v!==void 0&&Wt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ut(P)}function Zt(P){let v=P.texture,k=n.get(P),Z=n.get(v);P.addEventListener("dispose",D),R(P);let tt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=v.version,o.memory.textures++),ct){k.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps.length>0){k.__webglFramebuffer[st]=[];for(let ut=0;ut<v.mipmaps.length;ut++)k.__webglFramebuffer[st][ut]=i.createFramebuffer()}else k.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)k.__webglFramebuffer[st]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(dt)for(let st=0,ut=tt.length;st<ut;st++){let Rt=n.get(tt[st]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&F(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let st=0;st<tt.length;st++){let ut=tt[st];k.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[st]);let Rt=r.convert(ut.format,ut.colorSpace),I=r.convert(ut.type),lt=b(ut.internalFormat,Rt,I,ut.normalized,ut.colorSpace,P.isXRRenderTarget===!0),at=oe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,k.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),K(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)Wt(k.__webglFramebuffer[st][ut],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ut);else Wt(k.__webglFramebuffer[st],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);S(v)?_(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let st=0,ut=tt.length;st<ut;st++){let Rt=tt[st],I=n.get(Rt),lt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,I.__webglTexture),Pt(lt,Rt),Wt(k.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+st,lt,0),S(Rt)&&_(lt)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Z.__webglTexture),Pt(st,v),v.mipmaps.length>0)for(let ut=0;ut<v.mipmaps.length;ut++)Wt(k.__webglFramebuffer[ut],P,v,i.COLOR_ATTACHMENT0,st,ut);else Wt(k.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,st,0);S(v)?_(st):v.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ut(P)}function $(P){let v=P.textures;for(let k=0,Z=v.length;k<Z;k++){let tt=v[k];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let ct=w(P),dt=n.get(tt).__webglTexture;e.bindTexture(ct,dt),_(ct),e.unbindTexture()}}}let he=[];function ee(P){if(P.samples>0){if(F(P)===!1){let v=P.textures,k=P.width,Z=P.height,tt=i.COLOR_BUFFER_BIT,ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(P),st=v.length>1;if(st)for(let Rt=0;Rt<v.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Rt=0;Rt<v.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Rt]);let I=n.get(v[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,tt,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&he.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Rt=0;Rt<v.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[Rt]);let I=n.get(v[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function oe(P){return Math.min(s.maxSamples,P.samples)}function F(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function bt(P){let v=o.render.frame;c.get(P)!==v&&(c.set(P,v),P.update())}function yt(P,v){let k=P.colorSpace,Z=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==wr&&k!==bi&&(de.getTransfer(k)===Me?(Z!==Wn||tt!==vn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",k)),v}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=et,this.getTextureUnits=rt,this.setTextureUnits=q,this.setTexture2D=U,this.setTexture2DArray=z,this.setTexture3D=gt,this.setTextureCube=pt,this.rebindTextures=Kt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=F,this.dispose=O}function f_(i,t){function e(n,s=bi){let r,o=de.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Ze)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Wn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===Ka||n===$a||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===oo||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return r.COMPRESSED_R11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===Sl||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===El||n===ao||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,p=null,m=null,d=null,M=typeof XRWebGLBinding<"u",x=new mh,f={},y=e.getContextAttributes(),S=null,_=null,w=[],b=[],g=new Ot,E=null,R=null,A=new hn;A.viewport=new Pe;let L=new hn;L.viewport=new Pe;let D=[A,L],B=new Oa,T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let U=w[X];return U===void 0&&(U=new Bs,w[X]=U),U.getTargetRaySpace()},this.getControllerGrip=function(X){let U=w[X];return U===void 0&&(U=new Bs,w[X]=U),U.getGripSpace()},this.getHand=function(X){let U=w[X];return U===void 0&&(U=new Bs,w[X]=U),U.getHandSpace()};function G(X){let U=b.indexOf(X.inputSource);if(U===-1)return;let z=w[U];z!==void 0&&(z.update(X.inputSource,X.frame,h||o),z.dispatchEvent({type:X.type,data:X.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",V);for(let X=0;X<w.length;X++){let U=b[X];U!==null&&(b[X]=null,w[X].disconnect(U))}T=null,O=null,x.reset();for(let X in f)delete f[X];if(t.setRenderTarget(S),m=null,p=null,u=null,s=null,_=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,gt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?Si:fi,gt=y.stencil?cs:Hn);let Mt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Le(p.textureWidth,p.textureHeight,{format:Wn,type:vn,depthTexture:new mi(p.textureWidth,p.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Le(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(X){for(let U=0;U<X.removed.length;U++){let z=X.removed[U],gt=b.indexOf(z);gt>=0&&(b[gt]=null,w[gt].disconnect(z))}for(let U=0;U<X.added.length;U++){let z=X.added[U],gt=b.indexOf(z);if(gt===-1){for(let Mt=0;Mt<w.length;Mt++)if(Mt>=b.length){b.push(z),gt=Mt;break}else if(b[Mt]===null){b[Mt]=z,gt=Mt;break}if(gt===-1)break}let pt=w[gt];pt&&pt.connect(z)}}function Q(X,U){U===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(U.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let U=X.near,z=X.far;x.texture!==null&&(x.depthNear>0&&(U=x.depthNear),x.depthFar>0&&(z=x.depthFar)),B.near=L.near=A.near=U,B.far=L.far=A.far=z,(T!==B.near||O!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),T=B.near,O=B.far),B.layers.mask=X.layers.mask|6,A.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let gt=X.parent,pt=B.cameras;Q(B,gt);for(let Mt=0;Mt<pt.length;Mt++)Q(pt[Mt],gt);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),et(X,B,gt)};function et(X,U,z){z===null?X.matrix.copy(U.matrixWorld):(X.matrix.copy(z.matrixWorld),X.matrix.invert(),X.matrix.multiply(U.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(U.projectionMatrix),X.projectionMatrixInverse.copy(U.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=da*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(X){return f[X]};let rt=null;function q(X,U){if(c=U.getViewerPose(h||o),d=U,c!==null){let z=c.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let gt=!1;z.length!==B.cameras.length&&(B.cameras.length=0,gt=!0);for(let Tt=0;Tt<z.length;Tt++){let Pt=z[Tt],wt=null;if(m!==null)wt=m.getViewport(Pt);else{let Ht=u.getViewSubImage(p,Pt);wt=Ht.viewport,Tt===0&&(t.setRenderTargetTextures(_,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(_))}let Nt=D[Tt];Nt===void 0&&(Nt=new hn,Nt.layers.enable(Tt),Nt.viewport=new Pe,D[Tt]=Nt),Nt.matrix.fromArray(Pt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Pt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(wt.x,wt.y,wt.width,wt.height),Tt===0&&(B.matrix.copy(Nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),gt===!0&&B.cameras.push(Nt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Tt=u.getDepthInformation(z[0]);Tt&&Tt.isValid&&Tt.texture&&x.init(Tt,s.renderState)}if(pt&&pt.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<z.length;Tt++){let Pt=z[Tt].camera;if(Pt){let wt=f[Pt];wt||(wt=new Br,f[Pt]=wt);let Nt=u.getCameraImage(Pt);wt.sourceTexture=Nt}}}}for(let z=0;z<w.length;z++){let gt=b[z],pt=w[z];gt!==null&&pt!==void 0&&pt.update(gt,U,h||o)}rt&&rt(X,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),d=null}let J=new Vd;J.setAnimationLoop(q),this.setAnimationLoop=function(X){rt=X},this.dispose=function(){}}},g_=new $t,qd=new re;qd.set(-1,0,0,0,1,0,0,0,1);function x_(i,t){function e(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,ih(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,y,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),u(x,f)):f.isMeshPhongMaterial?(r(x,f),c(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),p(x,f),f.isMeshPhysicalMaterial&&m(x,f,_)):f.isMeshMatcapMaterial?(r(x,f),d(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?l(x,f,y,S):f.isSpriteMaterial?h(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,e(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===Fe&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,e(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===Fe&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,e(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,e(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let y=t.get(f),S=y.envMap,_=y.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qd),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,y,S){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*y,x.scale.value=S*.5,f.map&&(x.map.value=f.map,e(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,e(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,e(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function p(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function m(x,f,y){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let y=t.get(f).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function o(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,S){let _=s[y.id];_===void 0&&(d(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function l(y){let S=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(y){let S=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,g=_.length;b<g;b++){let E=_[b];if(Array.isArray(E))for(let R=0,A=E.length;R<A;R++)c(E[R],b,R,w);else c(E,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,S,_,w){if(p(y,S,_,w)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let E=0;for(let R=0;R<g.length;R++){let A=g[R],L=M(A,!0);u(A,y.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function u(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function p(y,S,_,w){let b=y.value,g=S+"_"+_;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let E=w[g],R=!1;for(let A=0;A<b.length;A++)m(b[A],E,A)===!0&&(R=!0);return R}return m(b,w,g)}function m(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function d(y){let S=y.uniforms,_=0,w=16;for(let g=0,E=S.length;g<E;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let A=0,L=R.length;A<L;A++){let D=R[A],B=Array.isArray(D.value)?D.value:[D.value],T=Array.isArray(S[g])||Array.isArray(D.value),O=_;for(let j=0,V=B.length;j<V;j++){let Q=B[j],et=M(Q,T),rt=_%w,q=rt%et.boundary,J=rt+q;_+=q,J!==0&&w-J<et.storage&&(_+=w-J),j===0&&(O=_),_+=et.storage}let G=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new G((_-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function M(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):te("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(y){let S=y.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function M_(){return Kn===null&&(Kn=new Ur(__,16,16,zi,Ze),Kn.name="DFG_LUT",Kn.minFilter=gn,Kn.magFilter=gn,Kn.wrapS=Jn,Kn.wrapT=Jn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Cl=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=vn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let M=m,x=new Set([qa,ja,Ja]),f=new Set([vn,Hn,Js,cs,Za,Ya]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,g=[],E=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,B=null,T=null,O=null;this._outputColorSpace=qe;let G=0,j=0,V=null,Q=-1,et=null,rt=new Pe,q=new Pe,J=null,X=new Ct(0),U=0,z=e.width,gt=e.height,pt=1,Mt=null,vt=null,Tt=new Pe(0,0,z,gt),Pt=new Pe(0,0,z,gt),wt=!1,Nt=new Fi,Ht=new ga,zt=!1,Bt=!1,Wt=new $t,K=new H,It=new Pe,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Zt(){return V===null?pt:1}let $=n;function he(N,it){return e.getContext(N,it)}let ee,oe,F,bt,yt,nt,P,v,k,Z,tt,ct,dt,st,ut,Rt,I,lt,at,St,At,Ft,W;try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",ft,!1),$===null){let it="webgl2";if($=he(it,N),$===null)throw he(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}C()}catch(N){throw e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),se("WebGLRenderer: "+N.message),N}function C(){ee=new Px($),ee.init(),At=new f_($,ee),oe=new Mx($,ee,t,At),F=new u_($,ee),oe.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),B=$.createFramebuffer(),T=$.createFramebuffer(),O=$.createFramebuffer(),bt=new Fx($),yt=new Qy,nt=new d_($,ee,F,yt,oe,At,bt),P=new Ix(A),v=new Lm($),Ft=new yx($,v),k=new Ux($,v,bt,Ft),Z=new Lx($,k,v,Ft,bt),lt=new Dx($,oe,nt),ut=new vx(yt),tt=new qy(A,P,ee,oe,Ft,ut),ct=new x_(A,yt),dt=new $y,st=new r_(ee),I=new xx(A,P,F,Z,d,l),Rt=new h_(A,Z,oe),W=new y_($,bt,oe,F),at=new _x($,ee,bt),St=new Nx($,ee,bt),bt.programs=tt.programs,A.capabilities=oe,A.extensions=ee,A.properties=yt,A.renderLists=dt,A.shadowMap=Rt,A.state=F,A.info=bt}M!==vn&&(R=new Bx(M,e.width,e.height,a,s,r));let Y=new gh(A,$);this.xr=Y,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let N=ee.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=ee.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(N){N!==void 0&&(pt=N,this.setSize(z,gt,!1))},this.getSize=function(N){return N.set(z,gt)},this.setSize=function(N,it,_t=!0){if(Y.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}z=N,gt=it,e.width=Math.floor(N*pt),e.height=Math.floor(it*pt),_t===!0&&(e.style.width=N+"px",e.style.height=it+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,N,it)},this.getDrawingBufferSize=function(N){return N.set(z*pt,gt*pt).floor()},this.setDrawingBufferSize=function(N,it,_t){z=N,gt=it,pt=_t,e.width=Math.floor(N*_t),e.height=Math.floor(it*_t),this.setViewport(0,0,N,it)},this.setEffects=function(N){if(M===vn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let it=0;it<N.length;it++)if(N[it].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(rt)},this.getViewport=function(N){return N.copy(Tt)},this.setViewport=function(N,it,_t,mt){N.isVector4?Tt.set(N.x,N.y,N.z,N.w):Tt.set(N,it,_t,mt),F.viewport(rt.copy(Tt).multiplyScalar(Zt()).round())},this.getScissor=function(N){return N.copy(Pt)},this.setScissor=function(N,it,_t,mt){N.isVector4?Pt.set(N.x,N.y,N.z,N.w):Pt.set(N,it,_t,mt),F.scissor(q.copy(Pt).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(N){F.setScissorTest(wt=N)},this.setOpaqueSort=function(N){Mt=N},this.setTransparentSort=function(N){vt=N},this.getClearColor=function(N){return N.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(N=!0,it=!0,_t=!0){let mt=0;if(N){let xt=!1;if(V!==null){let kt=V.texture.format;xt=x.has(kt)}if(xt){let kt=V.texture.type,Xt=f.has(kt),Lt=I.getClearColor(),Gt=I.getClearAlpha(),qt=Lt.r,ae=Lt.g,me=Lt.b;Xt?(y[0]=qt,y[1]=ae,y[2]=me,y[3]=Gt,$.clearBufferuiv($.COLOR,0,y)):(S[0]=qt,S[1]=ae,S[2]=me,S[3]=Gt,$.clearBufferiv($.COLOR,0,S))}else mt|=$.COLOR_BUFFER_BIT}it&&(mt|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(mt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&$.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),D=N},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),I.dispose(),dt.dispose(),st.dispose(),nt.dispose(),yt.dispose(),P.dispose(),Z.dispose(),k.dispose(),Ft.dispose(),W.dispose(),tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Mn),Y.removeEventListener("sessionend",ii),pn.stop()};function ht(N){N.preventDefault(),th("WebGLRenderer: Context Lost."),L=!0}function ot(){th("WebGLRenderer: Context Restored."),L=!1;let N=bt.autoReset,it=Rt.enabled,_t=Rt.autoUpdate,mt=Rt.needsUpdate,xt=Rt.type;C(),bt.autoReset=N,Rt.enabled=it,Rt.autoUpdate=_t,Rt.needsUpdate=mt,Rt.type=xt}function ft(N){se("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Dt(N){let it=N.target;it.removeEventListener("dispose",Dt),ie(it)}function ie(N){be(N),yt.remove(N)}function be(N){let it=yt.get(N).programs;it!==void 0&&(it.forEach(function(_t){tt.releaseProgram(_t)}),N.isShaderMaterial&&tt.releaseShaderCache(N))}this.renderBufferDirect=function(N,it,_t,mt,xt,kt){it===null&&(it=Ut);let Xt=xt.isMesh&&xt.matrixWorld.determinantAffine()<0,Lt=Rp(N,it,_t,mt,xt);F.setMaterial(mt,Xt);let Gt=_t.index,qt=1;if(mt.wireframe===!0){if(Gt=k.getWireframeAttribute(_t),Gt===void 0)return;qt=2}let ae=_t.drawRange,me=_t.attributes.position,Jt=ae.start*qt,ge=(ae.start+ae.count)*qt;kt!==null&&(Jt=Math.max(Jt,kt.start*qt),ge=Math.min(ge,(kt.start+kt.count)*qt)),Gt!==null?(Jt=Math.max(Jt,0),ge=Math.min(ge,Gt.count)):me!=null&&(Jt=Math.max(Jt,0),ge=Math.min(ge,me.count));let Be=ge-Jt;if(Be<0||Be===1/0)return;Ft.setup(xt,mt,Lt,_t,Gt);let Te,we=at;if(Gt!==null&&(Te=v.get(Gt),we=St,we.setIndex(Te)),xt.isMesh)mt.wireframe===!0?(F.setLineWidth(mt.wireframeLinewidth*Zt()),we.setMode($.LINES)):we.setMode($.TRIANGLES);else if(xt.isLine){let on=mt.linewidth;on===void 0&&(on=1),F.setLineWidth(on*Zt()),xt.isLineSegments?we.setMode($.LINES):xt.isLineLoop?we.setMode($.LINE_LOOP):we.setMode($.LINE_STRIP)}else xt.isPoints?we.setMode($.POINTS):xt.isSprite&&we.setMode($.TRIANGLES);if(xt.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))we.renderMultiDraw(xt._multiDrawStarts,xt._multiDrawCounts,xt._multiDrawCount);else{let on=xt._multiDrawStarts,jt=xt._multiDrawCounts,mn=xt._multiDrawCount,ve=Gt?v.get(Gt).bytesPerElement:1,ji=yt.get(mt).currentProgram.getUniforms();for(let an=0;an<mn;an++)ji.setValue($,"_gl_DrawID",an),we.render(on[an]/ve,jt[an])}else if(xt.isInstancedMesh)we.renderInstances(Jt,Be,xt.count);else if(_t.isInstancedBufferGeometry){let on=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,jt=Math.min(_t.instanceCount,on);we.renderInstances(Jt,Be,jt)}else we.render(Jt,Be)};function In(N,it,_t,mt){D!==null&&N.isNodeMaterial&&D.setObject(mt,N),zt===!0&&ut.setState(N,_t,!1),N.transparent===!0&&N.side===Se&&N.forceSinglePass===!1?(N.side=Fe,N.needsUpdate=!0,ur(N,it,mt),N.side=Vi,N.needsUpdate=!0,ur(N,it,mt),N.side=Se):ur(N,it,mt)}this.compile=function(N,it,_t=null){_t===null&&(_t=N),D!==null&&D.renderStart(N,it,_t),b=st.get(_t),b.init(it),E.push(b),_t.traverseVisible(function(xt){xt.isLight&&xt.layers.test(it.layers)&&(b.pushLight(xt),xt.castShadow&&b.pushShadow(xt))}),N!==_t&&N.traverseVisible(function(xt){xt.isLight&&xt.layers.test(it.layers)&&(b.pushLight(xt),xt.castShadow&&b.pushShadow(xt))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Bt=this.localClippingEnabled,zt=ut.init(this.clippingPlanes,Bt),zt===!0&&ut.setGlobalState(this.clippingPlanes,it),D!==null&&Rt.render(b.state.shadowsArray,_t,it);let mt=new Set;return N.traverse(function(xt){if(!(xt.isMesh||xt.isPoints||xt.isLine||xt.isSprite))return;let kt=xt.material;if(kt)if(Array.isArray(kt))for(let Xt=0;Xt<kt.length;Xt++){let Lt=kt[Xt];In(Lt,_t,it,xt),mt.add(Lt)}else In(kt,_t,it,xt),mt.add(kt)}),b=E.pop(),D!==null&&D.renderEnd(),mt},this.compileAsync=function(N,it,_t=null){let mt=this.compile(N,it,_t);return new Promise(xt=>{function kt(){if(mt.forEach(function(Xt){let Gt=yt.get(Xt).currentProgram;(Gt===void 0||Gt.isReady())&&mt.delete(Xt)}),mt.size===0){xt(N);return}setTimeout(kt,10)}ee.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Ue=null;function De(N){Ue&&Ue(N)}function Mn(){pn.stop()}function ii(){pn.start()}let pn=new Vd;pn.setAnimationLoop(De),typeof self<"u"&&pn.setContext(self),this.setAnimationLoop=function(N){Ue=N,Y.setAnimationLoop(N),N===null?pn.stop():pn.start()},Y.addEventListener("sessionstart",Mn),Y.addEventListener("sessionend",ii),this.render=function(N,it){if(it!==void 0&&it.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(N,it);let _t=Y.enabled===!0&&Y.isPresenting===!0,mt=R!==null&&(V===null||_t)&&R.begin(A,V);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(it),it=Y.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,it,V),b=st.get(N,E.length),b.init(it),b.state.textureUnits=nt.getTextureUnits(),E.push(b),Wt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Ht.setFromArrayCamera(it):Nt.setFromProjectionMatrix(Wt,Un,it.reversedDepth),Bt=this.localClippingEnabled,zt=ut.init(this.clippingPlanes,Bt),w=dt.get(N,g.length),w.init(),g.push(w),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let Xt=A.xr.getDepthSensingMesh();Xt!==null&&Xi(Xt,it,-1/0,A.sortObjects)}Xi(N,it,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Mt,vt),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&I.addToRenderList(w,N),this.info.autoReset===!0&&this.info.reset(),zt===!0&&ut.beginShadows();let xt=b.state.shadowsArray;if(Rt.render(xt,N,it),zt===!0&&ut.endShadows(),(mt&&R.hasRenderPass())===!1){let Xt=w.opaque,Lt=w.transmissive;if(b.setupLights(),it.isArrayCamera){let Gt=it.cameras;if(Lt.length>0)for(let qt=0,ae=Gt.length;qt<ae;qt++){let me=Gt[qt];si(Xt,Lt,N,me)}Kt&&I.render(N);for(let qt=0,ae=Gt.length;qt<ae;qt++){let me=Gt[qt];xs(w,N,me,me.viewport)}}else Lt.length>0&&si(Xt,Lt,N,it),Kt&&I.render(N),xs(w,N,it)}V!==null&&j===0&&(nt.updateMultisampleRenderTarget(V),nt.updateRenderTargetMipmap(V)),mt&&R.end(A),N.isScene===!0&&N.onAfterRender(A,N,it),Ft.resetDefaultState(),Q=-1,et=null,E.pop(),E.length>0?(b=E[E.length-1],nt.setTextureUnits(b.state.textureUnits),zt===!0&&ut.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function Xi(N,it,_t,mt){if(N.visible===!1)return;if(N.layers.test(it.layers)){if(N.isGroup)_t=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(it);else if(N.isLight)b.pushLight(N),N.castShadow&&b.pushShadow(N);else if(N.isSprite){let Xt=it.isArrayCamera?Ht:Nt;if(!N.frustumCulled||N.intersectsFrustum(Xt)){mt&&It.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Wt);let Lt=Z.update(N),Gt=N.material;Gt.visible&&w.push(N,Lt,Gt,_t,It.z,null,it)}}else if(N.isMesh||N.isLine||N.isPoints){let Xt=it.isArrayCamera?Ht:Nt;if(!N.frustumCulled||N.intersectsFrustum(Xt)){let Lt=Z.update(N),Gt=N.material;if(mt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),It.copy(N.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),It.copy(Lt.boundingSphere.center)),It.applyMatrix4(N.matrixWorld).applyMatrix4(Wt)),Array.isArray(Gt)){let qt=Lt.groups;for(let ae=0,me=qt.length;ae<me;ae++){let Jt=qt[ae],ge=Gt[Jt.materialIndex];ge&&ge.visible&&w.push(N,Lt,ge,_t,It.z,Jt,it)}}else Gt.visible&&w.push(N,Lt,Gt,_t,It.z,null,it)}}}let kt=N.children;for(let Xt=0,Lt=kt.length;Xt<Lt;Xt++)Xi(kt[Xt],it,_t,mt)}function xs(N,it,_t,mt){let{opaque:xt,transmissive:kt,transparent:Xt}=N;b.setupLightsView(_t),zt===!0&&ut.setGlobalState(A.clippingPlanes,_t),mt&&F.viewport(rt.copy(mt)),xt.length>0&&Ji(xt,it,_t),kt.length>0&&Ji(kt,it,_t),Xt.length>0&&Ji(Xt,it,_t),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function si(N,it,_t,mt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[mt.id]===void 0){let Jt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[mt.id]=new Le(1,1,{generateMipmaps:!0,type:Jt?Ze:vn,minFilter:vi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let kt=b.state.transmissionRenderTarget[mt.id],Xt=mt.viewport||rt;kt.setSize(Xt.z*A.transmissionResolutionScale,Xt.w*A.transmissionResolutionScale);let Lt=A.getRenderTarget(),Gt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(kt),A.getClearColor(X),U=A.getClearAlpha(),U<1&&A.setClearColor(16777215,.5),A.clear(),Kt&&I.render(_t);let ae=A.toneMapping;A.toneMapping=Qn;let me=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),b.setupLightsView(mt),zt===!0&&ut.setGlobalState(A.clippingPlanes,mt),Ji(N,_t,mt),nt.updateMultisampleRenderTarget(kt),nt.updateRenderTargetMipmap(kt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let ge=0,Be=it.length;ge<Be;ge++){let Te=it[ge],{object:we,geometry:on,material:jt,group:mn}=Te;if(jt.side===Se&&we.layers.test(mt.layers)){let ve=jt.side;jt.side=Fe,jt.needsUpdate=!0,hr(we,_t,mt,on,jt,mn),jt.side=ve,jt.needsUpdate=!0,Jt=!0}}Jt===!0&&(nt.updateMultisampleRenderTarget(kt),nt.updateRenderTargetMipmap(kt))}A.setRenderTarget(Lt,Gt,qt),A.setClearColor(X,U),me!==void 0&&(mt.viewport=me),A.toneMapping=ae}function Ji(N,it,_t){let mt=it.isScene===!0?it.overrideMaterial:null;for(let xt=0,kt=N.length;xt<kt;xt++){let Xt=N[xt],{object:Lt,geometry:Gt,group:qt}=Xt,ae=Xt.material;ae.allowOverride===!0&&mt!==null&&(ae=mt),Lt.layers.test(_t.layers)&&hr(Lt,it,_t,Gt,ae,qt)}}function hr(N,it,_t,mt,xt,kt){D!==null&&xt.isNodeMaterial&&D.setObject(N,xt),N.onBeforeRender(A,it,_t,mt,xt,kt),N.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),xt.onBeforeRender(A,it,_t,mt,N,kt),xt.transparent===!0&&xt.side===Se&&xt.forceSinglePass===!1?(xt.side=Fe,xt.needsUpdate=!0,A.renderBufferDirect(_t,it,mt,xt,N,kt),xt.side=Vi,xt.needsUpdate=!0,A.renderBufferDirect(_t,it,mt,xt,N,kt),xt.side=Se):A.renderBufferDirect(_t,it,mt,xt,N,kt),N.onAfterRender(A,it,_t,mt,xt,kt)}function Xh(N){let it=0;for(let _t of N)_t.texture!==null&&it++;return it}function ur(N,it,_t){it.isScene!==!0&&(it=Ut);let mt=yt.get(N),xt=b.state.lights,kt=b.state.shadowsArray,Xt=xt.state.version,Lt=tt.getParameters(N,xt.state,kt,it,_t,b.state.lightProbeGridArray),Gt=tt.getProgramCacheKey(Lt),qt=mt.programs;mt.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?it.environment:null,mt.fog=it.fog;let ae=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;mt.envMap=P.get(N.envMap||mt.environment,ae),mt.envMapRotation=mt.environment!==null&&N.envMap===null?it.environmentRotation:N.envMapRotation,qt===void 0&&(N.addEventListener("dispose",Dt),qt=new Map,mt.programs=qt,mt.programVariants=new Map);let me=qt.get(Gt);if(me!==void 0){if(mt.currentProgram===me&&mt.lightsStateVersion===Xt)return jh(N,Lt),me}else Lt.uniforms=tt.getUniforms(N),D!==null&&N.isNodeMaterial&&D.build(N,_t,Lt),N.onBeforeCompile(Lt,A),me=tt.acquireProgram(Lt,Gt),qt.set(Gt,me),mt.uniforms=Lt.uniforms;let Jt=mt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Jt.clippingPlanes=ut.uniform),jh(N,Lt),mt.needsLights=Ip(N),mt.lightsStateVersion=Xt,mt.needsLights&&(Jt.ambientLightColor.value=xt.state.ambient,Jt.lightProbe.value=xt.state.probe,Jt.sunLights.value=xt.state.sun,Jt.sunLightShadows.value=xt.state.sunShadow,Jt.directionalLights.value=xt.state.directional,Jt.directionalLightShadows.value=xt.state.directionalShadow,Jt.spotLights.value=xt.state.spot,Jt.spotLightShadows.value=xt.state.spotShadow,Jt.rectAreaLights.value=xt.state.rectArea,Jt.ltc_1.value=xt.state.rectAreaLTC1,Jt.ltc_2.value=xt.state.rectAreaLTC2,Jt.pointLights.value=xt.state.point,Jt.pointLightShadows.value=xt.state.pointShadow,Jt.hemisphereLights.value=xt.state.hemi,Jt.sunShadowMatrix.value=xt.state.sunShadowMatrix,Jt.sunShadowCascade.value=xt.state.sunShadowCascade,Jt.directionalShadowMatrix.value=xt.state.directionalShadowMatrix,Jt.spotLightMatrix.value=xt.state.spotLightMatrix,Jt.spotLightMap.value=xt.state.spotLightMap,Jt.pointShadowMatrix.value=xt.state.pointShadowMatrix),mt.numLightProbeGrids=Xh(b.state.lightProbeGridArray),mt.currentProgram=me,mt.uniformsList=null,me}function Ap(N,it,_t,mt,xt){let kt=yt.get(N),Xt=kt.currentProgram.id+","+mt+","+xt,Lt=kt.programVariants.get(Xt);return Lt===void 0?(Lt=ur(N,it,_t),kt.programVariants.set(Xt,Lt)):(kt.currentProgram=Lt,kt.uniformsList=null,kt.outputColorSpace=mt,kt.toneMapping=xt),Lt}function Jh(N){if(N.uniformsList===null){let it=N.currentProgram.getUniforms();N.uniformsList=qs.seqWithValue(it.seq,N.uniforms)}return N.uniformsList}function jh(N,it){let _t=yt.get(N);_t.outputColorSpace=it.outputColorSpace,_t.batching=it.batching,_t.batchingColor=it.batchingColor,_t.instancing=it.instancing,_t.instancingColor=it.instancingColor,_t.instancingMorph=it.instancingMorph,_t.skinning=it.skinning,_t.morphTargets=it.morphTargets,_t.morphNormals=it.morphNormals,_t.morphColors=it.morphColors,_t.morphTargetsCount=it.morphTargetsCount,_t.numClippingPlanes=it.numClippingPlanes,_t.numIntersection=it.numClipIntersection,_t.vertexAlphas=it.vertexAlphas,_t.vertexTangents=it.vertexTangents,_t.toneMapping=it.toneMapping}function Rp(N,it,_t,mt,xt){it.isScene!==!0&&(it=Ut),nt.resetTextureUnits();let kt=it.fog,Xt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?it.environment:null,Lt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:de.workingColorSpace,Gt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,qt=P.get(mt.envMap||Xt,Gt),ae=mt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,me=!!_t.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Jt=!!_t.morphAttributes.position,ge=!!_t.morphAttributes.normal,Be=!!_t.morphAttributes.color,Te=Qn;mt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Te=A.toneMapping);let we=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,on=we!==void 0?we.length:0,jt=yt.get(mt),mn=b.state.lights;if(zt===!0&&(Bt===!0||N!==et)){let Ne=N===et&&mt.id===Q;ut.setState(mt,N,Ne)}let ve=!1,ji=!1;mt.version===jt.__version?jt.needsLights&&jt.lightsStateVersion!==mn.state.version||xt.isBatchedMesh&&jt.batching===!1||!xt.isBatchedMesh&&jt.batching===!0||xt.isBatchedMesh&&jt.batchingColor===!0&&xt._colorsTexture===null||xt.isBatchedMesh&&jt.batchingColor===!1&&xt._colorsTexture!==null||xt.isInstancedMesh&&jt.instancing===!1||!xt.isInstancedMesh&&jt.instancing===!0||xt.isSkinnedMesh&&jt.skinning===!1||!xt.isSkinnedMesh&&jt.skinning===!0||xt.isInstancedMesh&&jt.instancingColor===!0&&xt.instanceColor===null||xt.isInstancedMesh&&jt.instancingColor===!1&&xt.instanceColor!==null||xt.isInstancedMesh&&jt.instancingMorph===!0&&xt.morphTexture===null||xt.isInstancedMesh&&jt.instancingMorph===!1&&xt.morphTexture!==null||jt.envMap!==qt||mt.fog===!0&&jt.fog!==kt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==ut.numPlanes||jt.numIntersection!==ut.numIntersection)||jt.vertexAlphas!==ae||jt.vertexTangents!==me||jt.morphTargets!==Jt||jt.morphNormals!==ge||jt.morphColors!==Be||jt.morphTargetsCount!==on||jt.numLightProbeGrids!==Xh(b.state.lightProbeGridArray)?ve=!0:(jt.outputColorSpace!==Lt||jt.toneMapping!==Te)&&(ji=!0):(ve=!0,jt.__version=mt.version);let an=jt.currentProgram;(ve===!0||ji===!0)&&(an=ji===!0?Ap(mt,it,xt,Lt,Te):ur(mt,it,xt),D&&mt.isNodeMaterial&&D.onUpdateProgram(mt,an,jt));let Ro=!1,Ai=!1,qi=!1,ye=an.getUniforms(),tn=jt.uniforms;if(F.useProgram(an.program)&&(Ro=!0,Ai=!0,qi=!0),mt.id!==Q&&(Q=mt.id,Ai=!0),Ro||et!==N){F.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),ye.setValue($,"projectionMatrix",N.projectionMatrix),ye.setValue($,"viewMatrix",N.matrixWorldInverse);let Je=ye.map.cameraPosition;Je!==void 0&&Je.setValue($,K.setFromMatrixPosition(N.matrixWorld)),oe.logarithmicDepthBuffer&&ye.setValue($,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&ye.setValue($,"isOrthographic",N.isOrthographicCamera===!0),et!==N&&(et=N,Ai=!0,qi=!0)}if(jt.needsLights&&(mn.state.sunShadowMap.length>0&&ye.setValue($,"sunShadowMap",mn.state.sunShadowMap,nt),mn.state.directionalShadowMap.length>0&&ye.setValue($,"directionalShadowMap",mn.state.directionalShadowMap,nt),mn.state.spotShadowMap.length>0&&ye.setValue($,"spotShadowMap",mn.state.spotShadowMap,nt),mn.state.pointShadowMap.length>0&&ye.setValue($,"pointShadowMap",mn.state.pointShadowMap,nt)),xt.isSkinnedMesh){ye.setOptional($,xt,"bindMatrix"),ye.setOptional($,xt,"bindMatrixInverse");let Ne=xt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ye.setValue($,"boneTexture",Ne.boneTexture,nt))}xt.isBatchedMesh&&(ye.setOptional($,xt,"batchingTexture"),ye.setValue($,"batchingTexture",xt._matricesTexture,nt),ye.setOptional($,xt,"batchingIdTexture"),ye.setValue($,"batchingIdTexture",xt._indirectTexture,nt),ye.setOptional($,xt,"batchingColorTexture"),xt._colorsTexture!==null&&ye.setValue($,"batchingColorTexture",xt._colorsTexture,nt));let kn=_t.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&lt.update(xt,_t,an),(Ai||jt.receiveShadow!==xt.receiveShadow)&&(jt.receiveShadow=xt.receiveShadow,ye.setValue($,"receiveShadow",xt.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&it.environment!==null&&(tn.envMapIntensity.value=it.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=M_()),Ai){if(ye.setValue($,"toneMappingExposure",A.toneMappingExposure),jt.needsLights&&Cp(tn,qi),kt&&mt.fog===!0&&ct.refreshFogUniforms(tn,kt),ct.refreshMaterialUniforms(tn,mt,pt,gt,b.state.transmissionRenderTarget[N.id]),jt.needsLights&&jt.numLightProbeGrids>0){let Ne=_,Je=0;for(let ri of b.state.lightProbeGridArray)ri.texture!==null&&(Ne.textures[Je]=ri.texture,Ne.min[Je]=ri.boundingBox.min,Ne.max[Je]=ri.boundingBox.max,Ne.resolution[Je]=ri.resolution,Je++);for(let ri in Ne)Ne[ri].length=Je;tn.probesSH.value=Ne.textures,tn.probesMin.value=Ne.min,tn.probesMax.value=Ne.max,tn.probesResolution.value=Ne.resolution}qs.upload($,Jh(jt),tn,nt)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(qs.upload($,Jh(jt),tn,nt),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&ye.setValue($,"center",xt.center),ye.setValue($,"modelViewMatrix",xt.modelViewMatrix),ye.setValue($,"normalMatrix",xt.normalMatrix),ye.setValue($,"modelMatrix",xt.matrixWorld),mt.uniformsGroups!==void 0){let Ne=mt.uniformsGroups;for(let Je=0,ri=Ne.length;Je<ri;Je++){let Qh=Ne[Je];W.update(Qh,an),W.bind(Qh,an)}}return an}function Cp(N,it){N.ambientLightColor.needsUpdate=it,N.lightProbe.needsUpdate=it,N.sunLights.needsUpdate=it,N.sunLightShadows.needsUpdate=it,N.directionalLights.needsUpdate=it,N.directionalLightShadows.needsUpdate=it,N.pointLights.needsUpdate=it,N.pointLightShadows.needsUpdate=it,N.spotLights.needsUpdate=it,N.spotLightShadows.needsUpdate=it,N.rectAreaLights.needsUpdate=it,N.hemisphereLights.needsUpdate=it}function Ip(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(N,it,_t){let mt=yt.get(N);mt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),yt.get(N.texture).__webglTexture=it,yt.get(N.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:_t,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,it){let _t=yt.get(N);_t.__webglFramebuffer=it,_t.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(N,it=0,_t=0){V=N,G=it,j=_t;let mt=null,xt=!1,kt=!1;if(N){let Lt=yt.get(N);if(Lt.__useDefaultFramebuffer!==void 0){F.bindFramebuffer($.FRAMEBUFFER,Lt.__webglFramebuffer),rt.copy(N.viewport),q.copy(N.scissor),J=N.scissorTest,F.viewport(rt),F.scissor(q),F.setScissorTest(J),Q=-1;return}else if(Lt.__webglFramebuffer===void 0)nt.setupRenderTarget(N);else if(Lt.__hasExternalTextures)nt.rebindTextures(N,yt.get(N.texture).__webglTexture,yt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ae=N.depthTexture;if(Lt.__boundDepthTexture!==ae){if(ae!==null&&yt.has(ae)&&(N.width!==ae.image.width||N.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(N)}}let Gt=N.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(kt=!0);let qt=yt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?mt=qt[it][_t]:mt=qt[it],xt=!0):N.samples>0&&nt.useMultisampledRTT(N)===!1?mt=yt.get(N).__webglMultisampledFramebuffer:Array.isArray(qt)?mt=qt[_t]:mt=qt,rt.copy(N.viewport),q.copy(N.scissor),J=N.scissorTest}else rt.copy(Tt).multiplyScalar(pt).floor(),q.copy(Pt).multiplyScalar(pt).floor(),J=wt;if(_t!==0&&(mt=B),F.bindFramebuffer($.FRAMEBUFFER,mt)&&F.drawBuffers(N,mt),F.viewport(rt),F.scissor(q),F.setScissorTest(J),xt){let Lt=yt.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt.__webglTexture,_t)}else if(kt){let Lt=it;for(let Gt=0;Gt<N.textures.length;Gt++){let qt=yt.get(N.textures[Gt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,_t,Lt)}}else if(N!==null&&_t!==0){let Lt=yt.get(N.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Lt.__webglTexture,_t)}Q=-1};function qh(N){let it=yt.get(N);return(it.__readFormat!==N.format||it.__readType!==N.type)&&(it.__readFormat=N.format,it.__readType=N.type,it.__formatReadable=oe.textureFormatReadable(N.format),it.__typeReadable=oe.textureTypeReadable(N.type)),it}this.readRenderTargetPixels=function(N,it,_t,mt,xt,kt,Xt,Lt=0){if(!(N&&N.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=yt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Xt!==void 0&&(Gt=Gt[Xt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt){F.bindFramebuffer($.FRAMEBUFFER,Gt);try{let qt=N.textures[Lt],ae=qt.format,me=qt.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Lt);let Jt=qh(qt);if(Jt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=N.width-mt&&_t>=0&&_t<=N.height-xt&&$.readPixels(it,_t,mt,xt,At.convert(ae),At.convert(me),kt)}finally{let qt=V!==null?yt.get(V).__webglFramebuffer:null;F.bindFramebuffer($.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(N,it,_t,mt,xt,kt,Xt,Lt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=yt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Xt!==void 0&&(Gt=Gt[Xt],Array.isArray(Gt)&&(Gt=Gt[0])),Gt)if(it>=0&&it<=N.width-mt&&_t>=0&&_t<=N.height-xt){F.bindFramebuffer($.FRAMEBUFFER,Gt);let qt=N.textures[Lt],ae=qt.format,me=qt.type;N.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Lt);let Jt=qh(qt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ge),$.bufferData($.PIXEL_PACK_BUFFER,kt.byteLength,$.STREAM_READ),$.readPixels(it,_t,mt,xt,At.convert(ae),At.convert(me),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Be=V!==null?yt.get(V).__webglFramebuffer:null;F.bindFramebuffer($.FRAMEBUFFER,Be);let Te=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await fd($,Te,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ge),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,kt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(ge),$.deleteSync(Te),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,it=null,_t=0){let mt=Math.pow(2,-_t),xt=Math.floor(N.image.width*mt),kt=Math.floor(N.image.height*mt),Xt=it!==null?it.x:0,Lt=it!==null?it.y:0;nt.setTexture2D(N,0),$.copyTexSubImage2D($.TEXTURE_2D,_t,0,0,Xt,Lt,xt,kt),F.unbindTexture()},this.copyTextureToTexture=function(N,it,_t=null,mt=null,xt=0,kt=0){let Xt,Lt,Gt,qt,ae,me,Jt,ge,Be,Te=N.isCompressedTexture?N.mipmaps[kt]:N.image;if(_t!==null)Xt=_t.max.x-_t.min.x,Lt=_t.max.y-_t.min.y,Gt=_t.isBox3?_t.max.z-_t.min.z:1,qt=_t.min.x,ae=_t.min.y,me=_t.isBox3?_t.min.z:0;else{let ye=Math.pow(2,-xt);Xt=Math.floor(Te.width*ye),Lt=Math.floor(Te.height*ye),N.isDataArrayTexture?Gt=Te.depth:N.isData3DTexture?Gt=Math.floor(Te.depth*ye):Gt=1,qt=0,ae=0,me=0}mt!==null?(Jt=mt.x,ge=mt.y,Be=mt.z):(Jt=0,ge=0,Be=0);let we=At.convert(it.format),on=At.convert(it.type),jt;it.isData3DTexture?(nt.setTexture3D(it,0),jt=$.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(nt.setTexture2DArray(it,0),jt=$.TEXTURE_2D_ARRAY):(nt.setTexture2D(it,0),jt=$.TEXTURE_2D),F.activeTexture($.TEXTURE0),F.pixelStorei($.UNPACK_FLIP_Y_WEBGL,it.flipY),F.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),F.pixelStorei($.UNPACK_ALIGNMENT,it.unpackAlignment);let mn=F.getParameter($.UNPACK_ROW_LENGTH),ve=F.getParameter($.UNPACK_IMAGE_HEIGHT),ji=F.getParameter($.UNPACK_SKIP_PIXELS),an=F.getParameter($.UNPACK_SKIP_ROWS),Ro=F.getParameter($.UNPACK_SKIP_IMAGES);F.pixelStorei($.UNPACK_ROW_LENGTH,Te.width),F.pixelStorei($.UNPACK_IMAGE_HEIGHT,Te.height),F.pixelStorei($.UNPACK_SKIP_PIXELS,qt),F.pixelStorei($.UNPACK_SKIP_ROWS,ae),F.pixelStorei($.UNPACK_SKIP_IMAGES,me);let Ai=N.isDataArrayTexture||N.isData3DTexture,qi=it.isDataArrayTexture||it.isData3DTexture;if(N.isDepthTexture){let ye=yt.get(N),tn=yt.get(it),kn=yt.get(ye.__renderTarget),Ne=yt.get(tn.__renderTarget);F.bindFramebuffer($.READ_FRAMEBUFFER,kn.__webglFramebuffer),F.bindFramebuffer($.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Je=0;Je<Gt;Je++)Ai&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,xt,me+Je),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,yt.get(it).__webglTexture,kt,Be+Je)),$.blitFramebuffer(qt,ae,qt+Xt,ae+Lt,Jt,ge,Jt+Xt,ge+Lt,$.DEPTH_BUFFER_BIT,$.NEAREST);F.bindFramebuffer($.READ_FRAMEBUFFER,null),F.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(xt!==0||N.isRenderTargetTexture||yt.has(N)){let ye=yt.get(N),tn=yt.get(it);F.bindFramebuffer($.READ_FRAMEBUFFER,T),F.bindFramebuffer($.DRAW_FRAMEBUFFER,O);for(let kn=0;kn<Gt;kn++)Ai?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ye.__webglTexture,xt,me+kn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ye.__webglTexture,xt),qi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,tn.__webglTexture,kt,Be+kn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,tn.__webglTexture,kt),xt!==0?$.blitFramebuffer(qt,ae,qt+Xt,ae+Lt,Jt,ge,Jt+Xt,ge+Lt,$.COLOR_BUFFER_BIT,$.NEAREST):qi?$.copyTexSubImage3D(jt,kt,Jt,ge,Be+kn,qt,ae,Xt,Lt):$.copyTexSubImage2D(jt,kt,Jt,ge,qt,ae,Xt,Lt);F.bindFramebuffer($.READ_FRAMEBUFFER,null),F.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else qi?N.isDataTexture||N.isData3DTexture?$.texSubImage3D(jt,kt,Jt,ge,Be,Xt,Lt,Gt,we,on,Te.data):it.isCompressedArrayTexture?$.compressedTexSubImage3D(jt,kt,Jt,ge,Be,Xt,Lt,Gt,we,Te.data):$.texSubImage3D(jt,kt,Jt,ge,Be,Xt,Lt,Gt,we,on,Te):N.isDataTexture?$.texSubImage2D($.TEXTURE_2D,kt,Jt,ge,Xt,Lt,we,on,Te.data):N.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,kt,Jt,ge,Te.width,Te.height,we,Te.data):$.texSubImage2D($.TEXTURE_2D,kt,Jt,ge,Xt,Lt,we,on,Te);F.pixelStorei($.UNPACK_ROW_LENGTH,mn),F.pixelStorei($.UNPACK_IMAGE_HEIGHT,ve),F.pixelStorei($.UNPACK_SKIP_PIXELS,ji),F.pixelStorei($.UNPACK_SKIP_ROWS,an),F.pixelStorei($.UNPACK_SKIP_IMAGES,Ro),kt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&$.generateMipmap(jt),F.unbindTexture()},this.initRenderTarget=function(N){yt.get(N).__webglFramebuffer===void 0&&nt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?nt.setTextureCube(N,0):N.isData3DTexture?nt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?nt.setTexture2DArray(N,0):nt.setTexture2D(N,0),F.unbindTexture()},this.resetState=function(){G=0,j=0,V=null,F.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var $s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},v_=new rs(-1,1,1,-1,0,1),xh=class extends ce{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},S_=new xh,Gi=class{constructor(t){this._mesh=new ne(S_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,v_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ul=class extends An{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wi.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var po=class extends An{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Nl=class extends An{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ot);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ul($s),this.copyPass.material.blending=Mi,this.timer=new Yr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}po!==void 0&&(o instanceof po?n=!0:o instanceof Nl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dl=class extends An{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ct}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Qd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var tr=class i extends An{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new Ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,o,{type:Ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Le(r,o,{type:Ze,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Le(r,o,{type:Ze,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Qd;this.highPassUniforms=wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wi.clone($s.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ct,this._oldClearAlpha=1,this._basic=new xe,this._fsQuad=new Gi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Qe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};tr.BlurDirectionX=new Ot(1,0);tr.BlurDirectionY=new Ot(0,1);var mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends An{constructor(){super(),this.isOutputPass=!0,this.uniforms=wi.clone(mo.uniforms),this.material=new Gs({name:mo.name,uniforms:this.uniforms,vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader}),this._fsQuad=new Gi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===to?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===as&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yh={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},b_=/swiftshader|llvmpipe|softpipe|software|basic render/i,Kd=({gpu:i="",phone:t=!1}={})=>b_.test(i)?"plain":t?"light":"full";function $d(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var go=null;function tf(){if(go!=null)return go;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return go="";let t=i.getExtension("WEBGL_debug_renderer_info");return go=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),go}var _h={matte:i=>new Ae({color:i,roughness:.85,metalness:0}),metal:i=>new Ae({color:i,roughness:.28,metalness:.9}),glass:i=>new Ae({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new xe({color:i})};function w_(i){let t=new fe(50,32,24),e=t.getAttribute("position"),n=[],s=new Ct,r=new H,o=new Ct("#cfd8ea"),a=new Ct("#5b6478"),l=new Ct("#14161c"),h=new Ct("#fff2dc"),c=[new H(.6,.55,.55).normalize(),new H(-.8,.3,-.2).normalize()];for(let M=0;M<e.count;M++){r.fromBufferAttribute(e,M).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let x of c)s.lerp(h,Math.max(0,r.dot(x)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new Yt(n,3));let u=new es,p=new ne(t,new xe({vertexColors:!0,side:Fe}));u.add(p);let m=new Qs(i),d=m.fromScene(u,.02);return m.dispose(),t.dispose(),p.material.dispose(),d}function ef({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=w_(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=Va,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let h=l.reduce((u,p)=>Math.max(u,p.distanceTo(a)),1)*1.4+2,c=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,h*2),c.left=c.bottom=-h,c.right=c.top=h,c.near=.1,c.far=h*4,c.updateProjectionMatrix(),t.traverse(u=>{!u.isMesh||!u.material.isMeshStandardMaterial||(u.receiveShadow=!0,u.castShadow=!u.userData.backdrop&&!u.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function nf(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new pi(s),a=new ue(new _i(1,1).rotateX(-Math.PI/2),new xe({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new $t;return i.forEach((h,c)=>a.setMatrixAt(c,l.makeScale(h.w*e,1,h.d*e).setPosition(h.x,t,h.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var xo=50,sf=9,E_=1.12;le.tonemapping_pars_fragment=le.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function kl(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:h=2.2,around:c=1,watch:u=a==null,clock:p=()=>performance.now()}={}){let m=a||Kd({gpu:tf(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),d=yh[m],M=[],x=u,f=new Cl({antialias:d.samples>0});f.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,d.ratio)),f.setClearColor(new Ct(t.bg)),i.appendChild(f.domElement),r&&(f.toneMapping=as);let y=new es;e&&(y.fog=new Cr(new Ct(t.bg),e[0],e[1]));let S=new hn(xo,1,.1,400);y.add(new Zr(16777215,l?s*.35:s));let _=new Wr(16777215,h);n==="camera"?(_.position.set(-.5,.9,.45),S.add(_),S.add(_.target),_.target.position.set(0,0,-1),y.add(S)):(_.position.set(20,30,25),y.add(_));let w=l?ef({renderer:f,scene:y,sun:_,size:d.shadows,around:c}):null;function b(){let U=i.clientWidth||300,z=i.clientHeight||300;f.setSize(U,z),g&&(g.setPixelRatio(f.getPixelRatio()),g.setSize(U,z)),S.aspect=U/z,S.updateProjectionMatrix()}let g=null;r&&(g=new Fl(f,new Le(1,1,{type:Ze,samples:d.samples})),g.addPass(new Dl(y,S)),g.addPass(new tr(new Ot(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),g.addPass(new Ll)),b();function E(U){if(m=U,d=yh[m],f.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,d.ratio)),_.shadow.map?.dispose(),_.shadow.map=null,d.shadows?_.shadow.mapSize.set(d.shadows,d.shadows):f.shadowMap.enabled&&(f.shadowMap.enabled=!1,y.traverse(z=>{z.material&&(z.material.needsUpdate=!0)})),g)for(let z of[g.renderTarget1,g.renderTarget2])z.samples=d.samples,z.dispose();b()}let R=new H,A=new H,L=new Nn,D=new H,B=new $t,T=new H,O=1,G="",j=[0,0],V=()=>{let U=0;return y.traverse(z=>{(z.isMesh||z.isLine||z.isPoints)&&!z.userData.backdrop&&(U+=1+(z.isInstancedMesh?z.count:0)+(z.geometry&&z.geometry.attributes.position?z.geometry.attributes.position.count:0))}),U},Q=o?0:.02,et=o?1:.98,rt=U=>{U.sort((gt,pt)=>gt-pt);let z=U.length;return(U[Math.floor(z*Q)]+U[Math.min(z-1,Math.floor(z*et))])/2};function q(){y.updateMatrixWorld(!0);let U=[];return y.traverse(z=>{if(!(!(z.isMesh||z.isLine||z.isPoints)||z.userData.backdrop)){if(z.isInstancedMesh)for(let gt=0;gt<z.count;gt++)z.getMatrixAt(gt,B),U.push(D.setFromMatrixPosition(B).applyMatrix4(z.matrixWorld).clone());else if(L.makeEmpty().expandByObject(z),!L.isEmpty())for(let gt=0;gt<8;gt++)U.push(T.set(gt&1?L.max.x:L.min.x,gt&2?L.max.y:L.min.y,gt&4?L.max.z:L.min.z).clone())}}),U.filter(z=>Number.isFinite(z.x+z.y+z.z))}function J({dist:U,yaw:z,pitch:gt,long:pt=!1,room:Mt,fill:vt=.92,also:Tt=[],keep:Pt=[]}){let wt=q().concat(Tt.map(v=>new H(v[0],v[1],v[2])));if(G=V(),j=[0,0],O=1,!wt.length)return R.set(0,0,0),0;R.set(rt(wt.map(v=>v.x)),rt(wt.map(v=>v.y)),rt(wt.map(v=>v.z)));let Nt=f.domElement.clientWidth||1,Ht=f.domElement.clientHeight||1,zt=Mt?Mt.top:0,Bt=Mt?Mt.bottom:Ht,Wt=Math.max(.3*Ht,Bt-zt),K=Math.sin(z),It=Math.cos(z),Ut=Math.sin(gt),Kt=Math.cos(gt),Zt=wt.concat(Pt.map(v=>new H(v[0],v[1],v[2]))).map(v=>{let k=v.x-R.x,Z=v.y-R.y,tt=v.z-R.z;return[k*K*Kt+Z*Ut+tt*It*Kt,k*It-tt*K,-k*K*Ut+Z*Kt-tt*It*Ut]}),$=pt?sf:xo,he=Math.tan($*Math.PI/360),ee=Math.tan(xo*Math.PI/360)/he,oe=v=>{let k=v.slice(wt.length),Z=v.slice(0,wt.length).sort((ut,Rt)=>ut-Rt),tt=Z[Math.floor(Z.length*Q)],ct=Z[Math.min(Z.length-1,Math.floor(Z.length*et))],[dt,st]=Z[Z.length-1]-Z[0]<=(ct-tt)*E_?[Z[0],Z[Z.length-1]]:[tt,ct];return[Math.min(dt,...k),Math.max(st,...k)]},F=v=>{let k=v*ee,Z=[],tt=[];for(let[ct,dt,st]of Zt){let ut=k-ct;if(ut<=S.near)return null;Z.push(dt/(ut*he*(Nt/Ht))),tt.push(st/(ut*he))}return{x:oe(Z),y:oe(tt)}},bt=v=>!!v&&v.x[1]-v.x[0]<=2*vt&&v.y[1]-v.y[0]<=2*vt*Wt/Ht,yt=0,nt=1;for(;!bt(F(nt))&&nt<1e7;)nt*=2;for(let v=0;v<30;v++){let k=(yt+nt)/2;bt(F(k))?nt=k:yt=k}let P=F(nt);return P?(w?.cover(R,wt),O=nt/U,j=[(P.x[0]+P.x[1])/2*(Nt/2),(1-(P.y[0]+P.y[1])/2)/2*Ht-(zt+Wt/2)],(P.x[1]-P.x[0])/2*((P.y[1]-P.y[0])/2)*(Ht/Wt)):0}let X=null;return{kinds:_h,material:(U,z)=>_h[U](z),contact:nf,get quality(){return m},renderer:f,scene:y,camera:S,resize:b,canvas:f.domElement,fit:J,changed:()=>V()!==G,centre:R,extent(){S.updateMatrixWorld();let U=f.domElement.clientWidth,z=f.domElement.clientHeight,gt=[],pt=[];for(let Nt of q())Nt.applyMatrix4(S.matrixWorldInverse),!(-Nt.z<=S.near)&&(Nt.applyMatrix4(S.projectionMatrix),gt.push((Nt.x+1)/2*U),pt.push((1-Nt.y)/2*z));if(!gt.length)return null;let Mt=(Nt,Ht)=>(Nt.sort((zt,Bt)=>zt-Bt),[Nt[Math.floor(Nt.length*Q)],Nt[Math.min(Nt.length-1,Math.floor(Nt.length*et))]].map(zt=>Math.max(0,Math.min(Ht,zt)))),[vt,Tt]=Mt(gt,U),[Pt,wt]=Mt(pt,z);return{left:vt,top:Pt,right:Tt,bottom:wt,width:U,height:z}},orbit(U,z,gt,pt,Mt=!1){let vt=O,Tt=gt*vt,Pt=Mt?sf:xo,wt=Tt*(Math.tan(xo*Math.PI/360)/Math.tan(Pt*Math.PI/360)),Nt=wt-Tt,Ht=Math.max(400,wt*3),zt=f.domElement.clientWidth||1,Bt=f.domElement.clientHeight||1,Wt=S.view;(S.fov!==Pt||S.far!==Ht||!Wt||Wt.offsetX!==j[0]||Wt.offsetY!==j[1]||Wt.fullWidth!==zt||Wt.fullHeight!==Bt)&&(S.fov=Pt,S.far=Ht,S.setViewOffset(zt,Bt,j[0],j[1],zt,Bt));let K=pt?(A.set(R.x+pt.x*Tt,R.y,R.z+pt.z*Tt),A):R;e&&(y.fog.near=e[0]*vt+Nt,y.fog.far=e[1]*vt+Nt),S.position.set(K.x+Math.sin(U)*Math.cos(z)*wt,K.y+Math.sin(z)*wt,K.z+Math.cos(U)*Math.cos(z)*wt),S.lookAt(K),X&&X.position.copy(S.position),S.updateMatrixWorld()},sky({top:U,haze:z,stars:gt=0,starColor:pt="#ffffff"}){X&&(y.remove(X),X.traverse(zt=>{zt.geometry&&(zt.geometry.dispose(),zt.material.dispose())}));let Mt=300,vt=new fe(Mt,24,16),Tt=vt.getAttribute("position"),Pt=[],wt=new Ct(z),Nt=new Ct(U),Ht=new Ct;for(let zt=0;zt<Tt.count;zt++){let Bt=Math.max(0,Math.min(1,Tt.getY(zt)/Mt/.5));Ht.copy(wt).lerp(Nt,Bt*Bt*(3-2*Bt)),Pt.push(Ht.r,Ht.g,Ht.b)}if(vt.setAttribute("color",new Yt(Pt,3)),X=new ne(vt,new xe({vertexColors:!0,side:Fe,fog:!1,depthTest:!1,depthWrite:!1})),X.renderOrder=-10,X.frustumCulled=!1,X.userData.backdrop=!0,gt>0){let zt=[];for(let Wt=0;Wt<gt;Wt++){let K=Wt*2654435761%6283/1e3,It=.12+Wt*40503%1e3/1e3*.85,Ut=Math.sqrt(1-It*It);zt.push(Math.cos(K)*Ut*Mt*.98,It*Mt*.98,Math.sin(K)*Ut*Mt*.98)}let Bt=new ns(new ce().setAttribute("position",new Yt(zt,3)),new Di({color:pt,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Bt.renderOrder=-9,Bt.frustumCulled=!1,Bt.userData.backdrop=!0,X.add(Bt)}y.add(X),X.position.copy(S.position),f.setClearColor(wt),e&&y.fog.color.copy(wt)},render(){let U=x&&m!=="plain",z=U?p():0;if(g&&y.children.some(pt=>pt.isMesh||pt.isPoints||pt.isLine||pt.isGroup)?g.render():f.render(y,S),!U||(f.getContext().finish(),M.push(p()-z),M.length<20))return;let gt=$d(m,M);gt===m?x=!1:(M.length=0,E(gt),this.render())},cost(){let U=f.info;U.autoReset=!1,U.reset();let z=performance.now();this.render(),f.getContext().finish();let gt={calls:U.render.calls,triangles:U.render.triangles,ms:performance.now()-z};return U.autoReset=!0,gt},snapshot(){return this.render(),f.domElement.toDataURL("image/png")},dispose(){y.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose(),U.isInstancedMesh&&U.dispose()}),g&&g.dispose(),w?.dispose(),f.dispose(),f.domElement.remove()}}}function rf(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:u}){let p=i.canvas,m={yaw:t,pitch:e,dist:n,x:0,z:0},d=new Map,M=1.55,x=.75,f=l?{pitch:e,yaw:t}:{pitch:M,yaw:0},y={pitch:e},S=!1,_=!l,w=!1,b=null,g=0;p.style.touchAction="none";let E=T=>Math.max(s,Math.min(r,T)),R=T=>Math.max(o,Math.min(a,T)),A=T=>Math.max(-.7,Math.min(.7,T)),L=(T,O)=>{let G=2*Math.tan(25*Math.PI/180)/(p.clientHeight||300);m.x=A(m.x-(Math.cos(m.yaw)*T+Math.sin(m.yaw)*O)*G),m.z=A(m.z+(Math.sin(m.yaw)*T-Math.cos(m.yaw)*O)*G)},D=()=>{let[T,O]=[...d.values()];return Math.hypot(T.x-O.x,T.y-O.y)},B={pointerdown(T){d.set(T.pointerId,{x:T.clientX,y:T.clientY});try{p.setPointerCapture(T.pointerId)}catch{}d.size===1?(w=!1,b={x:T.clientX,y:T.clientY}):(w=!0,g=D())},pointermove(T){let O=d.get(T.pointerId);if(!O){T.pointerType==="mouse"&&u&&u(T.clientX,T.clientY);return}let G=T.clientX-O.x,j=T.clientY-O.y;if(O.x=T.clientX,O.y=T.clientY,d.size===2){let V=D();g>0&&V>0&&(m.dist=E(m.dist*g/V),S=!0,h()),g=V;return}!w&&Math.abs(T.clientX-b.x)+Math.abs(T.clientY-b.y)>4&&(w=!0),w&&(S=!0,_?(m.yaw-=G*.008,m.pitch=R(m.pitch+j*.008)):L(G,j),h())},pointerup(T){d.delete(T.pointerId)&&!w&&!d.size&&c&&c(T.clientX,T.clientY)},pointercancel(T){d.delete(T.pointerId)},wheel(T){T.preventDefault(),S=!0,m.dist=E(m.dist*(1+Math.sign(T.deltaY)*.08)),h()}};for(let[T,O]of Object.entries(B))p.addEventListener(T,O,{passive:T!=="wheel"});return{get yaw(){return m.yaw},get pitch(){return m.pitch},get dist(){return m.dist},get x(){return m.x},get z(){return m.z},rest:()=>_?{yaw:t,pitch:l?R(x):y.pitch,long:!1}:{...f,long:!l},open(T){y.pitch=T==null?e:R(T),!S&&_&&!l&&(m.pitch=y.pitch)},set(T){Object.assign(m,T),m.dist=E(m.dist),m.pitch=_?R(m.pitch):f.pitch,m.x=A(m.x),m.z=A(m.z),h()},get tilted(){return _},tilt(T=!_){return _=!!T,_?l?m.pitch=R(x):(S=!1,Object.assign(m,{yaw:t,pitch:y.pitch,x:0,z:0})):Object.assign(m,f),h(),_},apply(){i.orbit(m.yaw,m.pitch,m.dist,m,!l&&!_)},dispose(){for(let[T,O]of Object.entries(B))p.removeEventListener(T,O)}}}var yo=new H;function er(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;yo.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-yo.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return yo.applyMatrix4(e.projectionMatrix),{x:(yo.x+1)/2*n,y:(1-yo.y)/2*s,depth:r,px:o/r}}function of(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let u of t){let p=er(i,u.at);if(!p)continue;let m=Math.hypot(p.x-e,p.y-n),d=u.r*p.px;m<=d&&u.under?p.depth<l&&(l=p.depth,a=u.key):m<=d?p.depth<o&&(o=p.depth,r=u.key):m-d<=s&&m-d<c&&(c=m-d,h=u.key)}return r||a||h}var _o=(i,t)=>(Object.assign(i.style,t),i),T_=30,A_=7,R_=4,C_=500;function Mh(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(D,B,T)=>{let O=document.createElement(D);return _o(O,B),(T||r).appendChild(O),O},r=_o(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let u=s("div",{position:"absolute",inset:"0"});u.className="vgv-labels";let p=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});p.className="vgv-rings";let m=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});m.className="vgv-controls";let d=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});d.className="vgv-tip",r.appendChild(h);let M=40,x=24;function f(D,{label:B,title:T,run:O,off:G},j){let V=s("button",Object.assign({pointerEvents:G?"none":"auto",cursor:"pointer",minHeight:M+"px",height:"auto",minWidth:M+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:G?"0.35":"1",lineHeight:"1.2"},j||{}),D);return V.type="button",V.textContent=B,V.disabled=!!G,T&&(V.title=T,V.setAttribute("aria-label",T)),V.addEventListener("click",Q=>{Q.stopPropagation(),O()}),V}let y=D=>{let B=D.canvas.getBoundingClientRect(),T=r.getBoundingClientRect();return{x:B.left-T.left,y:B.top-T.top}},S=null,_=[],w=null,b=!1,g={},E=null,R=[],A=()=>{let D=l.querySelector(".vgv-mark");if(D&&D.remove(),!E)return;let B=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);B.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},B),B.append(E)},L=()=>{if(h.style.display=w&&b?"flex":"none",h.replaceChildren(),!(!w||!b)){if(w.plain){let D=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);D.textContent=w.plain}w.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=w.about);for(let D of w.insights||[]){let B=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},B).textContent=D.text;let T=[...D.run?[{label:D.label||"Show",title:D.title||D.label||"Show",run:D.run}]:[],...D.extra||[]];for(let O of T)f(B,O,{minHeight:M+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(D){a.textContent=D||""},explain(D){w=D||null,l.replaceChildren();for(let B of w&&w.legend||[]){let T=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:B.color,display:"inline-block",flex:"none"},T),s("span",{},T).textContent=B.text}w||(b=!1),A(),L(),this.controls(g)},card(D){b=!!D&&!!w,L(),this.controls(g)},mark(D){E=D||null,A()},rings(D,B){for(;R.length<D.length;){let V=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},p);R.push(V)}let T=y(B),O=D.length>T_,G=i.clientWidth<C_?R_:A_,j=l.querySelector(".vgv-mark i");j&&(j.style.background=O?t.warn:""),R.forEach((V,Q)=>{let et=D[Q],rt=et&&er(B,et.at);if(!rt){V.style.display="none";return}rt.x+=T.x,rt.y+=T.y;let q=Math.max(4,Math.min(24,et.r*rt.px))+4,J=O?G:2*q+(et.n>1?8:0);O&&(rt.x+=(q-4)*.7,rt.y-=(q-4)*.7),_o(V,{display:"",width:J+"px",height:J+"px",border:`2px solid ${t.warn}`,background:O?t.warn:"",boxShadow:et.n>1&&!O?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(rt.x-J/2)}px, ${Math.round(rt.y-J/2)}px)`})})},controls(D={}){g=D;let{at:B="bottom",lines:T=[],buttons:O=[]}=D,G=w&&B==="bottom"?[...O,{label:b?"Close":"Insights",title:b?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{b=!b,L(),this.controls(g)}}]:O;if(m.replaceChildren(),_o(m,B==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),T.forEach((j,V)=>{s("div",{textAlign:"center",textShadow:e,color:V||B!=="centre"?t.muted:t.fg,fontWeight:V||B!=="centre"?"400":"600",fontSize:V||B!=="centre"?"13px":"14px"},m).textContent=j}),G.length){let j=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},m);G.forEach(V=>f(j,V,V.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(D,B){c.replaceChildren(),c.style.display=D?"flex":"none",D&&f(c,{label:`${D}  \u2715`,title:`${D}. Clear`,run:B},{borderRadius:"18px",fontWeight:"400"})},labels(D){u.replaceChildren(),_=D.map(B=>{let T={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:B.color||t.fg,textShadow:e,font:`${B.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},O=B.run?f(u,{label:B.text,title:B.title,run:B.run},Object.assign(T,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",T,u);return B.run||(O.textContent=B.text),{l:B,n:O,w:O.offsetWidth,h:O.offsetHeight}})},tip(D,B,T){d.style.display=D?"block":"none",D&&(d.textContent=D,_o(d,{left:Math.max(4,Math.min(r.clientWidth-264,B+14))+"px",top:Math.max(4,T+16)+"px"}))},room(D){let B=y(D),T=D.canvas.clientHeight,O=m.firstElementChild,G=O&&g.at!=="centre"?m.offsetTop+O.offsetTop-B.y:T;return{top:Math.max(0,o.offsetTop+o.offsetHeight-B.y),bottom:Math.min(T,G)}},under(D){S=D},place(D){let B=r.clientWidth,T=r.clientHeight,O=[],G=y(D);for(let{l:j,n:V,w:Q,h:et}of _){let rt=er(D,j.at);rt&&(rt.x+=G.x,rt.y+=G.y);let q=!!rt&&rt.x>-Q&&rt.x<B+Q&&rt.y>-et&&rt.y<T+et,J=0,X=0;q&&(J=Math.max(6,Math.min(B-Q-6,j.side==="right"?rt.x+(j.dx||0):rt.x-Q/2)),X=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(T-110,rt.y+(j.dy||0)-et/2)),q=!O.some(U=>J<U[0]+U[2]&&J+Q>U[0]&&X<U[1]+U[3]&&X+et>U[1])),V.style.display=q?"":"none",q&&(V.style.transform=`translate(${Math.round(J)}px, ${Math.round(X)}px)`,O.push([J,X,Q,et])),j.run&&(V.style.pointerEvents=q&&S&&S.x+G.x>=J&&S.x+G.x<=J+Q&&S.y+G.y>=X&&S.y+G.y<=X+et?"none":"auto")}},dispose(){r.remove()}}}function Hi(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function I_(i,t,e){let n=Mh(i,e.theme),s=e.onAction||(()=>{}),r=Hi(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function af(i,t,e){let n;try{n=kl(i,e.theme,typeof t.stage=="function"?t.stage(e.inputs):t.stage)}catch(R){return console.warn("vault-graph-views: no 3D graphics:",R.message),I_(i,t,e)}let s=Mh(i,e.theme),r=0,o=!1,a=null,l=new Map,h=!1,c=0,u=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{h=!0}),n.canvas.addEventListener("pointerleave",()=>{h=!1});let p=()=>s.rings(l.size?b.targets().filter(R=>R.key.kind==="note"&&l.has(R.key.id)).map(R=>({at:R.at,r:R.r,n:l.get(R.key.id)})):[],n),m=null,d=()=>{let R=s.room(n);return!m||Math.abs(R.top-m.top)>12||Math.abs(R.bottom-m.bottom)>12},M=()=>{(n.changed()||d())&&E(),_.apply(),b.frame&&b.frame(),s.place(n),p()},x=()=>{if(r=0,!o){if(u){let R=performance.now(),A=Math.min(.1,(R-c)/1e3);c=R,b.tick&&b.tick(R/1e3,A),t.drift&&!h&&_.tilted&&_.set({yaw:_.yaw+A*t.drift})}M(),n.render(),u&&f()}},f=()=>{!r&&!o&&(r=requestAnimationFrame(x))},y=(R,A)=>{let L=n.canvas.getBoundingClientRect();return _.apply(),of(n,b.targets(),R-L.left,A-L.top)},S=()=>{s.tip(null),s.under(null),a=null},_=rf(n,{...t.home,onChange:f,onClick(R,A){let L=y(R,A);L&&(b.click(L),S(),f())},onHover(R,A){let L=y(R,A),D=n.canvas.getBoundingClientRect();n.canvas.style.cursor=L?"pointer":"",s.tip(L&&L.tip?L.tip:null,R-D.left,A-D.top),s.under(L?{x:R-D.left,y:A-D.top}:null),f(),(L&&L.kind+L.id)!==(a&&a.kind+a.id)&&(a=L,b.hover&&(b.hover(L),f()))}}),w=()=>{_.tilt(),b.relabel&&b.relabel(),E(),e.onTilt&&e.onTilt(_.tilted)},b=t.build({stage:n,frame:s,orbit:_,invalidate:f,lift:w,...e}),g=R=>n.fit({...R,dist:t.home&&t.home.dist||48,room:s.room(n),fill:t.home&&t.home.fill,also:b.framing&&b.framing(),keep:b.keep&&b.keep()}),E=()=>{_.open(null);let R=_.rest();if(_.tilted&&!R.long&&(n.camera.aspect||1)<.85){let A=[0,.2,.4].map(B=>({...R,pitch:Math.min(t.home&&t.home.maxPitch||1.4,R.pitch+B)})),L=A.map(g),D=0;for(let B=1;B<L.length;B++)L[B]>L[D]*1.12&&(D=B);_.open(A[D].pitch)}g(_.rest()),m=s.room(n)};return E(),f(),{view:t.id,resize(){n.resize(),E(),f()},fits:()=>!b.fits||b.fits(n.camera.aspect||1),keyAt:y,noteAt(R,A){let L=y(R,A);return L&&L.kind==="note"?L.id:null},pageAt(R){_.apply();let A=er(n,R),L=n.canvas.getBoundingClientRect();return A&&{x:A.x+L.left,y:A.y+L.top}},mark(R,A){l=R instanceof Map?R:new Map(Object.entries(R||{})),s.mark(l.size?A||"needs attention":null),f()},update(R){b.update(R||{}),S(),E(),f()},stat:()=>b.stat(),today:()=>b.today?b.today():null,turn(R){return R&&_.set(R),{yaw:_.yaw,pitch:_.pitch,dist:_.dist}},snapshot(){return M(),n.snapshot()},extent(){return M(),n.extent()},cost(){return M(),n.cost()},tilt(R){return R!==void 0&&!!R!==_.tilted&&(_.tilt(R),b.relabel&&b.relabel(),E(),f()),_.tilted},api:b.api||{},dispose(){o=!0,cancelAnimationFrame(r),_.dispose(),b.dispose&&b.dispose(),s.dispose(),n.dispose()}}}var lf={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var ke=i=>!!(i.person||i.ghost||i.moc);function Ke(i){let t=i.filter(s=>!ke(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var rn=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},nr=i=>{let t=Math.max(1,...i.filter(e=>!ke(e)).map(e=>e.recent||0));return e=>ke(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},Wi=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!ke(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var $e={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function cf(i,t,e,n){let s=new Float64Array(t*12),r=(y,S)=>y[0]*S[0]+y[1]*S[1]+y[2]*S[2],o=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]],a=y=>{let S=Math.hypot(y[0],y[1],y[2])||1;return[y[0]/S,y[1]/S,y[2]/S]},l=(y,S,_)=>{let w=Math.cos(_),b=Math.sin(_);return[y.map((g,E)=>w*g+b*S[E]),S.map((g,E)=>w*g-b*y[E])]},h=i.o.slice(),c=a(i.z),u=a(i.x),p=o(c,u),m=0,d=null,M=null,x=0,f=0;if(n){let y=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+y*y)),f=x*y;let S=n.axis,_=r(S,c);M=a([S[0]-_*c[0],S[1]-_*c[1],S[2]-_*c[2]]),d=o(M,c)}for(let y=0;y<t;y++){let S=i.phase+y*e.turn,_=Math.cos(S),w=Math.sin(S),b=y*12;for(let g=0;g<3;g++)s[b+g]=h[g],s[b+3+g]=_*u[g]+w*p[g],s[b+6+g]=_*p[g]-w*u[g],s[b+9+g]=c[g];if(n&&m>=n.lead){let g=Math.min(1,(m-n.lead)/(n.ease||1)+1e-9),E=g*g*(3-2*g);[c,d]=l(c,d,x*E*e.rise),[d,M]=l(d,M,f*E*e.rise),c=a(c);let R=r(u,c);u=a([u[0]-R*c[0],u[1]-R*c[1],u[2]-R*c[2]]),p=o(c,u)}for(let g=0;g<3;g++)h[g]+=c[g]*e.rise;m+=e.rise}return s}var vh=null;function Mo(){if(vh)return vh;let i=lf,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let _=0;_<e*3;_++)n[_]=t.charCodeAt(_)*i.q+i.lo[_%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((_,w)=>_.forEach(([b,g])=>{for(let E=0;E<g;E++,l++)s[l]=w+1,r[l]=b})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let _=0;_<e;_++)i.flank.forEach(([w,b],g)=>{(s[_]===2&&r[_]===w||s[_]===3&&r[_]===b)&&(o[_]=g)});let h=12,c=new Map,u=_=>`${Math.floor(n[_*3]/h)},${Math.floor(n[_*3+1]/h)},${Math.floor(n[_*3+2]/h)}`,p=new Uint16Array(e);for(let _=0;_<e;_++){let w=u(_);c.has(w)||c.set(w,[]),c.get(w).push(_)}for(let _=0;_<e;_++){let w=n[_*3],b=n[_*3+1],g=n[_*3+2],E=Math.floor(w/h),R=Math.floor(b/h),A=Math.floor(g/h),L=0;for(let D=-1;D<=1;D++)for(let B=-1;B<=1;B++)for(let T=-1;T<=1;T++)for(let O of c.get(`${E+D},${R+B},${A+T}`)||[]){let G=n[O*3]-w,j=n[O*3+1]-b,V=n[O*3+2]-g;G*G+j*j+V*V<h*h&&L++}p[_]=L}let m=Array.from(p).sort((_,w)=>_-w),d=m[Math.floor(e*.08)],M=m[Math.floor(e*.97)];for(let _=0;_<e;_++)a[_]=1-.72*Math.max(0,Math.min(1,(p[_]-d)/Math.max(1,M-d)));let x=_=>{let w=[0,0,0],b=0;for(let g=0;g<e;g++)_(g)&&(w[0]+=n[g*3],w[1]+=n[g*3+1],w[2]+=n[g*3+2],b++);return w.map(g=>g/(b||1))},f=(_,w)=>{let b=-1,g=-1/0;for(let E=0;E<e;E++)if(_(E)){let R=w(E);R>g&&(g=R,b=E)}return[n[b*3],n[b*3+1],n[b*3+2]]},y=i.pair.map(([_,w,b,g,E])=>({x:_,y:w,z:b,strand:g,base:E,r:$e.ATOM})),S=[];for(let _ of[0,1])for(let w of[0,1]){let b=y.filter(E=>E.strand===_&&E.base===w),g=E=>b.reduce((R,A)=>R+A[E],0)/b.length;S.push({x:g("x"),y:g("y"),z:g("z"),strand:_,base:w,r:w?3.3:3.6})}return vh={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:y,beads:S,base:[$e.PROTEIN,$e.RNA,$e.TARGET,$e.OTHER],flankAt:i.flank.map((_,w)=>x(b=>o[b]===w)),held:x(_=>s[_]===1&&r[_]<=i.spacer+1||s[_]===2&&r[_]>30-i.spacer),labels:{protein:f(_=>s[_]===0,_=>-n[_*3+1]),rna:f(_=>s[_]===1,_=>Math.hypot(n[_*3],n[_*3+1],n[_*3+2]))}}}function hf(i,t,e){let n=Mo(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(_=>!ke(_)&&(!r||r.has(_.id))).sort((_,w)=>_.id<w.id?-1:_.id>w.id?1:0),l=new Set(a.map(_=>_.id));t&&t.notes.forEach(_=>{l.has(_.path)&&o.set(_.path,_.hits?"hit":"near")});let h=a.filter(_=>o.get(_.id)==="hit"),c=h.find(_=>_.id===e)||h[0]||null,u=c?a.indexOf(c):a.length>>1,p=a.slice(c?u+1:u),m=p.slice(0,s.flank.length).map(_=>_.id),d=p.slice(s.flank.length).map(_=>_.id),M=a.slice(0,u).reverse().map(_=>_.id),x=cf(s.tails.near,d.length,s.step,{...$e.COIL,axis:$e.NEAR_AXIS}),f=cf(s.tails.far,M.length,s.step,{...$e.COIL,axis:$e.FAR_AXIS}),y=new Map,S=new Map;return c&&(y.set(c.id,n.held),S.set(c.id,"held")),m.forEach((_,w)=>{y.set(_,n.flankAt[w]),S.set(_,"flank")}),[[d,x,"near"],[M,f,"far"]].forEach(([_,w,b])=>_.forEach((g,E)=>{y.set(g,[w[E*12],w[E*12+1],w[E*12+2]]),S.set(g,b)})),{pos:y,where:S,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:m,nearIds:d,farIds:M,near:x,far:f,scan:t||null}}var P_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Et=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,Qt=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,Zn=i=>{let[,t,e]=i.split("-");return`${P_[+t-1]} ${+e}`},Bl=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var vo=$e.SCALE,Sh=28,U_=.3,ir=i=>[i[0]*vo,-i[1]*vo,-i[2]*vo];function bh(i,t,e){let n=new He,s=new ue(t,e,i.n),r=new $t,o=new Ct;for(let a=0;a<i.n;a++){r.makeScale($e.ATOM,$e.ATOM,$e.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],qe).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(vo),n.add(s),{root:n,mesh:s}}var uf={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=Mo(),l=new Map(e.nodes.map(q=>[q.id,q])),h=q=>l.get(q)?l.get(q).name:q,c=new yi(1,1),u=new ss,{root:p,mesh:m}=bh(a,c,u);i.scene.add(p);let d=new $t,M=new Ct,x=(q,J)=>M.setRGB(q[0],q[1],q[2],qe).multiplyScalar(J),f=null,y=null,S=[],_={atoms:0,pairs:0,fine:0,beads:0},w=n.scan||null,b=n.selected||null,g=null,E=null,R=q=>{let J=y.hits.get(q);return J==="hit"?$e.HIT:J==="near"?$e.NEAR:null},A=q=>E&&!E.has(q)?U_:1;function L(){for(let q=0;q<a.n;q++){let J=a.flank[q]>=0?y.flankIds[a.flank[q]]:null,X=J?R(J):null;m.setColorAt(q,x(X||a.base[a.kind[q]],a.shade[q]*(J?A(J):1)))}m.instanceColor.needsUpdate=!0}function D(){f&&(p.remove(f),f.dispose());let q=[y.nearIds,y.farIds].reduce((X,U)=>X+Math.min(U.length,Sh)*a.pair.length+Math.max(0,U.length-Sh)*a.beads.length,0);f=new ue(c,u,Math.max(q,1)),f.count=q;let J=0;_={atoms:a.n,pairs:y.nearIds.length+y.farIds.length,fine:0,beads:0},[[y.nearIds,y.near,!0],[y.farIds,y.far,!1]].forEach(([X,U,z])=>X.forEach((gt,pt)=>{let Mt=pt<Sh,vt=pt*12,Tt=R(gt),Pt=A(gt);Mt?_.fine++:_.beads++;for(let wt of Mt?a.pair:a.beads){d.makeScale(wt.r,wt.r,wt.r).setPosition(U[vt]+U[vt+3]*wt.x+U[vt+6]*wt.y+U[vt+9]*wt.z,U[vt+1]+U[vt+4]*wt.x+U[vt+7]*wt.y+U[vt+10]*wt.z,U[vt+2]+U[vt+5]*wt.x+U[vt+8]*wt.y+U[vt+11]*wt.z),f.setMatrixAt(J,d);let Nt=wt.strand===0===z?$e.OTHER:$e.TARGET;f.setColorAt(J++,x(Tt&&(wt.base||!Mt)?Tt:Nt,(wt.base?.78:1)*Pt))}})),_.atoms+=J,p.add(f)}let B=()=>{if(!w)return`${Et(y.all.length,"note")} \xB7 no guide`;let q=`\u201C${w.guide}\u201D${w.where?" "+w.where:""}`,J=[...y.hits.values()].filter(X=>X==="near").length;return y.sites.length?`${q}: exact in ${Et(y.sites.length,"note")} of ${y.all.length}${J?` \xB7 look-alikes in ${J}`:""}`:`${q}: no match in ${Et(y.all.length,"note")}`},T={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},O=()=>y.sites.findIndex(q=>q.id===y.site);function G(q){let J=y.sites.length;J&&(g=y.sites[(O()+q+J)%J].id,et(),o())}function j(q){y.hits.get(q)==="hit"&&(g=q,et(),o())}function V(){t.stat(B());let q=[{text:"Cas9 protein",at:ir(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:w?`RNA \xB7 ${Qt(w.guide,24)}`:"RNA",at:ir(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:ir(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:y.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!y.sites.length)return r("guide-scan");E=new Set(y.sites.map(X=>X.id)),Q(),o()}}],J=y.site||(b&&y.pos.has(b)?b:null);if(J&&q.unshift({text:Qt(h(J),34),at:ir(y.pos.get(J)),strong:!0,dy:30,run:()=>s(J),title:`Open ${h(J)}`}),t.labels(q),t.chip(E?`Exact matches of \u201C${Qt(w.guide,24)}\u201D`:null,()=>{E=null,Q(),o()}),!w)t.controls({lines:[`${Et(y.all.length,"note")}, a base pair each. No guide yet.`],buttons:[T]});else if(!y.sites.length)t.controls({lines:[`No \u201C${Qt(w.guide,24)}\u201D in these ${Et(y.all.length,"note")}.`],buttons:[T]});else{let X=y.sites.length===1;t.controls({lines:[`Site ${O()+1} of ${y.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:X,run:()=>G(-1)},{label:h(y.site),title:`Open ${h(y.site)}`,wide:!0,run:()=>s(y.site)},{label:"\u203A",title:"Next site",off:X,run:()=>G(1)}]})}}function Q(){L(),D(),V()}function et(){y=hf(e.nodes,w,g),E&&!y.sites.length&&(E=null),S=[];for(let[q,J]of y.pos){let X=y.where.get(q);S.push({at:ir(J),r:(X==="held"?14:X==="flank"?6:7)*vo,key:{kind:"note",id:q,tip:h(q)}})}Q()}function rt(){b&&y.hits.get(b)==="hit"&&y.site!==b?(g=b,et()):g=y.site}return et(),rt(),{targets:()=>S,click(q){b=q.id,y.hits.get(q.id)==="hit"?(g=q.id,et()):V(),s(q.id)},update(q){"scan"in q&&(w=q.scan||null,E=null),"selected"in q&&(b=q.selected||null),et(),rt()},stat:B,today(){if(!y.site)return null;let q=y.sites.length;return{text:`Cas9 is on ${h(y.site)}: site ${O()+1} of ${q} for \u201C${w.guide}\u201D`,label:q>1?"Next site":"Open it",run:()=>q>1?G(1):s(y.site)}},api:{layout:()=>y,drew:()=>_,at:q=>y.pos.has(q)?ir(y.pos.get(q)):null,step:G,go:j,highlighted:()=>E?[...E]:null}}}};var N_=new H(0,1,0),wh=new H,Ol=new H,df=new H,F_=new H,ff=new ze,D_=new Ct;function us(i,t,e,n){wh.set(t[0],t[1],t[2]),Ol.set(e[0],e[1],e[2]).sub(wh);let s=Ol.length()||1e-6;return df.copy(wh).addScaledVector(Ol,.5),ff.setFromUnitVectors(N_,Ol.multiplyScalar(1/s)),i.compose(df,ff,F_.set(n,s,n))}function Rn(i,t,e,n){let s=new ue(i,t,Math.max(1,e.length)),r=new $t;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,D_.set(l))}),s}var Eh=null;function L_(){if(Eh||typeof document>"u")return Eh;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Eh=new pi(i)}function Ee(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new ce().setAttribute("position",new Yt(new Float32Array(Math.max(1,i)*3),3)),o=new ns(r,new Di({color:n,size:e*2,map:L_(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:Gn,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let u=t(c,l);h.setXYZ(c,u[0],u[1],u[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function Ei(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var Re=(i,t,e)=>"#"+new Ct(i).lerp(new Ct(t),e).getHexString();var Vl=18,pf=4,zl="#facc15",mf="#7dd3fc",gf=10,k_=6,Gl=34,B_=6.5,O_=2.5,Th=12;function V_(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([f,y],S)=>{for(let _=f;_<=y&&_<t.n;_++)s[_]=S});let a=t.X.map(f=>[f[0]*Vl,f[1]*Vl,(f[2]||0)*Vl]),l=a.map(f=>[...f]),h=[],c=e?1:0,u=e?0:1,p=e?-1:1,m=0;n.forEach((f,y)=>{let S=l.map((E,R)=>R).filter(E=>s[E]===y),_=[0,1,2].map(E=>S.reduce((R,A)=>R+a[A][E]/S.length,0)),w=B_*Math.cbrt(S.length/(t.n/n.length)),b=Math.max(0,...S.map(E=>Math.hypot(...a[E].map((R,A)=>R-_[A])))),g=[0,0,0];g[c]=p*(m+w),g[u]=(y%2?-1:1)*w*(e?1.5:.3),g[2]=(y%2?1:-1)*w*.25,m+=2*w+O_,S.forEach((E,R)=>{let A=b>1e-9?a[E].map((L,D)=>(L-_[D])*(w/b)):[Math.cos(R*2.4)*w*.6,(R/S.length-.5)*w,Math.sin(R*2.4)*w*.6];l[E]=A.map((L,D)=>L+g[D])}),h.push({c:g,r:w})});let d=t.loops.map(f=>{let y=l[f.a],S=l[f.b],_=[0,1,2].map(w=>(y[w]+S[w])/2);return _[u]+=Math.hypot(...y.map((w,b)=>w-S[b]))*(e?.28:.42),_}),M=[...l,...t.loops.map((f,y)=>d[y].map((S,_)=>(S+(l[f.a][_]+l[f.b][_])/2)/2))],x=[0,1,2].map(f=>(Math.min(...M.map(y=>y[f]))+Math.max(...M.map(y=>y[f])))/2);for(let f of[...l,...d,...h.map(y=>y.c)])for(let y=0;y<3;y++)f[y]-=x[y];i.rows.forEach((f,y)=>{for(let S of new Set(f)){let _=i.ids[S];r.has(_)||r.set(_,[]),r.get(_).push(y)}});for(let[f,y]of r){let S=h.map((L,D)=>y.filter(B=>s[B]===D).length),_=S.lastIndexOf(Math.max(...S)),w=y.filter(L=>s[L]===_),b=[0,0,0],g=rn(f),E=g%628/100,R=(g>>>10)%314/100-1.57,A=Vl*.07;for(let L of w)for(let D=0;D<3;D++)b[D]+=l[L][D]/w.length;o.set(f,[b[0]+Math.cos(E)*Math.cos(R)*A,b[1]+Math.sin(R)*A,b[2]+Math.sin(E)*Math.cos(R)*A])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:d}}function z_(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var xf={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,u=r.fold,p=u.n;if(p<pf){let W=()=>`${Et(p,"day")} of journals`;return t.stat(W()),t.controls({at:"centre",lines:[`Genome fold needs ${pf} days of journals that name notes.`,`${Et(p,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:W,today:()=>null,api:{empty:!0}}}let m=(i.camera.aspect||1)<1,d=V_(c,u,m),M=new Map(s.nodes.map(W=>[W.id,W])),x=Ke(s.nodes),f=[...d.notes.keys()].filter(W=>M.has(W)),y=new Map(f.map(W=>[W,x(M.get(W))])),S=W=>.12+.34*Math.sqrt(Math.max(0,y.get(W))),_=l.palette,w=W=>_[W%_.length],b=new $t,g=new Ct,E=W=>(i.scene.add(W),W),R=m,A=new zs(d.beads.map(W=>new H(...W)),!1,"centripetal");A.getPointAt=(W,C)=>A.getPoint(W,C),A.getTangentAt=(W,C)=>A.getTangent(W,C);let L=(p-1)*Th,D=10,B=new Li(A,L,.13,D),T=[];for(let W=0;W<=L;W++){let C=Math.min(Math.floor(W/Th),p-2),Y=d.domainOf[C],ht=d.domainOf[C+1],ot=W/Th-C;g.set(w(ot<.5?Y:ht)),Y!==ht&&g.lerp(new Ct(l.bg),.55*Math.sin(Math.PI*ot));for(let ft=0;ft<=D;ft++)T.push(g.r,g.g,g.b)}B.setAttribute("color",new Yt(T,3));let O=E(new ne(B,new Ae({vertexColors:!0,roughness:.4,metalness:.15}))),G=E(new ue(new fe(1,20,14),new Ae({roughness:.35,metalness:.15}),p)),j=E(new ue(new fe(1,16,12),new Ae({roughness:.4}),Math.max(f.length,1)));j.count=f.length,j.frustumCulled=G.frustumCulled=!1;function V(W,C){let Y=[...new Set(c.rows[W].filter(ft=>c.rows[C].includes(ft)))].map(ft=>c.ids[ft]),ht=Bl(c.days[W],c.days[C]),ot=`${Zn(c.days[W])} and ${Zn(c.days[C])}`;return{a:W,b:C,ids:Y,apart:ht,pair:ot,tip:`${ot}: ${Et(Y.length,"note")} named on both, ${Et(ht,"day")} apart`}}let Q=new xe({color:zl,transparent:!0,opacity:.8}),et=new fe(.24,12,8),rt=u.loops.map((W,C)=>{let Y=d.beads[W.a],ht=d.beads[W.b],ot=new xi(new H(...Y),new H(...d.arcs[C]),new H(...ht)),ft=ot.getPoint(.5),Dt=E(new ne(new Li(ot,32,.035+.015*Math.min(4,W.count),6),Q)),ie=E(new ne(et,Q));return ie.position.copy(ft),{...V(W.a,W.b),k:C,count:W.count,arc:ot,body:Dt,dot:ie,mid:[ft.x,ft.y,ft.z]}}),q=[...rt].sort((W,C)=>C.count-W.count||C.apart-W.apart||W.k-C.k),J=new is(1,1.18,40),X=W=>E(new ne(J,new xe({color:W,side:Se,fog:!1}))),U=X(l.fg),z=X(l.accent);U.position.set(...d.beads[p-1]),U.scale.setScalar(.62);let gt=E(new nn(new ce,new We({color:l.accent,transparent:!0,opacity:.7})));gt.frustumCulled=!1;let pt=Gl/p,Mt=W=>-Gl/2+(W+.5)*pt,vt=(W,C)=>[Mt(W),0,Mt(C)],Tt=z_(c.rows),Pt=Tt.reduce((W,C)=>Math.max(W,C.count),1),wt=[...d.beads.map((W,C)=>({i:C,j:C})),...Tt.flatMap(W=>[{i:W.a,j:W.b,count:W.count},{i:W.b,j:W.a,count:W.count}])],Nt=new Set(rt.map(W=>`${W.a}-${W.b}`)),Ht=E(new ue(new Ie(pt*.88,.1,pt*.88),new xe({fog:!1,toneMapped:!1}),wt.length));Ht.frustumCulled=!1;let zt=[];u.domains.forEach(([W,C],Y)=>{let ht=Mt(W)-pt/2,ot=Mt(Math.min(C,p-1))+pt/2,ft=[ht,.1,ht,ot,.1,ht,ot,.1,ht,ot,.1,ot,ot,.1,ot,ht,.1,ot,ht,.1,ot,ht,.1,ht];zt.push(E(new nn(new ce().setAttribute("position",new Yt(ft,3)),new We({color:w(Y),fog:!1}))))});let Bt=r.selected||null,Wt=null,K=null,It=!e.tilted,Ut=[],Kt=()=>Wt&&d.notes.has(Wt)?Wt:Bt&&d.notes.has(Bt)?Bt:null,Zt=null;function $(){let W=Kt();if(K)return rt.filter(Y=>Y.a===K.a&&Y.b===K.b);let C=Zt===null?[]:rt.filter(Y=>Y.a===Zt||Y.b===Zt);return C.length?C:W?rt.filter(Y=>Y.ids.includes(W)):q.slice(0,gf)}let he=7,ee=Ee(he,(W,C)=>A.getPoint(((C*5-W*.18)%p+p)%p/p).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),oe=gf*2,F=Ee(oe,(W,C)=>{let Y=Ut.length,ht=W%Math.max(1,2*Y),ot=Ut[ht%Math.max(1,Y)];return ot?ot.arc.getPoint((C*.12+(ht>=Y?.5:0)+ht%Y*.137)%1).toArray():d.beads[p-1]},{size:4,color:zl,opacity:1}),bt=[ee,F],yt=0;for(let W of bt)E(W.object);i.sky({top:"#04060c",haze:"#0e121c"});let nt=W=>M.get(W)?M.get(W).name:W,P=()=>`${Et(p,"day")} \xB7 ${Et(u.domains.length,"stretch","stretches")} \xB7 ${Et(u.loops.length,"loop")}`,v=q[0]||null,k=[...f].sort((W,C)=>y.get(C)-y.get(W)).slice(0,R?4:k_),Z=W=>W.filter(C=>M.has(C));function tt(){let W=Kt(),C=W?new Set(d.daysOf.get(W)):null,Y=K?new Set(K.ids):null;for(let ot=0;ot<p;ot++){let ft=K&&(K.a===ot||K.b===ot),Dt=ft?.55:C&&C.has(ot)?.45:.24;b.makeScale(Dt,Dt,Dt).setPosition(...d.beads[ot]),G.setMatrixAt(ot,b),G.setColorAt(ot,g.set(w(d.domainOf[ot])).multiplyScalar(C&&!C.has(ot)||K&&!ft?.35:1))}f.forEach((ot,ft)=>{let Dt=S(ot)*(ot===W||Y&&Y.has(ot)?1.35:1);b.makeScale(Dt,Dt,Dt).setPosition(...d.notes.get(ot)),j.setMatrixAt(ft,b),j.setColorAt(ft,g.set(_[(M.get(ot).cluster||0)%_.length]).multiplyScalar(Y&&!Y.has(ot)||W&&ot!==W?.25:.8))});for(let ot of[G,j])ot.instanceMatrix.needsUpdate=!0,ot.instanceColor&&(ot.instanceColor.needsUpdate=!0),ot.boundingSphere=null;let ht=[];if(W)for(let ot of d.daysOf.get(W))ht.push(...d.notes.get(W),...d.beads[ot]);gt.geometry.dispose(),gt.geometry=new ce().setAttribute("position",new Yt(ht,3))}function ct(){let W=Kt(),C=W?new Set(d.daysOf.get(W)):null;wt.forEach((Y,ht)=>{let ot=K&&(Y.i===K.a&&Y.j===K.b||Y.i===K.b&&Y.j===K.a),ft=!K&&!C?!0:ot||C&&C.has(Y.i)&&C.has(Y.j)||K&&Y.i===Y.j&&(Y.i===K.a||Y.i===K.b);Y.i===Y.j?g.set(w(d.domainOf[Y.i])):g.set(Re(l.bg,Nt.has(`${Math.min(Y.i,Y.j)}-${Math.max(Y.i,Y.j)}`)?zl:mf,.3+.7*(Y.count/Pt))),ot&&g.set(l.fg),ft||g.lerp(new Ct(l.bg),.75),b.makeScale(1,1,1).setPosition(...vt(Y.i,Y.j)),Ht.setMatrixAt(ht,b),Ht.setColorAt(ht,g)}),Ht.instanceMatrix.needsUpdate=!0,Ht.instanceColor&&(Ht.instanceColor.needsUpdate=!0),Ht.boundingSphere=null}let dt=W=>({title:`Open the journal of ${c.days[W]}`,run:()=>o(c.paths[W])});function st(){let W=Kt(),C=[],Y=(ht,ot)=>({text:Qt(nt(ht),26),at:d.notes.get(ht),dy:14,run:()=>at(ht),title:`Open ${nt(ht)}`,...ot});if(It){u.domains.forEach(([ot,ft],Dt)=>{ft-ot>=3&&C.push({text:Zn(c.days[ot]),at:[Mt(ot),0,-Gl/2-1],color:w(Dt)})});let ht=K?[K.a,K.b]:W?d.daysOf.get(W).slice(-3):[0,p-1];for(let ot of ht)C.push({text:Zn(c.days[ot]),at:[-Gl/2-2.6,0,Mt(ot)],strong:!!K,...K?dt(ot):{}})}else{if(W&&C.push(Y(W,{text:Qt(nt(W),34),strong:!0,dy:-22})),K)for(let ht of[K.a,K.b])C.push({text:Zn(c.days[ht]),at:d.beads[ht],strong:!0,dy:-20,...dt(ht)});K||u.domains.forEach(([ht,ot],ft)=>{let Dt=d.knots[ft];ot-ht>=3&&C.push({text:`${Zn(c.days[ht])} \u2013 ${Zn(c.days[Math.min(ot,p-1)])}`,at:[Dt.c[0],Dt.c[1]-Dt.r,Dt.c[2]],color:w(ft),dy:16,strong:!0})});for(let ht of K?Z(K.ids).slice(0,6):W?[]:k)ht!==W&&C.push(Y(ht))}t.labels(C)}function ut(){let W=Bt&&d.notes.has(Bt)&&M.has(Bt)?Bt:null,C={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},Y={label:"Clear",title:"Show the whole strand",run:()=>lt(null)},ht=It?"A square is two days: press one":"Pick a day, a note or a loop",ot=v?[{label:"Strongest loop",title:v.tip,run:()=>I(v)}]:[];if(K){let ft=Z(K.ids);ht=ft.length?`${K.pair} both name ${Qt(ft.map(nt).join(", "),R?40:80)}`:`${K.pair} name no note in common`,ot=[...ft.slice(0,R?1:3).map(Dt=>({label:Qt(nt(Dt),18),title:`Open ${nt(Dt)}`,run:()=>at(Dt)})),...R?[]:[K.a,K.b].map(Dt=>({label:Zn(c.days[Dt]),...dt(Dt)})),Y]}else if(W){let ft=rt.filter(Dt=>Dt.ids.includes(W));ht=`${Qt(nt(W),40)} \xB7 named on ${Et(d.daysOf.get(W).length,"day")} \xB7 in ${Et(ft.length,"loop")}`,ot=[...ft.length?[{label:"Its strongest loop",title:ft[0].tip,run:()=>I(q.find(Dt=>Dt.ids.includes(W)))}]:[],Y]}t.controls({lines:[ht],buttons:[...ot,C]})}function Rt(){Ut=It?[]:$();for(let W of rt)W.body.visible=W.dot.visible=Ut.includes(W);for(let W of[O,G,j,gt,ee.object])W.visible=!It;U.visible=!It,F.object.visible=!It&&Ut.length>0,Ht.visible=It;for(let W of zt)W.visible=It;z.visible=!It&&!!(Bt&&d.notes.has(Bt)&&M.has(Bt)),z.visible&&(z.position.set(...d.notes.get(Bt)),z.scale.setScalar(S(Bt)+.25)),It?ct():tt(),F.tick(yt),st(),ut(),t.stat(P())}function I(W){K=W,Zt=null,Rt(),h()}function lt(W){Bt=W,K=null,Rt(),h()}function at(W){Bt=W,K=null,Rt(),h(),o(W)}let St=W=>`${c.days[W]} \xB7 ${Et(new Set(c.rows[W]).size,"note")} named`,At=[...d.beads.map((W,C)=>({at:W,r:.4,key:{kind:"day",id:C,tip:St(C)}})),...f.map(W=>({at:d.notes.get(W),r:S(W),key:{kind:"note",id:W,tip:nt(W)}}))],Ft=[...d.beads.map((W,C)=>({at:vt(C,C),r:pt*.45,key:{kind:"day",id:C,tip:St(C)}})),...Tt.flatMap(W=>{let C=V(W.a,W.b).tip;return[[W.a,W.b],[W.b,W.a]].map(([Y,ht])=>({at:vt(Y,ht),r:pt*.45,key:{kind:"cell",id:`${Y}-${ht}`,tip:C}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${u.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:w(0),text:"a day; one colour a stretch"},{color:zl,text:"a loop: far-apart days, same notes"},{color:mf,text:"grid: notes two days share"}],insights:v?[{text:`Strongest loop: ${v.pair} name the same ${Et(v.count,"note")}, ${Et(v.apart,"day")} apart.`,label:"Show it",run:()=>I(v)}]:[]}),Rt(),{targets:()=>It?Ft:[...At,...Ut.map(W=>({at:W.mid,r:.7,under:!0,key:{kind:"loop",id:W.k,tip:W.tip}}))],click(W){if(W.kind==="note")at(W.id);else if(W.kind==="day")o(c.paths[W.id]);else if(W.kind==="loop")I(rt[W.id]);else{let[C,Y]=W.id.split("-").map(Number),ht=Math.min(C,Y),ot=Math.max(C,Y);I(rt.find(ft=>ft.a===ht&&ft.b===ot)||V(ht,ot))}},hover(W){let C=W&&W.kind==="note"?W.id:null,Y=!It&&W&&W.kind==="day"?W.id:null;W&&W.kind==="loop"||(C!==Wt||Y!==Zt)&&(Wt=C,Zt=Y,Rt())},frame(){U.quaternion.copy(i.camera.quaternion),z.quaternion.copy(i.camera.quaternion)},relabel(){It=!e.tilted,Zt=Wt=null,Rt(),h()},update(W){"selected"in W&&(Bt=W.selected||null,K=null,Rt())},tick(W){yt=W;for(let C of bt)C.tick(W)},fits:W=>W<1===R,stat:P,today:()=>v?{text:`Strongest loop: ${v.pair} name the same ${Et(v.count,"note")}, ${Et(v.apart,"day")} apart`,label:"Show them",run:()=>I(v)}:null,api:{layout:()=>d,loops:()=>rt.map(W=>({a:W.a,b:W.b,count:W.count,ids:W.ids,mid:W.mid})),drawn:()=>Ut.map(W=>W.k).sort((W,C)=>W-C),shown:()=>K&&K.k!==void 0?K.k:null,pair:()=>K?{a:K.a,b:K.b,ids:K.ids}:null,cell:vt,selected:()=>Bt,notes:()=>f,show:W=>I(rt[W])},dispose(){for(let W of bt)i.scene.remove(W.object),W.object.geometry.dispose(),W.object.material.dispose();Q.dispose(),et.dispose(),J.dispose()}}}};var fs=18,Zi="#60a5fa",ds="#f59e0b",So=864e5,Yn=fs*.8,G_=600,H_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],W_=140,Hl={long:40,across:24,tallLong:42,tallAcross:20};function Z_(i,t){let e=new Map;for(let o of i)!ke(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/So);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function Zl(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var Wl=i=>2+.45*Math.abs(i),_f=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},Mf=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function vf(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var Sf=i=>{let t=vf(i);return e=>(t(e)-.5)*Yn*2},bf=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function yf(i,t,e=null){let{from:n,to:s}=_f(t),r=Sf(t),{byId:o,clusters:a}=Mf(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((d,M)=>({cluster:d,angle:M*l})),c=e&&t.day.has(e)?Zl(t.older,e):null,u=c&&Zl(t.newer,e),p=c?r(t.day.get(e)):0,m=new Map;for(let d of t.day.keys()){let[M,x]=bf(rn(d)),f=a.indexOf(o.get(d).cluster||0)*l+(M-.5)*l*.8,y=r(t.day.get(d)),S=fs*(.25+.65*x);if(c){let _=Wl(y-p);S=d===e?0:c.has(d)||u.has(d)?_*(.2+.65*x):Math.max(S,_+2+3*x)}m.set(d,[Math.cos(f)*S,y,Math.sin(f)*S])}return{pos:m,from:n,to:s,sectors:h,axis:[[0,-Yn,0],[0,Yn,0]]}}function Y_(i,t,e){let{from:n,to:s}=_f(t),r=vf(t),{byId:o,clusters:a}=Mf(i,t),l=e?Hl.tallLong:Hl.long,h=e?Hl.tallAcross:Hl.across,c=h/Math.max(a.length,1),u=a.map((d,M)=>({cluster:d,at:-h/2+(M+.5)*c,width:c})),p=d=>(r(d)-.5)*l,m=new Map;for(let d of t.day.keys()){let[M]=bf(rn(d)),x=u[a.indexOf(o.get(d).cluster||0)],f=p(t.day.get(d)),y=x.at+(M-.5)*x.width*.7;m.set(d,e?[y,0,f]:[f,0,y])}return{pos:m,lanes:u,long:l,across:h,from:n,to:s,timeAt:p}}function X_(i,t){let e=new Date(i*So),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/So<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/So;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${H_[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var Ah=i=>new Date(i*So).toISOString().slice(0,10),wf={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let u=Z_(s.nodes,s.links),p=[...u.day.keys()];if(p.length<2){let v=()=>Et(p.length,"dated note");return t.stat(v()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${Et(p.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:v,today:()=>null,api:{empty:!0}}}let m=new Map(s.nodes.map(v=>[v.id,v])),d=Ke(s.nodes),M=v=>m.get(v).name,x=new Map((s.clusters||[]).map(v=>[v.id,v.name])),f=v=>.28+.62*Math.sqrt(Math.max(0,d(m.get(v)))),y=h.palette,S=v=>y[(m.get(v).cluster||0)%y.length],_=new $t,w=new Ct,b=(v,k=i.scene)=>(k.add(v),v),g=(v,k,Z)=>new nn(new ce().setAttribute("position",new Yt(v,3)),new We({color:k,transparent:!0,opacity:Z,depthWrite:!1})),E=v=>{for(let k of[...v.children])v.remove(k),k.geometry&&k.geometry.dispose(),k.material&&k.material.dispose()},R=(i.camera.aspect||1)<1,A=Y_(s.nodes,u,R),{from:L,to:D}=A,B=Sf(u),T=X_(L,D).reduceRight((v,k)=>!v.length||B(v[0].day)-B(k.day)>Yn*.16?[k,...v]:v,[]),O=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),G=r.selected&&u.day.has(r.selected)?r.selected:null,j=null,V=!e.tilted,Q=yf(s.nodes,u,G),et=()=>V?A.pos:Q.pos,rt=new Map(p.map(v=>[v,[...et().get(v)]])),q=null,J=new Map,X=v=>(J.has(v)||J.set(v,{past:Zl(u.older,v),future:Zl(u.newer,v)}),J.get(v)),U=()=>G||j,z=b(new ue(new fe(1,20,14),new Ae({roughness:.35,metalness:.15}),p.length));z.frustumCulled=!1;let gt=[];for(let[v,k]of u.older)for(let Z of k)gt.push([Z,v]);let pt=b(g(new Array(gt.length*6).fill(0),h.muted,.14));pt.frustumCulled=!1;let Mt=b(new He),vt=b(new He),Tt=b(new He),Pt=[],wt=null,Nt=Ee(24,(v,k)=>[0,((v/24+k*.03)%1-.5)*Yn*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});b(Nt.object),i.sky({top:"#03050b",haze:"#0b1020"});let Ht=T.map(()=>[0,0,0]);function zt(){if(E(Tt),V){let k=A.across/2,Z=[],tt=(ct,dt)=>R?[dt,-.4,ct]:[ct,-.4,dt];for(let ct of T){let dt=A.timeAt(ct.day);Z.push(...tt(dt,-k),...tt(dt,k))}for(let ct of A.lanes)Z.push(...tt(-A.long/2,ct.at-ct.width/2),...tt(A.long/2,ct.at-ct.width/2));Z.push(...tt(-A.long/2,k),...tt(A.long/2,k)),b(g(Z,h.muted,.22),Tt);return}b(g([...Q.axis[0],...Q.axis[1]],h.muted,.5),Tt),[-Yn,...T.map(k=>B(k.day))].forEach((k,Z)=>{let tt=[],ct=fs*1.05;for(let st=0;st<96;st++)tt.push(Math.cos(st/96*Math.PI*2)*ct,k,Math.sin(st/96*Math.PI*2)*ct);b(new Dr(new ce().setAttribute("position",new Yt(tt,3)),new We({color:Zi,transparent:!0,opacity:Z?.22:.45,depthWrite:!1})),Tt);let dt=b(new ne(new gi(ct,96),new xe({color:"#16233f",transparent:!0,opacity:Z?.05:.4,side:Se,depthWrite:!1})),Tt);dt.rotation.x=-Math.PI/2,dt.position.y=k})}function Bt(){if(E(vt),!G||V)return;let v=Q.pos.get(G)[1],k=X(G);for(let[Z,tt,ct,dt]of[[v+Yn,Zi,-1,k.past.size],[Yn-v,ds,1,k.future.size]]){if(Z<.5||!dt)continue;let st=Wl(0),ut=Wl(Z),Rt=b(new ne(new _e(ct>0?ut:st,ct>0?st:ut,Z,72,1,!0),new Ae({color:tt,emissive:tt,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:Se,depthWrite:!1})),vt);Rt.position.y=v+ct*Z/2;let I=[];for(let lt=0;lt<72;lt++){let at=lt/72*Math.PI*2,St=(lt+1)/72*Math.PI*2;for(let[At,Ft]of[[ut,v+ct*Z],[st,v]])I.push(Math.cos(at)*At,Ft,Math.sin(at)*At,Math.cos(St)*At,Ft,Math.sin(St)*At);lt%6===0&&I.push(Math.cos(at)*st,v,Math.sin(at)*st,Math.cos(at)*ut,v+ct*Z,Math.sin(at)*ut)}b(g(I,tt,.28),vt)}}function Wt([v,k]){let Z=new H(...rt.get(v)),tt=new H(...rt.get(k)),ct=Z.clone().add(tt).multiplyScalar(.5),dt=Z.distanceTo(tt)*.14;if(V)ct.add(R?new H(dt,0,0):new H(0,0,-dt));else{let st=new H(ct.x,0,ct.z);st.lengthSq()>.01&&ct.add(st.normalize().multiplyScalar(dt))}return new xi(Z,ct,tt)}function K(){E(Mt),wt&&(wt.object.removeFromParent(),wt.object.geometry.dispose(),wt.object.material.dispose(),wt=null);let v=U(),k=v?X(v):null;if(Pt=v?gt.filter(([st,ut])=>k.past.has(st)&&(ut===v||k.past.has(ut))||k.future.has(ut)&&(st===v||k.future.has(st))):[],pt.material.opacity=v?.04:.14,!Pt.length)return;let Z=Pt.map(Wt),tt=[[],[]];Pt.forEach(([st,ut],Rt)=>{let I=k.future.has(ut),lt=st===v||ut===v;if(Pt.length<=W_)b(new ne(new Li(Z[Rt],20,lt?.1:.05,6),new xe({color:I?ds:Zi,transparent:!0,opacity:lt?.95:.6})),Mt);else{let at=Z[Rt].getPoints(12);for(let St=0;St<12;St++)tt[I?1:0].push(...at[St].toArray(),...at[St+1].toArray())}}),tt.forEach((st,ut)=>{st.length&&b(g(st,ut?ds:Zi,.7),Mt)});let ct=Math.min(Z.length,80),dt=new H;wt=Ee(ct*2,(st,ut)=>Z[st%ct].getPoint((ut*.25+Math.floor(st/ct)*.5+st%ct*.137)%1,dt).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),b(wt.object),wt.tick(0)}function It(){let v=U(),k=v?X(v):null;p.forEach((tt,ct)=>{let dt=!k||tt===v||k.past.has(tt)||k.future.has(tt),st=f(tt)*(tt===v?1.4:dt?1:.6)*(V?.75:1);_.makeScale(st,st,st).setPosition(...rt.get(tt)),z.setMatrixAt(ct,_),k?tt===v?w.set(h.accent):k.past.has(tt)?w.set(Zi):k.future.has(tt)?w.set(ds):w.set(S(tt)).multiplyScalar(.25):w.set(S(tt)),z.setColorAt(ct,w)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),z.boundingSphere=null;let Z=pt.geometry.attributes.position;gt.forEach(([tt,ct],dt)=>{Z.array.set(rt.get(tt),dt*6),Z.array.set(rt.get(ct),dt*6+3)}),Z.needsUpdate=!0,pt.geometry.computeBoundingSphere()}let Ut=()=>G?`${M(G)} \xB7 ${Et(X(G).past.size,"note")} in its past \xB7 ${Et(X(G).future.size,"note")} in its future`:`${Et(p.length,"dated note")} \xB7 ${Et(gt.length,"link")} \xB7 ${Bl(Ah(L),Ah(D))} days`,Kt=v=>[...v].sort((k,Z)=>d(m.get(Z))-d(m.get(k)));function Zt(){let v=U(),k=v?X(v):null,Z=[],tt=[],ct=(dt,st)=>({text:Qt(M(dt),28),at:rt.get(dt),dy:-16,run:()=>nt(dt),title:`Open ${M(dt)}`,...st});if(v){Z.push(ct(v,{text:Qt(M(v),34),strong:!0,dy:-20}));for(let[dt,st,ut]of[[u.older.get(v),Zi,16],[u.newer.get(v),ds,-16]])for(let Rt of Kt(dt).slice(0,4))Z.push(ct(Rt,{color:st,dy:ut}));V||(k.past.size&&Z.push({text:`Rested on ${k.past.size}`,at:[0,-Yn,0],dy:16,color:Zi,strong:!0}),k.future.size&&Z.push({text:`Could have touched ${k.future.size}`,at:[0,Yn,0],dy:-16,color:ds,strong:!0}))}if(T.forEach((dt,st)=>Z.push({text:dt.text,at:Ht[st],color:h.muted,dy:V&&!R?14:0})),V)A.lanes.forEach((dt,st)=>{let ut=-A.long/2-.6,Rt=dt.at;tt.push({text:Qt(x.get(dt.cluster)||"No topic",R?12:22),at:R?[Rt,0,ut]:[ut,0,Rt-dt.width*.32],color:y[dt.cluster%y.length],...R?{dy:-(st%3)*22}:{side:"right",dx:12}})});else if(!v)for(let dt of Q.sectors.slice(0,6))Z.push({text:Qt(x.get(dt.cluster)||"No topic",20),at:[Math.cos(dt.angle)*fs*.95,Yn+3,Math.sin(dt.angle)*fs*.95],color:y[dt.cluster%y.length]});if(!v)for(let dt of Kt(p).slice(0,4))Z.push(ct(dt));Z.splice(v?1:Z.length,0,...tt),t.labels(Z)}function $(){T.forEach((v,k)=>{let Z=Ht[k];if(V){let tt=A.timeAt(v.day),ct=-A.across/2-.7;Z.splice(0,3,...R?[A.across/2+.6,0,tt]:[tt,0,-ct])}else Z.splice(0,3,-Math.cos(e.yaw)*fs*1.1,B(v.day),Math.sin(e.yaw)*fs*1.1)})}function he(){let v=G,k=(dt,st)=>[...dt].sort((ut,Rt)=>st*(u.day.get(ut)-u.day.get(Rt)))[0],Z=v&&k(u.older.get(v),-1),tt=v&&k(u.newer.get(v),1),ct=ee();t.controls({lines:v?[`${Qt(M(v),40)} \xB7 ${Zn(Ah(u.day.get(v)))}`]:["Pick a note to open its cones"],buttons:[...Z?[{label:"Earlier",title:`Step back to ${M(Z)}`,run:()=>nt(Z)}]:[],...tt?[{label:"Later",title:`Step on to ${M(tt)}`,run:()=>nt(tt)}]:[],...v?[{label:"Clear",title:"Show every note",run:()=>yt(null)}]:ct?[{label:"Furthest reach",title:`Show ${M(ct)}`,run:()=>nt(ct)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let ee=()=>{let v=p.reduce((k,Z)=>k&&X(k).future.size>=X(Z).future.size?k:Z,null);return v&&X(v).future.size?v:null};function oe(){K(),It(),Zt(),t.stat(Ut()),he()}function F(){Q=yf(s.nodes,u,G),q={start:performance.now(),from:new Map(p.map(v=>[v,[...rt.get(v)]]))},Nt.object.visible=!V,Bt(),c()}function bt(){if(!q)return;let v=O?1:Math.min(1,(performance.now()-q.start)/G_),k=v*v*(3-2*v),Z=et();for(let tt of p){let ct=q.from.get(tt),dt=Z.get(tt),st=rt.get(tt);for(let ut=0;ut<3;ut++)st[ut]=ct[ut]+(dt[ut]-ct[ut])*k}v>=1&&(q=null),K(),It(),q&&c()}function yt(v){G=v&&u.day.has(v)?v:null,j=null,F(),oe()}function nt(v){yt(v),a(v)}let P=ee();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:Zi,text:"what it rested on"},{color:ds,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:P?[{text:`${Qt(M(P),40)} reaches the most: ${Et(X(P).future.size,"note")} in its future.`,label:"Show it",run:()=>nt(P)}]:[]}),E(vt),zt(),Bt(),$(),Nt.object.visible=!V,oe(),{targets:()=>p.map(v=>({at:rt.get(v),r:f(v),key:{kind:"note",id:v,tip:`${M(v)} \xB7 ${m.get(v).born}`}})),tick(v){Nt.tick(v),wt&&wt.tick(v)},frame(){bt(),$()},click(v){v.kind==="note"&&nt(v.id)},hover(v){let k=v&&v.kind==="note"?v.id:null;k!==j&&(j=k,G||(K(),It(),Zt()))},update(v){"selected"in v&&v.selected!==G&&yt(v.selected)},relabel(){V=!e.tilted,zt(),F(),$(),oe()},fits:v=>v<1===R,keep:()=>V&&R?[[0,0,-A.long/2-A.long*.13]]:[],stat:Ut,today:()=>{let v=ee();return v?{text:`${M(v)} reaches the most: ${Et(X(v).future.size,"note")} in its future`,label:"Show it",run:()=>{yt(v),c()}}:null},api:{layout:()=>Q,graph:()=>u,cones:v=>X(v),selected:()=>G,notes:()=>p,pos:()=>Object.fromEntries(rt),settled:()=>!q,lit:()=>G?Pt.length:0,walls:()=>vt.children.filter(v=>v.isMesh).length,curves:()=>Mt.children.length,coneRadius:Wl},dispose(){E(Mt),E(vt),E(Tt)}}}};function bo(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!ke(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function sr(i,t,{max:e=120,hubs:n=0}={}){let s=Ke(i),{own:r,adj:o}=bo(i,t,{hubs:!!n}),a=new Set,l=[];for(let M of[...o.keys()].sort()){if(a.has(M)||!o.get(M).size)continue;let x=[M];a.add(M);for(let f=0;f<x.length;f++)for(let y of o.get(x[f]))a.has(y)||(a.add(y),x.push(y));x.length>l.length&&(l=x)}let h=(M,x)=>s(r.get(x))-s(r.get(M))||(M<x?-1:1),c=M=>!!r.get(M).moc,p=[...l.filter(c).sort((M,x)=>o.get(x).size-o.get(M).size||(M<x?-1:1)).slice(0,n),...l.filter(M=>!c(M)).sort(h)].slice(0,e),m=new Map(p.map((M,x)=>[M,x])),d=[];for(let M of p)for(let x of o.get(M))m.has(x)&&m.get(M)<m.get(x)&&d.push([m.get(M),m.get(x)]);return{ids:p,bars:d,own:r,imp:s}}function rr(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=rn(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let u=r[h][0]-r[c][0],p=r[h][1]-r[c][1],m=6/(u*u+p*p+.01);a[h][0]+=u*m,a[h][1]+=p*m,a[c][0]-=u*m,a[c][1]-=p*m}for(let[h,c]of t){let u=r[c][0]-r[h][0],p=r[c][1]-r[h][1],m=Math.hypot(u,p)||1e-6,d=(m-n)*.08;a[h][0]+=u*d,a[h][1]+=p*d,a[c][0]-=u*d,a[c][1]-=p*d}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,u=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*u,r[h][1]+=a[h][1]*u}}return r}function J_(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let u=(s[c][c]-s[h][h])/(2*s[h][c]),p=Math.sign(u||1)/(Math.abs(u)+Math.sqrt(u*u+1)),m=1/Math.sqrt(p*p+1),d=p*m;for(let M=0;M<n;M++){let x=s[M][h],f=s[M][c];s[M][h]=m*x-d*f,s[M][c]=d*x+m*f}for(let M=0;M<n;M++){let x=s[h][M],f=s[c][M];s[h][M]=m*x-d*f,s[c][M]=d*x+m*f}for(let M=0;M<n;M++){let x=r[M][h],f=r[M][c];r[M][h]=m*x-d*f,r[M][c]=d*x+m*f}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function j_(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function q_(i,t){let{values:e,vectors:n}=J_(j_(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var Ef=.05,ps=(i,t=Ef)=>i>t?1:i<-t?-1:0;function Rh(i,t=Ef){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][ps(r,t)+1].push(o)),{up:e,down:n,rest:s}}function Tf(i,t,{max:e=100}={}){let{ids:n,bars:s}=sr(i,t,{max:e});return{ids:n,bars:s,pos:rr(n,s),modes:n.length>=3?q_(n.length,s):[]}}var Af=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function Rf({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=Af(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${Et(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let u=h.map((p,m)=>[p,m]).filter(([p,m])=>p===1&&!e.includes(m)).length;return u&&c.push({text:`${Et(u,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function Cf({bars:i,vector:t,freq:e,k:n,count:s},r){let o=d=>ps(t[d]),a=t.filter((d,M)=>o(M)>0).length,l=t.filter((d,M)=>o(M)<0).length,h=i.filter(([d,M])=>o(d)*o(M)<0).length,c=t.indexOf(Math.max(...t)),u=t.indexOf(Math.min(...t)),p=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${Et(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==u&&p.push({text:`${r(c)} and ${r(u)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let m=t.filter((d,M)=>o(M)===0).length;return m&&p.push({text:`${Et(m,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:p,freq:e,count:s}}function If({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([u,p],m)=>{e[m]&&(o[u]++,o[p]++)});let a=s.filter(u=>!o[u]&&!n.includes(u)),l=Af(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${Et(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${Et(a.length,"note")} are off the backbone. ${r(a[0])} has ${Et(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function Pf({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let _ of e)l[_]=0;let h=t.map(([_,w])=>{let b=[0,1,2].map(E=>i[w][E]-i[_][E]),g=Math.hypot(...b)||1e-9;return{L:g,c:b.map(E=>E/g)}}),c=o,u=_=>{let w=new Float64Array(3*a);t.forEach(([b,g],E)=>{let{L:R,c:A}=h[E],L=0;for(let D=0;D<3;D++)L+=A[D]*(_[3*g+D]-_[3*b+D]);L/=R;for(let D=0;D<3;D++)w[3*g+D]+=A[D]*L,w[3*b+D]-=A[D]*L});for(let b=0;b<a;b++)for(let g=0;g<3;g++)w[3*b+g]=l[b]?w[3*b+g]+c*_[3*b+g]:0;return w},p=new Float64Array(3*a),m=0;for(let _=0;_<a;_++)if(l[_]&&n[_])for(let w=0;w<3;w++)p[3*_+w]=n[_][w],m+=p[3*_+w]**2;let d=new Float64Array(3*a),M=Float64Array.from(p),x=Float64Array.from(p),f=M.reduce((_,w)=>_+w*w,0);for(let _=0;_<s&&f>r*Math.max(m,1e-30);_++){let w=u(x),b=0;for(let A=0;A<x.length;A++)b+=x[A]*w[A];if(b<=0)break;let g=f/b,E=0;for(let A=0;A<d.length;A++)d[A]+=g*x[A],M[A]-=g*w[A],E+=M[A]*M[A];let R=E/f;f=E;for(let A=0;A<x.length;A++)x[A]=M[A]+R*x[A]}let y=Array.from({length:a},(_,w)=>[d[3*w],d[3*w+1],d[3*w+2]]),S=t.map(([_,w],b)=>{let{L:g,c:E}=h[b],R=0;for(let A=0;A<3;A++)R+=E[A]*(y[w][A]-y[_][A]);return R/g});return{u:y,force:S,residual:m?Math.sqrt(f/m):0}}function Uf(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=sr(i,t,{max:e}),l=s.length,h=rr(s,r),c=Math.max(1e-9,...s.map(x=>a(o.get(x)))),u=10,p=s.map((x,f)=>[h[f][0],(.5-a(o.get(x))/c)*2*u,h[f][1]]),m=Math.min(l,Math.max(3,Math.round(l*n))),d=[...Array(m).keys()],M=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:p,bars:r,fixed:d,loads:M.map(x=>[0,-x,0]),weight:M,ground:d.map(x=>s[x])}}function Nf(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var Q_=.01,Ff="#60a5fa",Ch="#f87171",Df="#f59e0b",Lf={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Uf(e.nodes,e.links);if(l.ids.length<4){let U=()=>Et(l.ids.length,"linked note");return t.stat(U()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${Et(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:U,today:()=>null,api:{empty:!0}}}let h=Pf(l,{sway:Q_}),c=Nf(l,h),u=new Map(e.nodes.map(U=>[U.id,U])),p=Ke(e.nodes),m=l.ids.length,d=U=>u.get(l.ids[U]).name,M=new Map(l.ids.map((U,z)=>[U,z])),x=U=>.3+.55*Math.sqrt(Math.max(0,p(u.get(l.ids[U])))),f=Math.max(...c.carry,1e-9),y=o.palette,S=new $t,_=new ze,w=new Ct,b=new H(0,1,0),g=U=>(i.scene.add(U),U),E=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let R=[!1,!0].map(U=>{let z=[];l.bars.forEach(([Mt,vt],Tt)=>{if(h.force[Tt]<0!==U)return;let Pt=Math.min(6,Math.round(1+5*c.carry[Tt]/f));for(let wt=0;wt<Pt;wt++)z.push({i:Mt,j:vt,phase:(Tt*.618+wt/Pt)%1,dir:U?-1:1})});let gt=(Mt,vt)=>{let Tt=z[Mt],Pt=((Tt.phase+Tt.dir*vt*.12)%1+1)%1,wt=l.pos[Tt.i],Nt=l.pos[Tt.j];return[wt[0]+(Nt[0]-wt[0])*Pt,wt[1]+(Nt[1]-wt[1])*Pt,wt[2]+(Nt[2]-wt[2])*Pt]},pt=Ee(z.length,gt,{color:U?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return g(pt.object),pt}),A=g(new ue(new fe(1,16,12),new Ae({roughness:.45}),m)),L=g(new ue(new _e(1,1,1,8,1),new Ae({roughness:.6}),Math.max(l.bars.length,1))),D=U=>.03+.17*Math.sqrt(c.carry[U]/f),B=n.selected&&M.has(n.selected)?M.get(n.selected):null,T=null,O=null,G=U=>l.bars.map((z,gt)=>z[0]===U||z[1]===U?gt:-1).filter(z=>z>=0),j=U=>h.force[U]<0?"pushed":"pulled",V=U=>c.carry[U].toFixed(c.carry[U]<10?2:1),Q=()=>{if(T!=null)return`${d(l.bars[T][0])} \u2013 ${d(l.bars[T][1])} \xB7 ${j(T)} with ${V(T)}`;let U=O??B;if(U!=null){let z=G(U),gt=z.reduce((pt,Mt)=>pt+c.carry[Mt],0);return`${d(U)} \xB7 ${E.has(U)?"ground":`sags ${c.sag[U].toFixed(2)}`} \xB7 ${Et(z.length,"bar")} carrying ${gt.toFixed(1)}`}return`${Et(m,"note")} \xB7 ${Et(l.bars.length,"bar")} \xB7 ${Et(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((z,gt)=>z+gt,0).toFixed(1)}`};function et(){let U=O??B,z=new Set(U!=null?G(U):T!=null?[T]:[]),gt=new Set(T!=null?l.bars[T]:[]);for(let vt=0;vt<m;vt++){let Tt=x(vt)*(vt===U?1.4:1);S.makeScale(Tt,Tt,Tt).setPosition(...l.pos[vt]),A.setMatrixAt(vt,S);let Pt=(U!=null||T!=null)&&vt!==U&&!gt.has(vt)&&!G(vt).some(wt=>z.has(wt));w.set(E.has(vt)?Df:y[(u.get(l.ids[vt]).cluster||0)%y.length]),vt===U&&w.set(o.fg),Pt&&w.multiplyScalar(.25),A.setColorAt(vt,w)}l.bars.forEach(([vt,Tt],Pt)=>{let wt=new H(...l.pos[vt]),Nt=new H(...l.pos[Tt]),Ht=Nt.clone().sub(wt),zt=Ht.length()||1e-6,Bt=D(Pt)*(z.has(Pt)?1.6:1);_.setFromUnitVectors(b,Ht.normalize()),S.compose(wt.add(Nt).multiplyScalar(.5),_,new H(Bt,zt,Bt)),L.setMatrixAt(Pt,S),w.set(h.force[Pt]<0?Ch:Ff),(U!=null||T!=null)&&!z.has(Pt)&&w.multiplyScalar(.25),L.setColorAt(Pt,w)});for(let vt of[A,L])vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0);let pt=[],Mt=(vt,Tt,Pt)=>pt.push({text:Qt(Tt,34),at:l.pos[vt],dy:-14,color:Pt});if(U!=null)pt.push({text:Qt(d(U),34),at:l.pos[U],strong:!0,dy:-18,run:()=>rt(U),title:`Open ${d(U)}`});else if(T==null){if(c.sag[c.sagging]>0&&Mt(c.sagging,`${d(c.sagging)} sags most`,o.fg),c.weakest>=0){let[vt,Tt]=l.bars[c.weakest];Mt(c.sag[vt]>=c.sag[Tt]?vt:Tt,"closest to buckling",Ch)}}else for(let vt of l.bars[T])Mt(vt,d(vt),o.fg);t.labels(pt),t.stat(Q())}function rt(U){B=U,T=null,et(),a(),s(l.ids[U])}let q=U=>[0,1,2].map(z=>(l.pos[l.bars[U][0]][z]+l.pos[l.bars[U][1]][z])/2),J=[...l.ids.map((U,z)=>({at:l.pos[z],r:x(z),key:{kind:"note",id:U,tip:`${d(z)} \xB7 ${E.has(z)?"ground":`sags ${c.sag[z].toFixed(2)}`}`}})),...l.bars.map((U,z)=>({at:q(z),r:Math.max(D(z)*2,.35),key:{kind:"bar",id:String(z),tip:`${d(U[0])} \u2013 ${d(U[1])} \xB7 ${j(z)} with ${V(z)}`}}))];return(()=>{let U=Rf({n:m,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},d);t.explain({plain:U.plain,about:U.about,legend:[{color:Ff,text:"pulled"},{color:Ch,text:"pushed"},{color:Df,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:U.insights.map(z=>({text:z.text,label:z.label,run:()=>{z.bar!=null?(T=z.bar,B=null,et(),a()):rt(z.note)}}))})})(),et(),{targets:()=>J,tick(U){for(let z of R)z.tick(U)},click(U){U.kind==="note"?rt(M.get(U.id)):U.kind==="bar"&&(T=+U.id,B=null,et(),a())},hover(U){let z=U&&U.kind==="note"?M.get(U.id):null;z!==O&&(O=z,et())},update(U){"selected"in U&&(B=U.selected&&M.has(U.selected)?M.get(U.selected):null,T=null,et())},stat:Q,today:()=>c.busiest<0?null:{text:`${d(l.bars[c.busiest][0])} \u2013 ${d(l.bars[c.busiest][1])} carries the most (${V(c.busiest)}), ${j(c.busiest)}`,label:"Show it",run:()=>{T=c.busiest,B=null,et(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>B==null?null:l.ids[B],bar:()=>T,notes:()=>l.ids},dispose(){A.material.dispose(),L.material.dispose()}}}};var Ih="#f59e0b",Ph="#38bdf8",K_=6,$_=.18,kf=44,Bf={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Tf(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let nt=()=>Et(h,"linked note");return t.stat(nt()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${Et(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:nt,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(nt=>[nt.id,nt])),u=nt=>c.get(l.ids[nt]).name,p=new Map(l.ids.map((nt,P)=>[nt,P])),m=new Ct(Ih),d=new Ct(Ph),M=new Ct(o.bg).lerp(new Ct(o.muted),.12),x=new $t,f=new Ct,y=nt=>(i.scene.add(nt),nt),S=l.pos.map(nt=>nt[0]),_=l.pos.map(nt=>nt[1]),w=2,b=Math.min(...S)-w,g=Math.max(...S)+w,E=Math.min(..._)-w,R=Math.max(..._)+w,A=(b+g)/2,L=(E+R)/2,D=g-b,B=R-E,T=nt=>[l.pos[nt][0]-A,l.pos[nt][1]-L],O=Math.max(K_,$_*Math.max(D,B)),G=new _i(D,B,kf,kf).rotateX(-Math.PI/2),j=G.attributes.position.count,V=new Float32Array(j*h);for(let nt=0;nt<j;nt++){let P=G.attributes.position.getX(nt),v=G.attributes.position.getZ(nt),k=0;for(let Z=0;Z<h;Z++){let[tt,ct]=T(Z),dt=1/((P-tt)**2+(v-ct)**2+4);V[nt*h+Z]=dt,k+=dt}for(let Z=0;Z<h;Z++)V[nt*h+Z]/=k}G.setAttribute("color",new Yt(new Float32Array(j*3),3));let Q=y(new ne(G,new Ae({vertexColors:!0,roughness:.55,metalness:.05,side:Se,transparent:!0,opacity:.9}))),et=y(new ne(G,new Ae({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),rt=y(new ue(new fe(1,16,12),new Ae({roughness:.4}),h)),q=new ce;q.setAttribute("position",new wn(new Float32Array(l.bars.length*6),3));let J=y(new nn(q,new We({color:o.fg,transparent:!0,opacity:.55})));J.frustumCulled=rt.frustumCulled=Q.frustumCulled=et.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let X=nt=>.4+(nt<6?.2:0),U=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,z=!1,gt=0,pt=0,Mt=!U,vt=U?.25:0,Tt=null,Pt=n.selected&&p.has(n.selected)?p.get(n.selected):null,wt=null,Nt=()=>l.modes[pt],Ht=()=>Math.sin(vt*2*Math.PI),zt=new Float64Array(h),Bt=()=>Rh(Nt().vector),Wt=nt=>Nt().vector[nt],K=()=>{let nt=wt??Pt;if(nt!=null)return`${u(nt)} \xB7 ${["swings down","on a nodal line","swings up"][ps(Wt(nt))+1]} ${Math.abs(Wt(nt)).toFixed(2)} in mode ${pt+1}`;let P=Bt();return`Mode ${pt+1} of ${l.modes.length} \xB7 ${P.up.length} up, ${P.down.length} down \xB7 frequency ${Nt().freq.toFixed(2)}`};function It(){let nt=Bt(),P=[pt===0?"The cleanest cut of the vault into two halves":`${Et(nt.up.length,"note")} swinging up, ${Et(nt.down.length,"note")} down, ${Et(nt.rest.length,"note")} on a nodal line`];t.controls({lines:P,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:pt===0,run:()=>ee(pt-1)},{label:`Mode ${pt+1}`,title:"Back to mode 1, the slowest",run:()=>ee(0)},{label:"\u25B6",title:"Next mode (faster)",off:pt===l.modes.length-1,run:()=>ee(pt+1)},{label:Mt?"Hold":"Ring",title:Mt?"Hold the sheet still":"Let the sheet ring",run:()=>{Mt=!Mt,Tt=null,It(),a()}}]})}function Ut(){let nt=[],P=Nt().vector,v=P.indexOf(Math.max(...P)),k=P.indexOf(Math.min(...P)),Z=wt??Pt,tt=(ct,dt,st)=>nt.push({text:Qt(dt,34),at:[T(ct)[0],0,T(ct)[1]],dy:-14,color:st});Z!=null?nt.push({text:Qt(u(Z),34),at:[T(Z)[0],0,T(Z)[1]],strong:!0,dy:-18,run:()=>oe(Z),title:`Open ${u(Z)}`}):(tt(v,u(v),Ih),k!==v&&tt(k,u(k),Ph)),t.labels(nt)}function Kt(){let nt=Nt().vector,P=G.attributes.color;for(let v=0;v<j;v++){let k=0;for(let Z=0;Z<h;Z++)k+=V[v*h+Z]*nt[Z];f.copy(M).lerp(k>=0?m:d,Math.min(1,Math.abs(k)**.8*1.25)),P.setXYZ(v,f.r,f.g,f.b)}P.needsUpdate=!0,$()}function Zt(){let nt=Cf({bars:l.bars,vector:Nt().vector,freq:Nt().freq,k:pt,count:l.modes.length},u);t.explain({plain:nt.plain,about:nt.about,legend:[{color:Ih,text:"swings up"},{color:Ph,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:nt.insights.map(P=>({text:P.text,label:P.label,run:()=>{P.note!=null?oe(P.note):(Pt=null,ee(pt))}}))})}function $(){Ut(),t.stat(K())}function he(){let nt=Nt().vector,P=Ht(),v=G.attributes.position;for(let Z=0;Z<j;Z++){let tt=0;for(let ct=0;ct<h;ct++)tt+=V[Z*h+ct]*nt[ct];v.setY(Z,tt*O*P)}v.needsUpdate=!0,G.computeVertexNormals();let k=q.attributes.position;for(let Z=0;Z<h;Z++)zt[Z]=nt[Z]*O*P;l.bars.forEach(([Z,tt],ct)=>{let[dt,st]=T(Z),[ut,Rt]=T(tt);k.setXYZ(2*ct,dt,zt[Z]+.05,st),k.setXYZ(2*ct+1,ut,zt[tt]+.05,Rt)}),k.needsUpdate=!0;for(let Z=0;Z<h;Z++){let[tt,ct]=T(Z),dt=Z===(wt??Pt),st=X(Z)*(dt?1.5:1);x.makeScale(st,st,st).setPosition(tt,zt[Z]+st*.6,ct),rt.setMatrixAt(Z,x),ps(nt[Z])?f.copy(M).lerp(nt[Z]>0?m:d,Math.min(1,Math.abs(nt[Z])**.8*1.25+.25)):f.set(o.muted),dt&&f.set(o.fg),rt.setColorAt(Z,f)}rt.instanceMatrix.needsUpdate=!0,rt.instanceColor&&(rt.instanceColor.needsUpdate=!0)}function ee(nt){pt=Math.max(0,Math.min(l.modes.length-1,nt)),Kt(),Zt(),It(),he(),a()}function oe(nt){Pt=nt,$(),he(),a(),s(l.ids[nt])}let F=()=>l.ids.map((nt,P)=>{let[v,k]=T(P);return{at:[v,zt[P]+.4,k],r:X(P)*1.2,key:{kind:"note",id:nt,tip:`${u(P)} \xB7 ${["down","still","up"][ps(Wt(P))+1]} ${Math.abs(Wt(P)).toFixed(2)}`}}}),bt=()=>{z=!0,clearTimeout(gt)},yt=()=>{clearTimeout(gt),gt=setTimeout(()=>{z=!1,Tt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",bt,!0),addEventListener("pointerup",yt),addEventListener("pointercancel",yt),Zt(),Kt(),It(),he(),{targets:F,click(nt){nt.kind==="note"&&oe(p.get(nt.id))},hover(nt){let P=nt&&nt.kind==="note"?p.get(nt.id):null;P!==wt&&(wt=P,$(),he())},update(nt){"selected"in nt&&(Pt=nt.selected&&p.has(nt.selected)?p.get(nt.selected):null,$(),he())},frame(){if(Mt&&!z){let nt=performance.now();Tt!=null&&(vt=(vt+(nt-Tt)/1e3*.5*Math.min(2.2,.45+Nt().freq*.8))%1),Tt=nt,he(),a()}else Tt=null},stat:K,today:()=>{let nt=Rh(l.modes[0].vector);return{text:`The vault's cleanest cut is ${nt.up.length} notes against ${nt.down.length}`,label:"Show it",run:()=>{Pt=null,ee(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>pt,setMode:ee,playing:()=>Mt,moving:()=>Mt&&!z,hold(nt){Mt=!1,nt!=null&&(vt=nt),he(),It(),a()},span:()=>Math.max(D,B),rise:()=>O,selected:()=>Pt==null?null:l.ids[Pt],heights:()=>Array.from(zt),sheetHeights:()=>Array.from(G.attributes.position.array.filter((nt,P)=>P%3===1)),split:Bt,tones:()=>l.ids.map((nt,P)=>(rt.getColorAt(P,f),f.getHexString()))},dispose(){clearTimeout(gt),i.canvas.removeEventListener("pointerdown",bt,!0),removeEventListener("pointerup",yt),removeEventListener("pointercancel",yt);for(let nt of[Q,et,rt,J])nt.material.dispose();G.dispose(),q.dispose()}}}};function Uh(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,u],p)=>{let m=e[p];for(let[d,M]of[[c,u],[u,c]])o[d]>=0&&(l[o[d]][o[d]]+=m,o[M]>=0&&(l[o[d]][o[M]]-=m))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let u=c;for(let m=c+1;m<a;m++)Math.abs(l[m][c])>Math.abs(l[u][c])&&(u=m);[l[c],l[u]]=[l[u],l[c]];let p=l[c][c];if(!(Math.abs(p)<1e-300))for(let m=c+1;m<a;m++){let d=l[m][c]/p;if(d)for(let M=c;M<=a;M++)l[m][M]-=d*l[c][M]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let u=l[c][a];for(let p=c+1;p<a;p++)u-=l[c][p]*h[p];h[c]=Math.abs(l[c][c])<1e-300?0:u/l[c][c]}return Array.from({length:i},(c,u)=>o[u]>=0?h[o[u]]:0)}function tM(i,t,e,n,s,r){let o=Uh(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function eM(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],u=Math.max(1,Math.floor(s/(a-1)));for(let p=0;p<s&&n.length;p++){let[m,d]=n[p%n.length],M=tM(i,t,h,l,m,d);for(let x=0;x<h.length;x++)h[x]=Math.max(o,h[x]+r*(Math.abs(M[x])-h[x]));(p+1)%u===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function nM(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var iM=24;function Of(i,t,{max:e=80,hubs:n=6,hubMax:s=iM,steps:r=200}={}){let{ids:o,bars:a,own:l}=sr(i,t,{max:e,hubs:s}),h=o.map((f,y)=>l.get(f).moc?y:-1).filter(f=>f>=0),c=h.length>=2?"hubs":"top",u=o.map((f,y)=>y).filter(f=>!h.includes(f)),p=c==="hubs"?h:u.slice(0,Math.min(n,u.length)),m=[];for(let f=0;f<p.length;f++)for(let y=f+1;y<p.length;y++)m.push([p[f],p[y]]);let d=m.length?eM(o.length,a,{pairs:m,steps:Math.max(r,m.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:M,kept:x}=nM(d.D);return{ids:o,bars:a,pos:rr(o,a),hubs:p,fed:c,D:d.D,frames:d.frames,share:M,kept:x}}function Vf(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function zf(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function Yl(i,t,e){if(e.length<2)return 0;let n=zf(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:Uh(i,t,s,e[a],e[l])[e[a]];return r/o}function Gf(i,t,e){if(i<2)return null;let n=zf(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let d=0;d<i;d++)r.has(n[d])?s[d]=o++:r.add(n[d]);let a=Array.from({length:o},(d,M)=>{let x=new Float64Array(2*o);return x[o+M]=1,x});for(let[d,M]of t){let x=s[d],f=s[M];x>=0&&a[x][x]++,f>=0&&a[f][f]++,x>=0&&f>=0&&(a[x][f]--,a[f][x]--)}for(let d=0;d<o;d++){let M=d;for(let f=d+1;f<o;f++)Math.abs(a[f][d])>Math.abs(a[M][d])&&(M=f);[a[d],a[M]]=[a[M],a[d]];let x=a[d][d];for(let f=d;f<2*o;f++)a[d][f]/=x;for(let f=0;f<o;f++){if(f===d||!a[f][d])continue;let y=a[f][d];for(let S=d;S<2*o;S++)a[f][S]-=y*a[d][S]}}let l=(d,M)=>s[d]<0||s[M]<0?0:a[s[d]][o+s[M]],h=(d,M)=>l(d,d)+l(M,M)-2*l(d,M),c=[];for(let d=0;d<e.length;d++)for(let M=d+1;M<e.length;M++)c.push([e[d],e[M]]);let u=(d,M)=>n[d]!==n[M],p=(d,M)=>u(d,M)?i:h(d,M),m=d=>c.length?c.reduce((M,[x,f])=>M+d(x,f),0)/c.length:0;return{base:m(p),after:([d,M])=>{if(u(d,M))return m((f,y)=>n[f]===n[d]&&n[y]===n[M]?h(f,d)+1+h(M,y):n[f]===n[M]&&n[y]===n[d]?h(f,M)+1+h(d,y):p(f,y));let x=h(d,M);return m((f,y)=>{if(u(f,y)||n[f]!==n[d])return p(f,y);let S=l(f,d)-l(f,M)-l(y,d)+l(y,M);return h(f,y)-S*S/(1+x)})}}}var or=(i,t)=>i<t?i+","+t:t+","+i;function sM(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(or(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function rM(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?Gf(i,t,e):o,h=l?l.base:Yl(i,t,e),c=f=>l?l.after(f):Yl(i,[...t,f],e),u=new Set(t.map(([f,y])=>or(f,y))),p=a&&a.length?new Set(a):null;if(n[0]===n[1]||u.has(or(n[0],n[1]))||p&&(p.has(n[0])||p.has(n[1])))return{gain:0,p:1,valid:!1};let m=h-c(n),d=Vf(r),M=0,x=new Set(u);x.add(or(n[0],n[1]));for(let f=0;f<s;f++){let y=sM(i,x,d,p);if(!y)break;h-c(y)>=m&&M++}return{gain:m,p:(1+M)/(1+s),valid:!0}}function oM(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=Gf(i,t,e);return n.map(c=>({link:c,...rM(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,u)=>u.gain-c.gain||c.p-u.p)}function aM(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>or(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(or(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=Vf(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function Hf(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([m,d])=>[m,d]),u=[],p=Yl(i,c,e);for(let m=0;m<n;m++){let d=oM(i,c,e,aM(i,c,{max:s,seed:o+m,skip:h}),{shuffles:r,seed:o+m,alpha:a,minGain:l,skip:h})[0];if(!d)break;c=[...c,d.link],u.push(d)}return{added:u,before:p,after:Yl(i,c,e)}}var lM=8,Nh=.1,Wf={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Of(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let I=()=>Et(h,"linked note");return t.stat(I()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${Et(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:I,today:()=>null,api:{empty:!0}}}let u=new Map(e.nodes.map(I=>[I.id,I])),p=I=>u.get(l.ids[I]).name,m=new Map(l.ids.map((I,lt)=>[I,lt])),d=l.fed==="hubs"?"hubs":"most linked notes",M=new Set(l.hubs),x=Math.max(...l.D,1e-12),f=I=>(i.scene.add(I),I),y=l.pos.map(I=>I[0]),S=l.pos.map(I=>I[1]),_=(Math.min(...y)+Math.max(...y))/2,w=(Math.min(...S)+Math.max(...S))/2,b=20,g=Math.max(1e-9,...l.pos.map(I=>Math.hypot(I[0]-_,I[1]-w))),E=b/g,R=I=>[(l.pos[I][0]-_)*E,(l.pos[I][1]-w)*E],A=9,L=new Float64Array(h),D=[],B=I=>[R(I)[0],L[I],R(I)[1]],T=()=>{let I=new Float64Array(h);l.bars.forEach(([at,St],At)=>{let Ft=Bt[At]/x;I[at]+=Ft,I[St]+=Ft});let lt=Math.max(...I,1e-9);for(let at=0;at<h;at++)L[at]=A*Math.sqrt(I[at]/lt)*(M.has(at)?1:.85)},O=new $t,G=new Ct,j=new Ct(o.bg).lerp(new Ct(o.muted),.55),V=new Ct("#f59e0b"),Q=new Ct(o.accent||"#38bdf8"),et=new Ct(o.fg),rt=new H(0,1,0),q=new H,J=new H,X=new ze,U=new H,z=f(new ue(new _e(1,1,1,10,1),new Ae({roughness:.5}),l.bars.length)),gt=f(new ue(new fe(1,16,12),new Ae({roughness:.4}),h));z.frustumCulled=gt.frustumCulled=!1;let pt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Mt=pt?c:0,vt=!pt,Tt=null,Pt=n.selected&&m.has(n.selected)?m.get(n.selected):null,wt=null,Nt=()=>{let I=l.frames[Math.floor(Mt)],lt=l.frames[Math.min(c,Math.floor(Mt)+1)],at=Mt-Math.floor(Mt);return Array.from(I,(St,At)=>St+(lt[At]-St)*at)},Ht=I=>I.filter(lt=>lt/x>=Nh).length,zt=I=>M.has(I)?.75:.4,Bt=Nt(),Wt=new Float64Array(h),K=new Float64Array(h).fill(1/0);for(let I=0;I<=c;I++)Bt=l.frames[I],T(),L.forEach((lt,at)=>{Wt[at]=Math.max(Wt[at],lt),K[at]=Math.min(K[at],lt)});Bt=Nt(),T();let It=2,Ut=[...M],Kt=Ee(Math.max(1,Ut.length),I=>Ut[I]===void 0?[0,-99,0]:B(Ut[I]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),Zt=Ee(l.bars.length*It,(I,lt)=>{let at=I%l.bars.length,[St,At]=l.bars[at],Ft=Bt[at]/x>=Nh,[W,C]=L[St]<=L[At]?[St,At]:[At,St];if(!Ft)return B(W);let Y=(lt*.35+Math.floor(I/l.bars.length)/It+at*.173)%1,ht=B(W),ot=B(C);return[0,1,2].map(ft=>ht[ft]+(ot[ft]-ht[ft])*Y)},{size:8,color:"#fde68a",opacity:.95}),$=[Kt,Zt];for(let I of $)f(I.object);i.sky({top:"#04060c",haze:"#0e121c"});let he=()=>{let I=wt??Pt;if(I!=null){let lt=l.bars.map((St,At)=>St[0]===I||St[1]===I?At:-1).filter(St=>St>=0),at=lt.filter(St=>Bt[St]/x>=Nh).length;return`${p(I)} \xB7 ${M.has(I)?"hub \xB7 ":""}${at} of ${Et(lt.length,"link")} carry on`}return`${Ht(Bt)} of ${Et(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${d} \xB7 step ${Math.round(Mt)} of ${c}`};function ee(){let I=Mt>=c;t.controls({lines:[I?`The links that carry flow between the ${d}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:vt&&!I?"Hold":I?"Grow again":"Play",title:vt&&!I?"Hold the growth":I?"Start again from tubes of equal width":"Let the mould grow",run:()=>{Mt>=c&&(Mt=0),vt=!(vt&&!I),Tt=null,F(),a()}},{label:"Start",title:"Back to tubes of equal width",off:Mt===0,run:()=>{Mt=0,vt=!1,Tt=null,F(),a()}},{label:"End",title:"Jump to the finished backbone",off:Mt>=c,run:()=>{Mt=c,vt=!1,F(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${d}, and test each against random links`,run:st}]})}function oe(){let I=[],lt=wt??Pt;D.length=0;let at=(St,At)=>{At.at=B(St),D.push([St,At.at]),I.push(At)};for(let St of l.hubs.slice(0,4))St!==lt&&at(St,{text:Qt(p(St),30),dy:-16,color:o.accent});lt!=null&&at(lt,{text:Qt(p(lt),34),strong:!0,dy:-20,run:()=>yt(lt),title:`Open ${p(lt)}`}),t.labels(I)}function F(){Bt=Nt(),bt(),oe(),ee(),t.stat(he())}function bt(){T(),l.bars.forEach(([I,lt],at)=>{let[St,At,Ft]=B(I),[W,C,Y]=B(lt),ht=Math.min(1,Bt[at]/x),ot=.05+.4*Math.sqrt(ht);q.set(W-St,C-At,Y-Ft);let ft=q.length()||1e-6;q.normalize(),J.set((St+W)/2,(At+C)/2,(Ft+Y)/2),X.setFromUnitVectors(rt,q),U.set(ot,ft,ot),O.compose(J,X,U),z.setMatrixAt(at,O),G.copy(j).lerp(V,Math.min(1,Math.sqrt(ht)*1.1)),z.setColorAt(at,G)}),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0);for(let I=0;I<h;I++){let[lt,at,St]=B(I),At=I===(wt??Pt),Ft=zt(I)*(At?1.4:1);O.makeScale(Ft,Ft,Ft).setPosition(lt,at,St),gt.setMatrixAt(I,O),G.copy(M.has(I)?Q:j).lerp(et,M.has(I)?0:.35),At&&G.copy(et),gt.setColorAt(I,G)}for(let[I,lt]of D)lt[1]=L[I];gt.instanceMatrix.needsUpdate=!0,gt.instanceColor&&(gt.instanceColor.needsUpdate=!0)}function yt(I){Pt=I,F(),a(),s(l.ids[I])}let nt=()=>l.ids.flatMap((I,lt)=>[Wt[lt],K[lt]].map(at=>[R(lt)[0],at,R(lt)[1]])),P=()=>l.ids.map((I,lt)=>({at:B(lt),r:zt(lt)*1.3,key:{kind:"note",id:I,tip:`${p(lt)}${M.has(lt)?" \xB7 hub":""}`}})),v=If({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((I,lt)=>lt)},p),k=null,Z=new Set,tt=()=>{Z.clear();for(let I of n.declined||[])Z.add(I.from+">"+I.to)};tt();let ct=()=>k?k.rows.filter(I=>!Z.has(I.from+">"+I.to)):[],dt=I=>{let lt=I.from+">"+I.to,at=[m.get(I.from),m.get(I.to)],St=`about 1 in ${Math.max(2,Math.round(1/I.p))}`;return{text:`Link ${p(at[0])} to ${p(at[1])}: routes between your ${d} get ${Math.max(1,Math.round(I.pct*100))}% shorter. A random link would do this ${St} times.`,label:"Add link",title:`Add a link between ${p(at[0])} and ${p(at[1])}`,run:()=>{Z.add(lt),ut(),r("add-link",{from:I.from,to:I.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{Z.add(lt),ut(),r("decline-link",{from:I.from,to:I.to})}},{label:"Show",title:`Show ${p(at[0])}`,run:()=>yt(at[0])}]}};function st(){let I=Hf(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),lt=I.before;k={rows:I.added.map(St=>{let At={from:l.ids[St.link[0]],to:l.ids[St.link[1]],p:St.p,pct:lt>0?St.gain/lt:0};return lt-=St.gain,At})},tt(),ut(),t.card(!0)}function ut(){let I=ct(),lt=k&&!I.length?[{text:k.rows.length?"No more links to test.":`No link does better than a random one would. Your ${d} already reach each other about as well as links can.`,label:"Show it",run:()=>{Pt=null,Mt=c,vt=!1,F(),a()}}]:[];t.explain({plain:v.plain,about:v.about,legend:Rt,insights:[...I.map(dt),...lt,...v.insights.map(at=>({text:at.text,label:at.label,run:()=>{at.note!=null?yt(at.note):(Pt=null,Mt=c,vt=!1,F(),a())}}))]})}let Rt=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return ut(),F(),{targets:P,framing:nt,keep:()=>l.hubs.flatMap(I=>[[R(I)[0],Wt[I],R(I)[1]],[R(I)[0],K[I],R(I)[1]]]),click(I){I.kind==="note"&&yt(m.get(I.id))},hover(I){let lt=I&&I.kind==="note"?m.get(I.id):null;lt!==wt&&(wt=lt,F())},update(I){"declined"in I&&(n={...n,declined:I.declined},k&&(tt(),ut())),"selected"in I&&(Pt=I.selected&&m.has(I.selected)?m.get(I.selected):null,F())},frame(){if(vt&&Mt<c){let I=performance.now();Tt!=null&&(Mt=Math.min(c,Mt+(I-Tt)/1e3*lM)),Tt=I,Mt>=c?(vt=!1,F()):(Bt=Nt(),bt(),t.stat(he())),a()}else Tt=null},tick(I){for(let lt of $)lt.tick(I)},stat:he,today:()=>({text:`${Ht(l.frames[c])} of ${Et(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${d}`,label:"Show it",run:()=>{Pt=null,Mt=c,vt=!1,F()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(I=>l.ids[I]),step:()=>Mt,steps:()=>c,playing:()=>vt&&Mt<c,widths:()=>Array.from(Bt),final:()=>Array.from(l.D),setStep(I){Mt=Math.max(0,Math.min(c,I)),vt=!1,F(),a()},hold(){vt=!1,F()},selected:()=>Pt==null?null:l.ids[Pt],carrying:()=>Ht(Bt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(B)},dispose(){for(let I of $)i.scene.remove(I.object),I.object.geometry.dispose(),I.object.material.dispose();for(let I of[z,gt])I.material.dispose(),I.geometry.dispose()}}}};function Xl(i,{linkedOnly:t=!0}={}){let e=Ke(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!ke(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var Fh=(i,t=1)=>{let e=Math.max(1,Math.ceil(Math.sqrt(i*t)));return{cols:e,rows:Math.ceil(i/e)}},ms=i=>{let t=rn(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};function Zf(i,t=Fh(i).cols){let e=Math.ceil(i/t),n=(t-1)/2,s=(e-1)/2,r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++)r.push([a-n,o-s]);return r.sort((o,a)=>Math.hypot(o[0],o[1])-Math.hypot(a[0],a[1])||o[1]-a[1]||o[0]-a[0]).slice(0,i)}var wo=2.4,cM=(i,t,e)=>e(i)?0:t(i)>.3?2:1,Jf=1.2;function hM(i){let t=o=>o*wo+3,e=o=>o*wo+3+Jf,n=o=>{let a=Math.max(Fh(o.notes.length).rows,2);return{rows:a,cols:Math.max(2,Math.ceil(o.notes.length/a))}},s=Math.sqrt(i.reduce((o,a)=>o+t(n(a).cols)*e(n(a).rows),0)*1.4),r=[];for(let o of i){let a=r[r.length-1],l=a?Math.max(2,Math.ceil(o.notes.length/a.rows)):0;if(a&&a.width+t(l)<=s&&o.notes.length>=a.rows)a.list.push({d:o,cols:l}),a.width+=t(l);else{let h=n(o);r.push({rows:h.rows,deep:e(h.rows),width:t(h.cols),list:[{d:o,cols:h.cols}]})}}return r}function uM(i,{now:t=Date.now()}={}){let e=Ke(i.nodes),n=nr(i.nodes),s=Wi(i),r=Xl(i),o=hM(r),a=[],l=[],h=new Set,c=Math.max(...o.map(S=>S.width),12),u=o.reduce((S,_)=>S+_.deep,0)||12,p=-u/2,m=0;for(let S of o){let _=Math.min(1.25,c/S.width),w=-(S.width*_)/2;for(let{d:b,cols:g}of S.list){let E=(g*wo+3)*_,R=w+E/2,A=p+S.deep/2;w+=E,b.x=R,b.z=A-Jf/2;let L={x:R,z:A,w:E-1.2,deep:S.deep-1.2,d:m};l.push(L),b.nameAt=[R,0,A+L.deep/2];let D=Zf(b.notes.length,g);b.notes.forEach((B,T)=>{let O=Math.max(.7,Math.min(1.8,.35+Math.log1p(B.words||0)*.2)),G=.9+9*Math.sqrt(Math.max(0,e(B))),[j,V]=D[T];a.push({n:B,x:R+j*wo,z:b.z+V*wo,w:O,h:G,kind:"tower",d:m,level:cM(B,n,s)}),h.add(B.id)}),b.moc&&(a.push({n:b.moc,x:R,z:A+S.deep/2-1.5,w:1.4,h:1.1,kind:"hall",d:m,level:2}),h.add(b.moc.id)),b.cars=Math.round(2+10*Math.min(1,b.notes.reduce((B,T)=>B+n(T),0)/6)),m++}p+=S.deep}let d=p+3,M=Math.max(c-4,8);for(let S of i.nodes){if(ke(S)||h.has(S.id))continue;let[_]=ms("stall:"+S.id);a.push({n:S,x:-c/2+2+_*M,z:d+rn(S.id)%3*1.4,w:.7,h:.8,kind:"stall",d:-1,level:1})}let x=t-7*864e5,f=S=>typeof S.n.born=="string"?Date.parse(S.n.born):NaN,y=a.filter(S=>S.kind==="tower"&&f(S)>=x).sort((S,_)=>f(_)-f(S)).slice(0,15).map(S=>S.n.id);return{towers:a,pads:l,districts:r,front:d,fresh:y,bounds:{x:[-c/2,c/2],z:[-u/2,d+3]}}}function dM(i,t){let e=(l,h)=>{let c=document.createElement("canvas");c.width=c.height=128;let u=c.getContext("2d");u.fillStyle=l,u.fillRect(0,0,128,128);for(let m=0;m<8;m++)for(let d=0;d<8;d++){let M=rn(`${i}:${d}:${m}`)%1e3/1e3,x=M<i;h(u,x,M,d,m)}let p=new pi(c);return p.wrapS=p.wrapT=Fs,p.magFilter=Ve,p},n=(l,h,c)=>l.fillRect(h*16+3,c*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,h,c,u,p)=>{l.fillStyle=h?t.lit[(u+p*3)%t.lit.length]:t.pane,l.globalAlpha=h?s(c):.75,n(l,u,p),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(u*16+3,p*16+2,10,1),l.fillStyle="#fff",l.fillRect(u*16+2,p*16+14,12,1)}),o=e("#000",(l,h,c,u,p)=>{h&&(l.globalAlpha=s(c),l.fillStyle=t.lit[(u+p*3)%t.lit.length],n(l,u,p))}),a=e("#e8e8e8",(l,h,c,u,p)=>{l.fillStyle=h?"#808080":"#202020",n(l,u,p)});return r.colorSpace=o.colorSpace=qe,{colour:r,shine:o,gloss:a}}var Cn=(i,t,e)=>new Ct(i).lerp(new Ct(t),e),Dh="#e5e7eb",Lh="#facc15",Yf="#5e626d",fM="#6b7280",pM={night:!1,stage:{fog:[55,170],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",ground:"#6b8f71",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:Yf,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Cn(i,Yf,.72):Cn(i,"#ffffff",.18),cars:["#f87171","#fef08a"]},mM={night:!0,stage:{fog:[55,170],ambient:.4,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:fM,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Cn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"]},Xf=i=>i&&i.night?mM:pM,gM=i=>({stat:t=>`${Et(t.towers,"building")} \xB7 ${t.fresh} new this week \xB7 tallest: ${t.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, and a stall on the street is a note in no topic.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:Lh,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:Dh,text:"hall = the topic's map"}]}),jf={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...Xf(i).stage,quality:i&&i.quality||null}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Xf(n),h=gM(l),c=uM(e),u=c.towers,p=u.filter(C=>C.kind!=="stall");if(p.length<3){let C=()=>Et(u.length,"note");return t.stat(C()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${Et(p.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:C,today:()=>null,api:{empty:!0}}}let m=new Map(u.map(C=>[C.n.id,C])),d=C=>C.n.name,M=C=>(i.scene.add(C),C),x=C=>C.kind==="stall"?l.stall:C.kind==="hall"?Dh:o.palette[(C.n.cluster||0)%o.palette.length],f=new Map,y=(C,Y)=>{f.has(C)||f.set(C,new Set),f.get(C).add(Y)};for(let C of e.links)C.kind!=="wanted"&&m.has(C.source)&&m.has(C.target)&&(y(C.source,C.target),y(C.target,C.source));let S=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,_=new $t,w=typeof n.hour=="number"?n.hour:new Date().getHours(),b=w<5||w>=21,g=new Ct(o.bg).getHSL({}).l<.5,E=l.sky?l.sky(w):null,R=null;!E&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),E&&(i.sky({top:Cn(o.bg,E,g?0:.3),haze:Cn(o.bg,E,g?.025:.1),stars:b&&g?160:0}),R=M(new ne(new gi(Math.max(c.bounds.x[1]-c.bounds.x[0],c.bounds.z[1]-c.bounds.z[0],24)*4,48).rotateX(-Math.PI/2),i.material("matte",Cn(l.ground,o.bg,g?.94:.45)))),R.position.set((c.bounds.x[0]+c.bounds.x[1])/2,-.16,c.front),R.userData.backdrop=!0);let A=()=>i.material("matte","#ffffff"),L=M(new ue(new Ie(1,.1,1),A(),c.pads.length));c.pads.forEach((C,Y)=>{L.setMatrixAt(Y,_.makeScale(C.w,1,C.deep).setPosition(C.x,-.05,C.z)),L.setColorAt(Y,Cn(o.palette[c.districts[C.d].cluster%o.palette.length],o.bg,.86))});let D=M(new ne(new Ie(c.bounds.x[1]-c.bounds.x[0],.1,5),i.material("matte",Cn(l.stall,o.bg,.9))));D.position.set((c.bounds.x[0]+c.bounds.x[1])/2,-.06,c.front+.5);let B=[],T=[];for(let C of c.pads){let Y=C.w/2+.55,ht=C.deep/2+.55;for(let ot of[-1,1]){B.push([C.x,C.z+ot*ht,C.w+2.2,1.1],[C.x+ot*Y,C.z,1.1,C.deep]);for(let ft=-Y+.4;ft<Y;ft+=1.2)T.push([C.x+ft,C.z+ot*ht,.5,.06]);for(let ft=-ht+.4;ft<ht;ft+=1.2)T.push([C.x+ot*Y,C.z+ft,.06,.5])}}let O=(C,Y,ht)=>{let ot=M(new ue(new Ie(1,.04,1),i.material("matte",ht),Math.max(C.length,1)));return C.forEach(([ft,Dt,ie,be],In)=>ot.setMatrixAt(In,_.makeScale(ie,1,be).setPosition(ft,Y,Dt))),ot.count=C.length,ot.frustumCulled=!1,ot.userData.backdrop=!0,ot},G=C=>g?Cn(C,o.bg,.45):new Ct(C),j=O(B,-.1,G(l.road)),V=O(T,-.075,G(l.paint)),Q=M(i.contact(u.map(C=>({x:C.x,z:C.z,w:C.w,d:C.w})),{y:.012,spread:2.1,strength:.45})),et=[0,1,2].map(C=>{let Y=u.filter(Ue=>Ue.level===C&&Ue.kind==="tower"),ht=[],ot=[],ft=[];Y.forEach(Ue=>{let De=Ue.w/2,Mn=rn(Ue.n.id)%8/8;for(let[ii,pn,Xi,xs]of[[-De,-De,De,-De],[De,-De,De,De],[De,De,-De,De],[-De,De,-De,-De]]){let si=ht.length/3,Ji=Math.hypot(Xi-ii,xs-pn)/4,hr=Ue.h/4;ht.push(Ue.x+ii,0,Ue.z+pn,Ue.x+Xi,0,Ue.z+xs,Ue.x+Xi,Ue.h,Ue.z+xs,Ue.x+ii,Ue.h,Ue.z+pn),ot.push(Mn,0,Mn+Ji,0,Mn+Ji,hr,Mn,hr),ft.push(si,si+2,si+1,si,si+3,si+2)}});let Dt=new ce().setAttribute("position",new Yt(ht,3)).setAttribute("uv",new Yt(ot,2)).setAttribute("color",new Yt(new Float32Array(ht.length),3));Dt.setIndex(ft),Dt.computeVertexNormals();let ie=dM([.04,.28,.7][C],l.sheet),be=i.material("matte","#ffffff");Object.assign(be,{map:ie.colour,emissiveMap:ie.shine,roughnessMap:ie.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),be.emissive.set("#ffffff");let In=M(new ne(Dt,be));return In.frustumCulled=!1,{list:Y,geo:Dt,mesh:In}}),rt=M(new ue(new Ie(1,1,1),A(),u.length));rt.frustumCulled=!1;let q=u.filter(C=>C.n.tasks>0),J=M(new ue(new fe(1,10,8),i.material("light",l.beacon.color),Math.max(q.length,1)));J.count=q.length,J.frustumCulled=!1;let X=C=>C.kind==="tower"&&C.h>4?Math.min(1.4,C.h*.12):0;q.forEach((C,Y)=>J.setMatrixAt(Y,_.makeScale(.28,.28,.28).setPosition(C.x,C.h+X(C)+.35,C.z)));let U=u.filter(C=>X(C)>0),z=M(new ue(new Ie(1,1,1),A(),Math.max(U.length,1)));z.count=U.length,z.frustumCulled=!1,U.forEach((C,Y)=>{let ht=X(C);z.setMatrixAt(Y,_.makeScale(C.w*.66,ht,C.w*.66).setPosition(C.x,C.h+.12+ht/2,C.z)),z.setColorAt(Y,l.wall(x(C),C.level).multiplyScalar(.7))});let gt=U.filter(C=>rn(C.n.id)%3===0),pt=M(new ue(new Ie(1,1,1),i.material("metal","#ffffff"),Math.max(gt.length,1)));pt.count=gt.length,pt.frustumCulled=!1,gt.forEach((C,Y)=>{let ht=1.2+rn(C.n.id)%5*.35;pt.setMatrixAt(Y,_.makeScale(.05,ht,.05).setPosition(C.x,C.h+.12+X(C)+ht/2,C.z)),pt.setColorAt(Y,Cn(x(C),"#ffffff",.4))});let Mt=c.districts.flatMap((C,Y)=>Array.from({length:C.cars},(ht,ot)=>{let[ft,Dt]=ms(`car:${C.cluster}:${ot}`),ie=c.pads[Y],be=ot%2?1:-1;return{pad:ie,u:ft,v:(.02+Dt*.05)*be,y:.06,z:be*(ie.deep/2+.3),c:l.cars[ot%2]}})),vt=M(new ue(new Ie(.62,.22,.3),i.material(l.night?"light":"matte","#ffffff"),Math.max(Mt.length,1)));vt.count=Mt.length,vt.frustumCulled=!1,Mt.forEach((C,Y)=>vt.setColorAt(Y,new Ct(C.c)));let Tt=M(new nn(new ce,new We({color:l.arc,transparent:!0,opacity:.9})));Tt.frustumCulled=!1;let Pt=c.fresh.map(C=>m.get(C)),wt=u.filter(C=>C.kind==="hall"),Nt=[];for(let C of Pt)Nt.push([C.x+C.w/2,C.h+.8,C.z+C.w/2,.09,1.6,.09,Lh],[C.x+C.w/2-.45,C.h+1.55,C.z+C.w/2,1.5,.09,.09,Lh]);for(let C of wt)Nt.push([C.x,C.h+.7,C.z,.07,1.4,.07,"#94a3b8"],[C.x+.32,C.h+1.2,C.z,.6,.36,.05,o.palette[c.districts[C.d].cluster%o.palette.length]]);for(let C of u)if(C.kind==="tower"&&!X(C)){let[Y,ht]=ms(`roof:${C.n.id}`);Nt.push([C.x+(Y-.5)*C.w*.4,C.h+.24,C.z+(ht-.5)*C.w*.4,C.w*.3,.24,C.w*.24,"#8b92a3"])}let Ht=M(new ue(new Ie(1,1,1),A(),Math.max(Nt.length,1)));Ht.count=Nt.length,Ht.frustumCulled=!1,Nt.forEach(([C,Y,ht,ot,ft,Dt,ie],be)=>{Ht.setMatrixAt(be,_.makeScale(ot,ft,Dt).setPosition(C,Y,ht)),Ht.setColorAt(be,new Ct(ie))});let zt=M(new ue(new Vs(Math.SQRT1_2,1,4).rotateY(Math.PI/4),A(),Math.max(wt.length,1)));zt.count=wt.length,zt.frustumCulled=!1,wt.forEach((C,Y)=>{zt.setMatrixAt(Y,_.makeScale(C.w*1.12,.5,C.w*1.12).setPosition(C.x,C.h+.25,C.z)),zt.setColorAt(Y,new Ct(Dh).multiplyScalar(.75))});let Bt=(C,Y)=>u.some(ht=>Math.abs(C-ht.x)<ht.w/2+.35&&Math.abs(Y-ht.z)<ht.w/2+.35),Wt=[];for(let C of c.pads){let Y=C.w/2-.75,ht=C.deep/2-.75,ot=[];for(let ft=-Y;ft<=Y;ft+=1.5)ot.push([C.x+ft,C.z-ht],[C.x+ft,C.z+ht]);for(let ft=-ht+1.5;ft<ht;ft+=1.5)ot.push([C.x-Y,C.z+ft],[C.x+Y,C.z+ft]);for(let[ft,Dt]of ot){let[ie,be]=ms(`tree:${ft.toFixed(1)}:${Dt.toFixed(1)}`);ie>.4&&!Bt(ft,Dt)&&Wt.push([ft,Dt,.75+be*.5])}}let K=M(new ue(new Vs(.26,.7,7),A(),Math.max(Wt.length,1)));K.count=Wt.length,K.frustumCulled=!1,K.userData.backdrop=!1,Wt.forEach(([C,Y,ht],ot)=>{K.setMatrixAt(ot,_.makeScale(ht,ht,ht).setPosition(C,.35*ht,Y)),K.setColorAt(ot,Cn(ot%3?"#4f8f5b":"#6da34d",o.bg,g?.18:0))});let It=u.filter(C=>C.kind==="tower").sort((C,Y)=>Y.h-C.h)[0]||null,Ut=n.selected&&m.has(n.selected)?n.selected:null,Kt=null,Zt=null,$=S,he=()=>Kt||Ut,ee=new Set,oe=C=>(Zt==null||C.d===Zt||C.d<0)&&(!he()||ee.has(C.n.id)),F=u.filter(C=>C.kind==="tower"&&C.level===0),bt=C=>F.filter(Y=>Y.d===C),yt=()=>{let C=he()&&m.get(he());return C&&C.kind==="hall"?`${d(C)} \xB7 map of ${Et(c.districts[C.d].notes.length,"note")}`:C?`${d(C)} \xB7 ${Et(C.n.inlinks||0,"link")} in \xB7 ${C.level===0?"dark":C.level===2?"busy":"dim"}${C.n.tasks?` \xB7 ${Et(C.n.tasks,"open task")}`:""}`:h.stat({towers:u.filter(Y=>Y.kind==="tower").length,dark:F.length,districts:c.districts.length,fresh:c.fresh.length,tallest:It?Qt(d(It),22):""})};function nt(){let C=he();if(ee.clear(),C){ee.add(C);for(let ot of f.get(C)||[])ee.add(ot)}for(let ot of et){let ft=ot.geo.getAttribute("color"),Dt=0;ot.list.forEach(ie=>{let be=l.wall(x(ie),ie.level).multiplyScalar(oe(ie)?1:.16);for(let In=0;In<16;In++)ft.setXYZ(Dt++,be.r,be.g,be.b)}),ft.needsUpdate=!0}u.forEach((ot,ft)=>{let Dt=ot.kind==="stall"||ot.kind==="hall",ie=Dt?ot.w:ot.w*1.04;rt.setMatrixAt(ft,_.makeScale(ie,Dt?ot.h:.12,ie).setPosition(ot.x,Dt?ot.h/2:ot.h+.06,ot.z)),rt.setColorAt(ft,Cn(x(ot),o.bg,oe(ot)?ot.level===0?.55:0:.85))}),rt.instanceMatrix.needsUpdate=!0,rt.instanceColor.needsUpdate=!0;let Y=[];if(C){let ot=m.get(C);for(let ft of f.get(C)||[]){let Dt=m.get(ft),ie=[ot.x,ot.h,ot.z],be=[Dt.x,Dt.h,Dt.z],In=[(ot.x+Dt.x)/2,Math.max(ot.h,Dt.h)+3+Math.hypot(ot.x-Dt.x,ot.z-Dt.z)*.25,(ot.z+Dt.z)/2],Ue=ie;for(let De=1;De<=12;De++){let Mn=De/12,ii=[0,1,2].map(pn=>(1-Mn)*(1-Mn)*ie[pn]+2*(1-Mn)*Mn*In[pn]+Mn*Mn*be[pn]);Y.push(...Ue,...ii),Ue=ii}}}Tt.geometry.setAttribute("position",new Yt(Y,3)),Tt.visible=Y.length>0;let ht=c.districts.map((ot,ft)=>({d:ot,i:ft})).filter(ot=>Zt==null||Zt===ot.i).map(({d:ot})=>({text:Qt(ot.name,28)+(ot.moc?"":" \xB7 no map"),at:ot.nameAt,color:Cn(o.palette[ot.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(C){let ot=m.get(C);ht.unshift({text:Qt(d(ot),34),at:[ot.x,ot.h,ot.z],strong:!0,dy:-18,run:()=>P(C),title:`Open ${d(ot)}`})}t.labels(ht),t.stat(yt()),t.chip(Zt==null?null:`District: ${Qt(c.districts[Zt].name,24)}`,()=>{Zt=null,nt(),a()})}function P(C){Ut=C,nt(),a(),s(C)}let v=C=>{Zt=null,Ut=C,nt(),a()},k=C=>{Zt=C,Ut=null,nt(),a()},Z=c.districts.map((C,Y)=>[bt(Y).length,Y]).sort((C,Y)=>Y[0]-C[0])[0],tt=u.filter(C=>C.kind==="stall"),ct=[...F].sort((C,Y)=>Y.h-C.h)[0],dt=[];Z&&Z[0]&&dt.push({text:`${c.districts[Z[1]].name} is the darkest district: ${Et(Z[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>k(Z[1])}),ct&&ct.h>3&&dt.push({text:`${d(ct)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${ct.n.age} days.`,label:"Open note",run:()=>P(ct.n.id)}),q.length&&dt.push({text:`${Et(q.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>P([...q].sort((C,Y)=>Y.h-C.h)[0].n.id)}),tt.length&&dt.push({text:`${Et(tt.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>P(tt[0].n.id)}),It&&dt.unshift({text:`${d(It)} is the tallest building: ${Et(It.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>v(It.n.id)}),Pt.length&&dt.push({text:`${Et(Pt.length,"building")} went up this week, each with a crane. The newest is ${d(Pt[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>P(Pt[0].n.id)});let st=c.districts.filter(C=>!C.moc);st.length&&dt.push({text:`${Et(st.length,"district")} have no town hall: the topic has no map note. The biggest is ${st[0].name}.`,label:"Show district",run:()=>k(c.districts.indexOf(st[0]))}),t.explain({plain:h.plain,about:h.about,legend:h.legend,insights:dt}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night})}]}),nt();let ut=performance.now(),Rt=(C,Y)=>[C.pad.x+(((C.u+C.v*Y)%1+1)%1-.5)*C.pad.w,C.y,C.pad.z+C.z],I=([C,Y,ht])=>Y<.5&&c.pads.some(ot=>Math.abs(C-ot.x)<=ot.w/2+1.1&&Math.abs(Math.abs(ht-ot.z)-(ot.deep/2+.55))<=.55),lt=[],at=4.8;for(let C of c.pads)for(let Y=0;Y<=Math.floor(C.w/at);Y++){let ht=-C.w/2+.3+Y*at;lt.push([C.x+ht,.5,C.z-C.deep/2+.3],[C.x+ht,.5,C.z+C.deep/2-.3])}let St=Ee(lt.length,C=>lt[C],{size:3,color:l.lamp,opacity:.8});M(St.object);let At=Ee(Mt.length,(C,Y)=>Rt(Mt[C],Y),{size:3.5,color:l.glow,opacity:.9});M(At.object);let Ft=C=>{At.tick(C),Mt.forEach((Y,ht)=>vt.setMatrixAt(ht,_.makeTranslation(...Rt(Y,C)))),vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0)};Ft(0);let W=0;return{targets:()=>u.filter(C=>Zt==null||C.d===Zt||C.d<0).map(C=>({at:[C.x,C.h/2,C.z],r:Math.max(C.w*.7,Math.min(C.h*.3,1.5)),key:{kind:"note",id:C.n.id,tip:`${d(C)}${C.level===0?" \xB7 dark":""}${C.n.tasks?` \xB7 ${Et(C.n.tasks,"open task")}`:""}`}})),click(C){C.kind==="note"&&P(C.id)},hover(C){let Y=C&&C.kind==="note"?C.id:null;Y!==Kt&&(Kt=Y,nt())},update(C){"selected"in C&&(Ut=C.selected&&m.has(C.selected)?C.selected:null,nt())},frame(){if($)return;let C=(performance.now()-ut)/1e3;J.visible=Math.sin(C*4)>-.3,Ft(C),clearTimeout(W),W=setTimeout(a,33)},stat:yt,today:()=>Z&&Z[0]?{text:`Darkest district: ${c.districts[Z[1]].name} \xB7 ${Et(Z[0],"stale note")}`,label:"Go there",run:()=>k(Z[1])}:null,api:{surfaces:()=>{let C=[L,D,j,V,K,zt,...R?[R]:[],rt,z,pt,Ht,...et.map(ht=>ht.mesh)],Y=0;for(let ht of et){let ot=ht.geo.getAttribute("position"),ft=ht.geo.getAttribute("normal");for(let Dt=0;Dt<ot.count;Dt+=4){let ie=ht.list[Math.floor(Dt/16)];((ot.getX(Dt)+ot.getX(Dt+1))/2-ie.x)*ft.getX(Dt)+((ot.getZ(Dt)+ot.getZ(Dt+1))/2-ie.z)*ft.getZ(Dt)<=0&&Y++}}return{cars:Mt.length,carsOffRoad:Mt.filter(ht=>!I(Rt(ht,0))).length,trees:K.count,treesInside:Wt.filter(([ht,ot])=>u.some(ft=>Math.abs(ht-ft.x)<ft.w/2&&Math.abs(ot-ft.z)<ft.w/2)).length,gables:zt.count,flat:C.filter(ht=>!ht.material.isMeshStandardMaterial).map(ht=>ht.material.type),inward:Y,glow:et[0].mesh.material.emissiveIntensity,feet:Q.count,roads:j.count,shadows:i.renderer.shadowMap.enabled,casting:et.every(ht=>ht.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>E?{hour:w,glow:E,stars:b&&g}:null,layout:()=>c,selected:()=>Ut,district:()=>Zt==null?null:c.districts[Zt].cluster,hold(){$=!0,J.visible=!0,a()},towers:()=>u.filter(C=>C.kind==="tower").length,stalls:()=>tt.length,dark:()=>F.length,halls:()=>wt.length,cranes:()=>Pt.length,tallest:()=>It?It.n.id:null},dispose(){$=!0,clearTimeout(W);for(let C of[Q,...et.map(Y=>Y.mesh)])for(let Y of[C.material.map,C.material.emissiveMap,C.material.roughnessMap])Y&&Y.dispose()}}}};var jl=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Qf=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ar=3.2,Eo=1.5,Kf=1.2,xM=2.2,kh=12,$f=3,Jl="#fde047",qf="#f87171",Ti=90,Oh=-1,Yi=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:Ti,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],Vh=i=>Yi.findIndex(t=>i<=t.upTo),dn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,yM=[{key:"wd",n:7,name:"WEEK",labels:jl},{key:"mo",n:12,name:"YEAR",labels:Qf}],_M={key:"age",n:Yi.length,name:"WAITING",labels:Yi.map(i=>i.short)},ti=(i,t)=>i/t*2*Math.PI-Math.PI/2;function MM(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!ke(c)&&c.tasks>0),n=(c,u,p,m)=>({cluster:c,name:u,wd:p?p.wd:new Array(7).fill(0),mo:p?p.mo:new Array(12).fill(0),tot:p?p.wd.reduce((d,M)=>d+M,0):0,tasked:[...m].sort((d,M)=>dn(M)-dn(d)||(d.id<M.id?-1:1)),tasks:m.reduce((d,M)=>d+M.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(u=>u.cluster===c))).filter(c=>c.tot>=$f||c.tasks).sort((c,u)=>c.tot-u.tot||c.tasks-u.tasks||c.cluster-u.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-kh).some(c=>c.tasks),l=r.slice(-(a?kh-1:kh));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(Oh,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function vM(i,t=new Date,e=!1){let n=MM(i),s=ar+n.length*Eo,r=2*s+6,o=n.some(d=>d.tot>=$f),a=n.flatMap(d=>d.tasked),l=[...o?yM:[],...a.length?[_M]:[]],h=[],c=l.map((d,M)=>{let x=new Array(d.n).fill(0);n.forEach((y,S)=>{let _=d.key==="age"?Yi.map((g,E)=>y.tasked.filter(R=>Vh(dn(R))===E)):null,w=_?_.map(g=>g.length):y[d.key],b=Math.max(1,...w);for(let g=0;g<d.n;g++){let E=w[g],R=E/b;x[g]+=E,h.push({dial:M,ring:S,s:g,v:E,t:R,cluster:y.cluster,a0:ti(g,d.n),a1:ti(g+1,d.n),r0:ar+S*Eo,r1:ar+S*Eo+Kf,h:E?.15+xM*R:.04,..._?{tasks:_[g].reduce((A,L)=>A+L.tasks,0),holding:E>0&&Yi[g].upTo>Ti}:{}})}});let f=(M-(l.length-1)/2)*r;return{...d,centre:e?[0,f]:[f,0],totals:x,peak:x.indexOf(Math.max(...x))}}),u=(t.getDay()+6)%7,p=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),m=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:u,mo:m,frac:{wd:(u+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(m+(t.getDate()-1+t.getHours()/24)/p)/12}},tasks:a.reduce((d,M)=>d+M.tasks,0),notes:a.length,holding:a.filter(d=>dn(d)>Ti).length}}var Bh=(i,t)=>i[t].indexOf(Math.max(...i[t])),tp={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,u=vM(s,r.now||new Date,c),p=F=>(i.scene.add(F),F);if(u.rings.length<1){let F=()=>"Nothing to show yet";return t.stat(F()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:F,today:()=>null,api:{empty:!0}}}let m=F=>F===Oh?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(bt=>bt.id===F))%l.palette.length],d=u.dials.filter(F=>F.key!=="age"),M=new Ct("#1f2933"),x=new Ct("#1a2027"),f=new Ct,y=new Ct,S=(F,bt,yt)=>[F.centre[0]+Math.cos(bt)*yt,F.centre[1]+Math.sin(bt)*yt];i.sky({top:"#02040a",haze:"#070b14"});let _=[],w=[],b=F=>F.n<9?3:2,g=(...F)=>{for(let bt of F)_.push(bt[0],bt[1],bt[2])};for(let F of u.cells){let bt=u.dials[F.dial],yt=_.length/3,nt=b(bt),P=(F.a1-F.a0)/nt,v=.012,k=(ct,dt,st)=>{let[ut,Rt]=S(bt,ct,dt);return[ut,st,Rt]};for(let ct=0;ct<nt;ct++){let dt=F.a0+ct*P+(ct===0?v:0),st=F.a0+(ct+1)*P-(ct===nt-1?v:0);g(k(dt,F.r0,F.h),k(st,F.r0,F.h),k(st,F.r1,F.h),k(dt,F.r0,F.h),k(st,F.r1,F.h),k(dt,F.r1,F.h)),g(k(dt,F.r1,0),k(st,F.r1,0),k(st,F.r1,F.h),k(dt,F.r1,0),k(st,F.r1,F.h),k(dt,F.r1,F.h)),g(k(dt,F.r0,0),k(st,F.r0,F.h),k(st,F.r0,0),k(dt,F.r0,0),k(dt,F.r0,F.h),k(st,F.r0,F.h))}let Z=F.a0+v,tt=F.a1-v;g(k(Z,F.r0,0),k(Z,F.r1,0),k(Z,F.r1,F.h),k(Z,F.r0,0),k(Z,F.r1,F.h),k(Z,F.r0,F.h)),g(k(tt,F.r0,0),k(tt,F.r1,F.h),k(tt,F.r1,0),k(tt,F.r0,0),k(tt,F.r0,F.h),k(tt,F.r1,F.h)),w.push([yt,_.length/3-yt,nt*6])}let E=new ce().setAttribute("position",new Yt(_,3)),R=new Yt(new Float32Array(_.length),3);E.setAttribute("color",R),p(new ne(E,new xe({vertexColors:!0,side:Se}))).frustumCulled=!1;let A=[],L=(F,bt,yt)=>{for(let nt=0;nt<96;nt++){let[P,v]=S(F,nt/96*2*Math.PI,bt),[k,Z]=S(F,(nt+1)/96*2*Math.PI,bt);yt.push(P,.02,v,k,.02,Z)}};u.dials.forEach(F=>{L(F,ar-.6,A),L(F,u.rOut+.7,A);for(let bt=0;bt<F.n;bt++){let yt=ti(bt,F.n),[nt,P]=S(F,yt,u.rOut+.7),[v,k]=S(F,yt,u.rOut+1.1);A.push(nt,.02,P,v,.02,k)}});{let F=new ce().setAttribute("position",new Yt(A,3));p(new nn(F,new We({color:"#94a3b8",transparent:!0,opacity:.55})))}let D=[],B=[];d.forEach(F=>{let bt=u.now.frac[F.key],yt=ti(bt*F.n,F.n),nt=u.now[F.key],P=ar-.6,v=u.rOut+.4,[k,Z]=S(F,yt,P),[tt,ct]=S(F,yt,v);D.push(k,.3,Z,tt,.3,ct);for(let dt of[ti(nt,F.n),ti(nt+1,F.n)]){let[st,ut]=S(F,dt,P),[Rt,I]=S(F,dt,v);B.push(st,.3,ut,Rt,.3,I)}});let T=(F,bt)=>{let yt=new ce().setAttribute("position",new Yt(F,3));return p(new nn(yt,new We({color:Jl,transparent:!0,opacity:bt})))};T(D,1);let O=T(B,.55),G=d.map(F=>{let bt=ti(u.now.frac[F.key]*F.n,F.n),[yt,nt]=S(F,bt,u.rOut+.4),P=p(new ne(new fe(.4,12,8),new xe({color:Jl})));return P.position.set(yt,.3,nt),P}),j=new Map(u.rings.map(F=>[F.cluster,F])),V=F=>(F===Oh?j.get(F).tasked:s.nodes.filter(bt=>bt.cluster===F&&!ke(bt))).slice().sort((bt,yt)=>yt.inlinks+yt.outlinks-(bt.inlinks+bt.outlinks)||(bt.id<yt.id?-1:1)),Q=new Map(u.rings.flatMap(F=>F.tasked.map(bt=>[bt.id,{n:bt,cluster:F.cluster}]))),et=null,rt=null,q=null,J=null,X=F=>u.dials[F.dial].key==="age",U=F=>X(F)?Yi[F.s].long:u.dials[F.dial].labels[F.s],z=F=>Math.round(100*F.v/Math.max(1,j.get(F.cluster).tot)),gt=new Map(u.cells.map((F,bt)=>[`${F.dial}:${F.ring}:${F.s}`,bt])),pt=F=>{let bt=Q.get(F);return bt&&u.cells.find(yt=>X(yt)&&yt.cluster===bt.cluster&&yt.s===Vh(dn(bt.n)))},Mt=F=>j.get(F.cluster).tasked.filter(bt=>Vh(dn(bt))===F.s),vt=F=>`${Qt(j.get(F.cluster).name,28)} \xB7 ${U(F)} \xB7 `+(X(F)?`${Et(F.v,"note")} \xB7 ${Et(F.tasks,"open task")}`:Et(F.v,"mention")),Tt=()=>d.map(F=>F.labels[F.peak]).join(" \xB7 "),Pt=()=>{if(J!=null)return vt(u.cells[J]);if(q){let F=Q.get(q).n;return`${Qt(F.name,28)} \xB7 ${Et(F.tasks,"open task")} \xB7 waiting ${Et(dn(F),"day")}`}if(rt!=null)return vt(u.cells[rt]);if(et!=null){let F=j.get(et);return[Qt(F.name,28),...F.tot?[`busiest ${jl[Bh(F,"wd")]} \xB7 ${Qf[Bh(F,"mo")]} \xB7 ${Et(F.tot,"mention")}`]:[],...F.tasks?[Et(F.tasks,"open task")]:[]].join(" \xB7 ")}return[Et(u.rings.length,"topic"),...d.length?[`busiest ${Tt()}`]:[],...u.tasks?[Et(u.tasks,"open task")]:[]].join(" \xB7 ")};function wt(){let F=R.array;u.cells.forEach((yt,nt)=>{let P=et==null||yt.cluster===et,[v,k,Z]=w[nt],tt=nt===J||nt===rt;yt.v?y.copy(M).lerp(f.set(yt.holding?qf:m(yt.cluster)),yt.holding?.45+.55*yt.t:.15+.85*yt.t):y.copy(x),P||y.multiplyScalar(.3),tt&&y.lerp(f.set(l.fg),.35);for(let ct=0;ct<k;ct++){let dt=ct<Z?1:.62;F[(v+ct)*3]=y.r*dt,F[(v+ct)*3+1]=y.g*dt,F[(v+ct)*3+2]=y.b*dt}}),R.needsUpdate=!0;let bt=[];if(u.dials.forEach(yt=>{let nt=yt.key==="age"?null:u.now[yt.key];yt.labels.forEach((P,v)=>{let k=(ti(v,yt.n)+ti(v+1,yt.n))/2,[Z,tt]=S(yt,k,u.rOut+1.6);bt.push({text:P,at:[Z,0,tt],color:v===nt?Jl:yt.key==="age"&&Yi[v].upTo>Ti?"#fecaca":"#e2e8f0"})}),bt.push({text:yt.name,at:[yt.centre[0],0,yt.centre[1]],dy:-11,color:"#94a3b8"},{text:yt.key==="age"?`${u.holding} past ${Ti} days`:`busiest: ${yt.labels[yt.peak]}`,at:[yt.centre[0],0,yt.centre[1]],dy:11,color:"#f8fafc"})}),et!=null){let yt=V(et)[0],nt=j.get(et),P=u.dials[0],v=u.rings.indexOf(nt),[k,Z]=S(P,ti(0,P.n),ar+v*Eo+Kf/2);bt.push({text:Qt(nt.name,26),at:[k,.5,Z],strong:!0,dy:-10,...yt?{run:()=>o(yt.id),title:`Open ${yt.name}`}:{}})}if(q){let yt=pt(q),nt=u.dials[yt.dial],[P,v]=S(nt,(yt.a0+yt.a1)/2,(yt.r0+yt.r1)/2),k=Q.get(q).n;bt.unshift({text:Qt(k.name,30),at:[P,yt.h+.5,v],strong:!0,dy:-18,run:()=>K(q),title:`Open ${k.name}`})}t.labels(bt),t.stat(Pt())}let Nt=()=>{wt(),ee(),h()};function Ht(F){et=et===F&&rt==null&&!q?null:F,rt=q=null,Nt()}function zt(F){let bt=u.cells[F],yt=rt===F&&!q;rt=yt?null:F,et=yt?null:bt.cluster,q=null,Nt()}function Bt(){et=rt=q=null,Nt()}function Wt(F){let bt=Q.get(F);bt&&(q=F,et=bt.cluster,rt=J=null,Nt())}function K(F){Wt(F),o(F)}let It=()=>a("triage"),Ut=u.rings.flatMap(F=>F.tasked).filter(F=>dn(F)>Ti).sort((F,bt)=>dn(bt)-dn(F)),Kt=u.rings.flatMap(F=>F.tasked).sort((F,bt)=>dn(bt)-dn(F))[0],Zt=u.rings.filter(F=>F.tot>=10).map(F=>({r:F,k:Math.max(...F.wd)/F.tot})).sort((F,bt)=>bt.k-F.k)[0],$=[];Ut.length&&$.push({text:`${Et(Ut.length,"note")} ${Ut.length===1?"has":"have"} a task waiting more than ${Ti} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:It}),Kt&&dn(Kt)>30&&$.push({text:`${Qt(Kt.name,40)} has waited longest: ${dn(Kt)} days.`,label:"Open note",run:()=>K(Kt.id)}),d.length&&$.push({text:`Mentions peak on ${d[0].labels[d[0].peak]} and in ${d[1].labels[d[1].peak]}.`,label:"Busiest topic",run:()=>Ht(u.rings[u.rings.length-1].cluster)}),Zt&&Zt.k>.3&&$.push({text:`${Zt.r.name} clusters on ${jl[Bh(Zt.r,"wd")]}: ${Math.round(Zt.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Ht(Zt.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...u.tasks?[{color:qf,text:`tasks waiting ${Ti}+ days`}]:[],...d.length?[{color:Jl,text:"now"}]:[]],insights:$});let he=F=>{let bt=((s.timeline||{}).clusters||{})[F];return!bt||bt.length<2?[]:[`This week ${Et(bt[bt.length-1],"mention")} \xB7 usual ${(bt.slice(0,-1).reduce((yt,nt)=>yt+nt,0)/(bt.length-1)).toFixed(1)}`]};function ee(){let F=rt!=null||q,bt=et!=null&&!F?V(et)[0]:null,yt=q?pt(q):rt!=null?u.cells[rt]:null,nt=yt?Mt(yt).slice(0,3):[];t.controls({lines:yt?[`${j.get(yt.cluster).name} \xB7 ${Yi[yt.s].long}`,...he(yt.cluster)]:et!=null?[j.get(et).name,...he(et)]:["Pick a cell to see its topic"],buttons:[...nt.map(P=>({label:Qt(P.name,18),title:`Open ${P.name}, ${Et(P.tasks,"open task")}, waiting ${Et(dn(P),"day")}`,run:()=>K(P.id)})),...bt?[{label:`Open ${Qt(bt.name,18)}`,title:`Open ${bt.name}, the topic's most linked note`,run:()=>o(bt.id)}]:[],...u.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:It}]:[],...et!=null?[{label:"Clear",title:"Show every topic again",run:Bt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Wt(r.selected),ee(),wt();let oe=u.rings[u.rings.length-1];return{targets:()=>u.cells.map((F,bt)=>{let yt=u.dials[F.dial],nt=(F.a0+F.a1)/2,[P,v]=S(yt,nt,(F.r0+F.r1)/2),k=(F.a1-F.a0)*(F.r0+F.r1)/2,Z=`${j.get(F.cluster).name} \xB7 ${U(F)} \xB7 `+(X(F)?`${Et(F.v,"note")}, ${Et(F.tasks,"open task")}`:`${Et(F.v,"mention")} (${z(F)}%)`);return{at:[P,F.h/2,v],r:Math.max(.55,Math.min(Eo*.6,k*.4)),key:{kind:"ring",id:F.cluster,cell:bt,tip:Z}}}),click(F){if(F.kind!=="ring")return;let bt=u.cells[F.cell];X(bt)&&bt.v?zt(F.cell):Ht(F.id)},hover(F){let bt=F&&F.kind==="ring"?F.cell:null;bt!==J&&(J=bt,wt())},update(F){!("selected"in F)||F.selected===q||(Q.has(F.selected)?Wt(F.selected):q&&Bt())},tick(F){let bt=.5+.5*Math.sin(F*2*Math.PI/4);G.forEach(yt=>yt.scale.setScalar(.85+.45*bt)),O.material.opacity=.3+.5*bt},stat:Pt,today(){if(Ut.length)return{text:`${Et(Ut.length,"note")} ${Ut.length===1?"has":"have"} tasks waiting ${Ti}+ days \xB7 oldest: ${Qt(Ut[0].name,30)} (${dn(Ut[0])} days)`,label:"Triage",run:It};if(!d.length)return null;let F=u.now.wd,bt=u.rings.filter(nt=>nt.tot).map(nt=>({r:nt,k:nt.wd[F]/nt.tot})).sort((nt,P)=>P.k-nt.k)[0],yt=bt&&V(bt.r.cluster)[0];return bt&&bt.k>0?{text:`It is ${jl[F]}: ${Qt(bt.r.name,30)} usually comes up most on this day (${Math.round(bt.k*100)}% of its mentions)`,label:yt?"Open note":"Show ring",run:()=>yt?o(yt.id):Ht(bt.r.cluster)}:null},relabel:()=>ee(),fits:F=>F<1===c,api:{beadScale:()=>G[0]?G[0].scale.x:null,layout:()=>u,focus:()=>et,selected:()=>q,hovered:()=>J,tilted:()=>e.tilted,rings:()=>u.rings.length,cells:()=>u.cells.length,vertical:()=>c,cell:(F,bt,yt)=>gt.get(`${F}:${bt}:${yt}`),top:()=>oe&&oe.cluster},dispose(){}}}};var SM=4,bM=1.3,wM=1.15,rp=4,ep="#f87171",np="#fde047",ip="#22d3ee",EM=2.399963;function TM(i,t){let e=new Map(t.ids.map((d,M)=>[d,M])),n=Ke(i.nodes),s=Wi(i),r=new Map,o=new Map,a=(d,M,x)=>{d.has(M)||d.set(M,[]),d.get(M).push(x)};for(let[d,M]of t.edges)a(r,t.ids[d],t.ids[M]),a(o,t.ids[M],t.ids[d]);let l=i.nodes.filter(d=>e.has(d.id)&&!ke(d)&&!d.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(d=>t.level[e.get(d.id)])))),c=Array.from({length:h},()=>[]);for(let d of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(d.id)])-1))].push(d);let u=[];c.forEach((d,M)=>{d.sort((x,f)=>x.cluster-f.cluster||n(f)-n(x)),d.forEach((x,f)=>{let y=t.level[e.get(x.id)],S=wM*Math.sqrt(f+.5)*1.5,_=f*EM,w=(o.get(x.id)||[]).length;u.push({n:x,x:S*Math.cos(_),z:S*Math.sin(_),y:y-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:y,band:M,reliedOn:w,leansOn:(r.get(x.id)||[]).length,endangered:w>=rp&&s(x)})})});let p=Math.max(4,...u.map(d=>Math.hypot(d.x,d.z)))+2,m=Math.max(SM,bM*p/(h-1));for(let d of u)d.y*=m;return{notes:u,bands:c.map(d=>d.length),radius:p,gap:m,up:d=>o.get(d)||[],down:d=>r.get(d)||[]}}var sp=(i,t,e)=>new Ct(i).lerp(new Ct(t),e),op={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=TM(e,n.web),h=l.notes,c=n.web.stats,u=V=>(i.scene.add(V),V);if(h.length<3){let V=()=>Et(h.length,"note");return t.stat(V()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${Et(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:V,today:()=>null,api:{empty:!0}}}let p=new Map(h.map(V=>[V.n.id,V])),m=V=>V.n.name,d=new $t,M=V=>V.endangered?ep:o.palette[(V.n.cluster||0)%o.palette.length],x=l.bands.map((V,Q)=>{if(!V)return null;let et=u(new ne(new gi(l.radius,48),new xe({color:sp(o.palette[Q%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:Se})));return et.rotation.x=-Math.PI/2,et.position.y=Q*l.gap-.4,et.frustumCulled=!1,et}),f=u(new ue(new fe(1,14,10),new xe,h.length));f.frustumCulled=!1;let y=V=>u(new nn(new ce,new We({color:V,transparent:!0,opacity:.9}))),S=y(np),_=y(ip);S.frustumCulled=_.frustumCulled=!1;let w=n.selected&&p.has(n.selected)?n.selected:null,b=null,g=()=>b||w,E=new Set,R=h.filter(V=>V.endangered),A=V=>V.endangered?" \xB7 stale, others rest on it":"",L=()=>{let V=g()&&p.get(g());return V?`${m(V)} \xB7 rests on ${Et(V.leansOn,"note")} \xB7 ${Et(V.reliedOn,"note")} rest on it${A(V)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${Et(R.length,"endangered note")}`},D=(V,Q,et)=>et.push(V.x,V.y,V.z,Q.x,Q.y,Q.z);function B(){let V=g();E.clear(),V&&(E.add(V),l.up(V).forEach(q=>E.add(q)),l.down(V).forEach(q=>E.add(q))),h.forEach((q,J)=>{f.setMatrixAt(J,d.makeScale(q.r,q.r,q.r).setPosition(q.x,q.y,q.z)),f.setColorAt(J,sp(M(q),o.bg,!V||E.has(q.n.id)?0:.8))}),f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0;let Q=[],et=[];if(V){let q=p.get(V);l.up(V).forEach(J=>p.has(J)&&D(p.get(J),q,Q)),l.down(V).forEach(J=>p.has(J)&&D(q,p.get(J),et))}S.geometry.setAttribute("position",new Yt(Q,3)),S.visible=Q.length>0,_.geometry.setAttribute("position",new Yt(et,3)),_.visible=et.length>0;let rt=l.bands.map((q,J)=>q?{text:`${J===0?"Level 1 \xB7 the base":"Level "+(J+1)} (${q})`,at:[-l.radius,J*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(V){let q=p.get(V);rt.unshift({text:Qt(m(q),34),at:[q.x,q.y+q.r,q.z],strong:!0,dy:-18,run:()=>T(V),title:`Open ${m(q)}`})}t.labels(rt),t.stat(L())}function T(V){w=V,B(),a(),s(V)}let O=[...R].sort((V,Q)=>Q.reliedOn-V.reliedOn)[0],G=[...h].filter(V=>V.band===0).sort((V,Q)=>Q.reliedOn-V.reliedOn)[0],j=[];return O&&j.push({text:`${m(O)} holds up ${Et(O.reliedOn,"note")} and has not been edited in ${O.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>T(O.n.id)}),G&&G.reliedOn&&j.push({text:`${m(G)} is the most relied-on note at the base: ${Et(G.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>T(G.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${rp} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:ep,text:"stale, and others rest on it"},{color:np,text:"rests on the picked note"},{color:ip,text:"the picked note rests on"}],insights:j}),t.controls({lines:["Pick a note to see what rests on it"]}),B(),{targets:()=>h.map(V=>({at:[V.x,V.y,V.z],r:Math.max(V.r*1.2,.9),key:{kind:"note",id:V.n.id,tip:`${m(V)} \xB7 level ${V.level.toFixed(1)}${A(V)}`}})),click(V){V.kind==="note"&&T(V.id)},hover(V){let Q=V&&V.kind==="note"?V.id:null;Q!==b&&(b=Q,B())},update(V){"selected"in V&&(w=V.selected&&p.has(V.selected)?V.selected:null,B())},stat:L,today:()=>O?{text:`${m(O)} is stale and ${Et(O.reliedOn,"note")} rest on it`,label:"Open note",run:()=>T(O.n.id)}:null,api:{layout:()=>l,selected:()=>w,hold(){},notes:()=>h.length},dispose(){for(let V of[...x.filter(Boolean),f,S,_])V.geometry.dispose(),V.material.dispose()}}}};var zh=18,AM=1.15,RM=1.3,CM=7,IM=.16,PM=.55,lp=1.25,ql="#f8fafc",UM=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function NM(i,t){let e=new Map(i.nodes.map(f=>[f.id,f])),n=new Map(t.stations.filter(f=>e.has(f.id)).map(f=>[f.id,f])),s=t.lines.map(f=>({...f,stops:f.stops.filter(y=>n.has(y))})).filter(f=>f.stops.length>1),r=[...new Set(s.flatMap(f=>f.stops))],o=r.map(f=>n.get(f).x),a=r.map(f=>n.get(f).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(f=>Math.hypot(n.get(f).x-l,n.get(f).y-h))),u=zh/c,p=f=>[(n.get(f).x-l)*u,(n.get(f).y-h)*u],m=Math.min(CM,Math.max(RM,AM*zh/Math.max(1,s.length-1))),d=s.map((f,y)=>{let S=(s.length-1-y)*m,_=[];return f.stops.forEach((w,b)=>{let g=p(w);if(!b)_.push([g[0],S,g[1]]);else for(let[E,R]of UM(p(f.stops[b-1]),g))_.push([E,S,R])}),{c:f.c,name:f.name,y:S,stops:f.stops,track:_}}),M=new Map;for(let f of s)f.stops.forEach((y,S)=>{if(!S)return;let _=p(y),w=p(f.stops[S-1]),b=Math.hypot(_[0]-w[0],_[1]-w[1]);for(let g of[y,f.stops[S-1]])M.set(g,Math.min(M.has(g)?M.get(g):1/0,b))});let x=r.map(f=>{let y=e.get(f),S=d.map((b,g)=>b.stops.includes(f)?g:-1).filter(b=>b>=0),[_,w]=p(f);return{id:f,n:y,x:_,z:w,lines:S,ys:S.map(b=>d[b].y),r:Math.max(IM,Math.min(PM,.26+(y.recent||0)*.02,M.get(f)*.45/lp)),connects:S.length>1||!!y.bridge}});return{lines:d,stations:x,gap:m,radius:zh}}var ap=(i,t,e)=>new Ct(i).lerp(new Ct(t),e),cp={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=NM(e,n.subway),h=J=>(i.scene.add(J),J.frustumCulled=!1,J);if(!l.lines.length){let J=()=>"No lines yet";return t.stat(J()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:J,today:()=>null,api:{empty:!0}}}let c=J=>o.palette[(l.lines[J].c||0)%o.palette.length],u=new Map(l.stations.map(J=>[J.id,J])),p=new $t,m=new ze,d=new H(0,1,0),M=new H,x=new H,f=new H,y=new H,S=new H,_=[];l.lines.forEach((J,X)=>J.track.forEach((U,z)=>{z&&_.push({from:J.track[z-1],to:U,r:.13,line:X})}));for(let J of l.stations)J.ys.length>1&&_.push({from:[J.x,Math.min(...J.ys),J.z],to:[J.x,Math.max(...J.ys),J.z],r:.07,shaft:J});let w=h(new ue(new _e(1,1,1,8),new xe,_.length)),b=l.stations.flatMap(J=>J.lines.map(X=>({s:J,line:X,y:l.lines[X].y}))),g=h(new ue(new fe(1,14,10),new xe,b.length));_.forEach((J,X)=>{M.set(...J.from),x.set(...J.to),y.subVectors(x,M);let U=y.length();w.setMatrixAt(X,p.compose(f.addVectors(M,x).multiplyScalar(.5),m.setFromUnitVectors(d,U?y.normalize():d),S.set(J.r,Math.max(.001,U),J.r)))}),b.forEach((J,X)=>{let U=J.s.r*(J.s.connects?lp:1);g.setMatrixAt(X,p.makeScale(U,U,U).setPosition(J.s.x,J.y,J.s.z))});let E=n.selected&&u.has(n.selected)?n.selected:null,R=null,A=null,L=()=>R||E,D=l.stations.filter(J=>J.connects),B=()=>A!=null?[A]:L()?u.get(L()).lines:null,T=()=>{let J=L()&&u.get(L());return J?`${Qt(J.n.name,40)} \xB7 on ${J.lines.map(X=>l.lines[X].name).join(" and ")}`:A!=null?`${l.lines[A].name} \xB7 ${Et(l.lines[A].stops.length,"station")}`:`${Et(l.lines.length,"line")} \xB7 ${Et(l.stations.length,"station")} \xB7 ${D.length} connect topics`};function O(){let J=B(),X=(U,z)=>ap(U,o.bg,z?0:.82);_.forEach((U,z)=>w.setColorAt(z,U.shaft?X(ql,!J||U.shaft.lines.some(gt=>J.includes(gt))):X(c(U.line),!J||J.includes(U.line)))),b.forEach((U,z)=>g.setColorAt(z,X(U.s.connects?ql:ap(c(U.line),ql,.45),!J||J.includes(U.line)))),w.instanceColor.needsUpdate=!0,g.instanceColor.needsUpdate=!0,t.stat(T())}function G(){let J=E&&u.get(E),X=l.lines.map((U,z)=>({text:U.name,at:U.track[0],color:c(z),dy:-16,run:()=>V(z),title:`Show the ${U.name} line alone`}));if(A!=null)for(let U of l.lines[A].stops){let z=u.get(U);X.push({text:Qt(z.n.name,28),at:[z.x,l.lines[A].y,z.z],dy:18,run:()=>j(U),title:`Open ${z.n.name}`})}J&&X.unshift({text:Qt(J.n.name,34),at:[J.x,Math.max(...J.ys),J.z],strong:!0,dy:-20,run:()=>j(J.id),title:`Open ${J.n.name}`}),t.labels(X),t.chip(A!=null?`Line: ${l.lines[A].name}`:null,()=>V(A))}function j(J){E=J,O(),G(),a(),s(J)}function V(J){A=A===J?null:J,A!=null&&(E=R=null),O(),G(),a()}let Q=J=>l.lines[J].stops.reduce((X,U)=>X+(u.get(U).n.recent||0),0),et=l.lines.map((J,X)=>X).sort((J,X)=>Q(X)-Q(J))[0],rt=[...l.stations].sort((J,X)=>X.lines.length-J.lines.length)[0],q=[];return Q(et)&&q.push({text:`${l.lines[et].name} is the busiest line: ${Et(Q(et),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>V(et)}),rt.lines.length>1&&q.push({text:`${rt.n.name} is on ${rt.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>j(rt.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:ql,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:q}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),O(),G(),{targets:()=>b.map(J=>({at:[J.s.x,J.y,J.s.z],r:Math.max(J.s.r*1.3,.8),key:{kind:"note",id:J.s.id,tip:`${J.s.n.name} \xB7 ${l.lines[J.line].name}`}})),click(J){J.kind==="note"&&j(J.id)},hover(J){let X=J&&J.kind==="note"?J.id:null;X!==R&&(R=X,O())},update(J){"selected"in J&&(E=J.selected&&u.has(J.selected)?J.selected:null,E&&(A=null),O(),G())},stat:T,today:()=>Q(et)?{text:`Busiest line: ${l.lines[et].name} \xB7 ${Et(Q(et),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>V(et)}:null,api:{layout:()=>l,selected:()=>E,only:()=>A},dispose(){for(let J of[w,g])J.geometry.dispose(),J.material.dispose()}}}};var Hh=[8,18,32],ei=[6,9,12],dp=40,hp="#ef4444",Ql="#60a5fa",Kl=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],FM=2.399963,To=.95;function Gh(i,t){let{own:e,adj:n}=bo(i.nodes,i.links),s=Ke(i.nodes),r=(g,E)=>s(e.get(E))-s(e.get(g))||(g<E?-1:1),o=[...e.keys()].filter(g=>n.get(g).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let g=0;g<h.length;g++)for(let E of n.get(h[g]))l.has(E)||(l.set(E,l.get(h[g])+1),h.push(E));let c=Hh.map((g,E)=>{let R=h.filter(A=>l.get(A)===E+1).sort(r);return{all:R.length,ids:R.slice(0,g)}}),u=new Set,p=new Set;for(let g of i.links)g.kind==="link"&&g.source!==g.target&&e.has(g.source)&&e.has(g.target)&&(g.target===a&&u.add(g.source),g.source===a&&p.add(g.target));let m=u.size,d=p.size,M=m+d,x=Math.min(M,dp),f=M?Math.max(m?1:0,Math.min(x-(d?1:0),Math.round(x*m/M))):0,y=[];for(let g=0,E=0;g<x;g++){let R=x>1?To*.92*Math.cbrt(g+.35):0,A=1-2*((g*.618034+.5)%1),L=Math.sqrt(1-A*A),D=g*FM,B=Math.floor((g+1)*f/x)>E;B&&E++,y.push({at:[R*L*Math.cos(D),R*A,R*L*Math.sin(D)],proton:B})}let S=new H,_=[];c.forEach((g,E)=>{let R=new yn(...Kl[E]);g.ids.forEach((A,L)=>{let D=L/g.ids.length*Math.PI*2+E*.7;S.set(ei[E]*Math.cos(D),ei[E]*Math.sin(D),0).applyEuler(R),_.push({id:A,shell:E,at:[S.x,S.y,S.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(A))))})})});let w=c.map((g,E)=>{let R=.5/Math.max(1,g.ids.length)*Math.PI*2+E*.7+Math.PI;return S.set(ei[E]*Math.cos(R),ei[E]*Math.sin(R),0).applyEuler(new yn(...Kl[E])),[S.x,S.y,S.z]}),b=h[h.length-1];return{centre:a,own:e,protons:m,neutrons:d,shells:c,electrons:_,gaps:w,nucleus:y,nucleusR:To*(1+.92*Math.cbrt(Math.max(x,1))),dist:g=>l.has(g)?l.get(g):null,within:h.filter(g=>l.get(g)>=1&&l.get(g)<=Hh.length).length,linked:o.length,unreached:o.filter(g=>!l.has(g)),far:{id:b,d:l.get(b)}}}var up=["one link away","two links away","three links away"],fp={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Gh(e,n.selected),h=null,c=null,u=null,p=null,m=[];if(!l.centre)return Hi(t,r,Et(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let d=b=>l.own.get(b).name,M=b=>o.palette[(l.own.get(b).cluster||0)%o.palette.length],x=[],f=()=>new sn({color:"#ffffff",specular:"#777777",shininess:55}),y=()=>`${d(l.centre)} \xB7 ${Et(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(b=>b.all).join(", ")} notes one, two and three links away`;function S(){h&&Ei(i.scene,h),h=new He;let b=()=>new fe(1,24,16);h.add(Rn(b(),f(),l.nucleus,(T,O,G)=>(G.makeScale(To,To,To).setPosition(...T.at),T.proton?hp:Ql))),m=[[1.35,.16],[1.9,.07]].map(([T,O])=>{let G=new ne(new fe(l.nucleusR*T,32,16),new xe({color:Ql,transparent:!0,opacity:O,blending:Gn,depthWrite:!1,side:Fe}));return h.add(G),G});let g=Kl.map(T=>new yn(...T)),E=new H;c=Ee(9,(T,O)=>{let G=Math.floor(T/3),j=O*(.9-.25*G)+T%3*Math.PI*2/3;return E.set(ei[G]*Math.cos(j),ei[G]*Math.sin(j),0).applyEuler(g[G]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),u=Ee(63,(T,O)=>{let G=T%9,j=Math.floor(T/9)+1,V=Math.floor(G/3),Q=O*(.9-.25*V)+G%3*Math.PI*2/3-j*.09;return E.set(ei[V]*Math.cos(Q),ei[V]*Math.sin(Q),0).applyEuler(g[V]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(u.object);let R=720,A=T=>[ei[T%3],(T*2654435761>>>0)%10007/10007,(T*40503>>>0)%7919/7919,(T*69069>>>0)%6007/6007];p=Ee(R,(T,O)=>{let[G,j,V,Q]=A(T),et=j*Math.PI*2+.05*O*(1+T%3),rt=Math.acos(2*V-1),q=G*(1+.16*(Q-.5)+.02*Math.sin(O*2+T));return[q*Math.sin(rt)*Math.cos(et),q*Math.cos(rt),q*Math.sin(rt)*Math.sin(et)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(p.object),l.shells.forEach((T,O)=>{let G=new ne(new En(ei[O],.16-.04*O,8,160),new xe({color:Re(Ql,o.fg,.35+.15*O),transparent:!0,opacity:T.ids.length?.85-.2*O:.25}));G.rotation.set(...Kl[O]),h.add(G)}),h.add(Rn(b(),f(),l.electrons,(T,O,G)=>(G.makeScale(T.r,T.r,T.r).setPosition(...T.at),M(T.id)))),i.scene.add(h);let L=[{text:Qt(d(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${d(l.centre)}`}];l.shells.forEach((T,O)=>{T.ids.length&&L.push({text:`${up[O]} (${T.ids.length<T.all?`${T.ids.length} of ${T.all}`:T.all})`,at:l.gaps[O],color:o.muted,dy:14})});for(let T of l.electrons.filter(O=>O.shell===0).slice(0,4))L.push({text:Qt(d(T.id),22),at:T.at,dy:-16,run:()=>A(T.id),title:`Open ${d(T.id)}`});t.labels(L),t.stat(y());let D=l.unreached[0],B=[];B.push({text:`${l.within} of ${Et(l.linked-1,"other linked note")} are within three links of ${d(l.centre)}.${l.far.d>3?` The farthest, ${d(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>A(l.far.id)}:{}}),l.shells[0].all===1&&B.push({text:`One link holds ${d(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>A(l.shells[0].ids[0])}),D&&B.push({text:`${Et(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${d(D)} is the most relied-on of them.`,label:"Open note",run:()=>A(D)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${d(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${dp} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${Hh.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:hp,text:"a note that links to it"},{color:Ql,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:B}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=Gh(e,x.pop()),S(),a()}},{label:d(l.centre),title:`Open ${d(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function _(b){if(b===l.centre||!l.own.has(b))return;let g=Gh(e,b);g.centre===b&&(x.push(l.centre),l=g,S())}function w(b){_(b),a(),s(b)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),S(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${d(l.centre)} \xB7 ${Et(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(b=>({at:b.at,r:Math.max(b.r*1.3,.9),key:{kind:"note",id:b.id,tip:`${d(b.id)} \xB7 ${up[b.shell]}`}}))],click(b){b.kind==="note"&&w(b.id)},update(b){"selected"in b&&b.selected&&_(b.selected)},stat:y,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(b){c&&c.tick(b),u&&u.tick(b),p&&p.tick(b),m.forEach((g,E)=>g.scale.setScalar(1+.05*Math.sin(b*1.6+E)))},dispose(){h&&Ei(i.scene,h)}}}};var fn=9,_n=1.8,Wh=48,gp=40,pp="#fbbf24";function mp(i,t){let e=Xl(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(S=>S.cluster===t)),s=e[n],{adj:r}=bo(i.nodes,i.links,{hubs:!0}),o=Ke(i.nodes),a=nr(i.nodes),l=Wi(i),h=s.moc||s.notes[0],c=s.notes.filter(S=>S!==h),u=new Set(c.map(S=>S.id)),p=r.get(h.id)||new Set,m=S=>({id:S.id,state:l(S)?"stale":a(S)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(S)))}),d={docked:[],second:[],adrift:[]};for(let S of c)(p.has(S.id)?d.docked:[...r.get(S.id)||[]].some(_=>u.has(_))?d.second:d.adrift).push(S);let M=d.docked.slice(0,Wh).map((S,_,w)=>{let b=_/w.length*Math.PI*2+Math.PI/2;return{...m(S),a:b,at:[fn*Math.cos(b),fn*Math.sin(b),_n]}}),x=new Map(M.map(S=>[S.id,S.a])),f=d.second.slice(0,Wh).map(S=>({...m(S),anchor:[...r.get(S.id)].filter(_=>x.has(_)).sort((_,w)=>x.get(_)-x.get(w))[0]||null})).sort((S,_)=>(S.anchor?x.get(S.anchor):99)-(_.anchor?x.get(_.anchor):99)||(S.id<_.id?-1:1)).map((S,_,w)=>{let b=_/w.length*Math.PI*2+Math.PI/2;return{...S,a:b,at:[fn*Math.cos(b),fn*Math.sin(b),-_n]}}),y=d.adrift.slice(0,gp).map(S=>{let[_,w]=ms(S.id),b=_*Math.PI*2,g=fn+4.5+4*w;return{...m(S),at:[g*Math.cos(b),g*Math.sin(b),(rn(S.id)%100/100-.5)*8]}});return{topics:e.map(S=>({cluster:S.cluster,name:S.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:M,second:f,adrift:y,counts:{docked:d.docked.length,second:d.second.length,adrift:d.adrift.length}}}var xp={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(w=>[w.id,w])),h=w=>l.has(w)?l.get(w).cluster:void 0,c=mp(e,h(n.selected)),u=null,p=null,m=null;if(!c.core)return Hi(t,r,Et(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let d=w=>l.get(w).name,M=(w,b)=>w.length<b?`${w.length} of ${b}`:`${b}`,x=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function f(){u&&Ei(i.scene,u),u=new He;let w=o.palette[(c.cluster||0)%o.palette.length],b=Re(o.muted,o.bg,.25),g=Re(o.muted,o.fg,.3),E=K=>K.state==="stale"?b:K.state==="active"?pp:w,R=K=>new sn({color:K,specular:"#888888",shininess:40}),A=(K,It,Ut,Kt)=>{let Zt=new ne(K,It);return Zt.position.set(...Ut),Kt&&Zt.rotation.set(...Kt),u.add(Zt),Zt},L=Re(g,"#000000",.45),D=Re(w,"#ffffff",.1),B=new H,T=new ze,O=new $t,G=(K,It,Ut,Kt)=>u.add(Rn(K,It,Ut,Kt));A(new _e(1.5,1.5,7,28),R(g),[0,0,0],[Math.PI/2,0,0]),A(new fe(1.5,28,16),R(w),[0,0,3.5]),A(new fe(1.5,28,16),R(L),[0,0,-3.5]),A(new _e(.22,.22,16,10),R(g),[0,0,0],[Math.PI/2,0,0]);for(let K of[-2.7,-.9,.9,2.7])A(new En(1.56,.07,6,40),R(L),[0,0,K]);for(let K of[_n,-_n])A(new _e(2.1,2.1,.22,36),R(L),[0,0,K],[Math.PI/2,0,0]),A(new En(2.1,.06,6,48),new sn({color:D,emissive:D,emissiveIntensity:.6}),[0,0,K+(K>0?.12:-.12)]);G(new _e(.16,.26,.5,8),R(L),Array.from({length:6},(K,It)=>It),(K,It,Ut)=>Ut.makeRotationZ(K/6*Math.PI*2).multiply(O.makeTranslation(1.05,0,-4.8)).multiply(O.makeRotationX(Math.PI/2)));let j=new fe(1.5,24,8,0,Math.PI*2,0,.8);j.rotateX(-Math.PI/2),A(j,new sn({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:Se}),[0,0,8.4]),A(new _e(.05,.05,1.2,6),R(g),[0,0,8.7],[Math.PI/2,0,0]);let V=new sn({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),Q=[];for(let K of[7.2,-7.2]){A(new _e(.12,.12,13,8),R(g),[0,0,K],[0,0,Math.PI/2]);for(let It of[4,-4]){A(new Ie(5,2.6,.08),V,[It,0,K]);for(let Ut=-2;Ut<=2;Ut++)Q.push({at:[It+Ut*.83,0,K+.06],sc:[.04,2.6,.05]});for(let Ut of[-.86,.86,1.3,-1.3])Q.push({at:[It,Ut,K+.06],sc:[5,.04,.05]})}}G(new Ie(1,1,1),R("#ffffff"),Q,(K,It,Ut)=>(Ut.compose(B.set(...K.at),T.identity(),new H(...K.sc)),"#6f84ad"));for(let K of[_n,-_n]){A(new En(fn,.16,8,96),R(g),[0,0,K]);for(let Ut of[.55,-.55])A(new En(fn-.15,.05,6,96),R(L),[0,0,K+Ut]);let It=A(new _e(fn-.8,fn-.8,.9,96,1,!0),new sn({color:L,specular:"#555555",shininess:30,side:Se}),[0,0,K],[Math.PI/2,0,0]);It.material.transparent=!0,It.material.opacity=.85}let et=Array.from({length:96},(K,It)=>({a:It/96*Math.PI*2,z:It%2?_n:-_n}));G(new Ie(1,1,1),R("#ffffff"),et,(K,It,Ut)=>(Ut.makeRotationZ(K.a).setPosition(fn*Math.cos(K.a),fn*Math.sin(K.a),K.z).multiply(O.makeScale(.12,.12,1.15)),L));let rt=Array.from({length:12},(K,It)=>It/12*Math.PI*2);G(new Ie(1,1,1),R("#ffffff"),rt,(K,It,Ut)=>(Ut.makeRotationZ(K).setPosition((fn-.8)*Math.cos(K),(fn-.8)*Math.sin(K),0).multiply(O.makeScale(.28,.28,_n*2+.6)),g));let q=[...c.docked,...c.second],J=new H,X=(K,It,Ut,Kt)=>It.makeRotationZ(K.a).setPosition(...K.at).multiply(O.compose(B.set(Ut[0],Ut[1],Ut[2]),T.identity(),J.set(Kt[0],Kt[1],Kt[2]))),U=K=>K.rotateZ(Math.PI/2);G(new Ie(1,1,1),R("#ffffff"),q,(K,It,Ut)=>(X(K,Ut,[0,0,0],[.85*K.size,1.15*K.size,1.1*K.size]),E(K))),G(U(new _e(.34,.42,1,10)),R("#ffffff"),q,(K,It,Ut)=>(X(K,Ut,[-.42*K.size-.3,0,0],[.6,K.size,K.size]),L)),G(U(new _e(.03,.03,1,5)),R("#ffffff"),q,(K,It,Ut)=>(X(K,Ut,[.42*K.size+.5+It%3*.25,0,.2],[1+It%3*.5,1,1]),"#8a96ad")),G(new Ie(1,1,1),R("#ffffff"),q,(K,It,Ut)=>(X(K,Ut,[0,0,Math.sign(K.at[2])*(.55*K.size+.5)],[.7*K.size,1*K.size,.04]),Re(E(K),"#000000",.35))),G(new Ie(1,1,1),new xe,q,(K,It,Ut)=>(X(K,Ut,[.43*K.size,0,0],[.03,.85*K.size,.14*K.size]),K.state==="stale"?"#3a3f4c":"#c9a05a"));let z=new Map(c.docked.map(K=>[K.id,K.at])),gt=()=>new _e(1,1,1,6),pt=()=>new sn({color:g,transparent:!0,opacity:.35,depthWrite:!1});u.add(Rn(gt(),pt(),c.docked,(K,It,Ut)=>{us(Ut,[0,0,_n],K.at,.05)})),u.add(Rn(gt(),pt(),c.second.filter(K=>K.anchor),(K,It,Ut)=>{us(Ut,K.at,z.get(K.anchor),.05)}));let Mt=new yi(1,1),vt=Mt.getAttribute("position");for(let K=0;K<vt.count;K++){let It=vt.getX(K),Ut=vt.getY(K),Kt=vt.getZ(K),Zt=1+.28*Math.sin(It*4.1+Ut*2.3)*Math.cos(Kt*3.7+It*1.9)+.12*Math.sin(Ut*9+Kt*7);vt.setXYZ(K,It*Zt,Ut*Zt,Kt*Zt)}Mt.computeVertexNormals(),u.add(Rn(Mt,new sn({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,(K,It,Ut)=>(Ut.makeRotationZ(It).scale(J.set(.6*K.size,.45*K.size,.5*K.size)).setPosition(...K.at),K.state==="stale"?b:Re(w,b,.6))));let Tt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];u.add(Ee(Tt.length,K=>Tt[K],{size:5,color:"#ff8a7a"}).object);let Pt=[...c.docked.map(K=>[[0,0,_n],K.at]),...c.second.filter(K=>K.anchor).map(K=>[z.get(K.anchor),K.at])];p=Ee(Pt.length,(K,It)=>{let[Ut,Kt]=Pt[K],Zt=(It*.35+K*.618)%1;return[Ut[0]+(Kt[0]-Ut[0])*Zt,Ut[1]+(Kt[1]-Ut[1])*Zt,Ut[2]+(Kt[2]-Ut[2])*Zt]},{size:4,color:"#ffe9a8"}),u.add(p.object);let wt=150;m=Ee(wt,(K,It)=>{let Ut=K/wt*Math.PI*2,Kt=K%2?_n:-_n,Zt=fn+(K%3-1)*.35;return[Zt*Math.cos(Ut),Zt*Math.sin(Ut),Kt+.45*(K%5===0?1:-1)*(.6+.4*Math.sin(It*2.5+K*7)*(K%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),u.add(m.object),i.scene.add(u);let Nt=K=>({run:()=>s(K.id),title:`Open ${d(K.id)}`}),Ht=[{text:Qt(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let K of c.docked.slice(0,5))Ht.push({text:Qt(d(K.id),22),at:K.at,dy:-14,...Nt(K)});c.docked.length&&Ht.push({text:`docked (${M(c.docked,c.counts.docked)})`,at:[0,-fn,_n],color:o.muted,dy:16}),c.second.length&&Ht.push({text:`second ring (${M(c.second,c.counts.second)})`,at:[fn,0,-_n],color:o.muted,dy:16}),c.adrift.length&&Ht.push({text:`adrift (${M(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(Ht),t.stat(x());let zt=[],Bt=c.counts.docked+c.counts.second+c.counts.adrift;Bt&&zt.push({text:`${c.counts.docked} of ${Et(Bt,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${Qt(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&zt.push({text:`${Et(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${d(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&zt.push({text:`${Et(c.counts.adrift,"note")} link with nothing in ${c.name}. ${d(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${Wh} modules and ${gp} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:pp,text:"edited lately"},{color:w,text:"a note of the topic"},{color:b,text:"stale"},{color:g,text:"spoke or strut = a link"}],insights:zt});let Wt=K=>()=>{y(c.topics[(c.index+K+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:Wt(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:Wt(1)}]})}function y(w){if(w===void 0||w===c.cluster)return;let b=mp(e,w);b.cluster===w&&(c=b,f())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),f();let S={active:"edited lately",steady:"",stale:"stale"},_=(w,b)=>[d(w.id),b,S[w.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(w=>({at:w.at,r:.9*w.size,key:{kind:"note",id:w.id,tip:_(w,"docked")}})),...c.second.map(w=>({at:w.at,r:.9*w.size,key:{kind:"note",id:w.id,tip:_(w,"second ring")}})),...c.adrift.map(w=>({at:w.at,r:.8*w.size,key:{kind:"note",id:w.id,tip:_(w,"adrift")}}))],click(w){w.kind==="note"&&s(w.id)},update(w){"selected"in w&&w.selected&&y(h(w.selected))},stat:x,today:()=>c.adrift.length?{text:`${d(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:w=>{y(w),a()}},tick(w){p&&p.tick(w),m&&m.tick(w)},dispose(){u&&Ei(i.scene,u)}}}};var cr=30,vp=37,Sp=12,bp=4,yp=1.5,_p="#ef4444",Zh="#3b82f6",Ao=.6,lr=2.1,ni=7.2,gs=5;function Mp(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=yp*(o+a/2),h=yp*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function DM(i){let t=i.nodes.filter(y=>!ke(y)),e=nr(i.nodes),n=Wi(i),s=i.quality&&i.quality.stale_days||180,r=(y,S)=>y.id<S.id?-1:1,o=t.filter(y=>(y.age||0)<=cr).sort((y,S)=>e(S)-e(y)||r(y,S)),a=t.filter(n),l=a.filter(y=>y.age<=s+cr),h=Mp(3),c=Mp(3,[1/3,2/3]),u=o.slice(0,vp).map((y,S)=>({id:y.id,cluster:y.cluster,heat:e(y),at:h[S],h:2.2+3.2*e(y)})),p=a.filter(y=>y.inlinks>0).sort((y,S)=>S.inlinks-y.inlinks||r(y,S)),m=p.length?p[0].inlinks:1,d=p.slice(0,Sp).map((y,S)=>({id:y.id,cluster:y.cluster,links:y.inlinks,depth:.25+.75*(y.inlinks/m),at:c[S]})),M=new Map;for(let y of o)M.set(y.cluster,(M.get(y.cluster)||0)+1);let x=new Map(i.clusters.map(y=>[y.id,y.label||y.name])),f=[...M].sort((y,S)=>S[1]-y[1]||y[0]-S[0]).slice(0,bp).map(([y,S])=>({cluster:y,name:x.get(y)||`Topic ${y}`,edited:S,share:S/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:p.length,fuel:u,control:d,loops:f}}var wp={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:Ao,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=DM(e),l=new Map(e.nodes.map(g=>[g.id,g])),h=g=>l.get(g).name;if(!a.fuel.length&&!a.control.length)return Hi(t,s,Et(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${cr} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,u=null,p=null,m=null,d=null,M=null,x=g=>r.palette[(g||0)%r.palette.length],f=()=>`${Et(a.edited,"note")} edited in ${cr} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:Et(a.leaned,"control rod")}`,y=g=>Ao+Math.PI+(g-(a.loops.length-1)/2)*1,S=(g,E,R)=>[E*Math.sin(g),R,E*Math.cos(g)];function _(){c&&Ei(i.scene,c),c=new He;let g=Re("#5b6b86",r.bg,.25),E=Re("#1b2742",r.bg,.2),R=Re(r.fg,r.bg,.25),A=U=>u==null||u===U?0:.82,L=(U,z)=>new sn({color:U,specular:"#666666",shininess:35,...z}),D=(U,z,gt)=>{let pt=new ne(U,z);return pt.position.y=gt,c.add(pt),pt},B=(U,z)=>new _e(U,U,z,64,1,!0,Ao+lr/2,Math.PI*2-lr),T=(U,z)=>new fe(U,64,20,Ao+lr/2+Math.PI/2,Math.PI*2-lr,z?0:Math.PI/2,Math.PI/2);D(new _e(19,19,1,64),L(E),-5.5);let O=(U,z,gt=Se)=>new xe({color:U,transparent:!0,opacity:z,blending:Gn,depthWrite:!1,side:gt});[8,12.5,16,18.4].forEach((U,z)=>{let gt=D(new is(U-.07,U+.07,96),O(z===3?"#38bdf8":"#1d4ed8",.55-z*.08),-4.98);gt.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(U=>{let z=D(new En(18,.045,6,128),O("#3b82f6",.5),U-1);z.rotation.x=Math.PI/2});for(let U=0;U<12;U++){let z=D(new En(18,.045,6,64,Math.PI/2),O("#3b82f6",.38),12);z.scale.y=.6,z.rotation.order="YXZ",z.rotation.y=U/12*Math.PI*2,z.rotation.z=0}let G=new Hr("#38bdf8",90,40,1.6);G.position.set(0,3.5,0),c.add(G),D(new _e(5.9,5.9,ni,48,1,!0),O("#22d3ee",.16,Fe),ni/2);let j={side:Se,transparent:!0,opacity:.3,depthWrite:!1};D(B(18,17),L(E,j),3.5),D(T(18,!0),L(E,j),12).scale.y=.6,D(B(6.2,12),L(g,{side:Se}),3),D(T(6.2,!1),L(g,{side:Se}),-3).scale.y=.5,D(T(6.2,!0),L(g,{side:Se}),9).scale.y=.5,D(new _e(5.9,5.9,.3,48),L(R),-.2),D(new _e(5.9,5.9,.3,48),L(R),ni),D(new _e(5.8,5.8,ni,48,1,!1,Ao+lr/2,Math.PI*2-lr),new sn({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:Se}),ni/2);let V=U=>new _e(1,1,1,U);c.add(Rn(V(12),new sn({color:"#ffffff",shininess:70}),a.fuel,(U,z,gt)=>(us(gt,[U.at[0],0,U.at[1]],[U.at[0],U.h,U.at[1]],.42),Re(Re(R,x(U.cluster),.5+.5*U.heat),r.bg,A(U.cluster))))),c.add(Rn(V(8),L("#ffffff"),a.control,(U,z,gt)=>{let pt=ni-gs*U.depth;return us(gt,[U.at[0],pt,U.at[1]],[U.at[0],pt+gs+1.4,U.at[1]],.2),Re(R,r.bg,A(U.cluster))})),c.add(Rn(new fe(1,12,8),L("#ffffff"),a.control,(U,z,gt)=>(gt.makeScale(.36,.36,.36).setPosition(U.at[0],ni-gs*U.depth+gs+1.4,U.at[1]),Re(R,r.bg,A(U.cluster)))));let Q=[];a.loops.forEach((U,z)=>{let gt=y(z),pt=.28+.5*U.share,Mt=A(U.cluster),vt=S(gt,13.5,0),Tt=S(gt+.2,10.5,0),Pt=new ne(new _e(1.9,1.4,12,24),L(Re(x(U.cluster),r.bg,Mt)));Pt.position.set(vt[0],1,vt[2]),c.add(Pt);let wt=new ne(new fe(1.9,24,12,0,Math.PI*2,0,Math.PI/2),L(Re(x(U.cluster),r.bg,Mt)));wt.position.set(vt[0],7,vt[2]),c.add(wt);let Nt=new ne(new _e(.9,.9,3.4,16),L(Re(g,r.bg,Mt)));Nt.position.set(Tt[0],1.2,Tt[2]),c.add(Nt),Q.push({from:S(gt-.07,6.1,5),to:S(gt-.05,12.4,5),w:pt,c:Re(_p,r.bg,Mt)},{from:S(gt+.05,12.6,1),to:[Tt[0],1,Tt[2]],w:pt,c:Re(Zh,r.bg,Mt)},{from:[Tt[0],2.4,Tt[2]],to:S(gt+.12,6.1,3.2),w:pt,c:Re(Zh,r.bg,Mt)})});let et=a.fuel.slice(0,48);p=Ee(et.length,(U,z)=>{let gt=et[U],pt=(z*(.18+.1*(U*7%5)/5)+U*.37)%1;return[gt.at[0]+.35*Math.sin(z*2+U),pt*ni,gt.at[1]+.35*Math.cos(z*2+U)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(p.object);let rt=a.fuel.map(U=>[U.at[0],U.h,U.at[1]]);m=Ee(rt.length,(U,z)=>[rt[U][0],rt[U][1]+.1+.05*Math.sin(z*3+U),rt[U][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(m.object);let q=a.loops.map((U,z)=>S(y(z),13.5,8));d=q.length?Ee(q.length*14,(U,z)=>{let gt=q[U%q.length],pt=(z*.12+U*.173)%1;return[gt[0]+.9*Math.sin(U*2.3+pt*4),gt[1]+pt*6,gt[2]+.9*Math.cos(U*1.7+pt*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,d&&c.add(d.object),M=Q.length?Ee(Q.length*4,(U,z)=>{let gt=Q[U%Q.length],pt=(z*.22+Math.floor(U/Q.length)/4)%1;return[0,1,2].map(Mt=>gt.from[Mt]+(gt.to[Mt]-gt.from[Mt])*pt)},{size:4,color:"#fff1c2",opacity:.95}):null,M&&c.add(M.object),c.add(Rn(V(12),L("#ffffff"),Q,(U,z,gt)=>(us(gt,U.from,U.to,U.w),U.c))),i.scene.add(c);let J=a.loops.map((U,z)=>({text:`${Qt(U.name,20)} (${U.edited})`,at:S(y(z),13.5,9),dy:-14,run:()=>w(U.cluster),title:`Only ${U.name}`}));for(let U of a.fuel.slice(0,3))J.push({text:Qt(h(U.id),22),at:[U.at[0],U.h,U.at[1]],dy:-14,run:()=>n(U.id),title:`Open ${h(U.id)}`});a.control[0]&&J.push({text:Qt(h(a.control[0].id),22),at:[a.control[0].at[0],ni+gs+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(J),t.stat(f());let X=u==null?null:a.loops.find(U=>U.cluster===u);t.chip(X?`Only ${X.name}`:null,()=>w(null))}function w(g){u=g===u?null:g,_(),o()}let b=[];return b.push({text:`${Et(a.edited,"note")} edited in the last ${cr} days, and ${a.wentStale?`${Et(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&b.push({text:`${Et(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${Et(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&b.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>w(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${cr} days, taller and brighter the livelier it is; the ${vp} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Sp} most linked are drawn. Each coolant loop is one of the ${bp} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:Re(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:_p,text:"hot leg"},{color:Zh,text:"cold leg, back to the vessel"}],insights:b}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),_(),{targets:()=>[...a.fuel.map(g=>({at:[g.at[0],g.h*.6,g.at[1]],r:.7,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 edited ${Et(l.get(g.id).age||0,"day")} ago`}})),...a.control.map(g=>({at:[g.at[0],ni-gs*g.depth+gs+1.4,g.at[1]],r:.6,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 stale \xB7 ${Et(g.links,"note")} link to it`}})),...a.loops.map((g,E)=>({at:S(y(E),13.5,4),r:2.4,key:{kind:"loop",id:g.cluster,tip:`${g.name} \xB7 ${Et(g.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(g){g.kind==="note"?n(g.id):g.kind==="loop"&&w(g.id)},update(){},stat:f,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${Et(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:w,only:()=>u},tick(g){for(let E of[p,m,d,M])E&&E.tick(g)},dispose(){c&&Ei(i.scene,c)}}}};var $l={low:0,medium:1,high:2},LM=i=>20*(i+1)**2;async function Ep({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in $l))throw new Error(`bench: detail is one of ${Object.keys($l).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=Mo(),o=kl(i,Co(),{fog:!1});try{o.scene.add(bh(r,new yi(1,$l[t]),e?new Ae({roughness:.6}):new ss).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(y=>requestAnimationFrame(y)),u=performance.now(),p=u,m=u,d=0,M=0,x=0;for(;p-u<n+s;)p=await c(),o.orbit(p/2e3,.3,42),o.render(),p-u>=n&&(x?(d++,M=Math.max(M,p-m)):x=p),m=p;let f=p-x;return{atoms:r.n,detail:t,triangles:r.n*LM($l[t]),light:e?"pbr":"basic",fps:f>0?Math.round(d*1e3/f*10)/10:0,worstMs:Math.round(M*10)/10,frames:d,gpu:h}}finally{o.dispose()}}var Yh={cas9:uf,genome:xf,cones:wf,loadpaths:Lf,modes:Bf,slime:Wf,clock:tp,foodweb:op,subway:cp,city:jf,atom:fp,station:xp,reactor:wp},kM=Object.values(Yh).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),Tp={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function BM(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=Tp[t];h&&(t=h.view,n={...h.inputs,...n});let c=Yh[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(Yh).join(", ")})`);let u=ec(e);if(u.length||u.push(...nc(t,e,n)),u.length)throw new Error("vault-graph-views: "+u.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return af(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:Co(a)})}return Lp(OM);})();
