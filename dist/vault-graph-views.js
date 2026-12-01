var VaultGraphViews=(()=>{var _h=Object.defineProperty;var Vg=Object.getOwnPropertyDescriptor;var zg=Object.getOwnPropertyNames;var Gg=Object.prototype.hasOwnProperty;var Hg=(i,t)=>{for(var e in t)_h(i,e,{get:t[e],enumerable:!0})},Wg=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of zg(t))!Gg.call(i,s)&&s!==e&&_h(i,s,{get:()=>t[s],enumerable:!(n=Vg(t,s))||n.enumerable});return i};var Zg=i=>Wg(_h({},"__esModule",{value:!0}),i);var Lv={};Hg(Lv,{RETIRED:()=>Og,VIEWS:()=>Dv,bench:()=>Bg,check:()=>Mh,checkInputs:()=>bh,hostTheme:()=>so,mountViews:()=>kv});var io={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},Yg={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Xg={guide:"string",where:"string",notes:"array"},Jg={ids:"array",level:"array",edges:"array",stats:"object"},jg={lines:"array",stations:"array"};var Xe=i=>Array.isArray(i)?"array":i===null?"null":typeof i,Ri=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))Xe(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${Xe(e[s])}`)};function Mh(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(Ri(t,"data",i,io.top),t.length)return t;i.nodes[0]&&Ri(t,"nodes[0]",i.nodes[0],io.node),i.links[0]&&Ri(t,"links[0]",i.links[0],io.link),i.clusters[0]&&Ri(t,"clusters[0]",i.clusters[0],io.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var Id=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))},Pd=["star","planet","binary","blackhole","repulsor"];function bh(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(Xe(r)!=="object")return[`data.strand should be object, is ${Xe(r)}`];if(Ri(n,"data.strand",r,io.strand),Xe(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${Xe(s.fold)}`);if(Ri(n,"inputs.fold",s.fold,Yg),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(Xe(s.web)!=="object")return n.concat(`inputs.web should be object, is ${Xe(s.web)}`);if(Ri(n,"inputs.web",s.web,Jg),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),Id(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${Xe(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(Xe(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${Xe(s.subway)}`);if(Ri(n,"inputs.subway",s.subway,jg),Xe(s.subway.lines)!=="array"||Xe(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),Id(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(Xe(s.scan)!=="object")return[`inputs.scan should be object, is ${Xe(s.scan)}`];Ri(n,"inputs.scan",s.scan,Xg),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${Xe(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}if(i==="cosmos"){if(s.bodies!=null&&!Array.isArray(s.bodies))n.push(`inputs.bodies should be array, is ${Xe(s.bodies)}`);else if(s.bodies){let r=s.bodies.filter(o=>!o||typeof o.id!="string"||!Pd.includes(o.type)).length;r&&n.push(`${r} of inputs.bodies should be { id: string, type: ${Pd.join(" | ")}, target }`)}s.kept!=null&&!Array.isArray(s.kept)&&n.push(`inputs.kept should be array, is ${Xe(s.kept)}`)}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${Xe(s.night)}`),s.plan!=null&&typeof s.plan!="string"&&n.push(`inputs.plan should be string, is ${Xe(s.plan)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${Xe(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${Xe(s.selected)}`),n}var qg=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"],Ms=null;function Nd(i){if(typeof i!="string"||!i.includes("(")||typeof document>"u")return i;if(!Ms){let t=document.createElement("canvas");t.width=t.height=1,Ms=t.getContext("2d",{willReadFrequently:!0})}return Ms.clearRect(0,0,1,1),Ms.fillStyle="#000",Ms.fillStyle=i,Ms.fillRect(0,0,1,1),"#"+[...Ms.getImageData(0,0,1,1).data.slice(0,3)].map(t=>t.toString(16).padStart(2,"0")).join("")}function so(i){let t=Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:qg},i||{});for(let[e,n]of Object.entries(t))t[e]=Array.isArray(n)?n.map(Nd):Nd(n);return t}var Mf=0,au=1,bf=2;var ea=1,$l=2,Ar=3,cs=0,Ze=1,Ce=2,zi=0,Rr=1,Cn=2,lu=3,cu=4,vf=5;var Us=100,Sf=101,wf=102,Ef=103,Tf=104,Af=200,Rf=201,Cf=202,If=203,hu=204,uu=205,Pf=206,Nf=207,Uf=208,Ff=209,Df=210,kf=211,Lf=212,Bf=213,Of=214,xl=0,yl=1,_l=2,fr=3,Ml=4,bl=5,vl=6,Sl=7,na=0,Vf=1,zf=2,xi=0,ia=1,sa=2,ra=3,oa=4,Fs=5,aa=6,la=7;var du=300,Ds=301,Cr=302,Kl=303,tc=304,ns=1e3,pi=1001,wl=1002,tn=1003,Gf=1004;var ca=1005;var An=1006,ec=1007;var Gi=1008;var Un=1009,fu=1010,pu=1011,Ir=1012,nc=1013,si=1014,Zn=1015,nn=1016,ic=1017,sc=1018,ks=1020,mu=35902,gu=35899,xu=1021,yu=1022,ri=1023,ki=1026,Hi=1027,rc=1028,oc=1029,hs=1030,ac=1031;var lc=1033,ha=33776,ua=33777,da=33778,fa=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37488,xc=37489,pa=37490,yc=37491,_c=37808,Mc=37809,bc=37810,vc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Nc=37821,Uc=36492,Fc=36494,Dc=36495,kc=36283,Lc=36284,ma=36285,Bc=36286;var Mo=2300,El=2301,ml=2302,jh=2303,qh=2400,Qh=2401,$h=2402;var Hf=3200;var Pr=0,Wf=1,Wi="",an="srgb",bo="srgb-linear",vo="linear",Ne="srgb";var gl=7680;var Zf=519,Yf=512,Xf=513,Jf=514,_u=515,jf=516,qf=517,Mu=518,bu=519,vu=35044;var Su="300 es",Hn=2e3,pr=2001;function Qg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qf(){let i=So("canvas");return i.style.display="block",i}var Ud={},mr=null;function wo(...i){let t="THREE."+i.shift();mr?mr("log",t,...i):console.log(t,...i)}function $f(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=$f(i);let t="THREE."+i.shift();if(mr)mr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function de(...i){i=$f(i);let t="THREE."+i.shift();if(mr)mr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xo(...i){let t=i.join(" ");t in Ud||(Ud[t]=!0,he(...i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tp={[xl]:xl,[_l]:vl,[Ml]:Ml,[fr]:bl,[yl]:yl,[vl]:_l,[Sl]:Sl,[bl]:fr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vh=Math.PI/180,Tl=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Kg(i,t){return(i%t+t)%t}function Sh(i,t,e){return(1-e)*i+e*t}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(i,t){if(t.constructor===Float32Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ip(i,t){if(t.constructor===Float32Array)return i;let e=Oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],y=r[o+3];if(u!==y||l!==d||h!==p||c!==f){let x=l*d+h*p+c*f+u*y;x<0&&(d=-d,p=-p,f=-f,y=-y,x=-x);let m=1-a;if(x<.9995){let M=Math.acos(x),v=Math.sin(M);m=Math.sin(m*M)/v,a=Math.sin(a*M)/v,l=l*m+d*a,h=h*m+p*a,c=c*m+f*a,u=u*m+y*a}else{l=l*m+d*a,h=h*m+p*a,c=c*m+f*a,u=u*m+y*a;let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+c*u+l*p-h*d,t[e+1]=l*f+c*d+h*u-a*p,t[e+2]=h*f+c*p+a*d-l*u,t[e+3]=c*f-a*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"YZX":this._x=d*c*u+h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u-d*p*f;break;case"XZY":this._x=d*c*u-h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u+d*p*f;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new W,Fd=new Je,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],p=n[5],f=n[8],y=s[0],x=s[3],m=s[6],M=s[1],v=s[4],_=s[7],b=s[2],E=s[5],g=s[8];return r[0]=o*y+a*M+l*b,r[3]=o*x+a*v+l*E,r[6]=o*m+a*_+l*g,r[1]=h*y+c*M+u*b,r[4]=h*x+c*v+u*E,r[7]=h*m+c*_+u*g,r[2]=d*y+p*M+f*b,r[5]=d*x+p*v+f*E,r[8]=d*m+p*_+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,p=h*r-o*l,f=e*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=u*y,t[1]=(s*h-c*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(c*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-h*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new ge,Dd=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){let i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bo]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:Dd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Dd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var Se=t0();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=So("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Th(s[o].image)):r.push(Th(s[o]))}else r=Th(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var n0=0,Ah=new W,Rn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=An,o=Gi,a=ri,l=Un,h=i.DEFAULT_ANISOTROPY,c=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=us(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=du;Rn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],f=l[9],y=l[2],x=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-x)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+x)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,_=(p+1)/2,b=(m+1)/2,E=(c+d)/4,g=(u+y)/4,w=(f+x)/4;return v>_&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=g/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-f)*(x-f)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(x-f)/M,this.y=(u-y)/M,this.z=(d-c)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,u,d,p,f,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,d,p,f,y,x)}set(t,e,n,s,r,o,a,l,h,c,u,d,p,f,y,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,p=o*u,f=a*c,y=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+f*h,e[5]=d-y*h,e[9]=-a*l,e[2]=y-d*h,e[6]=f+p*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,f=h*c,y=h*u;e[0]=d+y*a,e[4]=f*a-p,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=p*a-f,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,f=h*c,y=h*u;e[0]=d-y*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*c,e[9]=y-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,p=o*u,f=a*c,y=a*u;e[0]=l*c,e[4]=f*h-p,e[8]=d*h+y,e[1]=l*u,e[5]=y*h+d,e[9]=p*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*h,f=a*l,y=a*h;e[0]=l*c,e[4]=y-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=p*u+f,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,p=o*h,f=a*l,y=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+y,e[5]=o*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*c,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Qi.crossVectors(n,Fn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Qi.crossVectors(n,Fn)),Qi.normalize(),Oa.crossVectors(Fn,Qi),s[0]=Qi.x,s[4]=Oa.x,s[8]=Fn.x,s[1]=Qi.y,s[5]=Oa.y,s[9]=Fn.y,s[2]=Qi.z,s[6]=Oa.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],p=n[13],f=n[2],y=n[6],x=n[10],m=n[14],M=n[3],v=n[7],_=n[11],b=n[15],E=s[0],g=s[4],w=s[8],R=s[12],T=s[1],F=s[5],C=s[9],z=s[13],A=s[2],O=s[6],k=s[10],H=s[14],G=s[3],Y=s[7],et=s[11],q=s[15];return r[0]=o*E+a*T+l*A+h*G,r[4]=o*g+a*F+l*O+h*Y,r[8]=o*w+a*C+l*k+h*et,r[12]=o*R+a*z+l*H+h*q,r[1]=c*E+u*T+d*A+p*G,r[5]=c*g+u*F+d*O+p*Y,r[9]=c*w+u*C+d*k+p*et,r[13]=c*R+u*z+d*H+p*q,r[2]=f*E+y*T+x*A+m*G,r[6]=f*g+y*F+x*O+m*Y,r[10]=f*w+y*C+x*k+m*et,r[14]=f*R+y*z+x*H+m*q,r[3]=M*E+v*T+_*A+b*G,r[7]=M*g+v*F+_*O+b*Y,r[11]=M*w+v*C+_*k+b*et,r[15]=M*R+v*z+_*H+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],f=t[3],y=t[7],x=t[11],m=t[15],M=l*p-h*d,v=a*p-h*u,_=a*d-l*u,b=o*p-h*c,E=o*d-l*c,g=o*u-a*c;return e*(y*M-x*v+m*_)-n*(f*M-x*b+m*E)+s*(f*v-y*b+m*g)-r*(f*_-y*E+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],y=t[13],x=t[14],m=t[15],M=e*a-n*o,v=e*l-s*o,_=e*h-r*o,b=n*l-s*a,E=n*h-r*a,g=s*h-r*l,w=c*y-u*f,R=c*x-d*f,T=c*m-p*f,F=u*x-d*y,C=u*m-p*y,z=d*m-p*x,A=M*z-v*C+_*F+b*T-E*R+g*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return t[0]=(a*z-l*C+h*F)*O,t[1]=(s*C-n*z-r*F)*O,t[2]=(y*g-x*E+m*b)*O,t[3]=(d*E-u*g-p*b)*O,t[4]=(l*T-o*z-h*R)*O,t[5]=(e*z-s*T+r*R)*O,t[6]=(x*_-f*g-m*v)*O,t[7]=(c*g-d*_+p*v)*O,t[8]=(o*C-a*T+h*w)*O,t[9]=(n*T-e*C-r*w)*O,t[10]=(f*E-y*_+m*M)*O,t[11]=(u*_-c*E-p*M)*O,t[12]=(a*R-o*F-l*w)*O,t[13]=(e*F-n*R+s*w)*O,t[14]=(y*v-f*b-x*M)*O,t[15]=(c*b-u*v+d*M)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,p=r*c,f=r*u,y=o*c,x=o*u,m=a*u,M=l*h,v=l*c,_=l*u,b=n.x,E=n.y,g=n.z;return s[0]=(1-(y+m))*b,s[1]=(p+_)*b,s[2]=(f-v)*b,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(d+m))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(f+v)*g,s[9]=(x-M)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),l=js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Qn.copy(this);let h=1/o,c=1/a,u=1/l;return Qn.elements[0]*=h,Qn.elements[1]*=h,Qn.elements[2]*=h,Qn.elements[4]*=c,Qn.elements[5]*=c,Qn.elements[6]*=c,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===Hn)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===pr)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===Hn)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===pr)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new W,Qn=new re,i0=new W(0,0,0),s0=new W(1,1,1),Qi=new W,Oa=new W,Fn=new W,Ld=new re,Bd=new Je,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Od=new W,qs=new Je,Ci=new re,Va=new W,ro=new W,o0=new W,a0=new Je,Vd=new W(1,0,0),zd=new W(0,1,0),Gd=new W(0,0,1),Hd={type:"added"},l0={type:"removed"},Qs={type:"childadded",child:null},Rh={type:"childremoved",child:null},ln=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new fn,n=new Je,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ge}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(zd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return Od.copy(t).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(zd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Va.copy(t):Va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(ro,Va,this.up):Ci.lookAt(Va,ro,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ln.DEFAULT_UP=new W(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Le=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),m=this._getHandJoint(h,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Kg(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=sp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return Se.workingToColorSpace(xn.copy(this),t),Math.round(Ee(xn.r*255,0,255))*65536+Math.round(Ee(xn.g*255,0,255))*256+Math.round(Ee(xn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=an){Se.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(za);let n=Sh($i.h,za.h,e),s=Sh($i.s,za.s,e),r=Sh($i.l,za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Vt;Vt.NAMES=sp;var Ao=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new W,Ii=new W,Ih=new W,Pi=new W,$s=new W,Ks=new W,Wd=new W,Ph=new W,Nh=new W,Uh=new W,Fh=new Ge,Dh=new Ge,kh=new Ge,Fi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ii.subVectors(n,e),Ih.subVectors(t,e);let o=$n.dot($n),a=$n.dot(Ii),l=$n.dot(Ih),h=Ii.dot(Ii),c=Ii.dot(Ih),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-a*c)*d,f=(o*c-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fh.setScalar(0),Dh.setScalar(0),kh.setScalar(0),Fh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ii.subVectors(t,e),$n.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),$n.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),Ks.subVectors(r,n),Ph.subVectors(t,n);let l=$s.dot(Ph),h=Ks.dot(Ph);if(l<=0&&h<=0)return e.copy(n);Nh.subVectors(t,s);let c=$s.dot(Nh),u=Ks.dot(Nh);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector($s,o);Uh.subVectors(t,r);let p=$s.dot(Uh),f=Ks.dot(Uh);if(f>=0&&p<=f)return e.copy(r);let y=p*h-l*f;if(y<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(n).addScaledVector(Ks,a);let x=c*f-p*u;if(x<=0&&u-c>=0&&p-f>=0)return Wd.subVectors(r,s),a=(u-c)/(u-c+(p-f)),e.copy(s).addScaledVector(Wd,a);let m=1/(x+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector($s,o).addScaledVector(Ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),Ha.subVectors(this.max,oo),tr.subVectors(t.a,oo),er.subVectors(t.b,oo),nr.subVectors(t.c,oo),Ki.subVectors(er,tr),ts.subVectors(nr,er),bs.subVectors(tr,nr);let e=[0,-Ki.z,Ki.y,0,-ts.z,ts.y,0,-bs.z,bs.y,Ki.z,0,-Ki.x,ts.z,0,-ts.x,bs.z,0,-bs.x,-Ki.y,Ki.x,0,-ts.y,ts.x,0,-bs.y,bs.x,0];return!Lh(e,tr,er,nr,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,tr,er,nr,Ha))?!1:(Wa.crossVectors(Ki,ts),e=[Wa.x,Wa.y,Wa.z],Lh(e,tr,er,nr,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new W,new W,new W,new W,new W,new W,new W,new W],Kn=new W,Ga=new Wn,tr=new W,er=new W,nr=new W,Ki=new W,ts=new W,bs=new W,oo=new W,Ha=new W,Wa=new W,vs=new W;function Lh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),h=e.dot(vs),c=n.dot(vs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Ke=new W,Za=new Ht,h0=0,Pn=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=t!==void 0?Oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}};var Ro=class extends Pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends Pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=new Wn,ao=new W,Bh=new W,gi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(Bh)),this.expandByPoint(ao.copy(t.center).sub(Bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,Gn=new re,Oh=new ln,ir=new W,Dn=new Wn,lo=new Wn,on=new W,xe=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qg(t)?Co:Ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Dn.min,lo.min),Dn.expandByPoint(on),on.addVectors(Dn.max,lo.max),Dn.expandByPoint(on)):(Dn.expandByPoint(lo.min),Dn.expandByPoint(lo.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)on.fromBufferAttribute(a,h),l&&(ir.fromBufferAttribute(t,h),on.add(ir)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;let c=new W,u=new W,d=new W,p=new Ht,f=new Ht,y=new Ht,x=new W,m=new W;function M(R,T,F){h[R]=h[T]=h[F]=1,c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,F),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,T),y.fromBufferAttribute(r,F),u.sub(c),d.sub(c),f.sub(p),y.sub(p);let C=1/(f.x*y.y-y.x*f.y);isFinite(C)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-y.x).multiplyScalar(C),a[R].add(x),a[T].add(x),a[F].add(x),l[R].add(m),l[T].add(m),l[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){let F=v[R],C=F.start,z=F.count;for(let A=C,O=C+z;A<O;A+=3)M(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let _=new W,b=new W,E=new W,g=new W;function w(R){E.fromBufferAttribute(s,R),g.copy(E);let T=a[R];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(g,T);let C=b.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,T=n.count;R<T;++R)h[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,h=new W,c=new W,u=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),y=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),a.add(c),l.add(c),h.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),p=0,f=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let m=0;m<c;m++)d[f++]=h[p++]}return new Pn(d,c,u)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new W,Io=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Oc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):np(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.data.array)}},Vh=new W,f0=new W,p0=new ge,ti=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m0=0,kn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Rr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=uu,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yr=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,co=new W,rr=new W,or=new W,ar=new Ht,ho=new Ht,rp=new re,Ya=new W,uo=new W,Xa=new W,Yd=new Ht,zh=new Ht,Xd=new Ht,Po=class extends ln{constructor(t=new yr){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Il(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Io(n,3,0,!1)),sr.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),rp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ja(Ya.set(-.5,-.5,0),or,o,rr,s,r),Ja(uo.set(.5,-.5,0),or,o,rr,s,r),Ja(Xa.set(.5,.5,0),or,o,rr,s,r),Yd.set(0,0),zh.set(1,0),Xd.set(1,1);let a=t.ray.intersectTriangle(Ya,uo,Xa,!1,co);if(a===null&&(Ja(uo.set(-.5,.5,0),or,o,rr,s,r),zh.set(0,1),a=t.ray.intersectTriangle(Ya,Xa,uo,!1,co),a===null))return;let l=t.ray.origin.distanceTo(co);l<t.near||l>t.far||e.push({distance:l,point:co.clone(),uv:Fi.getInterpolation(co,Ya,uo,Xa,Yd,zh,Xd,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ja(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*ar.x-s*ar.y,ho.y=s*ar.x+r*ar.y):ho.copy(ar),i.copy(t),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(rp)}var Ui=new W,Gh=new W,ja=new W,qa=new W,_r=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(Gh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=qa.dot(this.direction),l=-qa.dot(ja),h=qa.lengthSq(),c=Math.abs(1-o*o),u,d,p,f;if(c>0)if(u=o*l-a,d=o*a-l,f=r*c,u>=0)if(d>=-f)if(d<=f){let y=1/c;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gh).addScaledVector(ja,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,y=e.y-o.y,x=e.z-o.z,m=n.x-o.x,M=n.y-o.y,v=n.z-o.z,_=Math.abs(l),b=Math.abs(h),E=Math.abs(c),g,w,R,T,F,C,z,A,O,k,H,G;if(_>=b&&_>=E?(R=l,C=u,O=f,G=m,l>=0?(g=h,w=c,T=d,F=p,z=y,A=x,k=M,H=v):(g=c,w=h,T=p,F=d,z=x,A=y,k=v,H=M)):b>=E?(R=h,C=d,O=y,G=M,h>=0?(g=c,w=l,T=p,F=u,z=x,A=f,k=v,H=m):(g=l,w=c,T=u,F=p,z=f,A=x,k=m,H=v)):(R=c,C=p,O=x,G=v,c>=0?(g=l,w=h,T=u,F=d,z=f,A=y,k=m,H=M):(g=h,w=l,T=d,F=u,z=y,A=f,k=M,H=m)),R===0)return null;let Y=g/R,et=w/R,q=1/R,X=T-Y*C,Z=F-et*C,Q=z-Y*O,N=A-et*O,U=k-Y*G,nt=H-et*G,K=U*N-nt*Q,tt=X*nt-Z*U,pt=Q*Z-N*X;if(s){if(K<0||tt<0||pt<0)return null}else if((K<0||tt<0||pt<0)&&(K>0||tt>0||pt>0))return null;let gt=K+tt+pt;if(gt===0)return null;let _t=q*(K*C+tt*O+pt*G);return(gt>0?_t<0:_t>0)?null:this.at(_t/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jd=new re,Ss=new _r,Qa=new gi,jd=new W,$a=new W,Ka=new W,tl=new W,Hh=new W,el=new W,qd=new W,nl=new W,ae=class extends ln{constructor(t=new xe,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Hh.fromBufferAttribute(u,t),o?el.addScaledVector(Hh,c):el.addScaledVector(Hh.sub(e),c))}e.add(el)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Qa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Qa,jd)===null||Ss.origin.distanceToSquared(jd)>(t.far-t.near)**2))&&(Jd.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let x=d[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let _=M,b=v;_<b;_+=3){let E=a.getX(_),g=a.getX(_+1),w=a.getX(_+2);s=il(this,m,t,n,h,c,u,E,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let x=f,m=y;x<m;x+=3){let M=a.getX(x),v=a.getX(x+1),_=a.getX(x+2);s=il(this,o,t,n,h,c,u,M,v,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=d.length;f<y;f++){let x=d[f],m=o[x.materialIndex],M=Math.max(x.start,p.start),v=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=M,b=v;_<b;_+=3){let E=_,g=_+1,w=_+2;s=il(this,m,t,n,h,c,u,E,g,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=f,m=y;x<m;x+=3){let M=x,v=x+1,_=x+2;s=il(this,o,t,n,h,c,u,M,v,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function g0(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===cs,a),l===null)return null;nl.copy(a),nl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(nl);return h<e.near||h>e.far?null:{distance:h,point:nl.clone(),object:i}}function il(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,$a),i.getVertexPosition(l,Ka),i.getVertexPosition(h,tl);let c=g0(i,t,e,n,$a,Ka,tl,qd);if(c){let u=new W;Fi.getBarycoord(qd,$a,Ka,tl,u),s&&(c.uv=Fi.getInterpolatedAttribute(s,a,l,h,u,new Ht)),r&&(c.uv1=Fi.getInterpolatedAttribute(r,a,l,h,u,new Ht)),o&&(c.normal=Fi.getInterpolatedAttribute(o,a,l,h,u,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new W,materialIndex:0};Fi.getNormal($a,Ka,tl,d.normal),c.face=d,c.barycoord=u}return c}var No=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=tn,c=tn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class extends Pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new re,Qd=new re,sl=[],$d=new Wn,x0=new re,fo=new ae,po=new gi,fe=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),$d.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union($d)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),po.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Qd.multiplyMatrices(n,lr),fo.matrixWorld=Qd,fo.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){let l=sl[o];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(s*this.count),s,this.count,rc,Zn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new gi,y0=new Ht(.5,.5),rl=new W,is=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],p=r[7],f=r[8],y=r[9],x=r[10],m=r[11],M=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(h-o,p-c,m-f,b-M).normalize(),s[1].setComponents(h+o,p+c,m+f,b+M).normalize(),s[2].setComponents(h+a,p+u,m+y,b+v).normalize(),s[3].setComponents(h-a,p-u,m-y,b-v).normalize(),n)s[4].setComponents(l,d,x,_).normalize(),s[5].setComponents(h-l,p-d,m-x,b-_).normalize();else if(s[4].setComponents(h-l,p-d,m-x,b-_).normalize(),e===Hn)s[5].setComponents(h+l,p+d,m+x,b+_).normalize();else if(e===pr)s[5].setComponents(l,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=y0.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new re,Pl=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $e=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nl=new W,Ul=new W,tf=new re,mo=new _r,ol=new gi,Wh=new W,ef=new W,As=class extends ln{constructor(t=new xe,e=new $e){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Nl.fromBufferAttribute(e,s-1),Ul.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Nl.distanceTo(Ul);t.setAttribute("lineDistance",new $t(n,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;tf.copy(s).invert(),mo.copy(t.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let y=p,x=f-1;y<x;y+=h){let m=c.getX(y),M=c.getX(y+1),v=al(this,t,mo,l,m,M,y);v&&e.push(v)}if(this.isLineLoop){let y=c.getX(f-1),x=c.getX(p),m=al(this,t,mo,l,y,x,f-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let y=p,x=f-1;y<x;y+=h){let m=al(this,t,mo,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=al(this,t,mo,l,f-1,p,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function al(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Nl.fromBufferAttribute(a,s),Ul.fromBufferAttribute(a,r),e.distanceSqToSegment(Nl,Ul,Wh,ef)>n)return;Wh.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Wh);if(!(h<t.near||h>t.far))return{distance:h,point:ef.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nf=new W,sf=new W,pn=class extends As{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nf.fromBufferAttribute(e,s),sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nf.distanceTo(sf);t.setAttribute("lineDistance",new $t(n,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends As{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ss=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rf=new re,Kh=new _r,ll=new gi,cl=new W,Rs=class extends ln{constructor(t=new xe,e=new ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;rf.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=d,y=p;f<y;f++){let x=h.getX(f);cl.fromBufferAttribute(u,x),of(cl,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,y=p;f<y;f++)cl.fromBufferAttribute(u,f),of(cl,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function of(i,t,e,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<e){let l=new W;Kh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends Rn{constructor(t=[],e=Ds,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ei=class extends Rn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Rn{constructor(t,e,n=si,s,r,o,a=tn,l=tn,h,c=ki,u=1){if(c!==ki&&c!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ko=class extends Li{constructor(t,e=si,n=Ds,s,r,o=tn,a=tn,l,h=ki){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ue=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2));function f(y,x,m,M,v,_,b,E,g,w,R){let T=_/g,F=b/w,C=_/2,z=b/2,A=E/2,O=g+1,k=w+1,H=0,G=0,Y=new W;for(let et=0;et<k;et++){let q=et*F-z;for(let X=0;X<O;X++){let Z=X*T-C;Y[y]=Z*M,Y[x]=q*v,Y[m]=A,h.push(Y.x,Y.y,Y.z),Y[y]=0,Y[x]=0,Y[m]=E>0?1:-1,c.push(Y.x,Y.y,Y.z),u.push(X/g),u.push(1-et/w),H+=1}}for(let et=0;et<w;et++)for(let q=0;q<g;q++){let X=d+q+O*et,Z=d+q+O*(et+1),Q=d+(q+1)+O*(et+1),N=d+(q+1)+O*et;l.push(X,Z,N),l.push(Z,Q,N),G+=6}a.addGroup(p,G,R),p+=G,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new W,c=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},we=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],p=[],f=0,y=[],x=n/2,m=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function M(){let _=new W,b=new W,E=0,g=(e-t)/n;for(let w=0;w<=r;w++){let R=[],T=w/r,F=T*(e-t)+t;for(let C=0;C<=s;C++){let z=C/s,A=z*l+a,O=Math.sin(A),k=Math.cos(A);b.x=F*O,b.y=-T*n+x,b.z=F*k,u.push(b.x,b.y,b.z),_.set(O,g,k).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-T),R.push(f++)}y.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let T=y[R][w],F=y[R+1][w],C=y[R+1][w+1],z=y[R][w+1];(t>0||R!==0)&&(c.push(T,F,z),E+=3),(e>0||R!==r-1)&&(c.push(F,C,z),E+=3)}h.addGroup(m,E,0),m+=E}function v(_){let b=f,E=new Ht,g=new W,w=0,R=_===!0?t:e,T=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,x*T,0),d.push(0,T,0),p.push(.5,.5),f++;let F=f;for(let C=0;C<=s;C++){let A=C/s*l+a,O=Math.cos(A),k=Math.sin(A);g.x=R*k,g.y=x*T,g.z=R*O,u.push(g.x,g.y,g.z),d.push(0,T,0),E.x=O*.5+.5,E.y=k*.5*T+.5,p.push(E.x,E.y),f++}for(let C=0;C<s;C++){let z=b+C,A=F+C;_===!0?c.push(A,A+1,z):c.push(A+1,A,z),w+=3}h.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ni=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bo=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new W,_=new W,b=new W;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],_),p(e[E+2],b),l(v,_,b,M)}function l(M,v,_,b){let E=b+1,g=[];for(let w=0;w<=E;w++){g[w]=[];let R=M.clone().lerp(_,w/E),T=v.clone().lerp(_,w/E),F=E-w;for(let C=0;C<=F;C++)C===0&&w===E?g[w][C]=R:g[w][C]=R.clone().lerp(T,C/F)}for(let w=0;w<E;w++)for(let R=0;R<2*(E-w)-1;R++){let T=Math.floor(R/2);R%2===0?(d(g[w][T+1]),d(g[w+1][T]),d(g[w][T])):(d(g[w][T+1]),d(g[w+1][T+1]),d(g[w+1][T]))}}function h(M){let v=new W;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){let M=new W;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=x(M)/2/Math.PI+.5,b=m(M)/Math.PI+.5;o.push(_,1-b)}f(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],_=o[M+2],b=o[M+4],E=Math.max(v,_,b),g=Math.min(v,_,b);E>.9&&g<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),b<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,v){let _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function f(){let M=new W,v=new W,_=new W,b=new W,E=new Ht,g=new Ht,w=new Ht;for(let R=0,T=0;R<r.length;R+=9,T+=6){M.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),E.set(o[T+0],o[T+1]),g.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),b.copy(M).add(v).add(_).divideScalar(3);let F=x(b);y(E,T+0,M,F),y(g,T+2,v,F),y(w,T+4,_,F)}}function y(M,v,_,b){b<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Oo=class i extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,p=(o-c)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new re;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,p*=c,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var af=new W,lf=new W,Zh=new wu,Yh=new wu,Xh=new wu,br=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(lf.subVectors(s[0],s[1]).add(s[0]),h=lf);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=af),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),f<1e-4&&(f=y),x<1e-4&&(x=y),Zh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,f,y,x),Yh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,f,y,x),Xh.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,f,y,x)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Yh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Xh.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Zh.calc(l),Yh.calc(l),Xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _0(i,t){let e=1-i;return e*e*t}function M0(i,t){return 2*(1-i)*i*t}function b0(i,t){return i*i*t}function yo(i,t,e,n){return _0(i,t)+M0(i,e)+b0(i,n)}function v0(i,t){let e=1-i;return e*e*e*t}function S0(i,t){let e=1-i;return 3*e*e*i*t}function w0(i,t){return 3*(1-i)*i*i*t}function E0(i,t){return i*i*i*t}function _o(i,t,e,n,s){return v0(i,t)+S0(i,e)+w0(i,n)+E0(i,s)}var Vo=class extends Ln{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(t,s.x,r.x,o.x,a.x),_o(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Ln{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(t,s.x,r.x,o.x,a.x),_o(t,s.y,r.y,o.y,a.y),_o(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Ln{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Ln{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends Ln{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oi=class extends Ln{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y),yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,l.x,h.x,c.x,u.x),cf(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:br,CubicBezierCurve:Vo,CubicBezierCurve3:Dl,EllipseCurve:Mr,LineCurve:zo,LineCurve3:kl,QuadraticBezierCurve:Go,QuadraticBezierCurve3:Oi,SplineCurve:Ho}),Bl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wo=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zo(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Go(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vo(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new Mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class extends Wo{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wo().fromJSON(s))}return this}};function T0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=op(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=P0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let c=a,u=l;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<l&&(l=f),p>c&&(c=p),f>u&&(u=f)}h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Zo(r,o,e,a,l,h,0),o}function op(i,t,e,n,s){let r;if(s===G0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=hf(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(Xo(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||We(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&k0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?R0(i,n,s,r):A0(i)){t.push(l.i,i.i,h.i),Xo(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=C0(Cs(i),t),Zo(i,t,e,n,s,r,2)):o===2&&I0(i,t,e,n,s,r):Zo(Cs(i),t,e,n,s,r,1);break}}}function A0(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,r,o),u=Math.min(a,l,h),d=Math.max(s,r,o),p=Math.max(a,l,h),f=n.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&go(s,a,r,l,o,h,f.x,f.y)&&We(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function R0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,d=o.y,p=Math.min(a,l,h),f=Math.min(c,u,d),y=Math.max(a,l,h),x=Math.max(c,u,d),m=tu(p,f,t,e,n),M=tu(y,x,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=p&&v.x<=y&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&go(a,c,l,u,h,d,v.x,v.y)&&We(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=y&&_.y>=f&&_.y<=x&&_!==s&&_!==o&&go(a,c,l,u,h,d,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=y&&v.y>=f&&v.y<=x&&v!==s&&v!==o&&go(a,c,l,u,h,d,v.x,v.y)&&We(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=x&&_!==s&&_!==o&&go(a,c,l,u,h,d,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function C0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Sr(n,s)&&lp(n,e,e.next,s)&&Yo(n,s)&&Yo(s,n)&&(t.push(n.i,e.i,s.i),Xo(e),Xo(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function I0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O0(o,a)){let l=cp(o,a);o=Cs(o,o.next),l=Cs(l,l.next),Zo(o,t,e,n,s,r,0),Zo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function P0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=op(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(B0(h))}s.sort(N0);for(let r=0;r<s.length;r++)e=U0(s[r],e);return e}function N0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function U0(i,t){let e=F0(i,t);if(!e)return t;let n=cp(e,i);return Cs(n,n.next),Cs(e,e.next)}function F0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Sr(i,e))return e;do{if(Sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ap(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Yo(e,i)&&(u<c||u===c&&(e.x>o.x||e.x===o.x&&D0(o,e)))&&(o=e,c=u)}e=e.next}while(e!==a);return o}function D0(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function k0(i,t,e,n){let s=i;do s.z===0&&(s.z=tu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function tu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ap(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function go(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ap(i,t,e,n,s,r,o,a)}function O0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!V0(i,t)&&(Yo(i,t)&&Yo(t,i)&&z0(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Sr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function lp(i,t,e,n){let s=ul(We(i,t,e)),r=ul(We(i,t,n)),o=ul(We(e,n,i)),a=ul(We(e,n,t));return!!(s!==r&&o!==a||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||o===0&&hl(e,i,n)||a===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function V0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&lp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yo(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function z0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cp(i,t){let e=eu(i.i,i.x,i.y),n=eu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hf(i,t,e,n){let s=eu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var nu=class{static triangulate(t,e,n=2){return T0(t,e,n)}},Es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uf(t),df(n,t);let o=t.length;e.forEach(uf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,df(n,e[l]);let a=nu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jo=class i extends xe{constructor(t=new vr([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:H0,v,_=!1,b,E,g,w;if(m){v=m.getSpacedPoints(c),_=!0,d=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(c,lt),E=new W,g=new W,w=new W}d||(x=0,p=0,f=0,y=0);let R=a.extractPoints(h),T=R.shape,F=R.holes;if(!Es.isClockWise(T)){T=T.reverse();for(let lt=0,At=F.length;lt<At;lt++){let Pt=F[lt];Es.isClockWise(Pt)&&(F[lt]=Pt.reverse())}}function z(lt){let Pt=10000000000000001e-36,Tt=lt[0];for(let Ct=1;Ct<=lt.length;Ct++){let j=Ct%lt.length,Rt=lt[j],kt=Rt.x-Tt.x,Yt=Rt.y-Tt.y,jt=kt*kt+Yt*Yt,it=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Tt.x),Math.abs(Tt.y)),ue=Pt*it*it;if(jt<=ue){lt.splice(j,1),Ct--;continue}Tt=Rt}}z(T),F.forEach(z);let A=F.length,O=T;for(let lt=0;lt<A;lt++){let At=F[lt];T=T.concat(At)}function k(lt,At,Pt){return At||de("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(At,Pt)}let H=T.length;function G(lt,At,Pt){let Tt,Ct,j,Rt=lt.x-At.x,kt=lt.y-At.y,Yt=Pt.x-lt.x,jt=Pt.y-lt.y,it=Rt*Rt+kt*kt,ue=Rt*jt-kt*Yt;if(Math.abs(ue)>Number.EPSILON){let te=Math.sqrt(it),ce=Math.sqrt(Yt*Yt+jt*jt),B=At.x-kt/te,It=At.y+Rt/te,Mt=Pt.x-jt/ce,ot=Pt.y+Yt/ce,D=((Mt-B)*jt-(ot-It)*Yt)/(Rt*jt-kt*Yt);Tt=B+Rt*D-lt.x,Ct=It+kt*D-lt.y;let S=Tt*Tt+Ct*Ct;if(S<=2)return new Ht(Tt,Ct);j=Math.sqrt(S/2)}else{let te=!1;Rt>Number.EPSILON?Yt>Number.EPSILON&&(te=!0):Rt<-Number.EPSILON?Yt<-Number.EPSILON&&(te=!0):Math.sign(kt)===Math.sign(jt)&&(te=!0),te?(Tt=-kt,Ct=Rt,j=Math.sqrt(it)):(Tt=Rt,Ct=kt,j=Math.sqrt(it/2))}return new Ht(Tt/j,Ct/j)}let Y=[];for(let lt=0,At=O.length,Pt=At-1,Tt=lt+1;lt<At;lt++,Pt++,Tt++)Pt===At&&(Pt=0),Tt===At&&(Tt=0),Y[lt]=G(O[lt],O[Pt],O[Tt]);let et=[],q,X=Y.concat();for(let lt=0,At=A;lt<At;lt++){let Pt=F[lt];q=[];for(let Tt=0,Ct=Pt.length,j=Ct-1,Rt=Tt+1;Tt<Ct;Tt++,j++,Rt++)j===Ct&&(j=0),Rt===Ct&&(Rt=0),q[Tt]=G(Pt[Tt],Pt[j],Pt[Rt]);et.push(q),X=X.concat(q)}let Z;if(x===0)Z=Es.triangulateShape(O,F);else{let lt=[],At=[];for(let Pt=0;Pt<x;Pt++){let Tt=Pt/x,Ct=p*Math.cos(Tt*Math.PI/2),j=f*Math.sin(Tt*Math.PI/2)+y;for(let Rt=0,kt=O.length;Rt<kt;Rt++){let Yt=k(O[Rt],Y[Rt],j);tt(Yt.x,Yt.y,-Ct),Tt===0&&lt.push(Yt)}for(let Rt=0,kt=A;Rt<kt;Rt++){let Yt=F[Rt];q=et[Rt];let jt=[];for(let it=0,ue=Yt.length;it<ue;it++){let te=k(Yt[it],q[it],j);tt(te.x,te.y,-Ct),Tt===0&&jt.push(te)}Tt===0&&At.push(jt)}}Z=Es.triangulateShape(lt,At)}let Q=Z.length,N=f+y;for(let lt=0;lt<H;lt++){let At=d?k(T[lt],X[lt],N):T[lt];_?(g.copy(b.normals[0]).multiplyScalar(At.x),E.copy(b.binormals[0]).multiplyScalar(At.y),w.copy(v[0]).add(g).add(E),tt(w.x,w.y,w.z)):tt(At.x,At.y,0)}for(let lt=1;lt<=c;lt++)for(let At=0;At<H;At++){let Pt=d?k(T[At],X[At],N):T[At];_?(g.copy(b.normals[lt]).multiplyScalar(Pt.x),E.copy(b.binormals[lt]).multiplyScalar(Pt.y),w.copy(v[lt]).add(g).add(E),tt(w.x,w.y,w.z)):tt(Pt.x,Pt.y,u/c*lt)}for(let lt=x-1;lt>=0;lt--){let At=lt/x,Pt=p*Math.cos(At*Math.PI/2),Tt=f*Math.sin(At*Math.PI/2)+y;for(let Ct=0,j=O.length;Ct<j;Ct++){let Rt=k(O[Ct],Y[Ct],Tt);tt(Rt.x,Rt.y,u+Pt)}for(let Ct=0,j=F.length;Ct<j;Ct++){let Rt=F[Ct];q=et[Ct];for(let kt=0,Yt=Rt.length;kt<Yt;kt++){let jt=k(Rt[kt],q[kt],Tt);_?tt(jt.x,jt.y+v[c-1].y,v[c-1].x+Pt):tt(jt.x,jt.y,u+Pt)}}}U(),nt();function U(){let lt=s.length/3;if(d){let At=0,Pt=H*At;for(let Tt=0;Tt<Q;Tt++){let Ct=Z[Tt];pt(Ct[2]+Pt,Ct[1]+Pt,Ct[0]+Pt)}At=c+x*2,Pt=H*At;for(let Tt=0;Tt<Q;Tt++){let Ct=Z[Tt];pt(Ct[0]+Pt,Ct[1]+Pt,Ct[2]+Pt)}}else{for(let At=0;At<Q;At++){let Pt=Z[At];pt(Pt[2],Pt[1],Pt[0])}for(let At=0;At<Q;At++){let Pt=Z[At];pt(Pt[0]+H*c,Pt[1]+H*c,Pt[2]+H*c)}}n.addGroup(lt,s.length/3-lt,0)}function nt(){let lt=s.length/3,At=0;K(O,At),At+=O.length;for(let Pt=0,Tt=F.length;Pt<Tt;Pt++){let Ct=F[Pt];K(Ct,At),At+=Ct.length}n.addGroup(lt,s.length/3-lt,1)}function K(lt,At){let Pt=lt.length;for(;--Pt>=0;){let Tt=Pt,Ct=Pt-1;Ct<0&&(Ct=lt.length-1);for(let j=0,Rt=c+x*2;j<Rt;j++){let kt=H*j,Yt=H*(j+1),jt=At+Tt+kt,it=At+Ct+kt,ue=At+Ct+Yt,te=At+Tt+Yt;gt(jt,it,ue,te)}}}function tt(lt,At,Pt){l.push(lt),l.push(At),l.push(Pt)}function pt(lt,At,Pt){_t(lt),_t(At),_t(Pt);let Tt=s.length/3,Ct=M.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);ft(Ct[0]),ft(Ct[1]),ft(Ct[2])}function gt(lt,At,Pt,Tt){_t(lt),_t(At),_t(Tt),_t(At),_t(Pt),_t(Tt);let Ct=s.length/3,j=M.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);ft(j[0]),ft(j[1]),ft(j[3]),ft(j[1]),ft(j[2]),ft(j[3])}function _t(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function ft(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return W0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ll[s.type]().fromJSON(s)),new i(n,t.options)}},H0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],c=t[s*3+1];return[new Ht(r,o),new Ht(a,l),new Ht(h,c)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],y=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new Ht(o,1-l),new Ht(h,1-u),new Ht(d,1-f),new Ht(y,1-m)]:[new Ht(a,1-l),new Ht(c,1-u),new Ht(p,1-f),new Ht(x,1-m)]}};function W0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nn=class i extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ii=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,p=[],f=[],y=[],x=[];for(let m=0;m<c;m++){let M=m*d-o;for(let v=0;v<h;v++){let _=v*u-r;f.push(_,-M,0),y.push(0,0,1),x.push(v/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let v=M+h*m,_=M+h*(m+1),b=M+1+h*(m+1),E=M+1+h*m;p.push(v,_,E),p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vi=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/s,p=new W,f=new Ht;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}u+=d}for(let y=0;y<s;y++){let x=y*(n+1);for(let m=0;m<n;m++){let M=m+x,v=M,_=M+n+1,b=M+n+2,E=M+1;a.push(v,_,E),a.push(_,b,E)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _e=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new W,d=new W,p=[],f=[],y=[],x=[];for(let m=0;m<=n;m++){let M=[],v=m/n,_=o+v*a,b=t*Math.cos(_),E=Math.sqrt(t*t-b*b),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let R=w/e,T=s+R*r;u.x=-E*Math.cos(T),u.y=b,u.z=E*Math.sin(T),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),x.push(R+g,1-v),M.push(h++)}c.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let v=c[m][M+1],_=c[m][M],b=c[m+1][M],E=c[m+1][M+1];(m!==0||o>0)&&p.push(v,_,E),(m!==n-1||l<Math.PI)&&p.push(_,b,E)}this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _n=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=new W,p=new W,f=new W;for(let y=0;y<=n;y++){let x=o+y/n*a;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(x))*Math.cos(M),p.y=(t+e*Math.cos(x))*Math.sin(M),p.z=e*Math.sin(x),h.push(p.x,p.y,p.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),f.subVectors(p,d).normalize(),c.push(f.x,f.y,f.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let m=(s+1)*y+x-1,M=(s+1)*(y-1)+x-1,v=(s+1)*(y-1)+x,_=(s+1)*y+x;l.push(m,M,_),l.push(M,v,_)}this.setIndex(l),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var rs=class i extends xe{constructor(t=new Oi(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,h=new Ht,c=new W,u=[],d=[],p=[],f=[];y(),this.setIndex(f),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function y(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),M(),m()}function x(v){c=t.getPointAt(v/e,c);let _=o.normals[v],b=o.binormals[v];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,w=Math.sin(g),R=-Math.cos(g);l.x=R*_.x+w*b.x,l.y=R*_.y+w*b.y,l.z=R*_.z+w*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){let b=(s+1)*(v-1)+(_-1),E=(s+1)*v+(_-1),g=(s+1)*v+_,w=(s+1)*(v-1)+_;f.push(b,E,w),f.push(E,g,w)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)h.x=v/e,h.y=_/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ff(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Zi={clone:Ls,merge:Mn},Y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Y0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wr=class extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var en=class extends kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Is=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pr,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=na,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case $h:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,l=2*n-e;break;case $h:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),y=f*f,x=y*f,m=-d*x+2*d*y-d*f,M=(1+d)*x+(-1.5-2*d)*y+(-.5+d)*f+1,v=(-1-p)*x+(1.5+p)*y+.5*f,_=p*x-p*y;for(let b=0;b!==a;++b)r[b]=m*o[c+b]+M*o[h+b]+v*o[l+b]+_*o[u+b];return r}},Gl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Hl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(n-e)/(s-e),y=1-f;for(let x=0;x!==a;++x)r[x]=o[h+x]*y+o[l+x]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let y=o[h+f],x=o[l+f],m=p*d+f*2,M=u[m],v=u[m+1],_=t*d+f*2,b=c[_],E=c[_+1],g=j0(n,e,M,b,s);r[f]=hp(g,y,v,E,x)}return r}};function hp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function J0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function j0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=hp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=J0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),dl(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;dl(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;dl(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$g(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){de("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let y=e[u+f];if(y!==e[d+f]||y!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=El;var as=class extends Bn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Mo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="color";var Yl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var Xl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Je.slerpFlat(r,0,o,h-a,o,h,l);return r}},jo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Bn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Mo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new jl,ql=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Jh=new re,gf=new W,xf=new W,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new W,pl=new Je,fi=new W,Qo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fl,pl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new W,yf=new Ht,_f=new Ht,yn=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,yf,_f),e.subVectors(_f,yf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var iu=class extends qo{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends Er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ns=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends qo{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ko=class extends Er{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var hr=-90,ur=1,Tr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(hr,ur,t,e);s.layers=this.layers,this.add(s);let r=new yn(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new yn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new yn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new yn(hr,ur,t,e);l.layers=this.layers,this.add(l);let h=new yn(hr,ur,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ql=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=q0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function q0(){this._document.hidden===!1&&this.reset()}var Tu="\\[\\]\\.:\\/",Q0=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",$0="[^"+Tu.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",Au),tx=/(WCOD+)?/.source.replace("WCOD",$0),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),ix=new RegExp("^"+K0+tx+ex+nx+"$"),sx=["material","materials","bones","map"],ru=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q0,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;de("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=ru;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ru(i,t,e,n){let s=rx(n);switch(e){case xu:return i*t;case rc:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case pa:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ma:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(i){switch(i){case Un:case fu:return{byteLength:1,components:1};case Ir:case pu:case nn:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case si:case nc:case Zn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ax(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],y=u[p];y.start<=f.start+f.count+1?f.count=Math.max(f.count,y.start+y.count-f.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let y=u[p];i.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Px=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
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
#endif`,Jx=`#ifdef USE_GRADIENTMAP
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
}`,jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ny=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sy=`PhysicalMaterial material;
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
#endif`,ry=`uniform sampler2D dfgLUT;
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
}`,oy=`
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
#endif`,ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,ly=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,my=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xy=`#if defined( USE_POINTS_UV )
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
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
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
#endif`,vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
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
#endif`,Py=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yy=`float getShadowMask() {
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform float backgroundBlurriness;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,E_=`#define MATCAP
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
}`,T_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,k_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:yx,beginnormal_vertex:_x,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:vx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Ix,common:Px,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Dx,emissivemap_pars_fragment:kx,colorspace_fragment:Lx,colorspace_pars_fragment:Bx,envmap_fragment:Ox,envmap_common_pars_fragment:Vx,envmap_pars_fragment:zx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:Kx,envmap_vertex:Hx,fog_vertex:Wx,fog_pars_vertex:Zx,fog_fragment:Yx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:jx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Qx,lights_pars_begin:$x,lights_toon_fragment:ty,lights_toon_pars_fragment:ey,lights_phong_fragment:ny,lights_phong_pars_fragment:iy,lights_physical_fragment:sy,lights_physical_pars_fragment:ry,lights_fragment_begin:oy,lights_fragment_maps:ay,lights_fragment_end:ly,lightprobes_pars_fragment:cy,logdepthbuf_fragment:hy,logdepthbuf_pars_fragment:uy,logdepthbuf_pars_vertex:dy,logdepthbuf_vertex:fy,map_fragment:py,map_pars_fragment:my,map_particle_fragment:gy,map_particle_pars_fragment:xy,metalnessmap_fragment:yy,metalnessmap_pars_fragment:_y,morphinstance_vertex:My,morphcolor_vertex:by,morphnormal_vertex:vy,morphtarget_pars_vertex:Sy,morphtarget_vertex:wy,normal_fragment_begin:Ey,normal_fragment_maps:Ty,normal_pars_fragment:Ay,normal_pars_vertex:Ry,normal_vertex:Cy,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Py,clearcoat_normal_fragment_maps:Ny,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Fy,opaque_fragment:Dy,packing:ky,premultiplied_alpha_fragment:Ly,project_vertex:By,dithering_fragment:Oy,dithering_pars_fragment:Vy,roughnessmap_fragment:zy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Wy,shadowmap_vertex:Zy,shadowmask_pars_fragment:Yy,skinbase_vertex:Xy,skinning_pars_vertex:Jy,skinning_vertex:jy,skinnormal_vertex:qy,specularmap_fragment:Qy,specularmap_pars_fragment:$y,tonemapping_fragment:Ky,tonemapping_pars_fragment:t_,transmission_fragment:e_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:o_,background_vert:a_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:h_,cube_vert:u_,cube_frag:d_,depth_vert:f_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:x_,equirect_frag:y_,linedashed_vert:__,linedashed_frag:M_,meshbasic_vert:b_,meshbasic_frag:v_,meshlambert_vert:S_,meshlambert_frag:w_,meshmatcap_vert:E_,meshmatcap_frag:T_,meshnormal_vert:A_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:I_,meshphysical_vert:P_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:D_,points_frag:k_,shadow_vert:L_,shadow_frag:B_,sprite_vert:O_,sprite_frag:V_},Kt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},_i={basic:{uniforms:Mn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Mn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Mn([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Mn([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Mn([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Mn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Mn([Kt.points,Kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Mn([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Mn([Kt.common,Kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Mn([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Mn([Kt.sprite,Kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Mn([Kt.common,Kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Mn([Kt.lights,Kt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};_i.physical={uniforms:Mn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Vc={r:0,b:0,g:0},z_=new re,Fp=new ge;Fp.set(-1,0,0,0,1,0,0,0,1);function G_(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,h,c=null,u=0,d=null;function p(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let _=M.backgroundBlurriness>0;v=t.get(v,_)}return v}function f(M){let v=!1,_=p(M);_===null?x(o,a):_&&_.isColor&&(x(_,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,v){let _=p(v);_&&_.isCubeTexture?(h===void 0&&(h=new ae(new Ue(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Ls(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Fp),h.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ne,(c!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ae(new ii(2,2),new cn({name:"BackgroundMaterial",uniforms:Ls(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,v){M.getRGB(Vc,Eu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,v,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),a=v,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,x(o,a)},render:f,addToRenderList:y,dispose:m}}function H_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(F,C,z,A,O){let k=!1,H=u(F,A,z,C);r!==H&&(r=H,h(r.object)),k=p(F,A,z,O),k&&f(F,A,z,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(F,C,z,A),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function u(F,C,z,A){let O=A.wireframe===!0,k=n[C.id];k===void 0&&(k={},n[C.id]=k);let H=F.isInstancedMesh===!0?F.id:0,G=k[H];G===void 0&&(G={},k[H]=G);let Y=G[z.id];Y===void 0&&(Y={},G[z.id]=Y);let et=Y[O];return et===void 0&&(et=d(l()),Y[O]=et),et}function d(F){let C=[],z=[],A=[];for(let O=0;O<e;O++)C[O]=0,z[O]=0,A[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:A,object:F,attributes:{},index:null}}function p(F,C,z,A){let O=r.attributes,k=C.attributes,H=0,G=z.getAttributes();for(let Y in G)if(G[Y].location>=0){let q=O[Y],X=k[Y];if(X===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),q===void 0||q.attribute!==X||X&&q.data!==X.data)return!0;H++}return r.attributesNum!==H||r.index!==A}function f(F,C,z,A){let O={},k=C.attributes,H=0,G=z.getAttributes();for(let Y in G)if(G[Y].location>=0){let q=k[Y];q===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(q=F.instanceColor));let X={};X.attribute=q,q&&q.data&&(X.data=q.data),O[Y]=X,H++}r.attributes=O,r.attributesNum=H,r.index=A}function y(){let F=r.newAttributes;for(let C=0,z=F.length;C<z;C++)F[C]=0}function x(F){m(F,0)}function m(F,C){let z=r.newAttributes,A=r.enabledAttributes,O=r.attributeDivisors;z[F]=1,A[F]===0&&(i.enableVertexAttribArray(F),A[F]=1),O[F]!==C&&(i.vertexAttribDivisor(F,C),O[F]=C)}function M(){let F=r.newAttributes,C=r.enabledAttributes;for(let z=0,A=C.length;z<A;z++)C[z]!==F[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function v(F,C,z,A,O,k,H){H===!0?i.vertexAttribIPointer(F,C,z,O,k):i.vertexAttribPointer(F,C,z,A,O,k)}function _(F,C,z,A){y();let O=A.attributes,k=z.getAttributes(),H=C.defaultAttributeValues;for(let G in k){let Y=k[G];if(Y.location>=0){let et=O[G];if(et===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let q=et.normalized,X=et.itemSize,Z=t.get(et);if(Z===void 0)continue;let Q=Z.buffer,N=Z.type,U=Z.bytesPerElement,nt=N===i.INT||N===i.UNSIGNED_INT||et.gpuType===nc;if(et.isInterleavedBufferAttribute){let K=et.data,tt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,pt=et.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let gt=0;gt<Y.locationSize;gt++)m(Y.location+gt,K.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<Y.locationSize;gt++)x(Y.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let gt=0;gt<Y.locationSize;gt++)v(Y.location+gt,X/Y.locationSize,N,q,tt*U,(pt+X/Y.locationSize*gt)*U,nt)}else{if(et.isInstancedBufferAttribute){for(let K=0;K<Y.locationSize;K++)m(Y.location+K,et.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let K=0;K<Y.locationSize;K++)x(Y.location+K);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let K=0;K<Y.locationSize;K++)v(Y.location+K,X/Y.locationSize,N,q,X*U,X/Y.locationSize*K*U,nt)}}else if(H!==void 0){let q=H[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(Y.location,q);break;case 3:i.vertexAttrib3fv(Y.location,q);break;case 4:i.vertexAttrib4fv(Y.location,q);break;default:i.vertexAttrib1fv(Y.location,q)}}}}M()}function b(){R();for(let F in n){let C=n[F];for(let z in C){let A=C[z];for(let O in A){let k=A[O];for(let H in k)c(k[H].object),delete k[H];delete A[O]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let C=n[F.id];for(let z in C){let A=C[z];for(let O in A){let k=A[O];for(let H in k)c(k[H].object),delete k[H];delete A[O]}}delete n[F.id]}function g(F){for(let C in n){let z=n[C];for(let A in z){let O=z[A];if(O[F.id]===void 0)continue;let k=O[F.id];for(let H in k)c(k[H].object),delete k[H];delete O[F.id]}}}function w(F){for(let C in n){let z=n[C],A=F.isInstancedMesh===!0?F.id:0,O=z[A];if(O!==void 0){for(let k in O){let H=O[k];for(let G in H)c(H[G].object),delete H[G];delete O[k]}delete z[A],Object.keys(z).length===0&&delete n[C]}}}function R(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:x,disableUnusedAttributes:M}}function W_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=h[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Un&&g!==Zn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(he("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:b,samples:E}}function Y_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,y=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||f===null||f.length===0||r&&!x)r?c(null):h();else{let M=r?0:n,v=M*4,_=m.clippingState||null;l.value=_,_=c(f,d,v,p);for(let b=0;b!==v;++b)_[b]=e[b];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,f){let y=u!==null?u.length:0,x=null;if(y!==0){if(x=l.value,f!==!0||x===null){let m=p+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,_=p;v!==y;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var ya=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ue(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:zi});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=An),new Tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},dp=256,X_=3,J_=20,Dp=256,kp=16,j_=3,q_=new W,Q_=new Vt,Ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ae(new Ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=q_}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Q_));let x=new Tr(n,s,c);return x.position.copy(a),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dp,ep(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===Cr?this._setSize(t.image.length===0?dp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fp(t,!1,!1),n=Math.log2(t)-X_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ds||t.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$_(),this._integrationMaterial=K_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function fp(i,t,e){return new ya(i,{minFilter:Gi,generateMipmaps:t,type:nn,colorSpace:bo,depthBuffer:e})}function _a(i,t,e){return new cn({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Ze,blending:zi,depthTest:!1,depthWrite:!1})}function $_(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function K_(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kp}},`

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
	`)}function t1(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function pp(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function e1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Kl||p===tc)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let y=new ya(f.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",h),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Kl||p===tc,y=p===Ds||p===Cr;if(f||y){let x=e.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ur(i)),x=f?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let M=d.image;return f&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ur(i)),x=f?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",c),x.texture):null}}}return d}function a(d,p){return p===Kl?d.mapping=Ds:p===tc&&(d.mapping=Cr),d}function l(d){let p=0,f=6;for(let y=0;y<f;y++)d[y]!==void 0&&p++;return p===f}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xo("WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function c(f){let y=f.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function u(f){let y=f.index,x=f.attributes.position,m=0;if(x===void 0)return;let M=y!==null?y.array.length:x.array.length/3-1,v=x.count>=65535?Co:Ro,_=new v(Math.ceil(M/3)*6,1),b=_.array;if(y!==null){let g=y.array;m=y.version;for(let w=0,R=0;w<M;w+=3){let T=g[w+0],F=g[w+1],C=g[w+2];b[R++]=T,b[R++]=F,b[R++]=F,b[R++]=C,b[R++]=C,b[R++]=T}}else{m=x.version;for(let g=0,w=0;g<M;g+=3){let R=g+0,T=g+1,F=g+2;b[w++]=R,b[w++]=T,b[w++]=T,b[w++]=F,b[w++]=F,b[w++]=R}}_.version=m;let E=r.get(f);E&&t.remove(E),r.set(f,_)}function d(f){let y=r.get(f);if(y){let x=f.index;x!==null&&y.version<x.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:d,dispose:p}}function s1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function h(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let y=0;for(let x=0;x<p;x++)y+=d[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),y===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*b*4*u),g=new Eo(E,_,b,u);g.type=Zn,g.needsUpdate=!0;let w=v*4;for(let T=0;T<u;T++){let F=x[T],C=m[T],z=M[T],A=_*b*4*T;for(let O=0;O<F.count;O++){let k=O*w;p===!0&&(s.fromBufferAttribute(F,O),E[A+k+0]=s.x,E[A+k+1]=s.y,E[A+k+2]=s.z,E[A+k+3]=0),f===!0&&(s.fromBufferAttribute(C,O),E[A+k+4]=s.x,E[A+k+5]=s.y,E[A+k+6]=s.z,E[A+k+7]=0),y===!0&&(s.fromBufferAttribute(z,O),E[A+k+8]=s.x,E[A+k+9]=s.y,E[A+k+10]=s.z,E[A+k+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Ht(_,b)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a1(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return d}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var l1={[ia]:"LINEAR_TONE_MAPPING",[sa]:"REINHARD_TONE_MAPPING",[ra]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[aa]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[Fs]:"CUSTOM_TONE_MAPPING"};function c1(i,t,e,n,s,r){let o=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new xe;c.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(c,u),p=new Ns(-1,1,1,-1,0,1),f=null,y=null,x=!1,m,M=null,v=[],_=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let g=0;g<v.length;g++){let w=v[g];w.setSize&&w.setSize(b,E)}},this.setEffects=function(b){v=b,_=v.length>0&&v[0].isRenderPass===!0;let E=o.width,g=o.height;v.length>0&&a===null&&(a=new Qe(E,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(E,g,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(R=>R.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&h===null&&(h=new Li(E,g),r===!0&&(h.format=Hi,h.type=ks)),o.dispose(),o.depthTexture=w?h:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let R=0;R<v.length;R++){let T=v[R];T.setSize&&T.setSize(E,g),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(h)}},this.begin=function(b,E){if(x||b.toneMapping===xi&&v.length===0)return!1;if(M=E,E!==null){let g=E.width,w=E.height;(o.width!==g||o.height!==w)&&this.setSize(g,w)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(b,E){b.toneMapping=m,x=!0;let g=o,w=a;for(let R=0;R<v.length;R++){let T=v[R];T.enabled!==!1&&(T.render(b,w,g,E),T.needsSwap!==!1&&(g=w,w=w===a?l:a))}if(f!==b.outputColorSpace||y!==b.toneMapping){f=b.outputColorSpace,y=b.toneMapping,u.defines={},Se.getTransfer(f)===Ne&&(u.defines.SRGB_TRANSFER="");let R=l1[y];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(M),b.render(d,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var Lp=new Rn,Bp=new Li(1,1),Op=new ko(1),Vp=new Eo,zp=new Cl,Gp=new Do,gp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function h1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Mp.set(n),i.uniformMatrix2fv(this.addr,!1,Mp),rn(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),rn(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),rn(e,n)}}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=bu,i.needsUpdate=!0),i}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc(Bp):r=Lp,e.setTexture2D(t||r,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(Op):r=Gp,e.setTextureCube(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vp,s)}function C1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return _1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return v1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}function I1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function N1(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function U1(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function F1(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D1(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k1(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L1(i,t){i.uniform1iv(this.addr,t)}function B1(i,t){i.uniform2iv(this.addr,t)}function O1(i,t){i.uniform3iv(this.addr,t)}function V1(i,t){i.uniform4iv(this.addr,t)}function z1(i,t){i.uniform1uiv(this.addr,t)}function G1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wc(Bp):o=Lp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Y1(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wc(Op):o=Gp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function J1(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vp,r[o])}function j1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return D1;case 35676:return k1;case 5124:case 35670:return L1;case 35667:case 35671:return B1;case 35668:case 35672:return O1;case 35669:case 35673:return V1;case 5125:return z1;case 36294:return G1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return J1}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},Nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j1(e.type)}},Uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function bp(i,t){i.seq.push(t),i.map[t.id]=t}function q1(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),o=Cu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){bp(e,h===void 0?new Pu(a,i,t):new Nu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Uu(a),bp(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);q1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q1=37297,$1=0;function K1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sp=new ge;function tM(i){Se._getMatrix(Sp,Se.workingColorSpace,i);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(t),a)}else return r}function eM(i,t){let e=tM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nM={[ia]:"Linear",[sa]:"Reinhard",[ra]:"Cineon",[oa]:"ACESFilmic",[aa]:"AgX",[la]:"Neutral",[Fs]:"Custom"};function iM(i,t){let e=nM[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new W;function sM(){Se.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function oM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xa(i){return i!==""}function Ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(lM,cM)}function cM(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fu(e)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(hM,uM)}function uM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var dM={[ea]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function fM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pM={[Cr]:"ENVMAP_MODE_REFRACTION"};function mM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gM={[na]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gM[i.combine]||"ENVMAP_BLENDING_NONE"}function yM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fM(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=mM(e),u=xM(e),d=rM(e),p=oM(r),f=s.createProgram(),y,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),x.length>0&&(x+=`
`)):(y=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),x=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Me.tonemapping_pars_fragment:"",e.toneMapping!==xi?iM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,eM("linearToOutputTexel",e.outputColorSpace),sM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=Fu(o),o=Ep(o,e),o=Tp(o,e),a=Fu(a),a=Ep(a,e),a=Tp(a,e),o=Ap(o),a=Ap(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+y+o,v=m+x+a,_=vp(s,s.VERTEX_SHADER,M),b=vp(s,s.FRAGMENT_SHADER,v);s.attachShader(f,_),s.attachShader(f,b),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(f)||"",C=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(b)||"",A=F.trim(),O=C.trim(),k=z.trim(),H=!0,G=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,_,b);else{let Y=wp(s,_,"vertex"),et=wp(s,b,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+A+`
`+Y+`
`+et)}else A!==""?he("WebGLProgram: Program Info Log:",A):(O===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:H,programLog:A,vertexShader:{log:O,prefix:y},fragmentShader:{log:k,prefix:x}})}s.deleteShader(_),s.deleteShader(b),g=new Nr(s,f),w=aM(s,f)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,Q1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=b,this}var _M=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ku(t),e.set(t,n)),n}},ku=class{constructor(t){this.id=_M++,this.code=t,this.usedTimes=0}};function MM(i){return i===hs||i===pa||i===ma}function bM(i,t,e,n,s,r){let o=new To,a=new Du,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,w,R,T,F,C){let z=T.fog,A=F.geometry,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||O,k),G=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&he("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let et=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,q=et!==void 0?et.length:0,X=0;A.morphAttributes.position!==void 0&&(X=1),A.morphAttributes.normal!==void 0&&(X=2),A.morphAttributes.color!==void 0&&(X=3);let Z,Q,N,U;if(G){let Lt=_i[G];Z=Lt.vertexShader,Q=Lt.fragmentShader}else{Z=g.vertexShader,Q=g.fragmentShader;let Lt=a.getVertexShaderStage(g),oe=a.getFragmentShaderStage(g);a.update(g,Lt,oe),N=Lt.id,U=oe.id}let nt=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),tt=F.isInstancedMesh===!0,pt=F.isBatchedMesh===!0,gt=!!g.map,_t=!!g.matcap,ft=!!H,lt=ft&&H.isPMREMTexture===!0,At=!!g.aoMap,Pt=!!g.lightMap,Tt=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,j=!!g.displacementMap,Rt=!!g.emissiveMap,kt=!!g.metalnessMap,Yt=!!g.roughnessMap,jt=g.anisotropy>0,it=g.clearcoat>0,ue=g.diffuseRoughness>0,te=g.dispersion>0,ce=g.retroreflectivity>0,B=g.iridescence>0,It=g.sheen>0,Mt=g.transmission>0,ot=jt&&!!g.anisotropyMap,D=it&&!!g.clearcoatMap,S=it&&!!g.clearcoatNormalMap,V=it&&!!g.clearcoatRoughnessMap,$=ue&&!!g.diffuseRoughnessMap,rt=B&&!!g.iridescenceMap,ut=B&&!!g.iridescenceThicknessMap,mt=It&&!!g.sheenColorMap,at=It&&!!g.sheenRoughnessMap,dt=!!g.specularMap,zt=!!g.specularColorMap,P=!!g.specularIntensityMap,ht=Mt&&!!g.transmissionMap,ct=Mt&&!!g.thicknessMap,Ft=!!g.gradientMap,Bt=!!g.alphaMap,Wt=g.alphaTest>0,J=!!g.alphaHash,Dt=!!g.extensions,bt=xi;g.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Gt=lt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ot={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:Q,defines:g.defines,customVertexShaderID:N,customFragmentShaderID:U,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:pt,batchingColor:pt&&F._colorsTexture!==null,instancing:tt,instancingColor:tt&&F.instanceColor!==null,instancingMorph:tt&&F.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:gt,matcap:_t,envMap:ft,envMapMode:ft&&H.mapping,envMapPMREM:lt,envMapMaxLod:lt?Gt.length-1:null,envMapSize:lt?Gt[0].width:null,aoMap:At,lightMap:Pt,bumpMap:Tt,normalMap:Ct,displacementMap:j,emissiveMap:Rt,normalMapObjectSpace:Ct&&g.normalMapType===Wf,normalMapTangentSpace:Ct&&g.normalMapType===Pr,packedNormalMap:Ct&&g.normalMapType===Pr&&MM(g.normalMap.format),metalnessMap:kt,roughnessMap:Yt,anisotropy:jt,anisotropyMap:ot,clearcoat:it,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:ue,diffuseRoughnessMap:$,dispersion:te,retroreflection:ce,iridescence:B,iridescenceMap:rt,iridescenceThicknessMap:ut,sheen:It,sheenColorMap:mt,sheenRoughnessMap:at,specularMap:dt,specularColorMap:zt,specularIntensityMap:P,transmission:Mt,transmissionMap:ht,thicknessMap:ct,gradientMap:Ft,opaque:g.transparent===!1&&g.blending===Rr&&g.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Wt,alphaHash:J,combine:g.combine,mapUv:gt&&p(g.map.channel),aoMapUv:At&&p(g.aoMap.channel),lightMapUv:Pt&&p(g.lightMap.channel),bumpMapUv:Tt&&p(g.bumpMap.channel),normalMapUv:Ct&&p(g.normalMap.channel),displacementMapUv:j&&p(g.displacementMap.channel),emissiveMapUv:Rt&&p(g.emissiveMap.channel),metalnessMapUv:kt&&p(g.metalnessMap.channel),roughnessMapUv:Yt&&p(g.roughnessMap.channel),anisotropyMapUv:ot&&p(g.anisotropyMap.channel),clearcoatMapUv:D&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(g.sheenRoughnessMap.channel),specularMapUv:dt&&p(g.specularMap.channel),specularColorMapUv:zt&&p(g.specularColorMap.channel),specularIntensityMapUv:P&&p(g.specularIntensityMap.channel),transmissionMapUv:ht&&p(g.transmissionMap.channel),thicknessMapUv:ct&&p(g.thicknessMap.channel),alphaMapUv:Bt&&p(g.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ct||jt),vertexNormals:!!A.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!A.attributes.uv&&(gt||Bt),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||A.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:C.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:gt&&g.map.isVideoTexture===!0&&Se.getTransfer(g.map.colorSpace)===Ne,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&Se.getTransfer(g.emissiveMap.colorSpace)===Ne,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ce,flipSided:g.side===Ze,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function y(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)w.push(R),w.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(x(w,g),m(w,g),w.push(i.outputColorSpace)),w.push(g.customProgramCacheKey),w.join()}function x(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbes),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function m(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let w=d[g.type],R;if(w){let T=_i[w];R=Zi.clone(T.uniforms)}else R=g.uniforms;return R}function v(g,w){let R=c.get(w);return R!==void 0?++R.usedTimes:(R=new yM(i,w,g,s),h.push(R),c.set(w,R)),R}function _(g){if(--g.usedTimes===0){let w=h.indexOf(g);h[w]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function E(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:M,acquireProgram:v,releaseProgram:_,releaseShaderCache:b,programs:h,dispose:E}}function vM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function SM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,y,x,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:x,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=f,M.materialVariant=o(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=x,M.group=m),t++,M}function l(d,p,f,y,x,m,M){M.reversedDepth===!0&&(x=-x);let v=a(d,p,f,y,x,m);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function h(d,p,f,y,x,m){let M=a(d,p,f,y,x,m);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):e.unshift(M)}function c(d,p){e.length>1&&e.sort(d||SM),n.length>1&&n.sort(p||Cp),s.length>1&&s.sort(p||Cp)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function wM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ip,i.set(n,[o])):s>=r.length?(o=new Ip,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function EM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Vt};break;case"SpotLight":e={position:new W,direction:new W,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var AM=0;function RM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i){let t=new EM,e=TM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new re,o=new re;function a(h){let c=0,u=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,f=0,y=0,x=0,m=0,M=0,v=0,_=0,b=0,E=0,g=0,w=0,R=0,T=0;h.sort(RM);for(let C=0,z=h.length;C<z;C++){let A=h[C],O=A.color,k=A.intensity,H=A.distance,G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===hs?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=O.r*k,u+=O.g*k,d+=O.b*k;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(A.sh.coefficients[Y],k);T++}else if(A.isSunLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let et=A.shadow,q=e.get(A);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=G;let X=et.getViewportCount();for(let Z=0;Z<X;Z++)n.sunShadowMatrix[y+Z]=et.getMatrix(Z),n.sunShadowCascade[y+Z]=et._cascadeData[Z];y+=X,f++}n.sun[p]=Y,p++}else if(A.isDirectionalLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let et=A.shadow,q=e.get(A);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.directionalShadow[x]=q,n.directionalShadowMap[x]=G,n.directionalShadowMatrix[x]=A.shadow.matrix,b++}n.directional[x]=Y,x++}else if(A.isSpotLight){let Y=t.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(O).multiplyScalar(k),Y.distance=H,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,n.spot[M]=Y;let et=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,et.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[M]=et.matrix,A.castShadow){let q=e.get(A);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=G,g++}M++}else if(A.isRectAreaLight){let Y=t.get(A);Y.color.copy(O).multiplyScalar(k),Y.halfWidth.set(A.width*.5,0,0),Y.halfHeight.set(0,A.height*.5,0),n.rectArea[v]=Y,v++}else if(A.isPointLight){let Y=t.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){let et=A.shadow,q=e.get(A);q.shadowIntensity=et.intensity,q.shadowBias=et.bias,q.shadowNormalBias=et.normalBias,q.shadowRadius=et.radius,q.shadowMapSize=et.mapSize,q.shadowCameraNear=et.camera.near,q.shadowCameraFar=et.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=A.shadow.matrix,E++}n.point[m]=Y,m++}else if(A.isHemisphereLight){let Y=t.get(A);Y.skyColor.copy(A.color).multiplyScalar(k),Y.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[_]=Y,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Kt.LTC_FLOAT_1,n.rectAreaLTC2=Kt.LTC_FLOAT_2):(n.rectAreaLTC1=Kt.LTC_HALF_1,n.rectAreaLTC2=Kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==p||F.directionalLength!==x||F.pointLength!==m||F.spotLength!==M||F.rectAreaLength!==v||F.hemiLength!==_||F.numSunShadows!==f||F.numDirectionalShadows!==b||F.numPointShadows!==E||F.numSpotShadows!==g||F.numSpotMaps!==w||F.numLightProbes!==T)&&(n.sun.length=p,n.directional.length=x,n.spot.length=M,n.rectArea.length=v,n.point.length=m,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,F.sunLength=p,F.directionalLength=x,F.pointLength=m,F.spotLength=M,F.rectAreaLength=v,F.hemiLength=_,F.numSunShadows=f,F.numDirectionalShadows=b,F.numPointShadows=E,F.numSpotShadows=g,F.numSpotMaps=w,F.numLightProbes=T,n.version=AM++)}function l(h,c){let u=0,d=0,p=0,f=0,y=0,x=0,m=c.matrixWorldInverse;for(let M=0,v=h.length;M<v;M++){let _=h[M];if(_.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Pp(i){let t=new CM(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function IM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pp(i),t.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`,UM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],FM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Np=new re,ga=new W,Iu=new W;function DM(i,t,e){let n=new is,s=new Ht,r=new Ht,o=new Ge,a=new Ol,l=new Vl,h={},c=e.maxTextureSize,u={[cs]:Ze,[Ze]:cs,[Ce]:Ce},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:PM,fragmentShader:NM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new xe;f.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(f,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(E,g,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===$l&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),C=i.state;C.setBlending(zi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let z=m!==this.type;z&&g.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(O=>O.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,O=E.length;A<O;A++){let k=E[A],H=k.shadow;if(H===void 0){he("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let G=H.getFrameExtents();s.multiply(G),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/G.x),s.x=r.x*G.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/G.y),s.y=r.y*G.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ar){if(k.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qe(s.x,s.y,{format:hs,type:nn,minFilter:An,magFilter:An,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Li(s.x,s.y,Zn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=ki,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else k.isPointLight?(H.map=new ya(s.x),H.map.depthTexture=new ko(s.x,si)):(H.map=new Qe(s.x,s.y),H.map.depthTexture=new Li(s.x,s.y,si)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=ki,this.type===ea?(H.map.depthTexture.compareFunction=Y?Mu:_u,H.map.depthTexture.minFilter=An,H.map.depthTexture.magFilter=An):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,w);let q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let X=0;X<et;X++){let Z=H.getCamera(X);if(k.isPointLight){let Q=H.camera,N=H.matrix,U=k.distance||Q.far;U!==Q.far&&(Q.far=U,Q.updateProjectionMatrix()),ga.setFromMatrixPosition(k.matrixWorld),Q.position.copy(ga),Iu.copy(Q.position),Iu.add(UM[X]),Q.up.copy(FM[X]),Q.lookAt(Iu),Q.updateMatrixWorld(),N.makeTranslation(-ga.x,-ga.y,-ga.z),Np.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Np,Q.coordinateSystem,Q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,X),i.clear();else{X===0&&(i.setRenderTarget(H.map),i.clear());let Q=H.getViewport(X);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o)}n=H.getFrustum(X),_(g,w,Z,k,q,this.type)}H.isPointLightShadow!==!0&&this.type===Ar&&M(H,w),H.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(R,T,F)};function M(E,g){let w=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Qe(s.x,s.y,{format:hs,type:nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,w,d,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,w,p,y,null)}function v(E,g,w,R){let T=null,F=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)T=F;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=T.uuid,z=g.uuid,A=h[C];A===void 0&&(A={},h[C]=A);let O=A[z];O===void 0&&(O=T.clone(),A[z]=O,g.addEventListener("dispose",b)),T=O}if(T.visible=g.visible,T.wireframe=g.wireframe,R===Ar?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:u[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=w}return T}function _(E,g,w,R,T,F){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let A=t.update(E),O=E.material;if(Array.isArray(O)){let k=A.groups;for(let H=0,G=k.length;H<G;H++){let Y=k[H],et=O[Y.materialIndex];if(et&&et.visible){let q=v(E,et,R,F);E.onBeforeShadow(i,E,g,w,A,q,Y),i.renderBufferDirect(w,null,A,q,E,Y),E.onAfterShadow(i,E,g,w,A,q,Y)}}}else if(O.visible){let k=v(E,O,R,F);E.onBeforeShadow(i,E,g,w,A,k,null),i.renderBufferDirect(w,null,A,k,E,null),E.onAfterShadow(i,E,g,w,A,k,null)}}let z=E.children;for(let A=0,O=z.length;A<O;A++)_(z[A],g,w,R,T,F)}function b(E){E.target.removeEventListener("dispose",b);for(let w in h){let R=h[w],T=E.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function kM(i,t){function e(){let P=!1,ht=new Ge,ct=null,Ft=new Ge(0,0,0,0);return{setMask:function(Bt){ct!==Bt&&!P&&(i.colorMask(Bt,Bt,Bt,Bt),ct=Bt)},setLocked:function(Bt){P=Bt},setClear:function(Bt,Wt,J,Dt,bt){bt===!0&&(Bt*=Dt,Wt*=Dt,J*=Dt),ht.set(Bt,Wt,J,Dt),Ft.equals(ht)===!1&&(i.clearColor(Bt,Wt,J,Dt),Ft.copy(ht))},reset:function(){P=!1,ct=null,Ft.set(-1,0,0,0)}}}function n(){let P=!1,ht=!1,ct=null,Ft=null,Bt=null;return{setReversed:function(Wt){if(ht!==Wt){let J=t.get("EXT_clip_control");Wt?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),ht=Wt;let Dt=Bt;Bt=null,this.setClear(Dt)}},getReversed:function(){return ht},setTest:function(Wt){Wt?K(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Wt){ct!==Wt&&!P&&(i.depthMask(Wt),ct=Wt)},setFunc:function(Wt){if(ht&&(Wt=tp[Wt]),Ft!==Wt){switch(Wt){case xl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Wt}},setLocked:function(Wt){P=Wt},setClear:function(Wt){Bt!==Wt&&(Bt=Wt,ht&&(Wt=1-Wt),i.clearDepth(Wt))},reset:function(){P=!1,ct=null,Ft=null,Bt=null,ht=!1}}}function s(){let P=!1,ht=null,ct=null,Ft=null,Bt=null,Wt=null,J=null,Dt=null,bt=null;return{setTest:function(Gt){P||(Gt?K(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Gt){ht!==Gt&&!P&&(i.stencilMask(Gt),ht=Gt)},setFunc:function(Gt,Ot,Lt){(ct!==Gt||Ft!==Ot||Bt!==Lt)&&(i.stencilFunc(Gt,Ot,Lt),ct=Gt,Ft=Ot,Bt=Lt)},setOp:function(Gt,Ot,Lt){(Wt!==Gt||J!==Ot||Dt!==Lt)&&(i.stencilOp(Gt,Ot,Lt),Wt=Gt,J=Ot,Dt=Lt)},setLocked:function(Gt){P=Gt},setClear:function(Gt){bt!==Gt&&(i.clearStencil(Gt),bt=Gt)},reset:function(){P=!1,ht=null,ct=null,Ft=null,Bt=null,Wt=null,J=null,Dt=null,bt=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},u={},d={},p=new WeakMap,f=[],y=null,x=!1,m=null,M=null,v=null,_=null,b=null,E=null,g=null,w=new Vt(0,0,0),R=0,T=!1,F=null,C=null,z=null,A=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=G>=2);let et=null,q={},X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Q=new Ge().fromArray(X),N=new Ge().fromArray(Z);function U(P,ht,ct,Ft){let Bt=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(P,Wt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<ct;J++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(ht+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Wt}let nt={};nt[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(fr),Tt(!1),Ct(au),K(i.CULL_FACE),At(zi);function K(P){c[P]!==!0&&(i.enable(P),c[P]=!0)}function tt(P){c[P]!==!1&&(i.disable(P),c[P]=!1)}function pt(P,ht){return d[P]!==ht?(i.bindFramebuffer(P,ht),d[P]=ht,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function gt(P,ht){let ct=f,Ft=!1;if(P){ct=p.get(ht),ct===void 0&&(ct=[],p.set(ht,ct));let Bt=P.textures;if(ct.length!==Bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,J=Bt.length;Wt<J;Wt++)ct[Wt]=i.COLOR_ATTACHMENT0+Wt;ct.length=Bt.length,Ft=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(ct)}function _t(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let ft={[Us]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};ft[Ef]=i.MIN,ft[Tf]=i.MAX;let lt={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[hu]:i.SRC_ALPHA,[Df]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[uu]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[kf]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function At(P,ht,ct,Ft,Bt,Wt,J,Dt,bt,Gt){if(P===zi){x===!0&&(tt(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),P!==vf){if(P!==m||Gt!==T){if((M!==Us||b!==Us)&&(i.blendEquation(i.FUNC_ADD),M=Us,b=Us),Gt)switch(P){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:de("WebGLState: Invalid blending: ",P);break}else switch(P){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",P);break}v=null,_=null,E=null,g=null,w.set(0,0,0),R=0,m=P,T=Gt}return}Bt=Bt||ht,Wt=Wt||ct,J=J||Ft,(ht!==M||Bt!==b)&&(i.blendEquationSeparate(ft[ht],ft[Bt]),M=ht,b=Bt),(ct!==v||Ft!==_||Wt!==E||J!==g)&&(i.blendFuncSeparate(lt[ct],lt[Ft],lt[Wt],lt[J]),v=ct,_=Ft,E=Wt,g=J),(Dt.equals(w)===!1||bt!==R)&&(i.blendColor(Dt.r,Dt.g,Dt.b,bt),w.copy(Dt),R=bt),m=P,T=!1}function Pt(P,ht){P.side===Ce?tt(i.CULL_FACE):K(i.CULL_FACE);let ct=P.side===Ze;ht&&(ct=!ct),Tt(ct),P.blending===Rr&&P.transparent===!1?At(zi):At(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let Ft=P.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function Ct(P){P!==Mf?(K(i.CULL_FACE),P!==C&&(P===au?i.cullFace(i.BACK):P===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),C=P}function j(P){P!==z&&(H&&i.lineWidth(P),z=P)}function Rt(P,ht,ct){P?(K(i.POLYGON_OFFSET_FILL),(A!==ht||O!==ct)&&(A=ht,O=ct,o.getReversed()&&(ht=-ht,ct=-ct),i.polygonOffset(ht,ct))):tt(i.POLYGON_OFFSET_FILL)}function kt(P){P?K(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Yt(P){P===void 0&&(P=i.TEXTURE0+k-1),et!==P&&(i.activeTexture(P),et=P)}function jt(P,ht,ct){ct===void 0&&(et===null?ct=i.TEXTURE0+k-1:ct=et);let Ft=q[ct];Ft===void 0&&(Ft={type:void 0,texture:void 0},q[ct]=Ft),(Ft.type!==P||Ft.texture!==ht)&&(et!==ct&&(i.activeTexture(ct),et=ct),i.bindTexture(P,ht||nt[P]),Ft.type=P,Ft.texture=ht)}function it(){let P=q[et];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function ce(){try{i.texSubImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function B(){try{i.texSubImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function ot(){try{i.texStorage2D(...arguments)}catch(P){de("WebGLState:",P)}}function D(){try{i.texStorage3D(...arguments)}catch(P){de("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){de("WebGLState:",P)}}function V(){try{i.texImage3D(...arguments)}catch(P){de("WebGLState:",P)}}function $(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function rt(P,ht){u[P]!==ht&&(i.pixelStorei(P,ht),u[P]=ht)}function ut(P){Q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Q.copy(P))}function mt(P){N.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),N.copy(P))}function at(P,ht){let ct=h.get(ht);ct===void 0&&(ct=new WeakMap,h.set(ht,ct));let Ft=ct.get(P);Ft===void 0&&(Ft=i.getUniformBlockIndex(ht,P.name),i.uniformBlockBinding(ht,Ft,Ft),ct.set(P,Ft))}function dt(P,ht,ct){let Bt=h.get(ht).get(P);l[Bt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,ct),l[Bt]=ct)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},et=null,q={},d={},l={},p=new WeakMap,f=[],y=null,x=!1,m=null,M=null,v=null,_=null,b=null,E=null,g=null,w=new Vt(0,0,0),R=0,T=!1,F=null,C=null,z=null,A=null,O=null,Q.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:tt,bindFramebuffer:pt,drawBuffers:gt,useProgram:_t,setBlending:At,setMaterial:Pt,setFlipSided:Tt,setCullFace:Ct,setLineWidth:j,setPolygonOffset:Rt,setScissorTest:kt,activeTexture:Yt,bindTexture:jt,unbindTexture:it,compressedTexImage2D:ue,compressedTexImage3D:te,texImage2D:S,texImage3D:V,pixelStorei:rt,getParameter:$,updateUBOMapping:at,uniformBlockBinding:dt,texStorage2D:ot,texStorage3D:D,texSubImage2D:ce,texSubImage3D:B,compressedTexSubImage2D:It,compressedTexSubImage3D:Mt,scissor:ut,viewport:mt,reset:zt}}function LM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,c=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,y=new FinalizationRegistry(D=>f.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,S){return x?new OffscreenCanvas(D,S):So("canvas")}function M(D,S,V){let $=1,rt=ot(D);if((rt.width>V||rt.height>V)&&($=V/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ut=Math.floor($*rt.width),mt=Math.floor($*rt.height);d===void 0&&(d=m(ut,mt));let at=S?m(ut,mt):d;return at.width=ut,at.height=mt,at.getContext("2d").drawImage(D,0,0,ut,mt),he("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ut+"x"+mt+")."),at}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function v(D){return D.generateMipmaps}function _(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,S,V,$,rt,ut=!1){if(D!==null){if(i[D]!==void 0)return i[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let mt;$&&(mt=t.get("EXT_texture_norm16"),mt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(V===i.FLOAT&&(at=i.R32F),V===i.HALF_FLOAT&&(at=i.R16F),V===i.UNSIGNED_BYTE&&(at=i.R8),V===i.UNSIGNED_SHORT&&mt&&(at=mt.R16_EXT),V===i.SHORT&&mt&&(at=mt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.R8UI),V===i.UNSIGNED_SHORT&&(at=i.R16UI),V===i.UNSIGNED_INT&&(at=i.R32UI),V===i.BYTE&&(at=i.R8I),V===i.SHORT&&(at=i.R16I),V===i.INT&&(at=i.R32I)),S===i.RG&&(V===i.FLOAT&&(at=i.RG32F),V===i.HALF_FLOAT&&(at=i.RG16F),V===i.UNSIGNED_BYTE&&(at=i.RG8),V===i.UNSIGNED_SHORT&&mt&&(at=mt.RG16_EXT),V===i.SHORT&&mt&&(at=mt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RG8UI),V===i.UNSIGNED_SHORT&&(at=i.RG16UI),V===i.UNSIGNED_INT&&(at=i.RG32UI),V===i.BYTE&&(at=i.RG8I),V===i.SHORT&&(at=i.RG16I),V===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RGB8UI),V===i.UNSIGNED_SHORT&&(at=i.RGB16UI),V===i.UNSIGNED_INT&&(at=i.RGB32UI),V===i.BYTE&&(at=i.RGB8I),V===i.SHORT&&(at=i.RGB16I),V===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),V===i.UNSIGNED_INT&&(at=i.RGBA32UI),V===i.BYTE&&(at=i.RGBA8I),V===i.SHORT&&(at=i.RGBA16I),V===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&mt&&(at=mt.RGB16_EXT),V===i.SHORT&&mt&&(at=mt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let dt=ut?vo:Se.getTransfer(rt);V===i.FLOAT&&(at=i.RGBA32F),V===i.HALF_FLOAT&&(at=i.RGBA16F),V===i.UNSIGNED_BYTE&&(at=dt===Ne?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&mt&&(at=mt.RGBA16_EXT),V===i.SHORT&&mt&&(at=mt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function g(D,S){let V;return D?S===null||S===si||S===ks?V=i.DEPTH24_STENCIL8:S===Zn?V=i.DEPTH32F_STENCIL8:S===Ir&&(V=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===ks?V=i.DEPTH_COMPONENT24:S===Zn?V=i.DEPTH_COMPONENT32F:S===Ir&&(V=i.DEPTH_COMPONENT16),V}function w(D,S){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function R(D){let S=new WeakRef(D);n.get(D).__ref=S,f.add(S),y.register(D,S,S)}function T(D){let S=n.get(D).__ref;S!==void 0&&(f.delete(S),y.unregister(S))}function F(D){z(D.target)}function C(D){A(D.target)}function z(D){D.removeEventListener("dispose",F),T(D),k(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",C),T(D),G(D)}function O(){for(let D of f){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):z(S))}f.clear(),u.clear()}function k(D){let S=n.get(D);if(S.__webglInit===void 0)return;let V=D.source,$=p.get(V);if($){let rt=$[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&H(D),Object.keys($).length===0&&p.delete(V)}n.remove(D)}function H(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let V=D.source,$=p.get(V);delete $[S.__cacheKey],o.memory.textures--}function G(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=D.depthTexture;if(V&&V.renderTarget===D&&z(V),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let ut=0;ut<S.__webglFramebuffer[rt].length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[rt][ut]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let $=D.textures;for(let rt=0,ut=$.length;rt<ut;rt++){let mt=n.get($[rt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(D)}let Y=0;function et(){Y=0}function q(){return Y}function X(D){Y=D}function Z(){let D=Y;return D>=s.maxTextures&&he("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,D}function Q(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function N(D,S){let V=n.get(D);if(D.isVideoTexture&&It(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&V.__version!==D.version){let $=D.image;if($===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(V,D,S);return}}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function U(D,S){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){Pt(V,D,S);return}else D.isExternalTexture&&(V.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function nt(D,S){let V=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&V.__version!==D.version){Pt(V,D,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function K(D,S){let V=n.get(D);if(D.version>0&&V.__version!==D.version){Tt(V,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let tt={[ns]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},pt={[tn]:i.NEAREST,[Gf]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},gt={[Yf]:i.NEVER,[bu]:i.ALWAYS,[Xf]:i.LESS,[_u]:i.LEQUAL,[Jf]:i.EQUAL,[Mu]:i.GEQUAL,[jf]:i.GREATER,[qf]:i.NOTEQUAL};function _t(D,S){if(S.type===Zn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===ec||S.magFilter===ca||S.magFilter===Gi||S.minFilter===An||S.minFilter===ec||S.minFilter===ca||S.minFilter===Gi)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,tt[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,tt[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,tt[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===tn||S.minFilter!==ca&&S.minFilter!==Gi||S.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ft(D,S){let V=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",F),R(S));let $=S.source,rt=p.get($);rt===void 0&&(rt={},p.set($,rt));let ut=Q(S);if(ut!==D.__cacheKey){rt[ut]===void 0&&(rt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[ut].usedTimes++;let mt=rt[D.__cacheKey];mt!==void 0&&(rt[D.__cacheKey].usedTimes--,mt.usedTimes===0&&H(S)),D.__cacheKey=ut,D.__webglTexture=rt[ut].texture}return V}function lt(D,S,V){return Math.floor(Math.floor(D/V)/S)}function At(D,S,V,$){let ut=D.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,$,S.data);else{ut.sort((P,ht)=>P.start-ht.start);let mt=0;for(let P=1;P<ut.length;P++){let ht=ut[mt],ct=ut[P],Ft=ht.start+ht.count,Bt=lt(ct.start,S.width,4),Wt=lt(ht.start,S.width,4);ct.start<=Ft+1&&Bt===Wt&&lt(ct.start+ct.count-1,S.width,4)===Bt?ht.count=Math.max(ht.count,ct.start+ct.count-ht.start):(++mt,ut[mt]=ct)}ut.length=mt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),zt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,ht=ut.length;P<ht;P++){let ct=ut[P],Ft=Math.floor(ct.start/4),Bt=Math.ceil(ct.count/4),Wt=Ft%S.width,J=Math.floor(Ft/S.width),Dt=Bt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,J),e.texSubImage2D(i.TEXTURE_2D,0,Wt,J,Dt,bt,V,$,S.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function Pt(D,S,V){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let rt=ft(D,S),ut=S.source;e.bindTexture($,D.__webglTexture,i.TEXTURE0+V);let mt=n.get(ut);if(ut.version!==mt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let bt=Se.getPrimaries(Se.workingColorSpace),Gt=S.colorSpace===Wi?null:Se.getPrimaries(S.colorSpace),Ot=S.colorSpace===Wi||bt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let dt=M(S.image,!1,s.maxTextureSize);dt=Mt(S,dt);let zt=r.convert(S.format,S.colorSpace),P=r.convert(S.type),ht=E(S.internalFormat,zt,P,S.normalized,S.colorSpace,S.isVideoTexture);_t($,S);let ct,Ft=S.mipmaps,Bt=S.isVideoTexture!==!0,Wt=mt.__version===void 0||rt===!0,J=ut.dataReady,Dt=w(S,dt);if(S.isDepthTexture)ht=g(S.format===Hi,S.type),Wt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,ht,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,ht,dt.width,dt.height,0,zt,P,null));else if(S.isDataTexture)if(Ft.length>0){Bt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Dt,ht,Ft[0].width,Ft[0].height);for(let bt=0,Gt=Ft.length;bt<Gt;bt++)ct=Ft[bt],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,zt,P,ct.data):e.texImage2D(i.TEXTURE_2D,bt,ht,ct.width,ct.height,0,zt,P,ct.data);S.generateMipmaps=!1}else Bt?(Wt&&e.texStorage2D(i.TEXTURE_2D,Dt,ht,dt.width,dt.height),J&&At(S,dt,zt,P)):e.texImage2D(i.TEXTURE_2D,0,ht,dt.width,dt.height,0,zt,P,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,ht,Ft[0].width,Ft[0].height,dt.depth);for(let bt=0,Gt=Ft.length;bt<Gt;bt++)if(ct=Ft[bt],S.format!==ri)if(zt!==null)if(Bt){if(J)if(S.layerUpdates.size>0){let Ot=Ru(ct.width,ct.height,S.format,S.type);for(let Lt of S.layerUpdates){let oe=ct.data.subarray(Lt*Ot/ct.data.BYTES_PER_ELEMENT,(Lt+1)*Ot/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Lt,ct.width,ct.height,1,zt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,dt.depth,zt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,ht,ct.width,ct.height,dt.depth,0,ct.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ct.width,ct.height,dt.depth,zt,P,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,ht,ct.width,ct.height,dt.depth,0,zt,P,ct.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Bt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Dt,ht,Ft[0].width,Ft[0].height);for(let bt=0,Gt=Ft.length;bt<Gt;bt++)ct=Ft[bt],S.format!==ri?zt!==null?Bt?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,zt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,ht,ct.width,ct.height,0,ct.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ct.width,ct.height,zt,P,ct.data):e.texImage2D(i.TEXTURE_2D,bt,ht,ct.width,ct.height,0,zt,P,ct.data)}else if(S.isDataArrayTexture)if(Bt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,ht,dt.width,dt.height,dt.depth),J)if(S.layerUpdates.size>0){let bt=Ru(dt.width,dt.height,S.format,S.type);for(let Gt of S.layerUpdates){let Ot=dt.data.subarray(Gt*bt/dt.data.BYTES_PER_ELEMENT,(Gt+1)*bt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,dt.width,dt.height,1,zt,P,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,zt,P,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,dt.width,dt.height,dt.depth,0,zt,P,dt.data);else if(S.isData3DTexture)Bt?(Wt&&e.texStorage3D(i.TEXTURE_3D,Dt,ht,dt.width,dt.height,dt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,zt,P,dt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,dt.width,dt.height,dt.depth,0,zt,P,dt.data);else if(S.isFramebufferTexture){if(Wt)if(Bt)e.texStorage2D(i.TEXTURE_2D,Dt,ht,dt.width,dt.height);else{let bt=dt.width,Gt=dt.height;for(let Ot=0;Ot<Dt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,ht,bt,Gt,0,zt,P,null),bt>>=1,Gt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),dt.parentNode!==bt){bt.appendChild(dt),u.add(S),bt.onpaint=Gt=>{let Ot=Gt.changedElements;for(let Lt of u)Ot.includes(Lt.image)&&(Lt.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,dt);else{let Ot=i.RGBA,Lt=i.RGBA,oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,Lt,oe,dt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Bt&&Wt){let bt=ot(Ft[0]);e.texStorage2D(i.TEXTURE_2D,Dt,ht,bt.width,bt.height)}for(let bt=0,Gt=Ft.length;bt<Gt;bt++)ct=Ft[bt],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,zt,P,ct):e.texImage2D(i.TEXTURE_2D,bt,ht,zt,P,ct);S.generateMipmaps=!1}else if(Bt){if(Wt){let bt=ot(dt);e.texStorage2D(i.TEXTURE_2D,Dt,ht,bt.width,bt.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,P,dt)}else e.texImage2D(i.TEXTURE_2D,0,ht,zt,P,dt);v(S)&&S.mipmapsAutoUpdate===!0&&_($),mt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Tt(D,S,V){if(S.image.length!==6)return;let $=ft(D,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+V);let ut=n.get(rt);if(rt.version!==ut.__version||$===!0){e.activeTexture(i.TEXTURE0+V);let mt=Se.getPrimaries(Se.workingColorSpace),at=S.colorSpace===Wi?null:Se.getPrimaries(S.colorSpace),dt=S.colorSpace===Wi||mt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let zt=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let Lt=0;Lt<6;Lt++)!zt&&!P?ht[Lt]=M(S.image[Lt],!0,s.maxCubemapSize):ht[Lt]=P?S.image[Lt].image:S.image[Lt],ht[Lt]=Mt(S,ht[Lt]);let ct=ht[0],Ft=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Wt=E(S.internalFormat,Ft,Bt,S.normalized,S.colorSpace),J=S.isVideoTexture!==!0,Dt=ut.__version===void 0||$===!0,bt=rt.dataReady,Gt=w(S,ct);_t(i.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(Wt=g(S.format===Hi,S.type),Dt)if(J)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,ct.width,ct.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Wt,ct.width,ct.height,0,Ft,Bt,null)}else if(zt){J&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Wt,ct.width,ct.height);for(let Lt=0;Lt<6;Lt++){Ot=ht[Lt].mipmaps;for(let oe=0;oe<Ot.length;oe++){let Fe=Ot[oe];S.format!==ri?Ft!==null?J?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,0,0,Fe.width,Fe.height,Ft,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,Wt,Fe.width,Fe.height,0,Fe.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,0,0,Fe.width,Fe.height,Ft,Bt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,Wt,Fe.width,Fe.height,0,Ft,Bt,Fe.data)}}}else{if(Ot=S.mipmaps,J&&Dt){Ot.length>0&&Gt++;let Lt=ot(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Wt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(P){J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ht[Lt].width,ht[Lt].height,Ft,Bt,ht[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Wt,ht[Lt].width,ht[Lt].height,0,Ft,Bt,ht[Lt].data);for(let oe=0;oe<Ot.length;oe++){let jn=Ot[oe].image[Lt].image;J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,0,0,jn.width,jn.height,Ft,Bt,jn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,Wt,jn.width,jn.height,0,Ft,Bt,jn.data)}}else{J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ft,Bt,ht[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Wt,Ft,Bt,ht[Lt]);for(let oe=0;oe<Ot.length;oe++){let Fe=Ot[oe];J?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,0,0,Ft,Bt,Fe.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,Wt,Ft,Bt,Fe.image[Lt])}}}v(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ut.__version=rt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Ct(D,S,V,$,rt,ut){let mt=r.convert(V.format,V.colorSpace),at=r.convert(V.type),dt=E(V.internalFormat,mt,at,V.normalized,V.colorSpace),zt=n.get(S),P=n.get(V);if(P.__renderTarget=S,!zt.__hasExternalTextures){let ht=Math.max(1,S.width>>ut),ct=Math.max(1,S.height>>ut);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,ut,dt,ht,ct,S.depth,0,mt,at,null):e.texImage2D(rt,ut,dt,ht,ct,0,mt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,P.__webglTexture,0,ce(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,P.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let $=S.depthTexture,rt=$&&$.isDepthTexture?$.type:null,ut=g(S.stencilBuffer,rt),mt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),ut,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,D)}else{let $=S.textures;for(let rt=0;rt<$.length;rt++){let ut=$[rt],mt=r.convert(ut.format,ut.colorSpace),at=r.convert(ut.type),dt=E(ut.internalFormat,mt,at,ut.normalized,ut.colorSpace);B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(S),dt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(S),dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(D,S,V){let $=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let ut=$?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||ut.width!==S.width||ut.height!==S.height)&&(ut.width=S.width,ut.height=S.height,S.depthTexture.needsUpdate=!0),$?K(S.depthTexture,0):N(S.depthTexture,0);let mt=rt.__webglTexture,at=ce(S),dt=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,zt=S.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,dt,mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,zt,dt,mt,0);else if(S.depthTexture.format===Hi)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,zt,dt,mt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,zt,dt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(D){let S=n.get(D),V=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=$}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let $=0;$<6;$++)Rt(S.__webglFramebuffer[$],D,$);else D.texture.mipmaps.length>0?Rt(S.__webglFramebuffer[0],D,0):Rt(S.__webglFramebuffer,D,0);else if(V){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),j(S.__webglDepthbuffer[$],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),j(S.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(D,S,V){let $=n.get(D);S!==void 0&&Ct($.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&kt(D)}function jt(D){let S=D.texture,V=n.get(D),$=n.get(S);D.addEventListener("dispose",C),R(D);let rt=D.textures,ut=D.isWebGLCubeRenderTarget===!0,mt=rt.length>1;if(mt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),ut){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let dt=0;dt<S.mipmaps.length;dt++)V.__webglFramebuffer[at][dt]=i.createFramebuffer()}else V.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)V.__webglFramebuffer[at]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(mt)for(let at=0,dt=rt.length;at<dt;at++){let zt=n.get(rt[at]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&B(D)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<rt.length;at++){let dt=rt[at];V.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[at]);let zt=r.convert(dt.format,dt.colorSpace),P=r.convert(dt.type),ht=E(dt.internalFormat,zt,P,dt.normalized,dt.colorSpace,D.isXRRenderTarget===!0),ct=ce(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ht,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,V.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),j(V.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),_t(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)Ct(V.__webglFramebuffer[at][dt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else Ct(V.__webglFramebuffer[at],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let at=0,dt=rt.length;at<dt;at++){let zt=rt[at],P=n.get(zt),ht=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,P.__webglTexture),_t(ht,zt),Ct(V.__webglFramebuffer,D,zt,i.COLOR_ATTACHMENT0+at,ht,0),v(zt)&&_(ht)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(at=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),_t(at,S),S.mipmaps.length>0)for(let dt=0;dt<S.mipmaps.length;dt++)Ct(V.__webglFramebuffer[dt],D,S,i.COLOR_ATTACHMENT0,at,dt);else Ct(V.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,at,0);v(S)?_(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&kt(D)}function it(D){let S=D.textures;for(let V=0,$=S.length;V<$;V++){let rt=S[V];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let ut=b(D),mt=n.get(rt).__webglTexture;e.bindTexture(ut,mt),_(ut),e.unbindTexture()}}}let ue=[];function te(D){if(D.samples>0){if(B(D)===!1){let S=D.textures,V=D.width,$=D.height,rt=i.COLOR_BUFFER_BIT,ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(D),at=S.length>1;if(at)for(let zt=0;zt<S.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let zt=0;zt<S.length;zt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[zt]);let P=n.get(S[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,rt,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+zt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ue.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let zt=0;zt<S.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[zt]);let P=n.get(S[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ce(D){return Math.min(s.maxSamples,D.samples)}function B(D){let S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(D){let S=o.render.frame;c.get(D)!==S&&(c.set(D,S),D.update())}function Mt(D,S){let V=D.colorSpace,$=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||V!==bo&&V!==Wi&&(Se.getTransfer(V)===Ne?($!==ri||rt!==Un)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",V)),S}function ot(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=et,this.getTextureUnits=q,this.setTextureUnits=X,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=nt,this.setTextureCube=K,this.rebindTextures=Yt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=B,this.dispose=O}function BM(i,t){function e(n,s=Wi){let r,o=Se.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fu)return i.BYTE;if(n===pu)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===yu)return i.RGB;if(n===ri)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===pa||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===Mc||n===bc||n===vc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===Lc||n===ma||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:OM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,f=null,y=typeof XRWebGLBinding<"u",x=new Lu,m={},M=e.getContextAttributes(),v=null,_=null,b=[],E=[],g=new Ht,w=null,R=null,T=new yn;T.viewport=new Ge;let F=new yn;F.viewport=new Ge;let C=[T,F],z=new Ql,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let N=b[Q];return N===void 0&&(N=new xr,b[Q]=N),N.getTargetRaySpace()},this.getControllerGrip=function(Q){let N=b[Q];return N===void 0&&(N=new xr,b[Q]=N),N.getGripSpace()},this.getHand=function(Q){let N=b[Q];return N===void 0&&(N=new xr,b[Q]=N),N.getHandSpace()};function k(Q){let N=E.indexOf(Q.inputSource);if(N===-1)return;let U=b[N];U!==void 0&&(U.update(Q.inputSource,Q.frame,h||o),U.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let Q=0;Q<b.length;Q++){let N=E[Q];N!==null&&(E[Q]=null,b[Q].disconnect(N))}A=null,O=null,x.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(v),p=null,d=null,u=null,s=null,_=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,nt=null,K=null;M.depth&&(K=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=M.stencil?Hi:ki,nt=M.stencil?ks:si);let tt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Qe(d.textureWidth,d.textureHeight,{format:ri,type:Un,depthTexture:new Li(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let U={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,U),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Qe(p.framebufferWidth,p.framebufferHeight,{format:ri,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Q){for(let N=0;N<Q.removed.length;N++){let U=Q.removed[N],nt=E.indexOf(U);nt>=0&&(E[nt]=null,b[nt].disconnect(U))}for(let N=0;N<Q.added.length;N++){let U=Q.added[N],nt=E.indexOf(U);if(nt===-1){for(let tt=0;tt<b.length;tt++)if(tt>=E.length){E.push(U),nt=tt;break}else if(E[tt]===null){E[tt]=U,nt=tt;break}if(nt===-1)break}let K=b[nt];K&&K.connect(U)}}function Y(Q,N){N===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(N.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let N=Q.near,U=Q.far;x.texture!==null&&(x.depthNear>0&&(N=x.depthNear),x.depthFar>0&&(U=x.depthFar)),z.near=F.near=T.near=N,z.far=F.far=T.far=U,(A!==z.near||O!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),A=z.near,O=z.far),z.layers.mask=Q.layers.mask|6,T.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;let nt=Q.parent,K=z.cameras;Y(z,nt);for(let tt=0;tt<K.length;tt++)Y(K[tt],nt);z.projectionMatrix.copy(T.projectionMatrix),z.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),et(Q,z,nt)};function et(Q,N,U){U===null?Q.matrix.copy(N.matrixWorld):(Q.matrix.copy(U.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(N.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(N.projectionMatrix),Q.projectionMatrixInverse.copy(N.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Tl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(Q){return m[Q]};let q=null;function X(Q,N){if(c=N.getViewerPose(h||o),f=N,c!==null){let U=c.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let nt=!1;U.length!==z.cameras.length&&(z.cameras.length=0,nt=!0);for(let gt=0;gt<U.length;gt++){let _t=U[gt],ft=null;if(p!==null)ft=p.getViewport(_t);else{let At=u.getViewSubImage(d,_t);ft=At.viewport,gt===0&&(t.setRenderTargetTextures(_,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(_))}let lt=C[gt];lt===void 0&&(lt=new yn,lt.layers.enable(gt),lt.viewport=new Ge,C[gt]=lt),lt.matrix.fromArray(_t.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(_t.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ft.x,ft.y,ft.width,ft.height),gt===0&&(z.matrix.copy(lt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),nt===!0&&z.cameras.push(lt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let gt=u.getDepthInformation(U[0]);gt&&gt.isValid&&gt.texture&&x.init(gt,s.renderState)}if(K&&K.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let gt=0;gt<U.length;gt++){let _t=U[gt].camera;if(_t){let ft=m[_t];ft||(ft=new Lo,m[_t]=ft);let lt=u.getCameraImage(_t);ft.sourceTexture=lt}}}}for(let U=0;U<b.length;U++){let nt=E[U],K=b[U];nt!==null&&K!==void 0&&K.update(nt,N,h||o)}q&&q(Q,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),f=null}let Z=new Up;Z.setAnimationLoop(X),this.setAnimationLoop=function(Q){q=Q},this.dispose=function(){}}},zM=new re,Hp=new ge;Hp.set(-1,0,0,0,1,0,0,0,1);function GM(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Eu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,v,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),f(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),y(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,M,v):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ze&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ze&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,_=M.envMapRotation;v&&(x.envMap.value=v,x.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hp),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,v){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=v*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function f(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={};function o(M,v){let _=v.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,v){let _=s[M.id];_===void 0&&(f(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",x));let b=v.program;n.updateUBOMapping(M,b);let E=t.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function l(M){let v=i.createBuffer(),_=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function h(M){let v=s[M.id],_=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,g=_.length;E<g;E++){let w=_[E];if(Array.isArray(w))for(let R=0,T=w.length;R<T;R++)c(w[R],E,R,b);else c(w,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,v,_,b){if(d(M,v,_,b)===!0){let E=M.__offset,g=M.value;if(Array.isArray(g)){let w=0;for(let R=0;R<g.length;R++){let T=g[R],F=y(T,!0);u(T,M.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function u(M,v,_){typeof M=="number"||typeof M=="boolean"?v[_]=M:M.isMatrix3?(v[_]=M.elements[0],v[_+1]=M.elements[1],v[_+2]=M.elements[2],v[_+3]=0,v[_+4]=M.elements[3],v[_+5]=M.elements[4],v[_+6]=M.elements[5],v[_+7]=0,v[_+8]=M.elements[6],v[_+9]=M.elements[7],v[_+10]=M.elements[8],v[_+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-_),_):M.toArray(v,_)}function d(M,v,_,b){let E=M.value,g=v+"_"+_;if(Array.isArray(E)){b[g]===void 0&&(b[g]=[]);let w=b[g],R=!1;for(let T=0;T<E.length;T++)p(E[T],w,T)===!0&&(R=!0);return R}return p(E,b,g)}function p(M,v,_){if(v[_]===void 0)return typeof M=="number"||typeof M=="boolean"?v[_]=M:ArrayBuffer.isView(M)?v[_]=M.slice():v[_]=M.clone(),!0;{let b=v[_];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return v[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function f(M){let v=M.uniforms,_=0,b=16;for(let g=0,w=v.length;g<w;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let T=0,F=R.length;T<F;T++){let C=R[T],z=Array.isArray(C.value)?C.value:[C.value],A=Array.isArray(v[g])||Array.isArray(C.value),O=_;for(let H=0,G=z.length;H<G;H++){let Y=z[H],et=y(Y,A),q=_%b,X=q%et.boundary,Z=q+X;_+=X,Z!==0&&b-Z<et.storage&&(_+=b-Z),H===0&&(O=_),_+=et.storage}let k=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new k((_-O)/Float32Array.BYTES_PER_ELEMENT),C.__offset=O}}let E=_%b;return E>0&&(_+=b-E),M.__size=_,M.__cache={},this}function y(M,v){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(M){let v=M.target;v.removeEventListener("dispose",x),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var WM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function ZM(){return yi===null&&(yi=new No(WM,16,16,hs,nn),yi.name="DFG_LUT",yi.minFilter=An,yi.magFilter=An,yi.wrapS=pi,yi.wrapT=pi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Gc=class{constructor(t={}){let{canvas:e=Qf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Un}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let y=p,x=new Set([lc,ac,oc]),m=new Set([Un,si,Ir,ks,ic,sc]),M=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,E=null,g=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,F=!1,C=null,z=null,A=null,O=null;this._outputColorSpace=an;let k=0,H=0,G=null,Y=-1,et=null,q=new Ge,X=new Ge,Z=null,Q=new Vt(0),N=0,U=e.width,nt=e.height,K=1,tt=null,pt=null,gt=new Ge(0,0,U,nt),_t=new Ge(0,0,U,nt),ft=!1,lt=new is,At=new Pl,Pt=!1,Tt=!1,Ct=new re,j=new W,Rt=new Ge,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function jt(){return G===null?K:1}let it=n;function ue(L,st){return e.getContext(L,st)}let te,ce,B,It,Mt,ot,D,S,V,$,rt,ut,mt,at,dt,zt,P,ht,ct,Ft,Bt,Wt,J;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),it===null){let st="webgl2";if(it=ue(st,L),it===null)throw ue(st)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(L){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),de("WebGLRenderer: "+L.message),L}function Dt(){te=new n1(it),te.init(),Bt=new BM(it,te),ce=new Z_(it,te,t,Bt),B=new kM(it,te),ce.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),z=it.createFramebuffer(),A=it.createFramebuffer(),O=it.createFramebuffer(),It=new r1(it),Mt=new vM,ot=new LM(it,te,B,Mt,ce,Bt,It),D=new e1(T),S=new ax(it),Wt=new H_(it,S),V=new i1(it,S,It,Wt),$=new a1(it,V,S,Wt,It),ht=new o1(it,ce,ot),dt=new Y_(Mt),rt=new bM(T,D,te,ce,Wt,dt),ut=new GM(T,Mt),mt=new wM,at=new IM(te),P=new G_(T,D,B,$,f,l),zt=new DM(T,$,ce),J=new HM(it,It,ce,B),ct=new W_(it,te,It),Ft=new s1(it,te,It),It.programs=rt.programs,T.capabilities=ce,T.extensions=te,T.properties=Mt,T.renderLists=mt,T.shadowMap=zt,T.state=B,T.info=It}y!==Un&&(R=new c1(y,e.width,e.height,a,s,r));let bt=new Bu(T,it);this.xr=bt,this.getContext=function(){return it},this.getContextAttributes=function(){return it.getContextAttributes()},this.forceContextLoss=function(){let L=te.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=te.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(L){L!==void 0&&(K=L,this.setSize(U,nt,!1))},this.getSize=function(L){return L.set(U,nt)},this.setSize=function(L,st,Et=!0){if(bt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,nt=st,e.width=Math.floor(L*K),e.height=Math.floor(st*K),Et===!0&&(e.style.width=L+"px",e.style.height=st+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,st)},this.getDrawingBufferSize=function(L){return L.set(U*K,nt*K).floor()},this.setDrawingBufferSize=function(L,st,Et){U=L,nt=st,K=Et,e.width=Math.floor(L*Et),e.height=Math.floor(st*Et),this.setViewport(0,0,L,st)},this.setEffects=function(L){if(y===Un){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let st=0;st<L.length;st++)if(L[st].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(gt)},this.setViewport=function(L,st,Et,xt){L.isVector4?gt.set(L.x,L.y,L.z,L.w):gt.set(L,st,Et,xt),B.viewport(q.copy(gt).multiplyScalar(jt()).round())},this.getScissor=function(L){return L.copy(_t)},this.setScissor=function(L,st,Et,xt){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,st,Et,xt),B.scissor(X.copy(_t).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(L){B.setScissorTest(ft=L)},this.setOpaqueSort=function(L){tt=L},this.setTransparentSort=function(L){pt=L},this.getClearColor=function(L){return L.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(L=!0,st=!0,Et=!0){let xt=0;if(L){let yt=!1;if(G!==null){let Xt=G.texture.format;yt=x.has(Xt)}if(yt){let Xt=G.texture.type,ne=m.has(Xt),Jt=P.getClearColor(),Qt=P.getClearAlpha(),se=Jt.r,pe=Jt.g,ve=Jt.b;ne?(M[0]=se,M[1]=pe,M[2]=ve,M[3]=Qt,it.clearBufferuiv(it.COLOR,0,M)):(v[0]=se,v[1]=pe,v[2]=ve,v[3]=Qt,it.clearBufferiv(it.COLOR,0,v))}else xt|=it.COLOR_BUFFER_BIT}st&&(xt|=it.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Et&&(xt|=it.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xt!==0&&it.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),P.dispose(),mt.dispose(),at.dispose(),ot.dispose(),Mt.dispose(),D.dispose(),$.dispose(),V.dispose(),Wt.dispose(),J.dispose(),rt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Zs),bt.removeEventListener("sessionend",to),qn.stop()};function Gt(L){L.preventDefault(),wo("WebGLRenderer: Context Lost."),F=!0}function Ot(){wo("WebGLRenderer: Context Restored."),F=!1;let L=It.autoReset,st=zt.enabled,Et=zt.autoUpdate,xt=zt.needsUpdate,yt=zt.type;Dt(),It.autoReset=L,zt.enabled=st,zt.autoUpdate=Et,zt.needsUpdate=xt,zt.type=yt}function Lt(L){de("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){let st=L.target;st.removeEventListener("dispose",oe),Fe(st)}function Fe(L){jn(L),Mt.remove(L)}function jn(L){let st=Mt.get(L).programs;st!==void 0&&(st.forEach(function(Et){rt.releaseProgram(Et)}),L.isShaderMaterial&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,st,Et,xt,yt,Xt){st===null&&(st=kt);let ne=yt.isMesh&&yt.matrixWorld.determinantAffine()<0,Jt=La(L,st,Et,xt,yt);B.setMaterial(xt,ne);let Qt=Et.index,se=1;if(xt.wireframe===!0){if(Qt=V.getWireframeAttribute(Et),Qt===void 0)return;se=2}let pe=Et.drawRange,ve=Et.attributes.position,ee=pe.start*se,I=(pe.start+pe.count)*se;Xt!==null&&(ee=Math.max(ee,Xt.start*se),I=Math.min(I,(Xt.start+Xt.count)*se)),Qt!==null?(ee=Math.max(ee,0),I=Math.min(I,Qt.count)):ve!=null&&(ee=Math.max(ee,0),I=Math.min(I,ve.count));let vt=I-ee;if(vt<0||vt===1/0)return;Wt.setup(yt,xt,Jt,Et,Qt);let Ut,St=ct;if(Qt!==null&&(Ut=S.get(Qt),St=Ft,St.setIndex(Ut)),yt.isMesh)xt.wireframe===!0?(B.setLineWidth(xt.wireframeLinewidth*jt()),St.setMode(it.LINES)):St.setMode(it.TRIANGLES);else if(yt.isLine){let Zt=xt.linewidth;Zt===void 0&&(Zt=1),B.setLineWidth(Zt*jt()),yt.isLineSegments?St.setMode(it.LINES):yt.isLineLoop?St.setMode(it.LINE_LOOP):St.setMode(it.LINE_STRIP)}else yt.isPoints?St.setMode(it.POINTS):yt.isSprite&&St.setMode(it.TRIANGLES);if(yt.isBatchedMesh)if(te.get("WEBGL_multi_draw"))St.renderMultiDraw(yt._multiDrawStarts,yt._multiDrawCounts,yt._multiDrawCount);else{let Zt=yt._multiDrawStarts,wt=yt._multiDrawCounts,qt=yt._multiDrawCount,le=Qt?S.get(Qt).bytesPerElement:1,Ae=Mt.get(xt).currentProgram.getUniforms();for(let me=0;me<qt;me++)Ae.setValue(it,"_gl_DrawID",me),St.render(Zt[me]/le,wt[me])}else if(yt.isInstancedMesh)St.renderInstances(ee,vt,yt.count);else if(Et.isInstancedBufferGeometry){let Zt=Et._maxInstanceCount!==void 0?Et._maxInstanceCount:1/0,wt=Math.min(Et.instanceCount,Zt);St.renderInstances(ee,vt,wt)}else St.render(ee,vt)};function Qr(L,st,Et,xt){C!==null&&L.isNodeMaterial&&C.setObject(xt,L),Pt===!0&&dt.setState(L,Et,!1),L.transparent===!0&&L.side===Ce&&L.forceSinglePass===!1?(L.side=Ze,L.needsUpdate=!0,di(L,st,xt),L.side=cs,L.needsUpdate=!0,di(L,st,xt),L.side=Ce):di(L,st,xt)}this.compile=function(L,st,Et=null){Et===null&&(Et=L),C!==null&&C.renderStart(L,st,Et),E=at.get(Et),E.init(st),w.push(E),Et.traverseVisible(function(yt){yt.isLight&&yt.layers.test(st.layers)&&(E.pushLight(yt),yt.castShadow&&E.pushShadow(yt))}),L!==Et&&L.traverseVisible(function(yt){yt.isLight&&yt.layers.test(st.layers)&&(E.pushLight(yt),yt.castShadow&&E.pushShadow(yt))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),Tt=this.localClippingEnabled,Pt=dt.init(this.clippingPlanes,Tt),Pt===!0&&dt.setGlobalState(this.clippingPlanes,st),C!==null&&zt.render(E.state.shadowsArray,Et,st);let xt=new Set;return L.traverse(function(yt){if(!(yt.isMesh||yt.isPoints||yt.isLine||yt.isSprite))return;let Xt=yt.material;if(Xt)if(Array.isArray(Xt))for(let ne=0;ne<Xt.length;ne++){let Jt=Xt[ne];Qr(Jt,Et,st,yt),xt.add(Jt)}else Qr(Xt,Et,st,yt),xt.add(Xt)}),E=w.pop(),C!==null&&C.renderEnd(),xt},this.compileAsync=function(L,st,Et=null){let xt=this.compile(L,st,Et);return new Promise(yt=>{function Xt(){if(xt.forEach(function(ne){let Qt=Mt.get(ne).currentProgram;(Qt===void 0||Qt.isReady())&&xt.delete(ne)}),xt.size===0){yt(L);return}setTimeout(Xt,10)}te.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let $r=null;function Kr(L){$r&&$r(L)}function Zs(){qn.stop()}function to(){qn.start()}let qn=new Up;qn.setAnimationLoop(Kr),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(L){$r=L,bt.setAnimationLoop(L),L===null?qn.stop():qn.start()},bt.addEventListener("sessionstart",Zs),bt.addEventListener("sessionend",to),this.render=function(L,st){if(st!==void 0&&st.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;C!==null&&C.renderStart(L,st);let Et=bt.enabled===!0&&bt.isPresenting===!0,xt=R!==null&&(G===null||Et)&&R.begin(T,G);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(st),st=bt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,st,G),E=at.get(L,w.length),E.init(st),E.state.textureUnits=ot.getTextureUnits(),w.push(E),Ct.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),st.isArrayCamera?At.setFromArrayCamera(st):lt.setFromProjectionMatrix(Ct,Hn,st.reversedDepth),Tt=this.localClippingEnabled,Pt=dt.init(this.clippingPlanes,Tt),b=mt.get(L,g.length),b.init(),g.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let ne=T.xr.getDepthSensingMesh();ne!==null&&zn(ne,st,-1/0,T.sortObjects)}zn(L,st,0,T.sortObjects),b.finish(),C!==null&&C.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(tt,pt),Yt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Yt&&P.addToRenderList(b,L),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&dt.beginShadows();let yt=E.state.shadowsArray;if(zt.render(yt,L,st),Pt===!0&&dt.endShadows(),(xt&&R.hasRenderPass())===!1){let ne=b.opaque,Jt=b.transmissive;if(E.setupLights(),st.isArrayCamera){let Qt=st.cameras;if(Jt.length>0)for(let se=0,pe=Qt.length;se<pe;se++){let ve=Qt[se];Ys(ne,Jt,L,ve)}Yt&&P.render(L);for(let se=0,pe=Qt.length;se<pe;se++){let ve=Qt[se];Ei(b,L,ve,ve.viewport)}}else Jt.length>0&&Ys(ne,Jt,L,st),Yt&&P.render(L),Ei(b,L,st)}G!==null&&H===0&&(ot.updateMultisampleRenderTarget(G),ot.updateRenderTargetMipmap(G)),xt&&R.end(T),L.isScene===!0&&L.onAfterRender(T,L,st),Wt.resetDefaultState(),Y=-1,et=null,w.pop(),w.length>0?(E=w[w.length-1],ot.setTextureUnits(E.state.textureUnits),Pt===!0&&dt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,C!==null&&C.renderEnd()};function zn(L,st,Et,xt){if(L.visible===!1)return;if(L.layers.test(st.layers)){if(L.isGroup)Et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(st);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){let ne=st.isArrayCamera?At:lt;if(!L.frustumCulled||L.intersectsFrustum(ne)){xt&&Rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ct);let Jt=$.update(L),Qt=L.material;Qt.visible&&b.push(L,Jt,Qt,Et,Rt.z,null,st)}}else if(L.isMesh||L.isLine||L.isPoints){let ne=st.isArrayCamera?At:lt;if(!L.frustumCulled||L.intersectsFrustum(ne)){let Jt=$.update(L),Qt=L.material;if(xt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Rt.copy(L.boundingSphere.center)):(Jt.boundingSphere===null&&Jt.computeBoundingSphere(),Rt.copy(Jt.boundingSphere.center)),Rt.applyMatrix4(L.matrixWorld).applyMatrix4(Ct)),Array.isArray(Qt)){let se=Jt.groups;for(let pe=0,ve=se.length;pe<ve;pe++){let ee=se[pe],I=Qt[ee.materialIndex];I&&I.visible&&b.push(L,Jt,I,Et,Rt.z,ee,st)}}else Qt.visible&&b.push(L,Jt,Qt,Et,Rt.z,null,st)}}}let Xt=L.children;for(let ne=0,Jt=Xt.length;ne<Jt;ne++)zn(Xt[ne],st,Et,xt)}function Ei(L,st,Et,xt){let{opaque:yt,transmissive:Xt,transparent:ne}=L;E.setupLightsView(Et),Pt===!0&&dt.setGlobalState(T.clippingPlanes,Et),xt&&B.viewport(q.copy(xt)),yt.length>0&&qe(yt,st,Et),Xt.length>0&&qe(Xt,st,Et),ne.length>0&&qe(ne,st,Et),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Ys(L,st,Et,xt){if((Et.isScene===!0?Et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[xt.id]===void 0){let ee=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[xt.id]=new Qe(1,1,{generateMipmaps:!0,type:ee?nn:Un,minFilter:Gi,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Xt=E.state.transmissionRenderTarget[xt.id],ne=xt.viewport||q;Xt.setSize(ne.z*T.transmissionResolutionScale,ne.w*T.transmissionResolutionScale);let Jt=T.getRenderTarget(),Qt=T.getActiveCubeFace(),se=T.getActiveMipmapLevel();T.setRenderTarget(Xt),T.getClearColor(Q),N=T.getClearAlpha(),N<1&&T.setClearColor(16777215,.5),T.clear(),Yt&&P.render(Et);let pe=T.toneMapping;T.toneMapping=xi;let ve=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),E.setupLightsView(xt),Pt===!0&&dt.setGlobalState(T.clippingPlanes,xt),qe(L,Et,xt),ot.updateMultisampleRenderTarget(Xt),ot.updateRenderTargetMipmap(Xt),te.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let I=0,vt=st.length;I<vt;I++){let Ut=st[I],{object:St,geometry:Zt,material:wt,group:qt}=Ut;if(wt.side===Ce&&St.layers.test(xt.layers)){let le=wt.side;wt.side=Ze,wt.needsUpdate=!0,Xs(St,Et,xt,Zt,wt,qt),wt.side=le,wt.needsUpdate=!0,ee=!0}}ee===!0&&(ot.updateMultisampleRenderTarget(Xt),ot.updateRenderTargetMipmap(Xt))}T.setRenderTarget(Jt,Qt,se),T.setClearColor(Q,N),ve!==void 0&&(xt.viewport=ve),T.toneMapping=pe}function qe(L,st,Et){let xt=st.isScene===!0?st.overrideMaterial:null;for(let yt=0,Xt=L.length;yt<Xt;yt++){let ne=L[yt],{object:Jt,geometry:Qt,group:se}=ne,pe=ne.material;pe.allowOverride===!0&&xt!==null&&(pe=xt),Jt.layers.test(Et.layers)&&Xs(Jt,st,Et,Qt,pe,se)}}function Xs(L,st,Et,xt,yt,Xt){C!==null&&yt.isNodeMaterial&&C.setObject(L,yt),L.onBeforeRender(T,st,Et,xt,yt,Xt),L.modelViewMatrix.multiplyMatrices(Et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),yt.onBeforeRender(T,st,Et,xt,L,Xt),yt.transparent===!0&&yt.side===Ce&&yt.forceSinglePass===!1?(yt.side=Ze,yt.needsUpdate=!0,T.renderBufferDirect(Et,st,xt,yt,L,Xt),yt.side=cs,yt.needsUpdate=!0,T.renderBufferDirect(Et,st,xt,yt,L,Xt),yt.side=Ce):T.renderBufferDirect(Et,st,xt,yt,L,Xt),L.onAfterRender(T,st,Et,xt,yt,Xt)}function ys(L){let st=0;for(let Et of L)Et.texture!==null&&st++;return st}function di(L,st,Et){st.isScene!==!0&&(st=kt);let xt=Mt.get(L),yt=E.state.lights,Xt=E.state.shadowsArray,ne=yt.state.version,Jt=rt.getParameters(L,yt.state,Xt,st,Et,E.state.lightProbeGridArray),Qt=rt.getProgramCacheKey(Jt),se=xt.programs;xt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?st.environment:null,xt.fog=st.fog;let pe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;xt.envMap=D.get(L.envMap||xt.environment,pe),xt.envMapRotation=xt.environment!==null&&L.envMap===null?st.environmentRotation:L.envMapRotation,se===void 0&&(L.addEventListener("dispose",oe),se=new Map,xt.programs=se,xt.programVariants=new Map);let ve=se.get(Qt);if(ve!==void 0){if(xt.currentProgram===ve&&xt.lightsStateVersion===ne)return ka(L,Jt),ve}else Jt.uniforms=rt.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,Et,Jt),L.onBeforeCompile(Jt,T),ve=rt.acquireProgram(Jt,Qt),se.set(Qt,ve),xt.uniforms=Jt.uniforms;let ee=xt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ee.clippingPlanes=dt.uniform),ka(L,Jt),xt.needsLights=Ai(L),xt.lightsStateVersion=ne,xt.needsLights&&(ee.ambientLightColor.value=yt.state.ambient,ee.lightProbe.value=yt.state.probe,ee.sunLights.value=yt.state.sun,ee.sunLightShadows.value=yt.state.sunShadow,ee.directionalLights.value=yt.state.directional,ee.directionalLightShadows.value=yt.state.directionalShadow,ee.spotLights.value=yt.state.spot,ee.spotLightShadows.value=yt.state.spotShadow,ee.rectAreaLights.value=yt.state.rectArea,ee.ltc_1.value=yt.state.rectAreaLTC1,ee.ltc_2.value=yt.state.rectAreaLTC2,ee.pointLights.value=yt.state.point,ee.pointLightShadows.value=yt.state.pointShadow,ee.hemisphereLights.value=yt.state.hemi,ee.sunShadowMatrix.value=yt.state.sunShadowMatrix,ee.sunShadowCascade.value=yt.state.sunShadowCascade,ee.directionalShadowMatrix.value=yt.state.directionalShadowMatrix,ee.spotLightMatrix.value=yt.state.spotLightMatrix,ee.spotLightMap.value=yt.state.spotLightMap,ee.pointShadowMatrix.value=yt.state.pointShadowMatrix),xt.numLightProbeGrids=ys(E.state.lightProbeGridArray),xt.currentProgram=ve,xt.uniformsList=null,ve}function eo(L,st,Et,xt,yt){let Xt=Mt.get(L),ne=Xt.currentProgram.id+","+xt+","+yt,Jt=Xt.programVariants.get(ne);return Jt===void 0?(Jt=di(L,st,Et),Xt.programVariants.set(ne,Jt)):(Xt.currentProgram=Jt,Xt.uniformsList=null,Xt.outputColorSpace=xt,Xt.toneMapping=yt),Jt}function _s(L){if(L.uniformsList===null){let st=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue(st.seq,L.uniforms)}return L.uniformsList}function ka(L,st){let Et=Mt.get(L);Et.outputColorSpace=st.outputColorSpace,Et.batching=st.batching,Et.batchingColor=st.batchingColor,Et.instancing=st.instancing,Et.instancingColor=st.instancingColor,Et.instancingMorph=st.instancingMorph,Et.skinning=st.skinning,Et.morphTargets=st.morphTargets,Et.morphNormals=st.morphNormals,Et.morphColors=st.morphColors,Et.morphTargetsCount=st.morphTargetsCount,Et.numClippingPlanes=st.numClippingPlanes,Et.numIntersection=st.numClipIntersection,Et.vertexAlphas=st.vertexAlphas,Et.vertexTangents=st.vertexTangents,Et.toneMapping=st.toneMapping}function La(L,st,Et,xt,yt){st.isScene!==!0&&(st=kt),ot.resetTextureUnits();let Xt=st.fog,ne=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial?st.environment:null,Jt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Se.workingColorSpace,Qt=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial&&!xt.envMap||xt.isMeshPhongMaterial&&!xt.envMap,se=D.get(xt.envMap||ne,Qt),pe=xt.vertexColors===!0&&!!Et.attributes.color&&Et.attributes.color.itemSize===4,ve=!!Et.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),ee=!!Et.morphAttributes.position,I=!!Et.morphAttributes.normal,vt=!!Et.morphAttributes.color,Ut=xi;xt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ut=T.toneMapping);let St=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Zt=St!==void 0?St.length:0,wt=Mt.get(xt),qt=E.state.lights;if(Pt===!0&&(Tt===!0||L!==et)){let ke=L===et&&xt.id===Y;dt.setState(xt,L,ke)}let le=!1,Ae=!1;xt.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==qt.state.version||yt.isBatchedMesh&&wt.batching===!1||!yt.isBatchedMesh&&wt.batching===!0||yt.isBatchedMesh&&wt.batchingColor===!0&&yt._colorsTexture===null||yt.isBatchedMesh&&wt.batchingColor===!1&&yt._colorsTexture!==null||yt.isInstancedMesh&&wt.instancing===!1||!yt.isInstancedMesh&&wt.instancing===!0||yt.isSkinnedMesh&&wt.skinning===!1||!yt.isSkinnedMesh&&wt.skinning===!0||yt.isInstancedMesh&&wt.instancingColor===!0&&yt.instanceColor===null||yt.isInstancedMesh&&wt.instancingColor===!1&&yt.instanceColor!==null||yt.isInstancedMesh&&wt.instancingMorph===!0&&yt.morphTexture===null||yt.isInstancedMesh&&wt.instancingMorph===!1&&yt.morphTexture!==null||wt.envMap!==se||xt.fog===!0&&wt.fog!==Xt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==dt.numPlanes||wt.numIntersection!==dt.numIntersection)||wt.vertexAlphas!==pe||wt.vertexTangents!==ve||wt.morphTargets!==ee||wt.morphNormals!==I||wt.morphColors!==vt||wt.morphTargetsCount!==Zt||wt.numLightProbeGrids!==ys(E.state.lightProbeGridArray)?le=!0:(wt.outputColorSpace!==Jt||wt.toneMapping!==Ut)&&(Ae=!0):(le=!0,wt.__version=xt.version);let me=wt.currentProgram;(le===!0||Ae===!0)&&(me=Ae===!0?eo(xt,st,yt,Jt,Ut):di(xt,st,yt),C&&xt.isNodeMaterial&&C.onUpdateProgram(xt,me,wt));let Pe=!1,De=!1,wn=!1,be=me.getUniforms(),He=wt.uniforms;if(B.useProgram(me.program)&&(Pe=!0,De=!0,wn=!0),xt.id!==Y&&(Y=xt.id,De=!0),Pe||et!==L){B.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),be.setValue(it,"projectionMatrix",L.projectionMatrix),be.setValue(it,"viewMatrix",L.matrixWorldInverse);let Ye=be.map.cameraPosition;Ye!==void 0&&Ye.setValue(it,j.setFromMatrixPosition(L.matrixWorld)),ce.logarithmicDepthBuffer&&be.setValue(it,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&be.setValue(it,"isOrthographic",L.isOrthographicCamera===!0),et!==L&&(et=L,De=!0,wn=!0)}if(wt.needsLights&&(qt.state.sunShadowMap.length>0&&be.setValue(it,"sunShadowMap",qt.state.sunShadowMap,ot),qt.state.directionalShadowMap.length>0&&be.setValue(it,"directionalShadowMap",qt.state.directionalShadowMap,ot),qt.state.spotShadowMap.length>0&&be.setValue(it,"spotShadowMap",qt.state.spotShadowMap,ot),qt.state.pointShadowMap.length>0&&be.setValue(it,"pointShadowMap",qt.state.pointShadowMap,ot)),yt.isSkinnedMesh){be.setOptional(it,yt,"bindMatrix"),be.setOptional(it,yt,"bindMatrixInverse");let ke=yt.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(it,"boneTexture",ke.boneTexture,ot))}yt.isBatchedMesh&&(be.setOptional(it,yt,"batchingTexture"),be.setValue(it,"batchingTexture",yt._matricesTexture,ot),be.setOptional(it,yt,"batchingIdTexture"),be.setValue(it,"batchingIdTexture",yt._indirectTexture,ot),be.setOptional(it,yt,"batchingColorTexture"),yt._colorsTexture!==null&&be.setValue(it,"batchingColorTexture",yt._colorsTexture,ot));let En=Et.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ht.update(yt,Et,me),(De||wt.receiveShadow!==yt.receiveShadow)&&(wt.receiveShadow=yt.receiveShadow,be.setValue(it,"receiveShadow",yt.receiveShadow)),(xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial)&&xt.envMap===null&&st.environment!==null&&(He.envMapIntensity.value=st.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=ZM()),De){if(be.setValue(it,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&Ti(He,wn),Xt&&xt.fog===!0&&ut.refreshFogUniforms(He,Xt),ut.refreshMaterialUniforms(He,xt,K,nt,E.state.transmissionRenderTarget[L.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ke=_,Ye=0;for(let mn of E.state.lightProbeGridArray)mn.texture!==null&&(ke.textures[Ye]=mn.texture,ke.min[Ye]=mn.boundingBox.min,ke.max[Ye]=mn.boundingBox.max,ke.resolution[Ye]=mn.resolution,Ye++);for(let mn in ke)ke[mn].length=Ye;He.probesSH.value=ke.textures,He.probesMin.value=ke.min,He.probesMax.value=ke.max,He.probesResolution.value=ke.resolution}Nr.upload(it,_s(wt),He,ot)}if(xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(Nr.upload(it,_s(wt),He,ot),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&be.setValue(it,"center",yt.center),be.setValue(it,"modelViewMatrix",yt.modelViewMatrix),be.setValue(it,"normalMatrix",yt.normalMatrix),be.setValue(it,"modelMatrix",yt.matrixWorld),xt.uniformsGroups!==void 0){let ke=xt.uniformsGroups;for(let Ye=0,mn=ke.length;Ye<mn;Ye++){let no=ke[Ye];J.update(no,me),J.bind(no,me)}}return me}function Ti(L,st){L.ambientLightColor.needsUpdate=st,L.lightProbe.needsUpdate=st,L.sunLights.needsUpdate=st,L.sunLightShadows.needsUpdate=st,L.directionalLights.needsUpdate=st,L.directionalLightShadows.needsUpdate=st,L.pointLights.needsUpdate=st,L.pointLightShadows.needsUpdate=st,L.spotLights.needsUpdate=st,L.spotLightShadows.needsUpdate=st,L.rectAreaLights.needsUpdate=st,L.hemisphereLights.needsUpdate=st}function Ai(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(L,st,Et){let xt=Mt.get(L);xt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),Mt.get(L.texture).__webglTexture=st,Mt.get(L.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:Et,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,st){let Et=Mt.get(L);Et.__webglFramebuffer=st,Et.__useDefaultFramebuffer=st===void 0},this.setRenderTarget=function(L,st=0,Et=0){G=L,k=st,H=Et;let xt=null,yt=!1,Xt=!1;if(L){let Jt=Mt.get(L);if(Jt.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(it.FRAMEBUFFER,Jt.__webglFramebuffer),q.copy(L.viewport),X.copy(L.scissor),Z=L.scissorTest,B.viewport(q),B.scissor(X),B.setScissorTest(Z),Y=-1;return}else if(Jt.__webglFramebuffer===void 0)ot.setupRenderTarget(L);else if(Jt.__hasExternalTextures)ot.rebindTextures(L,Mt.get(L.texture).__webglTexture,Mt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let pe=L.depthTexture;if(Jt.__boundDepthTexture!==pe){if(pe!==null&&Mt.has(pe)&&(L.width!==pe.image.width||L.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(L)}}let Qt=L.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Xt=!0);let se=Mt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(se[st])?xt=se[st][Et]:xt=se[st],yt=!0):L.samples>0&&ot.useMultisampledRTT(L)===!1?xt=Mt.get(L).__webglMultisampledFramebuffer:Array.isArray(se)?xt=se[Et]:xt=se,q.copy(L.viewport),X.copy(L.scissor),Z=L.scissorTest}else q.copy(gt).multiplyScalar(K).floor(),X.copy(_t).multiplyScalar(K).floor(),Z=ft;if(Et!==0&&(xt=z),B.bindFramebuffer(it.FRAMEBUFFER,xt)&&B.drawBuffers(L,xt),B.viewport(q),B.scissor(X),B.setScissorTest(Z),yt){let Jt=Mt.get(L.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_CUBE_MAP_POSITIVE_X+st,Jt.__webglTexture,Et)}else if(Xt){let Jt=st;for(let Qt=0;Qt<L.textures.length;Qt++){let se=Mt.get(L.textures[Qt]);it.framebufferTextureLayer(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0+Qt,se.__webglTexture,Et,Jt)}}else if(L!==null&&Et!==0){let Jt=Mt.get(L.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Jt.__webglTexture,Et)}Y=-1};function Ba(L){let st=Mt.get(L);return(st.__readFormat!==L.format||st.__readType!==L.type)&&(st.__readFormat=L.format,st.__readType=L.type,st.__formatReadable=ce.textureFormatReadable(L.format),st.__typeReadable=ce.textureTypeReadable(L.type)),st}this.readRenderTargetPixels=function(L,st,Et,xt,yt,Xt,ne,Jt=0){if(!(L&&L.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){B.bindFramebuffer(it.FRAMEBUFFER,Qt);try{let se=L.textures[Jt],pe=se.format,ve=se.type;L.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Jt);let ee=Ba(se);if(ee.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=L.width-xt&&Et>=0&&Et<=L.height-yt&&it.readPixels(st,Et,xt,yt,Bt.convert(pe),Bt.convert(ve),Xt)}finally{let se=G!==null?Mt.get(G).__webglFramebuffer:null;B.bindFramebuffer(it.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(L,st,Et,xt,yt,Xt,ne,Jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Mt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ne!==void 0&&(Qt=Qt[ne],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(st>=0&&st<=L.width-xt&&Et>=0&&Et<=L.height-yt){B.bindFramebuffer(it.FRAMEBUFFER,Qt);let se=L.textures[Jt],pe=se.format,ve=se.type;L.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Jt);let ee=Ba(se);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let I=it.createBuffer();it.bindBuffer(it.PIXEL_PACK_BUFFER,I),it.bufferData(it.PIXEL_PACK_BUFFER,Xt.byteLength,it.STREAM_READ),it.readPixels(st,Et,xt,yt,Bt.convert(pe),Bt.convert(ve),0),it.bindBuffer(it.PIXEL_PACK_BUFFER,null);let vt=G!==null?Mt.get(G).__webglFramebuffer:null;B.bindFramebuffer(it.FRAMEBUFFER,vt);let Ut=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);return it.flush(),await Kf(it,Ut,4),it.bindBuffer(it.PIXEL_PACK_BUFFER,I),it.getBufferSubData(it.PIXEL_PACK_BUFFER,0,Xt),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),it.deleteBuffer(I),it.deleteSync(Ut),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,st=null,Et=0){let xt=Math.pow(2,-Et),yt=Math.floor(L.image.width*xt),Xt=Math.floor(L.image.height*xt),ne=st!==null?st.x:0,Jt=st!==null?st.y:0;ot.setTexture2D(L,0),it.copyTexSubImage2D(it.TEXTURE_2D,Et,0,0,ne,Jt,yt,Xt),B.unbindTexture()},this.copyTextureToTexture=function(L,st,Et=null,xt=null,yt=0,Xt=0){let ne,Jt,Qt,se,pe,ve,ee,I,vt,Ut=L.isCompressedTexture?L.mipmaps[Xt]:L.image;if(Et!==null)ne=Et.max.x-Et.min.x,Jt=Et.max.y-Et.min.y,Qt=Et.isBox3?Et.max.z-Et.min.z:1,se=Et.min.x,pe=Et.min.y,ve=Et.isBox3?Et.min.z:0;else{let be=Math.pow(2,-yt);ne=Math.floor(Ut.width*be),Jt=Math.floor(Ut.height*be),L.isDataArrayTexture?Qt=Ut.depth:L.isData3DTexture?Qt=Math.floor(Ut.depth*be):Qt=1,se=0,pe=0,ve=0}xt!==null?(ee=xt.x,I=xt.y,vt=xt.z):(ee=0,I=0,vt=0);let St=Bt.convert(st.format),Zt=Bt.convert(st.type),wt;st.isData3DTexture?(ot.setTexture3D(st,0),wt=it.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(ot.setTexture2DArray(st,0),wt=it.TEXTURE_2D_ARRAY):(ot.setTexture2D(st,0),wt=it.TEXTURE_2D),B.activeTexture(it.TEXTURE0),B.pixelStorei(it.UNPACK_FLIP_Y_WEBGL,st.flipY),B.pixelStorei(it.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),B.pixelStorei(it.UNPACK_ALIGNMENT,st.unpackAlignment);let qt=B.getParameter(it.UNPACK_ROW_LENGTH),le=B.getParameter(it.UNPACK_IMAGE_HEIGHT),Ae=B.getParameter(it.UNPACK_SKIP_PIXELS),me=B.getParameter(it.UNPACK_SKIP_ROWS),Pe=B.getParameter(it.UNPACK_SKIP_IMAGES);B.pixelStorei(it.UNPACK_ROW_LENGTH,Ut.width),B.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Ut.height),B.pixelStorei(it.UNPACK_SKIP_PIXELS,se),B.pixelStorei(it.UNPACK_SKIP_ROWS,pe),B.pixelStorei(it.UNPACK_SKIP_IMAGES,ve);let De=L.isDataArrayTexture||L.isData3DTexture,wn=st.isDataArrayTexture||st.isData3DTexture;if(L.isDepthTexture){let be=Mt.get(L),He=Mt.get(st),En=Mt.get(be.__renderTarget),ke=Mt.get(He.__renderTarget);B.bindFramebuffer(it.READ_FRAMEBUFFER,En.__webglFramebuffer),B.bindFramebuffer(it.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Ye=0;Ye<Qt;Ye++)De&&(it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Mt.get(L).__webglTexture,yt,ve+Ye),it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Mt.get(st).__webglTexture,Xt,vt+Ye)),it.blitFramebuffer(se,pe,se+ne,pe+Jt,ee,I,ee+ne,I+Jt,it.DEPTH_BUFFER_BIT,it.NEAREST);B.bindFramebuffer(it.READ_FRAMEBUFFER,null),B.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else if(yt!==0||L.isRenderTargetTexture||Mt.has(L)){let be=Mt.get(L),He=Mt.get(st);B.bindFramebuffer(it.READ_FRAMEBUFFER,A),B.bindFramebuffer(it.DRAW_FRAMEBUFFER,O);for(let En=0;En<Qt;En++)De?it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,be.__webglTexture,yt,ve+En):it.framebufferTexture2D(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,be.__webglTexture,yt),wn?it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,He.__webglTexture,Xt,vt+En):it.framebufferTexture2D(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,He.__webglTexture,Xt),yt!==0?it.blitFramebuffer(se,pe,se+ne,pe+Jt,ee,I,ee+ne,I+Jt,it.COLOR_BUFFER_BIT,it.NEAREST):wn?it.copyTexSubImage3D(wt,Xt,ee,I,vt+En,se,pe,ne,Jt):it.copyTexSubImage2D(wt,Xt,ee,I,se,pe,ne,Jt);B.bindFramebuffer(it.READ_FRAMEBUFFER,null),B.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else wn?L.isDataTexture||L.isData3DTexture?it.texSubImage3D(wt,Xt,ee,I,vt,ne,Jt,Qt,St,Zt,Ut.data):st.isCompressedArrayTexture?it.compressedTexSubImage3D(wt,Xt,ee,I,vt,ne,Jt,Qt,St,Ut.data):it.texSubImage3D(wt,Xt,ee,I,vt,ne,Jt,Qt,St,Zt,Ut):L.isDataTexture?it.texSubImage2D(it.TEXTURE_2D,Xt,ee,I,ne,Jt,St,Zt,Ut.data):L.isCompressedTexture?it.compressedTexSubImage2D(it.TEXTURE_2D,Xt,ee,I,Ut.width,Ut.height,St,Ut.data):it.texSubImage2D(it.TEXTURE_2D,Xt,ee,I,ne,Jt,St,Zt,Ut);B.pixelStorei(it.UNPACK_ROW_LENGTH,qt),B.pixelStorei(it.UNPACK_IMAGE_HEIGHT,le),B.pixelStorei(it.UNPACK_SKIP_PIXELS,Ae),B.pixelStorei(it.UNPACK_SKIP_ROWS,me),B.pixelStorei(it.UNPACK_SKIP_IMAGES,Pe),Xt===0&&st.generateMipmaps===!0&&st.mipmapsAutoUpdate===!0&&it.generateMipmap(wt),B.unbindTexture()},this.initRenderTarget=function(L){Mt.get(L).__webglFramebuffer===void 0&&ot.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ot.setTextureCube(L,0):L.isData3DTexture?ot.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ot.setTexture2DArray(L,0):ot.setTexture2D(L,0),B.unbindTexture()},this.resetState=function(){k=0,H=0,G=null,B.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Dr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},YM=new Ns(-1,1,1,-1,0,1),Ou=class extends xe{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},XM=new Ou,ds=class{constructor(t){this._mesh=new ae(XM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,YM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zc=class extends On{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof cn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zi.clone(t.uniforms),this.material=new cn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ma=class extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yc=class extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ht);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zc(Dr),this.copyPass.material.blending=zi,this.timer=new ta}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ma!==void 0&&(o instanceof Ma?n=!0:o instanceof Yc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jc=class extends On{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Vt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Wp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var kr=class i extends On{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ht(t.x,t.y):new Ht(256,256),this.clearColor=new Vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Qe(r,o,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Qe(r,o,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Wp;this.highPassUniforms=Zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zi.clone(Dr.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:Dr.vertexShader,fragmentShader:Dr.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Vt,this._oldClearAlpha=1,this._basic=new ye,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ht(.5,.5)},direction:{value:new Ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new cn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};kr.BlurDirectionX=new Ht(1,0);kr.BlurDirectionY=new Ht(0,1);var ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var jc=class extends On{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zi.clone(ba.uniforms),this.material=new wr({name:ba.name,uniforms:this.uniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===Ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ia?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===la?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Vu={full:{samples:4,shadows:2048,ratio:2},light:{samples:4,shadows:1024,ratio:1.5},plain:{samples:0,shadows:0,ratio:1}},JM=/swiftshader|llvmpipe|softpipe|software|basic render/i,Zp=({gpu:i="",phone:t=!1}={})=>JM.test(i)?"plain":t?"light":"full";function Yp(i,t,e=33){return t.length<20||[...t].sort((s,r)=>s-r)[t.length>>1]<=e?i:i==="full"?"light":"plain"}var va=null;function Xp(){if(va!=null)return va;let i=globalThis.document?.createElement("canvas").getContext("webgl2");if(!i)return va="";let t=i.getExtension("WEBGL_debug_renderer_info");return va=String(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER)||""),i.getExtension("WEBGL_lose_context")?.loseContext(),va}var zu={matte:i=>new Oe({color:i,roughness:.85,metalness:0}),metal:i=>new Oe({color:i,roughness:.28,metalness:.9}),glass:i=>new Oe({color:i,roughness:.06,metalness:.3,transparent:!0,opacity:.55}),light:i=>new ye({color:i})};function jM(i){let t=new _e(50,32,24),e=t.getAttribute("position"),n=[],s=new Vt,r=new W,o=new Vt("#cfd8ea"),a=new Vt("#5b6478"),l=new Vt("#14161c"),h=new Vt("#fff2dc"),c=[new W(.6,.55,.55).normalize(),new W(-.8,.3,-.2).normalize()];for(let y=0;y<e.count;y++){r.fromBufferAttribute(e,y).normalize(),s.copy(a).lerp(r.y>0?o:l,Math.min(1,Math.abs(r.y)*1.4));for(let x of c)s.lerp(h,Math.max(0,r.dot(x)-.82)*5);n.push(s.r,s.g,s.b)}t.setAttribute("color",new $t(n,3));let u=new Ts,d=new ae(t,new ye({vertexColors:!0,side:Ze}));u.add(d);let p=new Ur(i),f=p.fromScene(u,.02);return p.dispose(),t.dispose(),d.material.dispose(),f}function Jp({renderer:i,scene:t,sun:e,size:n,around:s=1}){let r=jM(i),o=e.position.clone().normalize();return t.environment=r.texture,t.environmentIntensity=s,n&&(i.shadowMap.enabled=!0,i.shadowMap.type=$l,e.castShadow=!0,e.shadow.mapSize.set(n,n),e.shadow.bias=-4e-4,e.shadow.normalBias=.04,e.shadow.radius=3,t.add(e.target)),{cover(a,l){if(!n)return;let h=l.reduce((u,d)=>Math.max(u,d.distanceTo(a)),1)*1.4+2,c=e.shadow.camera;e.target.position.copy(a),e.position.copy(a).addScaledVector(o,h*2),c.left=c.bottom=-h,c.right=c.top=h,c.near=.1,c.far=h*4,c.updateProjectionMatrix(),t.traverse(u=>{!u.isMesh||!u.material.isMeshStandardMaterial||(u.receiveShadow=!0,u.castShadow=!u.userData.backdrop&&!u.material.transparent)})},dispose(){r.dispose(),e.dispose()}}}function jp(i,{y:t=.02,spread:e=2.4,strength:n=.5}={}){let s=document.createElement("canvas");s.width=s.height=64;let r=s.getContext("2d");r.shadowColor="#000",r.shadowBlur=14,r.shadowOffsetX=128,r.fillStyle="#000",r.fillRect(-112,16,32,32);let o=new ei(s),a=new fe(new ii(1,1).rotateX(-Math.PI/2),new ye({color:"#000000",map:o,transparent:!0,opacity:n,depthWrite:!1}),Math.max(i.length,1)),l=new re,h=new W;return i.forEach((c,u)=>a.setMatrixAt(u,l.makeRotationY(c.a||0).scale(h.set(c.w*e,1,c.d*e)).setPosition(c.x,t,c.z))),a.count=i.length,a.frustumCulled=!1,a.userData.backdrop=!0,a}var Sa=50,qp=9,qM=1.12;Me.tonemapping_pars_fragment=Me.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function qc(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1,quality:a=null,lit:l=!1,sun:h=2.2,around:c=1,watch:u=a==null,clock:d=()=>performance.now()}={}){let p=a||Zp({gpu:Xp(),phone:!!globalThis.matchMedia?.("(pointer: coarse)").matches}),f=Vu[p],y=[],x=u,m=new Gc({antialias:f.samples>0});m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),m.setClearColor(new Vt(t.bg)),i.appendChild(m.domElement),r&&(m.toneMapping=Fs);let M=new Ts;e&&(M.fog=new Ao(new Vt(t.bg),e[0],e[1]));let v=new yn(Sa,1,.1,400);M.add(new Ko(16777215,l?s*.35:s));let _=new $o(16777215,h);n==="camera"?(_.position.set(-.5,.9,.45),v.add(_),v.add(_.target),_.target.position.set(0,0,-1),M.add(v)):(_.position.set(20,30,25),M.add(_));let b=l?Jp({renderer:m,scene:M,sun:_,size:f.shadows,around:c}):null;function E(){let N=i.clientWidth||300,U=i.clientHeight||300;m.setSize(N,U),g&&(g.setPixelRatio(m.getPixelRatio()),g.setSize(N,U)),v.aspect=N/U,v.updateProjectionMatrix()}let g=null;r&&(g=new Xc(m,new Qe(1,1,{type:nn,samples:f.samples})),g.addPass(new Jc(M,v)),g.addPass(new kr(new Ht(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),g.addPass(new jc)),E();function w(N){if(p=N,f=Vu[p],m.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,f.ratio)),_.shadow.map?.dispose(),_.shadow.map=null,f.shadows?_.shadow.mapSize.set(f.shadows,f.shadows):m.shadowMap.enabled&&(m.shadowMap.enabled=!1,M.traverse(U=>{U.material&&(U.material.needsUpdate=!0)})),g)for(let U of[g.renderTarget1,g.renderTarget2])U.samples=f.samples,U.dispose();E()}let R=new W,T=new W,F=new Wn,C=new W,z=new re,A=new W,O=1,k="",H=[0,0],G=()=>{let N=0;return M.traverse(U=>{(U.isMesh||U.isLine||U.isPoints)&&!U.userData.backdrop&&(N+=1+(U.isInstancedMesh?U.count:0)+(U.geometry&&U.geometry.attributes.position?U.geometry.attributes.position.count:0))}),N},Y=o?0:.02,et=o?1:.98,q=N=>{N.sort((nt,K)=>nt-K);let U=N.length;return(N[Math.floor(U*Y)]+N[Math.min(U-1,Math.floor(U*et))])/2};function X(){M.updateMatrixWorld(!0);let N=[];return M.traverse(U=>{if(!(!(U.isMesh||U.isLine||U.isPoints)||U.userData.backdrop)){if(U.isInstancedMesh)for(let nt=0;nt<U.count;nt++)U.getMatrixAt(nt,z),N.push(C.setFromMatrixPosition(z).applyMatrix4(U.matrixWorld).clone());else if(F.makeEmpty().expandByObject(U),!F.isEmpty())for(let nt=0;nt<8;nt++)N.push(A.set(nt&1?F.max.x:F.min.x,nt&2?F.max.y:F.min.y,nt&4?F.max.z:F.min.z).clone())}}),N.filter(U=>Number.isFinite(U.x+U.y+U.z))}function Z({dist:N,yaw:U,pitch:nt,long:K=!1,room:tt,fill:pt=.92,also:gt=[],keep:_t=[]}){let ft=X().concat(gt.map(S=>new W(S[0],S[1],S[2])));if(k=G(),H=[0,0],O=1,!ft.length)return R.set(0,0,0),0;R.set(q(ft.map(S=>S.x)),q(ft.map(S=>S.y)),q(ft.map(S=>S.z)));let lt=m.domElement.clientWidth||1,At=m.domElement.clientHeight||1,Pt=tt?tt.top:0,Tt=tt?tt.bottom:At,Ct=Math.max(.3*At,Tt-Pt),j=Math.sin(U),Rt=Math.cos(U),kt=Math.sin(nt),Yt=Math.cos(nt),jt=ft.concat(_t.map(S=>new W(S[0],S[1],S[2]))).map(S=>{let V=S.x-R.x,$=S.y-R.y,rt=S.z-R.z;return[V*j*Yt+$*kt+rt*Rt*Yt,V*Rt-rt*j,-V*j*kt+$*Yt-rt*Rt*kt]}),it=K?qp:Sa,ue=Math.tan(it*Math.PI/360),te=Math.tan(Sa*Math.PI/360)/ue,ce=S=>{let V=S.slice(ft.length),$=S.slice(0,ft.length).sort((dt,zt)=>dt-zt),rt=$[Math.floor($.length*Y)],ut=$[Math.min($.length-1,Math.floor($.length*et))],[mt,at]=$[$.length-1]-$[0]<=(ut-rt)*qM?[$[0],$[$.length-1]]:[rt,ut];return[Math.min(mt,...V),Math.max(at,...V)]},B=S=>{let V=S*te,$=[],rt=[];for(let[ut,mt,at]of jt){let dt=V-ut;if(dt<=v.near)return null;$.push(mt/(dt*ue*(lt/At))),rt.push(at/(dt*ue))}return{x:ce($),y:ce(rt)}},It=S=>!!S&&S.x[1]-S.x[0]<=2*pt&&S.y[1]-S.y[0]<=2*pt*Ct/At,Mt=0,ot=1;for(;!It(B(ot))&&ot<1e7;)ot*=2;for(let S=0;S<30;S++){let V=(Mt+ot)/2;It(B(V))?ot=V:Mt=V}let D=B(ot);return D?(b?.cover(R,ft),O=ot/N,H=[(D.x[0]+D.x[1])/2*(lt/2),(1-(D.y[0]+D.y[1])/2)/2*At-(Pt+Ct/2)],(D.x[1]-D.x[0])/2*((D.y[1]-D.y[0])/2)*(At/Ct)):0}let Q=null;return{kinds:zu,material:(N,U)=>zu[N](U),contact:jp,get quality(){return p},renderer:m,scene:M,camera:v,resize:E,canvas:m.domElement,fit:Z,changed:()=>G()!==k,centre:R,aim:()=>({x:(m.domElement.clientWidth||1)/2-H[0],y:(m.domElement.clientHeight||1)/2-H[1]}),extent(){v.updateMatrixWorld();let N=m.domElement.clientWidth,U=m.domElement.clientHeight,nt=[],K=[];for(let lt of X())lt.applyMatrix4(v.matrixWorldInverse),!(-lt.z<=v.near)&&(lt.applyMatrix4(v.projectionMatrix),nt.push((lt.x+1)/2*N),K.push((1-lt.y)/2*U));if(!nt.length)return null;let tt=(lt,At)=>(lt.sort((Pt,Tt)=>Pt-Tt),[lt[Math.floor(lt.length*Y)],lt[Math.min(lt.length-1,Math.floor(lt.length*et))]].map(Pt=>Math.max(0,Math.min(At,Pt)))),[pt,gt]=tt(nt,N),[_t,ft]=tt(K,U);return{left:pt,top:_t,right:gt,bottom:ft,width:N,height:U}},orbit(N,U,nt,K,tt=!1){let pt=O,gt=nt*pt,_t=tt?qp:Sa,ft=gt*(Math.tan(Sa*Math.PI/360)/Math.tan(_t*Math.PI/360)),lt=ft-gt,At=Math.max(400,ft*3),Pt=m.domElement.clientWidth||1,Tt=m.domElement.clientHeight||1,Ct=v.view;(v.fov!==_t||v.far!==At||!Ct||Ct.offsetX!==H[0]||Ct.offsetY!==H[1]||Ct.fullWidth!==Pt||Ct.fullHeight!==Tt)&&(v.fov=_t,v.far=At,v.setViewOffset(Pt,Tt,H[0],H[1],Pt,Tt));let j=K?(T.set(R.x+K.x*gt,R.y,R.z+K.z*gt),T):R;e&&(M.fog.near=e[0]*pt+lt,M.fog.far=e[1]*pt+lt),v.position.set(j.x+Math.sin(N)*Math.cos(U)*ft,j.y+Math.sin(U)*ft,j.z+Math.cos(N)*Math.cos(U)*ft),v.lookAt(j),Q&&Q.position.copy(v.position),v.updateMatrixWorld()},sky({top:N,haze:U,stars:nt=0,starColor:K="#ffffff",allRound:tt=!1}){Q&&(M.remove(Q),Q.traverse(Tt=>{Tt.geometry&&(Tt.geometry.dispose(),Tt.material.dispose())}));let pt=300,gt=new _e(pt,24,16),_t=gt.getAttribute("position"),ft=[],lt=new Vt(U),At=new Vt(N),Pt=new Vt;for(let Tt=0;Tt<_t.count;Tt++){let Ct=Math.max(0,Math.min(1,_t.getY(Tt)/pt/.5));Pt.copy(lt).lerp(At,Ct*Ct*(3-2*Ct)),ft.push(Pt.r,Pt.g,Pt.b)}if(gt.setAttribute("color",new $t(ft,3)),Q=new ae(gt,new ye({vertexColors:!0,side:Ze,fog:!1,depthTest:!1,depthWrite:!1})),Q.renderOrder=-10,Q.frustumCulled=!1,Q.userData.backdrop=!0,nt>0){let Tt=[];for(let j=0;j<nt;j++){let Rt=j*2654435761%6283/1e3,kt=j*40503%1e3/1e3,Yt=tt?kt*1.94-.97:.12+kt*.85,jt=Math.sqrt(1-Yt*Yt);Tt.push(Math.cos(Rt)*jt*pt*.98,Yt*pt*.98,Math.sin(Rt)*jt*pt*.98)}let Ct=new Rs(new xe().setAttribute("position",new $t(Tt,3)),new ss({color:K,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));Ct.renderOrder=-9,Ct.frustumCulled=!1,Ct.userData.backdrop=!0,Q.add(Ct)}M.add(Q),Q.position.copy(v.position),m.setClearColor(lt),e&&M.fog.color.copy(lt)},render(){let N=x&&p!=="plain",U=N?d():0;if(g&&M.children.some(K=>K.isMesh||K.isPoints||K.isLine||K.isGroup)?g.render():m.render(M,v),!N||(m.getContext().finish(),y.push(d()-U),y.length<20))return;let nt=Yp(p,y);nt===p?x=!1:(y.length=0,w(nt),this.render())},cost(){let N=m.info;N.autoReset=!1,N.reset();let U=performance.now();this.render(),m.getContext().finish();let nt={calls:N.render.calls,triangles:N.render.triangles,ms:performance.now()-U};return N.autoReset=!0,nt},snapshot(){return this.render(),m.domElement.toDataURL("image/png")},dispose(){M.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&N.material.dispose(),N.isInstancedMesh&&N.dispose()}),g&&g.dispose(),b?.dispose(),m.dispose(),m.domElement.remove()}}}var QM=Math.log(1.08)/100;function $M(i){let t=i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?400:1)*(i.ctrlKey?10:1);return Math.exp(Math.max(-100,Math.min(100,t))*QM)}function Qp(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:u}){let d=i.canvas,p={yaw:t,pitch:e,dist:n,x:0,z:0},f=new Map,y=1.55,x=.75,m=l?{pitch:e,yaw:t}:{pitch:y,yaw:0},M={pitch:e},v=!1,_=!l,b=!1,E=null,g=0;d.style.touchAction="none";let w=k=>Math.max(s,Math.min(r,k)),R=k=>Math.max(o,Math.min(a,k)),T=k=>Math.max(-.7,Math.min(.7,k)),F=()=>2*Math.tan(25*Math.PI/180)/(d.clientHeight||300),C=(k,H)=>{let G=F();p.x=T(p.x-(Math.cos(p.yaw)*k+Math.sin(p.yaw)*H)*G),p.z=T(p.z+(Math.sin(p.yaw)*k-Math.cos(p.yaw)*H)*G)},z=()=>{let[k,H]=[...f.values()];return Math.hypot(k.x-H.x,k.y-H.y)},A={pointerdown(k){f.set(k.pointerId,{x:k.clientX,y:k.clientY});try{d.setPointerCapture(k.pointerId)}catch{}f.size===1?(b=!1,E={x:k.clientX,y:k.clientY}):(b=!0,g=z())},pointermove(k){let H=f.get(k.pointerId);if(!H){k.pointerType==="mouse"&&u&&u(k.clientX,k.clientY);return}let G=k.clientX-H.x,Y=k.clientY-H.y;if(H.x=k.clientX,H.y=k.clientY,f.size===2){let et=z();g>0&&et>0&&(p.dist=w(p.dist*g/et),v=!0,h()),g=et;return}!b&&Math.hypot(k.clientX-E.x,k.clientY-E.y)>(k.pointerType==="touch"?10:3)&&(b=!0),b&&(v=!0,_?(p.yaw-=G*.008,p.pitch=R(p.pitch+Y*.008)):C(G,Y),h())},pointerup(k){f.delete(k.pointerId)&&!b&&!f.size&&!k.button&&c&&c(k.clientX,k.clientY)},pointercancel(k){f.delete(k.pointerId)},wheel(k){k.preventDefault(),v=!0;let H=p.dist;p.dist=w(H*$M(k)),!_&&p.dist!==H&&O(k,H),h()}},O=(k,H)=>{let G=d.getBoundingClientRect(),Y=i.aim(),et=k.clientX-G.left-Y.x,q=k.clientY-G.top-Y.y,X=H/p.dist,Z=(X-1)*F(),Q=p.x*X+(Math.cos(p.yaw)*et+Math.sin(p.yaw)*q)*Z,N=p.z*X+(-Math.sin(p.yaw)*et+Math.cos(p.yaw)*q)*Z;p.x=T(Q),p.z=T(N)};for(let[k,H]of Object.entries(A))d.addEventListener(k,H,{passive:k!=="wheel"});return{get yaw(){return p.yaw},get pitch(){return p.pitch},get dist(){return p.dist},get x(){return p.x},get z(){return p.z},rest:()=>_?{yaw:t,pitch:l?R(x):M.pitch,long:!1}:{...m,long:!l},open(k){M.pitch=k==null?e:R(k),!v&&_&&!l&&(p.pitch=M.pitch)},set(k){Object.assign(p,k),p.dist=w(p.dist),p.pitch=_?R(p.pitch):m.pitch,p.x=T(p.x),p.z=T(p.z),h()},get tilted(){return _},tilt(k=!_){return _=!!k,_?l?p.pitch=R(x):(v=!1,Object.assign(p,{yaw:t,pitch:M.pitch,x:0,z:0})):Object.assign(p,m),h(),_},apply(){i.orbit(p.yaw,p.pitch,p.dist,p,!l&&!_)},dispose(){for(let[k,H]of Object.entries(A))d.removeEventListener(k,H)}}}var wa=new W;function Lr(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;wa.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-wa.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return wa.applyMatrix4(e.projectionMatrix),{x:(wa.x+1)/2*n,y:(1-wa.y)/2*s,depth:r,px:o/r}}function $p(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let u of t){let d=Lr(i,u.at);if(!d)continue;let p=Math.hypot(d.x-e,d.y-n),f=u.r*d.px;p<=f&&u.under?d.depth<l&&(l=d.depth,a=u.key):p<=f?d.depth<o&&(o=d.depth,r=u.key):p-f<=s&&p-f<c&&(c=p-f,h=u.key)}return r||a||h}var Ea=(i,t)=>(Object.assign(i.style,t),i),KM=30,tb=7,eb=4,nb=500;function Gu(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(C,z,A)=>{let O=document.createElement(C);return Ea(O,z),(A||r).appendChild(O),O},r=Ea(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let u=s("div",{position:"absolute",inset:"0"});u.className="vgv-labels";let d=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});d.className="vgv-rings";let p=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});p.className="vgv-controls";let f=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});f.className="vgv-tip",r.appendChild(h);let y=40,x=24;function m(C,{label:z,title:A,run:O,off:k},H){let G=s("button",Object.assign({pointerEvents:k?"none":"auto",cursor:"pointer",minHeight:y+"px",height:"auto",minWidth:y+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:k?"0.35":"1",lineHeight:"1.2"},H||{}),C);return G.type="button",G.textContent=z,G.disabled=!!k,A&&(G.title=A,G.setAttribute("aria-label",A)),G.addEventListener("click",Y=>{Y.stopPropagation(),O()}),G}let M=C=>{let z=C.canvas.getBoundingClientRect(),A=r.getBoundingClientRect();return{x:z.left-A.left,y:z.top-A.top}},v=null,_=[],b=null,E=!1,g={},w=null,R=[],T=()=>{let C=l.querySelector(".vgv-mark");if(C&&C.remove(),!w)return;let z=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);z.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},z),z.append(w)},F=()=>{if(h.style.display=b&&E?"flex":"none",h.replaceChildren(),!(!b||!E)){if(b.plain){let C=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);C.textContent=b.plain}b.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=b.about);for(let C of b.insights||[]){let z=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},z).textContent=C.text;let A=[...C.run?[{label:C.label||"Show",title:C.title||C.label||"Show",run:C.run}]:[],...C.extra||[]];for(let O of A)m(z,O,{minHeight:y+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(C){a.textContent=C||""},explain(C){b=C||null,l.replaceChildren();for(let z of b&&b.legend||[]){let A=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:z.color,display:"inline-block",flex:"none"},A),s("span",{},A).textContent=z.text}b||(E=!1),T(),F(),this.controls(g)},card(C){E=!!C&&!!b,F(),this.controls(g)},mark(C){w=C||null,T()},rings(C,z){for(;R.length<C.length;){let G=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},d);R.push(G)}let A=M(z),O=C.length>KM,k=i.clientWidth<nb?eb:tb,H=l.querySelector(".vgv-mark i");H&&(H.style.background=O?t.warn:""),R.forEach((G,Y)=>{let et=C[Y],q=et&&Lr(z,et.at);if(!q){G.style.display="none";return}q.x+=A.x,q.y+=A.y;let X=Math.max(4,Math.min(24,et.r*q.px))+4,Z=O?k:2*X+(et.n>1?8:0);O&&(q.x+=(X-4)*.7,q.y-=(X-4)*.7),Ea(G,{display:"",width:Z+"px",height:Z+"px",border:`2px solid ${t.warn}`,background:O?t.warn:"",boxShadow:et.n>1&&!O?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(q.x-Z/2)}px, ${Math.round(q.y-Z/2)}px)`})})},controls(C={}){g=C;let{at:z="bottom",lines:A=[],buttons:O=[]}=C,k=b&&z==="bottom"?[...O,{label:E?"Close":"Insights",title:E?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{E=!E,F(),this.controls(g)}}]:O;if(p.replaceChildren(),Ea(p,z==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),A.forEach((H,G)=>{s("div",{textAlign:"center",textShadow:e,color:G||z!=="centre"?t.muted:t.fg,fontWeight:G||z!=="centre"?"400":"600",fontSize:G||z!=="centre"?"13px":"14px"},p).textContent=H}),k.length){let H=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},p);k.forEach(G=>m(H,G,G.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(C,z){c.replaceChildren(),c.style.display=C?"flex":"none",C&&m(c,{label:`${C}  \u2715`,title:`${C}. Clear`,run:z},{borderRadius:"18px",fontWeight:"400"})},labels(C){u.replaceChildren(),_=C.map(z=>{let A={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:z.color||t.fg,textShadow:e,font:`${z.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},O=z.run?m(u,{label:z.text,title:z.title,run:z.run},Object.assign(A,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",A,u);return z.run||(O.textContent=z.text),{l:z,n:O,w:O.offsetWidth,h:O.offsetHeight}})},tip(C,z,A){f.style.display=C?"block":"none",C&&(f.textContent=C,Ea(f,{left:Math.max(4,Math.min(r.clientWidth-264,z+14))+"px",top:Math.max(4,A+16)+"px"}))},room(C){let z=M(C),A=C.canvas.clientHeight,O=p.firstElementChild,k=O&&g.at!=="centre"?p.offsetTop+O.offsetTop-z.y:A;return{top:Math.max(0,o.offsetTop+o.offsetHeight-z.y),bottom:Math.min(A,k)}},under(C){v=C},place(C){let z=r.clientWidth,A=r.clientHeight,O=[],k=M(C);for(let{l:H,n:G,w:Y,h:et}of _){let q=Lr(C,H.at);q&&(q.x+=k.x,q.y+=k.y);let X=!!q&&q.x>-Y&&q.x<z+Y&&q.y>-et&&q.y<A+et,Z=0,Q=0;if(X){Z=Math.max(6,Math.min(z-Y-6,H.side==="right"?q.x+(H.dx||0):q.x-Y/2)),Q=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(A-110,q.y+(H.dy||0)-et/2));let N=()=>O.find(U=>Z<U[0]+U[2]&&Z+Y>U[0]&&Q<U[1]+U[3]&&Q+et>U[1]);for(let U=0,nt=N();H.stack&&nt&&U<3;U++,nt=N())Q=nt[1]+nt[3]+2;X=!N()}G.style.display=X?"":"none",X&&(G.style.transform=`translate(${Math.round(Z)}px, ${Math.round(Q)}px)`,O.push([Z,Q,Y,et])),H.run&&(G.style.pointerEvents=X&&v&&v.x+k.x>=Z&&v.x+k.x<=Z+Y&&v.y+k.y>=Q&&v.y+k.y<=Q+et?"none":"auto")}},dispose(){r.remove()}}}function Mi(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function ib(i,t,e){let n=Gu(i,e.theme),s=e.onAction||(()=>{}),r=Mi(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function Kp(i,t,e){let n,s=typeof t.stage=="function"?t.stage(e.inputs):t.stage;try{n=qc(i,e.theme,{...s,quality:e.inputs?.quality||null})}catch(T){return console.warn("vault-graph-views: no 3D graphics:",T.message),ib(i,t,e)}let r=Gu(i,e.theme),o=0,a=!1,l=null,h=new Map,c=!1,u=0,d=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{c=!0}),n.canvas.addEventListener("pointerleave",()=>{c=!1});let p=()=>r.rings(h.size?g.targets().filter(T=>T.key.kind==="note"&&h.has(T.key.id)).map(T=>({at:T.at,r:T.r,n:h.get(T.key.id)})):[],n),f=null,y=()=>{let T=r.room(n);return!f||Math.abs(T.top-f.top)>12||Math.abs(T.bottom-f.bottom)>12},x=()=>{(n.changed()||y())&&R(),b.apply(),g.frame&&g.frame(),r.place(n),p()},m=()=>{if(o=0,!a){if(d){let T=performance.now(),F=Math.min(.1,(T-u)/1e3);u=T,g.tick&&g.tick(T/1e3,F),t.drift&&!c&&b.tilted&&b.set({yaw:b.yaw+F*t.drift})}x(),n.render(),d&&M()}},M=()=>{!o&&!a&&(o=requestAnimationFrame(m))},v=(T,F)=>{let C=n.canvas.getBoundingClientRect();return b.apply(),$p(n,g.targets(),T-C.left,F-C.top)},_=()=>{r.tip(null),r.under(null),l=null},b=Qp(n,{...t.home,onChange:M,onClick(T,F){let C=v(T,F);C&&(g.click(C),_(),M())},onHover(T,F){let C=v(T,F),z=n.canvas.getBoundingClientRect();n.canvas.style.cursor=C?"pointer":"",r.tip(C&&C.tip?C.tip:null,T-z.left,F-z.top),r.under(C?{x:T-z.left,y:F-z.top}:null),M(),(C&&C.kind+C.id)!==(l&&l.kind+l.id)&&(l=C,g.hover&&(g.hover(C),M()))}}),E=()=>{b.tilt(),g.relabel&&g.relabel(),R(),e.onTilt&&e.onTilt(b.tilted)},g=t.build({stage:n,frame:r,orbit:b,invalidate:M,lift:E,...e}),w=T=>n.fit({...T,dist:t.home&&t.home.dist||48,room:r.room(n),fill:t.home&&t.home.fill,also:g.framing&&g.framing(),keep:g.keep&&g.keep()}),R=()=>{b.open(null);let T=b.rest();if(b.tilted&&!T.long&&(n.camera.aspect||1)<.85){let F=[0,.2,.4].map(A=>({...T,pitch:Math.min(t.home&&t.home.maxPitch||1.4,T.pitch+A)})),C=F.map(w),z=0;for(let A=1;A<C.length;A++)C[A]>C[z]*1.12&&(z=A);b.open(F[z].pitch)}w(b.rest()),f=r.room(n)};return R(),M(),{view:t.id,resize(){n.resize(),R(),M()},fits:()=>!g.fits||g.fits(n.camera.aspect||1),keyAt:v,noteAt(T,F){let C=v(T,F);return C&&C.kind==="note"?C.id:null},pageAt(T){b.apply();let F=Lr(n,T),C=n.canvas.getBoundingClientRect();return F&&{x:F.x+C.left,y:F.y+C.top}},mark(T,F){h=T instanceof Map?T:new Map(Object.entries(T||{})),r.mark(h.size?F||"needs attention":null),M()},update(T){g.update(T||{}),_(),R(),M()},stat:()=>g.stat(),today:()=>g.today?g.today():null,turn(T){return T&&b.set(T),{yaw:b.yaw,pitch:b.pitch,dist:b.dist}},snapshot(){return x(),n.snapshot()},extent(){return x(),n.extent()},cost(){return x(),n.cost()},tilt(T){return T!==void 0&&!!T!==b.tilted&&(b.tilt(T),g.relabel&&g.relabel(),R(),M()),b.tilted},api:g.api||{},dispose(){a=!0,cancelAnimationFrame(o),b.dispose(),g.dispose&&g.dispose(),r.dispose(),n.dispose()}}}var tm={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var ze=i=>!!(i.person||i.ghost||i.moc);function hn(i){let t=i.filter(s=>!ze(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var Ie=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},fs=i=>{let t=Math.max(1,...i.filter(e=>!ze(e)).map(e=>e.recent||0));return e=>ze(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},bi=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!ze(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var un={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function em(i,t,e,n){let s=new Float64Array(t*12),r=(M,v)=>M[0]*v[0]+M[1]*v[1]+M[2]*v[2],o=(M,v)=>[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]],a=M=>{let v=Math.hypot(M[0],M[1],M[2])||1;return[M[0]/v,M[1]/v,M[2]/v]},l=(M,v,_)=>{let b=Math.cos(_),E=Math.sin(_);return[M.map((g,w)=>b*g+E*v[w]),v.map((g,w)=>b*g-E*M[w])]},h=i.o.slice(),c=a(i.z),u=a(i.x),d=o(c,u),p=0,f=null,y=null,x=0,m=0;if(n){let M=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+M*M)),m=x*M;let v=n.axis,_=r(v,c);y=a([v[0]-_*c[0],v[1]-_*c[1],v[2]-_*c[2]]),f=o(y,c)}for(let M=0;M<t;M++){let v=i.phase+M*e.turn,_=Math.cos(v),b=Math.sin(v),E=M*12;for(let g=0;g<3;g++)s[E+g]=h[g],s[E+3+g]=_*u[g]+b*d[g],s[E+6+g]=_*d[g]-b*u[g],s[E+9+g]=c[g];if(n&&p>=n.lead){let g=Math.min(1,(p-n.lead)/(n.ease||1)+1e-9),w=g*g*(3-2*g);[c,f]=l(c,f,x*w*e.rise),[f,y]=l(f,y,m*w*e.rise),c=a(c);let R=r(u,c);u=a([u[0]-R*c[0],u[1]-R*c[1],u[2]-R*c[2]]),d=o(c,u)}for(let g=0;g<3;g++)h[g]+=c[g]*e.rise;p+=e.rise}return s}var Hu=null;function Ta(){if(Hu)return Hu;let i=tm,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let _=0;_<e*3;_++)n[_]=t.charCodeAt(_)*i.q+i.lo[_%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((_,b)=>_.forEach(([E,g])=>{for(let w=0;w<g;w++,l++)s[l]=b+1,r[l]=E})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let _=0;_<e;_++)i.flank.forEach(([b,E],g)=>{(s[_]===2&&r[_]===b||s[_]===3&&r[_]===E)&&(o[_]=g)});let h=12,c=new Map,u=_=>`${Math.floor(n[_*3]/h)},${Math.floor(n[_*3+1]/h)},${Math.floor(n[_*3+2]/h)}`,d=new Uint16Array(e);for(let _=0;_<e;_++){let b=u(_);c.has(b)||c.set(b,[]),c.get(b).push(_)}for(let _=0;_<e;_++){let b=n[_*3],E=n[_*3+1],g=n[_*3+2],w=Math.floor(b/h),R=Math.floor(E/h),T=Math.floor(g/h),F=0;for(let C=-1;C<=1;C++)for(let z=-1;z<=1;z++)for(let A=-1;A<=1;A++)for(let O of c.get(`${w+C},${R+z},${T+A}`)||[]){let k=n[O*3]-b,H=n[O*3+1]-E,G=n[O*3+2]-g;k*k+H*H+G*G<h*h&&F++}d[_]=F}let p=Array.from(d).sort((_,b)=>_-b),f=p[Math.floor(e*.08)],y=p[Math.floor(e*.97)];for(let _=0;_<e;_++)a[_]=1-.72*Math.max(0,Math.min(1,(d[_]-f)/Math.max(1,y-f)));let x=_=>{let b=[0,0,0],E=0;for(let g=0;g<e;g++)_(g)&&(b[0]+=n[g*3],b[1]+=n[g*3+1],b[2]+=n[g*3+2],E++);return b.map(g=>g/(E||1))},m=(_,b)=>{let E=-1,g=-1/0;for(let w=0;w<e;w++)if(_(w)){let R=b(w);R>g&&(g=R,E=w)}return[n[E*3],n[E*3+1],n[E*3+2]]},M=i.pair.map(([_,b,E,g,w])=>({x:_,y:b,z:E,strand:g,base:w,r:un.ATOM})),v=[];for(let _ of[0,1])for(let b of[0,1]){let E=M.filter(w=>w.strand===_&&w.base===b),g=w=>E.reduce((R,T)=>R+T[w],0)/E.length;v.push({x:g("x"),y:g("y"),z:g("z"),strand:_,base:b,r:b?3.3:3.6})}return Hu={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:M,beads:v,base:[un.PROTEIN,un.RNA,un.TARGET,un.OTHER],flankAt:i.flank.map((_,b)=>x(E=>o[E]===b)),held:x(_=>s[_]===1&&r[_]<=i.spacer+1||s[_]===2&&r[_]>30-i.spacer),labels:{protein:m(_=>s[_]===0,_=>-n[_*3+1]),rna:m(_=>s[_]===1,_=>Math.hypot(n[_*3],n[_*3+1],n[_*3+2]))}}}function nm(i,t,e){let n=Ta(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(_=>!ze(_)&&(!r||r.has(_.id))).sort((_,b)=>_.id<b.id?-1:_.id>b.id?1:0),l=new Set(a.map(_=>_.id));t&&t.notes.forEach(_=>{l.has(_.path)&&o.set(_.path,_.hits?"hit":"near")});let h=a.filter(_=>o.get(_.id)==="hit"),c=h.find(_=>_.id===e)||h[0]||null,u=c?a.indexOf(c):a.length>>1,d=a.slice(c?u+1:u),p=d.slice(0,s.flank.length).map(_=>_.id),f=d.slice(s.flank.length).map(_=>_.id),y=a.slice(0,u).reverse().map(_=>_.id),x=em(s.tails.near,f.length,s.step,{...un.COIL,axis:un.NEAR_AXIS}),m=em(s.tails.far,y.length,s.step,{...un.COIL,axis:un.FAR_AXIS}),M=new Map,v=new Map;return c&&(M.set(c.id,n.held),v.set(c.id,"held")),p.forEach((_,b)=>{M.set(_,n.flankAt[b]),v.set(_,"flank")}),[[f,x,"near"],[y,m,"far"]].forEach(([_,b,E])=>_.forEach((g,w)=>{M.set(g,[b[w*12],b[w*12+1],b[w*12+2]]),v.set(g,E)})),{pos:M,where:v,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:p,nearIds:f,farIds:y,near:x,far:m,scan:t||null}}var sb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Nt=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,ie=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,oi=i=>{let[,t,e]=i.split("-");return`${sb[+t-1]} ${+e}`},Qc=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var Aa=un.SCALE,Wu=28,rb=.3,Br=i=>[i[0]*Aa,-i[1]*Aa,-i[2]*Aa];function Zu(i,t,e){let n=new Le,s=new fe(t,e,i.n),r=new re,o=new Vt;for(let a=0;a<i.n;a++){r.makeScale(un.ATOM,un.ATOM,un.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],an).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(Aa),n.add(s),{root:n,mesh:s}}var im={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=Ta(),l=new Map(e.nodes.map(X=>[X.id,X])),h=X=>l.get(X)?l.get(X).name:X,c=new Nn(1,1),u=new Is,{root:d,mesh:p}=Zu(a,c,u);i.scene.add(d);let f=new re,y=new Vt,x=(X,Z)=>y.setRGB(X[0],X[1],X[2],an).multiplyScalar(Z),m=null,M=null,v=[],_={atoms:0,pairs:0,fine:0,beads:0},b=n.scan||null,E=n.selected||null,g=null,w=null,R=X=>{let Z=M.hits.get(X);return Z==="hit"?un.HIT:Z==="near"?un.NEAR:null},T=X=>w&&!w.has(X)?rb:1;function F(){for(let X=0;X<a.n;X++){let Z=a.flank[X]>=0?M.flankIds[a.flank[X]]:null,Q=Z?R(Z):null;p.setColorAt(X,x(Q||a.base[a.kind[X]],a.shade[X]*(Z?T(Z):1)))}p.instanceColor.needsUpdate=!0}function C(){m&&(d.remove(m),m.dispose());let X=[M.nearIds,M.farIds].reduce((Q,N)=>Q+Math.min(N.length,Wu)*a.pair.length+Math.max(0,N.length-Wu)*a.beads.length,0);m=new fe(c,u,Math.max(X,1)),m.count=X;let Z=0;_={atoms:a.n,pairs:M.nearIds.length+M.farIds.length,fine:0,beads:0},[[M.nearIds,M.near,!0],[M.farIds,M.far,!1]].forEach(([Q,N,U])=>Q.forEach((nt,K)=>{let tt=K<Wu,pt=K*12,gt=R(nt),_t=T(nt);tt?_.fine++:_.beads++;for(let ft of tt?a.pair:a.beads){f.makeScale(ft.r,ft.r,ft.r).setPosition(N[pt]+N[pt+3]*ft.x+N[pt+6]*ft.y+N[pt+9]*ft.z,N[pt+1]+N[pt+4]*ft.x+N[pt+7]*ft.y+N[pt+10]*ft.z,N[pt+2]+N[pt+5]*ft.x+N[pt+8]*ft.y+N[pt+11]*ft.z),m.setMatrixAt(Z,f);let lt=ft.strand===0===U?un.OTHER:un.TARGET;m.setColorAt(Z++,x(gt&&(ft.base||!tt)?gt:lt,(ft.base?.78:1)*_t))}})),_.atoms+=Z,d.add(m)}let z=()=>{if(!b)return`${Nt(M.all.length,"note")} \xB7 no guide`;let X=`\u201C${b.guide}\u201D${b.where?" "+b.where:""}`,Z=[...M.hits.values()].filter(Q=>Q==="near").length;return M.sites.length?`${X}: exact in ${Nt(M.sites.length,"note")} of ${M.all.length}${Z?` \xB7 look-alikes in ${Z}`:""}`:`${X}: no match in ${Nt(M.all.length,"note")}`},A={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},O=()=>M.sites.findIndex(X=>X.id===M.site);function k(X){let Z=M.sites.length;Z&&(g=M.sites[(O()+X+Z)%Z].id,et(),o())}function H(X){M.hits.get(X)==="hit"&&(g=X,et(),o())}function G(){t.stat(z());let X=[{text:"Cas9 protein",at:Br(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:b?`RNA \xB7 ${ie(b.guide,24)}`:"RNA",at:Br(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:Br(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:M.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!M.sites.length)return r("guide-scan");w=new Set(M.sites.map(Q=>Q.id)),Y(),o()}}],Z=M.site||(E&&M.pos.has(E)?E:null);if(Z&&X.unshift({text:ie(h(Z),34),at:Br(M.pos.get(Z)),strong:!0,dy:30,run:()=>s(Z),title:`Open ${h(Z)}`}),t.labels(X),t.chip(w?`Exact matches of \u201C${ie(b.guide,24)}\u201D`:null,()=>{w=null,Y(),o()}),!b)t.controls({lines:[`${Nt(M.all.length,"note")}, a base pair each. No guide yet.`],buttons:[A]});else if(!M.sites.length)t.controls({lines:[`No \u201C${ie(b.guide,24)}\u201D in these ${Nt(M.all.length,"note")}.`],buttons:[A]});else{let Q=M.sites.length===1;t.controls({lines:[`Site ${O()+1} of ${M.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:Q,run:()=>k(-1)},{label:h(M.site),title:`Open ${h(M.site)}`,wide:!0,run:()=>s(M.site)},{label:"\u203A",title:"Next site",off:Q,run:()=>k(1)}]})}}function Y(){F(),C(),G()}function et(){M=nm(e.nodes,b,g),w&&!M.sites.length&&(w=null),v=[];for(let[X,Z]of M.pos){let Q=M.where.get(X);v.push({at:Br(Z),r:(Q==="held"?14:Q==="flank"?6:7)*Aa,key:{kind:"note",id:X,tip:h(X)}})}Y()}function q(){E&&M.hits.get(E)==="hit"&&M.site!==E?(g=E,et()):g=M.site}return et(),q(),{targets:()=>v,click(X){E=X.id,M.hits.get(X.id)==="hit"?(g=X.id,et()):G(),s(X.id)},update(X){"scan"in X&&(b=X.scan||null,w=null),"selected"in X&&(E=X.selected||null),et(),q()},stat:z,today(){if(!M.site)return null;let X=M.sites.length;return{text:`Cas9 is on ${h(M.site)}: site ${O()+1} of ${X} for \u201C${b.guide}\u201D`,label:X>1?"Next site":"Open it",run:()=>X>1?k(1):s(M.site)}},api:{layout:()=>M,drew:()=>_,at:X=>M.pos.has(X)?Br(M.pos.get(X)):null,step:k,go:H,highlighted:()=>w?[...w]:null}}}};var ob=new W(0,1,0),Yu=new W,$c=new W,sm=new W,ab=new W,rm=new Je,lb=new Vt;function Bs(i,t,e,n){Yu.set(t[0],t[1],t[2]),$c.set(e[0],e[1],e[2]).sub(Yu);let s=$c.length()||1e-6;return sm.copy(Yu).addScaledVector($c,.5),rm.setFromUnitVectors(ob,$c.multiplyScalar(1/s)),i.compose(sm,rm,ab.set(n,s,n))}function bn(i,t,e,n){let s=new fe(i,t,Math.max(1,e.length)),r=new re;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,lb.set(l))}),s}var Xu=null;function Ju(){if(Xu||typeof document>"u")return Xu;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Xu=new ei(i)}function Be(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new xe().setAttribute("position",new $t(new Float32Array(Math.max(1,i)*3),3)),o=new Rs(r,new ss({color:n,size:e*2,map:Ju(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:Cn,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let u=t(c,l);h.setXYZ(c,u[0],u[1],u[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function Yn(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var Te=(i,t,e)=>"#"+new Vt(i).lerp(new Vt(t),e).getHexString();var Kc=18,om=4,th="#facc15",am="#7dd3fc",lm=10,cb=6,eh=34,hb=6.5,ub=2.5,ju=12;function db(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([m,M],v)=>{for(let _=m;_<=M&&_<t.n;_++)s[_]=v});let a=t.X.map(m=>[m[0]*Kc,m[1]*Kc,(m[2]||0)*Kc]),l=a.map(m=>[...m]),h=[],c=e?1:0,u=e?0:1,d=e?-1:1,p=0;n.forEach((m,M)=>{let v=l.map((w,R)=>R).filter(w=>s[w]===M),_=[0,1,2].map(w=>v.reduce((R,T)=>R+a[T][w]/v.length,0)),b=hb*Math.cbrt(v.length/(t.n/n.length)),E=Math.max(0,...v.map(w=>Math.hypot(...a[w].map((R,T)=>R-_[T])))),g=[0,0,0];g[c]=d*(p+b),g[u]=(M%2?-1:1)*b*(e?1.5:.3),g[2]=(M%2?1:-1)*b*.25,p+=2*b+ub,v.forEach((w,R)=>{let T=E>1e-9?a[w].map((F,C)=>(F-_[C])*(b/E)):[Math.cos(R*2.4)*b*.6,(R/v.length-.5)*b,Math.sin(R*2.4)*b*.6];l[w]=T.map((F,C)=>F+g[C])}),h.push({c:g,r:b})});let f=t.loops.map(m=>{let M=l[m.a],v=l[m.b],_=[0,1,2].map(b=>(M[b]+v[b])/2);return _[u]+=Math.hypot(...M.map((b,E)=>b-v[E]))*(e?.28:.42),_}),y=[...l,...t.loops.map((m,M)=>f[M].map((v,_)=>(v+(l[m.a][_]+l[m.b][_])/2)/2))],x=[0,1,2].map(m=>(Math.min(...y.map(M=>M[m]))+Math.max(...y.map(M=>M[m])))/2);for(let m of[...l,...f,...h.map(M=>M.c)])for(let M=0;M<3;M++)m[M]-=x[M];i.rows.forEach((m,M)=>{for(let v of new Set(m)){let _=i.ids[v];r.has(_)||r.set(_,[]),r.get(_).push(M)}});for(let[m,M]of r){let v=h.map((F,C)=>M.filter(z=>s[z]===C).length),_=v.lastIndexOf(Math.max(...v)),b=M.filter(F=>s[F]===_),E=[0,0,0],g=Ie(m),w=g%628/100,R=(g>>>10)%314/100-1.57,T=Kc*.07;for(let F of b)for(let C=0;C<3;C++)E[C]+=l[F][C]/b.length;o.set(m,[E[0]+Math.cos(w)*Math.cos(R)*T,E[1]+Math.sin(R)*T,E[2]+Math.sin(w)*Math.cos(R)*T])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:f}}function fb(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var cm={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,u=r.fold,d=u.n;if(d<om){let J=()=>`${Nt(d,"day")} of journals`;return t.stat(J()),t.controls({at:"centre",lines:[`Genome fold needs ${om} days of journals that name notes.`,`${Nt(d,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:J,today:()=>null,api:{empty:!0}}}let p=(i.camera.aspect||1)<1,f=db(c,u,p),y=new Map(s.nodes.map(J=>[J.id,J])),x=hn(s.nodes),m=[...f.notes.keys()].filter(J=>y.has(J)),M=new Map(m.map(J=>[J,x(y.get(J))])),v=J=>.12+.34*Math.sqrt(Math.max(0,M.get(J))),_=l.palette,b=J=>_[J%_.length],E=new re,g=new Vt,w=J=>(i.scene.add(J),J),R=p,T=new br(f.beads.map(J=>new W(...J)),!1,"centripetal");T.getPointAt=(J,Dt)=>T.getPoint(J,Dt),T.getTangentAt=(J,Dt)=>T.getTangent(J,Dt);let F=(d-1)*ju,C=10,z=new rs(T,F,.13,C),A=[];for(let J=0;J<=F;J++){let Dt=Math.min(Math.floor(J/ju),d-2),bt=f.domainOf[Dt],Gt=f.domainOf[Dt+1],Ot=J/ju-Dt;g.set(b(Ot<.5?bt:Gt)),bt!==Gt&&g.lerp(new Vt(l.bg),.55*Math.sin(Math.PI*Ot));for(let Lt=0;Lt<=C;Lt++)A.push(g.r,g.g,g.b)}z.setAttribute("color",new $t(A,3));let O=w(new ae(z,new Oe({vertexColors:!0,roughness:.4,metalness:.15}))),k=w(new fe(new _e(1,20,14),new Oe({roughness:.35,metalness:.15}),d)),H=w(new fe(new _e(1,16,12),new Oe({roughness:.4}),Math.max(m.length,1)));H.count=m.length,H.frustumCulled=k.frustumCulled=!1;function G(J,Dt){let bt=[...new Set(c.rows[J].filter(Lt=>c.rows[Dt].includes(Lt)))].map(Lt=>c.ids[Lt]),Gt=Qc(c.days[J],c.days[Dt]),Ot=`${oi(c.days[J])} and ${oi(c.days[Dt])}`;return{a:J,b:Dt,ids:bt,apart:Gt,pair:Ot,tip:`${Ot}: ${Nt(bt.length,"note")} named on both, ${Nt(Gt,"day")} apart`}}let Y=new ye({color:th,transparent:!0,opacity:.8}),et=new _e(.24,12,8),q=u.loops.map((J,Dt)=>{let bt=f.beads[J.a],Gt=f.beads[J.b],Ot=new Oi(new W(...bt),new W(...f.arcs[Dt]),new W(...Gt)),Lt=Ot.getPoint(.5),oe=w(new ae(new rs(Ot,32,.035+.015*Math.min(4,J.count),6),Y)),Fe=w(new ae(et,Y));return Fe.position.copy(Lt),{...G(J.a,J.b),k:Dt,count:J.count,arc:Ot,body:oe,dot:Fe,mid:[Lt.x,Lt.y,Lt.z]}}),X=[...q].sort((J,Dt)=>Dt.count-J.count||Dt.apart-J.apart||J.k-Dt.k),Z=new Vi(1,1.18,40),Q=J=>w(new ae(Z,new ye({color:J,side:Ce,fog:!1}))),N=Q(l.fg),U=Q(l.accent);N.position.set(...f.beads[d-1]),N.scale.setScalar(.62);let nt=w(new pn(new xe,new $e({color:l.accent,transparent:!0,opacity:.7})));nt.frustumCulled=!1;let K=eh/d,tt=J=>-eh/2+(J+.5)*K,pt=(J,Dt)=>[tt(J),0,tt(Dt)],gt=fb(c.rows),_t=gt.reduce((J,Dt)=>Math.max(J,Dt.count),1),ft=[...f.beads.map((J,Dt)=>({i:Dt,j:Dt})),...gt.flatMap(J=>[{i:J.a,j:J.b,count:J.count},{i:J.b,j:J.a,count:J.count}])],lt=new Set(q.map(J=>`${J.a}-${J.b}`)),At=w(new fe(new Ue(K*.88,.1,K*.88),new ye({fog:!1,toneMapped:!1}),ft.length));At.frustumCulled=!1;let Pt=[];u.domains.forEach(([J,Dt],bt)=>{let Gt=tt(J)-K/2,Ot=tt(Math.min(Dt,d-1))+K/2,Lt=[Gt,.1,Gt,Ot,.1,Gt,Ot,.1,Gt,Ot,.1,Ot,Ot,.1,Ot,Gt,.1,Ot,Gt,.1,Ot,Gt,.1,Gt];Pt.push(w(new pn(new xe().setAttribute("position",new $t(Lt,3)),new $e({color:b(bt),fog:!1}))))});let Tt=r.selected||null,Ct=null,j=null,Rt=!e.tilted,kt=[],Yt=()=>Ct&&f.notes.has(Ct)?Ct:Tt&&f.notes.has(Tt)?Tt:null,jt=null;function it(){let J=Yt();if(j)return q.filter(bt=>bt.a===j.a&&bt.b===j.b);let Dt=jt===null?[]:q.filter(bt=>bt.a===jt||bt.b===jt);return Dt.length?Dt:J?q.filter(bt=>bt.ids.includes(J)):X.slice(0,lm)}let ue=7,te=Be(ue,(J,Dt)=>T.getPoint(((Dt*5-J*.18)%d+d)%d/d).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ce=lm*2,B=Be(ce,(J,Dt)=>{let bt=kt.length,Gt=J%Math.max(1,2*bt),Ot=kt[Gt%Math.max(1,bt)];return Ot?Ot.arc.getPoint((Dt*.12+(Gt>=bt?.5:0)+Gt%bt*.137)%1).toArray():f.beads[d-1]},{size:4,color:th,opacity:1}),It=[te,B],Mt=0;for(let J of It)w(J.object);i.sky({top:"#04060c",haze:"#0e121c"});let ot=J=>y.get(J)?y.get(J).name:J,D=()=>`${Nt(d,"day")} \xB7 ${Nt(u.domains.length,"stretch","stretches")} \xB7 ${Nt(u.loops.length,"loop")}`,S=X[0]||null,V=[...m].sort((J,Dt)=>M.get(Dt)-M.get(J)).slice(0,R?4:cb),$=J=>J.filter(Dt=>y.has(Dt));function rt(){let J=Yt(),Dt=J?new Set(f.daysOf.get(J)):null,bt=j?new Set(j.ids):null;for(let Ot=0;Ot<d;Ot++){let Lt=j&&(j.a===Ot||j.b===Ot),oe=Lt?.55:Dt&&Dt.has(Ot)?.45:.24;E.makeScale(oe,oe,oe).setPosition(...f.beads[Ot]),k.setMatrixAt(Ot,E),k.setColorAt(Ot,g.set(b(f.domainOf[Ot])).multiplyScalar(Dt&&!Dt.has(Ot)||j&&!Lt?.35:1))}m.forEach((Ot,Lt)=>{let oe=v(Ot)*(Ot===J||bt&&bt.has(Ot)?1.35:1);E.makeScale(oe,oe,oe).setPosition(...f.notes.get(Ot)),H.setMatrixAt(Lt,E),H.setColorAt(Lt,g.set(_[(y.get(Ot).cluster||0)%_.length]).multiplyScalar(bt&&!bt.has(Ot)||J&&Ot!==J?.25:.8))});for(let Ot of[k,H])Ot.instanceMatrix.needsUpdate=!0,Ot.instanceColor&&(Ot.instanceColor.needsUpdate=!0),Ot.boundingSphere=null;let Gt=[];if(J)for(let Ot of f.daysOf.get(J))Gt.push(...f.notes.get(J),...f.beads[Ot]);nt.geometry.dispose(),nt.geometry=new xe().setAttribute("position",new $t(Gt,3))}function ut(){let J=Yt(),Dt=J?new Set(f.daysOf.get(J)):null;ft.forEach((bt,Gt)=>{let Ot=j&&(bt.i===j.a&&bt.j===j.b||bt.i===j.b&&bt.j===j.a),Lt=!j&&!Dt?!0:Ot||Dt&&Dt.has(bt.i)&&Dt.has(bt.j)||j&&bt.i===bt.j&&(bt.i===j.a||bt.i===j.b);bt.i===bt.j?g.set(b(f.domainOf[bt.i])):g.set(Te(l.bg,lt.has(`${Math.min(bt.i,bt.j)}-${Math.max(bt.i,bt.j)}`)?th:am,.3+.7*(bt.count/_t))),Ot&&g.set(l.fg),Lt||g.lerp(new Vt(l.bg),.75),E.makeScale(1,1,1).setPosition(...pt(bt.i,bt.j)),At.setMatrixAt(Gt,E),At.setColorAt(Gt,g)}),At.instanceMatrix.needsUpdate=!0,At.instanceColor&&(At.instanceColor.needsUpdate=!0),At.boundingSphere=null}let mt=J=>({title:`Open the journal of ${c.days[J]}`,run:()=>o(c.paths[J])});function at(){let J=Yt(),Dt=[],bt=(Gt,Ot)=>({text:ie(ot(Gt),26),at:f.notes.get(Gt),dy:14,run:()=>ct(Gt),title:`Open ${ot(Gt)}`,...Ot});if(Rt){u.domains.forEach(([Ot,Lt],oe)=>{Lt-Ot>=3&&Dt.push({text:oi(c.days[Ot]),at:[tt(Ot),0,-eh/2-1],color:b(oe)})});let Gt=j?[j.a,j.b]:J?f.daysOf.get(J).slice(-3):[0,d-1];for(let Ot of Gt)Dt.push({text:oi(c.days[Ot]),at:[-eh/2-2.6,0,tt(Ot)],strong:!!j,...j?mt(Ot):{}})}else{if(J&&Dt.push(bt(J,{text:ie(ot(J),34),strong:!0,dy:-22})),j)for(let Gt of[j.a,j.b])Dt.push({text:oi(c.days[Gt]),at:f.beads[Gt],strong:!0,dy:-20,...mt(Gt)});j||u.domains.forEach(([Gt,Ot],Lt)=>{let oe=f.knots[Lt];Ot-Gt>=3&&Dt.push({text:`${oi(c.days[Gt])} \u2013 ${oi(c.days[Math.min(Ot,d-1)])}`,at:[oe.c[0],oe.c[1]-oe.r,oe.c[2]],color:b(Lt),dy:16,strong:!0})});for(let Gt of j?$(j.ids).slice(0,6):J?[]:V)Gt!==J&&Dt.push(bt(Gt))}t.labels(Dt)}function dt(){let J=Tt&&f.notes.has(Tt)&&y.has(Tt)?Tt:null,Dt={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},bt={label:"Clear",title:"Show the whole strand",run:()=>ht(null)},Gt=Rt?"A square is two days: press one":"Pick a day, a note or a loop",Ot=S?[{label:"Strongest loop",title:S.tip,run:()=>P(S)}]:[];if(j){let Lt=$(j.ids);Gt=Lt.length?`${j.pair} both name ${ie(Lt.map(ot).join(", "),R?40:80)}`:`${j.pair} name no note in common`,Ot=[...Lt.slice(0,R?1:3).map(oe=>({label:ie(ot(oe),18),title:`Open ${ot(oe)}`,run:()=>ct(oe)})),...R?[]:[j.a,j.b].map(oe=>({label:oi(c.days[oe]),...mt(oe)})),bt]}else if(J){let Lt=q.filter(oe=>oe.ids.includes(J));Gt=`${ie(ot(J),40)} \xB7 named on ${Nt(f.daysOf.get(J).length,"day")} \xB7 in ${Nt(Lt.length,"loop")}`,Ot=[...Lt.length?[{label:"Its strongest loop",title:Lt[0].tip,run:()=>P(X.find(oe=>oe.ids.includes(J)))}]:[],bt]}t.controls({lines:[Gt],buttons:[...Ot,Dt]})}function zt(){kt=Rt?[]:it();for(let J of q)J.body.visible=J.dot.visible=kt.includes(J);for(let J of[O,k,H,nt,te.object])J.visible=!Rt;N.visible=!Rt,B.object.visible=!Rt&&kt.length>0,At.visible=Rt;for(let J of Pt)J.visible=Rt;U.visible=!Rt&&!!(Tt&&f.notes.has(Tt)&&y.has(Tt)),U.visible&&(U.position.set(...f.notes.get(Tt)),U.scale.setScalar(v(Tt)+.25)),Rt?ut():rt(),B.tick(Mt),at(),dt(),t.stat(D())}function P(J){j=J,jt=null,zt(),h()}function ht(J){Tt=J,j=null,zt(),h()}function ct(J){Tt=J,j=null,zt(),h(),o(J)}let Ft=J=>`${c.days[J]} \xB7 ${Nt(new Set(c.rows[J]).size,"note")} named`,Bt=[...f.beads.map((J,Dt)=>({at:J,r:.4,key:{kind:"day",id:Dt,tip:Ft(Dt)}})),...m.map(J=>({at:f.notes.get(J),r:v(J),key:{kind:"note",id:J,tip:ot(J)}}))],Wt=[...f.beads.map((J,Dt)=>({at:pt(Dt,Dt),r:K*.45,key:{kind:"day",id:Dt,tip:Ft(Dt)}})),...gt.flatMap(J=>{let Dt=G(J.a,J.b).tip;return[[J.a,J.b],[J.b,J.a]].map(([bt,Gt])=>({at:pt(bt,Gt),r:K*.45,key:{kind:"cell",id:`${bt}-${Gt}`,tip:Dt}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${u.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:b(0),text:"a day; one colour a stretch"},{color:th,text:"a loop: far-apart days, same notes"},{color:am,text:"grid: notes two days share"}],insights:S?[{text:`Strongest loop: ${S.pair} name the same ${Nt(S.count,"note")}, ${Nt(S.apart,"day")} apart.`,label:"Show it",run:()=>P(S)}]:[]}),zt(),{targets:()=>Rt?Wt:[...Bt,...kt.map(J=>({at:J.mid,r:.7,under:!0,key:{kind:"loop",id:J.k,tip:J.tip}}))],click(J){if(J.kind==="note")ct(J.id);else if(J.kind==="day")o(c.paths[J.id]);else if(J.kind==="loop")P(q[J.id]);else{let[Dt,bt]=J.id.split("-").map(Number),Gt=Math.min(Dt,bt),Ot=Math.max(Dt,bt);P(q.find(Lt=>Lt.a===Gt&&Lt.b===Ot)||G(Gt,Ot))}},hover(J){let Dt=J&&J.kind==="note"?J.id:null,bt=!Rt&&J&&J.kind==="day"?J.id:null;J&&J.kind==="loop"||(Dt!==Ct||bt!==jt)&&(Ct=Dt,jt=bt,zt())},frame(){N.quaternion.copy(i.camera.quaternion),U.quaternion.copy(i.camera.quaternion)},relabel(){Rt=!e.tilted,jt=Ct=null,zt(),h()},update(J){"selected"in J&&(Tt=J.selected||null,j=null,zt())},tick(J){Mt=J;for(let Dt of It)Dt.tick(J)},fits:J=>J<1===R,stat:D,today:()=>S?{text:`Strongest loop: ${S.pair} name the same ${Nt(S.count,"note")}, ${Nt(S.apart,"day")} apart`,label:"Show them",run:()=>P(S)}:null,api:{layout:()=>f,loops:()=>q.map(J=>({a:J.a,b:J.b,count:J.count,ids:J.ids,mid:J.mid})),drawn:()=>kt.map(J=>J.k).sort((J,Dt)=>J-Dt),shown:()=>j&&j.k!==void 0?j.k:null,pair:()=>j?{a:j.a,b:j.b,ids:j.ids}:null,cell:pt,selected:()=>Tt,notes:()=>m,show:J=>P(q[J])},dispose(){for(let J of It)i.scene.remove(J.object),J.object.geometry.dispose(),J.object.material.dispose();Y.dispose(),et.dispose(),Z.dispose()}}}};var Vs=18,ps="#60a5fa",Os="#f59e0b",Ra=864e5,ai=Vs*.8,pb=600,mb=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],gb=140,nh={long:40,across:24,tallLong:42,tallAcross:20};function xb(i,t){let e=new Map;for(let o of i)!ze(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/Ra);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function sh(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var ih=i=>2+.45*Math.abs(i),um=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},dm=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function fm(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var pm=i=>{let t=fm(i);return e=>(t(e)-.5)*ai*2},mm=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function hm(i,t,e=null){let{from:n,to:s}=um(t),r=pm(t),{byId:o,clusters:a}=dm(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((f,y)=>({cluster:f,angle:y*l})),c=e&&t.day.has(e)?sh(t.older,e):null,u=c&&sh(t.newer,e),d=c?r(t.day.get(e)):0,p=new Map;for(let f of t.day.keys()){let[y,x]=mm(Ie(f)),m=a.indexOf(o.get(f).cluster||0)*l+(y-.5)*l*.8,M=r(t.day.get(f)),v=Vs*(.25+.65*x);if(c){let _=ih(M-d);v=f===e?0:c.has(f)||u.has(f)?_*(.2+.65*x):Math.max(v,_+2+3*x)}p.set(f,[Math.cos(m)*v,M,Math.sin(m)*v])}return{pos:p,from:n,to:s,sectors:h,axis:[[0,-ai,0],[0,ai,0]]}}function yb(i,t,e){let{from:n,to:s}=um(t),r=fm(t),{byId:o,clusters:a}=dm(i,t),l=e?nh.tallLong:nh.long,h=e?nh.tallAcross:nh.across,c=h/Math.max(a.length,1),u=a.map((f,y)=>({cluster:f,at:-h/2+(y+.5)*c,width:c})),d=f=>(r(f)-.5)*l,p=new Map;for(let f of t.day.keys()){let[y]=mm(Ie(f)),x=u[a.indexOf(o.get(f).cluster||0)],m=d(t.day.get(f)),M=x.at+(y-.5)*x.width*.7;p.set(f,e?[M,0,m]:[m,0,M])}return{pos:p,lanes:u,long:l,across:h,from:n,to:s,timeAt:d}}function _b(i,t){let e=new Date(i*Ra),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/Ra<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/Ra;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${mb[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var qu=i=>new Date(i*Ra).toISOString().slice(0,10),gm={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let u=xb(s.nodes,s.links),d=[...u.day.keys()];if(d.length<2){let S=()=>Nt(d.length,"dated note");return t.stat(S()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${Nt(d.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:S,today:()=>null,api:{empty:!0}}}let p=new Map(s.nodes.map(S=>[S.id,S])),f=hn(s.nodes),y=S=>p.get(S).name,x=new Map((s.clusters||[]).map(S=>[S.id,S.name])),m=S=>.28+.62*Math.sqrt(Math.max(0,f(p.get(S)))),M=h.palette,v=S=>M[(p.get(S).cluster||0)%M.length],_=new re,b=new Vt,E=(S,V=i.scene)=>(V.add(S),S),g=(S,V,$)=>new pn(new xe().setAttribute("position",new $t(S,3)),new $e({color:V,transparent:!0,opacity:$,depthWrite:!1})),w=S=>{for(let V of[...S.children])S.remove(V),V.geometry&&V.geometry.dispose(),V.material&&V.material.dispose()},R=(i.camera.aspect||1)<1,T=yb(s.nodes,u,R),{from:F,to:C}=T,z=pm(u),A=_b(F,C).reduceRight((S,V)=>!S.length||z(S[0].day)-z(V.day)>ai*.16?[V,...S]:S,[]),O=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),k=r.selected&&u.day.has(r.selected)?r.selected:null,H=null,G=!e.tilted,Y=hm(s.nodes,u,k),et=()=>G?T.pos:Y.pos,q=new Map(d.map(S=>[S,[...et().get(S)]])),X=null,Z=new Map,Q=S=>(Z.has(S)||Z.set(S,{past:sh(u.older,S),future:sh(u.newer,S)}),Z.get(S)),N=()=>k||H,U=E(new fe(new _e(1,20,14),new Oe({roughness:.35,metalness:.15}),d.length));U.frustumCulled=!1;let nt=[];for(let[S,V]of u.older)for(let $ of V)nt.push([$,S]);let K=E(g(new Array(nt.length*6).fill(0),h.muted,.14));K.frustumCulled=!1;let tt=E(new Le),pt=E(new Le),gt=E(new Le),_t=[],ft=null,lt=Be(24,(S,V)=>[0,((S/24+V*.03)%1-.5)*ai*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});E(lt.object),i.sky({top:"#03050b",haze:"#0b1020"});let At=A.map(()=>[0,0,0]);function Pt(){if(w(gt),G){let V=T.across/2,$=[],rt=(ut,mt)=>R?[mt,-.4,ut]:[ut,-.4,mt];for(let ut of A){let mt=T.timeAt(ut.day);$.push(...rt(mt,-V),...rt(mt,V))}for(let ut of T.lanes)$.push(...rt(-T.long/2,ut.at-ut.width/2),...rt(T.long/2,ut.at-ut.width/2));$.push(...rt(-T.long/2,V),...rt(T.long/2,V)),E(g($,h.muted,.22),gt);return}E(g([...Y.axis[0],...Y.axis[1]],h.muted,.5),gt),[-ai,...A.map(V=>z(V.day))].forEach((V,$)=>{let rt=[],ut=Vs*1.05;for(let at=0;at<96;at++)rt.push(Math.cos(at/96*Math.PI*2)*ut,V,Math.sin(at/96*Math.PI*2)*ut);E(new Fo(new xe().setAttribute("position",new $t(rt,3)),new $e({color:ps,transparent:!0,opacity:$?.22:.45,depthWrite:!1})),gt);let mt=E(new ae(new Bi(ut,96),new ye({color:"#16233f",transparent:!0,opacity:$?.05:.4,side:Ce,depthWrite:!1})),gt);mt.rotation.x=-Math.PI/2,mt.position.y=V})}function Tt(){if(w(pt),!k||G)return;let S=Y.pos.get(k)[1],V=Q(k);for(let[$,rt,ut,mt]of[[S+ai,ps,-1,V.past.size],[ai-S,Os,1,V.future.size]]){if($<.5||!mt)continue;let at=ih(0),dt=ih($),zt=E(new ae(new we(ut>0?dt:at,ut>0?at:dt,$,72,1,!0),new Oe({color:rt,emissive:rt,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:Ce,depthWrite:!1})),pt);zt.position.y=S+ut*$/2;let P=[];for(let ht=0;ht<72;ht++){let ct=ht/72*Math.PI*2,Ft=(ht+1)/72*Math.PI*2;for(let[Bt,Wt]of[[dt,S+ut*$],[at,S]])P.push(Math.cos(ct)*Bt,Wt,Math.sin(ct)*Bt,Math.cos(Ft)*Bt,Wt,Math.sin(Ft)*Bt);ht%6===0&&P.push(Math.cos(ct)*at,S,Math.sin(ct)*at,Math.cos(ct)*dt,S+ut*$,Math.sin(ct)*dt)}E(g(P,rt,.28),pt)}}function Ct([S,V]){let $=new W(...q.get(S)),rt=new W(...q.get(V)),ut=$.clone().add(rt).multiplyScalar(.5),mt=$.distanceTo(rt)*.14;if(G)ut.add(R?new W(mt,0,0):new W(0,0,-mt));else{let at=new W(ut.x,0,ut.z);at.lengthSq()>.01&&ut.add(at.normalize().multiplyScalar(mt))}return new Oi($,ut,rt)}function j(){w(tt),ft&&(ft.object.removeFromParent(),ft.object.geometry.dispose(),ft.object.material.dispose(),ft=null);let S=N(),V=S?Q(S):null;if(_t=S?nt.filter(([at,dt])=>V.past.has(at)&&(dt===S||V.past.has(dt))||V.future.has(dt)&&(at===S||V.future.has(at))):[],K.material.opacity=S?.04:.14,!_t.length)return;let $=_t.map(Ct),rt=[[],[]];_t.forEach(([at,dt],zt)=>{let P=V.future.has(dt),ht=at===S||dt===S;if(_t.length<=gb)E(new ae(new rs($[zt],20,ht?.1:.05,6),new ye({color:P?Os:ps,transparent:!0,opacity:ht?.95:.6})),tt);else{let ct=$[zt].getPoints(12);for(let Ft=0;Ft<12;Ft++)rt[P?1:0].push(...ct[Ft].toArray(),...ct[Ft+1].toArray())}}),rt.forEach((at,dt)=>{at.length&&E(g(at,dt?Os:ps,.7),tt)});let ut=Math.min($.length,80),mt=new W;ft=Be(ut*2,(at,dt)=>$[at%ut].getPoint((dt*.25+Math.floor(at/ut)*.5+at%ut*.137)%1,mt).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),E(ft.object),ft.tick(0)}function Rt(){let S=N(),V=S?Q(S):null;d.forEach((rt,ut)=>{let mt=!V||rt===S||V.past.has(rt)||V.future.has(rt),at=m(rt)*(rt===S?1.4:mt?1:.6)*(G?.75:1);_.makeScale(at,at,at).setPosition(...q.get(rt)),U.setMatrixAt(ut,_),V?rt===S?b.set(h.accent):V.past.has(rt)?b.set(ps):V.future.has(rt)?b.set(Os):b.set(v(rt)).multiplyScalar(.25):b.set(v(rt)),U.setColorAt(ut,b)}),U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),U.boundingSphere=null;let $=K.geometry.attributes.position;nt.forEach(([rt,ut],mt)=>{$.array.set(q.get(rt),mt*6),$.array.set(q.get(ut),mt*6+3)}),$.needsUpdate=!0,K.geometry.computeBoundingSphere()}let kt=()=>k?`${y(k)} \xB7 ${Nt(Q(k).past.size,"note")} in its past \xB7 ${Nt(Q(k).future.size,"note")} in its future`:`${Nt(d.length,"dated note")} \xB7 ${Nt(nt.length,"link")} \xB7 ${Qc(qu(F),qu(C))} days`,Yt=S=>[...S].sort((V,$)=>f(p.get($))-f(p.get(V)));function jt(){let S=N(),V=S?Q(S):null,$=[],rt=[],ut=(mt,at)=>({text:ie(y(mt),28),at:q.get(mt),dy:-16,run:()=>ot(mt),title:`Open ${y(mt)}`,...at});if(S){$.push(ut(S,{text:ie(y(S),34),strong:!0,dy:-20}));for(let[mt,at,dt]of[[u.older.get(S),ps,16],[u.newer.get(S),Os,-16]])for(let zt of Yt(mt).slice(0,4))$.push(ut(zt,{color:at,dy:dt}));G||(V.past.size&&$.push({text:`Rested on ${V.past.size}`,at:[0,-ai,0],dy:16,color:ps,strong:!0}),V.future.size&&$.push({text:`Could have touched ${V.future.size}`,at:[0,ai,0],dy:-16,color:Os,strong:!0}))}if(A.forEach((mt,at)=>$.push({text:mt.text,at:At[at],color:h.muted,dy:G&&!R?14:0})),G)T.lanes.forEach((mt,at)=>{let dt=-T.long/2-.6,zt=mt.at;rt.push({text:ie(x.get(mt.cluster)||"No topic",R?12:22),at:R?[zt,0,dt]:[dt,0,zt-mt.width*.32],color:M[mt.cluster%M.length],...R?{dy:-(at%3)*22}:{side:"right",dx:12}})});else if(!S)for(let mt of Y.sectors.slice(0,6))$.push({text:ie(x.get(mt.cluster)||"No topic",20),at:[Math.cos(mt.angle)*Vs*.95,ai+3,Math.sin(mt.angle)*Vs*.95],color:M[mt.cluster%M.length]});if(!S)for(let mt of Yt(d).slice(0,4))$.push(ut(mt));$.splice(S?1:$.length,0,...rt),t.labels($)}function it(){A.forEach((S,V)=>{let $=At[V];if(G){let rt=T.timeAt(S.day),ut=-T.across/2-.7;$.splice(0,3,...R?[T.across/2+.6,0,rt]:[rt,0,-ut])}else $.splice(0,3,-Math.cos(e.yaw)*Vs*1.1,z(S.day),Math.sin(e.yaw)*Vs*1.1)})}function ue(){let S=k,V=(mt,at)=>[...mt].sort((dt,zt)=>at*(u.day.get(dt)-u.day.get(zt)))[0],$=S&&V(u.older.get(S),-1),rt=S&&V(u.newer.get(S),1),ut=te();t.controls({lines:S?[`${ie(y(S),40)} \xB7 ${oi(qu(u.day.get(S)))}`]:["Pick a note to open its cones"],buttons:[...$?[{label:"Earlier",title:`Step back to ${y($)}`,run:()=>ot($)}]:[],...rt?[{label:"Later",title:`Step on to ${y(rt)}`,run:()=>ot(rt)}]:[],...S?[{label:"Clear",title:"Show every note",run:()=>Mt(null)}]:ut?[{label:"Furthest reach",title:`Show ${y(ut)}`,run:()=>ot(ut)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let te=()=>{let S=d.reduce((V,$)=>V&&Q(V).future.size>=Q($).future.size?V:$,null);return S&&Q(S).future.size?S:null};function ce(){j(),Rt(),jt(),t.stat(kt()),ue()}function B(){Y=hm(s.nodes,u,k),X={start:performance.now(),from:new Map(d.map(S=>[S,[...q.get(S)]]))},lt.object.visible=!G,Tt(),c()}function It(){if(!X)return;let S=O?1:Math.min(1,(performance.now()-X.start)/pb),V=S*S*(3-2*S),$=et();for(let rt of d){let ut=X.from.get(rt),mt=$.get(rt),at=q.get(rt);for(let dt=0;dt<3;dt++)at[dt]=ut[dt]+(mt[dt]-ut[dt])*V}S>=1&&(X=null),j(),Rt(),X&&c()}function Mt(S){k=S&&u.day.has(S)?S:null,H=null,B(),ce()}function ot(S){Mt(S),a(S)}let D=te();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:ps,text:"what it rested on"},{color:Os,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:D?[{text:`${ie(y(D),40)} reaches the most: ${Nt(Q(D).future.size,"note")} in its future.`,label:"Show it",run:()=>ot(D)}]:[]}),w(pt),Pt(),Tt(),it(),lt.object.visible=!G,ce(),{targets:()=>d.map(S=>({at:q.get(S),r:m(S),key:{kind:"note",id:S,tip:`${y(S)} \xB7 ${p.get(S).born}`}})),tick(S){lt.tick(S),ft&&ft.tick(S)},frame(){It(),it()},click(S){S.kind==="note"&&ot(S.id)},hover(S){let V=S&&S.kind==="note"?S.id:null;V!==H&&(H=V,k||(j(),Rt(),jt()))},update(S){"selected"in S&&S.selected!==k&&Mt(S.selected)},relabel(){G=!e.tilted,Pt(),B(),it(),ce()},fits:S=>S<1===R,keep:()=>G&&R?[[0,0,-T.long/2-T.long*.13]]:[],stat:kt,today:()=>{let S=te();return S?{text:`${y(S)} reaches the most: ${Nt(Q(S).future.size,"note")} in its future`,label:"Show it",run:()=>{Mt(S),c()}}:null},api:{layout:()=>Y,graph:()=>u,cones:S=>Q(S),selected:()=>k,notes:()=>d,pos:()=>Object.fromEntries(q),settled:()=>!X,lit:()=>k?_t.length:0,walls:()=>pt.children.filter(S=>S.isMesh).length,curves:()=>tt.children.length,coneRadius:ih},dispose(){w(tt),w(pt),w(gt)}}}};function Ca(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!ze(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function Or(i,t,{max:e=120,hubs:n=0}={}){let s=hn(i),{own:r,adj:o}=Ca(i,t,{hubs:!!n}),a=new Set,l=[];for(let y of[...o.keys()].sort()){if(a.has(y)||!o.get(y).size)continue;let x=[y];a.add(y);for(let m=0;m<x.length;m++)for(let M of o.get(x[m]))a.has(M)||(a.add(M),x.push(M));x.length>l.length&&(l=x)}let h=(y,x)=>s(r.get(x))-s(r.get(y))||(y<x?-1:1),c=y=>!!r.get(y).moc,d=[...l.filter(c).sort((y,x)=>o.get(x).size-o.get(y).size||(y<x?-1:1)).slice(0,n),...l.filter(y=>!c(y)).sort(h)].slice(0,e),p=new Map(d.map((y,x)=>[y,x])),f=[];for(let y of d)for(let x of o.get(y))p.has(x)&&p.get(y)<p.get(x)&&f.push([p.get(y),p.get(x)]);return{ids:d,bars:f,own:r,imp:s}}function Vr(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=Ie(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let u=r[h][0]-r[c][0],d=r[h][1]-r[c][1],p=6/(u*u+d*d+.01);a[h][0]+=u*p,a[h][1]+=d*p,a[c][0]-=u*p,a[c][1]-=d*p}for(let[h,c]of t){let u=r[c][0]-r[h][0],d=r[c][1]-r[h][1],p=Math.hypot(u,d)||1e-6,f=(p-n)*.08;a[h][0]+=u*f,a[h][1]+=d*f,a[c][0]-=u*f,a[c][1]-=d*f}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,u=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*u,r[h][1]+=a[h][1]*u}}return r}function Mb(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let u=(s[c][c]-s[h][h])/(2*s[h][c]),d=Math.sign(u||1)/(Math.abs(u)+Math.sqrt(u*u+1)),p=1/Math.sqrt(d*d+1),f=d*p;for(let y=0;y<n;y++){let x=s[y][h],m=s[y][c];s[y][h]=p*x-f*m,s[y][c]=f*x+p*m}for(let y=0;y<n;y++){let x=s[h][y],m=s[c][y];s[h][y]=p*x-f*m,s[c][y]=f*x+p*m}for(let y=0;y<n;y++){let x=r[y][h],m=r[y][c];r[y][h]=p*x-f*m,r[y][c]=f*x+p*m}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function bb(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function vb(i,t){let{values:e,vectors:n}=Mb(bb(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var xm=.05,zs=(i,t=xm)=>i>t?1:i<-t?-1:0;function Qu(i,t=xm){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][zs(r,t)+1].push(o)),{up:e,down:n,rest:s}}function ym(i,t,{max:e=100}={}){let{ids:n,bars:s}=Or(i,t,{max:e});return{ids:n,bars:s,pos:Vr(n,s),modes:n.length>=3?vb(n.length,s):[]}}var _m=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function Mm({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=_m(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${Nt(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let u=h.map((d,p)=>[d,p]).filter(([d,p])=>d===1&&!e.includes(p)).length;return u&&c.push({text:`${Nt(u,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function bm({bars:i,vector:t,freq:e,k:n,count:s},r){let o=f=>zs(t[f]),a=t.filter((f,y)=>o(y)>0).length,l=t.filter((f,y)=>o(y)<0).length,h=i.filter(([f,y])=>o(f)*o(y)<0).length,c=t.indexOf(Math.max(...t)),u=t.indexOf(Math.min(...t)),d=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${Nt(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==u&&d.push({text:`${r(c)} and ${r(u)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let p=t.filter((f,y)=>o(y)===0).length;return p&&d.push({text:`${Nt(p,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:d,freq:e,count:s}}function vm({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([u,d],p)=>{e[p]&&(o[u]++,o[d]++)});let a=s.filter(u=>!o[u]&&!n.includes(u)),l=_m(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${Nt(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${Nt(a.length,"note")} are off the backbone. ${r(a[0])} has ${Nt(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function Sm({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let _ of e)l[_]=0;let h=t.map(([_,b])=>{let E=[0,1,2].map(w=>i[b][w]-i[_][w]),g=Math.hypot(...E)||1e-9;return{L:g,c:E.map(w=>w/g)}}),c=o,u=_=>{let b=new Float64Array(3*a);t.forEach(([E,g],w)=>{let{L:R,c:T}=h[w],F=0;for(let C=0;C<3;C++)F+=T[C]*(_[3*g+C]-_[3*E+C]);F/=R;for(let C=0;C<3;C++)b[3*g+C]+=T[C]*F,b[3*E+C]-=T[C]*F});for(let E=0;E<a;E++)for(let g=0;g<3;g++)b[3*E+g]=l[E]?b[3*E+g]+c*_[3*E+g]:0;return b},d=new Float64Array(3*a),p=0;for(let _=0;_<a;_++)if(l[_]&&n[_])for(let b=0;b<3;b++)d[3*_+b]=n[_][b],p+=d[3*_+b]**2;let f=new Float64Array(3*a),y=Float64Array.from(d),x=Float64Array.from(d),m=y.reduce((_,b)=>_+b*b,0);for(let _=0;_<s&&m>r*Math.max(p,1e-30);_++){let b=u(x),E=0;for(let T=0;T<x.length;T++)E+=x[T]*b[T];if(E<=0)break;let g=m/E,w=0;for(let T=0;T<f.length;T++)f[T]+=g*x[T],y[T]-=g*b[T],w+=y[T]*y[T];let R=w/m;m=w;for(let T=0;T<x.length;T++)x[T]=y[T]+R*x[T]}let M=Array.from({length:a},(_,b)=>[f[3*b],f[3*b+1],f[3*b+2]]),v=t.map(([_,b],E)=>{let{L:g,c:w}=h[E],R=0;for(let T=0;T<3;T++)R+=w[T]*(M[b][T]-M[_][T]);return R/g});return{u:M,force:v,residual:p?Math.sqrt(m/p):0}}function wm(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=Or(i,t,{max:e}),l=s.length,h=Vr(s,r),c=Math.max(1e-9,...s.map(x=>a(o.get(x)))),u=10,d=s.map((x,m)=>[h[m][0],(.5-a(o.get(x))/c)*2*u,h[m][1]]),p=Math.min(l,Math.max(3,Math.round(l*n))),f=[...Array(p).keys()],y=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:d,bars:r,fixed:f,loads:y.map(x=>[0,-x,0]),weight:y,ground:f.map(x=>s[x])}}function Em(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var Sb=.01,Tm="#60a5fa",$u="#f87171",Am="#f59e0b",Rm={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=wm(e.nodes,e.links);if(l.ids.length<4){let N=()=>Nt(l.ids.length,"linked note");return t.stat(N()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${Nt(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:N,today:()=>null,api:{empty:!0}}}let h=Sm(l,{sway:Sb}),c=Em(l,h),u=new Map(e.nodes.map(N=>[N.id,N])),d=hn(e.nodes),p=l.ids.length,f=N=>u.get(l.ids[N]).name,y=new Map(l.ids.map((N,U)=>[N,U])),x=N=>.3+.55*Math.sqrt(Math.max(0,d(u.get(l.ids[N])))),m=Math.max(...c.carry,1e-9),M=o.palette,v=new re,_=new Je,b=new Vt,E=new W(0,1,0),g=N=>(i.scene.add(N),N),w=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let R=[!1,!0].map(N=>{let U=[];l.bars.forEach(([tt,pt],gt)=>{if(h.force[gt]<0!==N)return;let _t=Math.min(6,Math.round(1+5*c.carry[gt]/m));for(let ft=0;ft<_t;ft++)U.push({i:tt,j:pt,phase:(gt*.618+ft/_t)%1,dir:N?-1:1})});let nt=(tt,pt)=>{let gt=U[tt],_t=((gt.phase+gt.dir*pt*.12)%1+1)%1,ft=l.pos[gt.i],lt=l.pos[gt.j];return[ft[0]+(lt[0]-ft[0])*_t,ft[1]+(lt[1]-ft[1])*_t,ft[2]+(lt[2]-ft[2])*_t]},K=Be(U.length,nt,{color:N?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return g(K.object),K}),T=g(new fe(new _e(1,16,12),new Oe({roughness:.45}),p)),F=g(new fe(new we(1,1,1,8,1),new Oe({roughness:.6}),Math.max(l.bars.length,1))),C=N=>.03+.17*Math.sqrt(c.carry[N]/m),z=n.selected&&y.has(n.selected)?y.get(n.selected):null,A=null,O=null,k=N=>l.bars.map((U,nt)=>U[0]===N||U[1]===N?nt:-1).filter(U=>U>=0),H=N=>h.force[N]<0?"pushed":"pulled",G=N=>c.carry[N].toFixed(c.carry[N]<10?2:1),Y=()=>{if(A!=null)return`${f(l.bars[A][0])} \u2013 ${f(l.bars[A][1])} \xB7 ${H(A)} with ${G(A)}`;let N=O??z;if(N!=null){let U=k(N),nt=U.reduce((K,tt)=>K+c.carry[tt],0);return`${f(N)} \xB7 ${w.has(N)?"ground":`sags ${c.sag[N].toFixed(2)}`} \xB7 ${Nt(U.length,"bar")} carrying ${nt.toFixed(1)}`}return`${Nt(p,"note")} \xB7 ${Nt(l.bars.length,"bar")} \xB7 ${Nt(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((U,nt)=>U+nt,0).toFixed(1)}`};function et(){let N=O??z,U=new Set(N!=null?k(N):A!=null?[A]:[]),nt=new Set(A!=null?l.bars[A]:[]);for(let pt=0;pt<p;pt++){let gt=x(pt)*(pt===N?1.4:1);v.makeScale(gt,gt,gt).setPosition(...l.pos[pt]),T.setMatrixAt(pt,v);let _t=(N!=null||A!=null)&&pt!==N&&!nt.has(pt)&&!k(pt).some(ft=>U.has(ft));b.set(w.has(pt)?Am:M[(u.get(l.ids[pt]).cluster||0)%M.length]),pt===N&&b.set(o.fg),_t&&b.multiplyScalar(.25),T.setColorAt(pt,b)}l.bars.forEach(([pt,gt],_t)=>{let ft=new W(...l.pos[pt]),lt=new W(...l.pos[gt]),At=lt.clone().sub(ft),Pt=At.length()||1e-6,Tt=C(_t)*(U.has(_t)?1.6:1);_.setFromUnitVectors(E,At.normalize()),v.compose(ft.add(lt).multiplyScalar(.5),_,new W(Tt,Pt,Tt)),F.setMatrixAt(_t,v),b.set(h.force[_t]<0?$u:Tm),(N!=null||A!=null)&&!U.has(_t)&&b.multiplyScalar(.25),F.setColorAt(_t,b)});for(let pt of[T,F])pt.instanceMatrix.needsUpdate=!0,pt.instanceColor&&(pt.instanceColor.needsUpdate=!0);let K=[],tt=(pt,gt,_t)=>K.push({text:ie(gt,34),at:l.pos[pt],dy:-14,color:_t});if(N!=null)K.push({text:ie(f(N),34),at:l.pos[N],strong:!0,dy:-18,run:()=>q(N),title:`Open ${f(N)}`});else if(A==null){if(c.sag[c.sagging]>0&&tt(c.sagging,`${f(c.sagging)} sags most`,o.fg),c.weakest>=0){let[pt,gt]=l.bars[c.weakest];tt(c.sag[pt]>=c.sag[gt]?pt:gt,"closest to buckling",$u)}}else for(let pt of l.bars[A])tt(pt,f(pt),o.fg);t.labels(K),t.stat(Y())}function q(N){z=N,A=null,et(),a(),s(l.ids[N])}let X=N=>[0,1,2].map(U=>(l.pos[l.bars[N][0]][U]+l.pos[l.bars[N][1]][U])/2),Z=[...l.ids.map((N,U)=>({at:l.pos[U],r:x(U),key:{kind:"note",id:N,tip:`${f(U)} \xB7 ${w.has(U)?"ground":`sags ${c.sag[U].toFixed(2)}`}`}})),...l.bars.map((N,U)=>({at:X(U),r:Math.max(C(U)*2,.35),key:{kind:"bar",id:String(U),tip:`${f(N[0])} \u2013 ${f(N[1])} \xB7 ${H(U)} with ${G(U)}`}}))];return(()=>{let N=Mm({n:p,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},f);t.explain({plain:N.plain,about:N.about,legend:[{color:Tm,text:"pulled"},{color:$u,text:"pushed"},{color:Am,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:N.insights.map(U=>({text:U.text,label:U.label,run:()=>{U.bar!=null?(A=U.bar,z=null,et(),a()):q(U.note)}}))})})(),et(),{targets:()=>Z,tick(N){for(let U of R)U.tick(N)},click(N){N.kind==="note"?q(y.get(N.id)):N.kind==="bar"&&(A=+N.id,z=null,et(),a())},hover(N){let U=N&&N.kind==="note"?y.get(N.id):null;U!==O&&(O=U,et())},update(N){"selected"in N&&(z=N.selected&&y.has(N.selected)?y.get(N.selected):null,A=null,et())},stat:Y,today:()=>c.busiest<0?null:{text:`${f(l.bars[c.busiest][0])} \u2013 ${f(l.bars[c.busiest][1])} carries the most (${G(c.busiest)}), ${H(c.busiest)}`,label:"Show it",run:()=>{A=c.busiest,z=null,et(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>z==null?null:l.ids[z],bar:()=>A,notes:()=>l.ids},dispose(){T.material.dispose(),F.material.dispose()}}}};var Ku="#f59e0b",td="#38bdf8",wb=6,Eb=.18,Cm=44,Im={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=ym(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let ot=()=>Nt(h,"linked note");return t.stat(ot()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${Nt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:ot,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(ot=>[ot.id,ot])),u=ot=>c.get(l.ids[ot]).name,d=new Map(l.ids.map((ot,D)=>[ot,D])),p=new Vt(Ku),f=new Vt(td),y=new Vt(o.bg).lerp(new Vt(o.muted),.12),x=new re,m=new Vt,M=ot=>(i.scene.add(ot),ot),v=l.pos.map(ot=>ot[0]),_=l.pos.map(ot=>ot[1]),b=2,E=Math.min(...v)-b,g=Math.max(...v)+b,w=Math.min(..._)-b,R=Math.max(..._)+b,T=(E+g)/2,F=(w+R)/2,C=g-E,z=R-w,A=ot=>[l.pos[ot][0]-T,l.pos[ot][1]-F],O=Math.max(wb,Eb*Math.max(C,z)),k=new ii(C,z,Cm,Cm).rotateX(-Math.PI/2),H=k.attributes.position.count,G=new Float32Array(H*h);for(let ot=0;ot<H;ot++){let D=k.attributes.position.getX(ot),S=k.attributes.position.getZ(ot),V=0;for(let $=0;$<h;$++){let[rt,ut]=A($),mt=1/((D-rt)**2+(S-ut)**2+4);G[ot*h+$]=mt,V+=mt}for(let $=0;$<h;$++)G[ot*h+$]/=V}k.setAttribute("color",new $t(new Float32Array(H*3),3));let Y=M(new ae(k,new Oe({vertexColors:!0,roughness:.55,metalness:.05,side:Ce,transparent:!0,opacity:.9}))),et=M(new ae(k,new Oe({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),q=M(new fe(new _e(1,16,12),new Oe({roughness:.4}),h)),X=new xe;X.setAttribute("position",new Pn(new Float32Array(l.bars.length*6),3));let Z=M(new pn(X,new $e({color:o.fg,transparent:!0,opacity:.55})));Z.frustumCulled=q.frustumCulled=Y.frustumCulled=et.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let Q=ot=>.4+(ot<6?.2:0),N=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,U=!1,nt=0,K=0,tt=!N,pt=N?.25:0,gt=null,_t=n.selected&&d.has(n.selected)?d.get(n.selected):null,ft=null,lt=()=>l.modes[K],At=()=>Math.sin(pt*2*Math.PI),Pt=new Float64Array(h),Tt=()=>Qu(lt().vector),Ct=ot=>lt().vector[ot],j=()=>{let ot=ft??_t;if(ot!=null)return`${u(ot)} \xB7 ${["swings down","on a nodal line","swings up"][zs(Ct(ot))+1]} ${Math.abs(Ct(ot)).toFixed(2)} in mode ${K+1}`;let D=Tt();return`Mode ${K+1} of ${l.modes.length} \xB7 ${D.up.length} up, ${D.down.length} down \xB7 frequency ${lt().freq.toFixed(2)}`};function Rt(){let ot=Tt(),D=[K===0?"The cleanest cut of the vault into two halves":`${Nt(ot.up.length,"note")} swinging up, ${Nt(ot.down.length,"note")} down, ${Nt(ot.rest.length,"note")} on a nodal line`];t.controls({lines:D,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:K===0,run:()=>te(K-1)},{label:`Mode ${K+1}`,title:"Back to mode 1, the slowest",run:()=>te(0)},{label:"\u25B6",title:"Next mode (faster)",off:K===l.modes.length-1,run:()=>te(K+1)},{label:tt?"Hold":"Ring",title:tt?"Hold the sheet still":"Let the sheet ring",run:()=>{tt=!tt,gt=null,Rt(),a()}}]})}function kt(){let ot=[],D=lt().vector,S=D.indexOf(Math.max(...D)),V=D.indexOf(Math.min(...D)),$=ft??_t,rt=(ut,mt,at)=>ot.push({text:ie(mt,34),at:[A(ut)[0],0,A(ut)[1]],dy:-14,color:at});$!=null?ot.push({text:ie(u($),34),at:[A($)[0],0,A($)[1]],strong:!0,dy:-18,run:()=>ce($),title:`Open ${u($)}`}):(rt(S,u(S),Ku),V!==S&&rt(V,u(V),td)),t.labels(ot)}function Yt(){let ot=lt().vector,D=k.attributes.color;for(let S=0;S<H;S++){let V=0;for(let $=0;$<h;$++)V+=G[S*h+$]*ot[$];m.copy(y).lerp(V>=0?p:f,Math.min(1,Math.abs(V)**.8*1.25)),D.setXYZ(S,m.r,m.g,m.b)}D.needsUpdate=!0,it()}function jt(){let ot=bm({bars:l.bars,vector:lt().vector,freq:lt().freq,k:K,count:l.modes.length},u);t.explain({plain:ot.plain,about:ot.about,legend:[{color:Ku,text:"swings up"},{color:td,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:ot.insights.map(D=>({text:D.text,label:D.label,run:()=>{D.note!=null?ce(D.note):(_t=null,te(K))}}))})}function it(){kt(),t.stat(j())}function ue(){let ot=lt().vector,D=At(),S=k.attributes.position;for(let $=0;$<H;$++){let rt=0;for(let ut=0;ut<h;ut++)rt+=G[$*h+ut]*ot[ut];S.setY($,rt*O*D)}S.needsUpdate=!0,k.computeVertexNormals();let V=X.attributes.position;for(let $=0;$<h;$++)Pt[$]=ot[$]*O*D;l.bars.forEach(([$,rt],ut)=>{let[mt,at]=A($),[dt,zt]=A(rt);V.setXYZ(2*ut,mt,Pt[$]+.05,at),V.setXYZ(2*ut+1,dt,Pt[rt]+.05,zt)}),V.needsUpdate=!0;for(let $=0;$<h;$++){let[rt,ut]=A($),mt=$===(ft??_t),at=Q($)*(mt?1.5:1);x.makeScale(at,at,at).setPosition(rt,Pt[$]+at*.6,ut),q.setMatrixAt($,x),zs(ot[$])?m.copy(y).lerp(ot[$]>0?p:f,Math.min(1,Math.abs(ot[$])**.8*1.25+.25)):m.set(o.muted),mt&&m.set(o.fg),q.setColorAt($,m)}q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0)}function te(ot){K=Math.max(0,Math.min(l.modes.length-1,ot)),Yt(),jt(),Rt(),ue(),a()}function ce(ot){_t=ot,it(),ue(),a(),s(l.ids[ot])}let B=()=>l.ids.map((ot,D)=>{let[S,V]=A(D);return{at:[S,Pt[D]+.4,V],r:Q(D)*1.2,key:{kind:"note",id:ot,tip:`${u(D)} \xB7 ${["down","still","up"][zs(Ct(D))+1]} ${Math.abs(Ct(D)).toFixed(2)}`}}}),It=()=>{U=!0,clearTimeout(nt)},Mt=()=>{clearTimeout(nt),nt=setTimeout(()=>{U=!1,gt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",It,!0),addEventListener("pointerup",Mt),addEventListener("pointercancel",Mt),jt(),Yt(),Rt(),ue(),{targets:B,click(ot){ot.kind==="note"&&ce(d.get(ot.id))},hover(ot){let D=ot&&ot.kind==="note"?d.get(ot.id):null;D!==ft&&(ft=D,it(),ue())},update(ot){"selected"in ot&&(_t=ot.selected&&d.has(ot.selected)?d.get(ot.selected):null,it(),ue())},frame(){if(tt&&!U){let ot=performance.now();gt!=null&&(pt=(pt+(ot-gt)/1e3*.5*Math.min(2.2,.45+lt().freq*.8))%1),gt=ot,ue(),a()}else gt=null},stat:j,today:()=>{let ot=Qu(l.modes[0].vector);return{text:`The vault's cleanest cut is ${ot.up.length} notes against ${ot.down.length}`,label:"Show it",run:()=>{_t=null,te(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>K,setMode:te,playing:()=>tt,moving:()=>tt&&!U,hold(ot){tt=!1,ot!=null&&(pt=ot),ue(),Rt(),a()},span:()=>Math.max(C,z),rise:()=>O,selected:()=>_t==null?null:l.ids[_t],heights:()=>Array.from(Pt),sheetHeights:()=>Array.from(k.attributes.position.array.filter((ot,D)=>D%3===1)),split:Tt,tones:()=>l.ids.map((ot,D)=>(q.getColorAt(D,m),m.getHexString()))},dispose(){clearTimeout(nt),i.canvas.removeEventListener("pointerdown",It,!0),removeEventListener("pointerup",Mt),removeEventListener("pointercancel",Mt);for(let ot of[Y,et,q,Z])ot.material.dispose();k.dispose(),X.dispose()}}}};function ed(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,u],d)=>{let p=e[d];for(let[f,y]of[[c,u],[u,c]])o[f]>=0&&(l[o[f]][o[f]]+=p,o[y]>=0&&(l[o[f]][o[y]]-=p))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let u=c;for(let p=c+1;p<a;p++)Math.abs(l[p][c])>Math.abs(l[u][c])&&(u=p);[l[c],l[u]]=[l[u],l[c]];let d=l[c][c];if(!(Math.abs(d)<1e-300))for(let p=c+1;p<a;p++){let f=l[p][c]/d;if(f)for(let y=c;y<=a;y++)l[p][y]-=f*l[c][y]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let u=l[c][a];for(let d=c+1;d<a;d++)u-=l[c][d]*h[d];h[c]=Math.abs(l[c][c])<1e-300?0:u/l[c][c]}return Array.from({length:i},(c,u)=>o[u]>=0?h[o[u]]:0)}function Tb(i,t,e,n,s,r){let o=ed(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function Ab(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],u=Math.max(1,Math.floor(s/(a-1)));for(let d=0;d<s&&n.length;d++){let[p,f]=n[d%n.length],y=Tb(i,t,h,l,p,f);for(let x=0;x<h.length;x++)h[x]=Math.max(o,h[x]+r*(Math.abs(y[x])-h[x]));(d+1)%u===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function Rb(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var Cb=24;function Pm(i,t,{max:e=80,hubs:n=6,hubMax:s=Cb,steps:r=200}={}){let{ids:o,bars:a,own:l}=Or(i,t,{max:e,hubs:s}),h=o.map((m,M)=>l.get(m).moc?M:-1).filter(m=>m>=0),c=h.length>=2?"hubs":"top",u=o.map((m,M)=>M).filter(m=>!h.includes(m)),d=c==="hubs"?h:u.slice(0,Math.min(n,u.length)),p=[];for(let m=0;m<d.length;m++)for(let M=m+1;M<d.length;M++)p.push([d[m],d[M]]);let f=p.length?Ab(o.length,a,{pairs:p,steps:Math.max(r,p.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:y,kept:x}=Rb(f.D);return{ids:o,bars:a,pos:Vr(o,a),hubs:d,fed:c,D:f.D,frames:f.frames,share:y,kept:x}}function Nm(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Um(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function rh(i,t,e){if(e.length<2)return 0;let n=Um(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:ed(i,t,s,e[a],e[l])[e[a]];return r/o}function Fm(i,t,e){if(i<2)return null;let n=Um(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let f=0;f<i;f++)r.has(n[f])?s[f]=o++:r.add(n[f]);let a=Array.from({length:o},(f,y)=>{let x=new Float64Array(2*o);return x[o+y]=1,x});for(let[f,y]of t){let x=s[f],m=s[y];x>=0&&a[x][x]++,m>=0&&a[m][m]++,x>=0&&m>=0&&(a[x][m]--,a[m][x]--)}for(let f=0;f<o;f++){let y=f;for(let m=f+1;m<o;m++)Math.abs(a[m][f])>Math.abs(a[y][f])&&(y=m);[a[f],a[y]]=[a[y],a[f]];let x=a[f][f];for(let m=f;m<2*o;m++)a[f][m]/=x;for(let m=0;m<o;m++){if(m===f||!a[m][f])continue;let M=a[m][f];for(let v=f;v<2*o;v++)a[m][v]-=M*a[f][v]}}let l=(f,y)=>s[f]<0||s[y]<0?0:a[s[f]][o+s[y]],h=(f,y)=>l(f,f)+l(y,y)-2*l(f,y),c=[];for(let f=0;f<e.length;f++)for(let y=f+1;y<e.length;y++)c.push([e[f],e[y]]);let u=(f,y)=>n[f]!==n[y],d=(f,y)=>u(f,y)?i:h(f,y),p=f=>c.length?c.reduce((y,[x,m])=>y+f(x,m),0)/c.length:0;return{base:p(d),after:([f,y])=>{if(u(f,y))return p((m,M)=>n[m]===n[f]&&n[M]===n[y]?h(m,f)+1+h(y,M):n[m]===n[y]&&n[M]===n[f]?h(m,y)+1+h(f,M):d(m,M));let x=h(f,y);return p((m,M)=>{if(u(m,M)||n[m]!==n[f])return d(m,M);let v=l(m,f)-l(m,y)-l(M,f)+l(M,y);return h(m,M)-v*v/(1+x)})}}}var zr=(i,t)=>i<t?i+","+t:t+","+i;function Ib(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(zr(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function Pb(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?Fm(i,t,e):o,h=l?l.base:rh(i,t,e),c=m=>l?l.after(m):rh(i,[...t,m],e),u=new Set(t.map(([m,M])=>zr(m,M))),d=a&&a.length?new Set(a):null;if(n[0]===n[1]||u.has(zr(n[0],n[1]))||d&&(d.has(n[0])||d.has(n[1])))return{gain:0,p:1,valid:!1};let p=h-c(n),f=Nm(r),y=0,x=new Set(u);x.add(zr(n[0],n[1]));for(let m=0;m<s;m++){let M=Ib(i,x,f,d);if(!M)break;h-c(M)>=p&&y++}return{gain:p,p:(1+y)/(1+s),valid:!0}}function Nb(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=Fm(i,t,e);return n.map(c=>({link:c,...Pb(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,u)=>u.gain-c.gain||c.p-u.p)}function Ub(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>zr(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(zr(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=Nm(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function Dm(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([p,f])=>[p,f]),u=[],d=rh(i,c,e);for(let p=0;p<n;p++){let f=Nb(i,c,e,Ub(i,c,{max:s,seed:o+p,skip:h}),{shuffles:r,seed:o+p,alpha:a,minGain:l,skip:h})[0];if(!f)break;c=[...c,f.link],u.push(f)}return{added:u,before:d,after:rh(i,c,e)}}var Fb=8,nd=.1,km={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Pm(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let P=()=>Nt(h,"linked note");return t.stat(P()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${Nt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:P,today:()=>null,api:{empty:!0}}}let u=new Map(e.nodes.map(P=>[P.id,P])),d=P=>u.get(l.ids[P]).name,p=new Map(l.ids.map((P,ht)=>[P,ht])),f=l.fed==="hubs"?"hubs":"most linked notes",y=new Set(l.hubs),x=Math.max(...l.D,1e-12),m=P=>(i.scene.add(P),P),M=l.pos.map(P=>P[0]),v=l.pos.map(P=>P[1]),_=(Math.min(...M)+Math.max(...M))/2,b=(Math.min(...v)+Math.max(...v))/2,E=20,g=Math.max(1e-9,...l.pos.map(P=>Math.hypot(P[0]-_,P[1]-b))),w=E/g,R=P=>[(l.pos[P][0]-_)*w,(l.pos[P][1]-b)*w],T=9,F=new Float64Array(h),C=[],z=P=>[R(P)[0],F[P],R(P)[1]],A=()=>{let P=new Float64Array(h);l.bars.forEach(([ct,Ft],Bt)=>{let Wt=Tt[Bt]/x;P[ct]+=Wt,P[Ft]+=Wt});let ht=Math.max(...P,1e-9);for(let ct=0;ct<h;ct++)F[ct]=T*Math.sqrt(P[ct]/ht)*(y.has(ct)?1:.85)},O=new re,k=new Vt,H=new Vt(o.bg).lerp(new Vt(o.muted),.55),G=new Vt("#f59e0b"),Y=new Vt(o.accent||"#38bdf8"),et=new Vt(o.fg),q=new W(0,1,0),X=new W,Z=new W,Q=new Je,N=new W,U=m(new fe(new we(1,1,1,10,1),new Oe({roughness:.5}),l.bars.length)),nt=m(new fe(new _e(1,16,12),new Oe({roughness:.4}),h));U.frustumCulled=nt.frustumCulled=!1;let K=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,tt=K?c:0,pt=!K,gt=null,_t=n.selected&&p.has(n.selected)?p.get(n.selected):null,ft=null,lt=()=>{let P=l.frames[Math.floor(tt)],ht=l.frames[Math.min(c,Math.floor(tt)+1)],ct=tt-Math.floor(tt);return Array.from(P,(Ft,Bt)=>Ft+(ht[Bt]-Ft)*ct)},At=P=>P.filter(ht=>ht/x>=nd).length,Pt=P=>y.has(P)?.75:.4,Tt=lt(),Ct=new Float64Array(h),j=new Float64Array(h).fill(1/0);for(let P=0;P<=c;P++)Tt=l.frames[P],A(),F.forEach((ht,ct)=>{Ct[ct]=Math.max(Ct[ct],ht),j[ct]=Math.min(j[ct],ht)});Tt=lt(),A();let Rt=2,kt=[...y],Yt=Be(Math.max(1,kt.length),P=>kt[P]===void 0?[0,-99,0]:z(kt[P]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),jt=Be(l.bars.length*Rt,(P,ht)=>{let ct=P%l.bars.length,[Ft,Bt]=l.bars[ct],Wt=Tt[ct]/x>=nd,[J,Dt]=F[Ft]<=F[Bt]?[Ft,Bt]:[Bt,Ft];if(!Wt)return z(J);let bt=(ht*.35+Math.floor(P/l.bars.length)/Rt+ct*.173)%1,Gt=z(J),Ot=z(Dt);return[0,1,2].map(Lt=>Gt[Lt]+(Ot[Lt]-Gt[Lt])*bt)},{size:8,color:"#fde68a",opacity:.95}),it=[Yt,jt];for(let P of it)m(P.object);i.sky({top:"#04060c",haze:"#0e121c"});let ue=()=>{let P=ft??_t;if(P!=null){let ht=l.bars.map((Ft,Bt)=>Ft[0]===P||Ft[1]===P?Bt:-1).filter(Ft=>Ft>=0),ct=ht.filter(Ft=>Tt[Ft]/x>=nd).length;return`${d(P)} \xB7 ${y.has(P)?"hub \xB7 ":""}${ct} of ${Nt(ht.length,"link")} carry on`}return`${At(Tt)} of ${Nt(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${f} \xB7 step ${Math.round(tt)} of ${c}`};function te(){let P=tt>=c;t.controls({lines:[P?`The links that carry flow between the ${f}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:pt&&!P?"Hold":P?"Grow again":"Play",title:pt&&!P?"Hold the growth":P?"Start again from tubes of equal width":"Let the mould grow",run:()=>{tt>=c&&(tt=0),pt=!(pt&&!P),gt=null,B(),a()}},{label:"Start",title:"Back to tubes of equal width",off:tt===0,run:()=>{tt=0,pt=!1,gt=null,B(),a()}},{label:"End",title:"Jump to the finished backbone",off:tt>=c,run:()=>{tt=c,pt=!1,B(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${f}, and test each against random links`,run:at}]})}function ce(){let P=[],ht=ft??_t;C.length=0;let ct=(Ft,Bt)=>{Bt.at=z(Ft),C.push([Ft,Bt.at]),P.push(Bt)};for(let Ft of l.hubs.slice(0,4))Ft!==ht&&ct(Ft,{text:ie(d(Ft),30),dy:-16,color:o.accent});ht!=null&&ct(ht,{text:ie(d(ht),34),strong:!0,dy:-20,run:()=>Mt(ht),title:`Open ${d(ht)}`}),t.labels(P)}function B(){Tt=lt(),It(),ce(),te(),t.stat(ue())}function It(){A(),l.bars.forEach(([P,ht],ct)=>{let[Ft,Bt,Wt]=z(P),[J,Dt,bt]=z(ht),Gt=Math.min(1,Tt[ct]/x),Ot=.05+.4*Math.sqrt(Gt);X.set(J-Ft,Dt-Bt,bt-Wt);let Lt=X.length()||1e-6;X.normalize(),Z.set((Ft+J)/2,(Bt+Dt)/2,(Wt+bt)/2),Q.setFromUnitVectors(q,X),N.set(Ot,Lt,Ot),O.compose(Z,Q,N),U.setMatrixAt(ct,O),k.copy(H).lerp(G,Math.min(1,Math.sqrt(Gt)*1.1)),U.setColorAt(ct,k)}),U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0);for(let P=0;P<h;P++){let[ht,ct,Ft]=z(P),Bt=P===(ft??_t),Wt=Pt(P)*(Bt?1.4:1);O.makeScale(Wt,Wt,Wt).setPosition(ht,ct,Ft),nt.setMatrixAt(P,O),k.copy(y.has(P)?Y:H).lerp(et,y.has(P)?0:.35),Bt&&k.copy(et),nt.setColorAt(P,k)}for(let[P,ht]of C)ht[1]=F[P];nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0)}function Mt(P){_t=P,B(),a(),s(l.ids[P])}let ot=()=>l.ids.flatMap((P,ht)=>[Ct[ht],j[ht]].map(ct=>[R(ht)[0],ct,R(ht)[1]])),D=()=>l.ids.map((P,ht)=>({at:z(ht),r:Pt(ht)*1.3,key:{kind:"note",id:P,tip:`${d(ht)}${y.has(ht)?" \xB7 hub":""}`}})),S=vm({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((P,ht)=>ht)},d),V=null,$=new Set,rt=()=>{$.clear();for(let P of n.declined||[])$.add(P.from+">"+P.to)};rt();let ut=()=>V?V.rows.filter(P=>!$.has(P.from+">"+P.to)):[],mt=P=>{let ht=P.from+">"+P.to,ct=[p.get(P.from),p.get(P.to)],Ft=`about 1 in ${Math.max(2,Math.round(1/P.p))}`;return{text:`Link ${d(ct[0])} to ${d(ct[1])}: routes between your ${f} get ${Math.max(1,Math.round(P.pct*100))}% shorter. A random link would do this ${Ft} times.`,label:"Add link",title:`Add a link between ${d(ct[0])} and ${d(ct[1])}`,run:()=>{$.add(ht),dt(),r("add-link",{from:P.from,to:P.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{$.add(ht),dt(),r("decline-link",{from:P.from,to:P.to})}},{label:"Show",title:`Show ${d(ct[0])}`,run:()=>Mt(ct[0])}]}};function at(){let P=Dm(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),ht=P.before;V={rows:P.added.map(Ft=>{let Bt={from:l.ids[Ft.link[0]],to:l.ids[Ft.link[1]],p:Ft.p,pct:ht>0?Ft.gain/ht:0};return ht-=Ft.gain,Bt})},rt(),dt(),t.card(!0)}function dt(){let P=ut(),ht=V&&!P.length?[{text:V.rows.length?"No more links to test.":`No link does better than a random one would. Your ${f} already reach each other about as well as links can.`,label:"Show it",run:()=>{_t=null,tt=c,pt=!1,B(),a()}}]:[];t.explain({plain:S.plain,about:S.about,legend:zt,insights:[...P.map(mt),...ht,...S.insights.map(ct=>({text:ct.text,label:ct.label,run:()=>{ct.note!=null?Mt(ct.note):(_t=null,tt=c,pt=!1,B(),a())}}))]})}let zt=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return dt(),B(),{targets:D,framing:ot,keep:()=>l.hubs.flatMap(P=>[[R(P)[0],Ct[P],R(P)[1]],[R(P)[0],j[P],R(P)[1]]]),click(P){P.kind==="note"&&Mt(p.get(P.id))},hover(P){let ht=P&&P.kind==="note"?p.get(P.id):null;ht!==ft&&(ft=ht,B())},update(P){"declined"in P&&(n={...n,declined:P.declined},V&&(rt(),dt())),"selected"in P&&(_t=P.selected&&p.has(P.selected)?p.get(P.selected):null,B())},frame(){if(pt&&tt<c){let P=performance.now();gt!=null&&(tt=Math.min(c,tt+(P-gt)/1e3*Fb)),gt=P,tt>=c?(pt=!1,B()):(Tt=lt(),It(),t.stat(ue())),a()}else gt=null},tick(P){for(let ht of it)ht.tick(P)},stat:ue,today:()=>({text:`${At(l.frames[c])} of ${Nt(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${f}`,label:"Show it",run:()=>{_t=null,tt=c,pt=!1,B()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(P=>l.ids[P]),step:()=>tt,steps:()=>c,playing:()=>pt&&tt<c,widths:()=>Array.from(Tt),final:()=>Array.from(l.D),setStep(P){tt=Math.max(0,Math.min(c,P)),pt=!1,B(),a()},hold(){pt=!1,B()},selected:()=>_t==null?null:l.ids[_t],carrying:()=>At(Tt),links:()=>l.bars.length,hubAt:()=>l.hubs.map(z)},dispose(){for(let P of it)i.scene.remove(P.object),P.object.geometry.dispose(),P.object.material.dispose();for(let P of[U,nt])P.material.dispose(),P.geometry.dispose()}}}};function oh(i,{linkedOnly:t=!0}={}){let e=hn(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!ze(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var ms=i=>{let t=Ie(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};var hi=Math.PI*2,id=2.6,Lm=(i,t)=>{let e=t.filter(Boolean),n=e.filter(s=>Math.abs(s.x-i)<id);return[i,0,n.length?Math.max(...n.map(s=>s.z+Math.sqrt(id**2-(s.x-i)**2))):Math.max(...e.map(s=>s.z))+id]},lh=(i,t,e,n,s)=>[i+n*Math.cos(e)+s*Math.sin(e),t-n*Math.sin(e)+s*Math.cos(e)];function sd(i,t,e){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,h]=i[r];a>e!=h>e&&t<(l-o)*(e-a)/(h-a)+o&&(n=!n)}return n}function li(i,t,e){let n=1/0;for(let s=1;s<i.length;s++){let[r,o]=i[s-1],a=i[s][0]-r,l=i[s][1]-o,h=Math.max(0,Math.min(1,((t-r)*a+(e-o)*l)/(a*a+l*l||1)));n=Math.min(n,Math.hypot(t-r-a*h,e-o-l*h))}return n}function rd(i){let t=i.slice(1).map(([n,s],r)=>{let[o,a]=i[r];return{ax:o,az:a,dx:n-o,dz:s-a,run:Math.hypot(n-o,s-a)}}).filter(n=>n.run>1e-9),e=t.reduce((n,s)=>n+s.run,0);return{length:e,at(n){let s=Math.max(0,Math.min(e,n)),r=0;for(;r<t.length-1&&s>t[r].run;)s-=t[r++].run;let o=t[r]||{ax:i[0][0],az:i[0][1],dx:1,dz:0,run:1},a=Math.min(1,s/o.run);return{x:o.ax+o.dx*a,z:o.az+o.dz*a,dx:o.dx/o.run,dz:o.dz/o.run}}}}var ci=(i,t,e,n=36,s=()=>0)=>Array.from({length:n},(r,o)=>{let a=o/n*hi,l=e+s(o);return[i+l*Math.sin(a),t+l*Math.cos(a)]}),ah=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],gs=i=>[...i,i[0]];function Bm(i,{from:t,span:e,inner:n,cycle:s,avenue:r}){let o=(b,E)=>[b*Math.sin(E),b*Math.cos(E)],a=(b,E,g)=>{let w=Math.max(2,Math.ceil((g-E)/.09));return Array.from({length:w+1},(R,T)=>o(b,E+(g-E)*T/w))},l=(b,E,g,w)=>[...a(b,g,w),...a(E,g,w).reverse()],h=i.reduce((b,E)=>b+E.n+1,0),c=i.map(b=>Math.max(b.n+1,h/i.length*.4)),u=c.reduce((b,E)=>b+E,0),d=[],p=[],f=[],y=[],x=t;i.forEach((b,E)=>{let g=e*c[E]/u,w=x,R=x+g,T=(w+R)/2;x=R;let F=b.n+(b.hall?1:0),C=[],z=n,A=n;for(let q=0;C.length<F;q++){let[X,Z,Q]=s[q%s.length];if(X==="row"){let N=z+Z/2,U=(r/2+1.15)/(N-1.2),nt=2.4/(N-1),K=g-2*U,tt=K<0?0:Math.floor(K/nt)+1,pt=Math.min(tt,F-C.length),gt=Array.from({length:pt},(_t,ft)=>T+(ft-(pt-1)/2)*nt).sort((_t,ft)=>Math.abs(_t-T)-Math.abs(ft-T)||_t-ft);for(let _t of gt){let[ft,lt]=o(N,_t);C.push({x:ft,z:lt,a:Q>0?_t:_t+Math.PI})}pt&&(A=z+Z)}else X==="road"?p.push({pts:a(z+Z/2,w,R),w:Z,d:E,r:z}):f.push({poly:l(z,z+Z,w,R),d:E,r:z});z+=Z}let O=s.find(q=>q[0]==="road")[1],k=A+O+.1;p.push({pts:a(A+O/2,w,R),w:O,d:E,r:A});let[H,G]=o(k+1.3,T),[Y,et]=o((n+k)/2,T);d.push({hall:b.hall?C[0]:null,lots:C.slice(b.hall?1:0),poly:l(n,k+1.3+.2,w,R),centre:[Y,et],nameAt:[H,0,G],edge:k}),y.push([w,R,k])});let m=b=>b.filter(E=>E.r<d[E.d].edge-.2).map(({r:E,...g})=>g),M=e>=hi-1e-6,v=M?y.length:y.length+1,_=Array.from({length:y.length?v:0},(b,E)=>{let g=y[(E-1+y.length)%y.length],w=y[E%y.length],R=Math.max(M||E>0?g[2]:0,M||E<y.length?w[2]:0),T=E<y.length?w[0]:g[1];return{pts:[o(n-.6,T),o(R,T)],w:r,d:-1}});return{blocks:d.map(({edge:b,...E})=>E),roads:[...m(p),..._,{pts:gs(ci(0,0,n-.6,48)),w:1.2,d:-1}],water:m(f),greens:[{poly:ci(0,0,n-1.6,36),d:-1}],centre:[0,0],monument:e>=hi-1e-6?[[-1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[1,1.1,0,.8,2.2,1.2,"#e6dcc3"],[0,2.6,0,2.9,.8,1.3,"#e6dcc3"]]:[]}}var Db=i=>Bm(i,{from:0,span:hi,inner:8,avenue:1.8,cycle:[["road",1.2],["row",2.4,-1],["row",2.4,1]]}),kb=i=>Bm(i,{from:Math.PI*.28,span:Math.PI*1.44,inner:9,avenue:1.6,cycle:[["water",1.8],["road",1],["row",2.4,-1],["row",2.4,1],["road",1]]});function Lb({n:i,hall:t}){let s=[],r=[2.75],o=2.2+1.1,a=0;for(;s.length<i;){let h=o+1.2,c=h-2.4,u=c<0?0:Math.floor(c*2/2.4)+1,d=a%2===1;for(let[p,f]of[[[0,-1],0],[[-1,0],Math.PI/2],[[1,0],-Math.PI/2],[[0,1],Math.PI]])for(let y=0;y<u&&s.length<i;y++){let x=(u%2?Math.ceil(y/2)*(y%2?1:-1):(Math.floor(y/2)+.5)*(y%2?-1:1))*2.4;s.push({x:p[0]?p[0]*h:x,z:p[1]?p[1]*h:x,a:d?f+Math.PI:f})}o+=2.4,a++,a%2===0&&s.length<i&&(r.push(o+1.1/2),o+=1.1)}r.push(o+1.1/2);let l=o+1.1+.1;return{lots:s,hall:t?{x:0,z:0,a:0}:null,green:2.2,streets:r,half:l,front:l+1.3}}function Bb(i){let t=i.map(Lb),e=c=>c.half*2,n=c=>c.half+c.front,s=Math.max(Math.sqrt(t.reduce((c,u)=>c+e(u)*n(u),0)*1.5),...t.map(e)),r=[];t.forEach((c,u)=>{let d=r[r.length-1];d&&d.width+e(c)<=s?(d.list.push([c,u]),d.width+=e(c),d.deep=Math.max(d.deep,n(c))):r.push({list:[[c,u]],width:e(c),deep:n(c)})});let o=[],a=[],l=[],h=0;for(let c of r){let u=-c.width/2;for(let[d,p]of c.list){let f=u+d.half,y=h+(c.deep-n(d))/2+d.half;u+=e(d);let x=m=>m&&{x:m.x+f,z:m.z+y,a:m.a};o[p]={lots:d.lots.map(x),hall:x(d.hall),poly:ah(f-d.half,y-d.half,f+d.half,y+d.front),centre:[f,y],nameAt:Lm(f,[...d.lots.map(x),x(d.hall)])},l.push({poly:ah(f-d.green,y-d.green,f+d.green,y+d.green),d:p});for(let m of d.streets)a.push({pts:gs(ah(f-m,y-m,f+m,y+m)),w:1.1,d:p})}h+=c.deep}return{blocks:o,roads:a,water:[],greens:l,centre:[0,h/2]}}function Ob(i,t,e=1){let n=[];return i.forEach((s,r)=>{let o=r?null:[0,0];for(let[a,[l,h]]of n.entries())for(let c=0;r&&c<48;c++){let u=c/48*hi,d=i[a]+s+t,p=l+d*Math.sin(u),f=h+d*Math.cos(u),y=p*p+f*f*e;(!o||y<o[2])&&n.every(([x,m],M)=>Math.hypot(p-x,f-m)>=i[M]+s+t-.01)&&(o=[p,f,y])}n.push([o[0],o[1]])}),n}function Vb(i){let h=i.reduce((F,C)=>F+C.n+1,0),c=Math.max(1,Math.min(3,Math.round(Math.sqrt(h)/8))),u=[],d=[];for(let F=0,C=1.1/2+1.1;F<c;F++)u.push(C,C+2.65),F+1<c&&d.push(C+2.65+1.9),C+=2.65+1.9*2;let p=u[u.length-1]+1.5,f=1296/(4*Math.PI*Math.PI*p*2),y=F=>{let C=[Math.sin(F),Math.cos(F)],z=[C[1],-C[0]];return{at:(O,k=0)=>{let H=(O-5.5)/36*hi,G=f*Math.sin(H),Y=f*hi*Math.cos(H)/36,et=Math.hypot(1,Y),q=(z[0]-C[0]*Y)/et,X=(z[1]-C[1]*Y)/et;return[C[0]*O+z[0]*G+q*k,C[1]*O+z[1]*G+X*k]},end:5.5,line:[],lots:[]}},x=[Math.PI,Math.PI/3,-Math.PI/3].map(y),m=(F,C)=>{let z=[];for(let A=5.5-1;A<C;A+=.6)z.push(F.at(A));return z.push(F.at(C)),z};for(let F of x)F.guide=m(F,5.5+h*3+40);let M=[],v=[],_=[],b=[],E=[],g=(F,C)=>E.every(z=>Math.hypot(z.x-F,z.z-C)>=2.56);i.forEach(({n:F,hall:C},z)=>{let A=x.reduce((K,tt)=>tt.end<K.end-.01?tt:K),O=x.filter(K=>K!==A),k=A.end+6,H=F+(C?1:0),G=[];for(let K of[-1,1]){let tt=[A.at(A.end+2)];for(let pt=.7;pt<=p;pt+=.7){let[gt,_t]=A.at(A.end+2+.7*Math.sin(pt/2.5),K*pt);if(!g(gt,_t)||O.some(ft=>li(ft.guide,gt,_t)<p))break;tt.push([gt,_t])}tt.length>2&&(b.push(tt),v.push({pts:tt,w:.9,d:z}))}let Y=k;for(let K=k;G.length<H&&K<k+H*3+200;K+=.15)for(let[tt,pt]of u.entries())for(let gt of[-1,1]){if(G.length>=H)break;let[_t,ft]=A.at(K,gt*pt),[lt,At]=A.at(K);if(!g(_t,ft)||li(A.guide,_t,ft)<1.1/2+.9||b.some(Tt=>li(Tt,_t,ft)<1.4)||Math.hypot(_t,ft)<5.5+1.8||d.some(Tt=>Math.abs(li(A.guide,_t,ft)-Tt)<1.4)||O.some(Tt=>li(Tt.guide,_t,ft)-li(A.guide,_t,ft)<2.8))continue;let Pt={x:_t,z:ft,a:Math.atan2(lt-_t,At-ft),s:K,row:tt};G.push(Pt),E.push(Pt),Y=K}A.end=Y;let et=(K,tt)=>{let pt=0;for(;pt+.4<=p;){let[gt,_t]=A.at(K,tt*(pt+.4));if(O.some(ft=>li(ft.guide,gt,_t)<pt+.4))break;pt+=.4}return A.at(K,tt*pt)},q=[];for(let K=k-2.4;K<Y+2.4;K+=.8)q.push(K);q.push(Y+2.4);let X=[...q.map(K=>et(K,1)),...[...q].reverse().map(K=>et(K,-1))];for(let K of d)for(let tt of[-1,1]){let pt=q.filter(gt=>gt>=k-1&&gt<=Y+1).map(gt=>A.at(gt,tt*K)).filter(([gt,_t])=>O.every(ft=>li(ft.guide,gt,_t)>K+1));pt.length>2&&v.push({pts:pt,w:.9,d:z})}let Z=(k+Y)/2,[Q,...N]=G,U=(C?N:G).sort((K,tt)=>K.row-tt.row||Math.abs(K.s-Z)-Math.abs(tt.s-Z)),nt=K=>K&&{x:K.x,z:K.z,a:K.a};M[z]={lots:U.map(nt),hall:C?nt(Q):null,poly:X,centre:A.at(Z),nameAt:(([K,tt])=>[K,0,tt])(A.at(k-1.8))}});let w=x.filter(F=>F.end>5.5).map(F=>({pts:m(F,F.end+2.4),w:1.1,d:-1})),R=[[1.4,2.8],[4.2,2.8]].map(([F,C])=>({pts:gs(ci(0,0,F,36)),w:C,d:-1})),T=[[0,4.5,3.6,.9,9,.9,"#b0603a"],[0,9.4,3.6,1.3,.9,1.3,"#e8e4da"],[0,10.3,3.6,.7,.9,.7,"#b0603a"]];return{blocks:M,roads:[...w,...R,...v],water:[],greens:_,monument:T,centre:[0,0]}}function zb(i){let s=f=>11.5+8*f/hi,r=(f,y=0)=>{let x=s(f)+y;return[x*Math.sin(f),x*Math.cos(f)]},o=(f,y,x)=>{let m=Math.max(2,Math.ceil((y-f)/.09));return Array.from({length:m+1},(M,v)=>r(f+(y-f)*v/m,x))},a=(f,y,x,m)=>[...o(f,y,x),...o(f,y,m).reverse()],l=[],h=[],c=[],u=0;i.forEach(({n:f,hall:y},x)=>{let m=u,M=m+(5-2.2)/s(m),v=[],_=f+(y?1:0),b=R=>2.45/(s(R)-2.2);u+=5/s(u);let E=u;for(;v.length<_;){for(let R of[-1,1])if(v.length<_){let[T,F]=r(u,R*1.2);v.push({x:T,z:F,a:R>0?u:u+Math.PI})}E=u,u+=b(u)}u=E+1.65/(s(E)-2.2);let[g,w]=r(M);l.push({hall:y?v[0]:null,lots:v.slice(y?1:0),poly:a(m,u,-3.35,3.35),centre:r((m+u)/2),nameAt:[g,0,w]});for(let R of[-2.85,2.85])h.push({pts:o(m,u,R),w:.9,d:x});h.push({pts:[r(m+.5/s(m),-2.85),r(m+.5/s(m),2.85)],w:.9,d:x}),c.push({poly:a(m,u,3.4,4.6),d:x})});let d=[[5,"#8d8a83"],[3.8,"#e8e4da"],[3,"#3f4a56"],[2.4,"#e8e4da"],[1.8,"#3f4a56"],[1.2,"#e8e4da"],[.7,"#facc15"]].map(([f,y],x)=>[0,.45+x*.8,0,f,x%2||!x?.9:.7,f,y]),p=[...gs(ci(0,0,6.8,36)),...gs(ci(0,0,5.4,36)).reverse()];return{blocks:l,roads:[...h,{pts:gs(ci(0,0,4.6,36)),w:.9,d:-1}],water:[...c,{poly:p,d:-1}],greens:[{poly:ci(0,0,4,28),d:-1}],monument:d,centre:[0,0]}}function Gb({n:i,hall:t}){let e=[],n=[2],s=3.5,r=0,o=s;for(;e.length<i;){let a=Math.asin(Math.min(.95,1.75/(s-.9))),l=(2.4+.05)/(s-.9),h=hi-a*2,c=Math.max(1,Math.floor(h/l)),u=Math.min(c,i-e.length),d=Array.from({length:c},(p,f)=>a+h/c*(f+.5)).sort((p,f)=>Math.abs(p-Math.PI)-Math.abs(f-Math.PI)||p-f).slice(0,u);for(let p of d)e.push({p,r:s,a:r%2?p:p+Math.PI});o=s,s+=2.4,r++,r%2===0&&e.length<i&&(n.push(s-2.4+1.7),s+=1)}return{lots:e,hall:!!t,lanes:n,r:o+2.45}}function Hb(i){let t=i.map(Gb),e=.5,n=(v,_)=>2*Math.asin(Math.min(1,(v.r+.15)/_)),s=v=>{let _=t.slice(0,v),b=t.slice(v),E=Ob(_.map(A=>A.r),.4),g=A=>(E.reduce((O,k)=>Math.min(O,k[A]),0)+E.reduce((O,k)=>Math.max(O,k[A]),0))/2,w=g(0),R=g(1),T=E.map(([A,O])=>[A-w,O-R]),F=T.reduce((A,[O,k],H)=>Math.max(A,Math.hypot(O,k)+_[H].r),0),C=b.reduce((A,O)=>Math.max(A,O.r),0),z=F+C+2.8;for(;b.reduce((A,O)=>A+n(O,z),0)>hi-e;)z+=.5;return{k:v,spots:T,outer:C,R:z,extent:z+C}},r=s(Math.min(1,t.length));for(let v=2;v<=Math.floor(t.length/2);v++){let _=s(v);_.extent<r.extent-.01&&(r=_)}let{k:o,spots:a,outer:l,R:h}=r,c=t.slice(o),u=[];c.forEach((v,_)=>_%2?u.unshift(_+o):u.push(_+o));let d=(hi-e-c.reduce((v,_)=>v+n(_,h),0))/(c.length||1),p=h-l-1,f=[],y=[],x=[],m=(v,_,b,E,g)=>{let w=t[v],R=T=>({x:_+T.r*Math.sin(E+T.p),z:b+T.r*Math.cos(E+T.p),a:E+T.a});f[v]={lots:w.lots.map(R),hall:w.hall?{x:_,z:b,a:E}:null,poly:ci(_,b,w.r,40),centre:[_,b],nameAt:Lm(_,[...w.lots.map(R),w.hall&&{x:_,z:b}])},x.push({poly:ci(_,b,1.4,16),d:v});for(let T of w.lanes)y.push({pts:gs(ci(_,b,T,36)),w:.9,d:v});g>2&&y.push({pts:[2,g].map(T=>[_+T*Math.sin(E),b+T*Math.cos(E)]),w:.9,d:v})},M=e/2;for(let v of u){let _=n(t[v],h)+d,b=M+_/2;M+=_,m(v,h*Math.sin(b),h*Math.cos(b),b+Math.PI,h-p)}return a.forEach(([v,_],b)=>m(b,v,_,0,0)),c.length&&y.push({pts:gs(ci(0,0,p,72)),w:1,d:-1}),{blocks:f,roads:y,water:[],greens:x,centre:[0,0],inside:o}}function Wb(i){let t=i.reduce((_,b)=>_+b.n+1,0),e=Math.max(2,2*Math.round(Math.sqrt(t/3)/2)),n=_=>2.5+_*2.4+Math.floor(_/2)*.9,s=n(e/2-1)+3,r=i.map(_=>Math.max(1,Math.ceil((_.n+(_.hall?1:0))/e))),o=r.reduce((_,b)=>_+b*2.4+2.4,0),a=Math.max(o/1.5,s*3.5),l=(_,b)=>[(a-b)*Math.sin(_),a-(a-b)*Math.cos(_)],h=(_,b,E)=>{let g=Math.max(2,Math.ceil(Math.abs(b-_)/.03));return Array.from({length:g+1},(w,R)=>l(_+(b-_)*R/g,E))},c=(2.4+.05)/(a-s),u=2.1/(a-s),d=3.6/(a-s),p=[d,d],f=[],y=[];i.forEach(({n:_,hall:b},E)=>{let g=E%2,w=g?-1:1,R=p[g],T=R+r[E]*c+u;p[g]=T;let F=_+(b?1:0),C=[];for(let q=0;q<e/2&&C.length<F;q++)for(let X of[1,-1])for(let Z=0;Z<r[E]&&C.length<F;Z++){let Q=w*(R+u/2+(Z+.5)*c),N=X*n(q),[U,nt]=l(Q,N);C.push({o:N,lot:{x:U,z:nt,a:-Q+(X>0==(q%2===0)?Math.PI:0)}})}let z=C.reduce((q,X)=>Math.max(q,X.o),0)+2.5,A=C.reduce((q,X)=>Math.min(q,X.o),0)-1.4,O=Math.min(w*R,w*T),k=Math.max(w*R,w*T),H=(O+k)/2,G=C.map(q=>q.lot),[Y,et]=l(H,z-.1);f[E]={hall:b?G[0]:null,lots:G.slice(b?1:0),poly:[...h(O,k,A),...h(O,k,z).reverse()],centre:l(H,0),nameAt:[Y,0,et]};for(let q=2;q<e/2;q+=2)for(let X of[1,-1]){let Z=X*(n(q)-1.2-.45);Z<z&&Z>A&&y.push({pts:h(O,k,Z),w:.9,d:E})}y.push({pts:[l(w*T,A),l(w*T,z-.4)],w:1,d:E})});let x=[-p[1],p[0]],m=s+3,M=s+1;y.push({pts:h(x[0],x[1],0),w:2,d:-1});for(let _ of[-2.2,2.2])y.push({pts:[[_,-m-6],[_,M]],w:.9,d:-1});let v=[[-.45,3,-m-5,.55,6,1.1,"#e8e4da"],[.45,3,-m-5,.55,6,1.1,"#e8e4da"],[0,.35,-m-5,3.2,.7,2.2,"#cfd4dc"],[0,3.4,-m-5,.5,.25,.5,"#cfd4dc"]];return{blocks:f,roads:y,water:[],greens:[{poly:ah(-1.5,2,1.5,M),d:-1}],monument:v,centre:[0,0]}}var Gr=[{id:"radial",name:"Paris",continent:"Europe",like:"Paris round the Arc de Triomphe: avenues fan out from a central square",build:Db},{id:"canals",name:"Amsterdam",continent:"Europe",like:"Amsterdam's canal belt: curved rows of houses with water between them",build:kb},{id:"wards",name:"Savannah",continent:"North America",like:"Savannah: each district is built round its own green square",build:Bb},{id:"oldtown",name:"Siena",continent:"Europe",like:"Siena: three ridge streets wind out from the main square, the quarters strung along them",build:Vb},{id:"spiral",name:"Edo",continent:"Asia",like:"Edo, old Tokyo: streets and moats spiral out from the castle",build:zb},{id:"rings",name:"Ba-ila",continent:"Africa",like:"a Ba-ila village in Zambia: rings of houses, themselves set round one great ring",build:Hb},{id:"wings",name:"Bras\xEDlia",continent:"South America",like:"Bras\xEDlia: superblocks along two curved wings, either side of a ceremonial avenue",build:Wb}],ch=i=>Gr.find(t=>t.id===i)||Gr[0];function Om(i,t){let e=ch(i).build(t),n=[...[...e.blocks,...e.water,...e.greens].flatMap(d=>d.poly),...e.roads.flatMap(d=>d.pts),...(e.monument||[]).flatMap(([d,,p,f,,y])=>[[d-f/2,p-y/2],[d+f/2,p+y/2]])];if(!e.blocks.length)return{blocks:[],roads:[],water:[],greens:[],monument:[],centre:[0,0],bounds:{x:[-6,6],z:[-6,6]}};let s=d=>[n.reduce((p,f)=>Math.min(p,f[d]),1/0),n.reduce((p,f)=>Math.max(p,f[d]),-1/0)],r=s(0),o=s(1),a=-(r[0]+r[1])/2,l=-(o[0]+o[1])/2,h=([d,p])=>[d+a,p+l],c=d=>d&&{x:d.x+a,z:d.z+l,a:d.a},u=d=>({...d,poly:d.poly.map(h)});return{...e.inside?{inside:e.inside}:{},blocks:e.blocks.map(d=>({lots:d.lots.map(c),hall:c(d.hall),poly:d.poly.map(h),centre:h(d.centre),nameAt:[d.nameAt[0]+a,0,d.nameAt[2]+l]})),roads:e.roads.map(d=>({...d,pts:d.pts.map(h)})),water:e.water.map(u),greens:e.greens.map(u),centre:h(e.centre),monument:(e.monument||[]).map(([d,p,f,...y])=>[d+a,p,f+l,...y]),bounds:{x:[r[0]+a,r[1]+a],z:[o[0]+l,o[1]+l]}}}var Re=256;function Zb(i){let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var dn=(i,t=1)=>{let e=Math.max(0,Math.min(255,Math.round(i*255)));return`rgba(${e},${e},${e},${t})`},Ia=(i,t,e,n)=>{for(let s of[0,Re,-Re])for(let r of[0,Re,-Re])i+s>-e&&i+s<Re+e&&t+r>-e&&t+r<Re+e&&n(i+s,t+r)};function hh(i,t,e,[n,s],[r,o],a){for(let l=0;l<e;l++){let h=t()*Re,c=t()*Re,u=n+t()*(s-n),d=r+t()*(o-r);Ia(h,c,u,(p,f)=>{let y=i.createRadialGradient(p,f,0,p,f,u);y.addColorStop(0,dn(d,a)),y.addColorStop(1,dn(d,0)),i.fillStyle=y,i.fillRect(p-u,f-u,u*2,u*2)})}}function od(i,t,e,n,[s,r],o=1){for(let a=0;a<e;a++)i.fillStyle=dn(s+t()*(r-s),o),i.fillRect(t()*Re,t()*Re,n,n)}function Yb(i,t,e,n,[s,r],o=0){let a=Re/e;for(let l=0;l<e;l++)for(let h=0;h<e;h++){let c=(h+l%2*o)*a,u=s+t()*(r-s);Ia(c%Re,l*a,a,(d,p)=>{i.fillStyle=dn(n),i.fillRect(d,p,a,a),i.fillStyle=dn(u),i.fillRect(d+1.5,p+1.5,a-3,a-3),i.fillStyle=dn(1,.35),i.fillRect(d+1.5,p+1.5,a-3,1.5)})}}var Vm={asphalt:{units:3,paint(i,t){i.fillStyle=dn(.86),i.fillRect(0,0,Re,Re),hh(i,t,70,[12,50],[.7,1],.5),od(i,t,5200,2,[.55,1],.8)}},paving:{units:3.2,paint(i,t){Yb(i,t,4,.55,[.8,.99],.5),od(i,t,1800,2,[.65,1],.45),hh(i,t,24,[10,40],[.6,1],.25)}},grass:{units:14,paint(i,t){i.fillStyle=dn(.84),i.fillRect(0,0,Re,Re),hh(i,t,140,[8,44],[.62,1],.6);for(let e=0;e<2600;e++)i.fillStyle=dn(.55+t()*.45,.75),i.fillRect(t()*Re,t()*Re,1.5,3+t()*4)}},gravel:{units:2,paint(i,t){i.fillStyle=dn(.82),i.fillRect(0,0,Re,Re);for(let e=0;e<1500;e++){let n=t()*Re,s=t()*Re,r=2+t()*6;Ia(n,s,r,(o,a)=>{i.fillStyle=dn(.5+t()*.5),i.beginPath(),i.arc(o,a,r/2,0,Math.PI*2),i.fill()})}}},cobble:{units:2.6,paint(i,t){i.fillStyle=dn(.5),i.fillRect(0,0,Re,Re);let e=8,n=Re/e;for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=.72+t()*.28,a=t()*4-2;Ia(((r+s%2*.5)*n+n/2)%Re,s*n+n/2+a,n,(l,h)=>{i.fillStyle=dn(o),i.beginPath(),i.ellipse(l,h,n*.44,n*.4,0,0,Math.PI*2),i.fill(),i.fillStyle=dn(1,.35),i.beginPath(),i.ellipse(l-3,h-4,n*.2,n*.14,0,0,Math.PI*2),i.fill()})}}},plaster:{units:2.4,paint(i,t){i.fillStyle=dn(.9),i.fillRect(0,0,Re,Re),hh(i,t,60,[14,60],[.76,1],.45),od(i,t,2600,2,[.72,1],.5);for(let e=0;e<Re;e+=32)i.fillStyle=dn(.62,.5),i.fillRect(0,e,Re,1.5)}},water:{units:12,paint(i,t){i.fillStyle=dn(.78),i.fillRect(0,0,Re,Re);for(let e=0;e<420;e++){let n=t()*Re,s=t()*Re,r=8+t()*38,o=t()<.5?1:.55;Ia(n,s,r,(a,l)=>{i.strokeStyle=dn(o,.4),i.lineWidth=1.5,i.beginPath(),i.ellipse(a,l,r/2,2.5,0,0,Math.PI),i.stroke()})}}}},ad=new Map;function Xb(i){if(!ad.has(i)){let t=document.createElement("canvas");t.width=t.height=Re,Vm[i].paint(t.getContext("2d"),Zb(i)),ad.set(i,t)}return ad.get(i)}function Vn(i,t,{units:e=Vm[t].units,strength:n=1}={}){let s=new ei(Xb(t));return s.wrapS=s.wrapT=ns,s.anisotropy=8,i.userData.surface=s,i.addEventListener("dispose",()=>s.dispose()),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{surfaceMap:{value:s},surfaceUnits:{value:e},surfaceStrength:{value:n}}),r.vertexShader=`varying vec3 vSurfaceAt;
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
      diffuseColor.rgb *= mix(1.0, texture2D(surfaceMap, surfaceUv / surfaceUnits).r / 0.88, surfaceStrength);`)},i.customProgramCacheKey=()=>"surface",i.needsUpdate=!0,i}var Hr=5,Yi=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},je=(i,t)=>Ie(`land:${i}:${t}`)%1e5/1e5;function Gs(i,t){let e=Math.floor(i),n=Math.floor(t),s=Yi(0,1,i-e),r=Yi(0,1,t-n),o=je(e,n)+(je(e+1,n)-je(e,n))*s,a=je(e,n+1)+(je(e+1,n+1)-je(e,n+1))*s;return o+(a-o)*r}var zm=(i,t,e)=>[(t-i.x)*Math.cos(i.turn)+(e-i.z)*Math.sin(i.turn),(e-i.z)*Math.cos(i.turn)-(t-i.x)*Math.sin(i.turn)],ld=(i,t,e)=>{let[n,s]=zm(i,t,e);return Math.abs(n)<=i.w/2&&Math.abs(s)<=i.d/2};function Jb(i){let t=(i.x[0]+i.x[1])/2,e=(i.z[0]+i.z[1])/2,n=i.x[1]-i.x[0],s=i.z[1]-i.z[0],r=Math.max(n,s,30),o=r*4,a=Math.min(14,r*.16),l=(g,w)=>Math.hypot(Math.max(i.x[0]-Hr-g,0,g-i.x[1]-Hr),Math.max(i.z[0]-Hr-w,0,w-i.z[1]-Hr)),h=r*.2,c={x:i.x[1]+Hr+h*1.25,z:e+s*.15,r:h,level:-.35},u=(g,w)=>{let R=l(g,w);if(R===0)return 0;let T=Yi(r*.25,r*1.1,R)*(.25+Gs(g/26,w/26)*.55+Gs(g/9,w/9)*.2)*a,F=Yi(0,r*.3,R)*(Gs(g/14+40,w/14+40)-.45)*1.2,C=1-Yi(h*.75,h*1.35,Math.hypot(g-c.x,w-c.z));return(T+F)*(1-C)-1.6*C},d=(g,w)=>l(g,w)>1.5&&Math.hypot(g-c.x,w-c.z)>h*1.2,p=[],f=[],y=Math.max(2.4,r/28),x=o*.6;for(let g=-x;g<=x;g+=y)for(let w=-x;w<=x;w+=y){let R=t+g+(je(g,w)-.5)*y,T=e+w+(je(w,g)-.5)*y;if(!d(R,T)||Math.hypot(g,w)>x)continue;let F=Gs(R/17+7,T/17+7),C=je(R,T);(F>.55?C<.75:C<.05)?p.push({x:R,y:u(R,T),z:T,size:.6+je(T,R)*.9,kind:Gs(R/31,T/31)>.5?1:0}):C>.975&&f.push({x:R,y:u(R,T),z:T,size:.25+je(T,R)*.7,turn:C*90})}let m=[],M=13,v=Math.hypot(n,s)/2+36;for(let g=-v;g<=v;g+=M)for(let w=-v;w<=v;w+=M){let R=t+g+(je(g,w+1)-.5)*3,T=e+w+(je(w,g+1)-.5)*3,F=6+je(R,1)*5,C=5+je(T,2)*4,z=Math.hypot(F,C)/2;l(R,T)+Hr>z+1&&l(R,T)<r*.5&&Math.hypot(R-c.x,T-c.z)>z+h*1.35&&je(R,3)<.7&&m.push({x:R,z:T,w:F,d:C,turn:(je(R,T+5)-.5)*.5,kind:Math.floor(je(T,R+5)*3)})}let _=[],b=1.7,E=24;for(let g=i.x[0]-E;g<=i.x[1]+E;g+=b)for(let w=i.z[0]-E;w<=i.z[1]+E;w+=b){let R=g+(je(g,w+9)-.5)*b,T=w+(je(w,g+9)-.5)*b,F=Math.hypot(Math.max(i.x[0]-R,0,R-i.x[1]),Math.max(i.z[0]-T,0,T-i.z[1]));Math.max(i.x[0]-R,R-i.x[1],i.z[0]-T,T-i.z[1])<2.6||Math.hypot(R-c.x,T-c.z)<h*1.2||m.some(C=>ld(C,R,T))||Gs(R/8+3,T/8+3)>.5&&je(R,T+11)<.6*(1-Yi(8,E,F))&&_.push({x:R,y:u(R,T),z:T,size:.18+je(T,R+11)*.3})}return{height:u,reach:o,mid:[t,e],lake:c,trees:p.filter(g=>!m.some(w=>ld(w,g.x,g.z))),rocks:f,bushes:_,fields:m}}var Xn={meadow:"#5f8a52",dry:"#8a9a5b",high:"#7c7f72",shore:"#bfae84",water:"#3d7ea6",trunk:"#6b4f3a",pine:"#3f7a4f",leaf:"#6f9e48",rock:"#8d9096",bush:"#55803f",fields:["#c3ab5a","#8c6a45","#86ad4f"]};function Gm(i,{core:t,base:e,dim:n=.3,floor:s=-.16}){let r=Jb(t),o=new Le,a=A=>new Vt(A).lerp(new Vt(e),n),l=A=>(A.userData.backdrop=!0,A.frustumCulled=!1,o.add(A),A),h=new ii(r.reach*2,r.reach*2,360,360).rotateX(-Math.PI/2),c=h.getAttribute("position"),u=[],d=a(Xn.meadow),p=a(Xn.dry),f=a(Xn.high),y=a(Xn.shore),x=new Vt,m=Xn.fields.map(a);for(let A=0;A<c.count;A++){let O=c.getX(A)+r.mid[0],k=c.getZ(A)+r.mid[1],H=r.height(O,k);c.setXYZ(A,O,s+H,k),x.copy(d).lerp(p,Yi(.35,.75,Gs(O/21+90,k/21+90))).lerp(f,Yi(5,11,H)).lerp(y,1-Yi(r.lake.r*1.05,r.lake.r*1.4,Math.hypot(O-r.lake.x,k-r.lake.z)));let G=r.fields.find(Y=>ld(Y,O,k));G&&x.copy(m[G.kind]).multiplyScalar(Math.floor(zm(G,O,k)[1]/1.3)%2?.88:1.04),u.push(x.r,x.g,x.b)}h.setAttribute("color",new $t(u,3)),h.computeVertexNormals();let M=Vn(i.material("matte","#ffffff"),"grass");M.vertexColors=!0,l(new ae(h,M));let v=Vn(i.material("metal",a(Xn.water)),"water");v.roughness=.18,v.metalness=.55,l(new ae(new Bi(r.lake.r*1.3,64).rotateX(-Math.PI/2),v)).position.set(r.lake.x,s+r.lake.level,r.lake.z);let _=new re,b=new Je,E=new W,g=new W,w=new fn,R=(A,O,k,H,G)=>{let Y=l(new fe(O,k,Math.max(1,A.length)));return Y.count=A.length,A.forEach((et,q)=>{H(et),Y.setMatrixAt(q,_.compose(E,b,g)),G&&Y.setColorAt(q,G(et,q))}),Y},T=(A,O,k=A.size)=>{b.identity(),E.set(A.x,s+A.y+O*A.size,A.z),g.setScalar(k)},F=(A,O)=>a(A).multiplyScalar(.8+O%7*.065),C=r.trees.filter(A=>A.kind===0),z=r.trees.filter(A=>A.kind===1);return R(r.trees,new we(.09,.13,.7,5),i.material("matte",a(Xn.trunk)),A=>T(A,.35)),R(C,new ni(.62,1.2,8),i.material("matte","#ffffff"),A=>T(A,.95),(A,O)=>F(Xn.pine,O)),R(C,new ni(.45,.95,8),i.material("matte","#ffffff"),A=>T(A,1.55),(A,O)=>F(Xn.pine,O+2)),R(z,new Nn(.65,1),i.material("matte","#ffffff"),A=>T(A,1.15),(A,O)=>F(Xn.leaf,O)),R(r.bushes,new Nn(1,0),i.material("matte","#ffffff"),A=>{b.identity(),E.set(A.x,s+A.y+A.size*.45,A.z),g.set(A.size,A.size*.75,A.size)},(A,O)=>F(Xn.bush,O)),R(r.rocks,new Oo(.7),Vn(i.material("matte",a(Xn.rock)),"gravel"),A=>{b.setFromEuler(w.set(A.turn,A.turn*1.7,0)),E.set(A.x,s+A.y+A.size*.15,A.z),g.set(A.size,A.size*.7,A.size)}),{group:o,layout:r,counts:{trees:r.trees.length,rocks:r.rocks.length,bushes:r.bushes.length,fields:r.fields.length,water:1}}}var jb=(i,t,e)=>e(i)?0:t(i)>.3?2:1,Wr=1.7;function qb(i,t){let e=0,n=(s,r,o)=>s.forEach(([a,l],h)=>{let[c,u]=s[h+1]||(o?s[0]:s[h]),d=Math.max(1,Math.ceil(Math.hypot(c-a,u-l)/.5));for(let p=0;p<d;p++)Math.abs(a+(c-a)*p/d)<=t&&(e=Math.max(e,l+(u-l)*p/d+r))});for(let s of[...i.blocks,...i.water,...i.greens])n(s.poly,0,!0);for(let s of i.roads)n(s.pts,s.w/2);return e}function Qb(i,{now:t=Date.now(),plan:e}={}){let n=hn(i.nodes),s=fs(i.nodes),r=bi(i),o=oh(i),a=Om(e,o.map(b=>({n:b.notes.length,hall:!!b.moc}))),l=[],h=new Set;o.forEach((b,E)=>{let g=a.blocks[E];[b.x,b.z]=g.centre,b.nameAt=g.nameAt,b.notes.forEach((w,R)=>{let T=Math.max(.7,Math.min(1.8,.35+Math.log1p(w.words||0)*.2)),F=.9+9*Math.sqrt(Math.max(0,n(w)));l.push({n:w,...g.lots[R],w:T,h:F,kind:"tower",d:E,level:jb(w,s,r)}),h.add(w.id)}),b.moc&&(l.push({n:b.moc,...g.hall,w:1.4,h:1.1,kind:"hall",d:E,level:2}),h.add(b.moc.id)),b.cars=Math.round(2+10*Math.min(1,b.notes.reduce((w,R)=>w+s(R),0)/6))});let c=i.nodes.filter(b=>!ze(b)&&!h.has(b.id)).sort((b,E)=>Ie(b.id)-Ie(E.id)||(b.id<E.id?-1:1)),u=Math.max(a.bounds.x[1]-a.bounds.x[0],12),d=Math.max(1,Math.min(Math.floor((u-2)/Wr),Math.max(8,Math.ceil(Math.sqrt(c.length*6))))),p=Math.ceil(c.length/d),f=Math.min(u,Math.min(d,c.length)*Wr+.4),y=qb(a,f/2+1.5)+3;c.forEach((b,E)=>{let g=Math.floor(E/d),w=Math.min(d,c.length-g*d);l.push({n:b,x:(E%d-(w-1)/2)*Wr,z:y+g*Wr,a:0,w:.7,h:.8,kind:"stall",d:-1,level:1})});let x=c.length?{x:0,z:y+(p-1)*Wr/2,w:f,deep:p*Wr+.8,notes:c.length}:null,m=t-7*864e5,M=b=>typeof b.n.born=="string"?Date.parse(b.n.born):NaN,v=l.filter(b=>b.kind==="tower"&&M(b)>=m).sort((b,E)=>M(E)-M(b)).slice(0,15).map(b=>b.n.id),_=l.filter(b=>b.kind==="tower").sort((b,E)=>E.h-b.h||(b.n.id<E.n.id?-1:1)).slice(0,3).map(b=>b.n.id);return{plan:ch(e).id,town:a,towers:l,districts:o,front:y,fresh:v,landmarks:_,market:x,bounds:{x:[-u/2,u/2],z:[a.bounds.z[0],Math.max(a.bounds.z[1],x?x.z+x.deep/2+.5:y)]}}}function ud(i=3){let t=new Map,e=(s,r)=>s*4096+r,n=s=>Math.floor(s/i);return{add(s,r,o,a=r,l=o){for(let h=n(r);h<=n(a);h++)for(let c=n(o);c<=n(l);c++){let u=e(h,c);t.has(u)||t.set(u,[]),t.get(u).push(s)}},near:(s,r)=>t.get(e(n(s),n(r)))||[]}}function $b(i){let t=ud(),e=ud();for(let a of i.towers)t.add(a,a.x-3,a.z-3,a.x+3,a.z+3);return i.town.roads.forEach(a=>a.pts.slice(1).forEach(([l,h],c)=>{let[u,d]=a.pts[c],p=a.w/2+2;e.add({road:a,seg:[[u,d],[l,h]]},Math.min(l,u)-p,Math.min(h,d)-p,Math.max(l,u)+p,Math.max(h,d)+p)})),{built:(a,l,h=0)=>t.near(a,l).some(c=>{let[u,d]=lh(0,0,-c.a,a-c.x,l-c.z);return Math.abs(u)<c.w/2+h&&Math.abs(d)<c.w/2+h}),onStreet:(a,l,h=0,c=null)=>e.near(a,l).some(u=>u.road!==c&&li(u.seg,a,l)<u.road.w/2+h),wet:(a,l)=>i.town.water.some(h=>sd(h.poly,a,l)),named:(a,l)=>i.districts.some(h=>Math.hypot(a-h.nameAt[0],l-h.nameAt[2])<1.4)}}function Hm(i,t,e=-.17){let n=i.map(s=>new vr(s.map(([r,o])=>new Ht(r,-o))));return new Jo(n,{depth:t-e,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,e,0)}var Wm=([i,t],[e,n],s,r=0)=>[(i+e)/2,(t+n)/2,Math.hypot(e-i,n-t)+r,s,Math.atan2(t-n,e-i)];function Kb(i,t){let e=(l,h)=>{let c=document.createElement("canvas");c.width=c.height=256;let u=c.getContext("2d");u.scale(2,2),u.fillStyle=l;for(let p=0;p<8;p++)for(let f=0;f<8;f++){let y=Ie(`${i}:${f}:${p}`)%1e3/1e3,x=y<i;h(u,x,y,f,p)}let d=new ei(c);return d.wrapS=d.wrapT=ns,d.anisotropy=8,d},n=(l,h,c)=>l.fillRect(h*16+3,c*16+3,10,11),s=l=>.55+.45*(l/i),r=e(t.wall,(l,h,c,u,d)=>{l.fillStyle=h?t.lit[(u+d*3)%t.lit.length]:t.pane,l.globalAlpha=h?s(c):.75,n(l,u,d),l.globalAlpha=.28,l.fillStyle="#000",l.fillRect(u*16+3,d*16+2,10,1),l.fillStyle="#fff",l.fillRect(u*16+2,d*16+14,12,1),l.globalAlpha=.85,l.fillStyle=t.wall,l.fillRect(u*16+7.6,d*16+3,.8,11),l.fillRect(u*16+3,d*16+6.6,10,.8),l.globalAlpha=.16,l.fillStyle="#000",l.fillRect(u*16,d*16,16,.8),l.globalAlpha=.4,l.fillStyle="#fff",l.fillRect(u*16,d*16+.8,16,.5);for(let p=0;p<5;p++){let f=Ie(`wall:${u}:${d}:${p}`);l.globalAlpha=.07,l.fillStyle=p%2?"#000":"#fff",l.fillRect(u*16+f%15,d*16+(p%2?1.6:14.8),1,1)}}),o=e("#000",(l,h,c,u,d)=>{h&&(l.globalAlpha=s(c),l.fillStyle=t.lit[(u+d*3)%t.lit.length],n(l,u,d))}),a=e("#e8e8e8",(l,h,c,u,d)=>{l.fillStyle=h?"#808080":"#202020",n(l,u,d)});return r.colorSpace=o.colorSpace=an,{colour:r,shine:o,gloss:a}}var Jn=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),cd=["#e5e7eb","#475569","#b91c1c","#1d4ed8","#0f766e"],hd=2.4,dd="#e5e7eb",Pa="#facc15",Zm="#5e626d",tv="#6b7280",ev={night:!1,stage:{fog:[55,135],ambient:.45,lit:!0,sun:2.7,around:.5,glow:{strength:.3,radius:.4,threshold:.85}},shine:.3,road:"#3a3d46",paint:"#c9ccd4",green:"#6f9e55",water:"#4d86ad",sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",land:{dim:.78,light:.15},cobble:"#c2b8a3",door:"#4a3428",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:Zm,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Jn(i,Zm,.72):Jn(i,"#ffffff",.18),cars:["#f87171","#fef08a"],awnings:["#b91c1c","#0f766e","#b45309"],kerb:0,tint:.86},nv={night:!0,stage:{fog:[55,170],ambient:.55,lit:!0,sun:.45,around:.25,glow:{strength:.55,radius:.55,threshold:.62}},shine:1.1,road:"#15151f",paint:"#4b4b66",green:"#1f3d33",water:"#1b3358",land:{dim:.85,light:.85},cobble:"#3b4264",door:"#b98a45",sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:tv,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Jn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),cars:["#fb7185","#e0f2fe"],awnings:["#f472b6","#22d3ee","#facc15"],kerb:.85,tint:.7},Ym=i=>i&&i.night?nv:ev,iv=(i,t)=>({stat:e=>`${Nt(e.towers,"building")} \xB7 ${e.fresh} new this week \xB7 tallest: ${e.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time. The streets are laid out like ${t.like}.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:Pa,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:dd,text:"hall = the topic's map"}]}),Xm={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.45,pitch:.56,dist:58,min:12,max:140},stage:i=>({...Ym(i).stage,whole:!0}),actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Ym(n),h=ch(n.plan),c=Gr[(Gr.indexOf(h)+1)%Gr.length],u=iv(l,h),d=Qb(e,{plan:h.id}),p=d.towers,f=p.filter(I=>I.kind!=="stall");if(f.length<3){let I=()=>Nt(p.length,"note");return t.stat(I()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${Nt(f.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:I,today:()=>null,api:{empty:!0}}}let y=new Map(p.map(I=>[I.n.id,I])),x=I=>I.n.name,m=I=>(i.scene.add(I),I),M=I=>I.kind==="stall"?l.stall:I.kind==="hall"?dd:o.palette[(I.n.cluster||0)%o.palette.length],v=new Map,_=(I,vt)=>{v.has(I)||v.set(I,new Set),v.get(I).add(vt)};for(let I of e.links)I.kind!=="wanted"&&y.has(I.source)&&y.has(I.target)&&(_(I.source,I.target),_(I.target,I.source));let b=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,E=new re,g=new W,w=(I,vt,Ut,St,Zt,wt,qt=0)=>E.makeRotationY(qt).scale(g.set(St,Zt,wt)).setPosition(I,vt,Ut),R=(I,vt,Ut,St)=>{let[Zt,wt]=lh(I.x,I.z,I.a,vt,St);return[Zt,Ut,wt]},T=typeof n.hour=="number"?n.hour:new Date().getHours(),F=T<5||T>=21,C=new Vt(o.bg).getHSL({}).l<.5,z=l.sky?l.sky(T):null,A=I=>C?Jn(I,o.bg,.45):new Vt(I);!z&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),z&&i.sky({top:Jn(o.bg,z,C?0:.3),haze:Jn(o.bg,z,C?.025:.1),stars:F&&C?160:0});let O=Gm(i,{core:{x:[d.bounds.x[0]-1.5,d.bounds.x[1]+1.5],z:[d.bounds.z[0]-1.5,d.bounds.z[1]+1]},base:z?o.bg:"#0e121c",dim:C?l.land.dim:l.land.light});m(O.group);let k=()=>i.material("matte","#ffffff"),H=I=>o.palette[d.districts[I].cluster%o.palette.length],G=d.town.blocks.map((I,vt)=>m(new ae(Hm([I.poly],0),Vn(i.material("matte",Jn(H(vt),o.bg,l.tint)),"paving")))),Y=(I,vt,Ut,St,Zt)=>{if(!I.length)return null;let wt=m(new ae(Hm(I.map(qt=>qt.poly),vt,Zt),Vn(i.material("matte",Ut),St)));return wt.userData.backdrop=!0,wt},et=Y(d.town.greens,.03,A(l.green),"grass"),q=Y(d.town.water,.05,A(l.water),"water"),X=d.market||{x:0,z:d.front,w:0,deep:0},Z=m(new ae(new Ue(1,.1,1),Vn(i.material("matte",A(l.cobble)),"cobble")));Z.scale.set(X.w,1,X.deep),Z.position.set(X.x,-.06,X.z),Z.visible=!!d.market;let Q=l.kerb?d.town.blocks.flatMap((I,vt)=>I.poly.map((Ut,St)=>[...Wm(Ut,I.poly[(St+1)%I.poly.length],.14,.1),vt])):[],N=m(new fe(new Ue(1,.06,1),i.material("light","#ffffff"),Math.max(Q.length,1)));N.count=Q.length,N.frustumCulled=!1,N.userData.backdrop=!0;let U=I=>new Vt(H(I)).multiplyScalar(l.kerb);Q.forEach(([I,vt,Ut,St,Zt,wt],qt)=>{N.setMatrixAt(qt,w(I,.05,vt,Ut,1,St,Zt)),N.setColorAt(qt,U(wt))});let nt=d.town.roads.flatMap(I=>I.pts.slice(1).map((vt,Ut)=>Wm(I.pts[Ut],vt,I.w,I.w*.6))),K=d.town.roads.flatMap(I=>{let vt=rd(I.pts);return Array.from({length:Math.floor(vt.length/1.2)},(Ut,St)=>{let Zt=vt.at(.6+St*1.2);return[Zt.x,Zt.z,.5,.06,Math.atan2(-Zt.dz,Zt.dx)]})}),tt=(I,vt,Ut,St,Zt)=>{let wt=i.material("matte",St),qt=m(new fe(new Ue(1,1,1),Zt?Vn(wt,Zt):wt,Math.max(I.length,1)));return I.forEach(([le,Ae,me,Pe,De],wn)=>qt.setMatrixAt(wn,w(le,vt-Ut/2,Ae,me,Ut,Pe,De))),qt.count=I.length,qt.frustumCulled=!1,qt.userData.backdrop=!0,qt},pt=tt(nt,.09,.25,A(l.road),"asphalt"),gt=tt(K,.115,.03,A(l.paint)),_t=m(i.contact(p.map(I=>({x:I.x,z:I.z,w:I.w,d:I.w,a:I.a})),{y:.13,spread:2.1,strength:.45})),ft=[0,1,2].map(I=>{let vt=p.filter(me=>me.level===I&&me.kind==="tower"),Ut=[],St=[],Zt=[];vt.forEach(me=>{let Pe=me.w/2,De=Ie(me.n.id)%8/8,wn=[[-Pe,-Pe],[Pe,-Pe],[Pe,Pe],[-Pe,Pe]].map(([be,He])=>lh(me.x,me.z,me.a,be,He));for(let[be,[He,En]]of wn.entries()){let[ke,Ye]=wn[(be+1)%4],mn=Ut.length/3,no=Math.hypot(ke-He,Ye-En)/4,Cd=me.h/4;Ut.push(He,0,En,ke,0,Ye,ke,me.h,Ye,He,me.h,En),St.push(De,0,De+no,0,De+no,Cd,De,Cd),Zt.push(mn,mn+2,mn+1,mn,mn+3,mn+2)}});let wt=new xe().setAttribute("position",new $t(Ut,3)).setAttribute("uv",new $t(St,2)).setAttribute("color",new $t(new Float32Array(Ut.length),3));wt.setIndex(Zt),wt.computeVertexNormals();let qt=Kb([.04,.28,.7][I],l.sheet),le=i.material("matte","#ffffff");Object.assign(le,{map:qt.colour,emissiveMap:qt.shine,roughnessMap:qt.gloss,roughness:1,metalness:.15,vertexColors:!0,emissiveIntensity:l.shine}),le.emissive.set("#ffffff");let Ae=m(new ae(wt,le));return Ae.frustumCulled=!1,{list:vt,geo:wt,mesh:Ae}}),lt=m(new fe(new Ue(1,1,1),Vn(k(),"gravel",{strength:.75}),p.length));lt.frustumCulled=!1;let At=p.filter(I=>I.n.tasks>0),Pt=m(new fe(new _e(1,10,8),i.material("light",l.beacon.color),Math.max(At.length,1)));Pt.count=At.length,Pt.frustumCulled=!1;let Tt=I=>I.kind==="tower"&&I.h>4?Math.min(1.4,I.h*.12):0;At.forEach((I,vt)=>Pt.setMatrixAt(vt,E.makeScale(.28,.28,.28).setPosition(I.x,I.h+Tt(I)+(I.kind==="stall"?.75:.35),I.z)));let Ct=p.filter(I=>Tt(I)>0),j=m(new fe(new Ue(1,1,1),Vn(k(),"plaster"),Math.max(Ct.length,1)));j.count=Ct.length,j.frustumCulled=!1,Ct.forEach((I,vt)=>{let Ut=Tt(I);j.setMatrixAt(vt,w(I.x,I.h+.12+Ut/2,I.z,I.w*.66,Ut,I.w*.66,I.a)),j.setColorAt(vt,l.wall(M(I),I.level).multiplyScalar(.7))});let Rt=d.landmarks.map(I=>y.get(I)),kt=Ct.filter(I=>Ie(I.n.id)%3===0&&!Rt.includes(I)),Yt=m(new fe(new Ue(1,1,1),i.material("metal","#ffffff"),Math.max(kt.length,1)));Yt.count=kt.length,Yt.frustumCulled=!1,kt.forEach((I,vt)=>{let Ut=1.2+Ie(I.n.id)%5*.35;Yt.setMatrixAt(vt,E.makeScale(.05,Ut,.05).setPosition(I.x,I.h+.12+Tt(I)+Ut/2,I.z)),Yt.setColorAt(vt,Jn(M(I),"#ffffff",.4))});let jt=m(new fe(new ni(.2,1,6),i.material("metal",Pa),Math.max(Rt.length,1)));jt.count=Rt.length,jt.frustumCulled=!1,Rt.forEach((I,vt)=>jt.setMatrixAt(vt,E.makeScale(1,hd,1).setPosition(I.x,I.h+.12+Tt(I)+hd/2,I.z)));let it=p.filter(I=>I.kind==="stall"),ue=m(new fe(new ni(Math.SQRT1_2,1,4).rotateY(Math.PI/4),k(),Math.max(it.length,1)));ue.count=it.length,ue.frustumCulled=!1,it.forEach((I,vt)=>{ue.setMatrixAt(vt,w(I.x,I.h+.21,I.z,I.w*1.5,.42,I.w*1.5,I.a)),ue.setColorAt(vt,new Vt(l.awnings[Ie(I.n.id)%l.awnings.length]))});let te=$b(d),ce=d.town.roads.map((I,vt)=>({r:I,way:rd(I.pts),parks:I.d>=0&&Ie(`kerbside:${vt}`)%4===0})).filter(I=>I.way.length>1.5),B=ce.filter(I=>!I.parks).length?ce.filter(I=>!I.parks):ce,It=d.districts.flatMap((I,vt)=>{let Ut=B.filter(wt=>wt.r.d===vt),St=Ut.length?Ut:B,Zt=St.reduce((wt,qt)=>wt+qt.way.length,0);return Array.from({length:St.length?I.cars:0},(wt,qt)=>{let[le,Ae]=ms(`car:${I.cluster}:${qt}`),me=le*Zt,Pe=0;for(;Pe<St.length-1&&me>St[Pe].way.length;)me-=St[Pe++].way.length;return{street:St[Pe],from:me,side:qt%2?1:-1,speed:.4+Ae*.7,c:l.cars[qt%2]}})}),Mt=m(new fe(new Ue(.5,.2,.26),i.material(l.night?"light":"matte","#ffffff"),Math.max(It.length,1)));Mt.count=It.length,Mt.frustumCulled=!1,It.forEach((I,vt)=>Mt.setColorAt(vt,new Vt(I.c)));let ot=ce.filter(I=>I.parks).flatMap(({r:I,way:vt},Ut)=>[-1,1].flatMap(St=>{let Zt=[];for(let wt=.7;wt<vt.length-.5;wt+=.9){let[qt,le]=ms(`park:${Ut}:${St}:${wt.toFixed(1)}`),Ae=vt.at(wt),me=St*(I.w/2-.14),Pe=Ae.x-Ae.dz*me,De=Ae.z+Ae.dx*me;(qt<.35||St===1&&!Zt.length)&&!te.built(Pe,De,.14)&&!te.onStreet(Pe,De,-.1,I)&&!te.wet(Pe,De)&&Zt.push({x:Pe,z:De,a:Math.atan2(-Ae.dz,Ae.dx),c:cd[Math.floor(le*cd.length)%cd.length]})}return Zt})),D=m(new fe(new Ue(.5,.18,.24),k(),Math.max(ot.length,1)));D.count=ot.length,D.frustumCulled=!1,D.userData.backdrop=!0,ot.forEach((I,vt)=>{D.setMatrixAt(vt,w(I.x,.18,I.z,1,1,1,I.a)),D.setColorAt(vt,A(I.c))});let S=m(new fe(new Ue(.22,.13,.22),i.material("glass","#9fb8d0"),Math.max(It.length+ot.length,1)));S.count=It.length+ot.length,S.frustumCulled=!1,S.userData.backdrop=!0,ot.forEach((I,vt)=>S.setMatrixAt(It.length+vt,w(I.x,.33,I.z,1,1,1,I.a)));let V=m(new pn(new xe,new $e({color:l.arc,transparent:!0,opacity:.9})));V.frustumCulled=!1;let $=d.fresh.map(I=>y.get(I)),rt=p.filter(I=>I.kind==="hall"),ut=[],mt=[];for(let I of $)ut.push([...R(I,I.w/2,I.h+.8,I.w/2),.09,1.6,.09,Pa,I.a],[...R(I,I.w/2-.45,I.h+1.55,I.w/2),1.5,.09,.09,Pa,I.a]);for(let I of rt)ut.push([I.x,I.h+.7,I.z,.07,1.4,.07,"#94a3b8",I.a],[...R(I,.32,I.h+1.2,0),.6,.36,.05,H(I.d),I.a]);let at=p.filter(I=>I.kind==="tower"&&!Tt(I)),dt=at.filter(I=>!(I.n.tasks>0)&&!Rt.includes(I)),zt=dt.filter((I,vt)=>vt===0||Ie(`tank:${I.n.id}`)%4===0),P=m(new fe(new Ue(1,1,1),Vn(k(),"plaster"),Math.max(at.length*4,1)));P.count=at.length*4,P.frustumCulled=!1,P.userData.backdrop=!0,at.forEach((I,vt)=>{let Ut=I.w*.52-.035,St=I.w*1.04;[[0,-Ut,St,.07],[0,Ut,St,.07],[-Ut,0,.07,St],[Ut,0,.07,St]].forEach(([Zt,wt,qt,le],Ae)=>P.setMatrixAt(vt*4+Ae,w(...R(I,Zt,I.h+.17,wt),qt,.12,le,I.a)))});let ht=m(new fe(new we(.5,.5,1,10),i.material("metal","#b7bcc6"),Math.max(zt.length,1)));ht.count=zt.length,ht.frustumCulled=!1,ht.userData.backdrop=!0,zt.forEach((I,vt)=>{ht.setMatrixAt(vt,E.makeScale(I.w*.42,.34,I.w*.42).setPosition(I.x,I.h+.47,I.z));for(let Ut of[-1,1])mt.push([...R(I,Ut*I.w*.14,I.h+.21,0),.05,.2,.05,"#6b7280",I.a])});for(let I of at)if(!zt.includes(I)){let[vt,Ut]=ms(`roof:${I.n.id}`);ut.push([...R(I,(vt-.5)*I.w*.4,I.h+.24,(Ut-.5)*I.w*.4),I.w*.3,.24,I.w*.24,"#8b92a3",I.a])}let ct=[],Ft=4.8;for(let{r:I,way:vt}of ce)for(let Ut=.4;Ut<vt.length;Ut+=Ft){let St=vt.at(Ut),Zt=I.w/2+.12,wt=St.x-St.dz*Zt,qt=St.z+St.dx*Zt;!te.built(wt,qt,.1)&&!te.onStreet(wt,qt,0,I)&&!te.wet(wt,qt)&&ct.push([wt,.6,qt])}for(let[I,,vt]of ct)mt.push([I,.3,vt,.05,.6,.05,"#4b5563"]);let Bt=p.filter(I=>I.kind==="tower"),Wt=m(new fe(new Ue(1,1,1),i.material(l.night?"light":"matte",l.door),Math.max(Bt.length,1)));Wt.count=Bt.length,Wt.frustumCulled=!1,Wt.userData.backdrop=!0;let J=Bt.map(I=>R(I,0,.23,I.w/2+.02));J.forEach((I,vt)=>Wt.setMatrixAt(vt,w(...I,Bt[vt].w*.24,.46,.04,Bt[vt].a)));let Dt=I=>{let vt=m(new fe(new Ue(1,1,1),k(),Math.max(I.length,1)));return vt.count=I.length,vt.frustumCulled=!1,I.forEach(([Ut,St,Zt,wt,qt,le,Ae,me],Pe)=>{vt.setMatrixAt(Pe,w(Ut,St,Zt,wt,qt,le,me)),vt.setColorAt(Pe,new Vt(Ae))}),vt},bt=Dt(ut),Gt=Dt(mt);Gt.userData.backdrop=!0;let Ot=Dt(d.town.monument);Ot.userData.backdrop=!0;let Lt=m(new fe(new ni(Math.SQRT1_2,1,4).rotateY(Math.PI/4),Vn(k(),"paving",{units:.9}),Math.max(rt.length,1)));Lt.count=rt.length,Lt.frustumCulled=!1,rt.forEach((I,vt)=>{Lt.setMatrixAt(vt,w(I.x,I.h+.25,I.z,I.w*1.12,.5,I.w*1.12,I.a)),Lt.setColorAt(vt,new Vt(dd).multiplyScalar(.75))});let oe=[];for(let I of d.town.greens){let vt=I.poly.map(St=>St[0]),Ut=I.poly.map(St=>St[1]);for(let St=Math.min(...vt)+.5;St<Math.max(...vt);St+=1.2)for(let Zt=Math.min(...Ut)+.5;Zt<Math.max(...Ut);Zt+=1.2)sd(I.poly,St,Zt)&&oe.push([St,Zt,.3])}for(let{r:I,way:vt}of ce)for(let Ut=.9;Ut<vt.length-.5;Ut+=1.7)for(let St of[-1,1]){let Zt=vt.at(Ut),wt=St*(I.w/2+.35);oe.push([Zt.x-Zt.dz*wt,Zt.z+Zt.dx*wt,.55])}let Fe=[],jn=ud(1);for(let[I,vt,Ut]of oe){let[St,Zt]=ms(`tree:${I.toFixed(1)}:${vt.toFixed(1)}`);St<=Ut||te.built(I,vt,.3)||te.onStreet(I,vt,.12)||te.wet(I,vt)||te.named(I,vt)||jn.near(I,vt).some(([wt,qt])=>Math.hypot(I-wt,vt-qt)<.7)||(Fe.push([I,vt,.75+Zt*.5]),jn.add([I,vt],I-.7,vt-.7,I+.7,vt+.7))}let Qr=Fe.filter((I,vt)=>ms(`kind:${vt}`)[0]>.55),$r=Fe.filter(I=>!Qr.includes(I)),Kr=(I,vt,Ut,St,Zt)=>{let wt=m(new fe(vt,Ut,Math.max(I.length,1)));return wt.count=I.length,wt.frustumCulled=!1,I.forEach(([qt,le,Ae],me)=>{wt.setMatrixAt(me,E.makeScale(Ae,Ae,Ae).setPosition(qt,St*Ae,le)),Zt&&wt.setColorAt(me,Jn(Zt[me%Zt.length],o.bg,C?.18:0))}),wt},Zs=Kr(Fe,new we(.05,.07,.3,5),i.material("matte",A("#7a5a40")),.15);Zs.userData.backdrop=!0;let to=Kr($r,new ni(.26,.62,8),k(),.54,["#3f7f52","#4f8f5b","#356b48"]),qn=Kr(Qr,new Nn(.27,1),k(),.47,["#6da34d","#82b366","#5c9448"]),zn=p.filter(I=>I.kind==="tower").sort((I,vt)=>vt.h-I.h)[0]||null,Ei=n.selected&&y.has(n.selected)?n.selected:null,Ys=null,qe=null,Xs=b,ys=()=>Ys||Ei,di=new Set,eo=I=>(qe==null||I.d===qe||I.d<0)&&(!ys()||di.has(I.n.id)),_s=p.filter(I=>I.kind==="tower"&&I.level===0),ka=I=>_s.filter(vt=>vt.d===I),La=()=>{let I=ys()&&y.get(ys());return I&&I.kind==="hall"?`${x(I)} \xB7 map of ${Nt(d.districts[I.d].notes.length,"note")}`:I?`${x(I)} \xB7 ${Nt(I.n.inlinks||0,"link")} in \xB7 ${I.level===0?"dark":I.level===2?"busy":"dim"}${I.n.tasks?` \xB7 ${Nt(I.n.tasks,"open task")}`:""}`:u.stat({towers:p.filter(vt=>vt.kind==="tower").length,dark:_s.length,districts:d.districts.length,fresh:d.fresh.length,tallest:zn?ie(x(zn),22):""})};function Ti(){let I=ys();if(di.clear(),I){di.add(I);for(let St of v.get(I)||[])di.add(St)}for(let St of ft){let Zt=St.geo.getAttribute("color"),wt=0;St.list.forEach(qt=>{let le=l.wall(M(qt),qt.level).multiplyScalar(eo(qt)?1:.16);for(let Ae=0;Ae<16;Ae++)Zt.setXYZ(wt++,le.r,le.g,le.b)}),Zt.needsUpdate=!0}p.forEach((St,Zt)=>{let wt=St.kind==="stall"||St.kind==="hall",qt=wt?St.w:St.w*1.04;lt.setMatrixAt(Zt,w(St.x,wt?St.h/2:St.h+.06,St.z,qt,wt?St.h:.12,qt,St.a)),lt.setColorAt(Zt,Jn(M(St),o.bg,eo(St)?St.level===0?.55:0:.85))}),at.forEach((St,Zt)=>{let wt=l.wall(M(St),St.level).multiplyScalar(eo(St)?.85:.18);for(let qt=0;qt<4;qt++)P.setColorAt(Zt*4+qt,wt)}),P.instanceColor&&(P.instanceColor.needsUpdate=!0),lt.instanceMatrix.needsUpdate=!0,lt.instanceColor.needsUpdate=!0;let vt=[];if(I){let St=y.get(I);for(let Zt of v.get(I)||[]){let wt=y.get(Zt),qt=[St.x,St.h,St.z],le=[wt.x,wt.h,wt.z],Ae=[(St.x+wt.x)/2,Math.max(St.h,wt.h)+3+Math.hypot(St.x-wt.x,St.z-wt.z)*.25,(St.z+wt.z)/2],me=qt;for(let Pe=1;Pe<=12;Pe++){let De=Pe/12,wn=[0,1,2].map(be=>(1-De)*(1-De)*qt[be]+2*(1-De)*De*Ae[be]+De*De*le[be]);vt.push(...me,...wn),me=wn}}}V.geometry.setAttribute("position",new $t(vt,3)),V.visible=vt.length>0;let Ut=d.districts.map((St,Zt)=>({d:St,i:Zt})).filter(St=>qe==null||qe===St.i).map(({d:St})=>({text:ie(St.name,28)+(St.moc?"":" \xB7 no map"),at:St.nameAt,color:Jn(o.palette[St.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:12}));if(d.market&&qe==null&&Ut.push({text:`No topic \xB7 ${Nt(d.market.notes,"note")}`,at:[d.market.x,0,d.market.z+d.market.deep/2],dy:12}),!I)for(let St of Rt.filter(Zt=>qe==null||Zt.d===qe))Ut.unshift({text:ie(x(St),28),at:[St.x,St.h+Tt(St)+hd+.4,St.z],strong:!0,stack:!0,color:Jn(Pa,o.fg,C?.55:.75).getStyle(),dy:-8,run:()=>Ai(St.n.id),title:`Open ${x(St)}`});if(I){let St=y.get(I);Ut.unshift({text:ie(x(St),34),at:[St.x,St.h,St.z],strong:!0,dy:-18,run:()=>Ai(I),title:`Open ${x(St)}`})}t.labels(Ut),t.stat(La()),t.chip(qe==null?null:`District: ${ie(d.districts[qe].name,24)}`,()=>{qe=null,Ti(),a()})}function Ai(I){Ei=I,Ti(),a(),s(I)}let Ba=I=>{qe=null,Ei=I,Ti(),a()},L=I=>{qe=I,Ei=null,Ti(),a()},st=d.districts.map((I,vt)=>[ka(vt).length,vt]).sort((I,vt)=>vt[0]-I[0])[0],Et=p.filter(I=>I.kind==="stall"),xt=[..._s].sort((I,vt)=>vt.h-I.h)[0],yt=[];st&&st[0]&&yt.push({text:`${d.districts[st[1]].name} is the darkest district: ${Nt(st[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>L(st[1])}),xt&&xt.h>3&&yt.push({text:`${x(xt)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${xt.n.age} days.`,label:"Open note",run:()=>Ai(xt.n.id)}),At.length&&yt.push({text:`${Nt(At.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>Ai([...At].sort((I,vt)=>vt.h-I.h)[0].n.id)}),Et.length&&yt.push({text:`${Nt(Et.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>Ai(Et[0].n.id)}),zn&&yt.unshift({text:`${x(zn)} is the tallest building: ${Nt(zn.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>Ba(zn.n.id)}),$.length&&yt.push({text:`${Nt($.length,"building")} went up this week, each with a crane. The newest is ${x($[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>Ai($[0].n.id)});let Xt=d.districts.filter(I=>!I.moc);Xt.length&&yt.push({text:`${Nt(Xt.length,"district")} have no town hall: the topic has no map note. The biggest is ${Xt[0].name}.`,label:"Show district",run:()=>L(d.districts.indexOf(Xt[0]))}),t.explain({plain:u.plain,about:u.about,legend:u.legend,insights:yt}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night,plan:h.id})},{label:`Plan: ${h.name}`,title:"Show the next city plan",run:()=>r("look",{night:l.night,plan:c.id})}]}),Ti();let ne=performance.now(),Jt=(I,vt)=>{let{way:Ut,r:St}=I.street,Zt=Ut.length,wt=Ut.at(((I.from+I.side*I.speed*vt)%Zt+Zt)%Zt),qt=I.side*St.w*.2;return[wt.x-wt.dz*qt,.19,wt.z+wt.dx*qt,Math.atan2(-wt.dz,wt.dx)]},Qt=([I,vt,Ut])=>vt<.5&&te.onStreet(I,Ut),se=Be(ct.length,I=>ct[I],{size:3,color:l.lamp,opacity:.8});m(se.object);let pe=Be(It.length,(I,vt)=>Jt(It[I],vt).slice(0,3),{size:3.5,color:l.glow,opacity:.9});m(pe.object);let ve=I=>{pe.tick(I),It.forEach((vt,Ut)=>{let[St,Zt,wt,qt]=Jt(vt,I);Mt.setMatrixAt(Ut,w(St,Zt,wt,1,1,1,qt)),S.setMatrixAt(Ut,w(St,Zt+.15,wt,1,1,1,qt))}),Mt.instanceMatrix.needsUpdate=S.instanceMatrix.needsUpdate=!0,Mt.instanceColor&&(Mt.instanceColor.needsUpdate=!0)};ve(0);let ee=0;return{targets:()=>p.filter(I=>qe==null||I.d===qe||I.d<0).map(I=>({at:[I.x,I.h/2,I.z],r:Math.max(I.w*.7,Math.min(I.h*.3,1.5)),key:{kind:"note",id:I.n.id,tip:`${x(I)}${I.level===0?" \xB7 dark":""}${I.n.tasks?` \xB7 ${Nt(I.n.tasks,"open task")}`:""}`}})),click(I){I.kind==="note"&&Ai(I.id)},hover(I){let vt=I&&I.kind==="note"?I.id:null;vt!==Ys&&(Ys=vt,Ti())},update(I){"selected"in I&&(Ei=I.selected&&y.has(I.selected)?I.selected:null,Ti())},frame(){if(Xs)return;let I=(performance.now()-ne)/1e3;Pt.visible=Math.sin(I*4)>-.3,ve(I),clearTimeout(ee),ee=setTimeout(a,33)},stat:La,today:()=>st&&st[0]?{text:`Darkest district: ${d.districts[st[1]].name} \xB7 ${Nt(st[0],"stale note")}`,label:"Go there",run:()=>L(st[1])}:null,api:{surfaces:()=>{let I=[...G,...[et,q].filter(Boolean),Ot,Z,pt,gt,Zs,to,qn,Lt,jt,ue,P,ht,D,S,...O.group.children,lt,j,Yt,bt,Gt,...ft.map(Ut=>Ut.mesh)],vt=0;for(let Ut of ft){let St=Ut.geo.getAttribute("position"),Zt=Ut.geo.getAttribute("normal");for(let wt=0;wt<St.count;wt+=4){let qt=Ut.list[Math.floor(wt/16)];((St.getX(wt)+St.getX(wt+1))/2-qt.x)*Zt.getX(wt)+((St.getZ(wt)+St.getZ(wt+1))/2-qt.z)*Zt.getZ(wt)<=0&&vt++}}return{spires:jt.count,awnings:ue.count,kerbs:N.count,kerbTints:new Set(Q.map(Ut=>U(Ut[5]).getHexString())).size,cars:It.length,carsOffRoad:It.filter(Ut=>!Qt(Jt(Ut,0))).length,bare:[...G.map(Ut=>["pavements",Ut]),...[["greens",et],["water",q]].filter(([,Ut])=>Ut),["market",Z],["roads",pt],["roofs",lt],["crowns",j],["halls",Lt]].filter(([,Ut])=>!Ut.material.userData.surface).map(([Ut])=>Ut),windowSheet:{size:ft[0].mesh.material.map.image.width,blocky:ft[0].mesh.material.map.magFilter===tn},land:O.counts,market:d.market?{red:+Z.material.color.r.toFixed(3),blue:+Z.material.color.b.toFixed(3)}:null,doors:Wt.count,doorsInside:J.filter(([Ut,,St],Zt)=>{let wt=Bt[Zt];return(Ut-wt.x)*Math.sin(wt.a)+(St-wt.z)*Math.cos(wt.a)<=wt.w/2}).length,parapets:P.count/4,tanks:ht.count,parked:ot.length,trunks:Zs.count,roundTrees:qn.count,trees:to.count+qn.count,treesInside:Fe.filter(([Ut,St])=>te.built(Ut,St)).length,treesOnRoad:Fe.filter(([Ut,St])=>d.town.roads.some(Zt=>li(Zt.pts,Ut,St)<Zt.w/2)).length,parkedInside:ot.filter(Ut=>te.built(Ut.x,Ut.z)).length,water:d.town.water.length&&q?q.geometry.getAttribute("position").count:0,monument:Ot.count,gables:Lt.count,offscreen:p.filter(Ut=>[0,Ut.h].some(St=>(g.set(Ut.x,St,Ut.z).project(i.camera),Math.abs(g.x)>1||Math.abs(g.y)>1))).length,flat:I.filter(Ut=>!Ut.material.isMeshStandardMaterial).map(Ut=>Ut.material.type),inward:vt,glow:ft[0].mesh.material.emissiveIntensity,feet:_t.count,roads:pt.count,shadows:i.renderer.shadowMap.enabled,casting:ft.every(Ut=>Ut.mesh.castShadow),sun:l.stage.sun}},night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>z?{hour:T,glow:z,stars:F&&C}:null,layout:()=>d,selected:()=>Ei,district:()=>qe==null?null:d.districts[qe].cluster,hold(){Xs=!0,Pt.visible=!0,a()},towers:()=>p.filter(I=>I.kind==="tower").length,stalls:()=>Et.length,dark:()=>_s.length,halls:()=>rt.length,cranes:()=>$.length,tallest:()=>zn?zn.n.id:null},dispose(){Xs=!0,clearTimeout(ee);for(let I of[_t,...ft.map(vt=>vt.mesh)])for(let vt of[I.material.map,I.material.emissiveMap,I.material.roughnessMap])vt&&vt.dispose()}}}};var dh=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],jm=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Zr=3.2,Na=1.5,qm=1.2,sv=2.2,fd=12,Qm=3,uh="#fde047",Jm="#f87171",Xi=90,md=-1,xs=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:Xi,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],gd=i=>xs.findIndex(t=>i<=t.upTo),vn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,rv=[{key:"wd",n:7,name:"WEEK",labels:dh},{key:"mo",n:12,name:"YEAR",labels:jm}],ov={key:"age",n:xs.length,name:"WAITING",labels:xs.map(i=>i.short)},vi=(i,t)=>i/t*2*Math.PI-Math.PI/2;function av(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!ze(c)&&c.tasks>0),n=(c,u,d,p)=>({cluster:c,name:u,wd:d?d.wd:new Array(7).fill(0),mo:d?d.mo:new Array(12).fill(0),tot:d?d.wd.reduce((f,y)=>f+y,0):0,tasked:[...p].sort((f,y)=>vn(y)-vn(f)||(f.id<y.id?-1:1)),tasks:p.reduce((f,y)=>f+y.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(u=>u.cluster===c))).filter(c=>c.tot>=Qm||c.tasks).sort((c,u)=>c.tot-u.tot||c.tasks-u.tasks||c.cluster-u.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-fd).some(c=>c.tasks),l=r.slice(-(a?fd-1:fd));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(md,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function lv(i,t=new Date,e=!1){let n=av(i),s=Zr+n.length*Na,r=2*s+6,o=n.some(f=>f.tot>=Qm),a=n.flatMap(f=>f.tasked),l=[...o?rv:[],...a.length?[ov]:[]],h=[],c=l.map((f,y)=>{let x=new Array(f.n).fill(0);n.forEach((M,v)=>{let _=f.key==="age"?xs.map((g,w)=>M.tasked.filter(R=>gd(vn(R))===w)):null,b=_?_.map(g=>g.length):M[f.key],E=Math.max(1,...b);for(let g=0;g<f.n;g++){let w=b[g],R=w/E;x[g]+=w,h.push({dial:y,ring:v,s:g,v:w,t:R,cluster:M.cluster,a0:vi(g,f.n),a1:vi(g+1,f.n),r0:Zr+v*Na,r1:Zr+v*Na+qm,h:w?.15+sv*R:.04,..._?{tasks:_[g].reduce((T,F)=>T+F.tasks,0),holding:w>0&&xs[g].upTo>Xi}:{}})}});let m=(y-(l.length-1)/2)*r;return{...f,centre:e?[0,m]:[m,0],totals:x,peak:x.indexOf(Math.max(...x))}}),u=(t.getDay()+6)%7,d=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),p=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:u,mo:p,frac:{wd:(u+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(p+(t.getDate()-1+t.getHours()/24)/d)/12}},tasks:a.reduce((f,y)=>f+y.tasks,0),notes:a.length,holding:a.filter(f=>vn(f)>Xi).length}}var pd=(i,t)=>i[t].indexOf(Math.max(...i[t])),$m={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,u=lv(s,r.now||new Date,c),d=B=>(i.scene.add(B),B);if(u.rings.length<1){let B=()=>"Nothing to show yet";return t.stat(B()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:B,today:()=>null,api:{empty:!0}}}let p=B=>B===md?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(It=>It.id===B))%l.palette.length],f=u.dials.filter(B=>B.key!=="age"),y=new Vt("#1f2933"),x=new Vt("#1a2027"),m=new Vt,M=new Vt,v=(B,It,Mt)=>[B.centre[0]+Math.cos(It)*Mt,B.centre[1]+Math.sin(It)*Mt];i.sky({top:"#02040a",haze:"#070b14"});let _=[],b=[],E=B=>B.n<9?3:2,g=(...B)=>{for(let It of B)_.push(It[0],It[1],It[2])};for(let B of u.cells){let It=u.dials[B.dial],Mt=_.length/3,ot=E(It),D=(B.a1-B.a0)/ot,S=.012,V=(ut,mt,at)=>{let[dt,zt]=v(It,ut,mt);return[dt,at,zt]};for(let ut=0;ut<ot;ut++){let mt=B.a0+ut*D+(ut===0?S:0),at=B.a0+(ut+1)*D-(ut===ot-1?S:0);g(V(mt,B.r0,B.h),V(at,B.r0,B.h),V(at,B.r1,B.h),V(mt,B.r0,B.h),V(at,B.r1,B.h),V(mt,B.r1,B.h)),g(V(mt,B.r1,0),V(at,B.r1,0),V(at,B.r1,B.h),V(mt,B.r1,0),V(at,B.r1,B.h),V(mt,B.r1,B.h)),g(V(mt,B.r0,0),V(at,B.r0,B.h),V(at,B.r0,0),V(mt,B.r0,0),V(mt,B.r0,B.h),V(at,B.r0,B.h))}let $=B.a0+S,rt=B.a1-S;g(V($,B.r0,0),V($,B.r1,0),V($,B.r1,B.h),V($,B.r0,0),V($,B.r1,B.h),V($,B.r0,B.h)),g(V(rt,B.r0,0),V(rt,B.r1,B.h),V(rt,B.r1,0),V(rt,B.r0,0),V(rt,B.r0,B.h),V(rt,B.r1,B.h)),b.push([Mt,_.length/3-Mt,ot*6])}let w=new xe().setAttribute("position",new $t(_,3)),R=new $t(new Float32Array(_.length),3);w.setAttribute("color",R),d(new ae(w,new ye({vertexColors:!0,side:Ce}))).frustumCulled=!1;let T=[],F=(B,It,Mt)=>{for(let ot=0;ot<96;ot++){let[D,S]=v(B,ot/96*2*Math.PI,It),[V,$]=v(B,(ot+1)/96*2*Math.PI,It);Mt.push(D,.02,S,V,.02,$)}};u.dials.forEach(B=>{F(B,Zr-.6,T),F(B,u.rOut+.7,T);for(let It=0;It<B.n;It++){let Mt=vi(It,B.n),[ot,D]=v(B,Mt,u.rOut+.7),[S,V]=v(B,Mt,u.rOut+1.1);T.push(ot,.02,D,S,.02,V)}});{let B=new xe().setAttribute("position",new $t(T,3));d(new pn(B,new $e({color:"#94a3b8",transparent:!0,opacity:.55})))}let C=[],z=[];f.forEach(B=>{let It=u.now.frac[B.key],Mt=vi(It*B.n,B.n),ot=u.now[B.key],D=Zr-.6,S=u.rOut+.4,[V,$]=v(B,Mt,D),[rt,ut]=v(B,Mt,S);C.push(V,.3,$,rt,.3,ut);for(let mt of[vi(ot,B.n),vi(ot+1,B.n)]){let[at,dt]=v(B,mt,D),[zt,P]=v(B,mt,S);z.push(at,.3,dt,zt,.3,P)}});let A=(B,It)=>{let Mt=new xe().setAttribute("position",new $t(B,3));return d(new pn(Mt,new $e({color:uh,transparent:!0,opacity:It})))};A(C,1);let O=A(z,.55),k=f.map(B=>{let It=vi(u.now.frac[B.key]*B.n,B.n),[Mt,ot]=v(B,It,u.rOut+.4),D=d(new ae(new _e(.4,12,8),new ye({color:uh})));return D.position.set(Mt,.3,ot),D}),H=new Map(u.rings.map(B=>[B.cluster,B])),G=B=>(B===md?H.get(B).tasked:s.nodes.filter(It=>It.cluster===B&&!ze(It))).slice().sort((It,Mt)=>Mt.inlinks+Mt.outlinks-(It.inlinks+It.outlinks)||(It.id<Mt.id?-1:1)),Y=new Map(u.rings.flatMap(B=>B.tasked.map(It=>[It.id,{n:It,cluster:B.cluster}]))),et=null,q=null,X=null,Z=null,Q=B=>u.dials[B.dial].key==="age",N=B=>Q(B)?xs[B.s].long:u.dials[B.dial].labels[B.s],U=B=>Math.round(100*B.v/Math.max(1,H.get(B.cluster).tot)),nt=new Map(u.cells.map((B,It)=>[`${B.dial}:${B.ring}:${B.s}`,It])),K=B=>{let It=Y.get(B);return It&&u.cells.find(Mt=>Q(Mt)&&Mt.cluster===It.cluster&&Mt.s===gd(vn(It.n)))},tt=B=>H.get(B.cluster).tasked.filter(It=>gd(vn(It))===B.s),pt=B=>`${ie(H.get(B.cluster).name,28)} \xB7 ${N(B)} \xB7 `+(Q(B)?`${Nt(B.v,"note")} \xB7 ${Nt(B.tasks,"open task")}`:Nt(B.v,"mention")),gt=()=>f.map(B=>B.labels[B.peak]).join(" \xB7 "),_t=()=>{if(Z!=null)return pt(u.cells[Z]);if(X){let B=Y.get(X).n;return`${ie(B.name,28)} \xB7 ${Nt(B.tasks,"open task")} \xB7 waiting ${Nt(vn(B),"day")}`}if(q!=null)return pt(u.cells[q]);if(et!=null){let B=H.get(et);return[ie(B.name,28),...B.tot?[`busiest ${dh[pd(B,"wd")]} \xB7 ${jm[pd(B,"mo")]} \xB7 ${Nt(B.tot,"mention")}`]:[],...B.tasks?[Nt(B.tasks,"open task")]:[]].join(" \xB7 ")}return[Nt(u.rings.length,"topic"),...f.length?[`busiest ${gt()}`]:[],...u.tasks?[Nt(u.tasks,"open task")]:[]].join(" \xB7 ")};function ft(){let B=R.array;u.cells.forEach((Mt,ot)=>{let D=et==null||Mt.cluster===et,[S,V,$]=b[ot],rt=ot===Z||ot===q;Mt.v?M.copy(y).lerp(m.set(Mt.holding?Jm:p(Mt.cluster)),Mt.holding?.45+.55*Mt.t:.15+.85*Mt.t):M.copy(x),D||M.multiplyScalar(.3),rt&&M.lerp(m.set(l.fg),.35);for(let ut=0;ut<V;ut++){let mt=ut<$?1:.62;B[(S+ut)*3]=M.r*mt,B[(S+ut)*3+1]=M.g*mt,B[(S+ut)*3+2]=M.b*mt}}),R.needsUpdate=!0;let It=[];if(u.dials.forEach(Mt=>{let ot=Mt.key==="age"?null:u.now[Mt.key];Mt.labels.forEach((D,S)=>{let V=(vi(S,Mt.n)+vi(S+1,Mt.n))/2,[$,rt]=v(Mt,V,u.rOut+1.6);It.push({text:D,at:[$,0,rt],color:S===ot?uh:Mt.key==="age"&&xs[S].upTo>Xi?"#fecaca":"#e2e8f0"})}),It.push({text:Mt.name,at:[Mt.centre[0],0,Mt.centre[1]],dy:-11,color:"#94a3b8"},{text:Mt.key==="age"?`${u.holding} past ${Xi} days`:`busiest: ${Mt.labels[Mt.peak]}`,at:[Mt.centre[0],0,Mt.centre[1]],dy:11,color:"#f8fafc"})}),et!=null){let Mt=G(et)[0],ot=H.get(et),D=u.dials[0],S=u.rings.indexOf(ot),[V,$]=v(D,vi(0,D.n),Zr+S*Na+qm/2);It.push({text:ie(ot.name,26),at:[V,.5,$],strong:!0,dy:-10,...Mt?{run:()=>o(Mt.id),title:`Open ${Mt.name}`}:{}})}if(X){let Mt=K(X),ot=u.dials[Mt.dial],[D,S]=v(ot,(Mt.a0+Mt.a1)/2,(Mt.r0+Mt.r1)/2),V=Y.get(X).n;It.unshift({text:ie(V.name,30),at:[D,Mt.h+.5,S],strong:!0,dy:-18,run:()=>j(X),title:`Open ${V.name}`})}t.labels(It),t.stat(_t())}let lt=()=>{ft(),te(),h()};function At(B){et=et===B&&q==null&&!X?null:B,q=X=null,lt()}function Pt(B){let It=u.cells[B],Mt=q===B&&!X;q=Mt?null:B,et=Mt?null:It.cluster,X=null,lt()}function Tt(){et=q=X=null,lt()}function Ct(B){let It=Y.get(B);It&&(X=B,et=It.cluster,q=Z=null,lt())}function j(B){Ct(B),o(B)}let Rt=()=>a("triage"),kt=u.rings.flatMap(B=>B.tasked).filter(B=>vn(B)>Xi).sort((B,It)=>vn(It)-vn(B)),Yt=u.rings.flatMap(B=>B.tasked).sort((B,It)=>vn(It)-vn(B))[0],jt=u.rings.filter(B=>B.tot>=10).map(B=>({r:B,k:Math.max(...B.wd)/B.tot})).sort((B,It)=>It.k-B.k)[0],it=[];kt.length&&it.push({text:`${Nt(kt.length,"note")} ${kt.length===1?"has":"have"} a task waiting more than ${Xi} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:Rt}),Yt&&vn(Yt)>30&&it.push({text:`${ie(Yt.name,40)} has waited longest: ${vn(Yt)} days.`,label:"Open note",run:()=>j(Yt.id)}),f.length&&it.push({text:`Mentions peak on ${f[0].labels[f[0].peak]} and in ${f[1].labels[f[1].peak]}.`,label:"Busiest topic",run:()=>At(u.rings[u.rings.length-1].cluster)}),jt&&jt.k>.3&&it.push({text:`${jt.r.name} clusters on ${dh[pd(jt.r,"wd")]}: ${Math.round(jt.k*100)}% of its mentions.`,label:"Show its ring",run:()=>At(jt.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...u.tasks?[{color:Jm,text:`tasks waiting ${Xi}+ days`}]:[],...f.length?[{color:uh,text:"now"}]:[]],insights:it});let ue=B=>{let It=((s.timeline||{}).clusters||{})[B];return!It||It.length<2?[]:[`This week ${Nt(It[It.length-1],"mention")} \xB7 usual ${(It.slice(0,-1).reduce((Mt,ot)=>Mt+ot,0)/(It.length-1)).toFixed(1)}`]};function te(){let B=q!=null||X,It=et!=null&&!B?G(et)[0]:null,Mt=X?K(X):q!=null?u.cells[q]:null,ot=Mt?tt(Mt).slice(0,3):[];t.controls({lines:Mt?[`${H.get(Mt.cluster).name} \xB7 ${xs[Mt.s].long}`,...ue(Mt.cluster)]:et!=null?[H.get(et).name,...ue(et)]:["Pick a cell to see its topic"],buttons:[...ot.map(D=>({label:ie(D.name,18),title:`Open ${D.name}, ${Nt(D.tasks,"open task")}, waiting ${Nt(vn(D),"day")}`,run:()=>j(D.id)})),...It?[{label:`Open ${ie(It.name,18)}`,title:`Open ${It.name}, the topic's most linked note`,run:()=>o(It.id)}]:[],...u.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:Rt}]:[],...et!=null?[{label:"Clear",title:"Show every topic again",run:Tt}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Ct(r.selected),te(),ft();let ce=u.rings[u.rings.length-1];return{targets:()=>u.cells.map((B,It)=>{let Mt=u.dials[B.dial],ot=(B.a0+B.a1)/2,[D,S]=v(Mt,ot,(B.r0+B.r1)/2),V=(B.a1-B.a0)*(B.r0+B.r1)/2,$=`${H.get(B.cluster).name} \xB7 ${N(B)} \xB7 `+(Q(B)?`${Nt(B.v,"note")}, ${Nt(B.tasks,"open task")}`:`${Nt(B.v,"mention")} (${U(B)}%)`);return{at:[D,B.h/2,S],r:Math.max(.55,Math.min(Na*.6,V*.4)),key:{kind:"ring",id:B.cluster,cell:It,tip:$}}}),click(B){if(B.kind!=="ring")return;let It=u.cells[B.cell];Q(It)&&It.v?Pt(B.cell):At(B.id)},hover(B){let It=B&&B.kind==="ring"?B.cell:null;It!==Z&&(Z=It,ft())},update(B){!("selected"in B)||B.selected===X||(Y.has(B.selected)?Ct(B.selected):X&&Tt())},tick(B){let It=.5+.5*Math.sin(B*2*Math.PI/4);k.forEach(Mt=>Mt.scale.setScalar(.85+.45*It)),O.material.opacity=.3+.5*It},stat:_t,today(){if(kt.length)return{text:`${Nt(kt.length,"note")} ${kt.length===1?"has":"have"} tasks waiting ${Xi}+ days \xB7 oldest: ${ie(kt[0].name,30)} (${vn(kt[0])} days)`,label:"Triage",run:Rt};if(!f.length)return null;let B=u.now.wd,It=u.rings.filter(ot=>ot.tot).map(ot=>({r:ot,k:ot.wd[B]/ot.tot})).sort((ot,D)=>D.k-ot.k)[0],Mt=It&&G(It.r.cluster)[0];return It&&It.k>0?{text:`It is ${dh[B]}: ${ie(It.r.name,30)} usually comes up most on this day (${Math.round(It.k*100)}% of its mentions)`,label:Mt?"Open note":"Show ring",run:()=>Mt?o(Mt.id):At(It.r.cluster)}:null},relabel:()=>te(),fits:B=>B<1===c,api:{beadScale:()=>k[0]?k[0].scale.x:null,layout:()=>u,focus:()=>et,selected:()=>X,hovered:()=>Z,tilted:()=>e.tilted,rings:()=>u.rings.length,cells:()=>u.cells.length,vertical:()=>c,cell:(B,It,Mt)=>nt.get(`${B}:${It}:${Mt}`),top:()=>ce&&ce.cluster},dispose(){}}}};var cv=4,hv=1.3,uv=1.15,ig=4,Km="#f87171",tg="#fde047",eg="#22d3ee",dv=2.399963;function fv(i,t){let e=new Map(t.ids.map((f,y)=>[f,y])),n=hn(i.nodes),s=bi(i),r=new Map,o=new Map,a=(f,y,x)=>{f.has(y)||f.set(y,[]),f.get(y).push(x)};for(let[f,y]of t.edges)a(r,t.ids[f],t.ids[y]),a(o,t.ids[y],t.ids[f]);let l=i.nodes.filter(f=>e.has(f.id)&&!ze(f)&&!f.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(f=>t.level[e.get(f.id)])))),c=Array.from({length:h},()=>[]);for(let f of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(f.id)])-1))].push(f);let u=[];c.forEach((f,y)=>{f.sort((x,m)=>x.cluster-m.cluster||n(m)-n(x)),f.forEach((x,m)=>{let M=t.level[e.get(x.id)],v=uv*Math.sqrt(m+.5)*1.5,_=m*dv,b=(o.get(x.id)||[]).length;u.push({n:x,x:v*Math.cos(_),z:v*Math.sin(_),y:M-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:M,band:y,reliedOn:b,leansOn:(r.get(x.id)||[]).length,endangered:b>=ig&&s(x)})})});let d=Math.max(4,...u.map(f=>Math.hypot(f.x,f.z)))+2,p=Math.max(cv,hv*d/(h-1));for(let f of u)f.y*=p;return{notes:u,bands:c.map(f=>f.length),radius:d,gap:p,up:f=>o.get(f)||[],down:f=>r.get(f)||[]}}var ng=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),sg={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=fv(e,n.web),h=l.notes,c=n.web.stats,u=G=>(i.scene.add(G),G);if(h.length<3){let G=()=>Nt(h.length,"note");return t.stat(G()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${Nt(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:G,today:()=>null,api:{empty:!0}}}let d=new Map(h.map(G=>[G.n.id,G])),p=G=>G.n.name,f=new re,y=G=>G.endangered?Km:o.palette[(G.n.cluster||0)%o.palette.length],x=l.bands.map((G,Y)=>{if(!G)return null;let et=u(new ae(new Bi(l.radius,48),new ye({color:ng(o.palette[Y%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:Ce})));return et.rotation.x=-Math.PI/2,et.position.y=Y*l.gap-.4,et.frustumCulled=!1,et}),m=u(new fe(new _e(1,14,10),new ye,h.length));m.frustumCulled=!1;let M=G=>u(new pn(new xe,new $e({color:G,transparent:!0,opacity:.9}))),v=M(tg),_=M(eg);v.frustumCulled=_.frustumCulled=!1;let b=n.selected&&d.has(n.selected)?n.selected:null,E=null,g=()=>E||b,w=new Set,R=h.filter(G=>G.endangered),T=G=>G.endangered?" \xB7 stale, others rest on it":"",F=()=>{let G=g()&&d.get(g());return G?`${p(G)} \xB7 rests on ${Nt(G.leansOn,"note")} \xB7 ${Nt(G.reliedOn,"note")} rest on it${T(G)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${Nt(R.length,"endangered note")}`},C=(G,Y,et)=>et.push(G.x,G.y,G.z,Y.x,Y.y,Y.z);function z(){let G=g();w.clear(),G&&(w.add(G),l.up(G).forEach(X=>w.add(X)),l.down(G).forEach(X=>w.add(X))),h.forEach((X,Z)=>{m.setMatrixAt(Z,f.makeScale(X.r,X.r,X.r).setPosition(X.x,X.y,X.z)),m.setColorAt(Z,ng(y(X),o.bg,!G||w.has(X.n.id)?0:.8))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let Y=[],et=[];if(G){let X=d.get(G);l.up(G).forEach(Z=>d.has(Z)&&C(d.get(Z),X,Y)),l.down(G).forEach(Z=>d.has(Z)&&C(X,d.get(Z),et))}v.geometry.setAttribute("position",new $t(Y,3)),v.visible=Y.length>0,_.geometry.setAttribute("position",new $t(et,3)),_.visible=et.length>0;let q=l.bands.map((X,Z)=>X?{text:`${Z===0?"Level 1 \xB7 the base":"Level "+(Z+1)} (${X})`,at:[-l.radius,Z*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(G){let X=d.get(G);q.unshift({text:ie(p(X),34),at:[X.x,X.y+X.r,X.z],strong:!0,dy:-18,run:()=>A(G),title:`Open ${p(X)}`})}t.labels(q),t.stat(F())}function A(G){b=G,z(),a(),s(G)}let O=[...R].sort((G,Y)=>Y.reliedOn-G.reliedOn)[0],k=[...h].filter(G=>G.band===0).sort((G,Y)=>Y.reliedOn-G.reliedOn)[0],H=[];return O&&H.push({text:`${p(O)} holds up ${Nt(O.reliedOn,"note")} and has not been edited in ${O.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>A(O.n.id)}),k&&k.reliedOn&&H.push({text:`${p(k)} is the most relied-on note at the base: ${Nt(k.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>A(k.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${ig} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:Km,text:"stale, and others rest on it"},{color:tg,text:"rests on the picked note"},{color:eg,text:"the picked note rests on"}],insights:H}),t.controls({lines:["Pick a note to see what rests on it"]}),z(),{targets:()=>h.map(G=>({at:[G.x,G.y,G.z],r:Math.max(G.r*1.2,.9),key:{kind:"note",id:G.n.id,tip:`${p(G)} \xB7 level ${G.level.toFixed(1)}${T(G)}`}})),click(G){G.kind==="note"&&A(G.id)},hover(G){let Y=G&&G.kind==="note"?G.id:null;Y!==E&&(E=Y,z())},update(G){"selected"in G&&(b=G.selected&&d.has(G.selected)?G.selected:null,z())},stat:F,today:()=>O?{text:`${p(O)} is stale and ${Nt(O.reliedOn,"note")} rest on it`,label:"Open note",run:()=>A(O.n.id)}:null,api:{layout:()=>l,selected:()=>b,hold(){},notes:()=>h.length},dispose(){for(let G of[...x.filter(Boolean),m,v,_])G.geometry.dispose(),G.material.dispose()}}}};var xd=18,pv=1.15,mv=1.3,gv=7,xv=.16,yv=.55,og=1.25,fh="#f8fafc",_v=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function Mv(i,t){let e=new Map(i.nodes.map(m=>[m.id,m])),n=new Map(t.stations.filter(m=>e.has(m.id)).map(m=>[m.id,m])),s=t.lines.map(m=>({...m,stops:m.stops.filter(M=>n.has(M))})).filter(m=>m.stops.length>1),r=[...new Set(s.flatMap(m=>m.stops))],o=r.map(m=>n.get(m).x),a=r.map(m=>n.get(m).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(m=>Math.hypot(n.get(m).x-l,n.get(m).y-h))),u=xd/c,d=m=>[(n.get(m).x-l)*u,(n.get(m).y-h)*u],p=Math.min(gv,Math.max(mv,pv*xd/Math.max(1,s.length-1))),f=s.map((m,M)=>{let v=(s.length-1-M)*p,_=[];return m.stops.forEach((b,E)=>{let g=d(b);if(!E)_.push([g[0],v,g[1]]);else for(let[w,R]of _v(d(m.stops[E-1]),g))_.push([w,v,R])}),{c:m.c,name:m.name,y:v,stops:m.stops,track:_}}),y=new Map;for(let m of s)m.stops.forEach((M,v)=>{if(!v)return;let _=d(M),b=d(m.stops[v-1]),E=Math.hypot(_[0]-b[0],_[1]-b[1]);for(let g of[M,m.stops[v-1]])y.set(g,Math.min(y.has(g)?y.get(g):1/0,E))});let x=r.map(m=>{let M=e.get(m),v=f.map((E,g)=>E.stops.includes(m)?g:-1).filter(E=>E>=0),[_,b]=d(m);return{id:m,n:M,x:_,z:b,lines:v,ys:v.map(E=>f[E].y),r:Math.max(xv,Math.min(yv,.26+(M.recent||0)*.02,y.get(m)*.45/og)),connects:v.length>1||!!M.bridge}});return{lines:f,stations:x,gap:p,radius:xd}}var rg=(i,t,e)=>new Vt(i).lerp(new Vt(t),e),ag={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Mv(e,n.subway),h=Z=>(i.scene.add(Z),Z.frustumCulled=!1,Z);if(!l.lines.length){let Z=()=>"No lines yet";return t.stat(Z()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Z,today:()=>null,api:{empty:!0}}}let c=Z=>o.palette[(l.lines[Z].c||0)%o.palette.length],u=new Map(l.stations.map(Z=>[Z.id,Z])),d=new re,p=new Je,f=new W(0,1,0),y=new W,x=new W,m=new W,M=new W,v=new W,_=[];l.lines.forEach((Z,Q)=>Z.track.forEach((N,U)=>{U&&_.push({from:Z.track[U-1],to:N,r:.13,line:Q})}));for(let Z of l.stations)Z.ys.length>1&&_.push({from:[Z.x,Math.min(...Z.ys),Z.z],to:[Z.x,Math.max(...Z.ys),Z.z],r:.07,shaft:Z});let b=h(new fe(new we(1,1,1,8),new ye,_.length)),E=l.stations.flatMap(Z=>Z.lines.map(Q=>({s:Z,line:Q,y:l.lines[Q].y}))),g=h(new fe(new _e(1,14,10),new ye,E.length));_.forEach((Z,Q)=>{y.set(...Z.from),x.set(...Z.to),M.subVectors(x,y);let N=M.length();b.setMatrixAt(Q,d.compose(m.addVectors(y,x).multiplyScalar(.5),p.setFromUnitVectors(f,N?M.normalize():f),v.set(Z.r,Math.max(.001,N),Z.r)))}),E.forEach((Z,Q)=>{let N=Z.s.r*(Z.s.connects?og:1);g.setMatrixAt(Q,d.makeScale(N,N,N).setPosition(Z.s.x,Z.y,Z.s.z))});let w=n.selected&&u.has(n.selected)?n.selected:null,R=null,T=null,F=()=>R||w,C=l.stations.filter(Z=>Z.connects),z=()=>T!=null?[T]:F()?u.get(F()).lines:null,A=()=>{let Z=F()&&u.get(F());return Z?`${ie(Z.n.name,40)} \xB7 on ${Z.lines.map(Q=>l.lines[Q].name).join(" and ")}`:T!=null?`${l.lines[T].name} \xB7 ${Nt(l.lines[T].stops.length,"station")}`:`${Nt(l.lines.length,"line")} \xB7 ${Nt(l.stations.length,"station")} \xB7 ${C.length} connect topics`};function O(){let Z=z(),Q=(N,U)=>rg(N,o.bg,U?0:.82);_.forEach((N,U)=>b.setColorAt(U,N.shaft?Q(fh,!Z||N.shaft.lines.some(nt=>Z.includes(nt))):Q(c(N.line),!Z||Z.includes(N.line)))),E.forEach((N,U)=>g.setColorAt(U,Q(N.s.connects?fh:rg(c(N.line),fh,.45),!Z||Z.includes(N.line)))),b.instanceColor.needsUpdate=!0,g.instanceColor.needsUpdate=!0,t.stat(A())}function k(){let Z=w&&u.get(w),Q=l.lines.map((N,U)=>({text:N.name,at:N.track[0],color:c(U),dy:-16,run:()=>G(U),title:`Show the ${N.name} line alone`}));if(T!=null)for(let N of l.lines[T].stops){let U=u.get(N);Q.push({text:ie(U.n.name,28),at:[U.x,l.lines[T].y,U.z],dy:18,run:()=>H(N),title:`Open ${U.n.name}`})}Z&&Q.unshift({text:ie(Z.n.name,34),at:[Z.x,Math.max(...Z.ys),Z.z],strong:!0,dy:-20,run:()=>H(Z.id),title:`Open ${Z.n.name}`}),t.labels(Q),t.chip(T!=null?`Line: ${l.lines[T].name}`:null,()=>G(T))}function H(Z){w=Z,O(),k(),a(),s(Z)}function G(Z){T=T===Z?null:Z,T!=null&&(w=R=null),O(),k(),a()}let Y=Z=>l.lines[Z].stops.reduce((Q,N)=>Q+(u.get(N).n.recent||0),0),et=l.lines.map((Z,Q)=>Q).sort((Z,Q)=>Y(Q)-Y(Z))[0],q=[...l.stations].sort((Z,Q)=>Q.lines.length-Z.lines.length)[0],X=[];return Y(et)&&X.push({text:`${l.lines[et].name} is the busiest line: ${Nt(Y(et),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>G(et)}),q.lines.length>1&&X.push({text:`${q.n.name} is on ${q.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>H(q.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:fh,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:X}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),O(),k(),{targets:()=>E.map(Z=>({at:[Z.s.x,Z.y,Z.s.z],r:Math.max(Z.s.r*1.3,.8),key:{kind:"note",id:Z.s.id,tip:`${Z.s.n.name} \xB7 ${l.lines[Z.line].name}`}})),click(Z){Z.kind==="note"&&H(Z.id)},hover(Z){let Q=Z&&Z.kind==="note"?Z.id:null;Q!==R&&(R=Q,O())},update(Z){"selected"in Z&&(w=Z.selected&&u.has(Z.selected)?Z.selected:null,w&&(T=null),O(),k())},stat:A,today:()=>Y(et)?{text:`Busiest line: ${l.lines[et].name} \xB7 ${Nt(Y(et),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>G(et)}:null,api:{layout:()=>l,selected:()=>w,only:()=>T},dispose(){for(let Z of[b,g])Z.geometry.dispose(),Z.material.dispose()}}}};var _d=[8,18,32],Si=[6,9,12],hg=40,lg="#ef4444",ph="#60a5fa",mh=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],bv=2.399963,Ua=.95;function yd(i,t){let{own:e,adj:n}=Ca(i.nodes,i.links),s=hn(i.nodes),r=(g,w)=>s(e.get(w))-s(e.get(g))||(g<w?-1:1),o=[...e.keys()].filter(g=>n.get(g).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let g=0;g<h.length;g++)for(let w of n.get(h[g]))l.has(w)||(l.set(w,l.get(h[g])+1),h.push(w));let c=_d.map((g,w)=>{let R=h.filter(T=>l.get(T)===w+1).sort(r);return{all:R.length,ids:R.slice(0,g)}}),u=new Set,d=new Set;for(let g of i.links)g.kind==="link"&&g.source!==g.target&&e.has(g.source)&&e.has(g.target)&&(g.target===a&&u.add(g.source),g.source===a&&d.add(g.target));let p=u.size,f=d.size,y=p+f,x=Math.min(y,hg),m=y?Math.max(p?1:0,Math.min(x-(f?1:0),Math.round(x*p/y))):0,M=[];for(let g=0,w=0;g<x;g++){let R=x>1?Ua*.92*Math.cbrt(g+.35):0,T=1-2*((g*.618034+.5)%1),F=Math.sqrt(1-T*T),C=g*bv,z=Math.floor((g+1)*m/x)>w;z&&w++,M.push({at:[R*F*Math.cos(C),R*T,R*F*Math.sin(C)],proton:z})}let v=new W,_=[];c.forEach((g,w)=>{let R=new fn(...mh[w]);g.ids.forEach((T,F)=>{let C=F/g.ids.length*Math.PI*2+w*.7;v.set(Si[w]*Math.cos(C),Si[w]*Math.sin(C),0).applyEuler(R),_.push({id:T,shell:w,at:[v.x,v.y,v.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(T))))})})});let b=c.map((g,w)=>{let R=.5/Math.max(1,g.ids.length)*Math.PI*2+w*.7+Math.PI;return v.set(Si[w]*Math.cos(R),Si[w]*Math.sin(R),0).applyEuler(new fn(...mh[w])),[v.x,v.y,v.z]}),E=h[h.length-1];return{centre:a,own:e,protons:p,neutrons:f,shells:c,electrons:_,gaps:b,nucleus:M,nucleusR:Ua*(1+.92*Math.cbrt(Math.max(x,1))),dist:g=>l.has(g)?l.get(g):null,within:h.filter(g=>l.get(g)>=1&&l.get(g)<=_d.length).length,linked:o.length,unreached:o.filter(g=>!l.has(g)),far:{id:E,d:l.get(E)}}}var cg=["one link away","two links away","three links away"],ug={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=yd(e,n.selected),h=null,c=null,u=null,d=null,p=[];if(!l.centre)return Mi(t,r,Nt(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let f=E=>l.own.get(E).name,y=E=>o.palette[(l.own.get(E).cluster||0)%o.palette.length],x=[],m=()=>new en({color:"#ffffff",specular:"#777777",shininess:55}),M=()=>`${f(l.centre)} \xB7 ${Nt(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(E=>E.all).join(", ")} notes one, two and three links away`;function v(){h&&Yn(i.scene,h),h=new Le;let E=()=>new _e(1,24,16);h.add(bn(E(),m(),l.nucleus,(A,O,k)=>(k.makeScale(Ua,Ua,Ua).setPosition(...A.at),A.proton?lg:ph))),p=[[1.35,.16],[1.9,.07]].map(([A,O])=>{let k=new ae(new _e(l.nucleusR*A,32,16),new ye({color:ph,transparent:!0,opacity:O,blending:Cn,depthWrite:!1,side:Ze}));return h.add(k),k});let g=mh.map(A=>new fn(...A)),w=new W;c=Be(9,(A,O)=>{let k=Math.floor(A/3),H=O*(.9-.25*k)+A%3*Math.PI*2/3;return w.set(Si[k]*Math.cos(H),Si[k]*Math.sin(H),0).applyEuler(g[k]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),u=Be(63,(A,O)=>{let k=A%9,H=Math.floor(A/9)+1,G=Math.floor(k/3),Y=O*(.9-.25*G)+k%3*Math.PI*2/3-H*.09;return w.set(Si[G]*Math.cos(Y),Si[G]*Math.sin(Y),0).applyEuler(g[G]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(u.object);let R=720,T=A=>[Si[A%3],(A*2654435761>>>0)%10007/10007,(A*40503>>>0)%7919/7919,(A*69069>>>0)%6007/6007];d=Be(R,(A,O)=>{let[k,H,G,Y]=T(A),et=H*Math.PI*2+.05*O*(1+A%3),q=Math.acos(2*G-1),X=k*(1+.16*(Y-.5)+.02*Math.sin(O*2+A));return[X*Math.sin(q)*Math.cos(et),X*Math.cos(q),X*Math.sin(q)*Math.sin(et)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(d.object),l.shells.forEach((A,O)=>{let k=new ae(new _n(Si[O],.16-.04*O,8,160),new ye({color:Te(ph,o.fg,.35+.15*O),transparent:!0,opacity:A.ids.length?.85-.2*O:.25}));k.rotation.set(...mh[O]),h.add(k)}),h.add(bn(E(),m(),l.electrons,(A,O,k)=>(k.makeScale(A.r,A.r,A.r).setPosition(...A.at),y(A.id)))),i.scene.add(h);let F=[{text:ie(f(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${f(l.centre)}`}];l.shells.forEach((A,O)=>{A.ids.length&&F.push({text:`${cg[O]} (${A.ids.length<A.all?`${A.ids.length} of ${A.all}`:A.all})`,at:l.gaps[O],color:o.muted,dy:14})});for(let A of l.electrons.filter(O=>O.shell===0).slice(0,4))F.push({text:ie(f(A.id),22),at:A.at,dy:-16,run:()=>T(A.id),title:`Open ${f(A.id)}`});t.labels(F),t.stat(M());let C=l.unreached[0],z=[];z.push({text:`${l.within} of ${Nt(l.linked-1,"other linked note")} are within three links of ${f(l.centre)}.${l.far.d>3?` The farthest, ${f(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>T(l.far.id)}:{}}),l.shells[0].all===1&&z.push({text:`One link holds ${f(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>T(l.shells[0].ids[0])}),C&&z.push({text:`${Nt(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${f(C)} is the most relied-on of them.`,label:"Open note",run:()=>T(C)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${f(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${hg} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${_d.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:lg,text:"a note that links to it"},{color:ph,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:z}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=yd(e,x.pop()),v(),a()}},{label:f(l.centre),title:`Open ${f(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function _(E){if(E===l.centre||!l.own.has(E))return;let g=yd(e,E);g.centre===E&&(x.push(l.centre),l=g,v())}function b(E){_(E),a(),s(E)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),v(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${f(l.centre)} \xB7 ${Nt(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(E=>({at:E.at,r:Math.max(E.r*1.3,.9),key:{kind:"note",id:E.id,tip:`${f(E.id)} \xB7 ${cg[E.shell]}`}}))],click(E){E.kind==="note"&&b(E.id)},update(E){"selected"in E&&E.selected&&_(E.selected)},stat:M,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(E){c&&c.tick(E),u&&u.tick(E),d&&d.tick(E),p.forEach((g,w)=>g.scale.setScalar(1+.05*Math.sin(E*1.6+w)))},dispose(){h&&Yn(i.scene,h)}}}};var Sn=9,In=1.8,Md=48,pg=40,dg="#fbbf24";function fg(i,t){let e=oh(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(v=>v.cluster===t)),s=e[n],{adj:r}=Ca(i.nodes,i.links,{hubs:!0}),o=hn(i.nodes),a=fs(i.nodes),l=bi(i),h=s.moc||s.notes[0],c=s.notes.filter(v=>v!==h),u=new Set(c.map(v=>v.id)),d=r.get(h.id)||new Set,p=v=>({id:v.id,state:l(v)?"stale":a(v)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(v)))}),f={docked:[],second:[],adrift:[]};for(let v of c)(d.has(v.id)?f.docked:[...r.get(v.id)||[]].some(_=>u.has(_))?f.second:f.adrift).push(v);let y=f.docked.slice(0,Md).map((v,_,b)=>{let E=_/b.length*Math.PI*2+Math.PI/2;return{...p(v),a:E,at:[Sn*Math.cos(E),Sn*Math.sin(E),In]}}),x=new Map(y.map(v=>[v.id,v.a])),m=f.second.slice(0,Md).map(v=>({...p(v),anchor:[...r.get(v.id)].filter(_=>x.has(_)).sort((_,b)=>x.get(_)-x.get(b))[0]||null})).sort((v,_)=>(v.anchor?x.get(v.anchor):99)-(_.anchor?x.get(_.anchor):99)||(v.id<_.id?-1:1)).map((v,_,b)=>{let E=_/b.length*Math.PI*2+Math.PI/2;return{...v,a:E,at:[Sn*Math.cos(E),Sn*Math.sin(E),-In]}}),M=f.adrift.slice(0,pg).map(v=>{let[_,b]=ms(v.id),E=_*Math.PI*2,g=Sn+4.5+4*b;return{...p(v),at:[g*Math.cos(E),g*Math.sin(E),(Ie(v.id)%100/100-.5)*8]}});return{topics:e.map(v=>({cluster:v.cluster,name:v.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:y,second:m,adrift:M,counts:{docked:f.docked.length,second:f.second.length,adrift:f.adrift.length}}}var mg={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(b=>[b.id,b])),h=b=>l.has(b)?l.get(b).cluster:void 0,c=fg(e,h(n.selected)),u=null,d=null,p=null;if(!c.core)return Mi(t,r,Nt(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let f=b=>l.get(b).name,y=(b,E)=>b.length<E?`${b.length} of ${E}`:`${E}`,x=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function m(){u&&Yn(i.scene,u),u=new Le;let b=o.palette[(c.cluster||0)%o.palette.length],E=Te(o.muted,o.bg,.25),g=Te(o.muted,o.fg,.3),w=j=>j.state==="stale"?E:j.state==="active"?dg:b,R=j=>new en({color:j,specular:"#888888",shininess:40}),T=(j,Rt,kt,Yt)=>{let jt=new ae(j,Rt);return jt.position.set(...kt),Yt&&jt.rotation.set(...Yt),u.add(jt),jt},F=Te(g,"#000000",.45),C=Te(b,"#ffffff",.1),z=new W,A=new Je,O=new re,k=(j,Rt,kt,Yt)=>u.add(bn(j,Rt,kt,Yt));T(new we(1.5,1.5,7,28),R(g),[0,0,0],[Math.PI/2,0,0]),T(new _e(1.5,28,16),R(b),[0,0,3.5]),T(new _e(1.5,28,16),R(F),[0,0,-3.5]),T(new we(.22,.22,16,10),R(g),[0,0,0],[Math.PI/2,0,0]);for(let j of[-2.7,-.9,.9,2.7])T(new _n(1.56,.07,6,40),R(F),[0,0,j]);for(let j of[In,-In])T(new we(2.1,2.1,.22,36),R(F),[0,0,j],[Math.PI/2,0,0]),T(new _n(2.1,.06,6,48),new en({color:C,emissive:C,emissiveIntensity:.6}),[0,0,j+(j>0?.12:-.12)]);k(new we(.16,.26,.5,8),R(F),Array.from({length:6},(j,Rt)=>Rt),(j,Rt,kt)=>kt.makeRotationZ(j/6*Math.PI*2).multiply(O.makeTranslation(1.05,0,-4.8)).multiply(O.makeRotationX(Math.PI/2)));let H=new _e(1.5,24,8,0,Math.PI*2,0,.8);H.rotateX(-Math.PI/2),T(H,new en({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:Ce}),[0,0,8.4]),T(new we(.05,.05,1.2,6),R(g),[0,0,8.7],[Math.PI/2,0,0]);let G=new en({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),Y=[];for(let j of[7.2,-7.2]){T(new we(.12,.12,13,8),R(g),[0,0,j],[0,0,Math.PI/2]);for(let Rt of[4,-4]){T(new Ue(5,2.6,.08),G,[Rt,0,j]);for(let kt=-2;kt<=2;kt++)Y.push({at:[Rt+kt*.83,0,j+.06],sc:[.04,2.6,.05]});for(let kt of[-.86,.86,1.3,-1.3])Y.push({at:[Rt,kt,j+.06],sc:[5,.04,.05]})}}k(new Ue(1,1,1),R("#ffffff"),Y,(j,Rt,kt)=>(kt.compose(z.set(...j.at),A.identity(),new W(...j.sc)),"#6f84ad"));for(let j of[In,-In]){T(new _n(Sn,.16,8,96),R(g),[0,0,j]);for(let kt of[.55,-.55])T(new _n(Sn-.15,.05,6,96),R(F),[0,0,j+kt]);let Rt=T(new we(Sn-.8,Sn-.8,.9,96,1,!0),new en({color:F,specular:"#555555",shininess:30,side:Ce}),[0,0,j],[Math.PI/2,0,0]);Rt.material.transparent=!0,Rt.material.opacity=.85}let et=Array.from({length:96},(j,Rt)=>({a:Rt/96*Math.PI*2,z:Rt%2?In:-In}));k(new Ue(1,1,1),R("#ffffff"),et,(j,Rt,kt)=>(kt.makeRotationZ(j.a).setPosition(Sn*Math.cos(j.a),Sn*Math.sin(j.a),j.z).multiply(O.makeScale(.12,.12,1.15)),F));let q=Array.from({length:12},(j,Rt)=>Rt/12*Math.PI*2);k(new Ue(1,1,1),R("#ffffff"),q,(j,Rt,kt)=>(kt.makeRotationZ(j).setPosition((Sn-.8)*Math.cos(j),(Sn-.8)*Math.sin(j),0).multiply(O.makeScale(.28,.28,In*2+.6)),g));let X=[...c.docked,...c.second],Z=new W,Q=(j,Rt,kt,Yt)=>Rt.makeRotationZ(j.a).setPosition(...j.at).multiply(O.compose(z.set(kt[0],kt[1],kt[2]),A.identity(),Z.set(Yt[0],Yt[1],Yt[2]))),N=j=>j.rotateZ(Math.PI/2);k(new Ue(1,1,1),R("#ffffff"),X,(j,Rt,kt)=>(Q(j,kt,[0,0,0],[.85*j.size,1.15*j.size,1.1*j.size]),w(j))),k(N(new we(.34,.42,1,10)),R("#ffffff"),X,(j,Rt,kt)=>(Q(j,kt,[-.42*j.size-.3,0,0],[.6,j.size,j.size]),F)),k(N(new we(.03,.03,1,5)),R("#ffffff"),X,(j,Rt,kt)=>(Q(j,kt,[.42*j.size+.5+Rt%3*.25,0,.2],[1+Rt%3*.5,1,1]),"#8a96ad")),k(new Ue(1,1,1),R("#ffffff"),X,(j,Rt,kt)=>(Q(j,kt,[0,0,Math.sign(j.at[2])*(.55*j.size+.5)],[.7*j.size,1*j.size,.04]),Te(w(j),"#000000",.35))),k(new Ue(1,1,1),new ye,X,(j,Rt,kt)=>(Q(j,kt,[.43*j.size,0,0],[.03,.85*j.size,.14*j.size]),j.state==="stale"?"#3a3f4c":"#c9a05a"));let U=new Map(c.docked.map(j=>[j.id,j.at])),nt=()=>new we(1,1,1,6),K=()=>new en({color:g,transparent:!0,opacity:.35,depthWrite:!1});u.add(bn(nt(),K(),c.docked,(j,Rt,kt)=>{Bs(kt,[0,0,In],j.at,.05)})),u.add(bn(nt(),K(),c.second.filter(j=>j.anchor),(j,Rt,kt)=>{Bs(kt,j.at,U.get(j.anchor),.05)}));let tt=new Nn(1,1),pt=tt.getAttribute("position");for(let j=0;j<pt.count;j++){let Rt=pt.getX(j),kt=pt.getY(j),Yt=pt.getZ(j),jt=1+.28*Math.sin(Rt*4.1+kt*2.3)*Math.cos(Yt*3.7+Rt*1.9)+.12*Math.sin(kt*9+Yt*7);pt.setXYZ(j,Rt*jt,kt*jt,Yt*jt)}tt.computeVertexNormals(),u.add(bn(tt,new en({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,(j,Rt,kt)=>(kt.makeRotationZ(Rt).scale(Z.set(.6*j.size,.45*j.size,.5*j.size)).setPosition(...j.at),j.state==="stale"?E:Te(b,E,.6))));let gt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];u.add(Be(gt.length,j=>gt[j],{size:5,color:"#ff8a7a"}).object);let _t=[...c.docked.map(j=>[[0,0,In],j.at]),...c.second.filter(j=>j.anchor).map(j=>[U.get(j.anchor),j.at])];d=Be(_t.length,(j,Rt)=>{let[kt,Yt]=_t[j],jt=(Rt*.35+j*.618)%1;return[kt[0]+(Yt[0]-kt[0])*jt,kt[1]+(Yt[1]-kt[1])*jt,kt[2]+(Yt[2]-kt[2])*jt]},{size:4,color:"#ffe9a8"}),u.add(d.object);let ft=150;p=Be(ft,(j,Rt)=>{let kt=j/ft*Math.PI*2,Yt=j%2?In:-In,jt=Sn+(j%3-1)*.35;return[jt*Math.cos(kt),jt*Math.sin(kt),Yt+.45*(j%5===0?1:-1)*(.6+.4*Math.sin(Rt*2.5+j*7)*(j%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),u.add(p.object),i.scene.add(u);let lt=j=>({run:()=>s(j.id),title:`Open ${f(j.id)}`}),At=[{text:ie(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let j of c.docked.slice(0,5))At.push({text:ie(f(j.id),22),at:j.at,dy:-14,...lt(j)});c.docked.length&&At.push({text:`docked (${y(c.docked,c.counts.docked)})`,at:[0,-Sn,In],color:o.muted,dy:16}),c.second.length&&At.push({text:`second ring (${y(c.second,c.counts.second)})`,at:[Sn,0,-In],color:o.muted,dy:16}),c.adrift.length&&At.push({text:`adrift (${y(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(At),t.stat(x());let Pt=[],Tt=c.counts.docked+c.counts.second+c.counts.adrift;Tt&&Pt.push({text:`${c.counts.docked} of ${Nt(Tt,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${ie(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&Pt.push({text:`${Nt(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${f(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&Pt.push({text:`${Nt(c.counts.adrift,"note")} link with nothing in ${c.name}. ${f(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${Md} modules and ${pg} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:dg,text:"edited lately"},{color:b,text:"a note of the topic"},{color:E,text:"stale"},{color:g,text:"spoke or strut = a link"}],insights:Pt});let Ct=j=>()=>{M(c.topics[(c.index+j+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:Ct(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:Ct(1)}]})}function M(b){if(b===void 0||b===c.cluster)return;let E=fg(e,b);E.cluster===b&&(c=E,m())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),m();let v={active:"edited lately",steady:"",stale:"stale"},_=(b,E)=>[f(b.id),E,v[b.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(b=>({at:b.at,r:.9*b.size,key:{kind:"note",id:b.id,tip:_(b,"docked")}})),...c.second.map(b=>({at:b.at,r:.9*b.size,key:{kind:"note",id:b.id,tip:_(b,"second ring")}})),...c.adrift.map(b=>({at:b.at,r:.8*b.size,key:{kind:"note",id:b.id,tip:_(b,"adrift")}}))],click(b){b.kind==="note"&&s(b.id)},update(b){"selected"in b&&b.selected&&M(h(b.selected))},stat:x,today:()=>c.adrift.length?{text:`${f(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:b=>{M(b),a()}},tick(b){d&&d.tick(b),p&&p.tick(b)},dispose(){u&&Yn(i.scene,u)}}}};var Xr=30,_g=37,Mg=12,bg=4,gg=1.5,xg="#ef4444",bd="#3b82f6",Fa=.6,Yr=2.1,wi=7.2,Hs=5;function yg(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=gg*(o+a/2),h=gg*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function vv(i){let t=i.nodes.filter(M=>!ze(M)),e=fs(i.nodes),n=bi(i),s=i.quality&&i.quality.stale_days||180,r=(M,v)=>M.id<v.id?-1:1,o=t.filter(M=>(M.age||0)<=Xr).sort((M,v)=>e(v)-e(M)||r(M,v)),a=t.filter(n),l=a.filter(M=>M.age<=s+Xr),h=yg(3),c=yg(3,[1/3,2/3]),u=o.slice(0,_g).map((M,v)=>({id:M.id,cluster:M.cluster,heat:e(M),at:h[v],h:2.2+3.2*e(M)})),d=a.filter(M=>M.inlinks>0).sort((M,v)=>v.inlinks-M.inlinks||r(M,v)),p=d.length?d[0].inlinks:1,f=d.slice(0,Mg).map((M,v)=>({id:M.id,cluster:M.cluster,links:M.inlinks,depth:.25+.75*(M.inlinks/p),at:c[v]})),y=new Map;for(let M of o)y.set(M.cluster,(y.get(M.cluster)||0)+1);let x=new Map(i.clusters.map(M=>[M.id,M.label||M.name])),m=[...y].sort((M,v)=>v[1]-M[1]||M[0]-v[0]).slice(0,bg).map(([M,v])=>({cluster:M,name:x.get(M)||`Topic ${M}`,edited:v,share:v/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:d.length,fuel:u,control:f,loops:m}}var vg={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:Fa,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=vv(e),l=new Map(e.nodes.map(g=>[g.id,g])),h=g=>l.get(g).name;if(!a.fuel.length&&!a.control.length)return Mi(t,s,Nt(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${Xr} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,u=null,d=null,p=null,f=null,y=null,x=g=>r.palette[(g||0)%r.palette.length],m=()=>`${Nt(a.edited,"note")} edited in ${Xr} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:Nt(a.leaned,"control rod")}`,M=g=>Fa+Math.PI+(g-(a.loops.length-1)/2)*1,v=(g,w,R)=>[w*Math.sin(g),R,w*Math.cos(g)];function _(){c&&Yn(i.scene,c),c=new Le;let g=Te("#5b6b86",r.bg,.25),w=Te("#1b2742",r.bg,.2),R=Te(r.fg,r.bg,.25),T=N=>u==null||u===N?0:.82,F=(N,U)=>new en({color:N,specular:"#666666",shininess:35,...U}),C=(N,U,nt)=>{let K=new ae(N,U);return K.position.y=nt,c.add(K),K},z=(N,U)=>new we(N,N,U,64,1,!0,Fa+Yr/2,Math.PI*2-Yr),A=(N,U)=>new _e(N,64,20,Fa+Yr/2+Math.PI/2,Math.PI*2-Yr,U?0:Math.PI/2,Math.PI/2);C(new we(19,19,1,64),F(w),-5.5);let O=(N,U,nt=Ce)=>new ye({color:N,transparent:!0,opacity:U,blending:Cn,depthWrite:!1,side:nt});[8,12.5,16,18.4].forEach((N,U)=>{let nt=C(new Vi(N-.07,N+.07,96),O(U===3?"#38bdf8":"#1d4ed8",.55-U*.08),-4.98);nt.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(N=>{let U=C(new _n(18,.045,6,128),O("#3b82f6",.5),N-1);U.rotation.x=Math.PI/2});for(let N=0;N<12;N++){let U=C(new _n(18,.045,6,64,Math.PI/2),O("#3b82f6",.38),12);U.scale.y=.6,U.rotation.order="YXZ",U.rotation.y=N/12*Math.PI*2,U.rotation.z=0}let k=new Ps("#38bdf8",90,40,1.6);k.position.set(0,3.5,0),c.add(k),C(new we(5.9,5.9,wi,48,1,!0),O("#22d3ee",.16,Ze),wi/2);let H={side:Ce,transparent:!0,opacity:.3,depthWrite:!1};C(z(18,17),F(w,H),3.5),C(A(18,!0),F(w,H),12).scale.y=.6,C(z(6.2,12),F(g,{side:Ce}),3),C(A(6.2,!1),F(g,{side:Ce}),-3).scale.y=.5,C(A(6.2,!0),F(g,{side:Ce}),9).scale.y=.5,C(new we(5.9,5.9,.3,48),F(R),-.2),C(new we(5.9,5.9,.3,48),F(R),wi),C(new we(5.8,5.8,wi,48,1,!1,Fa+Yr/2,Math.PI*2-Yr),new en({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:Ce}),wi/2);let G=N=>new we(1,1,1,N);c.add(bn(G(12),new en({color:"#ffffff",shininess:70}),a.fuel,(N,U,nt)=>(Bs(nt,[N.at[0],0,N.at[1]],[N.at[0],N.h,N.at[1]],.42),Te(Te(R,x(N.cluster),.5+.5*N.heat),r.bg,T(N.cluster))))),c.add(bn(G(8),F("#ffffff"),a.control,(N,U,nt)=>{let K=wi-Hs*N.depth;return Bs(nt,[N.at[0],K,N.at[1]],[N.at[0],K+Hs+1.4,N.at[1]],.2),Te(R,r.bg,T(N.cluster))})),c.add(bn(new _e(1,12,8),F("#ffffff"),a.control,(N,U,nt)=>(nt.makeScale(.36,.36,.36).setPosition(N.at[0],wi-Hs*N.depth+Hs+1.4,N.at[1]),Te(R,r.bg,T(N.cluster)))));let Y=[];a.loops.forEach((N,U)=>{let nt=M(U),K=.28+.5*N.share,tt=T(N.cluster),pt=v(nt,13.5,0),gt=v(nt+.2,10.5,0),_t=new ae(new we(1.9,1.4,12,24),F(Te(x(N.cluster),r.bg,tt)));_t.position.set(pt[0],1,pt[2]),c.add(_t);let ft=new ae(new _e(1.9,24,12,0,Math.PI*2,0,Math.PI/2),F(Te(x(N.cluster),r.bg,tt)));ft.position.set(pt[0],7,pt[2]),c.add(ft);let lt=new ae(new we(.9,.9,3.4,16),F(Te(g,r.bg,tt)));lt.position.set(gt[0],1.2,gt[2]),c.add(lt),Y.push({from:v(nt-.07,6.1,5),to:v(nt-.05,12.4,5),w:K,c:Te(xg,r.bg,tt)},{from:v(nt+.05,12.6,1),to:[gt[0],1,gt[2]],w:K,c:Te(bd,r.bg,tt)},{from:[gt[0],2.4,gt[2]],to:v(nt+.12,6.1,3.2),w:K,c:Te(bd,r.bg,tt)})});let et=a.fuel.slice(0,48);d=Be(et.length,(N,U)=>{let nt=et[N],K=(U*(.18+.1*(N*7%5)/5)+N*.37)%1;return[nt.at[0]+.35*Math.sin(U*2+N),K*wi,nt.at[1]+.35*Math.cos(U*2+N)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(d.object);let q=a.fuel.map(N=>[N.at[0],N.h,N.at[1]]);p=Be(q.length,(N,U)=>[q[N][0],q[N][1]+.1+.05*Math.sin(U*3+N),q[N][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(p.object);let X=a.loops.map((N,U)=>v(M(U),13.5,8));f=X.length?Be(X.length*14,(N,U)=>{let nt=X[N%X.length],K=(U*.12+N*.173)%1;return[nt[0]+.9*Math.sin(N*2.3+K*4),nt[1]+K*6,nt[2]+.9*Math.cos(N*1.7+K*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,f&&c.add(f.object),y=Y.length?Be(Y.length*4,(N,U)=>{let nt=Y[N%Y.length],K=(U*.22+Math.floor(N/Y.length)/4)%1;return[0,1,2].map(tt=>nt.from[tt]+(nt.to[tt]-nt.from[tt])*K)},{size:4,color:"#fff1c2",opacity:.95}):null,y&&c.add(y.object),c.add(bn(G(12),F("#ffffff"),Y,(N,U,nt)=>(Bs(nt,N.from,N.to,N.w),N.c))),i.scene.add(c);let Z=a.loops.map((N,U)=>({text:`${ie(N.name,20)} (${N.edited})`,at:v(M(U),13.5,9),dy:-14,run:()=>b(N.cluster),title:`Only ${N.name}`}));for(let N of a.fuel.slice(0,3))Z.push({text:ie(h(N.id),22),at:[N.at[0],N.h,N.at[1]],dy:-14,run:()=>n(N.id),title:`Open ${h(N.id)}`});a.control[0]&&Z.push({text:ie(h(a.control[0].id),22),at:[a.control[0].at[0],wi+Hs+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(Z),t.stat(m());let Q=u==null?null:a.loops.find(N=>N.cluster===u);t.chip(Q?`Only ${Q.name}`:null,()=>b(null))}function b(g){u=g===u?null:g,_(),o()}let E=[];return E.push({text:`${Nt(a.edited,"note")} edited in the last ${Xr} days, and ${a.wentStale?`${Nt(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&E.push({text:`${Nt(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${Nt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&E.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>b(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${Xr} days, taller and brighter the livelier it is; the ${_g} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${Mg} most linked are drawn. Each coolant loop is one of the ${bg} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:Te(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:xg,text:"hot leg"},{color:bd,text:"cold leg, back to the vessel"}],insights:E}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),_(),{targets:()=>[...a.fuel.map(g=>({at:[g.at[0],g.h*.6,g.at[1]],r:.7,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 edited ${Nt(l.get(g.id).age||0,"day")} ago`}})),...a.control.map(g=>({at:[g.at[0],wi-Hs*g.depth+Hs+1.4,g.at[1]],r:.6,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 stale \xB7 ${Nt(g.links,"note")} link to it`}})),...a.loops.map((g,w)=>({at:v(M(w),13.5,4),r:2.4,key:{kind:"loop",id:g.cluster,tip:`${g.name} \xB7 ${Nt(g.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(g){g.kind==="note"?n(g.id):g.kind==="loop"&&b(g.id)},update(){},stat:m,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${Nt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:b,only:()=>u},tick(g){for(let w of[d,p,f,y])w&&w.tick(g)},dispose(){c&&Yn(i.scene,c)}}}};var Sv=36,wv=.6,Ev=1;function Sg(i,t){let e=-t*Math.pow(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]+Sv,-1.5);return i.map(n=>n?n*e:0)}function Ji(i){let t=Ie(String(i)),e=Ie("tilt "+i);return[(t%2001/1e3-1)*wv,e%6283/1e3]}function wg([i,t],[e,n]){let s=Math.cos(n),r=Math.sin(n),o=i*s+t*r,a=-i*r+t*s,l=a*Math.cos(e);return[o*s-l*r,a*Math.sin(e),o*r+l*s]}function Jr({gm:i,a:t,e=0,angle:n=0,tilt:s=[0,0],dir:r=1}){let o=t*(1-e),a=Math.sqrt(i*(1+e)/o)*r;return{p:wg([Math.cos(n)*o,Math.sin(n)*o],s),v:wg([-Math.sin(n)*a,Math.cos(n)*a],s)}}function gh(i,t,e){let n=Math.max(1,Math.ceil(e/Ev)),s=e/n;for(let r=0;r<n;r++){let o=Sg(i.p,t);for(let a=0;a<3;a++)i.v[a]+=o[a]*s/2,i.p[a]+=i.v[a]*s;o=Sg(i.p,t);for(let a=0;a<3;a++)i.v[a]+=o[a]*s/2}return i}var Eg={blackhole:0,binary:1,planet:2,star:3},Tv=3;function Cg(i,t){let e=String(t||"").trim();if(!e)return()=>!1;let n=e.match(/^(\w+):\s*(.+)$/),s=(n?n[2]:e).toLowerCase(),r=n&&n[1];if(r==="tag")return o=>(o.tags||[]).some(a=>a===s||a.startsWith(s+"/"));if(r==="folder")return o=>(o.folder||"").toLowerCase().startsWith(s);if(r==="topic"||r==="cluster"){let o=new Set((i.clusters||[]).filter(a=>`${a.name} ${a.label}`.toLowerCase().includes(s)).map(a=>a.id));return a=>String(a.cluster)===s||o.has(a.cluster)}if(r==="map"||r==="moc"){let o=i.nodes.find(l=>l.moc&&l.name.toLowerCase().includes(s)),a=new Set(o?i.links.filter(l=>l.kind==="moc"&&l.source===o.id).map(l=>l.target):[]);return l=>a.has(l.id)}return o=>o.name.toLowerCase().includes(s)||(o.tags||[]).some(a=>a.includes(s))}function Ig(i){let t=new Map,e=new Set,n=(s,r)=>(t.get(s)||t.set(s,new Set).get(s)).add(r);for(let s of i.links){if(s.kind==="link")n(s.source,s.target),n(s.target,s.source);else if(s.kind==="moc")n(s.source,s.target);else continue;e.add(`${s.source}>${s.target}`)}return{near:s=>t.get(s)||new Set,written:e}}function Pg(i,t,{kept:e=[]}={}){let n=i.nodes.filter(u=>!ze(u)||u.moc),s=new Set(e),{near:r,written:o}=Ig(i),a=new Set(t.flatMap(u=>u.type==="star"||u.type==="binary"?[].concat(u.target||[]):[])),l=new Map,h=u=>[].concat(u.target||"").join("|"),c=(u,d,p,f)=>{if(a.has(u))return;let y=l.get(u);(!y||(p-y.d||Eg[d.type]-Eg[y.type]||h(d).localeCompare(y.key)||String(d.id).localeCompare(String(y.body)))<0)&&l.set(u,{body:d.id,d:p,type:d.type,key:h(d),...f})};for(let u of t)if(u.type==="star"&&u.target){let d=new Map([[u.target,0]]),p=[u.target];for(let f=0;f<p.length;f++){let y=p[f],x=d.get(y);if(x<Tv)for(let m of r(y))d.has(m)||(d.set(m,x+1),p.push(m))}for(let f of n){let y=d.get(f.id);y&&c(f.id,u,y,{ring:y,retro:y===1&&!o.has(`${u.target}>${f.id}`)})}}else if(u.type==="planet")for(let d of n.filter(Cg(i,u.target)))c(d.id,u,1,{});else if(u.type==="binary"&&Array.isArray(u.target)){let[d,p]=u.target.map(r);for(let f of n){let y=d.has(f.id),x=p.has(f.id);(y||x)&&c(f.id,u,1,y&&x?{between:!0}:{between:!1,anchor:y?0:1})}}else if(u.type==="blackhole"){let d=new Set(u.matches||[]);for(let p of n)!p.moc&&d.has(p.id)&&!s.has(p.id)&&c(p.id,u,0,{falling:!0})}for(let u of l.values())delete u.type,delete u.key;return l}var Av=30,Rv={star:1,planet:.3,binary:.8,blackhole:3,repulsor:0},Ws=i=>Av*(Rv[i.type]||0)*(i.mass||1),Tg=260,jr=360,Ag=Math.pow((1+Math.sqrt(5))/2,2/3),xh=156,Sd={star:26,binary:20,planet:15,blackhole:20,repulsor:14},Cv=1.8,Rg=.6,Iv=6,vd=(i,t)=>i<t?-1:i>t?1:0;function Ng(i){let t=new Map;for(let r of i.links)r.kind==="moc"&&t.set(r.source,(t.get(r.source)||0)+1);let e=i.nodes.filter(r=>r.moc&&t.get(r.id)).sort((r,o)=>t.get(o.id)-t.get(r.id)||vd(r.id,o.id)).slice(0,Iv).map(r=>({id:"star:"+r.id,type:"star",target:r.id})),n=bi(i),s=i.nodes.filter(n).map(r=>r.id).sort(vd);return s.length?[...e,{id:"hole",type:"blackhole",target:"stale",matches:s}]:e}function Ug(i,t){let{near:e}=Ig(i),n=new Map,s=h=>t.filter(c=>[].concat(h).includes(c.type)).sort((c,u)=>Ws(u)-Ws(c)||vd(String(c.id),String(u.id))),r=(h,c,u,d,p,f,y=1)=>{let x=c?Math.max(Ws(c),12):Tg,m=Jr({gm:x,a:u,e:d,angle:p,tilt:f,dir:y}),M=c?n.get(c.id).at:[0,0,0];n.set(h.id,{parent:c?c.id:null,gm:x,p:m.p,v:m.v,at:m.p.map((v,_)=>v+M[_])})},o=s(["star","binary"]);o.forEach((h,c)=>{let u=Math.floor(c/3);r(h,null,jr*Math.pow(Ag,u),.04,c%3*2*Math.PI/3+u*Math.PI/3,Ji("ring "+u))});let a=jr*Math.pow(Ag,Math.max(0,Math.ceil(o.length/3)-1));s("blackhole").forEach((h,c)=>{let u=(jr+a)/2+90+70*c,d=Ji("hole "+h.target),p=y=>{let{p:x}=Jr({gm:Tg,a:u,e:.5,angle:y,tilt:d});return Math.min(1/0,...[...n.values()].map(m=>Math.hypot(...x.map((M,v)=>M-m.at[v]))))},f=Array.from({length:24},(y,x)=>2.3+c*2.4+x*Math.PI/12);r(h,null,u,.5,f.reduce((y,x)=>p(x)>p(y)?x:y),d)}),s("repulsor").forEach((h,c)=>r(h,null,a*1.4+60*c,.15,4+c*2,Ji("push "+h.target),-1));let l=new Map;return s("planet").forEach((h,c)=>{let u=i.nodes.filter(Cg(i,h.target)).map(y=>y.id),d=null,p=0;for(let y of o){let x=new Set([].concat(y.target||[]).flatMap(M=>[...e(M)])),m=u.filter(M=>x.has(M)).length;m>p&&(p=m,d=y)}let f=(l.get(d)||0)+1;l.set(d,f),r(h,d,d?205+45*(f-1):a*1.18+50*f,d?.08:.1,c*2.4,Ji("planet "+h.target))}),n}function Fg(i,t,e,n){let s=Ie(t.id),r=i.quality&&i.quality.stale_days||180,o=t.recent>0&&!e.falling&&!e.between,a=Cv*Sd[n.type],l=e.falling?a+s%6*7:e.between?xh*2.6+6+s%18:n.type==="star"?30+(e.ring||1)*55:n.type==="binary"?42:40+s%3*8,c=(o?Rg:e.falling||e.between?0:Math.min(.55,Math.max(0,((t.age||0)-30)/(r*2))))*Math.min(1,(1-a/l)/Rg),[u,d]=Ji([].concat(n.target||n.id).join("|")),p=e.between?2*Ws(n):Ws(n);return{gm:p,...Jr({gm:p,a:l,e:c,angle:s%6283/1e3,tilt:[u*.75+Ji(t.id)[0]*.25,d],dir:e.retro?-1:1})}}var qi=.06,qr={...Sd,note:5,free:3.5},Pv=60,Nv=8,wd="#fff3d0",Ed="#f97316";function Dg(i,t={}){let e=t.bodies||Ng(i),n=Ug(i,e),s=new Map(e.map(u=>[u.id,u])),r=[...n].map(([u,d])=>({...s.get(u),parent:d.parent,gm:d.gm,p:d.p.slice(),v:d.v.slice()})),o=new Map(i.nodes.map(u=>[u.id,u])),a=Pg(i,r,{kept:t.kept}),l=[...a].filter(([u,d])=>s.has(d.body)&&o.has(u)).sort((u,d)=>u[0]<d[0]?-1:1).map(([u,d])=>{let p=Fg(i,o.get(u),d,s.get(d.body));return{id:u,body:d.body,hold:d,gm:p.gm,p:p.p.slice(),v:p.v.slice()}}),h=new Set(r.flatMap(u=>u.type==="star"||u.type==="binary"?[].concat(u.target||[]):[])),c=i.nodes.filter(u=>!ze(u)&&!a.has(u.id)&&!h.has(u.id)).map(u=>{let d=Ie(u.id),p=Ie("field "+u.id),f=jr*(.12+.46*Math.sqrt(d%1009/1009)),y=p%6283/1e3;return{id:u.id,p:[Math.cos(y)*f,((d>>>10)%101-50)*.6*(1-f/jr),Math.sin(y)*f]}});return{bodies:r,byBody:new Map(r.map(u=>[u.id,u])),notes:l,field:c,t:0}}var Da=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]];function ui(i,t){let e=i.byBody.get(t);return e.parent?Da(ui(i,e.parent),e.p):e.p.slice()}function Ad(i,t,e){let n=i.t*Math.sqrt(2*Ws(t)/xh**3)+e*Math.PI;return Jr({gm:1,a:xh/2,angle:n,tilt:Ji([].concat(t.target).join("|"))}).p}function Td(i,t){let e=ui(i,t.body);return Da(t.hold.between===!1?Da(e,Ad(i,i.byBody.get(t.body),t.hold.anchor)):e,t.p)}function kg(i,t){for(let e of i.bodies)gh(e,e.gm,t);for(let e of i.notes)gh(e,e.gm,t);i.t+=t}function Uv(i,t=128){let e=Math.hypot(...i.p),n=i.v.reduce((l,h)=>l+h*h,0),s=1/(2/e-n/i.gm);if(!(s>0))return[];let r=2*Math.PI*Math.sqrt(s**3/i.gm)/t,o={p:i.p.slice(),v:i.v.slice()},a=[o.p.slice()];for(let l=0;l<t;l++)gh(o,i.gm,r),a.push(o.p.slice());return a}var ji=i=>[i[0]*qi,i[1]*qi,i[2]*qi],Lg={id:"cosmos",name:"Cosmos",hint:"The vault as a sky: stars on maps, planets on searches, a black hole holding the stale notes",home:{yaw:.5,pitch:.62,dist:80,min:8,max:300},stage:{light:"camera",fog:!1,ambient:.45,sun:.5,glow:{strength:.75,radius:.55,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a,motion:l}){let h=n||{},c=Dg(e,h);if(!c.bodies.length)return Mi(t,r,Nt(e.nodes.length,"note"),["The Cosmos needs a map note that lists other notes, or stale notes."]);let u=new Map(e.nodes.map(U=>[U.id,U])),d=U=>(u.get(U)||{name:U}).name,p=fs(e.nodes),f=U=>o.palette[(U||0)%o.palette.length],y=U=>f((u.get(U)||{}).cluster),x=null,m=[],M=null,v=[],_=null,b=!1,E=!1,g=new re,w=U=>U.type==="blackhole"?"Stale notes":U.type==="binary"?U.target.map(d).join(" + "):U.type==="star"?d(U.target):String(U.target),R=U=>{let nt=new Map;for(let K of c.notes)if(K.body===U.id){let tt=u.get(K.id).cluster;nt.set(tt,(nt.get(tt)||0)+1)}return[...nt].sort((K,tt)=>tt[1]-K[1]||K[0]-tt[0]).map(K=>K[0])[0]||0},T=U=>c.notes.filter(nt=>nt.body===U).length,F=()=>`${Nt(c.bodies.length,"body","bodies")} ${c.bodies.length===1?"holds":"hold"} ${Nt(c.notes.length,"note")}${c.field.length?` \xB7 ${c.field.length} drift free`:""}`,C=(U,nt)=>{let K=new _e(U,48,32),tt=K.getAttribute("position"),pt=[],gt=new Vt;for(let _t=0;_t<tt.count;_t++)gt.set(nt(tt.getX(_t)/U,tt.getY(_t)/U,tt.getZ(_t)/U)),pt.push(gt.r,gt.g,gt.b);return K.setAttribute("color",new $t(pt,3)),K},z=(U,nt,K)=>{let tt=new Po(new yr({map:Ju(),color:nt,transparent:!0,opacity:K,blending:Cn,depthWrite:!1}));return tt.scale.set(U,U,1),tt.userData.backdrop=!0,tt};function A(U,nt,K){let tt=new Le,pt=(gt,_t,ft)=>.5+.25*Math.sin(9*gt+K)*Math.sin(11*_t-K)+.25*Math.sin(13*ft+7*gt*_t+K);return tt.add(new ae(C(U,(gt,_t,ft)=>Te(nt,wd,.05+.6*pt(gt,_t,ft))),new ye({vertexColors:!0}))),tt.add(z(U*5,nt,.55),z(U*9,nt,.14)),tt.add(new Ps(Te(nt,"#ffffff",.7),2.6,22,0)),tt}function O(U,nt,K){let tt=new Le,pt=gt=>.5+.5*Math.sin(gt*(7+K%5)+K%7+.6*Math.sin(gt*17));return tt.add(new ae(C(U,(gt,_t,ft)=>Te(Te(nt,"#0b1020",.45),Te(nt,"#ffffff",.3),pt(_t+.04*Math.sin(6*gt+5*ft)))),new en({vertexColors:!0,shininess:8}))),tt.add(new ae(new _e(U*1.08,32,20),new ye({color:nt,transparent:!0,opacity:.16,blending:Cn,depthWrite:!1}))),tt.rotation.z=.35,tt}function k(U){let nt=new Le;nt.add(new ae(new _e(U,40,24),new ye({color:"#000000"})));let K=new Vi(U*1.45,U*3.4,128,10),tt=K.getAttribute("position"),pt=[],gt=new Vt;for(let lt=0;lt<tt.count;lt++){let At=(Math.hypot(tt.getX(lt),tt.getY(lt))/U-1.45)/1.95,Pt=Math.atan2(tt.getY(lt),tt.getX(lt));gt.set(At<.3?Te(wd,Ed,At/.3):Te(Ed,"#000000",(At-.3)/.7)).multiplyScalar(.5+.2*Math.sin(3*Pt+14*At)),pt.push(gt.r,gt.g,gt.b)}K.setAttribute("color",new $t(pt,3));let _t=new ae(K,new ye({vertexColors:!0,side:Ce,transparent:!0,blending:Cn,depthWrite:!1}));_t.rotation.x=-Math.PI/2+.3,nt.add(_t);let ft=new ae(new _n(U*1.18,U*.045,8,96),new ye({color:wd}));return nt.add(ft),nt.userData.facing=ft,nt.userData.disc=_t,nt}let H=(U,nt,K)=>new As(new xe().setAttribute("position",new $t(U.flatMap(ji),3)),new $e({color:nt,transparent:!0,opacity:K,depthWrite:!1}));function G(){x&&Yn(i.scene,x),x=new Le,m=[],v=[];let U=new Set,nt=(tt,pt)=>pt?tt:Te(tt,o.bg,.82);for(let tt of c.bodies){let pt=!_||_===tt.id,gt=nt(f(tt.type==="star"?(u.get(tt.target)||{}).cluster:R(tt)),pt),_t=qr[tt.type]*qi,ft=Ie(tt.id)%97,lt=[];if(tt.type==="star")lt.push({g:A(_t,gt,ft),at:()=>ui(c,tt.id)});else if(tt.type==="binary")tt.target.forEach((Ct,j)=>lt.push({g:A(_t,nt(y(Ct),pt),ft+j),at:()=>Da(ui(c,tt.id),Ad(c,tt,j))}));else if(tt.type==="planet")lt.push({g:O(_t,gt,ft),at:()=>ui(c,tt.id)});else if(tt.type==="blackhole")lt.push({g:k(_t),at:()=>ui(c,tt.id)});else{let Ct=new Le;Ct.add(new ae(new _n(_t,_t*.12,8,48),new ye({color:nt(o.warn,pt)}))),Ct.userData.facing=Ct.children[0],lt.push({g:Ct,at:()=>ui(c,tt.id)})}for(let Ct of lt)x.add(Ct.g),m.push(Ct);let At=`${tt.parent}|${tt.type==="blackhole"?tt.id:Math.round(Math.hypot(...tt.p)/20)}`;if(!U.has(At)){U.add(At);let Ct=H(Uv(tt),nt(o.muted,pt),.18);x.add(Ct),tt.parent&&m.push({g:Ct,at:()=>ui(c,tt.parent)})}let Pt=[0,0,0],Tt=()=>ui(c,tt.id);v.length<Nv&&v.push({at:Pt,where:Tt,text:ie(w(tt),22),dy:-36,run:()=>q(tt.id),title:`Only ${w(tt)}`})}M=bn(new _e(1,12,8),new ye({color:"#ffffff"}),c.notes,(tt,pt,gt)=>{let _t=(qr.note+2*p(u.get(tt.id)))*qi;return gt.makeScale(_t,_t,_t).setPosition(...ji(Td(c,tt))),nt(Te(y(tt.id),"#ffffff",.4*p(u.get(tt.id))),!_||_===tt.body)}),x.add(M),x.add(bn(new _e(qr.free*qi,8,6),new ye({color:"#ffffff",transparent:!0,opacity:.55}),c.field,(tt,pt,gt)=>(gt.setPosition(...ji(tt.p)),nt(y(tt.id),!_)))),i.scene.add(x),Y(),t.labels(v),t.stat(F());let K=_&&c.byBody.get(_);t.chip(K?`Only ${ie(w(K),28)}`:null,()=>q(null)),et()}function Y(){for(let U of m)U.g.position.set(...ji(U.at()));c.notes.forEach((U,nt)=>{M.getMatrixAt(nt,g),g.setPosition(...ji(Td(c,U))),M.setMatrixAt(nt,g)}),M.instanceMatrix.needsUpdate=!0;for(let U of v)ji(U.where()).forEach((nt,K)=>{U.at[K]=nt})}function et(){let U=_&&c.byBody.get(_),nt=[];U&&U.type==="star"&&nt.push({label:`Open ${ie(d(U.target),18)}`,title:`Open ${d(U.target)}`,run:()=>s(U.target),wide:!0}),l&&nt.push({label:b?"Play":"Pause",title:b?"Let the sky move":"Hold the sky still",run:()=>{b=!b,et(),a()}}),t.controls({lines:[U?`${w(U)}: ${Nt(T(U.id),"note")}`:"Pick a note to open it, a body to see only its notes"],buttons:nt})}function q(U){_=U===_?null:U,G(),a()}let X=c.notes.filter(U=>U.hold.falling),Z=c.bodies.slice().sort((U,nt)=>T(nt.id)-T(U.id))[0],Q=[];X.length&&Q.push({text:`${Nt(X.length,"stale note")} ${X.length===1?"is":"are"} falling into the black hole.`,label:"Open one",run:()=>s(X[0].id)}),Z&&T(Z.id)&&Q.push({text:`${w(Z)} holds the most: ${Nt(T(Z.id),"note")}.`,label:"Only these",run:()=>q(Z.id)}),c.field.length&&Q.push({text:`${Nt(c.field.length,"note")} drift free: no body holds ${c.field.length===1?"it":"them"}. Link one from a map to give it an orbit.`,label:"Open one",run:()=>s(c.field[0].id)});let N=U=>c.bodies.some(nt=>nt.type===U);return t.explain({plain:"Picture a night sky. A star is one of your maps, and the notes it leads to circle it. Stale notes fall into a black hole.",about:"A note circles the body nearest to it by links. A long, swooping orbit is a note edited lately or one long untouched; a round one is in between. An orbit running the other way is a note that links to the star's map with no link back.",legend:[N("star")&&{color:o.palette[0],text:"star = a map, colour = topic"},N("planet")&&{color:o.palette[1],text:"planet = what a search finds"},N("binary")&&{color:o.palette[2],text:"two stars = two notes compared"},N("blackhole")&&{color:Ed,text:"black hole = stale notes"},N("repulsor")&&{color:o.warn,text:"ring = pushes notes away"},{color:o.fg,text:"dot = a note, brighter if edited lately"}].filter(Boolean),insights:Q}),i.sky({top:"#02030a",haze:"#070b18",stars:900,starColor:"#aebbe0",allRound:!0}),G(),{targets:()=>[...m.length?c.bodies.flatMap(U=>(U.type==="binary"?[0,1].map(nt=>Da(ui(c,U.id),Ad(c,U,nt))):[ui(c,U.id)]).map(nt=>({at:ji(nt),r:qr[U.type]*qi,key:{kind:"body",id:U.id,tip:`${w(U)} \xB7 holds ${Nt(T(U.id),"note")}`}}))):[],...c.notes.map(U=>({at:ji(Td(c,U)),r:qr.note*qi*1.4,key:{kind:"note",id:U.id,tip:d(U.id)}})),...c.field.map(U=>({at:ji(U.p),r:qr.free*qi*1.4,key:{kind:"note",id:U.id,tip:`${d(U.id)} \xB7 nothing holds it`}}))],click(U){U.kind==="note"?s(U.id):U.kind==="body"&&q(U.id)},hover(U){E=!!U},update(U){h={...h,...U},(U.bodies||U.kept)&&(c=Dg(e,h),_&&!c.byBody.has(_)&&(_=null),G())},frame(){for(let U of m)U.g.userData.facing&&U.g.userData.facing.quaternion.copy(i.camera.quaternion);Y()},stat:F,today:()=>X[0]?{text:`${d(X[0].id)} is stale and falling into the black hole.`,label:"Open note",run:()=>s(X[0].id)}:null,api:{layout:()=>c,focus:()=>_,pick:q,step:U=>{kg(c,U),a()}},tick(U,nt){if(!(b||E)){kg(c,nt*Pv);for(let K of m)K.g.userData.disc&&(K.g.userData.disc.rotation.z-=nt*.5)}},dispose(){x&&Yn(i.scene,x)}}}};var yh={low:0,medium:1,high:2},Fv=i=>20*(i+1)**2;async function Bg({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in yh))throw new Error(`bench: detail is one of ${Object.keys(yh).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=Ta(),o=qc(i,so(),{fog:!1});try{o.scene.add(Zu(r,new Nn(1,yh[t]),e?new Oe({roughness:.6}):new Is).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(M=>requestAnimationFrame(M)),u=performance.now(),d=u,p=u,f=0,y=0,x=0;for(;d-u<n+s;)d=await c(),o.orbit(d/2e3,.3,42),o.render(),d-u>=n&&(x?(f++,y=Math.max(y,d-p)):x=d),p=d;let m=d-x;return{atoms:r.n,detail:t,triangles:r.n*Fv(yh[t]),light:e?"pbr":"basic",fps:m>0?Math.round(f*1e3/m*10)/10:0,worstMs:Math.round(y*10)/10,frames:f,gpu:h}}finally{o.dispose()}}var Rd={cas9:im,genome:cm,cones:gm,loadpaths:Rm,modes:Im,slime:km,clock:$m,foodweb:sg,subway:ag,city:Xm,atom:ug,station:mg,reactor:vg,cosmos:Lg},Dv=Object.values(Rd).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),Og={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function kv(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=Og[t];h&&(t=h.view,n={...h.inputs,...n});let c=Rd[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(Rd).join(", ")})`);let u=Mh(e);if(u.length||u.push(...bh(t,e,n)),u.length)throw new Error("vault-graph-views: "+u.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return Kp(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:so(a)})}return Zg(Lv);})();
