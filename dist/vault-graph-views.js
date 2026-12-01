var VaultGraphViews=(()=>{var Wl=Object.defineProperty;var vp=Object.getOwnPropertyDescriptor;var Sp=Object.getOwnPropertyNames;var bp=Object.prototype.hasOwnProperty;var wp=(i,t)=>{for(var e in t)Wl(i,e,{get:t[e],enumerable:!0})},Ep=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Sp(t))!bp.call(i,s)&&s!==e&&Wl(i,s,{get:()=>t[s],enumerable:!(n=vp(t,s))||n.enumerable});return i};var Tp=i=>Ep(Wl({},"__esModule",{value:!0}),i);var RM={};wp(RM,{RETIRED:()=>mp,VIEWS:()=>TM,bench:()=>pp,check:()=>Zl,checkInputs:()=>Yl,mountViews:()=>AM});var Ks={top:{nodes:"array",links:"array",clusters:"array",wanted:"array"},node:{id:"string",name:"string",cluster:"number",folder:"string",inlinks:"number",outlinks:"number",words:"number"},link:{source:"string",target:"string",kind:"string"},cluster:{id:"number",name:"string",label:"string",size:"number"},strand:{days:"array",paths:"array",ids:"array",rows:"array"}},Ap={n:"number",X:"array",stress:"number",grade:"string",domains:"array",loops:"array"},Rp={guide:"string",where:"string",notes:"array"},Cp={ids:"array",level:"array",edges:"array",stats:"object"},Ip={lines:"array",stations:"array"};var Oe=i=>Array.isArray(i)?"array":i===null?"null":typeof i,Kn=(i,t,e,n)=>{for(let[s,r]of Object.entries(n))Oe(e[s])!==r&&i.push(`${t}.${s} should be ${r}, is ${Oe(e[s])}`)};function Zl(i){let t=[];if(!i||typeof i!="object")return["data is not an object"];if(Kn(t,"data",i,Ks.top),t.length)return t;i.nodes[0]&&Kn(t,"nodes[0]",i.nodes[0],Ks.node),i.links[0]&&Kn(t,"links[0]",i.links[0],Ks.link),i.clusters[0]&&Kn(t,"clusters[0]",i.clusters[0],Ks.cluster);let e=new Set(i.nodes.map(s=>s.id));for(let s of i.wanted)e.add(s.id);let n=i.links.filter(s=>!e.has(s.source)||!e.has(s.target)).length;return n&&t.push(`${n} links point at a note that is in neither nodes nor wanted`),t}var Zh=(i,t)=>{let e=new Set(i.nodes.map(n=>n.id));return t.length>0&&!t.some(n=>e.has(n))};function Yl(i,t,e){let n=[],s=e||{};if(i==="genome"){let r=t&&t.strand;if(Oe(r)!=="object")return[`data.strand should be object, is ${Oe(r)}`];if(Kn(n,"data.strand",r,Ks.strand),Oe(s.fold)!=="object")return n.concat(`inputs.fold should be object, is ${Oe(s.fold)}`);if(Kn(n,"inputs.fold",s.fold,Ap),n.length)return n;let o=s.fold;(r.rows.length!==r.days.length||r.paths.length!==r.days.length)&&n.push(`data.strand has ${r.days.length} days, ${r.rows.length} rows and ${r.paths.length} paths: they should be the same number`),(o.n!==r.days.length||o.X.length!==o.n)&&n.push(`inputs.fold is for ${o.n} days (${o.X.length} points) and data.strand has ${r.days.length}: the fold is from other data`);let a=o.loops.filter(l=>!(l.a>=0&&l.a<o.n&&l.b>=0&&l.b<o.n&&typeof l.count=="number")).length;a&&n.push(`${a} of inputs.fold.loops don't name two days of the strand and a count`)}if(i==="foodweb"){if(Oe(s.web)!=="object")return n.concat(`inputs.web should be object, is ${Oe(s.web)}`);if(Kn(n,"inputs.web",s.web,Cp),n.length)return n;let r=s.web;r.level.length!==r.ids.length&&n.push(`inputs.web has ${r.ids.length} ids and ${r.level.length} levels: they should be the same`);let o=r.edges.filter(a=>!(a[0]>=0&&a[0]<r.ids.length&&a[1]>=0&&a[1]<r.ids.length)).length;o&&n.push(`${o} of inputs.web.edges don't name two of its ids`),Zh(t,r.ids)&&n.push("inputs.web names no note that is in data.nodes: it is from other data");for(let a of["mean","maxLevel","incoherence"])typeof r.stats[a]!="number"&&n.push(`inputs.web.stats.${a} should be number, is ${Oe(r.stats[a])}`);if(n.length)return n}if(i==="subway"){if(Oe(s.subway)!=="object")return n.concat(`inputs.subway should be object, is ${Oe(s.subway)}`);if(Kn(n,"inputs.subway",s.subway,Ip),Oe(s.subway.lines)!=="array"||Oe(s.subway.stations)!=="array")return n;if(s.subway.lines.some(a=>typeof a.name!="string"||!Array.isArray(a.stops)))return n.concat("inputs.subway.lines[] should be { c: number, name: string, stops: array }");let r=new Set(s.subway.stations.filter(a=>typeof a.x=="number"&&typeof a.y=="number").map(a=>a.id)),o=s.subway.lines.flatMap(a=>a.stops).filter(a=>!r.has(a)).length;o&&n.push(`${o} stops of inputs.subway have no station with an x and a y`),Zh(t,s.subway.stations.map(a=>a.id))&&n.push("inputs.subway has no station that is in data.nodes: it is from other data")}if(i==="cas9"&&s.scan!=null){if(Oe(s.scan)!=="object")return[`inputs.scan should be object, is ${Oe(s.scan)}`];Kn(n,"inputs.scan",s.scan,Rp),s.scan.ids!==void 0&&!Array.isArray(s.scan.ids)&&n.push(`inputs.scan.ids should be array, is ${Oe(s.scan.ids)}`),!n.length&&s.scan.notes[0]&&(typeof s.scan.notes[0].path!="string"||typeof s.scan.notes[0].hits!="number")&&n.push("inputs.scan.notes[0] should be { path: string, hits: number }")}return s.night!=null&&typeof s.night!="boolean"&&n.push(`inputs.night should be boolean, is ${Oe(s.night)}`),s.hour!=null&&typeof s.hour!="number"&&n.push(`inputs.hour should be number, is ${Oe(s.hour)}`),s.selected!=null&&typeof s.selected!="string"&&n.push(`inputs.selected should be string, is ${Oe(s.selected)}`),n}var Pp=["#4385BE","#879A39","#DA702C","#8B7EC8","#3AA99F","#D14D41","#D0A215","#CE5D97","#205EA6","#66800B","#BC5215","#5E409D","#24837B","#AF3029","#AD8301","#A02F6F"];function go(i){return Object.assign({bg:"#14161a",fg:"#dddddd",muted:"#8a8f98",accent:"#6aa9ff",warn:"#f59e0b",palette:Pp},i||{})}var Tu=0,Rc=1,Au=2;var Fr=1,Ru=2,Ns=3,Pi=0,Ne=1,ye=2,hi=0,Fs=1,Dn=2,Cc=3,Ic=4,Cu=5;var Qi=100,Iu=101,Pu=102,Uu=103,Nu=104,Fu=200,Du=201,Lu=202,ku=203,Pc=204,Uc=205,Bu=206,Ou=207,Vu=208,zu=209,Gu=210,Hu=211,Wu=212,Zu=213,Yu=214,Wo=0,Zo=1,Yo=2,Ss=3,Xo=4,Jo=5,jo=6,qo=7,Dr=0,Xu=1,Ju=2,Zn=0,Lr=1,kr=2,Br=3,Or=4,Ki=5,Vr=6,zr=7;var Nc=300,$i=301,Ds=302,Aa=303,Ra=304,bs=1e3,Gn=1001,Qo=1002,ke=1003,ju=1004;var Gr=1005;var dn=1006,Ca=1007;var ui=1008;var gn=1009,Fc=1010,Dc=1011,Ls=1012,Ia=1013,Ln=1014,Cn=1015,Ge=1016,Pa=1017,Ua=1018,ts=1020,Lc=35902,kc=35899,Bc=1021,Oc=1022,kn=1023,ri=1026,di=1027,Na=1028,Fa=1029,Ui=1030,Da=1031;var La=1033,Hr=33776,Wr=33777,Zr=33778,Yr=33779,ka=35840,Ba=35841,Oa=35842,Va=35843,za=36196,Ga=37492,Ha=37496,Wa=37488,Za=37489,Xr=37490,Ya=37491,Xa=37808,Ja=37809,ja=37810,qa=37811,Qa=37812,Ka=37813,$a=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,Jr=36285,dl=36286;var cr=2300,Ko=2301,Go=2302,_c=2303,Mc=2400,vc=2401,Sc=2402;var qu=3200;var ks=0,Qu=1,fi="",Xe="srgb",hr="srgb-linear",ur="linear",_e="srgb";var Ho=7680;var Ku=519,$u=512,td=513,ed=514,Vc=515,nd=516,id=517,zc=518,Gc=519,sd=35044;var Hc="300 es",En=2e3,ws=2001;function Up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=dr("canvas");return i.style.display="block",i}var Yh={},Es=null;function Wc(...i){let t="THREE."+i.shift();Es?Es("log",t,...i):console.log(t,...i)}function od(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=od(i);let t="THREE."+i.shift();if(Es)Es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=od(i);let t="THREE."+i.shift();if(Es)Es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function or(...i){let t=i.join(" ");t in Yh||(Yh[t]=!0,ee(...i))}function ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ld={[Wo]:Wo,[Yo]:jo,[Xo]:Xo,[Ss]:Jo,[Zo]:Zo,[jo]:Yo,[qo]:qo,[Jo]:Ss},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,$o=180/Math.PI;function jr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lp(i,t){if(t.constructor===Float32Array)return i;let e=Zc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],u=r[o+2],M=r[o+3];if(d!==M||l!==f||h!==p||c!==u){let x=l*f+h*p+c*u+d*M;x<0&&(f=-f,p=-p,u=-u,M=-M,x=-x);let m=1-a;if(x<.9995){let y=Math.acos(x),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+f*a,h=h*m+p*a,c=c*m+u*a,d=d*m+M*a}else{l=l*m+f*a,h=h*m+p*a,c=c*m+u*a,d=d*m+M*a;let y=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=y,h*=y,c*=y,d*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[o],f=r[o+1],p=r[o+2],u=r[o+3];return t[e]=a*u+c*d+l*p-h*f,t[e+1]=l*u+c*f+h*d-a*p,t[e+2]=h*u+c*p+a*f-l*d,t[e+3]=c*u-a*d-l*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*c*d+h*p*u,this._y=h*p*d-f*c*u,this._z=h*c*u+f*p*d,this._w=h*c*d-f*p*u;break;case"YXZ":this._x=f*c*d+h*p*u,this._y=h*p*d-f*c*u,this._z=h*c*u-f*p*d,this._w=h*c*d+f*p*u;break;case"ZXY":this._x=f*c*d-h*p*u,this._y=h*p*d+f*c*u,this._z=h*c*u+f*p*d,this._w=h*c*d-f*p*u;break;case"ZYX":this._x=f*c*d-h*p*u,this._y=h*p*d+f*c*u,this._z=h*c*u-f*p*d,this._w=h*c*d+f*p*u;break;case"YZX":this._x=f*c*d+h*p*u,this._y=h*p*d+f*c*u,this._z=h*c*u-f*p*d,this._w=h*c*d-f*p*u;break;case"XZY":this._x=f*c*d-h*p*u,this._y=h*p*d-f*c*u,this._z=h*c*u+f*p*d,this._w=h*c*d+f*p*u;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new W,Xh=new Be,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],f=n[2],p=n[5],u=n[8],M=s[0],x=s[3],m=s[6],y=s[1],S=s[4],_=s[7],w=s[2],b=s[5],g=s[8];return r[0]=o*M+a*y+l*w,r[3]=o*x+a*S+l*b,r[6]=o*m+a*_+l*g,r[1]=h*M+c*y+d*w,r[4]=h*x+c*S+d*b,r[7]=h*m+c*_+d*g,r[2]=f*M+p*y+u*w,r[5]=f*x+p*S+u*b,r[8]=f*m+p*_+u*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=c*o-a*h,f=a*l-c*r,p=h*r-o*l,u=e*d+n*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/u;return t[0]=d*M,t[1]=(s*h-c*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(c*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-h*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new re,Jh=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Jh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var ue=kp();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=dr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,Ts=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=jr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ql(s[o].image)):r.push(Ql(s[o]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Op=0,Kl=new W,fn=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=dn,o=ui,a=kn,l=gn,h=i.DEFAULT_ANISOTROPY,c=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=jr(),this.name="",this.source=new Ts(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Nc;fn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],f=l[1],p=l[5],u=l[9],M=l[2],x=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-M)<.01&&Math.abs(u-x)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+M)<.1&&Math.abs(u+x)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,_=(p+1)/2,w=(m+1)/2,b=(c+f)/4,g=(d+M)/4,E=(u+x)/4;return S>_&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=g/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-u)*(x-u)+(d-M)*(d-M)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(x-u)/y,this.y=(d-M)/y,this.z=(f-c)/y,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ts(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,d,f,p,u,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,d,f,p,u,M,x)}set(t,e,n,s,r,o,a,l,h,c,d,f,p,u,M,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=f,m[3]=p,m[7]=u,m[11]=M,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*c,p=o*d,u=a*c,M=a*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=p+u*h,e[5]=f-M*h,e[9]=-a*l,e[2]=M-f*h,e[6]=u+p*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,p=l*d,u=h*c,M=h*d;e[0]=f+M*a,e[4]=u*a-p,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=p*a-u,e[6]=M+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,p=l*d,u=h*c,M=h*d;e[0]=f-M*a,e[4]=-o*d,e[8]=u+p*a,e[1]=p+u*a,e[5]=o*c,e[9]=M-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,p=o*d,u=a*c,M=a*d;e[0]=l*c,e[4]=u*h-p,e[8]=f*h+M,e[1]=l*d,e[5]=M*h+f,e[9]=p*h-u,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*h,u=a*l,M=a*h;e[0]=l*c,e[4]=M-f*d,e[8]=u*d+p,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=p*d+u,e[10]=f-M*d}else if(t.order==="XZY"){let f=o*l,p=o*h,u=a*l,M=a*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=f*d+M,e[5]=o*c,e[9]=p*d-u,e[2]=u*d-p,e[6]=a*c,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,zp)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),_i.crossVectors(n,xn),_i.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),_i.crossVectors(n,xn)),_i.normalize(),xo.crossVectors(xn,_i),s[0]=_i.x,s[4]=xo.x,s[8]=xn.x,s[1]=_i.y,s[5]=xo.y,s[9]=xn.y,s[2]=_i.z,s[6]=xo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],f=n[9],p=n[13],u=n[2],M=n[6],x=n[10],m=n[14],y=n[3],S=n[7],_=n[11],w=n[15],b=s[0],g=s[4],E=s[8],I=s[12],R=s[1],k=s[5],D=s[9],B=s[13],T=s[2],z=s[6],L=s[10],G=s[14],V=s[3],j=s[7],tt=s[11],K=s[15];return r[0]=o*b+a*R+l*T+h*V,r[4]=o*g+a*k+l*z+h*j,r[8]=o*E+a*D+l*L+h*tt,r[12]=o*I+a*B+l*G+h*K,r[1]=c*b+d*R+f*T+p*V,r[5]=c*g+d*k+f*z+p*j,r[9]=c*E+d*D+f*L+p*tt,r[13]=c*I+d*B+f*G+p*K,r[2]=u*b+M*R+x*T+m*V,r[6]=u*g+M*k+x*z+m*j,r[10]=u*E+M*D+x*L+m*tt,r[14]=u*I+M*B+x*G+m*K,r[3]=y*b+S*R+_*T+w*V,r[7]=y*g+S*k+_*z+w*j,r[11]=y*E+S*D+_*L+w*tt,r[15]=y*I+S*B+_*G+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],p=t[14],u=t[3],M=t[7],x=t[11],m=t[15],y=l*p-h*f,S=a*p-h*d,_=a*f-l*d,w=o*p-h*c,b=o*f-l*c,g=o*d-a*c;return e*(M*y-x*S+m*_)-n*(u*y-x*w+m*b)+s*(u*S-M*w+m*g)-r*(u*_-M*b+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],p=t[11],u=t[12],M=t[13],x=t[14],m=t[15],y=e*a-n*o,S=e*l-s*o,_=e*h-r*o,w=n*l-s*a,b=n*h-r*a,g=s*h-r*l,E=c*M-d*u,I=c*x-f*u,R=c*m-p*u,k=d*x-f*M,D=d*m-p*M,B=f*m-p*x,T=y*B-S*D+_*k+w*R-b*I+g*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/T;return t[0]=(a*B-l*D+h*k)*z,t[1]=(s*D-n*B-r*k)*z,t[2]=(M*g-x*b+m*w)*z,t[3]=(f*b-d*g-p*w)*z,t[4]=(l*R-o*B-h*I)*z,t[5]=(e*B-s*R+r*I)*z,t[6]=(x*_-u*g-m*S)*z,t[7]=(c*g-f*_+p*S)*z,t[8]=(o*D-a*R+h*E)*z,t[9]=(n*R-e*D-r*E)*z,t[10]=(u*b-M*_+m*y)*z,t[11]=(d*_-c*b-p*y)*z,t[12]=(a*I-o*k-l*E)*z,t[13]=(e*k-n*I+s*E)*z,t[14]=(M*S-u*w-x*y)*z,t[15]=(c*w-d*S+f*y)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,d=a+a,f=r*h,p=r*c,u=r*d,M=o*c,x=o*d,m=a*d,y=l*h,S=l*c,_=l*d,w=n.x,b=n.y,g=n.z;return s[0]=(1-(M+m))*w,s[1]=(p+_)*w,s[2]=(u-S)*w,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(f+m))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(u+S)*g,s[9]=(x-y)*g,s[10]=(1-(f+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let h=1/o,c=1/a,d=1/l;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),u,M;if(l)u=r/(o-r),M=o*r/(o-r);else if(a===En)u=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===ws)u=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),u,M;if(l)u=1/(o-r),M=o/(o-r);else if(a===En)u=-2/(o-r),M=-(o+r)/(o-r);else if(a===ws)u=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=u,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new W,Pn=new $t,Vp=new W(0,0,0),zp=new W(1,1,1),_i=new W,xo=new W,xn=new W,qh=new $t,Qh=new Be,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-de(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Kh=new W,cs=new Be,$n=new $t,yo=new W,$s=new W,Hp=new W,Wp=new Be,$h=new W(1,0,0),tu=new W(0,1,0),eu=new W(0,0,1),nu={type:"added"},Zp={type:"removed"},hs={type:"childadded",child:null},$l={type:"childremoved",child:null},Ke=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new pn,n=new Be,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new re}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt($s,yo,this.up):$n.lookAt(yo,$s,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),cs.setFromRotationMatrix($n),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),hs.child=t,this.dispatchEvent(hs),hs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new W(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let x=e.getJointPose(M,n),m=this._getHandJoint(h,M);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),p=.02,u=.005;h.inputState.pinching&&f>p+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Fp(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tc(o,r,t+1/3),this.g=tc(o,r,t),this.b=tc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=hd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ue.workingToColorSpace(on.copy(this),t),Math.round(de(on.r*255,0,255))*65536+Math.round(de(on.g*255,0,255))*256+Math.round(de(on.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Xe){ue.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(_o);let n=Jl(Mi.h,_o.h,e),s=Jl(Mi.s,_o.s,e),r=Jl(Mi.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ut;Ut.NAMES=hd;var mr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Un=new W,ti=new W,ec=new W,ei=new W,us=new W,ds=new W,iu=new W,nc=new W,ic=new W,sc=new W,rc=new Ae,oc=new Ae,ac=new Ae,wi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ti.subVectors(n,e),ec.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ti),l=Un.dot(ec),h=ti.dot(ti),c=ti.dot(ec),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(h*l-a*c)*f,u=(o*c-a*l)*f;return r.set(1-p-u,u,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ti.subVectors(t,e),Un.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Un.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),nc.subVectors(t,n);let l=us.dot(nc),h=ds.dot(nc);if(l<=0&&h<=0)return e.copy(n);ic.subVectors(t,s);let c=us.dot(ic),d=ds.dot(ic);if(c>=0&&d<=c)return e.copy(s);let f=l*d-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(us,o);sc.subVectors(t,r);let p=us.dot(sc),u=ds.dot(sc);if(u>=0&&p<=u)return e.copy(r);let M=p*h-l*u;if(M<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(n).addScaledVector(ds,a);let x=c*u-p*d;if(x<=0&&d-c>=0&&p-u>=0)return iu.subVectors(r,s),a=(d-c)/(d-c+(p-u)),e.copy(s).addScaledVector(iu,a);let m=1/(x+M+f);return o=M*m,a=f*m,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),vo.subVectors(this.max,tr),fs.subVectors(t.a,tr),ps.subVectors(t.b,tr),ms.subVectors(t.c,tr),vi.subVectors(ps,fs),Si.subVectors(ms,ps),zi.subVectors(fs,ms);let e=[0,-vi.z,vi.y,0,-Si.z,Si.y,0,-zi.z,zi.y,vi.z,0,-vi.x,Si.z,0,-Si.x,zi.z,0,-zi.x,-vi.y,vi.x,0,-Si.y,Si.x,0,-zi.y,zi.x,0];return!lc(e,fs,ps,ms,vo)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,fs,ps,ms,vo))?!1:(So.crossVectors(vi,Si),e=[So.x,So.y,So.z],lc(e,fs,ps,ms,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new W,new W,new W,new W,new W,new W,new W,new W],Nn=new W,Mo=new Tn,fs=new W,ps=new W,ms=new W,vi=new W,Si=new W,zi=new W,tr=new W,vo=new W,So=new W,Gi=new W;function lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),h=e.dot(Gi),c=n.dot(Gi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Le=new W,bo=new Bt,Xp=0,_n=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Zc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var xr=class extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new Tn,er=new W,cc=new W,Wn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(cc)),this.expandByPoint(er.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,wn=new $t,hc=new Ke,gs=new W,yn=new Tn,nr=new Tn,Ye=new W,he=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?yr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(yn.min,nr.min),yn.expandByPoint(Ye),Ye.addVectors(yn.max,nr.max),yn.expandByPoint(Ye)):(yn.expandByPoint(nr.min),yn.expandByPoint(nr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Ye.fromBufferAttribute(a,h),l&&(gs.fromBufferAttribute(t,h),Ye.add(gs)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _n(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new W,l[I]=new W;let c=new W,d=new W,f=new W,p=new Bt,u=new Bt,M=new Bt,x=new W,m=new W;function y(I,R,k){h[I]=h[R]=h[k]=1,c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,k),p.fromBufferAttribute(r,I),u.fromBufferAttribute(r,R),M.fromBufferAttribute(r,k),d.sub(c),f.sub(c),u.sub(p),M.sub(p);let D=1/(u.x*M.y-M.x*u.y);isFinite(D)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(f,-u.y).multiplyScalar(D),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-M.x).multiplyScalar(D),a[I].add(x),a[R].add(x),a[k].add(x),l[I].add(m),l[R].add(m),l[k].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,R=S.length;I<R;++I){let k=S[I],D=k.start,B=k.count;for(let T=D,z=D+B;T<z;T+=3)y(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let _=new W,w=new W,b=new W,g=new W;function E(I){b.fromBufferAttribute(s,I),g.copy(b);let R=a[I];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(g,R);let D=w.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,D)}for(let I=0,R=n.count;I<R;++I)h[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,h=new W,c=new W,d=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let u=t.getX(f+0),M=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,x),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),a.add(c),l.add(c),h.add(c),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,d=a.normalized,f=new h.constructor(l.length*c),p=0,u=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let m=0;m<c;m++)f[u++]=h[p++]}return new _n(f,c,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let f=h[c],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let f=0,p=d.length;f<p;f++)c.push(d[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new W,qp=new W,Qp=new re,Fn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,An=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=Fs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Uc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ii=new W,dc=new W,wo=new W,Eo=new W,Rs=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Eo.dot(this.direction),l=-Eo.dot(wo),h=Eo.lengthSq(),c=Math.abs(1-o*o),d,f,p,u;if(c>0)if(d=o*l-a,f=o*a-l,u=r*c,d>=0)if(f>=-u)if(f<=u){let M=1/c;d*=M,f*=M,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+h}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+h;else f<=-u?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+h):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dc).addScaledVector(wo,f),p}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,u=e.x-o.x,M=e.y-o.y,x=e.z-o.z,m=n.x-o.x,y=n.y-o.y,S=n.z-o.z,_=Math.abs(l),w=Math.abs(h),b=Math.abs(c),g,E,I,R,k,D,B,T,z,L,G,V;if(_>=w&&_>=b?(I=l,D=d,z=u,V=m,l>=0?(g=h,E=c,R=f,k=p,B=M,T=x,L=y,G=S):(g=c,E=h,R=p,k=f,B=x,T=M,L=S,G=y)):w>=b?(I=h,D=f,z=M,V=y,h>=0?(g=c,E=l,R=p,k=d,B=x,T=u,L=S,G=m):(g=l,E=c,R=d,k=p,B=u,T=x,L=m,G=S)):(I=c,D=p,z=x,V=S,c>=0?(g=l,E=h,R=d,k=f,B=u,T=M,L=m,G=y):(g=h,E=l,R=f,k=d,B=M,T=u,L=y,G=m)),I===0)return null;let j=g/I,tt=E/I,K=1/I,Z=R-j*D,Y=k-tt*D,J=B-j*z,F=T-tt*z,et=L-j*V,pt=G-tt*V,dt=et*F-pt*J,xt=Z*pt-Y*et,Tt=J*Y-F*Z;if(s){if(dt<0||xt<0||Tt<0)return null}else if((dt<0||xt<0||Tt<0)&&(dt>0||xt>0||Tt>0))return null;let bt=dt+xt+Tt;if(bt===0)return null;let Nt=K*(dt*D+xt*z+Tt*V);return(bt>0?Nt<0:Nt>0)?null:this.at(Nt/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new $t,Hi=new Rs,To=new Wn,ru=new W,Ao=new W,Ro=new W,Co=new W,fc=new W,Io=new W,ou=new W,Po=new W,se=class extends Ke{constructor(t=new he,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],d=r[l];c!==0&&(fc.fromBufferAttribute(d,t),o?Io.addScaledVector(fc,c):Io.addScaledVector(fc.sub(e),c))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(To.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(To,ru)===null||Hi.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(su),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,M=f.length;u<M;u++){let x=f[u],m=o[x.materialIndex],y=Math.max(x.start,p.start),S=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let _=y,w=S;_<w;_+=3){let b=a.getX(_),g=a.getX(_+1),E=a.getX(_+2);s=Uo(this,m,t,n,h,c,d,b,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let x=u,m=M;x<m;x+=3){let y=a.getX(x),S=a.getX(x+1),_=a.getX(x+2);s=Uo(this,o,t,n,h,c,d,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,M=f.length;u<M;u++){let x=f[u],m=o[x.materialIndex],y=Math.max(x.start,p.start),S=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let _=y,w=S;_<w;_+=3){let b=_,g=_+1,E=_+2;s=Uo(this,m,t,n,h,c,d,b,g,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let x=u,m=M;x<m;x+=3){let y=x,S=x+1,_=x+2;s=Uo(this,o,t,n,h,c,d,y,S,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function $p(i,t,e,n,s,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Pi,a),l===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Po);return h<e.near||h>e.far?null:{distance:h,point:Po.clone(),object:i}}function Uo(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Ao),i.getVertexPosition(l,Ro),i.getVertexPosition(h,Co);let c=$p(i,t,e,n,Ao,Ro,Co,ou);if(c){let d=new W;wi.getBarycoord(ou,Ao,Ro,Co,d),s&&(c.uv=wi.getInterpolatedAttribute(s,a,l,h,d,new Bt)),r&&(c.uv1=wi.getInterpolatedAttribute(r,a,l,h,d,new Bt)),o&&(c.normal=wi.getInterpolatedAttribute(o,a,l,h,d,new W),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new W,materialIndex:0};wi.getNormal(Ao,Ro,Co,f.normal),c.face=f,c.barycoord=d}return c}var _r=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=ke,c=ke,d,f){super(null,o,a,l,h,c,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new $t,au=new $t,No=[],lu=new Tn,tm=new $t,ir=new se,sr=new Wn,ge=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),lu.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),sr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),au.multiplyMatrices(n,xs),ir.matrixWorld=au,ir.raycast(t,No);for(let o=0,a=No.length;o<a;o++){let l=No[o];l.instanceId=r,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,Na,Cn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wi=new Wn,em=new Bt(.5,.5),Fo=new W,Ei=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],d=r[5],f=r[6],p=r[7],u=r[8],M=r[9],x=r[10],m=r[11],y=r[12],S=r[13],_=r[14],w=r[15];if(s[0].setComponents(h-o,p-c,m-u,w-y).normalize(),s[1].setComponents(h+o,p+c,m+u,w+y).normalize(),s[2].setComponents(h+a,p+d,m+M,w+S).normalize(),s[3].setComponents(h-a,p-d,m-M,w-S).normalize(),n)s[4].setComponents(l,f,x,_).normalize(),s[5].setComponents(h-l,p-f,m-x,w-_).normalize();else if(s[4].setComponents(h-l,p-f,m-x,w-_).normalize(),e===En)s[5].setComponents(h+l,p+f,m+x,w+_).normalize();else if(e===ws)s[5].setComponents(l,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=em.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new $t,ia=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ze=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sa=new W,ra=new W,hu=new $t,rr=new Rs,Do=new Wn,pc=new W,uu=new W,vr=class extends Ke{constructor(t=new he,e=new ze){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new Gt(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;hu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let M=p,x=u-1;M<x;M+=h){let m=c.getX(M),y=c.getX(M+1),S=Lo(this,t,rr,l,m,y,M);S&&e.push(S)}if(this.isLineLoop){let M=c.getX(u-1),x=c.getX(p),m=Lo(this,t,rr,l,M,x,u-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let M=p,x=u-1;M<x;M+=h){let m=Lo(this,t,rr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=Lo(this,t,rr,l,u-1,p,u-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,pc,uu)>n)return;pc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(pc);if(!(h<t.near||h>t.far))return{distance:h,point:uu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var du=new W,fu=new W,$e=class extends vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)du.fromBufferAttribute(e,s),fu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+du.distanceTo(fu);t.setAttribute("lineDistance",new Gt(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sr=class extends vr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ti=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new $t,bc=new Rs,ko=new Wn,Bo=new W,Zi=class extends Ke{constructor(t=new he,e=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;pu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let u=f,M=p;u<M;u++){let x=h.getX(u);Bo.fromBufferAttribute(d,x),mu(Bo,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let u=f,M=p;u<M;u++)Bo.fromBufferAttribute(d,u),mu(Bo,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mu(i,t,e,n,s,r,o){let a=bc.distanceSqToPoint(i);if(a<e){let l=new W;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var br=class extends fn{constructor(t=[],e=$i,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yi=class extends fn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends fn{constructor(t,e,n=Ln,s,r,o,a=ke,l=ke,h,c=ri,d=1){if(c!==ri&&c!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ts(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends oi{constructor(t,e=Ln,n=$i,s,r,o=ke,a=ke,l,h=ri){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Er=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],f=0,p=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(d,2));function u(M,x,m,y,S,_,w,b,g,E,I){let R=_/g,k=w/E,D=_/2,B=w/2,T=b/2,z=g+1,L=E+1,G=0,V=0,j=new W;for(let tt=0;tt<L;tt++){let K=tt*k-B;for(let Z=0;Z<z;Z++){let Y=Z*R-D;j[M]=Y*y,j[x]=K*S,j[m]=T,h.push(j.x,j.y,j.z),j[M]=0,j[x]=0,j[m]=b>0?1:-1,c.push(j.x,j.y,j.z),d.push(Z/g),d.push(1-tt/E),G+=1}}for(let tt=0;tt<E;tt++)for(let K=0;K<g;K++){let Z=f+K+z*tt,Y=f+K+z*(tt+1),J=f+(K+1)+z*(tt+1),F=f+(K+1)+z*tt;l.push(Z,Y,F),l.push(Y,J,F),V+=6}a.addGroup(p,V,I),p+=V,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ai=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new W,c=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Me=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],f=[],p=[],u=0,M=[],x=n/2,m=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(p,2));function y(){let _=new W,w=new W,b=0,g=(e-t)/n;for(let E=0;E<=r;E++){let I=[],R=E/r,k=R*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,T=B*l+a,z=Math.sin(T),L=Math.cos(T);w.x=k*z,w.y=-R*n+x,w.z=k*L,d.push(w.x,w.y,w.z),_.set(z,g,L).normalize(),f.push(_.x,_.y,_.z),p.push(B,1-R),I.push(u++)}M.push(I)}for(let E=0;E<s;E++)for(let I=0;I<r;I++){let R=M[I][E],k=M[I+1][E],D=M[I+1][E+1],B=M[I][E+1];(t>0||I!==0)&&(c.push(R,k,B),b+=3),(e>0||I!==r-1)&&(c.push(k,D,B),b+=3)}h.addGroup(m,b,0),m+=b}function S(_){let w=u,b=new Bt,g=new W,E=0,I=_===!0?t:e,R=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,x*R,0),f.push(0,R,0),p.push(.5,.5),u++;let k=u;for(let D=0;D<=s;D++){let T=D/s*l+a,z=Math.cos(T),L=Math.sin(T);g.x=I*L,g.y=x*R,g.z=I*z,d.push(g.x,g.y,g.z),f.push(0,R,0),b.x=z*.5+.5,b.y=L*.5*R+.5,p.push(b.x,b.y),u++}for(let D=0;D<s;D++){let B=w+D,T=k+D;_===!0?c.push(T,T+1,B):c.push(T+1,T,B),E+=3}h.addGroup(m,E,_===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oa=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new W,_=new W,w=new W;for(let b=0;b<e.length;b+=3)p(e[b+0],S),p(e[b+1],_),p(e[b+2],w),l(S,_,w,y)}function l(y,S,_,w){let b=w+1,g=[];for(let E=0;E<=b;E++){g[E]=[];let I=y.clone().lerp(_,E/b),R=S.clone().lerp(_,E/b),k=b-E;for(let D=0;D<=k;D++)D===0&&E===b?g[E][D]=I:g[E][D]=I.clone().lerp(R,D/k)}for(let E=0;E<b;E++)for(let I=0;I<2*(b-E)-1;I++){let R=Math.floor(I/2);I%2===0?(f(g[E][R+1]),f(g[E+1][R]),f(g[E][R])):(f(g[E][R+1]),f(g[E+1][R+1]),f(g[E+1][R]))}}function h(y){let S=new W;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(y),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function c(){let y=new W;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let _=x(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(_,1-w)}u(),d()}function d(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],w=o[y+4],b=Math.max(S,_,w),g=Math.min(S,_,w);b>.9&&g<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,S){let _=y*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function u(){let y=new W,S=new W,_=new W,w=new W,b=new Bt,g=new Bt,E=new Bt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),b.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),w.copy(y).add(S).add(_).divideScalar(3);let k=x(w);M(b,R+0,y,k),M(g,R+2,S,k),M(E,R+4,_,k)}}function M(y,S,_,w){w<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],f=n[s+1]-c,p=(o-c)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new $t;for(let p=0;p<=t;p++){let u=p/t;s[p]=this.getTangentAt(u,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(de(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,u))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],p*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=h-this.aY;l=f*c-p*d+this.aX,h=f*d+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends Tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let f=(o-r)/h-(a-r)/(h+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;f*=c,p*=c,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var gu=new W,xu=new W,mc=new Yc,gc=new Yc,xc=new Yc,Cs=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(xu.subVectors(s[0],s[1]).add(s[0]),h=xu);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(h.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(c),p);M<1e-4&&(M=1),u<1e-4&&(u=M),x<1e-4&&(x=M),mc.initNonuniformCatmullRom(h.x,d.x,f.x,c.x,u,M,x),gc.initNonuniformCatmullRom(h.y,d.y,f.y,c.y,u,M,x),xc.initNonuniformCatmullRom(h.z,d.z,f.z,c.z,u,M,x)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(h.x,d.x,f.x,c.x,this.tension),gc.initCatmullRom(h.y,d.y,f.y,c.y,this.tension),xc.initCatmullRom(h.z,d.z,f.z,c.z,this.tension));return n.set(mc.calc(l),gc.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function nm(i,t){let e=1-i;return e*e*t}function im(i,t){return 2*(1-i)*i*t}function sm(i,t){return i*i*t}function ar(i,t,e,n){return nm(i,t)+im(i,e)+sm(i,n)}function rm(i,t){let e=1-i;return e*e*e*t}function om(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function lm(i,t){return i*i*i*t}function lr(i,t,e,n,s){return rm(i,t)+om(i,e)+am(i,n)+lm(i,s)}var la=class extends Rn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Rn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Rn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Rn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Rn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},li=class extends Rn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,s.x,r.x,o.x),ar(t,s.y,r.y,o.y),ar(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(yu(a,l.x,h.x,c.x,d.x),yu(a,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},cm=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:Cs,CubicBezierCurve:la,CubicBezierCurve3:ca,EllipseCurve:Tr,LineCurve:ha,LineCurve3:ua,QuadraticBezierCurve:da,QuadraticBezierCurve3:li,SplineCurve:fa});var ci=class i extends oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xi=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,d=t/a,f=e/l,p=[],u=[],M=[],x=[];for(let m=0;m<c;m++){let y=m*f-o;for(let S=0;S<h;S++){let _=S*d-r;u.push(_,-y,0),M.push(0,0,1),x.push(S/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let S=y+h*m,_=y+h*(m+1),w=y+1+h*(m+1),b=y+1+h*m;p.push(S,_,b),p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(M,3)),this.setAttribute("uv",new Gt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ji=class i extends he{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],h=[],c=[],d=t,f=(e-t)/s,p=new W,u=new Bt;for(let M=0;M<=s;M++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),u.x=(p.x/e+1)/2,u.y=(p.y/e+1)/2,c.push(u.x,u.y)}d+=f}for(let M=0;M<s;M++){let x=M*(n+1);for(let m=0;m<n;m++){let y=m+x,S=y,_=y+n+1,w=y+n+2,b=y+1;a.push(S,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var me=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new W,f=new W,p=[],u=[],M=[],x=[];for(let m=0;m<=n;m++){let y=[],S=m/n,_=o+S*a,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let E=0;E<=e;E++){let I=E/e,R=s+I*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),u.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),x.push(I+g,1-S),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=c[m][y+1],_=c[m][y],w=c[m+1][y],b=c[m+1][y+1];(m!==0||o>0)&&p.push(S,_,b),(m!==n-1||l<Math.PI)&&p.push(_,w,b)}this.setIndex(p),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(M,3)),this.setAttribute("uv",new Gt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Mn=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],f=new W,p=new W,u=new W;for(let M=0;M<=n;M++){let x=o+M/n*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(t+e*Math.cos(x))*Math.cos(y),p.y=(t+e*Math.cos(x))*Math.sin(y),p.z=e*Math.sin(x),h.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),u.subVectors(p,f).normalize(),c.push(u.x,u.y,u.z),d.push(m/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){let m=(s+1)*M+x-1,y=(s+1)*(M-1)+x-1,S=(s+1)*(M-1)+x,_=(s+1)*M+x;l.push(m,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ai=class i extends he{constructor(t=new li(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,h=new Bt,c=new W,d=[],f=[],p=[],u=[];M(),this.setIndex(u),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(p,2));function M(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),y(),m()}function x(S){c=t.getPointAt(S/e,c);let _=o.normals[S],w=o.binormals[S];for(let b=0;b<=s;b++){let g=b/s*Math.PI*2,E=Math.sin(g),I=-Math.cos(g);l.x=I*_.x+E*w.x,l.y=I*_.y+E*w.y,l.z=I*_.z+E*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){let w=(s+1)*(S-1)+(_-1),b=(s+1)*S+(_-1),g=(s+1)*S+_,E=(s+1)*(S-1)+_;u.push(w,b,E),u.push(b,g,E)}}function y(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)h.x=S/e,h.y=_/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new cm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_u(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var pi={clone:es,merge:ln},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Is=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tn=class extends An{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ji=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ks,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=t,a=2*e-n;break;case Sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=t,l=2*n-e;break;case Sc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-e)/(s-e),M=u*u,x=M*u,m=-f*x+2*f*M-f*u,y=(1+f)*x+(-1.5-2*f)*M+(-.5+f)*u+1,S=(-1-p)*x+(1.5+p)*M+.5*u,_=p*x-p*M;for(let w=0;w!==a;++w)r[w]=m*o[c+w]+y*o[h+w]+S*o[l+w]+_*o[d+w];return r}},xa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),d=1-c;for(let f=0;f!==a;++f)r[f]=o[h+f]*d+o[l+f]*c;return r}},ya=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_a=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let u=(n-e)/(s-e),M=1-u;for(let x=0;x!==a;++x)r[x]=o[h+x]*M+o[l+x]*u;return r}let f=a*2,p=t-1;for(let u=0;u!==a;++u){let M=o[h+u],x=o[l+u],m=p*f+u*2,y=d[m],S=d[m+1],_=t*f+u*2,w=c[_],b=c[_+1],g=pm(n,e,y,w,s);r[u]=ud(g,M,S,b,x)}return r}};function ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ud(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=fm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _a(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ie("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Np(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){ie("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let M=e[d+u];if(M!==e[f+u]||M!==e[p+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Ko;var Ci=class extends vn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=cr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var va=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var Sa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Be.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ar=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends vn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=cr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=h.length;d<f;d+=2){let p=h[d],u=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new wa,Ea=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var yc=new $t,Su=new W,bu=new W,Rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new W,zo=new Be,zn=new W,Cr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,zo,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,zo,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Vo,zo,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,zo,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new W,wu=new Bt,Eu=new Bt,an=class extends Cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Eu),e.subVectors(Eu,wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wc=class extends Rr{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Ir=class extends Ps{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qi=class extends Cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ec=class extends Rr{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ur=class extends Ps{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var _s=-90,Ms=1,Us=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(_s,Ms,t,e);s.layers=this.layers,this.add(s);let r=new an(_s,Ms,t,e);r.layers=this.layers,this.add(r);let o=new an(_s,Ms,t,e);o.layers=this.layers,this.add(o);let a=new an(_s,Ms,t,e);a.layers=this.layers,this.add(a);let l=new an(_s,Ms,t,e);l.layers=this.layers,this.add(l);let h=new an(_s,Ms,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,f,p),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ta=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Nr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=mm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function mm(){this._document.hidden===!1&&this.reset()}var Jc="\\[\\]\\.:\\/",gm=new RegExp("["+Jc+"]","g"),jc="[^"+Jc+"]",xm="[^"+Jc.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",jc),_m=/(WCOD+)?/.source.replace("WCOD",xm),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Sm=new RegExp("^"+ym+_m+Mm+vm+"$"),bm=["material","materials","bones","map"],Tc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Tc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var Ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function qc(i,t,e,n){let s=wm(n);switch(e){case Bc:return i*t;case Na:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case Da:return i*t*2/s.components*s.byteLength;case Oc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case La:return i*t*4/s.components*s.byteLength;case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Va:return Math.max(i,16)*Math.max(t,8)/4;case ka:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case za:case Ga:case Wa:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Xr:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wm(i){switch(i){case gn:case Fc:return{byteLength:1,components:1};case Ls:case Dc:case Ge:return{byteLength:2,components:1};case Pa:case Ua:return{byteLength:2,components:4};case Ln:case Ia:case Cn:return{byteLength:4,components:1};case Lc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tm(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,c);else{d.sort((p,u)=>p.start-u.start);let f=0;for(let p=1;p<d.length;p++){let u=d[f],M=d[p];M.start<=u.start+u.count+1?u.count=Math.max(u.count,M.start+M.count-u.start):(++f,d[f]=M)}d.length=f+1;for(let p=0,u=d.length;p<u;p++){let M=d[p];i.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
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
#endif`,wg=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,z0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,J0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,$0=`#define TOON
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
}`,tx=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Dm,batching_vertex:Lm,begin_vertex:km,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:Vm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Zm,color_fragment:Ym,color_pars_fragment:Xm,color_pars_vertex:Jm,color_vertex:jm,common:qm,defaultnormal_vertex:Qm,displacementmap_pars_vertex:Km,displacementmap_vertex:$m,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:yg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:Mg,lights_phong_fragment:vg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Dg,map_particle_pars_fragment:Lg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Og,morphcolor_vertex:Vg,morphnormal_vertex:zg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Wg,normal_fragment_maps:Zg,normal_pars_fragment:Yg,normal_pars_vertex:Xg,normal_vertex:Jg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:Kg,iridescence_pars_fragment:$g,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:y0,tonemapping_pars_fragment:_0,transmission_fragment:M0,transmission_pars_fragment:v0,uv_pars_fragment:S0,uv_pars_vertex:b0,uv_vertex:w0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:U0,depth_frag:N0,distance_vert:F0,distance_frag:D0,equirect_vert:L0,equirect_frag:k0,linedashed_vert:B0,linedashed_frag:O0,meshbasic_vert:V0,meshbasic_frag:z0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:W0,meshmatcap_frag:Z0,meshnormal_vert:Y0,meshnormal_frag:X0,meshphong_vert:J0,meshphong_frag:j0,meshphysical_vert:q0,meshphysical_frag:Q0,meshtoon_vert:K0,meshtoon_frag:$0,points_vert:tx,points_frag:ex,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Ot={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Xn={basic:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ln([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ln([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ln([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ln([Ot.points,Ot.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ln([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ln([Ot.common,Ot.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ln([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ln([Ot.sprite,Ot.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ln([Ot.common,Ot.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ln([Ot.lights,Ot.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Xn.physical={uniforms:ln([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var fl={r:0,b:0,g:0},ox=new $t,Dd=new re;Dd.set(-1,0,0,0,1,0,0,0,1);function ax(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,h,c=null,d=0,f=null;function p(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=t.get(S,_)}return S}function u(y){let S=!1,_=p(y);_===null?x(o,a):_&&_.isColor&&(x(_,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,S){let _=p(S);_&&_.isCubeTexture?(h===void 0&&(h=new se(new Re(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:es(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,b,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Dd),h.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,(c!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new Xi(2,2),new Je({name:"BackgroundMaterial",uniforms:es(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function x(y,S){y.getRGB(fl,Xc(i)),e.buffers.color.setClear(fl.r,fl.g,fl.b,S,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,x(o,a)},render:u,addToRenderList:M,dispose:m}}function lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(k,D,B,T,z){let L=!1,G=d(k,T,B,D);r!==G&&(r=G,h(r.object)),L=p(k,T,B,z),L&&u(k,T,B,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,_(k,D,B,T),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function c(k){return i.deleteVertexArray(k)}function d(k,D,B,T){let z=T.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let G=k.isInstancedMesh===!0?k.id:0,V=L[G];V===void 0&&(V={},L[G]=V);let j=V[B.id];j===void 0&&(j={},V[B.id]=j);let tt=j[z];return tt===void 0&&(tt=f(l()),j[z]=tt),tt}function f(k){let D=[],B=[],T=[];for(let z=0;z<e;z++)D[z]=0,B[z]=0,T[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:T,object:k,attributes:{},index:null}}function p(k,D,B,T){let z=r.attributes,L=D.attributes,G=0,V=B.getAttributes();for(let j in V)if(V[j].location>=0){let K=z[j],Z=L[j];if(Z===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;G++}return r.attributesNum!==G||r.index!==T}function u(k,D,B,T){let z={},L=D.attributes,G=0,V=B.getAttributes();for(let j in V)if(V[j].location>=0){let K=L[j];K===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),z[j]=Z,G++}r.attributes=z,r.attributesNum=G,r.index=T}function M(){let k=r.newAttributes;for(let D=0,B=k.length;D<B;D++)k[D]=0}function x(k){m(k,0)}function m(k,D){let B=r.newAttributes,T=r.enabledAttributes,z=r.attributeDivisors;B[k]=1,T[k]===0&&(i.enableVertexAttribArray(k),T[k]=1),z[k]!==D&&(i.vertexAttribDivisor(k,D),z[k]=D)}function y(){let k=r.newAttributes,D=r.enabledAttributes;for(let B=0,T=D.length;B<T;B++)D[B]!==k[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function S(k,D,B,T,z,L,G){G===!0?i.vertexAttribIPointer(k,D,B,z,L):i.vertexAttribPointer(k,D,B,T,z,L)}function _(k,D,B,T){M();let z=T.attributes,L=B.getAttributes(),G=D.defaultAttributeValues;for(let V in L){let j=L[V];if(j.location>=0){let tt=z[V];if(tt===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(tt=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(tt=k.instanceColor)),tt!==void 0){let K=tt.normalized,Z=tt.itemSize,Y=t.get(tt);if(Y===void 0)continue;let J=Y.buffer,F=Y.type,et=Y.bytesPerElement,pt=F===i.INT||F===i.UNSIGNED_INT||tt.gpuType===Ia;if(tt.isInterleavedBufferAttribute){let dt=tt.data,xt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Tt=tt.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let bt=0;bt<j.locationSize;bt++)m(j.location+bt,dt.meshPerAttribute);k.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let bt=0;bt<j.locationSize;bt++)x(j.location+bt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let bt=0;bt<j.locationSize;bt++)S(j.location+bt,Z/j.locationSize,F,K,xt*et,(Tt+Z/j.locationSize*bt)*et,pt)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)m(j.location+dt,tt.meshPerAttribute);k.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<j.locationSize;dt++)x(j.location+dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let dt=0;dt<j.locationSize;dt++)S(j.location+dt,Z/j.locationSize,F,K,Z*et,Z/j.locationSize*dt*et,pt)}}else if(G!==void 0){let K=G[V];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(j.location,K);break;case 3:i.vertexAttrib3fv(j.location,K);break;case 4:i.vertexAttrib4fv(j.location,K);break;default:i.vertexAttrib1fv(j.location,K)}}}}y()}function w(){I();for(let k in n){let D=n[k];for(let B in D){let T=D[B];for(let z in T){let L=T[z];for(let G in L)c(L[G].object),delete L[G];delete T[z]}}delete n[k]}}function b(k){if(n[k.id]===void 0)return;let D=n[k.id];for(let B in D){let T=D[B];for(let z in T){let L=T[z];for(let G in L)c(L[G].object),delete L[G];delete T[z]}}delete n[k.id]}function g(k){for(let D in n){let B=n[D];for(let T in B){let z=B[T];if(z[k.id]===void 0)continue;let L=z[k.id];for(let G in L)c(L[G].object),delete L[G];delete z[k.id]}}}function E(k){for(let D in n){let B=n[D],T=k.isInstancedMesh===!0?k.id:0,z=B[T];if(z!==void 0){for(let L in z){let G=z[L];for(let V in G)c(G[V].object),delete G[V];delete z[L]}delete B[T],Object.keys(B).length===0&&delete n[D]}}}function I(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function cx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let p=0;p<c;p++)f+=h[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==kn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let E=g===Ge&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==gn&&g!==Cn&&!E&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ee("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:M,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function ux(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,p){let u=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!x)r?c(null):h();else{let y=r?0:n,S=y*4,_=m.clippingState||null;l.value=_,_=c(u,f,S,p);for(let w=0;w!==S;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,p,u){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,u!==!0||x===null){let m=p+M*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,_=p;S!==M;++S,_+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,x}}var Kr=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:hi});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=dn),new Us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fd=256,dx=3,fx=20,Ld=256,kd=16,px=3,mx=new W,gx=new Ut,ml=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new se(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,u=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(gx));let x=new Us(n,s,c);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=u,t.background=M,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fd,cd(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===Ds?this._setSize(t.image.length===0?fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pd(t,!1,!1),n=Math.log2(t)-dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$i||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-px)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function pd(i,t,e){return new Kr(i,{minFilter:ui,generateMipmaps:t,type:Ge,colorSpace:hr,depthBuffer:e})}function $r(i,t,e){return new Je({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ne,blending:hi,depthTest:!1,depthWrite:!1})}function xx(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function yx(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function _x(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fx}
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
	`)}function md(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Aa||p===Ra)if(t.has(f)){let u=t.get(f).texture;return a(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let M=new Kr(u.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",h),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,u=p===Aa||p===Ra,M=p===$i||p===Ds;if(u||M){let x=e.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ml(i)),x=u?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let y=f.image;return u&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new ml(i)),x=u?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",c),x.texture):null}}}return f}function a(f,p){return p===Aa?f.mapping=$i:p===Ra&&(f.mapping=Ds),f}function l(f){let p=0,u=6;for(let M=0;M<u;M++)f[M]!==void 0&&p++;return p===u}function h(f){let p=f.target;p.removeEventListener("dispose",h);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function c(f){let p=f.target;p.removeEventListener("dispose",c);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function vx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&or("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let M=r.get(u);M&&(t.remove(M),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function h(u,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function c(u){let M=u.attributes;for(let x in M)t.update(M[x],i.ARRAY_BUFFER)}function d(u){let M=u.index,x=u.attributes.position,m=0;if(x===void 0)return;let y=M!==null?M.array.length:x.array.length/3-1,S=x.count>=65535?yr:xr,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(M!==null){let g=M.array;m=M.version;for(let E=0,I=0;E<y;E+=3){let R=g[E+0],k=g[E+1],D=g[E+2];w[I++]=R,w[I++]=k,w[I++]=k,w[I++]=D,w[I++]=D,w[I++]=R}}else{m=x.version;for(let g=0,E=0;g<y;g+=3){let I=g+0,R=g+1,k=g+2;w[E++]=I,w[E++]=R,w[E++]=R,w[E++]=k,w[E++]=k,w[E++]=I}}_.version=m;let b=r.get(u);b&&t.remove(b),r.set(u,_)}function f(u){let M=r.get(u);if(M){let x=u.index;x!==null&&M.version<x.version&&d(u)}else d(u);return r.get(u)}function p(){for(let u in s){let M=s[u].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:f,dispose:p}}function bx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function c(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let M=0;for(let x=0;x<p;x++)M+=f[x];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function wx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==d){let I=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),u===!0&&(S=2),M===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*d),g=new fr(b,_,w,d);g.type=Cn,g.needsUpdate=!0;let E=S*4;for(let R=0;R<d;R++){let k=x[R],D=m[R],B=y[R],T=_*w*4*R;for(let z=0;z<k.count;z++){let L=z*E;p===!0&&(s.fromBufferAttribute(k,z),b[T+L+0]=s.x,b[T+L+1]=s.y,b[T+L+2]=s.z,b[T+L+3]=0),u===!0&&(s.fromBufferAttribute(D,z),b[T+L+4]=s.x,b[T+L+5]=s.y,b[T+L+6]=s.z,b[T+L+7]=0),M===!0&&(s.fromBufferAttribute(B,z),b[T+L+8]=s.x,b[T+L+9]=s.y,b[T+L+10]=s.z,b[T+L+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:g,size:new Bt(_,w)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<h.length;M++)p+=h[M];let u=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tx(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,d=h.geometry,f=t.get(h,d);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Ax={[Lr]:"LINEAR_TONE_MAPPING",[kr]:"REINHARD_TONE_MAPPING",[Br]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[Vr]:"AGX_TONE_MAPPING",[zr]:"NEUTRAL_TONE_MAPPING",[Ki]:"CUSTOM_TONE_MAPPING"};function Rx(i,t,e,n,s,r){let o=new Ue(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new he;c.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let d=new Is({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(c,d),p=new qi(-1,1,1,-1,0,1),u=null,M=null,x=!1,m,y=null,S=[],_=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let g=0;g<S.length;g++){let E=S[g];E.setSize&&E.setSize(w,b)}},this.setEffects=function(w){S=w,_=S.length>0&&S[0].isRenderPass===!0;let b=o.width,g=o.height;S.length>0&&a===null&&(a=new Ue(b,g,{type:Ge,depthBuffer:!1,stencilBuffer:!1}),l=new Ue(b,g,{type:Ge,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(I=>I.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&h===null&&(h=new oi(b,g),r===!0&&(h.format=di,h.type=ts)),o.dispose(),o.depthTexture=E?h:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let I=0;I<S.length;I++){let R=S[I];R.setSize&&R.setSize(b,g),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(w,b){if(x||w.toneMapping===Zn&&S.length===0)return!1;if(y=b,b!==null){let g=b.width,E=b.height;(o.width!==g||o.height!==E)&&this.setSize(g,E)}return _===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=m,x=!0;let g=o,E=a;for(let I=0;I<S.length;I++){let R=S[I];R.enabled!==!1&&(R.render(w,E,g,b),R.needsSwap!==!1&&(g=E,E=E===a?l:a))}if(u!==w.outputColorSpace||M!==w.toneMapping){u=w.outputColorSpace,M=w.toneMapping,d.defines={},ue.getTransfer(u)===_e&&(d.defines.SRGB_TRANSFER="");let I=Ax[M];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(f,p),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Bd=new fn,Od=new oi(1,1),Vd=new wr(1),zd=new fr,Gd=new na,Hd=new br,xd=[],yd=[],_d=new Float32Array(16),Md=new Float32Array(9),vd=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xd[s];if(r===void 0&&(r=new Float32Array(s),xd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),We(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Md.set(n),i.uniformMatrix3fv(this.addr,!1,Md),We(e,n)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),We(e,n)}}function Lx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(Od):r=Bd,e.setTexture2D(t||r,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(Vd):r=Hd,e.setTextureCube(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zd,s)}function Jx(i){switch(i){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return Dx;case 5124:case 35670:return Lx;case 35667:case 35671:return kx;case 35668:case 35672:return Bx;case 35669:case 35673:return Ox;case 5125:return Vx;case 36294:return zx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Xx}}function jx(i,t){i.uniform1fv(this.addr,t)}function qx(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Kx(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function $x(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ty(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ey(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ny(i,t){i.uniform1iv(this.addr,t)}function iy(i,t){i.uniform2iv(this.addr,t)}function sy(i,t){i.uniform3iv(this.addr,t)}function ry(i,t){i.uniform4iv(this.addr,t)}function oy(i,t){i.uniform1uiv(this.addr,t)}function ay(i,t){i.uniform2uiv(this.addr,t)}function ly(i,t){i.uniform3uiv(this.addr,t)}function cy(i,t){i.uniform4uiv(this.addr,t)}function hy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yl(Od):o=Bd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function uy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gd,r[o])}function dy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yl(Vd):o=Hd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function fy(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zd,r[o])}function py(i){switch(i){case 5126:return jx;case 35664:return qx;case 35665:return Qx;case 35666:return Kx;case 35674:return $x;case 35675:return ty;case 35676:return ey;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return fy}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=py(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function Sd(i,t){i.seq.push(t),i.map[t.id]=t}function my(i,t,e){let n=i.name,s=n.length;for(Qc.lastIndex=0;;){let r=Qc.exec(n),o=Qc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Sd(e,h===void 0?new $c(a,i,t):new th(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new eh(a),Sd(e,d)),e=d}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);my(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gy=37297,xy=0;function yy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wd=new re;function _y(i){ue._getMatrix(wd,ue.workingColorSpace,i);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ur:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yy(i.getShaderSource(t),a)}else return r}function My(i,t){let e=_y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vy={[Lr]:"Linear",[kr]:"Reinhard",[Br]:"Cineon",[Or]:"ACESFilmic",[Vr]:"AgX",[zr]:"Neutral",[Ki]:"Custom"};function Sy(i,t){let e=vy[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new W;function by(){ue.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Ey(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ty(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qr(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(Ay,Ry)}function Ry(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(Cy,Iy)}function Iy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Py={[Fr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Uy(i){return Py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ny={[Ds]:"ENVMAP_MODE_REFRACTION"};function Fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Dr]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Ly(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[i.combine]||"ENVMAP_BLENDING_NONE"}function ky(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Uy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Fy(e),d=Ly(e),f=wy(e),p=Ey(r),u=s.createProgram(),M,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),x.length>0&&(x+=`
`)):(M=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),x=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,My("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=nh(o),o=Td(o,e),o=Ad(o,e),a=nh(a),a=Td(a,e),a=Ad(a,e),o=Rd(o),a=Rd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+M+o,S=m+x+a,_=bd(s,s.VERTEX_SHADER,y),w=bd(s,s.FRAGMENT_SHADER,S);s.attachShader(u,_),s.attachShader(u,w),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function b(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(u)||"",D=s.getShaderInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",T=k.trim(),z=D.trim(),L=B.trim(),G=!0,V=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,_,w);else{let j=Ed(s,_,"vertex"),tt=Ed(s,w,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+T+`
`+j+`
`+tt)}else T!==""?ee("WebGLProgram: Program Info Log:",T):(z===""||L==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:T,vertexShader:{log:z,prefix:M},fragmentShader:{log:L,prefix:x}})}s.deleteShader(_),s.deleteShader(w),g=new Bs(s,u),E=Ty(s,u)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(u,gy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=w,this}var By=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=By++,this.code=t,this.usedTimes=0}};function Oy(i){return i===Ui||i===Xr||i===Jr}function Vy(i,t,e,n,s,r){let o=new pr,a=new ih,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function u(g,E,I,R,k,D){let B=R.fog,T=k.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||z,L),V=f[g.type],j=n.precision;g.precision!==null&&(j=n.getMaxPrecision(g.precision),j!==g.precision&&ee("WebGLProgram.getParameters:",g.precision,"not supported, using",j,"instead."));let tt=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,K=tt!==void 0?tt.length:0,Z=0;T.morphAttributes.position!==void 0&&(Z=1),T.morphAttributes.normal!==void 0&&(Z=2),T.morphAttributes.color!==void 0&&(Z=3);let Y,J,F,et;if(V){let At=Xn[V];Y=At.vertexShader,J=At.fragmentShader}else{Y=g.vertexShader,J=g.fragmentShader;let At=a.getVertexShaderStage(g),qt=a.getFragmentShaderStage(g);a.update(g,At,qt),F=At.id,et=qt.id}let pt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),xt=k.isInstancedMesh===!0,Tt=k.isBatchedMesh===!0,bt=!!g.map,Nt=!!g.matcap,It=!!G,Ft=It&&G.isPMREMTexture===!0,Qt=!!g.aoMap,te=!!g.lightMap,Ht=!!g.bumpMap&&g.wireframe===!1,Kt=!!g.normalMap,st=!!g.displacementMap,Pt=!!g.emissiveMap,St=!!g.metalnessMap,zt=!!g.roughnessMap,kt=g.anisotropy>0,$=g.clearcoat>0,le=g.diffuseRoughness>0,jt=g.dispersion>0,ne=g.retroreflectivity>0,N=g.iridescence>0,Mt=g.sheen>0,ft=g.transmission>0,ot=kt&&!!g.anisotropyMap,P=$&&!!g.clearcoatMap,v=$&&!!g.clearcoatNormalMap,O=$&&!!g.clearcoatRoughnessMap,q=le&&!!g.diffuseRoughnessMap,A=N&&!!g.iridescenceMap,Q=N&&!!g.iridescenceThicknessMap,at=Mt&&!!g.sheenColorMap,X=Mt&&!!g.sheenRoughnessMap,lt=!!g.specularMap,_t=!!g.specularColorMap,C=!!g.specularIntensityMap,nt=ft&&!!g.transmissionMap,it=ft&&!!g.thicknessMap,gt=!!g.gradientMap,wt=!!g.alphaMap,Ct=g.alphaTest>0,H=!!g.alphaHash,yt=!!g.extensions,ct=Zn;g.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Rt=Ft?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Et={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:J,defines:g.defines,customVertexShaderID:F,customFragmentShaderID:et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:j,batching:Tt,batchingColor:Tt&&k._colorsTexture!==null,instancing:xt,instancingColor:xt&&k.instanceColor!==null,instancingMorph:xt&&k.morphTexture!==null,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:bt,matcap:Nt,envMap:It,envMapMode:It&&G.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Rt.length-1:null,envMapSize:Ft?Rt[0].width:null,aoMap:Qt,lightMap:te,bumpMap:Ht,normalMap:Kt,displacementMap:st,emissiveMap:Pt,normalMapObjectSpace:Kt&&g.normalMapType===Qu,normalMapTangentSpace:Kt&&g.normalMapType===ks,packedNormalMap:Kt&&g.normalMapType===ks&&Oy(g.normalMap.format),metalnessMap:St,roughnessMap:zt,anisotropy:kt,anisotropyMap:ot,clearcoat:$,clearcoatMap:P,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:le,diffuseRoughnessMap:q,dispersion:jt,retroreflection:ne,iridescence:N,iridescenceMap:A,iridescenceThicknessMap:Q,sheen:Mt,sheenColorMap:at,sheenRoughnessMap:X,specularMap:lt,specularColorMap:_t,specularIntensityMap:C,transmission:ft,transmissionMap:nt,thicknessMap:it,gradientMap:gt,opaque:g.transparent===!1&&g.blending===Fs&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ct,alphaHash:H,combine:g.combine,mapUv:bt&&p(g.map.channel),aoMapUv:Qt&&p(g.aoMap.channel),lightMapUv:te&&p(g.lightMap.channel),bumpMapUv:Ht&&p(g.bumpMap.channel),normalMapUv:Kt&&p(g.normalMap.channel),displacementMapUv:st&&p(g.displacementMap.channel),emissiveMapUv:Pt&&p(g.emissiveMap.channel),metalnessMapUv:St&&p(g.metalnessMap.channel),roughnessMapUv:zt&&p(g.roughnessMap.channel),anisotropyMapUv:ot&&p(g.anisotropyMap.channel),clearcoatMapUv:P&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:A&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(g.sheenRoughnessMap.channel),specularMapUv:lt&&p(g.specularMap.channel),specularColorMapUv:_t&&p(g.specularColorMap.channel),specularIntensityMapUv:C&&p(g.specularIntensityMap.channel),transmissionMapUv:nt&&p(g.transmissionMap.channel),thicknessMapUv:it&&p(g.thicknessMap.channel),alphaMapUv:wt&&p(g.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Kt||kt),vertexNormals:!!T.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!T.attributes.uv&&(bt||wt),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||T.attributes.normal===void 0&&Kt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Z,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:bt&&g.map.isVideoTexture===!0&&ue.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&ue.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===Ne,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:yt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&g.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function M(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)E.push(I),E.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(x(E,g),m(E,g),E.push(i.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function x(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function m(g,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let E=f[g.type],I;if(E){let R=Xn[E];I=pi.clone(R.uniforms)}else I=g.uniforms;return I}function S(g,E){let I=c.get(E);return I!==void 0?++I.usedTimes:(I=new ky(i,E,g,s),h.push(I),c.set(E,I)),I}function _(g){if(--g.usedTimes===0){let E=h.indexOf(g);h[E]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function b(){a.dispose()}return{getParameters:u,getProgramCacheKey:M,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:h,dispose:b}}function zy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Id(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,u,M,x,m){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:u,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:x,group:m},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=u,y.materialVariant=o(f),y.groupOrder=M,y.renderOrder=f.renderOrder,y.z=x,y.group=m),t++,y}function l(f,p,u,M,x,m,y){y.reversedDepth===!0&&(x=-x);let S=a(f,p,u,M,x,m);u.transmission>0?n.push(S):u.transparent===!0?s.push(S):e.push(S)}function h(f,p,u,M,x,m){let y=a(f,p,u,M,x,m);u.transmission>0?n.unshift(y):u.transparent===!0?s.unshift(y):e.unshift(y)}function c(f,p){e.length>1&&e.sort(f||Gy),n.length>1&&n.sort(p||Id),s.length>1&&s.sort(p||Id)}function d(){for(let f=t,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function Hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pd,i.set(n,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Ut};break;case"SpotLight":e={position:new W,direction:new W,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yy=0;function Xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jy(i){let t=new Wy,e=Zy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new $t,o=new $t;function a(h){let c=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,u=0,M=0,x=0,m=0,y=0,S=0,_=0,w=0,b=0,g=0,E=0,I=0,R=0;h.sort(Xy);for(let D=0,B=h.length;D<B;D++){let T=h[D],z=T.color,L=T.intensity,G=T.distance,V=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ui?V=T.shadow.map.texture:V=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)c+=z.r*L,d+=z.g*L,f+=z.b*L;else if(T.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(T.sh.coefficients[j],L);R++}else if(T.isSunLight){let j=t.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let tt=T.shadow,K=e.get(T);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[u]=K,n.sunShadowMap[u]=V;let Z=tt.getViewportCount();for(let Y=0;Y<Z;Y++)n.sunShadowMatrix[M+Y]=tt.getMatrix(Y),n.sunShadowCascade[M+Y]=tt._cascadeData[Y];M+=Z,u++}n.sun[p]=j,p++}else if(T.isDirectionalLight){let j=t.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let tt=T.shadow,K=e.get(T);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.directionalShadow[x]=K,n.directionalShadowMap[x]=V,n.directionalShadowMatrix[x]=T.shadow.matrix,w++}n.directional[x]=j,x++}else if(T.isSpotLight){let j=t.get(T);j.position.setFromMatrixPosition(T.matrixWorld),j.color.copy(z).multiplyScalar(L),j.distance=G,j.coneCos=Math.cos(T.angle),j.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),j.decay=T.decay,n.spot[y]=j;let tt=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,tt.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[y]=tt.matrix,T.castShadow){let K=e.get(T);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=V,g++}y++}else if(T.isRectAreaLight){let j=t.get(T);j.color.copy(z).multiplyScalar(L),j.halfWidth.set(T.width*.5,0,0),j.halfHeight.set(0,T.height*.5,0),n.rectArea[S]=j,S++}else if(T.isPointLight){let j=t.get(T);if(j.color.copy(T.color).multiplyScalar(T.intensity),j.distance=T.distance,j.decay=T.decay,T.castShadow){let tt=T.shadow,K=e.get(T);K.shadowIntensity=tt.intensity,K.shadowBias=tt.bias,K.shadowNormalBias=tt.normalBias,K.shadowRadius=tt.radius,K.shadowMapSize=tt.mapSize,K.shadowCameraNear=tt.camera.near,K.shadowCameraFar=tt.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=T.shadow.matrix,b++}n.point[m]=j,m++}else if(T.isHemisphereLight){let j=t.get(T);j.skyColor.copy(T.color).multiplyScalar(L),j.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[_]=j,_++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;let k=n.hash;(k.sunLength!==p||k.directionalLength!==x||k.pointLength!==m||k.spotLength!==y||k.rectAreaLength!==S||k.hemiLength!==_||k.numSunShadows!==u||k.numDirectionalShadows!==w||k.numPointShadows!==b||k.numSpotShadows!==g||k.numSpotMaps!==E||k.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=x,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,k.sunLength=p,k.directionalLength=x,k.pointLength=m,k.spotLength=y,k.rectAreaLength=S,k.hemiLength=_,k.numSunShadows=u,k.numDirectionalShadows=w,k.numPointShadows=b,k.numSpotShadows=g,k.numSpotMaps=E,k.numLightProbes=R,n.version=Yy++)}function l(h,c){let d=0,f=0,p=0,u=0,M=0,x=0,m=c.matrixWorldInverse;for(let y=0,S=h.length;y<S;y++){let _=h[y];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(_.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isRectAreaLight){let w=n.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let w=n.hemi[x];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Ud(i){let t=new Jy(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function jy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ud(i),t.set(s,[a])):r>=o.length?(a=new Ud(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,Ky=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],$y=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Nd=new $t,qr=new W,Kc=new W;function t_(i,t,e){let n=new Ei,s=new Bt,r=new Bt,o=new Ae,a=new pa,l=new ma,h={},c=e.maxTextureSize,d={[Pi]:Ne,[Ne]:Pi,[ye]:ye},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:qy,fragmentShader:Qy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let u=new he;u.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new se(u,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let m=this.type;this.render=function(b,g,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Ru&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&g.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(z=>z.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,z=b.length;T<z;T++){let L=b[T],G=L.shadow;if(G===void 0){ee("WebGLShadowMap:",L,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let V=G.getFrameExtents();s.multiply(V),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/V.x),s.x=r.x*V.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/V.y),s.y=r.y*V.y,G.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=j,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ns){if(L.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ue(s.x,s.y,{format:Ui,type:Ge,minFilter:dn,magFilter:dn,generateMipmaps:!1}),G.map.texture.name=L.name+".shadowMap",G.map.depthTexture=new oi(s.x,s.y,Cn),G.map.depthTexture.name=L.name+".shadowMapDepth",G.map.depthTexture.format=ri,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ke,G.map.depthTexture.magFilter=ke}else L.isPointLight?(G.map=new Kr(s.x),G.map.depthTexture=new wr(s.x,Ln)):(G.map=new Ue(s.x,s.y),G.map.depthTexture=new oi(s.x,s.y,Ln)),G.map.depthTexture.name=L.name+".shadowMap",G.map.depthTexture.format=ri,this.type===Fr?(G.map.depthTexture.compareFunction=j?zc:Vc,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ke,G.map.depthTexture.magFilter=ke);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();L.isPointLight!==!0&&G.updateMatrices(L,E);let K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Z=0;Z<tt;Z++){let Y=G.getCamera(Z);if(L.isPointLight){let J=G.camera,F=G.matrix,et=L.distance||J.far;et!==J.far&&(J.far=et,J.updateProjectionMatrix()),qr.setFromMatrixPosition(L.matrixWorld),J.position.copy(qr),Kc.copy(J.position),Kc.add(Ky[Z]),J.up.copy($y[Z]),J.lookAt(Kc),J.updateMatrixWorld(),F.makeTranslation(-qr.x,-qr.y,-qr.z),Nd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Nd,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(G.map),i.clear());let J=G.getViewport(Z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=G.getFrustum(Z),_(g,E,Y,L,K,this.type)}G.isPointLightShadow!==!0&&this.type===Ns&&y(G,E),G.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(I,R,k)};function y(b,g){let E=t.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ue(s.x,s.y,{format:Ui,type:Ge}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,E,f,M,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,E,p,M,null)}function S(b,g,E,I){let R=null,k=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)R=k;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=R.uuid,B=g.uuid,T=h[D];T===void 0&&(T={},h[D]=T);let z=T[B];z===void 0&&(z=R.clone(),T[B]=z,g.addEventListener("dispose",w)),R=z}if(R.visible=g.visible,R.wireframe=g.wireframe,I===Ns?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=E}return R}function _(b,g,E,I,R,k){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===Ns)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let T=t.update(b),z=b.material;if(Array.isArray(z)){let L=T.groups;for(let G=0,V=L.length;G<V;G++){let j=L[G],tt=z[j.materialIndex];if(tt&&tt.visible){let K=S(b,tt,I,k);b.onBeforeShadow(i,b,g,E,T,K,j),i.renderBufferDirect(E,null,T,K,b,j),b.onAfterShadow(i,b,g,E,T,K,j)}}}else if(z.visible){let L=S(b,z,I,k);b.onBeforeShadow(i,b,g,E,T,L,null),i.renderBufferDirect(E,null,T,L,b,null),b.onAfterShadow(i,b,g,E,T,L,null)}}let B=b.children;for(let T=0,z=B.length;T<z;T++)_(B[T],g,E,I,R,k)}function w(b){b.target.removeEventListener("dispose",w);for(let E in h){let I=h[E],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function e_(i,t){function e(){let C=!1,nt=new Ae,it=null,gt=new Ae(0,0,0,0);return{setMask:function(wt){it!==wt&&!C&&(i.colorMask(wt,wt,wt,wt),it=wt)},setLocked:function(wt){C=wt},setClear:function(wt,Ct,H,yt,ct){ct===!0&&(wt*=yt,Ct*=yt,H*=yt),nt.set(wt,Ct,H,yt),gt.equals(nt)===!1&&(i.clearColor(wt,Ct,H,yt),gt.copy(nt))},reset:function(){C=!1,it=null,gt.set(-1,0,0,0)}}}function n(){let C=!1,nt=!1,it=null,gt=null,wt=null;return{setReversed:function(Ct){if(nt!==Ct){let H=t.get("EXT_clip_control");Ct?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),nt=Ct;let yt=wt;wt=null,this.setClear(yt)}},getReversed:function(){return nt},setTest:function(Ct){Ct?dt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Ct){it!==Ct&&!C&&(i.depthMask(Ct),it=Ct)},setFunc:function(Ct){if(nt&&(Ct=ld[Ct]),gt!==Ct){switch(Ct){case Wo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Ct}},setLocked:function(Ct){C=Ct},setClear:function(Ct){wt!==Ct&&(wt=Ct,nt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){C=!1,it=null,gt=null,wt=null,nt=!1}}}function s(){let C=!1,nt=null,it=null,gt=null,wt=null,Ct=null,H=null,yt=null,ct=null;return{setTest:function(Rt){C||(Rt?dt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Rt){nt!==Rt&&!C&&(i.stencilMask(Rt),nt=Rt)},setFunc:function(Rt,Et,At){(it!==Rt||gt!==Et||wt!==At)&&(i.stencilFunc(Rt,Et,At),it=Rt,gt=Et,wt=At)},setOp:function(Rt,Et,At){(Ct!==Rt||H!==Et||yt!==At)&&(i.stencilOp(Rt,Et,At),Ct=Rt,H=Et,yt=At)},setLocked:function(Rt){C=Rt},setClear:function(Rt){ct!==Rt&&(i.clearStencil(Rt),ct=Rt)},reset:function(){C=!1,nt=null,it=null,gt=null,wt=null,Ct=null,H=null,yt=null,ct=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},d={},f={},p=new WeakMap,u=[],M=null,x=!1,m=null,y=null,S=null,_=null,w=null,b=null,g=null,E=new Ut(0,0,0),I=0,R=!1,k=null,D=null,B=null,T=null,z=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=V>=2);let tt=null,K={},Z=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),J=new Ae().fromArray(Z),F=new Ae().fromArray(Y);function et(C,nt,it,gt){let wt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(C,Ct),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let H=0;H<it;H++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(nt+H,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Ct}let pt={};pt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ss),Ht(!1),Kt(Rc),dt(i.CULL_FACE),Qt(hi);function dt(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function xt(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}function Tt(C,nt){return f[C]!==nt?(i.bindFramebuffer(C,nt),f[C]=nt,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function bt(C,nt){let it=u,gt=!1;if(C){it=p.get(nt),it===void 0&&(it=[],p.set(nt,it));let wt=C.textures;if(it.length!==wt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,H=wt.length;Ct<H;Ct++)it[Ct]=i.COLOR_ATTACHMENT0+Ct;it.length=wt.length,gt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,gt=!0);gt&&i.drawBuffers(it)}function Nt(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let It={[Qi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};It[Uu]=i.MIN,It[Nu]=i.MAX;let Ft={[Fu]:i.ZERO,[Du]:i.ONE,[Lu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(C,nt,it,gt,wt,Ct,H,yt,ct,Rt){if(C===hi){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),C!==Cu){if(C!==m||Rt!==R){if((y!==Qi||w!==Qi)&&(i.blendEquation(i.FUNC_ADD),y=Qi,w=Qi),Rt)switch(C){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",C);break}else switch(C){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",C);break}S=null,_=null,b=null,g=null,E.set(0,0,0),I=0,m=C,R=Rt}return}wt=wt||nt,Ct=Ct||it,H=H||gt,(nt!==y||wt!==w)&&(i.blendEquationSeparate(It[nt],It[wt]),y=nt,w=wt),(it!==S||gt!==_||Ct!==b||H!==g)&&(i.blendFuncSeparate(Ft[it],Ft[gt],Ft[Ct],Ft[H]),S=it,_=gt,b=Ct,g=H),(yt.equals(E)===!1||ct!==I)&&(i.blendColor(yt.r,yt.g,yt.b,ct),E.copy(yt),I=ct),m=C,R=!1}function te(C,nt){C.side===ye?xt(i.CULL_FACE):dt(i.CULL_FACE);let it=C.side===Ne;nt&&(it=!it),Ht(it),C.blending===Fs&&C.transparent===!1?Qt(hi):Qt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let gt=C.stencilWrite;a.setTest(gt),gt&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Pt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(C){k!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),k=C)}function Kt(C){C!==Tu?(dt(i.CULL_FACE),C!==D&&(C===Rc?i.cullFace(i.BACK):C===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),D=C}function st(C){C!==B&&(G&&i.lineWidth(C),B=C)}function Pt(C,nt,it){C?(dt(i.POLYGON_OFFSET_FILL),(T!==nt||z!==it)&&(T=nt,z=it,o.getReversed()&&(nt=-nt,it=-it),i.polygonOffset(nt,it))):xt(i.POLYGON_OFFSET_FILL)}function St(C){C?dt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function zt(C){C===void 0&&(C=i.TEXTURE0+L-1),tt!==C&&(i.activeTexture(C),tt=C)}function kt(C,nt,it){it===void 0&&(tt===null?it=i.TEXTURE0+L-1:it=tt);let gt=K[it];gt===void 0&&(gt={type:void 0,texture:void 0},K[it]=gt),(gt.type!==C||gt.texture!==nt)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(C,nt||pt[C]),gt.type=C,gt.texture=nt)}function $(){let C=K[tt];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(C){ie("WebGLState:",C)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(C){ie("WebGLState:",C)}}function ne(){try{i.texSubImage2D(...arguments)}catch(C){ie("WebGLState:",C)}}function N(){try{i.texSubImage3D(...arguments)}catch(C){ie("WebGLState:",C)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){ie("WebGLState:",C)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(C){ie("WebGLState:",C)}}function ot(){try{i.texStorage2D(...arguments)}catch(C){ie("WebGLState:",C)}}function P(){try{i.texStorage3D(...arguments)}catch(C){ie("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){ie("WebGLState:",C)}}function O(){try{i.texImage3D(...arguments)}catch(C){ie("WebGLState:",C)}}function q(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function A(C,nt){d[C]!==nt&&(i.pixelStorei(C,nt),d[C]=nt)}function Q(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function at(C){F.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),F.copy(C))}function X(C,nt){let it=h.get(nt);it===void 0&&(it=new WeakMap,h.set(nt,it));let gt=it.get(C);gt===void 0&&(gt=i.getUniformBlockIndex(nt,C.name),i.uniformBlockBinding(nt,gt,gt),it.set(C,gt))}function lt(C,nt,it){let wt=h.get(nt).get(C);l[wt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,it),l[wt]=it)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},tt=null,K={},f={},l={},p=new WeakMap,u=[],M=null,x=!1,m=null,y=null,S=null,_=null,w=null,b=null,g=null,E=new Ut(0,0,0),I=0,R=!1,k=null,D=null,B=null,T=null,z=null,J.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:xt,bindFramebuffer:Tt,drawBuffers:bt,useProgram:Nt,setBlending:Qt,setMaterial:te,setFlipSided:Ht,setCullFace:Kt,setLineWidth:st,setPolygonOffset:Pt,setScissorTest:St,activeTexture:zt,bindTexture:kt,unbindTexture:$,compressedTexImage2D:le,compressedTexImage3D:jt,texImage2D:v,texImage3D:O,pixelStorei:A,getParameter:q,updateUBOMapping:X,uniformBlockBinding:lt,texStorage2D:ot,texStorage3D:P,texSubImage2D:ne,texSubImage3D:N,compressedTexSubImage2D:Mt,compressedTexSubImage3D:ft,scissor:Q,viewport:at,reset:_t}}function n_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Bt,c=new WeakMap,d=new Set,f,p=new WeakMap,u=new Set,M=new FinalizationRegistry(P=>u.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,v){return x?new OffscreenCanvas(P,v):dr("canvas")}function y(P,v,O){let q=1,A=ot(P);if((A.width>O||A.height>O)&&(q=O/Math.max(A.width,A.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(q*A.width),at=Math.floor(q*A.height);f===void 0&&(f=m(Q,at));let X=v?m(Q,at):f;return X.width=Q,X.height=at,X.getContext("2d").drawImage(P,0,0,Q,at),ee("WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Q+"x"+at+")."),X}else return"data"in P&&ee("WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),P;return P}function S(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,v,O,q,A,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at;q&&(at=t.get("EXT_texture_norm16"),at||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=v;if(v===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8),O===i.UNSIGNED_SHORT&&at&&(X=at.R16_EXT),O===i.SHORT&&at&&(X=at.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),v===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8),O===i.UNSIGNED_SHORT&&at&&(X=at.RG16_EXT),O===i.SHORT&&at&&(X=at.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&at&&(X=at.RGB16_EXT),O===i.SHORT&&at&&(X=at.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let lt=Q?ur:ue.getTransfer(A);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=lt===_e?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&at&&(X=at.RGBA16_EXT),O===i.SHORT&&at&&(X=at.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function g(P,v){let O;return P?v===null||v===Ln||v===ts?O=i.DEPTH24_STENCIL8:v===Cn?O=i.DEPTH32F_STENCIL8:v===Ls&&(O=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ln||v===ts?O=i.DEPTH_COMPONENT24:v===Cn?O=i.DEPTH_COMPONENT32F:v===Ls&&(O=i.DEPTH_COMPONENT16),O}function E(P,v){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function I(P){let v=new WeakRef(P);n.get(P).__ref=v,u.add(v),M.register(P,v,v)}function R(P){let v=n.get(P).__ref;v!==void 0&&(u.delete(v),M.unregister(v))}function k(P){B(P.target)}function D(P){T(P.target)}function B(P){P.removeEventListener("dispose",k),R(P),L(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function T(P){P.removeEventListener("dispose",D),R(P),V(P)}function z(){for(let P of u){let v=P.deref();v!==void 0&&(v.isRenderTarget===!0?T(v):B(v))}u.clear(),d.clear()}function L(P){let v=n.get(P);if(v.__webglInit===void 0)return;let O=P.source,q=p.get(O);if(q){let A=q[v.__cacheKey];A.usedTimes--,A.usedTimes===0&&G(P),Object.keys(q).length===0&&p.delete(O)}n.remove(P)}function G(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let O=P.source,q=p.get(O);delete q[v.__cacheKey],o.memory.textures--}function V(P){let v=n.get(P);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=P.depthTexture;if(O&&O.renderTarget===P&&B(O),P.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(v.__webglFramebuffer[A]))for(let Q=0;Q<v.__webglFramebuffer[A].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[A][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[A]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[A])}else{if(Array.isArray(v.__webglFramebuffer))for(let A=0;A<v.__webglFramebuffer.length;A++)i.deleteFramebuffer(v.__webglFramebuffer[A]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let A=0;A<v.__webglColorRenderbuffer.length;A++)v.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[A]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let q=P.textures;for(let A=0,Q=q.length;A<Q;A++){let at=n.get(q[A]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(q[A])}n.remove(P)}let j=0;function tt(){j=0}function K(){return j}function Z(P){j=P}function Y(){let P=j;return P>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function J(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.mipmapsAutoUpdate),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function F(P,v){let O=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){let q=P.image;if(q===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{te(O,P,v);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function et(P,v){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){te(O,P,v);return}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function pt(P,v){let O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){te(O,P,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function dt(P,v){let O=n.get(P);if(P.version>0&&O.__version!==P.version){Ht(O,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let xt={[bs]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},Tt={[ke]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},bt={[$u]:i.NEVER,[Gc]:i.ALWAYS,[td]:i.LESS,[Vc]:i.LEQUAL,[ed]:i.EQUAL,[zc]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Nt(P,v){if(v.type===Cn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===Ca||v.magFilter===Gr||v.magFilter===ui||v.minFilter===dn||v.minFilter===Ca||v.minFilter===Gr||v.minFilter===ui)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,xt[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,xt[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,xt[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Tt[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Tt[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ke||v.minFilter!==Gr&&v.minFilter!==ui||v.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function It(P,v){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",k),I(v));let q=v.source,A=p.get(q);A===void 0&&(A={},p.set(q,A));let Q=J(v);if(Q!==P.__cacheKey){A[Q]===void 0&&(A[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),A[Q].usedTimes++;let at=A[P.__cacheKey];at!==void 0&&(A[P.__cacheKey].usedTimes--,at.usedTimes===0&&G(v)),P.__cacheKey=Q,P.__webglTexture=A[Q].texture}return O}function Ft(P,v,O){return Math.floor(Math.floor(P/O)/v)}function Qt(P,v,O,q){let Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,q,v.data);else{Q.sort((C,nt)=>C.start-nt.start);let at=0;for(let C=1;C<Q.length;C++){let nt=Q[at],it=Q[C],gt=nt.start+nt.count,wt=Ft(it.start,v.width,4),Ct=Ft(nt.start,v.width,4);it.start<=gt+1&&wt===Ct&&Ft(it.start+it.count-1,v.width,4)===wt?nt.count=Math.max(nt.count,it.start+it.count-nt.start):(++at,Q[at]=it)}Q.length=at+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,nt=Q.length;C<nt;C++){let it=Q[C],gt=Math.floor(it.start/4),wt=Math.ceil(it.count/4),Ct=gt%v.width,H=Math.floor(gt/v.width),yt=wt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Ct,H,yt,ct,O,q,v.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function te(P,v,O){let q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=i.TEXTURE_3D);let A=It(P,v),Q=v.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+O);let at=n.get(Q);if(Q.version!==at.__version||A===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ct=ue.getPrimaries(ue.workingColorSpace),Rt=v.colorSpace===fi?null:ue.getPrimaries(v.colorSpace),Et=v.colorSpace===fi||ct===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let lt=y(v.image,!1,s.maxTextureSize);lt=ft(v,lt);let _t=r.convert(v.format,v.colorSpace),C=r.convert(v.type),nt=b(v.internalFormat,_t,C,v.normalized,v.colorSpace,v.isVideoTexture);Nt(q,v);let it,gt=v.mipmaps,wt=v.isVideoTexture!==!0,Ct=at.__version===void 0||A===!0,H=Q.dataReady,yt=E(v,lt);if(v.isDepthTexture)nt=g(v.format===di,v.type),Ct&&(wt?e.texStorage2D(i.TEXTURE_2D,1,nt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,nt,lt.width,lt.height,0,_t,C,null));else if(v.isDataTexture)if(gt.length>0){wt&&Ct&&e.texStorage2D(i.TEXTURE_2D,yt,nt,gt[0].width,gt[0].height);for(let ct=0,Rt=gt.length;ct<Rt;ct++)it=gt[ct],wt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,_t,C,it.data):e.texImage2D(i.TEXTURE_2D,ct,nt,it.width,it.height,0,_t,C,it.data);v.generateMipmaps=!1}else wt?(Ct&&e.texStorage2D(i.TEXTURE_2D,yt,nt,lt.width,lt.height),H&&Qt(v,lt,_t,C)):e.texImage2D(i.TEXTURE_2D,0,nt,lt.width,lt.height,0,_t,C,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){wt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,nt,gt[0].width,gt[0].height,lt.depth);for(let ct=0,Rt=gt.length;ct<Rt;ct++)if(it=gt[ct],v.format!==kn)if(_t!==null)if(wt){if(H)if(v.layerUpdates.size>0){let Et=qc(it.width,it.height,v.format,v.type);for(let At of v.layerUpdates){let qt=it.data.subarray(At*Et/it.data.BYTES_PER_ELEMENT,(At+1)*Et/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,it.width,it.height,1,_t,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,lt.depth,_t,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,nt,it.width,it.height,lt.depth,0,it.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,it.width,it.height,lt.depth,_t,C,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,nt,it.width,it.height,lt.depth,0,_t,C,it.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{wt&&Ct&&e.texStorage2D(i.TEXTURE_2D,yt,nt,gt[0].width,gt[0].height);for(let ct=0,Rt=gt.length;ct<Rt;ct++)it=gt[ct],v.format!==kn?_t!==null?wt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,_t,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,nt,it.width,it.height,0,it.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,it.width,it.height,_t,C,it.data):e.texImage2D(i.TEXTURE_2D,ct,nt,it.width,it.height,0,_t,C,it.data)}else if(v.isDataArrayTexture)if(wt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,nt,lt.width,lt.height,lt.depth),H)if(v.layerUpdates.size>0){let ct=qc(lt.width,lt.height,v.format,v.type);for(let Rt of v.layerUpdates){let Et=lt.data.subarray(Rt*ct/lt.data.BYTES_PER_ELEMENT,(Rt+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Rt,lt.width,lt.height,1,_t,C,Et)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,_t,C,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,lt.width,lt.height,lt.depth,0,_t,C,lt.data);else if(v.isData3DTexture)wt?(Ct&&e.texStorage3D(i.TEXTURE_3D,yt,nt,lt.width,lt.height,lt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,_t,C,lt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,lt.width,lt.height,lt.depth,0,_t,C,lt.data);else if(v.isFramebufferTexture){if(Ct)if(wt)e.texStorage2D(i.TEXTURE_2D,yt,nt,lt.width,lt.height);else{let ct=lt.width,Rt=lt.height;for(let Et=0;Et<yt;Et++)e.texImage2D(i.TEXTURE_2D,Et,nt,ct,Rt,0,_t,C,null),ct>>=1,Rt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),lt.parentNode!==ct){ct.appendChild(lt),d.add(v),ct.onpaint=Rt=>{let Et=Rt.changedElements;for(let At of d)Et.includes(At.image)&&(At.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let Et=i.RGBA,At=i.RGBA,qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Et,At,qt,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(wt&&Ct){let ct=ot(gt[0]);e.texStorage2D(i.TEXTURE_2D,yt,nt,ct.width,ct.height)}for(let ct=0,Rt=gt.length;ct<Rt;ct++)it=gt[ct],wt?H&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t,C,it):e.texImage2D(i.TEXTURE_2D,ct,nt,_t,C,it);v.generateMipmaps=!1}else if(wt){if(Ct){let ct=ot(lt);e.texStorage2D(i.TEXTURE_2D,yt,nt,ct.width,ct.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,C,lt)}else e.texImage2D(i.TEXTURE_2D,0,nt,_t,C,lt);S(v)&&v.mipmapsAutoUpdate===!0&&_(q),at.__version=Q.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Ht(P,v,O){if(v.image.length!==6)return;let q=It(P,v),A=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);let Q=n.get(A);if(A.version!==Q.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let at=ue.getPrimaries(ue.workingColorSpace),X=v.colorSpace===fi?null:ue.getPrimaries(v.colorSpace),lt=v.colorSpace===fi||at===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let _t=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,nt=[];for(let At=0;At<6;At++)!_t&&!C?nt[At]=y(v.image[At],!0,s.maxCubemapSize):nt[At]=C?v.image[At].image:v.image[At],nt[At]=ft(v,nt[At]);let it=nt[0],gt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),Ct=b(v.internalFormat,gt,wt,v.normalized,v.colorSpace),H=v.isVideoTexture!==!0,yt=Q.__version===void 0||q===!0,ct=A.dataReady,Rt=E(v,it);Nt(i.TEXTURE_CUBE_MAP,v);let Et;if(v.isDepthTexture){if(Ct=g(v.format===di,v.type),yt)if(H)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,it.width,it.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ct,it.width,it.height,0,gt,wt,null)}else if(_t){H&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Ct,it.width,it.height);for(let At=0;At<6;At++){Et=nt[At].mipmaps;for(let qt=0;qt<Et.length;qt++){let Pe=Et[qt];v.format!==kn?gt!==null?H?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,0,0,Pe.width,Pe.height,gt,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,Ct,Pe.width,Pe.height,0,Pe.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,0,0,Pe.width,Pe.height,gt,wt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt,Ct,Pe.width,Pe.height,0,gt,wt,Pe.data)}}}else{if(Et=v.mipmaps,H&&yt){Et.length>0&&Rt++;let At=ot(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Ct,At.width,At.height)}for(let At=0;At<6;At++)if(C){H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,nt[At].width,nt[At].height,gt,wt,nt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ct,nt[At].width,nt[At].height,0,gt,wt,nt[At].data);for(let qt=0;qt<Et.length;qt++){let xi=Et[qt].image[At].image;H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,0,0,xi.width,xi.height,gt,wt,xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,Ct,xi.width,xi.height,0,gt,wt,xi.data)}}else{H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,gt,wt,nt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ct,gt,wt,nt[At]);for(let qt=0;qt<Et.length;qt++){let Pe=Et[qt];H?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,0,0,gt,wt,Pe.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,qt+1,Ct,gt,wt,Pe.image[At])}}}S(v)&&v.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Q.__version=A.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Kt(P,v,O,q,A,Q){let at=r.convert(O.format,O.colorSpace),X=r.convert(O.type),lt=b(O.internalFormat,at,X,O.normalized,O.colorSpace),_t=n.get(v),C=n.get(O);if(C.__renderTarget=v,!_t.__hasExternalTextures){let nt=Math.max(1,v.width>>Q),it=Math.max(1,v.height>>Q);A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?e.texImage3D(A,Q,lt,nt,it,v.depth,0,at,X,null):e.texImage2D(A,Q,lt,nt,it,0,at,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,A,C.__webglTexture,0,ne(v)):(A===i.TEXTURE_2D||A>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&A<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,A,C.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let q=v.depthTexture,A=q&&q.isDepthTexture?q.type:null,Q=g(v.stencilBuffer,A),at=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),Q,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),Q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,P)}else{let q=v.textures;for(let A=0;A<q.length;A++){let Q=q[A],at=r.convert(Q.format,Q.colorSpace),X=r.convert(Q.type),lt=b(Q.internalFormat,at,X,Q.normalized,Q.colorSpace);N(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),lt,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,v,O){let q=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let A=n.get(v.depthTexture);A.__renderTarget=v;let Q=q?v.depthTexture.image[0]:v.depthTexture.image;(!A.__webglTexture||Q.width!==v.width||Q.height!==v.height)&&(Q.width=v.width,Q.height=v.height,v.depthTexture.needsUpdate=!0),q?dt(v.depthTexture,0):F(v.depthTexture,0);let at=A.__webglTexture,X=ne(v),lt=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,_t=v.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ri)N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,lt,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,_t,lt,at,0);else if(v.depthTexture.format===di)N(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,lt,at,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,_t,lt,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(P){let v=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let A=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",A)};q.addEventListener("dispose",A),v.__depthDisposeCallback=A}v.__boundDepthTexture=q}if(P.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let q=0;q<6;q++)Pt(v.__webglFramebuffer[q],P,q);else P.texture.mipmaps.length>0?Pt(v.__webglFramebuffer[0],P,0):Pt(v.__webglFramebuffer,P,0);else if(O){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=i.createRenderbuffer(),st(v.__webglDepthbuffer[q],P,!1);else{let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,Q)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),st(v.__webglDepthbuffer,P,!1);else{let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,A,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(P,v,O){let q=n.get(P);v!==void 0&&Kt(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&St(P)}function kt(P){let v=P.texture,O=n.get(P),q=n.get(v);P.addEventListener("dispose",D),I(P);let A=P.textures,Q=P.isWebGLCubeRenderTarget===!0,at=A.length>1;if(at||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=v.version,o.memory.textures++),Q){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(v.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let lt=0;lt<v.mipmaps.length;lt++)O.__webglFramebuffer[X][lt]=i.createFramebuffer()}else O.__webglFramebuffer[X]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<v.mipmaps.length;X++)O.__webglFramebuffer[X]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(at)for(let X=0,lt=A.length;X<lt;X++){let _t=n.get(A[X]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&N(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<A.length;X++){let lt=A[X];O.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let _t=r.convert(lt.format,lt.colorSpace),C=r.convert(lt.type),nt=b(lt.internalFormat,_t,C,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),it=ne(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,O.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),st(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,v);for(let X=0;X<6;X++)if(v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Kt(O.__webglFramebuffer[X][lt],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,lt);else Kt(O.__webglFramebuffer[X],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(v)?_(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(at){for(let X=0,lt=A.length;X<lt;X++){let _t=A[X],C=n.get(_t),nt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,C.__webglTexture),Nt(nt,_t),Kt(O.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+X,nt,0),S(_t)&&_(nt)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,q.__webglTexture),Nt(X,v),v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Kt(O.__webglFramebuffer[lt],P,v,i.COLOR_ATTACHMENT0,X,lt);else Kt(O.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,X,0);S(v)?_(X):v.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&St(P)}function $(P){let v=P.textures;for(let O=0,q=v.length;O<q;O++){let A=v[O];if(S(A)&&A.mipmapsAutoUpdate===!0){let Q=w(P),at=n.get(A).__webglTexture;e.bindTexture(Q,at),_(Q),e.unbindTexture()}}}let le=[];function jt(P){if(P.samples>0){if(N(P)===!1){let v=P.textures,O=P.width,q=P.height,A=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(P),X=v.length>1;if(X)for(let _t=0;_t<v.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let _t=0;_t<v.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(A|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(A|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[_t]);let C=n.get(v[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,A,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&le.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let _t=0;_t<v.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,at.__webglColorRenderbuffer[_t]);let C=n.get(v[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ne(P){return Math.min(s.maxSamples,P.samples)}function N(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(P){let v=o.render.frame;c.get(P)!==v&&(c.set(P,v),P.update())}function ft(P,v){let O=P.colorSpace,q=P.format,A=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==hr&&O!==fi&&(ue.getTransfer(O)===_e?(q!==kn||A!==gn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",O)),v}function ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Y,this.resetTextureUnits=tt,this.getTextureUnits=K,this.setTextureUnits=Z,this.setTexture2D=F,this.setTexture2DArray=et,this.setTexture3D=pt,this.setTextureCube=dt,this.rebindTextures=zt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=N,this.dispose=z}function i_(i,t){function e(n,s=fi){let r,o=ue.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Ge)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===Oc)return i.RGB;if(n===kn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===Hr||n===Wr||n===Zr||n===Yr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ba||n===Oa||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Ga||n===Ha||n===Wa||n===Za||n===Xr||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Ga)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xa||n===Ja||n===ja||n===qa||n===Qa||n===Ka||n===$a||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Jr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,f=null,p=null,u=null,M=typeof XRWebGLBinding<"u",x=new rh,m={},y=e.getContextAttributes(),S=null,_=null,w=[],b=[],g=new Bt,E=null,I=null,R=new an;R.viewport=new Ae;let k=new an;k.viewport=new Ae;let D=[R,k],B=new Ta,T=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let F=w[J];return F===void 0&&(F=new As,w[J]=F),F.getTargetRaySpace()},this.getControllerGrip=function(J){let F=w[J];return F===void 0&&(F=new As,w[J]=F),F.getGripSpace()},this.getHand=function(J){let F=w[J];return F===void 0&&(F=new As,w[J]=F),F.getHandSpace()};function L(J){let F=b.indexOf(J.inputSource);if(F===-1)return;let et=w[F];et!==void 0&&(et.update(J.inputSource,J.frame,h||o),et.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let J=0;J<w.length;J++){let F=b[J];F!==null&&(b[J]=null,w[J].disconnect(F))}T=null,z=null,x.reset();for(let J in m)delete m[J];if(t.setRenderTarget(S),p=null,f=null,d=null,s=null,_=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,pt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?di:ri,pt=y.stencil?ts:Ln);let xt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ue(f.textureWidth,f.textureHeight,{format:kn,type:gn,depthTexture:new oi(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ue(p.framebufferWidth,p.framebufferHeight,{format:kn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(J){for(let F=0;F<J.removed.length;F++){let et=J.removed[F],pt=b.indexOf(et);pt>=0&&(b[pt]=null,w[pt].disconnect(et))}for(let F=0;F<J.added.length;F++){let et=J.added[F],pt=b.indexOf(et);if(pt===-1){for(let xt=0;xt<w.length;xt++)if(xt>=b.length){b.push(et),pt=xt;break}else if(b[xt]===null){b[xt]=et,pt=xt;break}if(pt===-1)break}let dt=w[pt];dt&&dt.connect(et)}}function j(J,F){F===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(F.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let F=J.near,et=J.far;x.texture!==null&&(x.depthNear>0&&(F=x.depthNear),x.depthFar>0&&(et=x.depthFar)),B.near=k.near=R.near=F,B.far=k.far=R.far=et,(T!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),T=B.near,z=B.far),B.layers.mask=J.layers.mask|6,R.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let pt=J.parent,dt=B.cameras;j(B,pt);for(let xt=0;xt<dt.length;xt++)j(dt[xt],pt);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,B,pt)};function tt(J,F,et){et===null?J.matrix.copy(F.matrixWorld):(J.matrix.copy(et.matrixWorld),J.matrix.invert(),J.matrix.multiply(F.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=$o*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(J){return m[J]};let K=null;function Z(J,F){if(c=F.getViewerPose(h||o),u=F,c!==null){let et=c.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let pt=!1;et.length!==B.cameras.length&&(B.cameras.length=0,pt=!0);for(let bt=0;bt<et.length;bt++){let Nt=et[bt],It=null;if(p!==null)It=p.getViewport(Nt);else{let Qt=d.getViewSubImage(f,Nt);It=Qt.viewport,bt===0&&(t.setRenderTargetTextures(_,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(_))}let Ft=D[bt];Ft===void 0&&(Ft=new an,Ft.layers.enable(bt),Ft.viewport=new Ae,D[bt]=Ft),Ft.matrix.fromArray(Nt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Nt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(It.x,It.y,It.width,It.height),bt===0&&(B.matrix.copy(Ft.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),pt===!0&&B.cameras.push(Ft)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let bt=d.getDepthInformation(et[0]);bt&&bt.isValid&&bt.texture&&x.init(bt,s.renderState)}if(dt&&dt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let bt=0;bt<et.length;bt++){let Nt=et[bt].camera;if(Nt){let It=m[Nt];It||(It=new Er,m[Nt]=It);let Ft=d.getCameraImage(Nt);It.sourceTexture=Ft}}}}for(let et=0;et<w.length;et++){let pt=b[et],dt=w[et];pt!==null&&dt!==void 0&&dt.update(pt,F,h||o)}K&&K(J,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),u=null}let Y=new Fd;Y.setAnimationLoop(Z),this.setAnimationLoop=function(J){K=J},this.dispose=function(){}}},o_=new $t,Wd=new re;Wd.set(-1,0,0,0,1,0,0,0,1);function a_(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Xc(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),c(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,_)):m.isMeshMatcapMaterial?(r(x,m),u(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),M(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,y,S):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ne&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ne&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,_=y.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Wd),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=S*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,y){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ne&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function u(x,m){m.matcap&&(x.matcap.value=m.matcap)}function M(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={};function o(y,S){let _=S.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,S){let _=s[y.id];_===void 0&&(u(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function l(y){let S=i.createBuffer(),_=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(y){let S=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,g=_.length;b<g;b++){let E=_[b];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)c(E[I],b,I,w);else c(E,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,S,_,w){if(f(y,S,_,w)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let E=0;for(let I=0;I<g.length;I++){let R=g[I],k=M(R,!0);d(R,y.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function f(y,S,_,w){let b=y.value,g=S+"_"+_;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let E=w[g],I=!1;for(let R=0;R<b.length;R++)p(b[R],E,R)===!0&&(I=!0);return I}return p(b,w,g)}function p(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function u(y){let S=y.uniforms,_=0,w=16;for(let g=0,E=S.length;g<E;g++){let I=Array.isArray(S[g])?S[g]:[S[g]];for(let R=0,k=I.length;R<k;R++){let D=I[R],B=Array.isArray(D.value)?D.value:[D.value],T=Array.isArray(S[g])||Array.isArray(D.value),z=_;for(let G=0,V=B.length;G<V;G++){let j=B[G],tt=M(j,T),K=_%w,Z=K%tt.boundary,Y=K+Z;_+=Z,Y!==0&&w-Y<tt.storage&&(_+=w-Y),G===0&&(z=_),_+=tt.storage}let L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((_-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function M(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(y){let S=y.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function h_(){return Yn===null&&(Yn=new _r(c_,16,16,Ui,Ge),Yn.name="DFG_LUT",Yn.minFilter=dn,Yn.magFilter=dn,Yn.wrapS=Gn,Yn.wrapT=Gn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var gl=class{constructor(t={}){let{canvas:e=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let M=p,x=new Set([La,Da,Fa]),m=new Set([gn,Ln,Ls,ts,Pa,Ua]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,g=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,k=!1,D=null,B=null,T=null,z=null;this._outputColorSpace=Xe;let L=0,G=0,V=null,j=-1,tt=null,K=new Ae,Z=new Ae,Y=null,J=new Ut(0),F=0,et=e.width,pt=e.height,dt=1,xt=null,Tt=null,bt=new Ae(0,0,et,pt),Nt=new Ae(0,0,et,pt),It=!1,Ft=new Ei,Qt=new ia,te=!1,Ht=!1,Kt=new $t,st=new W,Pt=new Ae,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function kt(){return V===null?dt:1}let $=n;function le(U,rt){return e.getContext(U,rt)}let jt,ne,N,Mt,ft,ot,P,v,O,q,A,Q,at,X,lt,_t,C,nt,it,gt,wt,Ct,H;try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",At,!1),$===null){let rt="webgl2";if($=le(rt,U),$===null)throw le(rt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(U){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ie("WebGLRenderer: "+U.message),U}function yt(){jt=new vx($),jt.init(),wt=new i_($,jt),ne=new hx($,jt,t,wt),N=new e_($,jt),ne.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),B=$.createFramebuffer(),T=$.createFramebuffer(),z=$.createFramebuffer(),Mt=new wx($),ft=new zy,ot=new n_($,jt,N,ft,ne,wt,Mt),P=new Mx(R),v=new Tm($),Ct=new lx($,v),O=new Sx($,v,Mt,Ct),q=new Tx($,O,v,Ct,Mt),nt=new Ex($,ne,ot),lt=new ux(ft),A=new Vy(R,P,jt,ne,Ct,lt),Q=new a_(R,ft),at=new Hy,X=new jy(jt),C=new ax(R,P,N,q,u,l),_t=new t_(R,q,ne),H=new l_($,Mt,ne,N),it=new cx($,jt,Mt),gt=new bx($,jt,Mt),Mt.programs=A.programs,R.capabilities=ne,R.extensions=jt,R.properties=ft,R.renderLists=at,R.shadowMap=_t,R.state=N,R.info=Mt}M!==gn&&(I=new Rx(M,e.width,e.height,a,s,r));let ct=new oh(R,$);this.xr=ct,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let U=jt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=jt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(U){U!==void 0&&(dt=U,this.setSize(et,pt,!1))},this.getSize=function(U){return U.set(et,pt)},this.setSize=function(U,rt,mt=!0){if(ct.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}et=U,pt=rt,e.width=Math.floor(U*dt),e.height=Math.floor(rt*dt),mt===!0&&(e.style.width=U+"px",e.style.height=rt+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,U,rt)},this.getDrawingBufferSize=function(U){return U.set(et*dt,pt*dt).floor()},this.setDrawingBufferSize=function(U,rt,mt){et=U,pt=rt,dt=mt,e.width=Math.floor(U*mt),e.height=Math.floor(rt*mt),this.setViewport(0,0,U,rt)},this.setEffects=function(U){if(M===gn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let rt=0;rt<U.length;rt++)if(U[rt].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(K)},this.getViewport=function(U){return U.copy(bt)},this.setViewport=function(U,rt,mt,ht){U.isVector4?bt.set(U.x,U.y,U.z,U.w):bt.set(U,rt,mt,ht),N.viewport(K.copy(bt).multiplyScalar(kt()).round())},this.getScissor=function(U){return U.copy(Nt)},this.setScissor=function(U,rt,mt,ht){U.isVector4?Nt.set(U.x,U.y,U.z,U.w):Nt.set(U,rt,mt,ht),N.scissor(Z.copy(Nt).multiplyScalar(kt()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(U){N.setScissorTest(It=U)},this.setOpaqueSort=function(U){xt=U},this.setTransparentSort=function(U){Tt=U},this.getClearColor=function(U){return U.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(U=!0,rt=!0,mt=!0){let ht=0;if(U){let ut=!1;if(V!==null){let Lt=V.texture.format;ut=x.has(Lt)}if(ut){let Lt=V.texture.type,Wt=m.has(Lt),Dt=C.getClearColor(),Vt=C.getClearAlpha(),Xt=Dt.r,oe=Dt.g,fe=Dt.b;Wt?(y[0]=Xt,y[1]=oe,y[2]=fe,y[3]=Vt,$.clearBufferuiv($.COLOR,0,y)):(S[0]=Xt,S[1]=oe,S[2]=fe,S[3]=Vt,$.clearBufferiv($.COLOR,0,S))}else ht|=$.COLOR_BUFFER_BIT}rt&&(ht|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ht|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&$.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),D=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),C.dispose(),at.dispose(),X.dispose(),ot.dispose(),ft.dispose(),P.dispose(),q.dispose(),O.dispose(),Ct.dispose(),H.dispose(),A.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Dh),ct.removeEventListener("sessionend",Lh),Bi.stop()};function Rt(U){U.preventDefault(),Wc("WebGLRenderer: Context Lost."),k=!0}function Et(){Wc("WebGLRenderer: Context Restored."),k=!1;let U=Mt.autoReset,rt=_t.enabled,mt=_t.autoUpdate,ht=_t.needsUpdate,ut=_t.type;yt(),Mt.autoReset=U,_t.enabled=rt,_t.autoUpdate=mt,_t.needsUpdate=ht,_t.type=ut}function At(U){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function qt(U){let rt=U.target;rt.removeEventListener("dispose",qt),Pe(rt)}function Pe(U){xi(U),ft.remove(U)}function xi(U){let rt=ft.get(U).programs;rt!==void 0&&(rt.forEach(function(mt){A.releaseProgram(mt)}),U.isShaderMaterial&&A.releaseShaderCache(U))}this.renderBufferDirect=function(U,rt,mt,ht,ut,Lt){rt===null&&(rt=St);let Wt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Dt=yp(U,rt,mt,ht,ut);N.setMaterial(ht,Wt);let Vt=mt.index,Xt=1;if(ht.wireframe===!0){if(Vt=O.getWireframeAttribute(mt),Vt===void 0)return;Xt=2}let oe=mt.drawRange,fe=mt.attributes.position,Zt=oe.start*Xt,pe=(oe.start+oe.count)*Xt;Lt!==null&&(Zt=Math.max(Zt,Lt.start*Xt),pe=Math.min(pe,(Lt.start+Lt.count)*Xt)),Vt!==null?(Zt=Math.max(Zt,0),pe=Math.min(pe,Vt.count)):fe!=null&&(Zt=Math.max(Zt,0),pe=Math.min(pe,fe.count));let De=pe-Zt;if(De<0||De===1/0)return;Ct.setup(ut,ht,Dt,mt,Vt);let we,Se=it;if(Vt!==null&&(we=v.get(Vt),Se=gt,Se.setIndex(we)),ut.isMesh)ht.wireframe===!0?(N.setLineWidth(ht.wireframeLinewidth*kt()),Se.setMode($.LINES)):Se.setMode($.TRIANGLES);else if(ut.isLine){let nn=ht.linewidth;nn===void 0&&(nn=1),N.setLineWidth(nn*kt()),ut.isLineSegments?Se.setMode($.LINES):ut.isLineLoop?Se.setMode($.LINE_LOOP):Se.setMode($.LINE_STRIP)}else ut.isPoints?Se.setMode($.POINTS):ut.isSprite&&Se.setMode($.TRIANGLES);if(ut.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Se.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let nn=ut._multiDrawStarts,Yt=ut._multiDrawCounts,un=ut._multiDrawCount,ve=Vt?v.get(Vt).bytesPerElement:1,Oi=ft.get(ht).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)Oi.setValue($,"_gl_DrawID",sn),Se.render(nn[sn]/ve,Yt[sn])}else if(ut.isInstancedMesh)Se.renderInstances(Zt,De,ut.count);else if(mt.isInstancedBufferGeometry){let nn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Yt=Math.min(mt.instanceCount,nn);Se.renderInstances(Zt,De,Yt)}else Se.render(Zt,De)};function Fh(U,rt,mt,ht){D!==null&&U.isNodeMaterial&&D.setObject(ht,U),te===!0&&lt.setState(U,mt,!1),U.transparent===!0&&U.side===ye&&U.forceSinglePass===!1?(U.side=Ne,U.needsUpdate=!0,Qs(U,rt,ht),U.side=Pi,U.needsUpdate=!0,Qs(U,rt,ht),U.side=ye):Qs(U,rt,ht)}this.compile=function(U,rt,mt=null){mt===null&&(mt=U),D!==null&&D.renderStart(U,rt,mt),b=X.get(mt),b.init(rt),E.push(b),mt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(rt.layers)&&(b.pushLight(ut),ut.castShadow&&b.pushShadow(ut))}),U!==mt&&U.traverseVisible(function(ut){ut.isLight&&ut.layers.test(rt.layers)&&(b.pushLight(ut),ut.castShadow&&b.pushShadow(ut))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Ht=this.localClippingEnabled,te=lt.init(this.clippingPlanes,Ht),te===!0&&lt.setGlobalState(this.clippingPlanes,rt),D!==null&&_t.render(b.state.shadowsArray,mt,rt);let ht=new Set;return U.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Lt=ut.material;if(Lt)if(Array.isArray(Lt))for(let Wt=0;Wt<Lt.length;Wt++){let Dt=Lt[Wt];Fh(Dt,mt,rt,ut),ht.add(Dt)}else Fh(Lt,mt,rt,ut),ht.add(Lt)}),b=E.pop(),D!==null&&D.renderEnd(),ht},this.compileAsync=function(U,rt,mt=null){let ht=this.compile(U,rt,mt);return new Promise(ut=>{function Lt(){if(ht.forEach(function(Wt){let Vt=ft.get(Wt).currentProgram;(Vt===void 0||Vt.isReady())&&ht.delete(Wt)}),ht.size===0){ut(U);return}setTimeout(Lt,10)}jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Gl=null;function gp(U){Gl&&Gl(U)}function Dh(){Bi.stop()}function Lh(){Bi.start()}let Bi=new Fd;Bi.setAnimationLoop(gp),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(U){Gl=U,ct.setAnimationLoop(U),U===null?Bi.stop():Bi.start()},ct.addEventListener("sessionstart",Dh),ct.addEventListener("sessionend",Lh),this.render=function(U,rt){if(rt!==void 0&&rt.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;D!==null&&D.renderStart(U,rt);let mt=ct.enabled===!0&&ct.isPresenting===!0,ht=I!==null&&(V===null||mt)&&I.begin(R,V);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(rt),rt=ct.getCamera()),U.isScene===!0&&U.onBeforeRender(R,U,rt,V),b=X.get(U,E.length),b.init(rt),b.state.textureUnits=ot.getTextureUnits(),E.push(b),Kt.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),rt.isArrayCamera?Qt.setFromArrayCamera(rt):Ft.setFromProjectionMatrix(Kt,En,rt.reversedDepth),Ht=this.localClippingEnabled,te=lt.init(this.clippingPlanes,Ht),w=at.get(U,g.length),w.init(),g.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Wt=R.xr.getDepthSensingMesh();Wt!==null&&Hl(Wt,rt,-1/0,R.sortObjects)}Hl(U,rt,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(xt,Tt),zt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,zt&&C.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),te===!0&&lt.beginShadows();let ut=b.state.shadowsArray;if(_t.render(ut,U,rt),te===!0&&lt.endShadows(),(ht&&I.hasRenderPass())===!1){let Wt=w.opaque,Dt=w.transmissive;if(b.setupLights(),rt.isArrayCamera){let Vt=rt.cameras;if(Dt.length>0)for(let Xt=0,oe=Vt.length;Xt<oe;Xt++){let fe=Vt[Xt];Bh(Wt,Dt,U,fe)}zt&&C.render(U);for(let Xt=0,oe=Vt.length;Xt<oe;Xt++){let fe=Vt[Xt];kh(w,U,fe,fe.viewport)}}else Dt.length>0&&Bh(Wt,Dt,U,rt),zt&&C.render(U),kh(w,U,rt)}V!==null&&G===0&&(ot.updateMultisampleRenderTarget(V),ot.updateRenderTargetMipmap(V)),ht&&I.end(R),U.isScene===!0&&U.onAfterRender(R,U,rt),Ct.resetDefaultState(),j=-1,tt=null,E.pop(),E.length>0?(b=E[E.length-1],ot.setTextureUnits(b.state.textureUnits),te===!0&&lt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function Hl(U,rt,mt,ht){if(U.visible===!1)return;if(U.layers.test(rt.layers)){if(U.isGroup)mt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(rt);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let Wt=rt.isArrayCamera?Qt:Ft;if(!U.frustumCulled||U.intersectsFrustum(Wt)){ht&&Pt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Kt);let Dt=q.update(U),Vt=U.material;Vt.visible&&w.push(U,Dt,Vt,mt,Pt.z,null,rt)}}else if(U.isMesh||U.isLine||U.isPoints){let Wt=rt.isArrayCamera?Qt:Ft;if(!U.frustumCulled||U.intersectsFrustum(Wt)){let Dt=q.update(U),Vt=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Pt.copy(U.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Pt.copy(Dt.boundingSphere.center)),Pt.applyMatrix4(U.matrixWorld).applyMatrix4(Kt)),Array.isArray(Vt)){let Xt=Dt.groups;for(let oe=0,fe=Xt.length;oe<fe;oe++){let Zt=Xt[oe],pe=Vt[Zt.materialIndex];pe&&pe.visible&&w.push(U,Dt,pe,mt,Pt.z,Zt,rt)}}else Vt.visible&&w.push(U,Dt,Vt,mt,Pt.z,null,rt)}}}let Lt=U.children;for(let Wt=0,Dt=Lt.length;Wt<Dt;Wt++)Hl(Lt[Wt],rt,mt,ht)}function kh(U,rt,mt,ht){let{opaque:ut,transmissive:Lt,transparent:Wt}=U;b.setupLightsView(mt),te===!0&&lt.setGlobalState(R.clippingPlanes,mt),ht&&N.viewport(K.copy(ht)),ut.length>0&&po(ut,rt,mt),Lt.length>0&&po(Lt,rt,mt),Wt.length>0&&po(Wt,rt,mt),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Bh(U,rt,mt,ht){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ht.id]===void 0){let Zt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ht.id]=new Ue(1,1,{generateMipmaps:!0,type:Zt?Ge:gn,minFilter:ui,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[ht.id],Wt=ht.viewport||K;Lt.setSize(Wt.z*R.transmissionResolutionScale,Wt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Vt=R.getActiveCubeFace(),Xt=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(J),F=R.getClearAlpha(),F<1&&R.setClearColor(16777215,.5),R.clear(),zt&&C.render(mt);let oe=R.toneMapping;R.toneMapping=Zn;let fe=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),b.setupLightsView(ht),te===!0&&lt.setGlobalState(R.clippingPlanes,ht),po(U,mt,ht),ot.updateMultisampleRenderTarget(Lt),ot.updateRenderTargetMipmap(Lt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let pe=0,De=rt.length;pe<De;pe++){let we=rt[pe],{object:Se,geometry:nn,material:Yt,group:un}=we;if(Yt.side===ye&&Se.layers.test(ht.layers)){let ve=Yt.side;Yt.side=Ne,Yt.needsUpdate=!0,Oh(Se,mt,ht,nn,Yt,un),Yt.side=ve,Yt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ot.updateMultisampleRenderTarget(Lt),ot.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Dt,Vt,Xt),R.setClearColor(J,F),fe!==void 0&&(ht.viewport=fe),R.toneMapping=oe}function po(U,rt,mt){let ht=rt.isScene===!0?rt.overrideMaterial:null;for(let ut=0,Lt=U.length;ut<Lt;ut++){let Wt=U[ut],{object:Dt,geometry:Vt,group:Xt}=Wt,oe=Wt.material;oe.allowOverride===!0&&ht!==null&&(oe=ht),Dt.layers.test(mt.layers)&&Oh(Dt,rt,mt,Vt,oe,Xt)}}function Oh(U,rt,mt,ht,ut,Lt){D!==null&&ut.isNodeMaterial&&D.setObject(U,ut),U.onBeforeRender(R,rt,mt,ht,ut,Lt),U.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ut.onBeforeRender(R,rt,mt,ht,U,Lt),ut.transparent===!0&&ut.side===ye&&ut.forceSinglePass===!1?(ut.side=Ne,ut.needsUpdate=!0,R.renderBufferDirect(mt,rt,ht,ut,U,Lt),ut.side=Pi,ut.needsUpdate=!0,R.renderBufferDirect(mt,rt,ht,ut,U,Lt),ut.side=ye):R.renderBufferDirect(mt,rt,ht,ut,U,Lt),U.onAfterRender(R,rt,mt,ht,ut,Lt)}function Vh(U){let rt=0;for(let mt of U)mt.texture!==null&&rt++;return rt}function Qs(U,rt,mt){rt.isScene!==!0&&(rt=St);let ht=ft.get(U),ut=b.state.lights,Lt=b.state.shadowsArray,Wt=ut.state.version,Dt=A.getParameters(U,ut.state,Lt,rt,mt,b.state.lightProbeGridArray),Vt=A.getProgramCacheKey(Dt),Xt=ht.programs;ht.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?rt.environment:null,ht.fog=rt.fog;let oe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ht.envMap=P.get(U.envMap||ht.environment,oe),ht.envMapRotation=ht.environment!==null&&U.envMap===null?rt.environmentRotation:U.envMapRotation,Xt===void 0&&(U.addEventListener("dispose",qt),Xt=new Map,ht.programs=Xt,ht.programVariants=new Map);let fe=Xt.get(Vt);if(fe!==void 0){if(ht.currentProgram===fe&&ht.lightsStateVersion===Wt)return Gh(U,Dt),fe}else Dt.uniforms=A.getUniforms(U),D!==null&&U.isNodeMaterial&&D.build(U,mt,Dt),U.onBeforeCompile(Dt,R),fe=A.acquireProgram(Dt,Vt),Xt.set(Vt,fe),ht.uniforms=Dt.uniforms;let Zt=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Zt.clippingPlanes=lt.uniform),Gh(U,Dt),ht.needsLights=Mp(U),ht.lightsStateVersion=Wt,ht.needsLights&&(Zt.ambientLightColor.value=ut.state.ambient,Zt.lightProbe.value=ut.state.probe,Zt.sunLights.value=ut.state.sun,Zt.sunLightShadows.value=ut.state.sunShadow,Zt.directionalLights.value=ut.state.directional,Zt.directionalLightShadows.value=ut.state.directionalShadow,Zt.spotLights.value=ut.state.spot,Zt.spotLightShadows.value=ut.state.spotShadow,Zt.rectAreaLights.value=ut.state.rectArea,Zt.ltc_1.value=ut.state.rectAreaLTC1,Zt.ltc_2.value=ut.state.rectAreaLTC2,Zt.pointLights.value=ut.state.point,Zt.pointLightShadows.value=ut.state.pointShadow,Zt.hemisphereLights.value=ut.state.hemi,Zt.sunShadowMatrix.value=ut.state.sunShadowMatrix,Zt.sunShadowCascade.value=ut.state.sunShadowCascade,Zt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Zt.spotLightMatrix.value=ut.state.spotLightMatrix,Zt.spotLightMap.value=ut.state.spotLightMap,Zt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.numLightProbeGrids=Vh(b.state.lightProbeGridArray),ht.currentProgram=fe,ht.uniformsList=null,fe}function xp(U,rt,mt,ht,ut){let Lt=ft.get(U),Wt=Lt.currentProgram.id+","+ht+","+ut,Dt=Lt.programVariants.get(Wt);return Dt===void 0?(Dt=Qs(U,rt,mt),Lt.programVariants.set(Wt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=ht,Lt.toneMapping=ut),Dt}function zh(U){if(U.uniformsList===null){let rt=U.currentProgram.getUniforms();U.uniformsList=Bs.seqWithValue(rt.seq,U.uniforms)}return U.uniformsList}function Gh(U,rt){let mt=ft.get(U);mt.outputColorSpace=rt.outputColorSpace,mt.batching=rt.batching,mt.batchingColor=rt.batchingColor,mt.instancing=rt.instancing,mt.instancingColor=rt.instancingColor,mt.instancingMorph=rt.instancingMorph,mt.skinning=rt.skinning,mt.morphTargets=rt.morphTargets,mt.morphNormals=rt.morphNormals,mt.morphColors=rt.morphColors,mt.morphTargetsCount=rt.morphTargetsCount,mt.numClippingPlanes=rt.numClippingPlanes,mt.numIntersection=rt.numClipIntersection,mt.vertexAlphas=rt.vertexAlphas,mt.vertexTangents=rt.vertexTangents,mt.toneMapping=rt.toneMapping}function yp(U,rt,mt,ht,ut){rt.isScene!==!0&&(rt=St),ot.resetTextureUnits();let Lt=rt.fog,Wt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?rt.environment:null,Dt=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ue.workingColorSpace,Vt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,Xt=P.get(ht.envMap||Wt,Vt),oe=ht.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,fe=!!mt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Zt=!!mt.morphAttributes.position,pe=!!mt.morphAttributes.normal,De=!!mt.morphAttributes.color,we=Zn;ht.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(we=R.toneMapping);let Se=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,nn=Se!==void 0?Se.length:0,Yt=ft.get(ht),un=b.state.lights;if(te===!0&&(Ht===!0||U!==tt)){let Ce=U===tt&&ht.id===j;lt.setState(ht,U,Ce)}let ve=!1,Oi=!1;ht.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==un.state.version||ut.isBatchedMesh&&Yt.batching===!1||!ut.isBatchedMesh&&Yt.batching===!0||ut.isBatchedMesh&&Yt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Yt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Yt.instancing===!1||!ut.isInstancedMesh&&Yt.instancing===!0||ut.isSkinnedMesh&&Yt.skinning===!1||!ut.isSkinnedMesh&&Yt.skinning===!0||ut.isInstancedMesh&&Yt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Yt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Yt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Yt.instancingMorph===!1&&ut.morphTexture!==null||Yt.envMap!==Xt||ht.fog===!0&&Yt.fog!==Lt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==lt.numPlanes||Yt.numIntersection!==lt.numIntersection)||Yt.vertexAlphas!==oe||Yt.vertexTangents!==fe||Yt.morphTargets!==Zt||Yt.morphNormals!==pe||Yt.morphColors!==De||Yt.morphTargetsCount!==nn||Yt.numLightProbeGrids!==Vh(b.state.lightProbeGridArray)?ve=!0:(Yt.outputColorSpace!==Dt||Yt.toneMapping!==we)&&(Oi=!0):(ve=!0,Yt.__version=ht.version);let sn=Yt.currentProgram;(ve===!0||Oi===!0)&&(sn=Oi===!0?xp(ht,rt,ut,Dt,we):Qs(ht,rt,ut),D&&ht.isNodeMaterial&&D.onUpdateProgram(ht,sn,Yt));let mo=!1,yi=!1,Vi=!1,xe=sn.getUniforms(),Qe=Yt.uniforms;if(N.useProgram(sn.program)&&(mo=!0,yi=!0,Vi=!0),ht.id!==j&&(j=ht.id,yi=!0),mo||tt!==U){N.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),xe.setValue($,"projectionMatrix",U.projectionMatrix),xe.setValue($,"viewMatrix",U.matrixWorldInverse);let Ze=xe.map.cameraPosition;Ze!==void 0&&Ze.setValue($,st.setFromMatrixPosition(U.matrixWorld)),ne.logarithmicDepthBuffer&&xe.setValue($,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&xe.setValue($,"isOrthographic",U.isOrthographicCamera===!0),tt!==U&&(tt=U,yi=!0,Vi=!0)}if(Yt.needsLights&&(un.state.sunShadowMap.length>0&&xe.setValue($,"sunShadowMap",un.state.sunShadowMap,ot),un.state.directionalShadowMap.length>0&&xe.setValue($,"directionalShadowMap",un.state.directionalShadowMap,ot),un.state.spotShadowMap.length>0&&xe.setValue($,"spotShadowMap",un.state.spotShadowMap,ot),un.state.pointShadowMap.length>0&&xe.setValue($,"pointShadowMap",un.state.pointShadowMap,ot)),ut.isSkinnedMesh){xe.setOptional($,ut,"bindMatrix"),xe.setOptional($,ut,"bindMatrixInverse");let Ce=ut.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),xe.setValue($,"boneTexture",Ce.boneTexture,ot))}ut.isBatchedMesh&&(xe.setOptional($,ut,"batchingTexture"),xe.setValue($,"batchingTexture",ut._matricesTexture,ot),xe.setOptional($,ut,"batchingIdTexture"),xe.setValue($,"batchingIdTexture",ut._indirectTexture,ot),xe.setOptional($,ut,"batchingColorTexture"),ut._colorsTexture!==null&&xe.setValue($,"batchingColorTexture",ut._colorsTexture,ot));let In=mt.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&nt.update(ut,mt,sn),(yi||Yt.receiveShadow!==ut.receiveShadow)&&(Yt.receiveShadow=ut.receiveShadow,xe.setValue($,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&rt.environment!==null&&(Qe.envMapIntensity.value=rt.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=h_()),yi){if(xe.setValue($,"toneMappingExposure",R.toneMappingExposure),Yt.needsLights&&_p(Qe,Vi),Lt&&ht.fog===!0&&Q.refreshFogUniforms(Qe,Lt),Q.refreshMaterialUniforms(Qe,ht,dt,pt,b.state.transmissionRenderTarget[U.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let Ce=_,Ze=0;for(let Qn of b.state.lightProbeGridArray)Qn.texture!==null&&(Ce.textures[Ze]=Qn.texture,Ce.min[Ze]=Qn.boundingBox.min,Ce.max[Ze]=Qn.boundingBox.max,Ce.resolution[Ze]=Qn.resolution,Ze++);for(let Qn in Ce)Ce[Qn].length=Ze;Qe.probesSH.value=Ce.textures,Qe.probesMin.value=Ce.min,Qe.probesMax.value=Ce.max,Qe.probesResolution.value=Ce.resolution}Bs.upload($,zh(Yt),Qe,ot)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Bs.upload($,zh(Yt),Qe,ot),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&xe.setValue($,"center",ut.center),xe.setValue($,"modelViewMatrix",ut.modelViewMatrix),xe.setValue($,"normalMatrix",ut.normalMatrix),xe.setValue($,"modelMatrix",ut.matrixWorld),ht.uniformsGroups!==void 0){let Ce=ht.uniformsGroups;for(let Ze=0,Qn=Ce.length;Ze<Qn;Ze++){let Wh=Ce[Ze];H.update(Wh,sn),H.bind(Wh,sn)}}return sn}function _p(U,rt){U.ambientLightColor.needsUpdate=rt,U.lightProbe.needsUpdate=rt,U.sunLights.needsUpdate=rt,U.sunLightShadows.needsUpdate=rt,U.directionalLights.needsUpdate=rt,U.directionalLightShadows.needsUpdate=rt,U.pointLights.needsUpdate=rt,U.pointLightShadows.needsUpdate=rt,U.spotLights.needsUpdate=rt,U.spotLightShadows.needsUpdate=rt,U.rectAreaLights.needsUpdate=rt,U.hemisphereLights.needsUpdate=rt}function Mp(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(U,rt,mt){let ht=ft.get(U);ht.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),ft.get(U.texture).__webglTexture=rt,ft.get(U.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:mt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,rt){let mt=ft.get(U);mt.__webglFramebuffer=rt,mt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(U,rt=0,mt=0){V=U,L=rt,G=mt;let ht=null,ut=!1,Lt=!1;if(U){let Dt=ft.get(U);if(Dt.__useDefaultFramebuffer!==void 0){N.bindFramebuffer($.FRAMEBUFFER,Dt.__webglFramebuffer),K.copy(U.viewport),Z.copy(U.scissor),Y=U.scissorTest,N.viewport(K),N.scissor(Z),N.setScissorTest(Y),j=-1;return}else if(Dt.__webglFramebuffer===void 0)ot.setupRenderTarget(U);else if(Dt.__hasExternalTextures)ot.rebindTextures(U,ft.get(U.texture).__webglTexture,ft.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let oe=U.depthTexture;if(Dt.__boundDepthTexture!==oe){if(oe!==null&&ft.has(oe)&&(U.width!==oe.image.width||U.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(U)}}let Vt=U.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Lt=!0);let Xt=ft.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Xt[rt])?ht=Xt[rt][mt]:ht=Xt[rt],ut=!0):U.samples>0&&ot.useMultisampledRTT(U)===!1?ht=ft.get(U).__webglMultisampledFramebuffer:Array.isArray(Xt)?ht=Xt[mt]:ht=Xt,K.copy(U.viewport),Z.copy(U.scissor),Y=U.scissorTest}else K.copy(bt).multiplyScalar(dt).floor(),Z.copy(Nt).multiplyScalar(dt).floor(),Y=It;if(mt!==0&&(ht=B),N.bindFramebuffer($.FRAMEBUFFER,ht)&&N.drawBuffers(U,ht),N.viewport(K),N.scissor(Z),N.setScissorTest(Y),ut){let Dt=ft.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt.__webglTexture,mt)}else if(Lt){let Dt=rt;for(let Vt=0;Vt<U.textures.length;Vt++){let Xt=ft.get(U.textures[Vt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,mt,Dt)}}else if(U!==null&&mt!==0){let Dt=ft.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Dt.__webglTexture,mt)}j=-1};function Hh(U){let rt=ft.get(U);return(rt.__readFormat!==U.format||rt.__readType!==U.type)&&(rt.__readFormat=U.format,rt.__readType=U.type,rt.__formatReadable=ne.textureFormatReadable(U.format),rt.__typeReadable=ne.textureTypeReadable(U.type)),rt}this.readRenderTargetPixels=function(U,rt,mt,ht,ut,Lt,Wt,Dt=0){if(!(U&&U.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Wt!==void 0&&(Vt=Vt[Wt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt){N.bindFramebuffer($.FRAMEBUFFER,Vt);try{let Xt=U.textures[Dt],oe=Xt.format,fe=Xt.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Dt);let Zt=Hh(Xt);if(Zt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=U.width-ht&&mt>=0&&mt<=U.height-ut&&$.readPixels(rt,mt,ht,ut,wt.convert(oe),wt.convert(fe),Lt)}finally{let Xt=V!==null?ft.get(V).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(U,rt,mt,ht,ut,Lt,Wt,Dt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Wt!==void 0&&(Vt=Vt[Wt],Array.isArray(Vt)&&(Vt=Vt[0])),Vt)if(rt>=0&&rt<=U.width-ht&&mt>=0&&mt<=U.height-ut){N.bindFramebuffer($.FRAMEBUFFER,Vt);let Xt=U.textures[Dt],oe=Xt.format,fe=Xt.type;U.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Dt);let Zt=Hh(Xt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,pe),$.bufferData($.PIXEL_PACK_BUFFER,Lt.byteLength,$.STREAM_READ),$.readPixels(rt,mt,ht,ut,wt.convert(oe),wt.convert(fe),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let De=V!==null?ft.get(V).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,De);let we=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await ad($,we,4),$.bindBuffer($.PIXEL_PACK_BUFFER,pe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Lt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(pe),$.deleteSync(we),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,rt=null,mt=0){let ht=Math.pow(2,-mt),ut=Math.floor(U.image.width*ht),Lt=Math.floor(U.image.height*ht),Wt=rt!==null?rt.x:0,Dt=rt!==null?rt.y:0;ot.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,mt,0,0,Wt,Dt,ut,Lt),N.unbindTexture()},this.copyTextureToTexture=function(U,rt,mt=null,ht=null,ut=0,Lt=0){let Wt,Dt,Vt,Xt,oe,fe,Zt,pe,De,we=U.isCompressedTexture?U.mipmaps[Lt]:U.image;if(mt!==null)Wt=mt.max.x-mt.min.x,Dt=mt.max.y-mt.min.y,Vt=mt.isBox3?mt.max.z-mt.min.z:1,Xt=mt.min.x,oe=mt.min.y,fe=mt.isBox3?mt.min.z:0;else{let xe=Math.pow(2,-ut);Wt=Math.floor(we.width*xe),Dt=Math.floor(we.height*xe),U.isDataArrayTexture?Vt=we.depth:U.isData3DTexture?Vt=Math.floor(we.depth*xe):Vt=1,Xt=0,oe=0,fe=0}ht!==null?(Zt=ht.x,pe=ht.y,De=ht.z):(Zt=0,pe=0,De=0);let Se=wt.convert(rt.format),nn=wt.convert(rt.type),Yt;rt.isData3DTexture?(ot.setTexture3D(rt,0),Yt=$.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(ot.setTexture2DArray(rt,0),Yt=$.TEXTURE_2D_ARRAY):(ot.setTexture2D(rt,0),Yt=$.TEXTURE_2D),N.activeTexture($.TEXTURE0),N.pixelStorei($.UNPACK_FLIP_Y_WEBGL,rt.flipY),N.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),N.pixelStorei($.UNPACK_ALIGNMENT,rt.unpackAlignment);let un=N.getParameter($.UNPACK_ROW_LENGTH),ve=N.getParameter($.UNPACK_IMAGE_HEIGHT),Oi=N.getParameter($.UNPACK_SKIP_PIXELS),sn=N.getParameter($.UNPACK_SKIP_ROWS),mo=N.getParameter($.UNPACK_SKIP_IMAGES);N.pixelStorei($.UNPACK_ROW_LENGTH,we.width),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei($.UNPACK_SKIP_PIXELS,Xt),N.pixelStorei($.UNPACK_SKIP_ROWS,oe),N.pixelStorei($.UNPACK_SKIP_IMAGES,fe);let yi=U.isDataArrayTexture||U.isData3DTexture,Vi=rt.isDataArrayTexture||rt.isData3DTexture;if(U.isDepthTexture){let xe=ft.get(U),Qe=ft.get(rt),In=ft.get(xe.__renderTarget),Ce=ft.get(Qe.__renderTarget);N.bindFramebuffer($.READ_FRAMEBUFFER,In.__webglFramebuffer),N.bindFramebuffer($.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<Vt;Ze++)yi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ft.get(U).__webglTexture,ut,fe+Ze),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ft.get(rt).__webglTexture,Lt,De+Ze)),$.blitFramebuffer(Xt,oe,Xt+Wt,oe+Dt,Zt,pe,Zt+Wt,pe+Dt,$.DEPTH_BUFFER_BIT,$.NEAREST);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ut!==0||U.isRenderTargetTexture||ft.has(U)){let xe=ft.get(U),Qe=ft.get(rt);N.bindFramebuffer($.READ_FRAMEBUFFER,T),N.bindFramebuffer($.DRAW_FRAMEBUFFER,z);for(let In=0;In<Vt;In++)yi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,xe.__webglTexture,ut,fe+In):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,xe.__webglTexture,ut),Vi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qe.__webglTexture,Lt,De+In):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Qe.__webglTexture,Lt),ut!==0?$.blitFramebuffer(Xt,oe,Xt+Wt,oe+Dt,Zt,pe,Zt+Wt,pe+Dt,$.COLOR_BUFFER_BIT,$.NEAREST):Vi?$.copyTexSubImage3D(Yt,Lt,Zt,pe,De+In,Xt,oe,Wt,Dt):$.copyTexSubImage2D(Yt,Lt,Zt,pe,Xt,oe,Wt,Dt);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Vi?U.isDataTexture||U.isData3DTexture?$.texSubImage3D(Yt,Lt,Zt,pe,De,Wt,Dt,Vt,Se,nn,we.data):rt.isCompressedArrayTexture?$.compressedTexSubImage3D(Yt,Lt,Zt,pe,De,Wt,Dt,Vt,Se,we.data):$.texSubImage3D(Yt,Lt,Zt,pe,De,Wt,Dt,Vt,Se,nn,we):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Lt,Zt,pe,Wt,Dt,Se,nn,we.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Lt,Zt,pe,we.width,we.height,Se,we.data):$.texSubImage2D($.TEXTURE_2D,Lt,Zt,pe,Wt,Dt,Se,nn,we);N.pixelStorei($.UNPACK_ROW_LENGTH,un),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,ve),N.pixelStorei($.UNPACK_SKIP_PIXELS,Oi),N.pixelStorei($.UNPACK_SKIP_ROWS,sn),N.pixelStorei($.UNPACK_SKIP_IMAGES,mo),Lt===0&&rt.generateMipmaps===!0&&rt.mipmapsAutoUpdate===!0&&$.generateMipmap(Yt),N.unbindTexture()},this.initRenderTarget=function(U){ft.get(U).__webglFramebuffer===void 0&&ot.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ot.setTextureCube(U,0):U.isData3DTexture?ot.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ot.setTexture2DArray(U,0):ot.setTexture2D(U,0),N.unbindTexture()},this.resetState=function(){L=0,G=0,V=null,N.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},u_=new qi(-1,1,1,-1,0,1),ah=class extends he{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},d_=new ah,Ni=class{constructor(t){this._mesh=new se(d_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _l=class extends Sn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ni(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var to=class extends Sn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ml=class extends Sn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ge}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _l(Vs),this.copyPass.material.blending=hi,this.timer=new Nr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(o instanceof to?n=!0:o instanceof Ml&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sl=class extends Sn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Zd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var zs=class i extends Sn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,o,{type:Ge,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new Ue(r,o,{type:Ge,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Ue(r,o,{type:Ge,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Zd;this.highPassUniforms=pi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(Vs.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,premultipliedAlpha:!0,blending:Dn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new ce,this._fsQuad=new Ni(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Je({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};zs.BlurDirectionX=new Bt(1,0);zs.BlurDirectionY=new Bt(0,1);var eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var bl=class extends Sn{constructor(){super(),this.isOutputPass=!0,this.uniforms=pi.clone(eo.uniforms),this.material=new Is({name:eo.name,uniforms:this.uniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader}),this._fsQuad=new Ni(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ki&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var no=50,Yd=9,f_=1.12;ae.tonemapping_pars_fragment=ae.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);function wl(i,t,{fog:e=[40,120],light:n="fixed",ambient:s=.6,glow:r=null,whole:o=!1}={}){let a=new gl({antialias:!0});a.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2)),a.setClearColor(new Ut(t.bg)),i.appendChild(a.domElement),r&&(a.toneMapping=Ki);let l=new gr;e&&(l.fog=new mr(new Ut(t.bg),e[0],e[1]));let h=new an(no,1,.1,400);l.add(new Ur(16777215,s));let c=new Pr(16777215,2.2);n==="camera"?(c.position.set(-.5,.9,.45),h.add(c),h.add(c.target),c.target.position.set(0,0,-1),l.add(h)):(c.position.set(20,30,25),l.add(c));function d(){let B=i.clientWidth||300,T=i.clientHeight||300;a.setSize(B,T),f&&(f.setPixelRatio(a.getPixelRatio()),f.setSize(B,T)),h.aspect=B/T,h.updateProjectionMatrix()}let f=null;r&&(f=new vl(a,new Ue(1,1,{type:Ge,samples:4})),f.addPass(new Sl(l,h)),f.addPass(new zs(new Bt(256,256),r.strength??.8,r.radius??.6,r.threshold??.55)),f.addPass(new bl)),d();let p=new W,u=new W,M=new Tn,x=new W,m=new $t,y=new W,S=1,_="",w=[0,0],b=()=>{let B=0;return l.traverse(T=>{(T.isMesh||T.isLine||T.isPoints)&&!T.userData.backdrop&&(B+=1+(T.isInstancedMesh?T.count:0)+(T.geometry&&T.geometry.attributes.position?T.geometry.attributes.position.count:0))}),B},g=o?0:.02,E=o?1:.98,I=B=>{B.sort((z,L)=>z-L);let T=B.length;return(B[Math.floor(T*g)]+B[Math.min(T-1,Math.floor(T*E))])/2};function R(){l.updateMatrixWorld(!0);let B=[];return l.traverse(T=>{if(!(!(T.isMesh||T.isLine||T.isPoints)||T.userData.backdrop)){if(T.isInstancedMesh)for(let z=0;z<T.count;z++)T.getMatrixAt(z,m),B.push(x.setFromMatrixPosition(m).applyMatrix4(T.matrixWorld).clone());else if(M.makeEmpty().expandByObject(T),!M.isEmpty())for(let z=0;z<8;z++)B.push(y.set(z&1?M.max.x:M.min.x,z&2?M.max.y:M.min.y,z&4?M.max.z:M.min.z).clone())}}),B.filter(T=>Number.isFinite(T.x+T.y+T.z))}function k({dist:B,yaw:T,pitch:z,long:L=!1,room:G,fill:V=.92,also:j=[],keep:tt=[]}){let K=R().concat(j.map(St=>new W(St[0],St[1],St[2])));if(_=b(),w=[0,0],S=1,!K.length)return p.set(0,0,0),0;p.set(I(K.map(St=>St.x)),I(K.map(St=>St.y)),I(K.map(St=>St.z)));let Z=a.domElement.clientWidth||1,Y=a.domElement.clientHeight||1,J=G?G.top:0,F=G?G.bottom:Y,et=Math.max(.3*Y,F-J),pt=Math.sin(T),dt=Math.cos(T),xt=Math.sin(z),Tt=Math.cos(z),bt=K.concat(tt.map(St=>new W(St[0],St[1],St[2]))).map(St=>{let zt=St.x-p.x,kt=St.y-p.y,$=St.z-p.z;return[zt*pt*Tt+kt*xt+$*dt*Tt,zt*dt-$*pt,-zt*pt*xt+kt*Tt-$*dt*xt]}),Nt=L?Yd:no,It=Math.tan(Nt*Math.PI/360),Ft=Math.tan(no*Math.PI/360)/It,Qt=St=>{let zt=St.slice(K.length),kt=St.slice(0,K.length).sort((N,Mt)=>N-Mt),$=kt[Math.floor(kt.length*g)],le=kt[Math.min(kt.length-1,Math.floor(kt.length*E))],[jt,ne]=kt[kt.length-1]-kt[0]<=(le-$)*f_?[kt[0],kt[kt.length-1]]:[$,le];return[Math.min(jt,...zt),Math.max(ne,...zt)]},te=St=>{let zt=St*Ft,kt=[],$=[];for(let[le,jt,ne]of bt){let N=zt-le;if(N<=h.near)return null;kt.push(jt/(N*It*(Z/Y))),$.push(ne/(N*It))}return{x:Qt(kt),y:Qt($)}},Ht=St=>!!St&&St.x[1]-St.x[0]<=2*V&&St.y[1]-St.y[0]<=2*V*et/Y,Kt=0,st=1;for(;!Ht(te(st))&&st<1e7;)st*=2;for(let St=0;St<30;St++){let zt=(Kt+st)/2;Ht(te(zt))?st=zt:Kt=zt}let Pt=te(st);return Pt?(S=st/B,w=[(Pt.x[0]+Pt.x[1])/2*(Z/2),(1-(Pt.y[0]+Pt.y[1])/2)/2*Y-(J+et/2)],(Pt.x[1]-Pt.x[0])/2*((Pt.y[1]-Pt.y[0])/2)*(Y/et)):0}let D=null;return{renderer:a,scene:l,camera:h,resize:d,canvas:a.domElement,fit:k,changed:()=>b()!==_,centre:p,aim:()=>({x:(a.domElement.clientWidth||1)/2-w[0],y:(a.domElement.clientHeight||1)/2-w[1]}),extent(){h.updateMatrixWorld();let B=a.domElement.clientWidth,T=a.domElement.clientHeight,z=[],L=[];for(let Z of R())Z.applyMatrix4(h.matrixWorldInverse),!(-Z.z<=h.near)&&(Z.applyMatrix4(h.projectionMatrix),z.push((Z.x+1)/2*B),L.push((1-Z.y)/2*T));if(!z.length)return null;let G=(Z,Y)=>(Z.sort((J,F)=>J-F),[Z[Math.floor(Z.length*g)],Z[Math.min(Z.length-1,Math.floor(Z.length*E))]].map(J=>Math.max(0,Math.min(Y,J)))),[V,j]=G(z,B),[tt,K]=G(L,T);return{left:V,top:tt,right:j,bottom:K,width:B,height:T}},orbit(B,T,z,L,G=!1){let V=S,j=z*V,tt=G?Yd:no,K=j*(Math.tan(no*Math.PI/360)/Math.tan(tt*Math.PI/360)),Z=K-j,Y=Math.max(400,K*3),J=a.domElement.clientWidth||1,F=a.domElement.clientHeight||1,et=h.view;(h.fov!==tt||h.far!==Y||!et||et.offsetX!==w[0]||et.offsetY!==w[1]||et.fullWidth!==J||et.fullHeight!==F)&&(h.fov=tt,h.far=Y,h.setViewOffset(J,F,w[0],w[1],J,F));let pt=L?(u.set(p.x+L.x*j,p.y,p.z+L.z*j),u):p;e&&(l.fog.near=e[0]*V+Z,l.fog.far=e[1]*V+Z),h.position.set(pt.x+Math.sin(B)*Math.cos(T)*K,pt.y+Math.sin(T)*K,pt.z+Math.cos(B)*Math.cos(T)*K),h.lookAt(pt),D&&D.position.copy(h.position),h.updateMatrixWorld()},sky({top:B,haze:T,stars:z=0,starColor:L="#ffffff"}){D&&(l.remove(D),D.traverse(J=>{J.geometry&&(J.geometry.dispose(),J.material.dispose())}));let G=300,V=new me(G,24,16),j=V.getAttribute("position"),tt=[],K=new Ut(T),Z=new Ut(B),Y=new Ut;for(let J=0;J<j.count;J++){let F=Math.max(0,Math.min(1,j.getY(J)/G/.5));Y.copy(K).lerp(Z,F*F*(3-2*F)),tt.push(Y.r,Y.g,Y.b)}if(V.setAttribute("color",new Gt(tt,3)),D=new se(V,new ce({vertexColors:!0,side:Ne,fog:!1,depthTest:!1,depthWrite:!1})),D.renderOrder=-10,D.frustumCulled=!1,D.userData.backdrop=!0,z>0){let J=[];for(let et=0;et<z;et++){let pt=et*2654435761%6283/1e3,dt=.12+et*40503%1e3/1e3*.85,xt=Math.sqrt(1-dt*dt);J.push(Math.cos(pt)*xt*G*.98,dt*G*.98,Math.sin(pt)*xt*G*.98)}let F=new Zi(new he().setAttribute("position",new Gt(J,3)),new Ti({color:L,size:1.6,sizeAttenuation:!1,fog:!1,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.8}));F.renderOrder=-9,F.frustumCulled=!1,F.userData.backdrop=!0,D.add(F)}l.add(D),D.position.copy(h.position),a.setClearColor(K),e&&l.fog.color.copy(K)},render(){f&&l.children.some(B=>B.isMesh||B.isPoints||B.isLine||B.isGroup)?f.render():a.render(l,h)},cost(){let B=a.info;B.autoReset=!1,B.reset();let T=performance.now();this.render(),a.getContext().finish();let z={calls:B.render.calls,triangles:B.render.triangles,ms:performance.now()-T};return B.autoReset=!0,z},snapshot(){return this.render(),a.domElement.toDataURL("image/png")},dispose(){l.traverse(B=>{B.geometry&&B.geometry.dispose(),B.material&&B.material.dispose(),B.isInstancedMesh&&B.dispose()}),f&&f.dispose(),a.dispose(),a.domElement.remove()}}}var p_=Math.log(1.08)/100;function m_(i){let t=i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?400:1)*(i.ctrlKey?10:1);return Math.exp(Math.max(-100,Math.min(100,t))*p_)}function Xd(i,{yaw:t=.6,pitch:e=.3,dist:n=48,min:s=15,max:r=110,minPitch:o=.3,maxPitch:a=1.4,pan:l=!1,onChange:h,onClick:c,onHover:d}){let f=i.canvas,p={yaw:t,pitch:e,dist:n,x:0,z:0},u=new Map,M=1.55,x=.75,m=l?{pitch:e,yaw:t}:{pitch:M,yaw:0},y={pitch:e},S=!1,_=!l,w=!1,b=null,g=0;f.style.touchAction="none";let E=L=>Math.max(s,Math.min(r,L)),I=L=>Math.max(o,Math.min(a,L)),R=L=>Math.max(-.7,Math.min(.7,L)),k=()=>2*Math.tan(25*Math.PI/180)/(f.clientHeight||300),D=(L,G)=>{let V=k();p.x=R(p.x-(Math.cos(p.yaw)*L+Math.sin(p.yaw)*G)*V),p.z=R(p.z+(Math.sin(p.yaw)*L-Math.cos(p.yaw)*G)*V)},B=()=>{let[L,G]=[...u.values()];return Math.hypot(L.x-G.x,L.y-G.y)},T={pointerdown(L){u.set(L.pointerId,{x:L.clientX,y:L.clientY});try{f.setPointerCapture(L.pointerId)}catch{}u.size===1?(w=!1,b={x:L.clientX,y:L.clientY}):(w=!0,g=B())},pointermove(L){let G=u.get(L.pointerId);if(!G){L.pointerType==="mouse"&&d&&d(L.clientX,L.clientY);return}let V=L.clientX-G.x,j=L.clientY-G.y;if(G.x=L.clientX,G.y=L.clientY,u.size===2){let tt=B();g>0&&tt>0&&(p.dist=E(p.dist*g/tt),S=!0,h()),g=tt;return}!w&&Math.hypot(L.clientX-b.x,L.clientY-b.y)>(L.pointerType==="touch"?10:3)&&(w=!0),w&&(S=!0,_?(p.yaw-=V*.008,p.pitch=I(p.pitch+j*.008)):D(V,j),h())},pointerup(L){u.delete(L.pointerId)&&!w&&!u.size&&!L.button&&c&&c(L.clientX,L.clientY)},pointercancel(L){u.delete(L.pointerId)},wheel(L){L.preventDefault(),S=!0;let G=p.dist;p.dist=E(G*m_(L)),!_&&p.dist!==G&&z(L,G),h()}},z=(L,G)=>{let V=f.getBoundingClientRect(),j=i.aim(),tt=L.clientX-V.left-j.x,K=L.clientY-V.top-j.y,Z=G/p.dist,Y=(Z-1)*k(),J=p.x*Z+(Math.cos(p.yaw)*tt+Math.sin(p.yaw)*K)*Y,F=p.z*Z+(-Math.sin(p.yaw)*tt+Math.cos(p.yaw)*K)*Y;p.x=R(J),p.z=R(F)};for(let[L,G]of Object.entries(T))f.addEventListener(L,G,{passive:L!=="wheel"});return{get yaw(){return p.yaw},get pitch(){return p.pitch},get dist(){return p.dist},get x(){return p.x},get z(){return p.z},rest:()=>_?{yaw:t,pitch:l?I(x):y.pitch,long:!1}:{...m,long:!l},open(L){y.pitch=L==null?e:I(L),!S&&_&&!l&&(p.pitch=y.pitch)},set(L){Object.assign(p,L),p.dist=E(p.dist),p.pitch=_?I(p.pitch):m.pitch,p.x=R(p.x),p.z=R(p.z),h()},get tilted(){return _},tilt(L=!_){return _=!!L,_?l?p.pitch=I(x):(S=!1,Object.assign(p,{yaw:t,pitch:y.pitch,x:0,z:0})):Object.assign(p,m),h(),_},apply(){i.orbit(p.yaw,p.pitch,p.dist,p,!l&&!_)},dispose(){for(let[L,G]of Object.entries(T))f.removeEventListener(L,G)}}}var io=new W;function Gs(i,t){let e=i.camera,n=i.canvas.clientWidth,s=i.canvas.clientHeight;io.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse);let r=-io.z;if(r<=e.near)return null;let o=s/(2*Math.tan(e.fov*Math.PI/360));return io.applyMatrix4(e.projectionMatrix),{x:(io.x+1)/2*n,y:(1-io.y)/2*s,depth:r,px:o/r}}function Jd(i,t,e,n,s=8){let r=null,o=1/0,a=null,l=1/0,h=null,c=1/0;for(let d of t){let f=Gs(i,d.at);if(!f)continue;let p=Math.hypot(f.x-e,f.y-n),u=d.r*f.px;p<=u&&d.under?f.depth<l&&(l=f.depth,a=d.key):p<=u?f.depth<o&&(o=f.depth,r=d.key):p-u<=s&&p-u<c&&(c=p-u,h=d.key)}return r||a||h}var so=(i,t)=>(Object.assign(i.style,t),i),g_=30,x_=7,y_=4,__=500;function lh(i,t){getComputedStyle(i).position==="static"&&(i.style.position="relative");let e=`0 0 3px ${t.bg}, 0 0 3px ${t.bg}, 0 1px 2px ${t.bg}`,n=`color-mix(in srgb, ${t.bg} 72%, transparent)`,s=(D,B,T)=>{let z=document.createElement(D);return so(z,B),(T||r).appendChild(z),z},r=so(document.createElement("div"),{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",font:"13px system-ui, sans-serif",color:t.fg,userSelect:"none"});r.className="vgv-frame",i.appendChild(r);let o=s("div",{position:"absolute",left:"12px",top:"10px",right:"12px",display:"flex",flexDirection:"column",gap:"8px"});o.className="vgv-head";let a=s("div",{color:t.muted,textShadow:e},o);a.className="vgv-stat";let l=s("div",{display:"flex",flexWrap:"wrap",gap:"2px 12px",fontSize:"11px",color:t.muted,textShadow:e},o);l.className="vgv-legend";let h=s("div",{position:"absolute",left:"10px",right:"10px",bottom:"112px",maxHeight:"55%",overflowY:"auto",display:"none",flexDirection:"column",gap:"8px",padding:"10px 12px",borderRadius:"10px",background:t.bg,border:`1px solid ${t.muted}`,pointerEvents:"auto",userSelect:"text"});h.className="vgv-insights";let c=s("div",{display:"none",justifyContent:"center"},o);c.className="vgv-chip";let d=s("div",{position:"absolute",inset:"0"});d.className="vgv-labels";let f=s("div",{position:"absolute",inset:"0",pointerEvents:"none"});f.className="vgv-rings";let p=s("div",{position:"absolute",left:"0",right:"0",display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",padding:"0 12px"});p.className="vgv-controls";let u=s("div",{position:"absolute",display:"none",maxWidth:"260px",padding:"4px 8px",borderRadius:"6px",background:t.bg,border:`1px solid ${t.muted}`,color:t.fg,fontSize:"12px"});u.className="vgv-tip",r.appendChild(h);let M=40,x=24;function m(D,{label:B,title:T,run:z,off:L},G){let V=s("button",Object.assign({pointerEvents:L?"none":"auto",cursor:"pointer",minHeight:M+"px",height:"auto",minWidth:M+"px",width:"auto",padding:"6px 14px",margin:"0",borderRadius:"8px",border:`1px solid ${t.muted}`,background:t.bg,color:t.fg,font:"600 13px system-ui, sans-serif",boxShadow:"none",opacity:L?"0.35":"1",lineHeight:"1.2"},G||{}),D);return V.type="button",V.textContent=B,V.disabled=!!L,T&&(V.title=T,V.setAttribute("aria-label",T)),V.addEventListener("click",j=>{j.stopPropagation(),z()}),V}let y=D=>{let B=D.canvas.getBoundingClientRect(),T=r.getBoundingClientRect();return{x:B.left-T.left,y:B.top-T.top}},S=null,_=[],w=null,b=!1,g={},E=null,I=[],R=()=>{let D=l.querySelector(".vgv-mark");if(D&&D.remove(),!E)return;let B=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);B.className="vgv-mark",s("i",{width:"9px",height:"9px",borderRadius:"50%",border:`2px solid ${t.warn}`,boxSizing:"border-box"},B),B.append(E)},k=()=>{if(h.style.display=w&&b?"flex":"none",h.replaceChildren(),!(!w||!b)){if(w.plain){let D=s("div",{color:t.fg,lineHeight:"1.35",fontWeight:"600"},h);D.textContent=w.plain}w.about&&(s("div",{color:t.fg,lineHeight:"1.35"},h).textContent=w.about);for(let D of w.insights||[]){let B=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"},h);s("div",{color:t.muted,flex:"1 1 160px",lineHeight:"1.35"},B).textContent=D.text;let T=[...D.run?[{label:D.label||"Show",title:D.title||D.label||"Show",run:D.run}]:[],...D.extra||[]];for(let z of T)m(B,z,{minHeight:M+"px",padding:"4px 10px",fontWeight:"500"})}}};return{stat(D){a.textContent=D||""},explain(D){w=D||null,l.replaceChildren();for(let B of w&&w.legend||[]){let T=s("span",{display:"inline-flex",alignItems:"center",gap:"5px"},l);s("i",{width:"9px",height:"9px",borderRadius:"50%",background:B.color,display:"inline-block",flex:"none"},T),s("span",{},T).textContent=B.text}w||(b=!1),R(),k(),this.controls(g)},card(D){b=!!D&&!!w,k(),this.controls(g)},mark(D){E=D||null,R()},rings(D,B){for(;I.length<D.length;){let V=s("div",{position:"absolute",left:"0",top:"0",borderRadius:"50%",boxSizing:"border-box",willChange:"transform"},f);I.push(V)}let T=y(B),z=D.length>g_,L=i.clientWidth<__?y_:x_,G=l.querySelector(".vgv-mark i");G&&(G.style.background=z?t.warn:""),I.forEach((V,j)=>{let tt=D[j],K=tt&&Gs(B,tt.at);if(!K){V.style.display="none";return}K.x+=T.x,K.y+=T.y;let Z=Math.max(4,Math.min(24,tt.r*K.px))+4,Y=z?L:2*Z+(tt.n>1?8:0);z&&(K.x+=(Z-4)*.7,K.y-=(Z-4)*.7),so(V,{display:"",width:Y+"px",height:Y+"px",border:`2px solid ${t.warn}`,background:z?t.warn:"",boxShadow:tt.n>1&&!z?`inset 0 0 0 2px transparent, inset 0 0 0 3.5px ${t.warn}`:"none",transform:`translate(${Math.round(K.x-Y/2)}px, ${Math.round(K.y-Y/2)}px)`})})},controls(D={}){g=D;let{at:B="bottom",lines:T=[],buttons:z=[]}=D,L=w&&B==="bottom"?[...z,{label:b?"Close":"Insights",title:b?"Close the insights":"How the notes relate to this view and how to improve them",run:()=>{b=!b,k(),this.controls(g)}}]:z;if(p.replaceChildren(),so(p,B==="centre"?{top:"50%",bottom:"auto",transform:"translateY(-50%)"}:{top:"auto",bottom:"18px",transform:"none"}),T.forEach((G,V)=>{s("div",{textAlign:"center",textShadow:e,color:V||B!=="centre"?t.muted:t.fg,fontWeight:V||B!=="centre"?"400":"600",fontSize:V||B!=="centre"?"13px":"14px"},p).textContent=G}),L.length){let G=s("div",{display:"flex",gap:"8px",alignItems:"center",justifyContent:"center",maxWidth:"100%"},p);L.forEach(V=>m(G,V,V.wide?{maxWidth:"70vw",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}:null))}},chip(D,B){c.replaceChildren(),c.style.display=D?"flex":"none",D&&m(c,{label:`${D}  \u2715`,title:`${D}. Clear`,run:B},{borderRadius:"18px",fontWeight:"400"})},labels(D){d.replaceChildren(),_=D.map(B=>{let T={position:"absolute",left:"0",top:"0",whiteSpace:"nowrap",color:B.color||t.fg,textShadow:e,font:`${B.strong?"700 15px":"12px"} system-ui, sans-serif`,willChange:"transform",background:n,borderRadius:"5px",padding:"1px 5px"},z=B.run?m(d,{label:B.text,title:B.title,run:B.run},Object.assign(T,{minHeight:x+"px",minWidth:x+"px",padding:"3px 5px",border:"none",background:n})):s("div",T,d);return B.run||(z.textContent=B.text),{l:B,n:z,w:z.offsetWidth,h:z.offsetHeight}})},tip(D,B,T){u.style.display=D?"block":"none",D&&(u.textContent=D,so(u,{left:Math.max(4,Math.min(r.clientWidth-264,B+14))+"px",top:Math.max(4,T+16)+"px"}))},room(D){let B=y(D),T=D.canvas.clientHeight,z=p.firstElementChild,L=z&&g.at!=="centre"?p.offsetTop+z.offsetTop-B.y:T;return{top:Math.max(0,o.offsetTop+o.offsetHeight-B.y),bottom:Math.min(T,L)}},under(D){S=D},place(D){let B=r.clientWidth,T=r.clientHeight,z=[],L=y(D);for(let{l:G,n:V,w:j,h:tt}of _){let K=Gs(D,G.at);K&&(K.x+=L.x,K.y+=L.y);let Z=!!K&&K.x>-j&&K.x<B+j&&K.y>-tt&&K.y<T+tt,Y=0,J=0;Z&&(Y=Math.max(6,Math.min(B-j-6,G.side==="right"?K.x+(G.dx||0):K.x-j/2)),J=Math.max(Math.max(34,o.offsetTop+o.offsetHeight+6),Math.min(T-110,K.y+(G.dy||0)-tt/2)),Z=!z.some(F=>Y<F[0]+F[2]&&Y+j>F[0]&&J<F[1]+F[3]&&J+tt>F[1])),V.style.display=Z?"":"none",Z&&(V.style.transform=`translate(${Math.round(Y)}px, ${Math.round(J)}px)`,z.push([Y,J,j,tt])),G.run&&(V.style.pointerEvents=Z&&S&&S.x+L.x>=Y&&S.x+L.x<=Y+j&&S.y+L.y>=J&&S.y+L.y<=J+tt?"none":"auto")}},dispose(){r.remove()}}}function Fi(i,t,e,n){return i.stat(e),i.controls({at:"centre",lines:n,buttons:[{label:"Open the graph",title:"Open the graph",run:()=>t("graph")}]}),{targets:()=>[],click(){},update(){},stat:()=>e,today:()=>null,api:{empty:!0}}}function M_(i,t,e){let n=lh(i,e.theme),s=e.onAction||(()=>{}),r=Fi(n,s,"No 3D graphics",["This view needs 3D graphics (WebGL).","It is switched off or not available here."]),o=()=>null;return{view:t.id,resize(){},fits:()=>!0,keyAt:o,noteAt:o,pageAt:o,mark(){},update(){},stat:r.stat,today:o,turn:o,snapshot:o,extent:o,cost:o,tilt:()=>!1,api:r.api,dispose(){n.dispose()}}}function jd(i,t,e){let n;try{n=wl(i,e.theme,typeof t.stage=="function"?t.stage(e.inputs):t.stage)}catch(I){return console.warn("vault-graph-views: no 3D graphics:",I.message),M_(i,t,e)}let s=lh(i,e.theme),r=0,o=!1,a=null,l=new Map,h=!1,c=0,d=!!e.motion&&!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches);n.canvas.addEventListener("pointerenter",()=>{h=!0}),n.canvas.addEventListener("pointerleave",()=>{h=!1});let f=()=>s.rings(l.size?b.targets().filter(I=>I.key.kind==="note"&&l.has(I.key.id)).map(I=>({at:I.at,r:I.r,n:l.get(I.key.id)})):[],n),p=null,u=()=>{let I=s.room(n);return!p||Math.abs(I.top-p.top)>12||Math.abs(I.bottom-p.bottom)>12},M=()=>{(n.changed()||u())&&E(),_.apply(),b.frame&&b.frame(),s.place(n),f()},x=()=>{if(r=0,!o){if(d){let I=performance.now(),R=Math.min(.1,(I-c)/1e3);c=I,b.tick&&b.tick(I/1e3,R),t.drift&&!h&&_.tilted&&_.set({yaw:_.yaw+R*t.drift})}M(),n.render(),d&&m()}},m=()=>{!r&&!o&&(r=requestAnimationFrame(x))},y=(I,R)=>{let k=n.canvas.getBoundingClientRect();return _.apply(),Jd(n,b.targets(),I-k.left,R-k.top)},S=()=>{s.tip(null),s.under(null),a=null},_=Xd(n,{...t.home,onChange:m,onClick(I,R){let k=y(I,R);k&&(b.click(k),S(),m())},onHover(I,R){let k=y(I,R),D=n.canvas.getBoundingClientRect();n.canvas.style.cursor=k?"pointer":"",s.tip(k&&k.tip?k.tip:null,I-D.left,R-D.top),s.under(k?{x:I-D.left,y:R-D.top}:null),m(),(k&&k.kind+k.id)!==(a&&a.kind+a.id)&&(a=k,b.hover&&(b.hover(k),m()))}}),w=()=>{_.tilt(),b.relabel&&b.relabel(),E(),e.onTilt&&e.onTilt(_.tilted)},b=t.build({stage:n,frame:s,orbit:_,invalidate:m,lift:w,...e}),g=I=>n.fit({...I,dist:t.home&&t.home.dist||48,room:s.room(n),fill:t.home&&t.home.fill,also:b.framing&&b.framing(),keep:b.keep&&b.keep()}),E=()=>{_.open(null);let I=_.rest();if(_.tilted&&!I.long&&(n.camera.aspect||1)<.85){let R=[0,.2,.4].map(B=>({...I,pitch:Math.min(t.home&&t.home.maxPitch||1.4,I.pitch+B)})),k=R.map(g),D=0;for(let B=1;B<k.length;B++)k[B]>k[D]*1.12&&(D=B);_.open(R[D].pitch)}g(_.rest()),p=s.room(n)};return E(),m(),{view:t.id,resize(){n.resize(),E(),m()},fits:()=>!b.fits||b.fits(n.camera.aspect||1),keyAt:y,noteAt(I,R){let k=y(I,R);return k&&k.kind==="note"?k.id:null},pageAt(I){_.apply();let R=Gs(n,I),k=n.canvas.getBoundingClientRect();return R&&{x:R.x+k.left,y:R.y+k.top}},mark(I,R){l=I instanceof Map?I:new Map(Object.entries(I||{})),s.mark(l.size?R||"needs attention":null),m()},update(I){b.update(I||{}),S(),E(),m()},stat:()=>b.stat(),today:()=>b.today?b.today():null,turn(I){return I&&_.set(I),{yaw:_.yaw,pitch:_.pitch,dist:_.dist}},snapshot(){return M(),n.snapshot()},extent(){return M(),n.extent()},cost(){return M(),n.cost()},tilt(I){return I!==void 0&&!!I!==_.tilted&&(_.tilt(I),b.relabel&&b.relabel(),E(),m()),_.tilted},api:b.api||{},dispose(){o=!0,cancelAnimationFrame(r),_.dispose(),b.dispose&&b.dispose(),s.dispose(),n.dispose()}}}var qd={source:"PDB 5F9R (Jiang et al., Science 351:867, 2016) and 1BNA (Drew et al., PNAS 78:2179, 1981); public domain",q:.55914,lo:[-59.037,-52.177,-45.243],radius:1.8,protein:8622,rna:[[1,23],[2,18],[3,14],[4,16],[5,14],[6,14],[7,15],[8,15],[9,15],[10,15],[11,15],[12,16],[13,15],[14,15],[15,13],[16,16],[17,17],[18,13],[19,15],[20,14],[21,14],[22,14],[23,14],[24,10],[25,14],[26,14],[27,21],[28,22],[29,17],[30,15],[31,15],[32,17],[33,16],[34,18],[35,15],[36,16],[37,19],[38,15],[39,13],[40,17],[41,15],[42,19],[43,20],[44,16],[45,17],[46,17],[47,20],[48,20],[49,18],[50,16],[51,15],[52,17],[53,14],[54,17],[55,18],[56,16],[57,16],[58,15],[59,18],[60,16],[61,17],[62,15],[63,15],[64,17],[65,16],[66,17],[67,16],[68,17],[69,16],[70,16],[71,15],[72,16],[73,16],[74,17],[75,20],[76,16],[77,20],[78,14],[79,15],[80,16],[81,17],[82,18],[83,19],[84,19],[85,19],[86,15],[87,14],[88,16],[89,14],[90,18],[91,19],[92,20],[93,14],[94,15],[95,18],[96,15],[97,17],[98,19],[99,22],[100,20],[101,16],[102,17],[103,14],[104,15],[105,17],[106,19],[107,22],[108,19],[109,17],[110,16],[111,16],[112,15],[113,16],[114,15],[115,20],[116,20]],target:[[1,15],[2,15],[3,16],[4,16],[5,16],[6,15],[7,16],[8,15],[9,14],[10,18],[11,19],[12,16],[13,16],[14,18],[15,15],[16,15],[17,16],[18,14],[19,16],[20,15],[21,15],[22,13],[23,16],[24,17],[25,14],[26,16],[27,14],[28,18],[29,17],[30,17]],other:[[12,21],[13,19],[14,18],[15,16],[16,18],[17,19],[18,13],[19,22],[20,19],[21,14],[22,14],[23,15],[24,14],[25,16],[26,15],[27,15],[28,16],[29,16],[30,22]],spacer:20,pam:[[10,21],[9,22],[8,23]],flank:[[7,24],[6,25],[5,26],[4,27],[3,28],[2,29],[1,30]],step:{turn:.62351,rise:3.2376},pair:[[9.699,0,-2.305,0,0],[10.839,.901,-2.582,0,0],[9.939,-1.059,-1.289,0,0],[8.473,.907,-1.868,0,0],[8,1.916,-2.762,0,0],[6.881,2.551,-2.001,0,0],[5.884,1.565,-1.789,0,0],[7.28,2.993,-.605,0,0],[7.569,4.393,-.583,0,0],[6.113,2.528,.278,0,0],[5.076,2.087,-.754,0,0],[4.225,.946,-.343,0,1],[2.882,1.115,-.303,0,1],[2.389,2.221,-.546,0,1],[2.101,.031,-.017,0,1],[2.619,-1.208,.254,0,1],[1.832,-2.138,.454,0,1],[4.007,-1.353,.26,0,1],[4.641,-2.674,.601,0,1],[4.803,-.254,-.061,0,1],[-9.607,1.703,2.313,1,0],[-10.67,2.703,2.57,1,0],[-9.986,.564,1.436,1,0],[-8.324,2.485,1.789,1,0],[-7.756,3.509,2.615,1,0],[-6.674,4.18,1.825,1,0],[-5.519,3.332,1.755,1,0],[-7.034,4.586,.4,1,0],[-6.674,5.949,.158,1,0],[-6.253,3.555,-.414,1,0],[-5.004,3.39,.428,1,0],[-4.379,2.059,.236,1,1],[-4.984,.831,.172,1,1],[-4.103,-.178,.07,1,1],[-2.905,.441,.079,1,1],[-1.572,-.063,.016,1,1],[-1.289,-1.392,-.053,1,1],[-.579,.825,.041,1,1],[-.854,2.124,.134,1,1],[-2.04,2.718,.212,1,1],[-3.03,1.798,.18,1,1]],tails:{near:{o:[46.898,-16.831,-6.652],x:[.205,-.031,.978],y:[-.292,-.956,.03],z:[.934,-.292,-.205],phase:1.8705},far:{o:[-33.927,-16.831,-6.652],x:[-.732,-.357,.58],y:[-.659,.585,-.472],z:[-.17,-.728,-.664],phase:1.8705}},atoms:"TxsjTBsjTB4lTR8kTBklSh0nSSAoSyAqTB4rRx8pSyIrTSMtTCUuSycuTyMsUCUrUScsTyYoUSkqTygnUSsmTSUxTygzUSczSyc0SSYzTys0US03UC43Ui4yVC8zVC4uUy47VS87VTE8VzQ/VTRBVjU7VTU4VTc3WDQ3WTVAWTZCXThCWjREWTdHXDRIWjpCWzxCXD5EWz1GWj5AWDw+Wz8+Vz48Xj9DX0BFYUJEYUJCYURGY0ZFZkdCY0hHZUZJYUhIZkNEaEBCaj9AakFFa0NGbEVFa0NJZj9BYT5AZjtCZDtEYzs9YTo8YjY6YTs6Xjo4YT46YDY+YDQ+XjI8XDM8XzE6Xyw4XTE2YDE1YjI1YS8zZDE0Yy8zXy0yYSsxYywwWyw4Wyo4WSk2Vyo2Wik6WSc1VyQ0WCI0ViUvWSkwVCM0UyE1UiAzUSIyUiE3UCI3VCI5TiI5UB0xThwyTR0zURsvVBswURstTRoxShkxSxg0SRg1SRgvRhgwRRgyRRguTRYzTRU1UBU4TxM0Txg3URo5VRk7UBk8TRk8TBs9TBc8Shs9SRc8SBk9Rho9VBk3Vxg2WBo1VxszVxY1Whs1XRoyXR41Xxw2Xx8zXBwtXx4tWh0rWB4tWR4vXxorYhsnYBomYxgrZRkqYx0nZB0kZh4jaB8lYh8jZx0haSAfZyAdahweayIfayQebSQdbyQdaiYgaCYhaCYkZiUgZSYlZCUhYyUkbCYabiYZcCgabyobbScWcigZdykXeCocdCcedS0Xdy4Wei4Wei4YdjAVdDETczMTdDARezAVfTEVfy8Ufi4Sgy0UhCsVhioVhS4ShjAUhjAWhzITgioXgygYgiUXgSUWgigbgCgbgyscgyQZgiEYgCAZfh8YhB8ZhyAZhyEXiB8afyEbfSEceiQafCEfeiEZdCMYeCAVeiETfCIUeyARfiISfSERdSAacx8edR4ecR4achwaciAfbx8jbiAjcyEjdiEjcyAmeCIkbx0kbhwpbBklax4oaB8sZx4qbCIqaCAuZCIvZSQuZh8xZhsxaR0yYiIvYCQvXiYyXiQuZig1YSU3YCc5YyM3YCU7ZCo3Ziw4ZS45aDQ5ajQ5ZzI9ZzY5aDg4aDo7Zzo2aDw1ajw0Zj40bzs9bjg+cDc/bDlAbUA8bUI7bUQ/a0M5aUM7aEY7aEE7ZkY9ZUI8ZUQ9cEg+bEk+cUo+dEk9dEc+dUo7bUpBbE5Aa0tFa0lGaE5AaFA/Z1JDalZCZ1hBbFdCblVCcVZCcVlCclVCaFlEZltFZ11DaV1CZVtHZ1xIZFlIZV9EZ2NEZ2VEZGJBZ2JGamVIa2dIZ2NLaGRNZ2NPZ2FPZ2RRbGNIbmRHb2ZFcGdFcGJHbmVDbmZBbmtBbWU/bWM/bWc9a2lDa21Fa29EZm1FZG1GZGxJYmhIY2pMbGxHbm1IcG5HcHBHbmxKbWxNamtMbmpPc25Ec3JCdGxCdmtEdmpGeGlHeWdFb3ZBa3I9aXE8Z3A9aGw9ZW0/bXRDbXZFb3lGa3ZHbHRJaXVHcXZGc3ZGdXpFdXRHdXhAdXxAdHc+dnU9dXM7c3I8c3A7dHA5cW87cXtAcH1AcYFCbXxAbHw+anw9aHo+Z3g9Z3g7Znc+cX5Ecn9GdIBFdYNFc35IcX9Lc39NdX1Ndn1Pd39QeHxQdn9FeIBEeIJCeYRCen5De31FfX5He3tGfX1Je3lIfXtKfnpMd4FAd4M+doU/doc+dYI8c4E8doA6dIVAcodBdItDcIdCboZBbIRCaoNAaIFCZ4E+dYhEeYxFeIdIeohJfYdJfYVLf4RKgYVJgIJMeolCfIpBfI5AfYg/foo9gIs+gow9hI0+d5I/dY49dY06d4w6c405dpBCdpJEeJVEdZFGc5BGcY9Jco1JdY5MdIpMepJEfZNEfpdCf5FEf5BHgZNEf5JJfJRAfJU9e5c9e5k8e5M7fpE7d5k/eZ0/dZlAc5c8cZY/cpY7cJQ+cJQ8b5M6fp9De5tGfJ1Ifp5Iep9IgJxAgaA+gpo/hZc/hZc9hpZBfp49fZ87fKI8faM6e546ep83d583dp04d6A1e6I+e6Q/fag/eaRBd6NBeaZCdaNDgaZAhac+g6RCgqVFgKZFg6RGf6ZHgqRJgKVJg6U6h6g5gqQ4g6Q2g6k5hKw4h645gq03f604f6o5fq45ha08hq4+i64/ha5Ag7A/hLI/hbNAgrQ+iao+iqY/jaVBjKREjKdFjKo7jqo5j6w6ka05jao3jq47j7A7kbA+krE+jbI8jLM6irU7i7c7ibk8kK4/ka5Bk6xBlqxBkaxGjq9Ek6pAlKg/kqY9laZBl6RBl6M/mKRDlac7lKY5lKM5k6I3lqc3mac3maU5mqg2lp09mJ85mqA6lJ8+k5pAkqBCkZ9Ekp5Ijp1Hj51IkJw+jpo+j5g9j5Y9jJs9ipxBiZ49iZ5Ch58/h59BkZk7k5c6lJY7lJM7lJg4kpk2kZs2kpk0kJw0kJszlZc9lZRAlpJBmJdAmpg/nJpBmptCm55Ak5VBkpNCkI9CkJVDkJZGkZhGjZdGkYw8jpA7jI87ipA9ipI+iI89lI49lo08l4w/mYs/l447mZA8m5E6m5A4m5M7loxBl4xDmYlFlY1Fk4tFlohClYRBlYFClIBEln9AlH5Fln1BlXxDmoU/n4dAnIY7moU5mIU6m4c3ooQ/o4c+ooc8pII/poJAo4A/pYg/poo+p4k8p4s6qItAqY0/q45BrJBArI1CqIc7qYY5qIc1qoQ5q4M3rIA3rH85rH81pYY4o4Y2oYk2oIk1oYQ2o4I1pYI0ooA2oYw5o482oY07n482n5E0opU0nZIzn5Q4oJY5oZY7opQ7npg5n5s5n5w7oJw4oJ47oJ45opc9o5c/n5VBo5lApppAqJlBqpk/p5dCo5RCopJEn5FHpJBEppFFqJBGq5FHq5FJqpBLrZJJnpdInphGophKpJdNppZKppZOqJZMmZZImZhJmJlHmJRKmpNLnJRLmZpLmJxLmJ1Nl5tPlp9NlpxRm55Kn6FGnqJLm6RNnKFPmaVPm6FRmaNRn55HoZ1Fo51GpZxFpJ9Hpp9Ip55KpZ1Lp6JJpaNLpqJNo6RKqZ5Lp5xRq5tNrJpLrJlPrplLqZ9QqaFTpqFVqqNTqqRQqqVVo6NSoKBUoaRQo6ZQo6dRo6dNop5SoJxSoZtVn5tWoZpQo5xVpJtYopxbp5tYp5taqJpWop9ZoaFan6BbnqBdoaNZnZ9Zm55ZmZxdmp5XlZ5Yl5pXk51ZlZlYk5pYkZlZnJhcnZlenJhgnpdbnJNZnpZWm5NWnZRVnptfn5xhnJxkoZ1hpJxipJxkop1mpZplnJ9imqBjl59lmqNimKRkmKdjlqhllqplmJ1hlphflJ1fkaBhlKFekaNhlKNekqdgl5VjlpJgmJVllpdnlpllkJVgkJdgj5JjjpRkkZFljpRfjJZdiplfi5RbipZaiZNdi5hYiJtliJVlhJNjiJFjg5Fiho9ig45hjZxli6BkkJxlkptpkZdpkphriaBfiKJfjZ5djKBbjaJbjZ9YiJ5ghZ5ghaBihKJihJxhhJpfgppegZhdgJZef5dgf5Rdhp9khaFmhaVmh6BohqJrh6Fth6NviKJxiKRliaZkh6pjjKZjjahijapkjqxkj65mhahfgqpfhaZch6VZiKlbgKdifqtkf6VkfKZlfqNigqtng61mga9ng6pqgqhrgKdqhKdsha1mhq9lg7Bhia9kirFjhbNjg7VhhbZghbhfgrZig7hkgLVkibZeibVbiLNbjLVfjLZii7dijbRjirZajrRWirdWirdTirlRirhPirpNi7FXjK9Wja9Ui7BSjK1Yjq1Tj6xRi6pRkatQkqpOkalNk6xNjKtNiqpMiaZMiqtJiKtIhqxJiKxFjaRLjaNOi6FOkKRLkaRIk6RIlaZJl6ZJmKVHmKhKjaRQjKNSiaFTjqRUkKRUkaVWkaJUiaVRhqVRg6FRhadQhqlSgqdRhaxShqJOhaBMhJxOh6BKhJ1IiJxJhJtHiJpIhZdGiJtQhplTi5tRj5tQjJlOhp1UhJ1WgZpVhJ9XgZ1Tf51Sf5pRfZlRfp9QfqFRfaNPfKFTgJpPgZdOgJNPg5dMgpZSgpRUf5FVhJRVg5JZhpFXg5BbhY9afJVWeZNVe5hXfJlZe5tafZ1beZRQeJBPeZVOeJhPeJRMeJlNfI5Pe4pQf45OgItNgotMg4lLhYlKeY5YfYtWf4pVf4dUgItUgYdTgopTgohSdo1VdY9WdI5ZdI9ac49Uco1Tco1RcI5PbopPbY5Ocotbb4pYbIhbaotca4VdaYdgbYZhaohjbIdjaIlaZopaZIlbYolbZYpXZ4xWaYtVZo5Vao1UZ5BUao9TY4dfX4hhZIVgZoNfZ4JhZIFeYophYYxiYI5hYZBgYo1kZItlYY9mZYxnXY5hXJBfXJJhXJJjWY9fWY1dV41cVY5eVoxaXJRfXJdgX5hgYJdfX5liYppmYJpnYpxiYJ5iYJ5kX59gZJlmZZlpZ5tqaZtqZpdqZZVqYpVqZZRnZp1qZ59rZ55vZqJraKRraaRtaKVpa55ubJ1wa6Fzbp5wb55tbJ9saZ5zZ591aZ93a6B3ZZ11aJ15aZ17bZx8aJx9a5p5bZh5cJZ7b5l4cZh3bJd9bZZ/a5WAaZaAbpiBa5OBaZGCaJOEZpOEao+DaI2EbI6BapSGaZWIZ5eHZZeJa5eJZ5mGZpuGY5qFYZqGZ52EY5iDYZiCXpaEYpZ/ZJd8Ypp9YJOHX5SJXZSKYpGIYJaKX5iMW5mMYZqMY5mOYJyOZZqPXZqJV5qIW5yFWZ6EWp+CXJ+BWKGCWpeGWJWGVZSIWZOFWJKDWZCCVpGEWJSKV5ONVpWOVJWPWZOOWJKRW5GOVpeNVZmOUZqNVpyNVZ6NV6CMWKCLVqKNUpmKUJiJT5aKTJaKUZiGUpaGUpqFUJSKT5KLTJKOUJCLT5SPTpWRTJeRSpaTUJaTTJiQSpqPSJmORpqOS5yOTZ6PTqCOT6CMTaKPSJeNRpaLQ5WNR5SKRZKJQ5SHRpCHRZKRSJKURY+QRJOURJSXQ5KYRJKbQ5aYQpCXQo6YRIyZRIubQIyWPouWPI2WPI+VOo2YRoyYSIuYSoyXS4uWSIiYSYeZS4iaSYWaTY+XT42YUI2aTpGYTJGaSpCaUY2WU4uXVYyWVo2UU4mWUYeWVYeXUIWVV42YW4qYWpCZWJKaVpGbWJSYXY2WX4yWYoqYYY2UYI2aYY2cZI2cZYydYYudYougZY6aZ46ZaYyYa4yYZ4uXaYmVaoqTaIuRZ4eVaIWTZoaXbImTbYqQbYeOcImRcoqPcYyOdImOa4qNaomKbIeHaIuKbYuIb4uGcYmHc4qHcI2GcYeHcoWHcYKHcoCHdIWJb4OIbYGIa3+Fa4GKa4OCbYOAbIN+aYWCZ4WDZYOCZ4aFb4OBcYN/coGAdIF+c4WAdYZ+cn+Bc32BcXt9cnuDdXp+dXl8dHd8dXV8eHl7cnd8cHV8bnV7bXd6cHR+cXF/cXCBcG99bHN7anN6aXZ9aXB7ZnB6Z3Z5ZXh6Y3h+ZHh4Y3R8YnOCYHF9X3B+ZXJ/Z3KCZ3WDZ3WFaXGBZ3eCZ3mDZXqGaHuBY3mDYHmEX3mIX3iCXHiDW3qDWneBYXaGYXSIYXaMYnKIZXiNZHqNY3uPaHiMaXaLaHSKa3aLY3uLYn2LX3+OYX+JY4GIY4KLZoCIXHuOW3qSWnmMW3eMWXqKWXWOX3iSYHmWYXaSYX6VX3+ZYoCUZICTZn6VZ3+WZnyUXX+WWH2XWYKXWoSYWoSaXYWXWX2aWHubVXubVX2cWXqdWnyeW32cVHqbUXqbUHuYTnuYUnuXUnqSVHmSU36TUn+RUICQToCST4GOUHmRUHeQUnqNTnaPU3aMUneIUniGVXSJUHaITnaHTHmHS3mGTHSHSnSFSnWESXKFTXqJTHyKS4CIS4KHTYOGToSESYSHSYaKSIiKSYSMT4OIUYSIU4KHVIOGUoWLUoCIVH6HVX2DUX2BUn9/U399Tn2BUoR/VYR/VoR9UoaBT4eATYZ/T4mBWYOBXIB/WoODWYCFWoWFWoCHWX19V3t+V4F4WYN2VIN4VIR2VYZ2VIJ0WoR5XIV5XoR4YIV3XYd7W4h8XoF5YIB4YH92YX11YX56YX99YX1/ZIB8Xn91Xn5yXXxyXXtwXHt0Wnl0V3tyWnh3XHd7XnZ3Vnh0VHhzUXV1U3ZxVXZvUXZvUnl2UHl4TXl3TXl1UXt6U3x4U3x2THl5SXl5SHt7SXp9SHd5Rnd4RXl4RXV3Rnx7Q319QX5+RYB8Qnt8QHp8P3l+PXl/P3h6QXiAQHiCQHqGQnWDQXWFQn6EQICGRX+DR32DSX6DR3uEPYGCO4CBOYGBPoN/QIWAQYZ+QIWCQ4d+QoeCQ4iAO36COXyBNX1/N3yENnqENXqGNXmCOXx9N317N3h7OX15NoB3OX90NHt5Mnl4NHd3NHV2MHl3NXh1N3dzOXd0Onl1NnhxNnZvNXRvNXJvM3RxO3ZzPXZzPXlwPnRyQXNyQnR0QnJxQHlzQXtyRHxyRX10QH5yRntxSHtxSX1wSX1uSXhxS35xTYBwT39wUH5xTIJxSoNxSoZySYNvUYBuU4NrVH1sVn1tVXlqWXlsVoNtWYZoWYZuW4dyV4lwWYJqW4FoWYFlWoJjXH9oWn1pV4BmVYBjVYRkU39kVINgVIVfUYZfUIhfVYZdVIRbUoJcVYRZT4RgTYVgS4dkS4NgS4FiTIJeToZkTodnTIppUYdoUIdsUopqUIlvU4xtUotvUoxxTotlSY5nTo9kUJBlUZBnUpFjR4xjRYtlRItmRothR41fSY5fRo1dRodoRIhsR4VoR4NmSYJmRYNlR4prSIxtRI5vSo1tS49vSpFuSo5xQ5BrQY9rP5BsQ5JoRZRoR5NpRZVmQY1qP4tqPIttP4loPYdoPYZqPIdmP4lwPop0QYdxQod0Q4V1RYl0QI9zPpBzPZF1QpBzPZBxO5FwOZBxN5ByOpJuOY1xOItyOIt1Not2OYlxOox5OY96OZB8PIt6Po16PIl5P458OZF4OZN4PZR4O5d4PZl4Ppl6QJp7PJt3Opx4OZt6OZ13PZd8Ppd/QZZ/Q5h/PZaAQZR+RJN/RZN8RZJ7RJF/R5V8SJV5TJV4R5d4S5d7Tph7T5Z8Upd8Tpp9TJx8Spx7TZ59T5R9UJN+U5F9TpGATZGCSpKATI+DUJF6UZB4U5J3VJB1T5B3TY54S413Tox6Sot3TYp6S4p5U5R3VZV2WZV2VJh1VZt4UZt3WJV7XJJ7V5V+WY56W453XY13V4x6WpB2W5BzXZF0X5BzWZFyXpN1YJR1ZJN2YJd2Xpd4Xpd6XJh3YpB6Y455ZY55YI98YY5+YpB/X4x/Yo13Y4t1ZotzYYp0YItyZI5zZpByaJBzapByZZJxaJB1apF3a453bo54apJ5aox3a4p4bYd2aYl5aod7aId3aIV8bIlyb4lxcIdxa4pvcItyc4tydYx1c45ydI9vdpFwdY1uc4h1dId3eIh4c4V3dIR5eIZ1e4V0foh0e4Nzeolze4tye45ze5ByeolufY1ufYhteZB3e5F4fZB5eI95fJN3fpR4fpZ6fZh5f5V2fpZ8fpd+fJl+eph/gJl+gZqAgph9fJt9ep19e555e59+eaF+eqN9d6F/d556d593d6J3d6N1dJ52dJ90cqB4eKN5eKZ4e6l4d6d7fKV4f6V4gKh0gKN4gKJ6g6R4gKN9fqVzfqZxe6VweqRxgKRwf6RtgKJwe6VteaVseKJpeKdrfp1rfqBoepxse5tufJhtfZdveJpvd5tteJ1se5drfJVqfpVqgJRre5Roe5JnepBpepFlf5dpg5hqgplmgJlkgplshJpuhpdwg5xvgpRxhZFxgJJxgJByhpBsipBthpBphI9ohIxpgotriZRti5VujpNxi5duiphrjZhviptripRyipN0i5B0jZB1iJN2io9zi4xyjYxyj4tziYtwh4pxholvhIdwg4ZsgYVvkZBtlZJtlo9ql5JsmJFrmpFqk5F1k493lY93kpR2kpZ0lJVykZd0kY53kox5lYl6j4t6jY17i4x8i4l8iY19k4p2lIh1mId2k4hyl4VwlINul4Nvmox0nYp3mo50nY90n45znZF1oJB0oJF1m4x7m4p8nYl9mY59mZB8l5J9lpF/l5R9mYZ8nIJ8l4R8lYZ+loeAk4Z9nIV5nYR3oIR4oYN5nYV1n4Rzn4Fzn4VxoId5o4d6pYV9o4p6oot4pYt7oYZ+oYWAo4GBnoWBnoaDn4SFnoiEoIF+oX5+pHx+n318n3t8n3l+nXp6pH98p397qX99qn59p4F5poF3p4J1poJyp4RxqIF+qoKBqX+Cq36DqYSCp3+Dp32EqXmFpHyFo36GoX2GpH2JqHqBqXiArXaBqXd9qnZ8pnZ9rXqAr3qAsHqCsnmDsH1/sH18sX97sX94tHx4sn11r3uEr3qHsXeIrnyIrnyLrH2Nqn2MrX6PrXSIrnGIqnSJqXeLp3aMpnSNpniMrXKFrXF/q2+CqW6Ep22Dqm2GsnN/snF9s3J7tHSAtXKCsnKDsm99s217sWx4tGt8smp+sWuAsm2Br2qBr256rW15rG93qm92qmx6rXR2rnZ3rXh2rnl0rntzq3x3rH90r3JzsHFxrnBwrnBtsnBxrG9xq21wqG5wp25uqmtxqGlwqGdxqWdzpmVxqHBxpXFxo3NupXB2onR0pHF4p3duqHlrqHlwpXtyp3h0pHt0pnl2pXp2qnRpqXJlrXRprnZqr3dor3dssHlosHltsXprqXBpqG5no25oqGxpqGlop2lmqWhppW5koWxjn2xiom9hpHJgpHNeo3JcpXVdompjoGhjoGdloGVmoWZhpGVioGhnoGhqnmlrnmltomhrpGZqo2NrpWFqpF9rnGpqmmtrm21tmm5vmWptmGhrl2hpl2ZsnW5tnnBunHJsnnRunXhqn3lvm3xvn31tmn5vnn9tmoJtoHVqoXVoo3RnnnJnnHFmmHJlmXRol3Volndll3Zrk3dqlXltkXhqk3pukXpsj3ttmnplmXpgm3xlm31om35kmH5onXhinnhgnHVdoHhgoXpgoHxfo3thm3FgmXFfmHNemG9flW9elG5hkW5glW5jk25lknJllW1nkG9njnBnj3Bri29ni21pjHNqjHRtjXJwinZtindviHlvh3ptiHtxinFuiW9wjG1wjGxyh21vhmtwhGpvg2ttg2hwjWxuj2tukmtxkGpsjmlqj2hokGpnj2ZnkW5vk29wk3JvlHZymXVylXdzmHdzkG13kW15jXF3jnV2inR2jnd2inZ1jHh1i3p1kGx2kGl3lGd5j2d1j2V2jmN0j2B1jmB3lGp2l2l2mmp5mGpznGhznmh0nmxzn2p0mW56mW9+mXF5lnJ5mnF3lnV5lG1/l22Dkmx/kWyBjmuBjWuEi2qEl2qAnGmEmGaBmGZ+l2h+m2uAnmyBnm6Cn2+Dn21+n2p9oW5+oGt6m2+Cm3GEm3GGnHKImXSBlnWBm3aCmW6Jm22Km22Ml22Jl2qIlGmIk2qJlGeHnWyJn2uKoW2Lo2yLoGmIoXGLoHKNnnKNonOJo3KHo3SEpXaGonOPoXSRn3eRnneSo3STonWVoHSWo3aXoHiPn3qOnXqNm3mOnHuLmnuKl36LmniJmXeKnHeIl3qMlXqOk3uMkXqLlXuQk36MkX+Lj36HkoKLj4OKkIaKkoeKjoeJk36Hk32EkHqClnyEmH6Dmn2Dl4CCknmGkHeGjniGjHeFkXWIkXOHlHOGkXGJjXqHi3uHiHuEin2JiH2Ki3yMi32Ei36BiXx+jX+BjYKCj4SBjoaCkIiAjHh/iHZ9jXZ/jnR9kHN9jHJ+hnWBhHaBgnaAhXSEhnKEiHGFhHCEgnuAgnx8gn2Cgn2Egn+FgYGEgoODhIODgYSChXp6hX13g3l4gnZ5gHZ3f3d1f3R4h356ioB6i4J6hoJ6hoR5hoR3hoZ6jH55j312j3x7knt7k3t5k319kYB3koF0kYBwlH90ln92loB4mH11joFzjIFxjoRvioFxhIBygn5vgX1zjYJsjYNqioVrjoFoiYhnhYdmiopmjYtnjYtpj4tqi4xqiIVkh4Bih4RgiIZfhYhehYhchIdag4VbhIhYhH9lgX5khH9ogoBph39pgHxlfntlenxlfnhlf3hogXhpfXhqgndrfXdsgHdtfH1oen5pd4Fpe35sfYBsfoBueYNldoRje4RkfYVlfYZngIVkdoFkdIBicoFjcIFic4JmcYNnb4dncYNqcoFqc4dlc4plcYlhdYpkd4pmdY1jeYtlcI9ha41jbI5lb41mb5VdbZBaapNZZpFaZ5NZa5ZgbpdhbplhaZZiZ5VhZpNgaJFgZJJgb5ZicZdkdJpicpZmcpNlcZZoc5Jnc5ZgdZdedZtcdZVcd5Ndd5FdeZNfeZBeepFfcZtbcZ9cbptbbZ1abp1Xap1ZcZ1fcZ9gdKBgdKJgdp9geKBgeqJdep5heZ1je5tkfZtie5pmd6FZd6VYdp9YdqBVd55Tc6FUdKNac6ZadKhcdKpbcKVbbqdbbKdcbqlaa6lbbKpadaddd6hfealeeaxed6dhfKlbfaxZfqZagKdYgKNbeqpYeatWea9Wd6pVd6hTdadSeahRdq5Zd7Fad7Rac7BbcrJccLFebrBebLFdbLNdaq9cebBbe7JcfbJaf7NbfbBefbNUfrNSgK9Vga5Xg7BXhLFWhbBZebhQd7NSdrRVc7NVcrJTcrRXe7hUfLpUfrtTfr1TfLtXerpYeLpXerpaf7lSgbpQgblOgbtMg7hRhbtVg7dWhbtXg7dYhLlZgLZLfLZMg7NLhLJNhbNJhrJOh7NKirJNfbdIerhIebZHd7VHerpGfblEfrhGerRFebJEdq9Ge7FDfbBEf7FFfa1Ega9Gf6xFga1GeK5Kda5Ne61LfLBOf61NcrNLcLNMdbZNc7NJcbJHbq9HcrNEcLRDcLVBbrNDcaxHcapJcqhJc6pFc6xDcqtBda1DcatLcapNb6ZOcaxQb61Qba1Sa65TbLBVbrBWarFVbalNa6hNaqRLaKlMaKtOZaxOZaxMZKxQbKZJbaRHbqBIbqVFbaZDbqZBbac/a6U+cZ5NdKJMdaRKdqFNd6VLbqBQa5xQbKJRbqNTbKVVaqRWbadVa59Nap1La5tKaplKaZ5JbZtKb5lJb5VLcptGc5hIdJxFb5hNcJdPbZRRcZhScZZUdJhVb5ZVaZZRZpNQZ5hRaZpSZZhTaJVNZ5NLaZBLaJRIZJNGZ5FFYpJEZpBEY5BDZZBLZY1LYI1KZIxOY4pOYolRYoZRYYVTYIZVYINSY4tIYYpHYIdJYohFZIpDYIdDZYhBW4hJWYlJWotIXItHWoNKWX5GWn9MWIBNWIFPVn5MVYFQVH5NUYBRUoJHUoVIUoVKUolHU4dLU4lKU4tLWIRBWYI9WYdBWYg+V4lCW4JBXYBAX4M+XoI5Yn46YXw7X309Yog4Yoo6YYg8ZIs7YYM0YYIyXoQwYYAxYYMtYIQrX4IqYIIoYYYqYIcoYYonY4kmZYslZI0lZ4okXoArXX4qX3wpX3snYXwqY3oqY3ksZXcsZXspZHwlZn8nYXgtYXcwX3YwXXcwYngyYnc0YHMxXnIxXXI0W3E1Xm8xYW8yYmwyYWszYmg0Y2czYWc2XnQ4W3c6YHQ5YXA6Y3I3Ym46ZG83ZG04XXg2XHs3WHk1XXw1WHw3VX03VX83UoA2VHs5U388Vnw9VH8+V3o9WXk/WXtBVoE3VoM4VoQzWIU4V4c4Wok3Woc0U4Y1UoczU4s1UIczT4k1T4UzVIsxVY0xU48wUo8uV40vWYwwW4wuXYsvX4wwX48vYYswU5EyUZMxUpUvUZUtUZUzVZUvVpYtV5QsV5IsWJguV5ovWZUrW5MpXpQqX5QoWpMnWZEmWo4nXI4nWY0oXpUsYJcsYZMvYJkuXpotXZwuW54uX50wZJUuZZczaJUvaZQsapMxY5M2Z5I4YpE3YJA1YZE5X442Zpc9ZJc9Z5s5apk3Z5dBZJpDaZdDa5ZBZJ1AYp0+YJ4/Zp8/aaBCap4/a6BDbJ9Ba509bp5BbZw9b50/Ypw8X5w7XJk6YJw4Yps1X5k9XZY+WZU+X5VAXpE/XJNDXY9AW5BDW45CWphAU5g+V5pCWJlFWJdGVpZGWZZHVZo6Vpk4VJg3Vp06VJ48Vp4+WJ0+VJ9AWJg4V5Q2VpM1W5Y1W5QzXJg1V5M4U5I8WJA7V408Wo86UpA5T486T4w7To84S484S5A6So43UI8+UI1ATopBUI9CUpBCU5JEVJFGVZJITI1ASYxASYhASYo8SYg7SoQ7SYg4T4U8UYY8UYg+S39DTYVFSYJBR4FAR30/Q4E+QYM9QYU9P4I8SX89Sn07THo8S345TYA5TndBU3pDUHxGVHhFUXtIU3lISnhESXdCSHRCSHlGSnpIR3dHSXpKSHhARnY+SHU9R3M8RXg9Q3k+Qns8Qnw6QHw9SnU9THM7THE8TW87TnQ6UHU8UnY8VHU9VXM7VHM5V3I8TG9ASmtBTW9DT3FCUXFFU25ESG9BRWw+Q29CQ3FARHFEQ2pBQmk/P2s+QmZARGVARWRCRWQ+P2g8PGQ9PWg4Pmo3Pmw4P2o1P244QGw0QG41OGI5NGU8M2Q9M2I+OGA8OF46Nl05Nlw3OVw8NF46Ml44MF80L146MFw8MF0+MFo8MmQ2MGU3LWY2LGM2LGc4OGQyOGcyOmczOGMwNmEwNGIxN2gwOGowN24yNmsuN2orOWsqNmgrNW02N204MWs1MG40MHA1MG4yN285OW87OG4+Nmw9OXE8O3I6O3U6PXY4Png4OG5AOG1CN29EOHFEOWtDOWpFOmlBNW9FN25JMnBIMHFGLnBHMHNGNXBOOHVNOHZLNnVJOXBQOG9SNW9VOm5TNnJTNXRVMXZUNnZWOHVYOnNXOHVaO3NZOnNbMnRRMHRQLnRRLnJSMHNOLnNMLHVRKnVSKXNRJ3JSKXdTKnlVKXtVKnhXKHFNKG1OKHJLJnNKJXZLJnRHLGxRK2pRL21OMGpNMGpLMWlPMWdKMmdOMmZMM2RLLG1TK21VK29XLnBYLHNaMHJbJ21UJGxUI2hTI25SInBUInBWIXJSIXJXIXRUIXRWIHZXJmlRJmdQJWNSKGVNJ2RLKmNOJ2JKKmFNKGBLKWRUJ2FXK2RVLGJXLGZXJGVZIWFZI2daIWZcJWhcIWRWH2NVHl9UHmRTImBTI11SIlpUJV1RJ1pRJFtYIltaIllbJlxaIF1ZHl1bHFxZGlxaHV9cG2BdG15fHGJfHFtXG1pWGldWGVZVG1pTGVpSHVhSG1ZYG1NZG1NbG1FcHVJYHVJVG1FUHFFRGlBQG1VdGFRgFlVgG1dhGlZjHVhgFFBjFVBlFU5fFU5dFEtcFUtZFElYElFjEFFmD09mDU9lD1RmD05oDUxpDk5tDkpqDUhrD0lnCk5sCU9uCE1wCEtvBlBtB1FrBVJvCE1yB0t0BUpzBUh0B0x2BEtyAUpxAkluAEhtA0ptBElqBEdqBkZrBktpBEZoBENnBkNlB0FlAkJmB0VkCURiCkdiCUljCERgDEdiDUldEEhhEEZgDkVhDE5eDlJfCU9eD1FcEFNbDVVcEVNYEVdcEFldEFpZElteEVxgEVpiE15hDVtbC11ZCV1aCV9cDGBWDWJVDGRXDmVXCmRYCmZZC2ZcDGhdB2daC2RdDWNfD2RfEGVgDGFfCmBhCl1hClxgCV1kE2RcFGZdFWdeFGNaFGFZFGBXFF1WFF1UEmhcEmpcE21fEWxaEGpfEGtiEmtkEmxlDmljE2ljFWhlF2pkGGtmFmZkFWRjGGVnE2NlF2tiGnBkGW1eG29eGmtdFnJjFnRnE3NiFHRgFHZfE3JeFXBnFXBqGHBrGHFtFG5rFG1tEnBvEmtuHG5rH29rHGtsGmpuGmhvGmxwIG5mInFkH2xkIGpkIGhiIWlmIGZiIWZmIWVkH3JmH3VlIHZoIHhoHXZkIHVqIHZsI3duHnVuHHRtHXdwI3NtJXJuJnFqJXBwI3ByI3JzIm5yKXJtK3FrK29qK25oLXFtLnRuLnZsL3htLnlvK3lvL3twKm1sKmtrKGptKGpvLGlrJmhsJWVuJWNsImhtIGdvImttJWRwJWFxIWFxJmFzJV50JWJ1I11wIVxwHVxyIVlvH1hvIlltIFx0H1x3Hl93HF54IVx5H2B2HWN2GWN0H2V1IGZ3IWh2Iml0Imp4GWFwGmBuGF5sGV9qGVxsGF5zFlx0FV52E112F1p1Fl93FmB5FWN5E2R6GGB7FmR3FWd3E2d0E2l0F2h2GGp4Fmp6Gmt4E2VzEWVxDWRxE2RvEWRtEGZrEWFsD2VpD2FqDmNpDWJnDl9yDGB0CmBzD11xDVpuEVxtDVlsEVtrD1pqDWB2DGF4CmN4CWR5DWF6C2V2C2d2CWh0B2l0DWl2CGZwBmRwBGRwCWZuCmhtB2ZsCWttBWBwAl5yB15vCF5sBl9qBV1pBmFqBV13A1x4A2F3A2J6B1l2Clp5CFh0B1hyBFhyCFdwA1hvB1duBVdtB1d6CFZ8DFZ9B1R+C1R6DVN5DlN3DFN1DlB6DlB9EFN2EVNzElFzE1B0ElZzElZwEVd1ElFwFE9vFU9tE1BrEkxvF1BtGFFrGU9qG05rGlNsGVVuG1RpF1ZtGk1mHE5kG01iGEtlGUlkHU9kH1BiIVFiI1FhIlJlJFNlJFNoIlNpJFZlJldmJFdiJlNpJ1JrKFRsKVZrKVBrKFRvKVZwJ1pxK1ZxLFhzLVpyLVd1KVpuKVxtKVxqKlppK15uKV5pK19lLWBmJ2BmJGBmI2FoI19kIWBpIV5lIF9nK11jLl5iL2JhLlxgLllhL1ljLlhfLGFfLGNeKmRiKmNcLGdfK2lhK2tfK2tdLWljLGtkKm1gK3JgJ3BfJm5eI29eJm5bLXFgL3NiL3ZgL3diL3ZeL3hdLXxeMXZaMHpZKXpeKX1hJ3heJHlfI3tdJHlhIXxeInpiIHxgHn1hKntlLH1lLH5mK3lnKHVlJ3dpJnRmLnxkMH5jL4JjMn1iM3tjM3tlNHphLoBgLIJfKoNhKoVhK4FdLYBbLH9ZL4NbKYJiJ4NkKIRmJ4VnJYFkKoNnK4RoLYdoLYhpLYNqLYdlLolkLI1lMIhiModjMYthNIZhK4piKYxhJo5jKIxfKIleKo1dJohfJYtmIotmIYxnJY1oIopjH4piH4hhH4hfH4xhHY1fG45gHIteHYdiHYRhG4NjGoZfGIZdGYZaGIZZFoldG4haHIhYHYVVHopYHoRZIIJYHn5WIYFaGn5ZGX9WGH1VGH9bGX5dGXtdGX9fGYFVGIFTG4BRGIRTFoVRFoNPFodRGH9PGH1NG35KFnxMF3pLF3tIF31HGXlHGIFLGYNJHINJHYRHF4VJFYRJE4ZJFIhKEYZIH4RMI4NMH4VOHodPHIdOHohRIIBLIn5LJn5JIXxKIHtIH3lHH3dJIHhFJ4JGKYJGJIFDI4BBIX9DI38/JoRHJohKJYlIKIlLI4tIKINMKYFOK4BNLYBOJ4BPJYFRJH5RJoJTLX1KMX1JK3tIKnpJLXdKKnhNLoBIMIJHNINJL4RFMoVCModFMINLMoRNNoNPMIVPL4dOMYVRLYhQM4BONH5POH5OM3xQNHpQMXxSNn5LN31JO39KNn1HOH1FOHpFN31DOYFKOoNKPoNNOYZKOIZIO4hLPIJRP4BSOoJTOoRVOIZTOINXQ3xOPXpOPHlQP3hOQH5LQn5JRoBJQX9HQX1FP3xFQX9DRYNMRoRPRYJQRIZLRIZJQoVIRoZHQYVGRYZFQ4ZESIVQSIVSSYlVS4NTTIRVSoRXSIJXS4VZSolRS4tRR41QTIxPTY9PTZBNTZBRSY5UR5BURpFTRJJSR5FXSJNRR5RPRpNNRJRMSZZPR5FNRpBLQ49LQY9KR45KSo5JS4xJSotGQ45NQI1OPY9OQIxRQopRPotRQolTQJFPPpNQO5VNQJVRP5dSQJlTQJlWQppSP5RMPpVJO5RHQJZIQJdFP5VDQJNEP5ZCO5BHN49HPI1IP41HPoxEQYxDQYtAP4o/Q4tANpFMNZRMM5RNNpBON41RNYxNNpVKNZhKMphJMZlJNplJMpZHL5VGK5VIL5NELZNDMJFFLpRKLJNMLJRQLZBNLY9KK49JLo1KK41HLotJLIpFLZdOLphQK5pQK5tSMJpPKppPJ5tPJJpSJptNJZlMJ5hKI5hMJZZKI5ZKJpZVJJVXJZNSI5FOIZVQKJdWKZZYKplZK5pYKpRZKplbK5tdKptfLJ1hLJ9gLJ1jL51dMp1cNZpeM6BdNaBdNqBbNqBfMpxhM5piMpdiNJZiMZtlMJdhMJVgMpJeLZJeLJVhMpZcNJVaNpRbN5NaNJdYMpdXMZVVNJRUN5ZdOZVeOZJfO5FfOpdgOplfPZpgPpxgPZ5fN5JhN49iN4tgNY9jNZFlNpBnN45nN5JpOIpaNI5aMoxYNItWMopaOY5aPI5ZPYxbP4taPZBYPYxdP4tfQIdfPoxhPIhePIVePIZaOYRePoJbP4FZP39ZP35bQoJZP35XP3tXQHpVQXtUPHpWO3tbOHtYOXtdNnxaN3xcNnxeQXdWQ3ZVQnNUQHNWRXZWRHVYRnhWQnJSQXBRP3JPP25OPWpNP25KQnFLQnRKPXJHQHZIPXVGPndGOWlMOWdKO2dJOGZJOGRIN2NEOGFJOWFLPGFLPV9KPmBHP1xIMmhDMmpFMGRFMGJGLmFHMWBDMWpALmxBLWtDMGw8Lm5AK29BKW4/J25ALHJBKXNCKnZBKHdCKHlCKntCJnpDKm49KG07Jmo7KW05J2dAJWZAKmU+KmI+KWI7K2E/J2hCJmlEIWhDJ2pGKWlHJWtIKmpJI2xCIXA/IW9EHG9EHnNEIW0+IW47IGw5H204IWo5IGg4HWY6ImY3JGc3IGQ1JmQ2HGg3GWU2GmQ0GGk3FmQ3E2I0EmQ1FWA3FVw1EV42E2EyEWIwD2ExDWMxEWAuE2EsE2AqFWEoFWAmDl8yDF8zCmE2DFw0CVs1B1wzCFwxBVw0DWI5DmQ5DGY5EGE7EF88EGU4EGg4EWk6Ems6Emc8E2g+Fmc+FmU8EmdAF2g/GWVCG2tCG2s+HWVBHmNDHWJHIWFAIWFFIF9AHmZGHWdIG2dJGmdLHmtLH2pNHm5KF2dIFmVJFWRLFWhGFmtFFWxGF2tEF2NHFmBIFl5LGF9GFl5EFVxEFmBCE1xCFF9AE11AGGBRHWBNIWBMHlxMFmRQFGNQE2NSFmdQGGhRGGhUGmlVGmlYE2JOEGFOEGBKD2NODGJOD11MD1xKDVpLDFlKEVpKEFpGEldHDFtNCVpOCldPC1dRCVVOCVNPDFFRB1FODVJND1JNEVRNElVLEFBLElRPFFZPFlVOGFVQFFdSEVlSEldVF1VMG1hLGFNIF1FIFlBFFlJEFVJBFlBAFFRAH1VMIVROI1VPJVVOIlZRI1lIJFdEJlpJJ1tHJ11GKVpGKF5FKltEKl1DJVVIJlNGJFFFJFBDJ1FIKlJJK1NGLFBFIlFGH1BFHlJDHlFBHlBHHk5JG09MG0tKHlZCHlY9HllDHFpEG1hFHVxFIlZAI1U+I1M6JlY+J1g+KFQ8JlpAIk89IE49H00+I00+KEw8KE8/Kkw9Kk4/HlA7HE87G084G1E3GlE9Gk43GU41Fk81FlAzGEs0G0ozHEoyG0k1FU83E1A4ElQ3ElA6FFE8GFc1GFU0GFg6Flg8F1k+FFo7GFk1GlkyHloxGVwxGlwvGV4zHVo1IFo1IVk0I1kzIFo4Hlw5H185HVw7HmA6HF48HGA8IVY0I1QzI1UxJVQwIlI0IVYvIVYtJVgrH1csI1ouJFwtJ1wuKF0tI14uIV8tIV8rH2AuKloxLVkvKVk0KFs1LFg0Kl01KlcuK1UtLFcrLlYpKVMrK1kqLVspL1wqMF4pK10oMFssMlstNF8rM1kuNlsqOFwpOFonNlknOlwqOlomOlgkPVclP1glO1kiO1cgOFohPVQmP1MmQFIkQ1IlPlEoQE8oP1IiQVEgQlMfQlMdQlUgQ1cfRlceR1UfQ1ogR1gdSlgdS1gfTFkgS1UfTVUiTlMhTVEhTFQkSlclSFckS1gmUVMhUlEgUk8iUU8kVVIgVlMhVE0iVEskVkwmVUsoVUkjU0ghUUgiU0kfV04lWFAnV1IoVFIoW1EmXU8mXU0nXk8kX0smYE0lWFQoVlYoVVcsVVcmU1UqUVQrUVQwT1IqTVIsTFMuTE8sS1IvS1AuVFIuVVIwVlQzV1AwVU0wWFAyVU0tV1UwWFcwV1oxWFwxWlgvU1sxUVszUFwzUVsuUV0tUV8uUl0rUlk0UVk3U1w4UVY3UFQ2UVI3TlQ2UFo6UFw8Uls+Ulk+Tl09U11AVFxBV10/WVtCW1tCW1g/XVpEXFhFXlo+X1k8YVU7YVs7YF08X1w/YFY/YVRAYFI/YVA/YVRDXFA/XE07WVE/WVJCWE8/WlBEXFE6XFE4XU41XFM3YUs4YUk2ZE45Zkw4aE05a0s4bU05YEo6X0g7XUU4WUU0V0o3VUk1VEw6XEgxXUUvXkowXkouX00tYEktXkAxYkM1ZEU1ZEUyZUMxZEcxWz81Wj0yWj83WD03WUE4WUAyV0AvWD4sVkIvVUIsVEMxW0EtXEArXTwpXkEqYEEoYUMoY0MlZEUkXDcsXjcxYToxWDctVzcrVzUqVTkvUzcuVjgxVzkpVzknWTgmWDckVzwmVT0nVD0oVD8lWzgnXTYmXDIkXzcnYTUmZDYmZDgmZTQoWzMoWjEpWDAnWS4mWTArWzAtWjAwXS4tVzEmVS8hUzIlUTEjUTInVzIiWTIfWi8dWjQfWikfXSwjXikjXy0jUikhVSglVSYmVyQmWCIkVSceUycdUikcUCkaUiscUi4cTy4cTi8bUi4ZTC0fTSwjSiseRyseRiofRi0cQysfRC0dSi8iSi8lSCsmSDElSisqSCsrRi0rTCwsTS4sTC8pRyktRSkuRSswQy0wRScvSy0zRiw2QSw1Qik3STA1STM5SzM0TDMyTTU2TTUwTjI+UDI9TC8+Sy9BSi09TTQ/TjZDTDVETzg/TTpAUDg9TTw/UDZEUDlIUTpHUjVIUjVLVDNMVTJKVDNOTjxKTjxNTjtOSz1KSjxISz1FS0BFTz5NUD9QTj9STj9UUUFQTD9RSUBSST1TSDtSR0FQST1VSDtXRjtYRT1ZSjlYSjpbTT1ZSz5dRDlZQjpaQjpdQjheQDhZQDhXQjhVPjhWQzxeQzxhQDxiPzxgRD5hRz5hSEBjRkJjSkFjQDtkPj9mPzloQDppPzdnO0NqNz9oNz5qNj5mOz9rPEBuP0FtP0NuPD5vQEBsQ0FsREVrRD9qQUNoQUVnQUlnPkdqPklrP0ptQExuO0lsQUhuQ0hwRktwQ0ZxSEtsR01rSE9rSUlqSkdqS0ZsSkVoRU1qRE9pQlFrQVNqQk9nQVFmQ1FuQlJvQ1VwRVVxQlFyQldvQllwQ1h0QFtvRVtyR1t0Rlp5SV10RF13Q115QVt6QVp8QV96QmJ6Q2J9QWF/QFp4P1d4QVV5QFR7Pld2Q1V4RFN5RVR8RVJ9RlN3RlZ8R1d+RVWCR1l+Sll9SFqBS1x9Q1eAQVeCQFSEPlmBP1OAP1GBQVCCQE6EP09+PVB9PU96Pk16O095RVCFRU6HRVKGRVOJQ1KKQ1GMRlWJR1aHRlaLSlWIQVKJP1GKPk6NPFKJQE2JQEuJQkiNQUmHQUeHP0WIPUaIP0OHREyLRkuNRkuRSE2MQ0+SRFGTQ1KVRlKSR1STRFeRSlSSS1aTRliURVqUR16URFuWSFuRSl2QSmGOTFuPTl2OS1qNUFyMR16ORV+MRGGORGONRF6LRF2IR1yIQluHRGGQQ2KRRGaTQWGTR2OTSWWTSmmSS2SUSmiNSWeLSmaKTWiNT2iPT2aRUGqQUGeTUWqSR2mLRmiJRmqGRmyHQ2mKRGuLRmqNRmmER2qCRWmARWaASWqBSmx/S2uDRGp+Q2l8R2l7QWp7RmZ3SGd0RGR1QmR0QWZ1QmRyRmp2Rmx0SW11Sm1zRW50RW93Qm10SW13TG14TWt5T2t6S296TWd5UGR3S2V5S2J6TGF3TmJ7T2d1UGZyU2ZzVGVxT2dwTWZvTmRtUGNuTWRrVGd1Vmd1VmN3V2l3Wml3Wmh5W2p2WWR1WmF1WV94XGF0XV90YF9yYWFyYF1xXGJ5XWF7WmB/X2J8WWJ8V2N+VGB/VWV9VGZ/UWV/VWaCVWB7U156U1p9U114Ult3T1x3U1l2Tlp2UVd1T1h1TVZ0V1t8WFl9V1l/V1iBWll8W1l6XVl5WlZ5V1yAV1yDVVqGWF+EV1+GWF6IVWGHV1+KVWKJVWGNU1yDUFuDUFiDTleDTl2CTl+ETV+GUGGDTGGHT2OFTmOHTmWIUViBUVWAUVGCUlV+UVN8U1R6UVF9VVOFVFOHVVKJWFOFWVOCW1OCXFOAXFSDUlWIUVWKU1aOUFOLTlSNTlaOTVKNVViLVlmMWVmPWVaNXFOKWVKPYE+LY1OMZVKIZlWKYVCIYU2HY0mHYE2EXE2EXEuCZ0yMZ0qNaU2IaU2FaEuEak6EaEuBak6BaU2AaU1+aE6PZk6RZ02TaVKSalKNYk2TYlCUYk+XYkuUYEuWYEuYXkqVYlKTYlSVYFWUX1WSZFWVZVaSZ1iTZ1mVaFmRX1eVXVmUYFyTXFqWXl2PXV+PW1+QXlyMXlmJYVqMXmGPXWSPXWWNXmWLX2WRXmeSXGiRX2iUW2eNWmiLXGqKXGuJWGmLV2iNV2mJVWqOXmuMX22MYW2IYW2OY2uLZWqJZWaHZ2mKY2mFYWiEY2eCY2WBX2mDXWeEW2iDXmSDZGmAZWl+aGh/aWd+Zmt9Z2p6amiDa2WDbGSDa2mFamyFa2yDam2HaGGEaGF/ZmCEZ2GJY2CIZmGLYmGKZGGMY2GOal6Ba11/aFp/bVx/b12Ab2CAcVyBaFx7Z1p6aVh5all3ZVt4ZFl2ZF15alR5aVJ3ZlJ3a1N7bFB6bVB4a097alF1a0x2ak9xalFwalRxaVJualVvaVRtZ0l2a0d2ZUh2Y0l3ZUV3Y0p6aUdya0Zxa0pvakVvaEZubERtcEpwb0lsc0lwckdycEZycU1tcE5qckxpck1mcVBqb1Jsb1RtcVRub1ZrdEtqdUpodEhndUdld0lqeEprc0ZocURnb0RjcENpckFqc0Jscz9pdUFtdD5qdT9sbkdmbEdka0pka0tmakZkaEZmZUdlZ0NoaktjaU5jZU1iak9hZk5mZE9mY1FoZVFqY0xoYExoX0poYlNnYlVpX1VqX1ZrYldnX1dlXlVlXlllW1NqXlFuWlFpW05pWlJuWlJxWlByWk90V1NyV1ZwV1R0WVhxWU5wWktwXEtxXUlyWUpuVkpuVUxuVUhtXkxwYExxYU5zY05zYkxuZEtvZUpwZkxtXlF4YFR0YlVxYVdxY1huYlpuYlJ5ZFV8YlB9Y1F/YE59YVZ+YliAY1eCYlaEYFmAYFyCYl2AXl2CZleFaFmGaFuFaFWEaVSGalaCaFmIalqJbV2IalqMbVmHcFmGb1SGclmIcleKcVeCcVSBc1OBc1GAcVV+c1d+dVZ9c1l+dlKEdk6GeFOFeVWEfFWDfFKBflKAck6Ib0uIcFCKcVKLclOKb1ONcUyEcEuDcEaDcEyAdEmEdUeEd0eCeUiDd0aAeUZ+eEh9dkh8eUN9ekl7eUt6eUp3eEt2e016fkx5eUh3d0V0eENzfEZ0fEZxekZwfkZwdkV2dEN2cUV5dUB3dD52cT52dTx2cEJ3cEB8bD94aj96a0B1bUN9bUN/bT+Aa0SAakZ+a0V8cEGCcT+Dc0CEc0KGcDyFbzqGbTqKcDiGbzaEcDSEcDOGcTKCcDyJcD6Mbj+MbT+Ocj+MdT6Mdz+Md0GNeT6Ma0KKZ0GKbESIaUaIbkWJZDyJaDyFZTuEaT2DZzmMZjuPZjqQaTeNZj2OZj+QZECQYkGRaECRYUKNX0CLXkGKZEaMYkePYEmNXz6LXj2KWz2KWj2JXzqKWz2NWD2OVUCNWT2RWj+SXECQWkCUWESMVkWJWkaNWUiMWEqOWkqLV0yNWkyKWE2LV0+LWEOGVUKDW0KEXUaFX0OEX0aFYEGDY0WEY0CDZEKDVD6GUj+HUD+GVDuHUkGJUEKKT0SITUWIUEOMTkSOT0SQUUSRTUWSUUeFT0eBU0iEU0qGVkuFUkyFT0KBS0J/UECAUD5+Tj1+UUB8TEGDSUGESEOERUOESUCGST2HSDyHTD2HSUWER0iBRkqBSUmFSEZ/R0d9SUl8SEp6RUd8S0p9TEx9Tkx5TU1/TE+DS1B/Ukl6UUd5T0V5VEh8VUp9VUV+UkZ2UUV1UkJ1VEJ3UkVyUkNxVUZyUkB0Uz50Vz10UTxzUTxwTz5vTj9wUD5sVj9xWD9xXEBzWEBuWUJ0W0N1W0J4XUJ4WUZ2WUB4Wj96XTx7Vz57WD2AWDp+WDyCWDiAWDqCWzx3XTp2YTl3XDl0WTh0WTd2WDhyYj51ZT54YkB0YkBxYj5wY0FwY0B8ZT1/YUF9YUR9X0V+Y0V9Yjl9ZDh8ZTZ8YDh+Xjp+YDaAZjd4aTd5ajZ4Zjl1aDdzZjZyZDRzYjNxazh8bjV9bDp+ajOAai9/aDOCZzWDZjSFZDSEZjWHaTF8aTB6ay95ay13ZzB4bTF5bzB4cDJ3cjN2bzR4cDd3cDd0bjdzcThzczhvdTlwcTxwbz9wbTxwczZudTVtdTZqdDhqdDJscjJqdzZpeDdndjdjejdmfTdnfTZpfzdrfDRqdDVmczRkcDVicjFlcDBjcS9hby5kbjllcDtkcD1kbjpnbThpbDZobThrcDphcTxgcD5fcEBgcjtebj5ebD9ebUFcbkNda0FgbkNYbUZWaEhaZURXZERbZUBaZENeZT9cZEBeZklXZkxYY0xXYktVZ05WZ01UaU5YakxTYUxZX0xYXU1UXk5aX01dXk5fXUxhXE1jYE9VX1BSXk9PYVJSYFNPYlNNZFROZlRNaFVOZ1JLYU1RYUtPY0lPZUpPZ0dRaUlOXUlRW0dUWEZVVkdWWERTWUxRV01QVU1MVk9RVk9TWFFQWk1KWUtJWEtHXU5KWUdJVkdJVUZHWkRKWkVNXERKVUhLUkhLUElHUUlNUUdPUUdRUEVTUEhWUENXU0tIUk1GUktEUUtCVE9GU1FIVVNJVlNHVFRLVUlBWEhBWEc/WUdDWkY+UURCTUNAUUJFUURHU0FFTkZDS0dDSUg/SklETUk/TUo9TEg5T0w8T049TlA7T1A/TVI8TlI+T0Q6TEI3UUM7UUA5U0Q6SUE7RkE4SEE+RkY1RUc0REc5Q0c7QUU7QEU5QUM9SEY1SUYzSEQvTEczTEk0TUcwT0o0SkIySkAxRz4vSz4zTj0yTj0wTz8zQz8yQD8vQkA1Pz02PkE0Q0IvQkMtREMrQ0MpQkYuREcuR0EpRz8oRz8mSkIqS0QqTkQqT0QoUEMnUEAoUUMlRTspQjomRjkrSDksSjkpSTYoQTwpPj4nPkAoPTwrPzgsPTovPT4lPUAjOkIiP0AhQT8iP0IfOT4iNz4hNT4lNzwfMz8hLz0gMEIjMUMlM0QkMEQnNEYmMUYoM0coNEgpKzsiKT0hKj8gKjolKTsnKTsoJzshJTwgIkAgIzsfJD4kIz8lJEEmJEIoIj4nJkIlKEQmKUUqJ0YmLEAqLj8pLj0oKj8sMD8qMjsrNEArNDsoNTgoOTkpNTclMzgkNjUlNDchNzYrOjEtODUvNzcwNzgzNzozNzs2Nzk3Nz02OzMqPTEpPy4rPjEmPDIkPjIiQDEiPDIgQDIsQDUwRDMtRjIuRTIqQTIyQDM0RDI2PzE1QjY2Qjc8Rjs5RTo1RDQ+RjVASDVAQzA8RDBBRC48RTZCRjdERjVGRDVIRTlFQjlGRDtDSDRHSTNJSjRLTDVLSjFISS9HSy1GRy5JSTRNSjVPTTJPSDVRTjVRUTBTUjZSUjhRTjJVTjFXTixXTDJYSzBaSTFcSzRdTTNeTC5USyxTTipSTihTSixRRy1SRS1QRixUTytQUSpPVChRUitNVCpMUCxLUytTVStVVSdXVS1WVi1YUSdZUSRXUSNYTidZTilbUCpcTCpbUSVVUSNTVB9TUCNRTiBPUiBOTh5OUh5NUB1NVSNUWCJUWCFWWiBWWiRTWSZRXCdRXiZQXyZOXidMYSVOVx5dVyRcWSVdWidbXChcWypdUx1bUxpZUhlZUB1bTx9dUSBdTR9dVRpYVhhWWBhWWRdUVBlUUhlUURZUUBtUThZUThpUTRhUWhlYXxlVXRZYXh1TXx9TXiFSXB1RWxpQXBhQWRpPXBZPWBhOWRZOYSFWYyNUZCJSYyFYXyBbYh1aXh9cYRxcXx1dXRteYyVUZSdTZihVZilWYylSaShUbSpRbSdWbylXayZYay1TbC9Rby9OazFRaTJRaTVSajZQazhNZzdOcC9Scy9SdC1Rdi1QdDBUcy5WcS9XcTBZby9WcytQdipLcidPciZScyVNcSRScytLcytJcS1Iby1JcylHbyhIcSVGcC5GbC5Eay9CbzFDcTNFczNEcDRGaypDZipEaydDbSZCbihAbiRBcCc+byNAcCU+ciQ8aCtHZitIYi1IZyxLai9KZzFMazFLYzBEYC5DZTJDZjRFaDVEZTVHaDZGZzZHYy1BYitAYCpBXylAZCo+YCdEXCdFYSZHZCVGZSRHZCREZyNGZiNEXCxHWCxFXS5KXC1MXzBLWi1AVis/Wy4+WSY/WyQ/WSE9WSBBWR49WR5BVxs+VSVFUSZFViZIWCRIWSRLWCFHUi1EUy5GUTBHVS5HUCg+TCY+USg8SiFBUCBBTx5CUh8/SyRFRyRFTCVISiZJTSRJSSdDRyhCRiZARCZARyU+RiQ8QiE9RyM6SSI7SCU5RiE/RR5AQh9CQR5CRh1CQyJDQSNEPSNEQiVFQiRIQyZJQCRJPyRBPSU/OSI+PSY9PyU7Pik+PSQ5PB49ORw/Ph08OhxENhxFPBxGOCBFNSFFNSNENSVFNSFINh9JNB1KOB5KNBtMOBxLNhtMNxlOMCZBMCg/MiM+MyE+MyBBLyZDLSdDLilFLCtFKyZFKCZEJyhFJSlFJClCMClFMStHMyxGNC5HMSpJMixLLy1MMitONixCNzBBNitANCs+NS08NC47Nyw7MzBBMzJBNTZCMDNALzJCNDNFNTVGOTdHNTRJNTVLNTRNNDJNNTZPOTNFPDRFPTVDPzZDPTFFOzRBPDY+OjlAOzU8ODU8PDU6Pjk9Pjw9Ozw5QD08Oj48OD87Nj48NT8+Mzs7Mzo+NDk/Mjk5MDo/LjhBLDlAMTtDLz1DLj1FLz9BLD9FLUBCLEFEKkJELTZDKzZDLDdHKjNDKDdHKDhJKjdMJTlKJTlMJTxIJzRLKDJMKTNPKzJPKjFLJzRQJzVSJzJVJTdTIzVTITZVIzNSKjRVLDJXKjJZKzFbLjNXLzNVLjVYKTRaJzRcJjJcJTFeJjdcJTJaIzBaJC1aIytaIjBXJy1ZKCtZKShcKyxYLSpYLCdXLiVYKipgKCxiKSxkLSpgLi1gLilfMC1iJixhJC1jJCtlIiplIi1hJixmJippJStqJC1qKSppJCpsIytuJC1wIy9xIilwISdvJy1wKC9xJzNwKy5xKyxvLixuLy1vLyptKDFtKDNrKTVsKTdtJTRrLDVrLjdsLjtqMDVrLThoLDpmLjtlMDplKjxnLj1kMD9jMT5hMz5gMDxfMTtdNTheMTxbNjxeODtfOTdgOT1hODdkODNjNjdmNzloNjVoNDViMzNgNTBdMTRgNjRdNzRbOjNbOjFZODZaOzNdPTJePi5dPzNgOy9fOixgOSteOildOC1iOC1cNyxaOilXNi1YPCxYPixXQChWQC5XPylaQCdbPyVbPyNaQSdePihfPCVbOyNaOyJYOyBXOCRbOyRWOyNUPiFSOyVSOyRPPSdSOSJPQiJUQiBVRB5URCRVRiRURiVRRiJPQR9XQRxYQRhXQBxbPh1bPBxZPR5cPhlTQBhRPxdQPBpSQhpRRBlQRRdRRxZQRRtPRRdURxZVRhNVRBJURhdYSBJWRw9WRg5YRQ1YSg5WSw9YSw9URhBaRQ9cRBFeRRNeRw5eQhFeQRNfQBNiPxJjPxRbPRZfPBRaQhVjQhVmQRllRBVnRRNmRBZqPhdoPRpoPhtqPhpsOhloPh1qPh9sOx9tOyBvPyFsOh5sNx5tNRxwNR5rOBpuNxhvNxZuNxZsOBRvOBFuOhFsOxNrNhBtOg9qOw9oOg5mOA5mPg1oOw5kOg5iPA1gPg5fORBhOwtfPQpdPAtaOgxaPAddPgtZPgxXPgtVPwlVPw5WPAtTPAlRPwxPOgpPOQ1QOg1TQAhPQghOQgpLRAtLQwZNQApKQBBIPwpGQAhFPgxEQghEPQ5KPBBLOxFJOhNJPRJMPRFPOhRPOhJSOhBHNRFHOBBBOA1DNhNEMxREMRNDMhJBMxdEMRhELxhCMBhGLxJELhFDLBJBLBE/LBRBKxY/KxY7KhhALxY9MBY7MBQ4Mxc8NBY+Mxo9MRA7NA86NA44NRE6OBE6ORE8ORI+OBQ4Ow87PQ89QBI8Pw08PhI/PxVAQxZAPhZCPBdBPhVEQxNCRRBDRA5ERRRFSBRGShRESBZITBVGSxZIRxdKTBdJSBhLSxhLSA9DTA5FSQtBSglCSQdBTAhCSQxISwxKTQpKTgpLSQtMTQlITwdHUQhGUwdGUAlEUgpCUwxCVQ1BUQhAUQ5CUxJDVRNDTxJCThE/ThE9SxFAUxFFVRJHWRJHVBBKUhFLUBFKUhNNThJLUBROThNNWA9FWg5EXRBCWgtEWRFBWhI/XRZAWBM9VhM+WBE7WxdEXxhFWRhGWhlIVhhFXRRGYBRHZBVFXxFHYBFKXhBMXA5LWg5MWQ9OWQxLYRNCYxNAYxZAZhdAYhI+ZBA+Yw5AZQw/ZApBYho/YxtBZRxAXxs/Xx4/Xho9ZBxFaBxGYxtHYR1IYh9JXx1GahhEaxhBbRdBahVFbBRFaRlAaho9bBs9bB0+aBs8Zxk7ZBo5ZRw3cBw8cSA6cho6cRg7bhg7bx44ayE3bx80biEycCMxciMybyQvbiQ3bCU4byg3aig7aiQ7bCk1bCs0bC01ay41aysxbCkuaScwby42cjE1cC86by07cTE7bC48bzQ2cDU0cDg2bzYycDgxbzMwcjk2cj00dD0zdTw4dT45dz87d0E9dEE/cT81cEEzc0Iyc0M0bkIzdEIwdEYtd0ItdUIrdz8udkcxeUsyc0oydEk1cUo2cUg4cEw2eU8vd1EyeVAte1IteU8qe1I0elU0e1YyfVI2fU83ek04e1A7eVY1eFk1eFk5dlkzdFk1dlgxeFw3eF45e2E4e2A8fWI8f2E7gF86gWM6g2I4hl85hGU3gWU0gmg1f2YzgWo0f2gyhWI8h2E+hmFAhWJBiWI9iWQ9iGBCiGFEiWVDimBGil1GjF1Ii1pJjVlLhmhGiGlHiWtHhGhHgmdFf2hHf2lJfWdFiWdJi2hKjWlJjmhIjGZMimVNjmxJj21Ikm1LjHBHkXFHjHNHl25Gl2hIlWZJlmRIlWdMmW1KnG1GnW5Mm21NmmxMn3BHom1HonJFpHJHpXRGpHZFpXhFomxDo2pEpWlBpGpAomhEo2VFoWNFn2NGnWJFnmBEm2JGpmhCqGdAp2U+qGM+qmZBqmVDqmVFqmJDpWU+pGI9omM7oWU6omE/oV89omE5oWE3nmA4nGE2omA1oV02oVs0ol04m187l2E7nF09nVs8nFk7nVc6nVY9m2M7mWU8mWY4m2c9m2dAm2VBnGlBlmc6lGg4k2w7kmQ4kGg3kGM4lGw3lG83kG83lHA0knE6j3I7jHM5kHM9jnM+jnNBkHRCjXdDkXhDj3Y2kHY0knQ0j3k3jHo3ink4iHo4h3s1kHcykXcwlXYwkHgtkngrkXkpk3gnknollHowl3owmHozmnozl30wln4ulnwslYAul3k0mXY3mHQ3lng5lXs5lX04lH85kno9kX88kHs+kH4+m3Y3nXQ3nXQ7oHU2oXM2oXE1o3M3nHE5nG87nm88n24/m206nG04m283oG87o3E9pXE/pW46o3Y+oXhBpHc8m3VCmnVDm3g+nHo9nHo7nH4+nXw6nX47noE6mnBCmHBBl3JAl25BlW1Ak2tAk2tDkmo/kmZAlGY/jWo+jGtAi2s8i21Aim08im4+kWRAkmJBjmBBk2FDlF5FlV5BkV5AjVw+i1w/jltCkFpEjVw7i1w6ilo5i1g5jV03j1w4kFw6hlg5hlc2hVk1hFk6hFk8glc6h1U2hFQzg1I0iFIziFExi1M0g1Uxf1EvgFYuglItgk8shlAqgE8qgFAogVAmgFMoglEkgFQmgVMkgVUihkwriEwqhkomiUorikouikwmjkskik4ji04giFAjjEgijkgdjEQgjkMfkEIhjUAekUgfkkkdlEgclUYdlEwdkk4elUsglUgamUgXmEkVlkQXlEUWmEMWm0kYnEoWn0oXoEgXm00WoEwXo0wXpE4Yo1AYpEwVpU4aplAcqk4bpU8eo1Afpk0fqlIcrFIcrlAfrVAgrVQdrFYbrVkbrlkdrVoZsFAesU4gtE8gtU8esUwgtU8it1AiuFMhtlQhulMhu1Uhu1Yeu1gdvlYhu1Qdu1QauFQZuFQXvFIZu08atFQas1MWs1YatE8Zs04XsE0Xr00ZtUsXr00VrEkWrEgUq00Tq1ATqlARqlEVq0kYp0YYpkgZq0Uaq0IarEEYqkAWqj0XpkQXo0MapEEbo0IVpEMToUQboEQdnUQdnEUcoUUfpEUgoUgenEMfmkMfmUMimkEjmEEemT4flzwelzofmjkgmEQil0UllUYlk0cjmUYmmkglnEomnUkonUsllEYnkkoplEoqkUYqkEQqj0MsjkQokUwokU4oj08qjU4pklAmklInlFMoklQkkFAsjlEtjlYtiFUpilUmh1cojFYmiVkuhVwtiVwxil4wjFsxhFwwgl0wgWAtgF4yf1szfl8xflw1hGEvhWMvhmMshWUqhmUwh2cwiWgyiGg1h2EsiGEphmAnh2Alil8qjF8rjVsrkF0sgl4ngV4jgF0of1snfVooe1kneVgoeVgrd1cngWElgGIjgmMhgWIff2UkfWQlhGMihmQgiGIdiGUiimUghlwbiFshilgfhlcgilYehlUeiVQegVwcgV0agF0Yf1wef1ogfVohe1sgfFgjgmAagmEYg18UgmQZgmYXgmgYgWoWf2oVhmEXiGAVi18XimIUiGQTh2YTiGMQjFkXjlkYiFgXh1gVh1sVjVkUj1kTkVsUk1oVj1gRjVgQkFYQjFYOkF0UkV8Ukl8XlGAYkGEUj2ERjWARkGIQkF4ZkV4blF0djl0cjlsgjl8gjlsjjl8jjl0kkloblFgbl1kamFgck1YakFMaklQel1oYml0ZnF0ZmVwVmV4amWAcml8enGAfl2IcmV0fmlwhnVsjmFohnVofn1ken1cdoVYdnVUanlUXnVcXm1Mam1Idm1AdmlQfm08fmlMhmlAhmk8knlMWn1QTnlATolQTnVIQnFAOmk4Qm0wRnk8NmE8QlE0Qk04PlVAUk04Vl1EVlEsRkkkPkEoQj0kSkkcQj0wPjE0QiUsRi08OikkPiUcPiUURiEQRiEYMh0gLh0oLhUcJi0YSjEQUjEYWjUUYjkMTj0IRkUERjUARikcWhUgZiUsYjEwXiU0ai08WiEYchkUdhUcfhkgghkMdhkEbhEIfhz8cg0gfgkkhgUcjf0YjgEsggU0fgE0cgVAbf1EZgkglgUcpgkkrhEUoh0Img0Emf0cqfkgsf0cugEUue0gse0cpfUYpfkgwf0cze0Qyfkg1f0c3fkk5f0g7f0o9fUA0fD0ye0A1fEI6eUQ4fEM8eUU6ekY+fz4ugDwvgT8sgEIsfjoufzcvgTYtgTcrfTYvfTMvfTMyejIvgzUvhTQthTEuhTEwhzUthzcsiDcqhjktiDkohzsrhzsphjAtiSwsii0qhSsshSkthCcsgigrhCUtjSotjCgtiycrjisvjy4vjS8xkS8wjSYvjSQviyMwiSQwkCMwkiUxkSYzjyU0kigzjCEyih8ziCA0hyA2ix41jh00jhwyjxw2hiEyhCMzhSU0gyY2hyY1iCoziig3iyo4jio4jyw5kS03kSw1ki84hTA2hjA4gi01gCszfis0fCkzeikzhjI1hTY1hTYziTQ2izM3ijM6izE7jzM8jjA+hDg2hDw2hT03gTo3fjk2fDk5fTw6hD00hkAzg0M1hUExh0MwikEwh0QuhkM5hkY4hUg5h0M7iEY3iUk2i0g0i0Yzi0o4jEw3jEo0jkoykEkzkkkxjkwxkEg1kkc2kkY5k0Y6j0M7jUE6jkU9jkM/jkVBj0dBjkRDij0+jDs5jTw3jjk2jDw1hjs+hTg9hTc7gzw+hD4/gUA/fz8+gUI/hTc/hDQ/gjQ+gDU+hDNChjREhTNGhDVHgzVKgjI8gDI6fi85fy49fiw9fSs/fixBgCo9gCg5eyo/eilBeidCeiVAdypAdiw/dS5BdC9Bdi1EeiZEeCNFdiNGeyRIfCJJfSBIfSNLdh9Ddh1FdxxFdh5AdR5HdRxJcxtJcRxJdR5LeBtOdh5QcxhKcRdKcBhOchRKdBVJdRdJbRdMaxhOaxhSaRdNaBdKbRVQbRRTbhZWbxFScRZTchhUcRpVcRtXdBhTdhZSdxVUdRVQdxNPeBJRehBQbh1UbB5YbB5SayBSbh5PaxtWaRtYahpaahtcZxlXZhpVZBtVZhlTbBlabhlcbhtfcBdccRVgcxhechVidRhgdBdicB9dbiBebiFgcSBbdSBYdSBdaiFeaSJiaCFcZCFfZSRcYiNgYyZdYCZfaR5gaB1jah5naBpiZhphZRdhYxtibB1kbh1mcCBocRxlbyRlbidocCVjcCRhaSVoaShnailoaiVraSNsaiFraCNuaR9taCBvaCdlZyljZStkZS1jZylhaSpfaS1gaSldai5eaitbay1cbC9aYyplYStlYCpoXSpoXypjYSlpYShsXyZrXiVtXyptXyVpXSNoWyJqWyBrXyFoWiRrWCNsVSJqVyZtViBtVB5tUx1vVB5xUxtvUhlxVRhxURdwThdwVRh0WBd1WBV0WxVzVxd3VRl4Uxh2VxNzVxFyWRFwWxBwVQ9yWBJuWRJsXRRqVxNqVhVrVxdqVBVrXhduYBVvYhVuXRlwXBtvWhpuXB1wXxNwYRJxYRBvYw9vYBBzYBJ2YBB4Yg54XhB5YA9tYA5rYg9qZA5pXg1qXA1rWgxqWgtoWAtrYhFpYxNoZxNoYhVnZhNraBNsbBFsZxRvaRNxbBRxbBZwbRJyaQ1sagxqbAxpaAttZwlvZwtxZgdvaQ1oag1mbg5kaA5kaQ1haQtgag9gagteaw9dawxdbhJnchFnbhVocBZpbBZncBBqcg9rcw1qdQxqcQ5ucQxocgpndglkcAhmbwZobQVnbAVlbARpdhBgcg1fcQtecAlfcQpcbwhecAhcdw5jeRBkfRFiehBmew5gfQ5ffhBbfQteewpdewpaeQleeQlaeAlcexBdexRbdxNbdhFacxFadQ5XchBZcQxXfBVdfhdegBhafxdgfRhiehdifhlkhBRbgxRYhRVXhRJchhNehRRgiBJfgRNYgBNVgRZSfhFVfw9WfA1Vew5VfAtWfhlVgRtSfRpWehpWfR1WeRtZhRtWhxxShhtYhRtaiRxXhR5bhRhThhdRhRhOhhlNhhRRiBNShxBShg9RiA9TgxlOghpMgx1KfxpNfhlLfBdLfBZNexZKgx1OhCBOhyFMhCFQgSFRhSNQgSJUiB5Oih5Nix1LjB5JixxPjhtOiRtKihtHih5EiBlGiRZHiBRGhhVFiBJHhx5GhiBFhCFGgSJDgyVFgCRCgidEgCdCiSNHjiZFiyVKiSZMkCFFjyFCkSFBkR9GjSFBjCE/jSQ8ih8/iR88hx08hR49gx87hB85gSA8iCg+hyo+hiY9jCxDjy5DiytGiCtGiy5HhypIkytDky1FlS5FlCxBlCs8kyg/kyxHky1KkS1LlytKmSpLmStNmClPmyxKmy9JmzBLmi9Hmi1Omi1RmC1SmCxUnC9Sli5SlC5TkytTkitVki9RkzJRlDJPkzNTkypRkihSkyZUkiZQkSRQjiNRkSJNlyZWlidYliVamSZVmiVTmSNSnCZSlilYlSpbkylckylelS1amC5amDFZmjJZmzRZkSlajyhbjiVdjShYiyZZjSpYkSFbkiFdkR9fkiBZkh9Vjx5XlCJelSJgkyNikyJklyRgmSRikiVhkCZjjSRmjyhijSNiiyFiix5liiBghh5hiRxghRxiiBpghRphhBhhkBxlkB1nkBxpkhtkkhpikBpglBlhkR9okSBqjyBukiNqiiFsiR9rhx9riSNriiVsiSZujCdriihvjCltiRpqiBpthhhtihlpiRpviBpxhhtyhBp0ihpzihl1ixp3iBh1hR1xgx9xgRxwgyFwfx5yfB1yex90fCF0fyB0ehtveRtseB5pdxlseBdudxhqdxVudh5tdSBsdiNpcyFuciNtcSRwcyVxdCRzcyFzdiR0eCNseiVsfCVueyZwfCdyfydxfCd0fCJpfSFnfCFlfSJjfh9ngB9pghxpghtngxxreSFleCFjdSBkdyhkeSthdypmdClndCpqdixqciprfylffylkfy1mfipofSdafSJdfyFefCFbfh5eeidceClbeixZdCdcdSxccihdeyxcfC5cfi5afy9Zfi5efTBgey9ifTJhejFjezJjgStYgitUgihYhSZbhipbfitVfStSfi1ReypSeiZReSdVeSRReCVVeSNTfi9SgjNOfzNTgDVSgTJVhS9PhS9Lhy1QiSxPiy5PiipQgi1MgSxKfixIfilMgihLfTFJfzJGfDJLejFNei9NejNPezJGfDNDfDZDezdFeTNCeTQ/ezM+dzQ/fjdCfjlCgjlDgD1EgjxIgkBFhjtJhzxMiD5MiTpJijxHiD1GhTxOhT1QhjtShjlSgz5Qhz1UiDtWhjpYhDtXiT1XhzlZhTdbhjZdiDZdhDZahjRWhTFaiDJVhzBYiDBWhTVfhTFhgzFghjVjhzhjhzllhTlnhTpphzBihi5jhi1lhCxmiCxihylihShhiChkhCZhhCNkhy9nhy9phjNriC1rhCttgilthCdqgidsijFqizRrjTRpjjZpjDRtijRviTJvijZwjTJnjzNljjRjjTNikDBlji9kkS9njjZjkTdfjjpijTtkjTxgjzVbjjdZjDdYjjFcjzJYjS9ckDlYjzhUkT1XkT5ZkT1bkkBZjzxSjjtQkDpOkjxOjDxPjT9Pi0FPi0NPi0VNi0RLjEdOkDlNkjhLkTlJjzhHkjVLlTVJlDVHlzVFmDdGkTtIlDtEkT9Gj0BJkENJkERHkEdHkUhKkEhGkTxCkjs/kz4+kj89kTo+kTdBjTc/kDVCjDZAjTJDlj8/lkE+mEM7mEJAmkBAl0NClz86mD84lj42lTw2mj43nD85lkA0lD8ylT4wlD4ukkEyk0IwkUI0lz0xmTwvmDkulzksmzwvnT4vnEAxnUIxnEQzlzgvljYvkzQslTQxkzQykzM0kTI1lTE1kDgskTgpjzcojzotjDosjjowkzkpkzomkzgilTsmmD4olD8nlDUlkjEkki8kljIjlzQhljUfmjQhkDImjjAnjDAljTEpijAmhjElhTEnhy0khiwniSsjhTMkgTIjhDcjhDsigTokfTMmejYofzAoejAofi4qejYkeDgkdjUjezshez0ifDoffT4hfjwgdTcmczYncTooczUqdDcrdTMudjcvbjYnbDgpbTgrajYmajQnaTkpaTosaDgvZjssZj0uZDorZD8uZzMtaTItaTAuZTItZTEqYzQtbTErbC8qbi0qaiwnay0kbCskZywnZCspaCoray8jbC8hbzIhazEgaC4eZjEgZS0dZDAgYy4fYS4ecC4hcy8idC8gdC0jcy0mdCsndiomcyopdjEfejIeejMgdzQcdzYddDQbezAdgDAbfi0ffCwhfCohfSkjfCkmeikmfSgngTIehjIdhzIfhDUcgTYbhjYbgTUZhzAcjDIaii0bjSwbjiwdjisajjQekDMdkjMejjYgjDchjDgjijgfkzIakzMXkzIVky8aki4clDUXlDYVljgVlzkXkjcTkTkVjzgXjzYXjjoYOj1ROkFRPT9UPj9POz5MPkFMPz1MPDpLQDpJPT1IPz5GPj9EPD1DPUJDP0NDPEFAOj9DOD9EOD5HNj9IMUFJMkVBNUJCP0ZEQEdDP0VGPEdEO0hBOUlBN0hCOUtDOk1CNU1CNUlENUhGNkZHNUZJM0dJMkZNLk1JMkpHOlBEPFFDO09GOFFEOFNFNVRFNFJGNVVHNVhHMFZHL1JMM0xPNE1LNE9KN1lIOFtHOVdJNlpKM1xKMlxMMVlMM1xOM15PL11QMFlOM1VOM1NPM1BTLlVXL1ZTNl9QNmJQN15PNV9TM2BTMV1VM19YNGFZMF5bMVtXMVdaNlNVNVdUNFlVNmJaN2RaOGBYN2BcNWFeNV9gOWBjNlxkNVtgN1pcOFlbOlRaOVRgOFZgO2FjPGNkPGBgPV9kPF5mPVxnPFpmQFtnQVxoQFhpPVhmPlRkP1ZcPllfPllhRF1oRV9qRF9lRVtnRlppR1doSVhmS1lnSlRnR1RlRVhiRVhgRVZbSFJeR1JhTVhoTFZqT1ppT1ZnUFVnUVNlT1JkVVRlU1BiT1JiTlZhTVdfTFdZTlJaT1FdV1ZjWVZlVVhjV1VhWFNgWFJeVlJdWVRcXFRcWVFZVVNbVFdcU1lcUFxYUlZVXVZbX1VaXVhdXFdZXVhXXFdUWVdVXllRWlZQWFhTV1tWVl1WU2FUU11NVVtQX1tQYltPX11SXVxOXVpMW1tKWVxMXF5JWV5HWF5LWGBNWWBPWGFQVmZRVWVLVmNKX2BHYF9EYWFJXmJGXWJEW2RDWWRFXmdBWWlBWWdFWGtHWmlMWmlOW2ZLWmZJYGhBYWg/YmhEXmxAXG5AW21CX3E/W3NBW3BEW29GXW1HXW1JXXBOWHZKWnNIYnNAY3M+Y3FCYXVCX3dBXXdEYHpEXXhGX3VIYHRKYXVQXnpOXnpMZH1DZH5BZXpDZH5FYoBFZIJJZYRJYoRNYn9MY3tLZHlMZHpOZndRZX5UY35QZH1PaIVIaIdHaYNHaYVLaYNMaYRPaIJQbINQbYZQaoVUaYFSan1QantQa3tSbHdTbHxXa35WcIVQcodPcYNQcoZUcINXc4RYdYZZcoNccIFYcX1acnlTcX1TcX9Ud4ZYeIhZeIVWeYRaeIRcd39de4BdfYFee31geH1ceH5YeHxWeXhTe3RbeXhbf4JdgYNff4NbgH9cgn5dgntegHpdhnpegnZfgHhcgHRZf3hSf3pWf3pYiHpdintfiHxbiXhbiXZciHRbhnRZjHNZiXBXhnhWhnlUhXpPhXJNhnNRj3RZkXNbj3dZkHNWj3FWj3FTjXJSk3FRj3FOjXNQjHZNi3xRjHlTjHZTlnJSl3FTlXVTlnNPlnJNmXVJlXZGk3ZKkXpKkXpIkHxMkH1QknpPknhOnHZKnXRLnHhMnnlIm3tGoX5GnX9Dl4FLlYBOmH1Mo39IpX5Hon5KooFIooNGoYdIo4hIn4pHnIVKmohLmoNOmoJQnIJNnYNLpYlKp4tIpodLo4tLn45MpJFOn5JPno5OnYxPnopPnohQm4ZUmoxUm41TppBQqJJPp45QpZFSppBVpJFXopFWpJBZppFbopBaoZNboYxWoYpWn4pYnohZnoVZnYhbnItcm4tenY1bn4xZqJNaqZNdppVaqZNYq5RXrZNWrpZVr5JXsJBVsZRYs5RYsJZVsZhWsJpYsJxXspxVs55Us6BVtJ1StJtRs5lSsppUsI5WsIxUro1Xso5Ysoxas41csYxetY1dto9ctI9hsotgs4lgs4detIVftoJjtohotIlkuY5cupFauoxbu45eu5Fgu5Biuo5jvo9iwJFivo9nu41lvIlou4Niu4hhu4phwpBhxJJhwo5fxI5jxY9lxY1nw4xoyYxnxolox4pqxIlow4RpwINhwYdiwohkzIxlzo1lyotjzYlmzolozoZozIVpz4Rn0oRnz4FpzINoyoNmyYVlx4RjxIBgyH1kyX5m04Rk1oRl0oVi04Fk1H9l031k0X1l1nth0nhi0Hxjzn1hzHpgzIBeyoJdzYFgz4Bh13tf2ntf135e1npd13dd1nZb03Zc1nZY2HVX1HVX1HNX0nZZ0XhZ0Xpaz3xZzH1WzHZSznZW2XdV3HZV2XlW2HZT2HRS1nRQ1HRR1nVO2HVM03RL0nVPznhN0H9S0ntS03lR2ndL3HZK2nhN2HhJ13dH1nlG1HpH2HtD1X1F031D03xH0YBI1IBN1IFP1X5N1X1L231D3HxB235F2X9B2X8/14E+1YE/2IM+2oQ71oU+1YU71IQ/1YRC1oNE1oRG1IhJ0ItD0ohC1IZD3IQ83YQ53YE93YY+3og93Io92ok/3Iw+3Y482I492YtA141E24lJ3IhF24lD4I894ZA64Y4+35E+3pM93JQ/25JA3phA2ZdC2pNC2pNH341J349F4JpA4Jw/4phA4JpD3ptE3ptH3phH4JtI4Z5J35pM45RK45VM5JNJ5JJH5pFG45NF4ZVG459I4qJI5J5G5Z9K5p1L5p1N5ZpO6ZxO6p9O6J1S55lQ6JZT6pFN6ZRM6JdN7Z9N7qFN7Z1L7p5Q8J1P8ZpR75lR85lQ9ZpS8pZR8pZU75ZR7pdM7pVK7pNL7pFI749L8I1P75FP95pQ+ZpR9pxO95hO+ZhM+pZM/JZO+JNL/ZFM/ZRP/JRS+pZT+pVV/JRW/JNY+5Na/pFY/5BW/5FU/ZNU9pFL9JFJ9ZFO945L9oxM+ItO+Y1P94pQ9odP+ohS+YxS9ZFU9ZNZ95Ba+Y5a+Y1X9IZR9INP8odR9YVT9INV9YRX9odX8oVZ8YJa84Zb9IVd9YhZ8o1W75FX8JBb8Y5d8oxc74JZ7n9b74FW7YRa7YRc7Idd7Ylb54Zd6Ylb6Itd64pa7IhW7IlU64xQ6o9T6pBV6o5X5YVd5IRe5YVa5Ihd4Ylc4Ytc44xb3oxb3Y5d341Z3Y9Y4Y5Z441X5ItW5YxU5I5T5Y9R5o9P45NT4pFV35Bd4ZBd3pFg3ZJc25Jb2pRZ3JRX2JNY1pRa2JVW15dW2pRV25JU25BU3I9S3o5N3pJN3pVO3ZVR3JNR05Na0ZRa1JBb05JX0JJW0JNU0pNSzpJSzZRQ0JBRzo9P0pFQ1JBQ1I5S1oxS2otP2JBL1pBNzpZQ0JdPzJhSzJdOzpdLzJVJzpRIyZNLyZJGzZJHz5BI0pFI0pJG1IxL0I1Kz45Jx5JNxZJNyZFPx49LxY9Jxo1IyI1HwopIxYlFyYpHyotLzIpN0IZOz4VIzYdHwYhKvohKwolNwoZJwYVHwoJHxINGwH9Jw31GxoFHx4FJx4RKyYRLzoJOzXtKyn5JyYBKv35LvH5Lv4BNwHxMwHpLwnhLxHpLwHVOxXVNxnlMynlPyIFSxX9PxX1Ov3VRvXNQv3hRwXRSwXFSxHFUxnNTxHFWw29Xx29Xx3NVx3ZVxXdUxXlVx31ZynhayXZZwW9awG1bv3FZw3BcxW5dxnBfx3JexXBhxG5jxnJiyHFjx3NgxnZfyHhixHpew3xdxHhdxXZdwm9lwWxmwHBkw3BnwnFpxHNqxXVownVswnRuxndtxXdpwndmwXlkv35kw35oxHxpv3Rvv3NxvXRtv3dwwXhywHpywXxwvXt0vn5xwH9zwH5vv3xsvXxqu4BmvoZrvoJsunx1unt3uXtzun91uIB1uIJ0uoJxtoNztYR0uIdyuYRwuIZstn9nt39suIBusoR0sYV2sYJzsYZysolysYpws4lur4pvrYxwr4pssI1ssolssoRssoNrsIBmr4Rlr4ZlsIdnq4tyrIx0q4hxqYxxp4tvqIttqopspoprpItrp4xnqYlpq4Nsq35pqoBmqYJlqYVmootpo41nn4xqoYlmoIZlooRmnoZmnYVknoRooYNno4RrpINtpn9sp39upn1rpXpoo35om4Zim4VgnIlimIZjl4RjlYRllYVnlIlmkopmlIdok4lsmYptmotumolrmIhpj4ZijYZikIRgkIhgj4phkIxgko1gjY1ckJBck41dlYtclo5ZmIZZlodclIldi4taiYxbjIlbjIxYjI9YjpBWkI9WjY9Ti5BSkJFRkY5UkopWk4hWlIhTloRTlYpPlItQiY9Rh5BQiYxRi49Oi5FNjZBLj49Mi49HkI9GkI1Kj4pOj4hOkoNOlIVLlIdKk4lKiI5Hh5BFh45JiYxFi4pCjYlEiohCiIdAjYVAjYdEjYZGjIdIjIZKjYFNj4BHj4JGjoRHhoZAhIc+hYZCh4NAiII+iYA/ioBBh34/hX09iXo/in5CiIBFiIBIiH5Ni3pJintGgn0+gX07goA/gns/gnk/g3dBhHhDgHdCf3VBgnZFgnNFhHdFhHlJhHdKg39Mg35Hg3xGfXVAfHg/e3VCfHM+fXM8f3I8f289g3M6gm86hG88gG48f2k7e2Y2emo1e202fG03gnU3g3c4gHU2h3M2iHI0h280iHEwi3Awh28xgm8ygG8xfWwtgWssg2sshWwtg20viXcwi3kwhngxiHYthncshHUsgnYqg3UogHIqgXQugHgwf3kxensyd3Uue3Uugncmg3cjgnonf3clfnUkfHQke3Une3YheHckd3UjeXYne3kpe3oreH4ucXordXkpe3kffHcdfXogeXoed3gddHkedHogdHsccnscdH0ec38edX0jcX4kd4ApeH4ld30jcX0Zb3sYc34Yb38abH4aa38can0eaoMea34gbHwhanwkaX0ka3olbXglbXYmbngibXoha4YfaYcfbYYdbIYha4YjbYkmbYoocIkkcYslcYYmc4Ukc4QidYMidoQjeYQkeoMieYUmeIYndoYndYUlbIwpa40mbo4qaowraIsqZ4ksaIYrZoovaIYvZoYwaYUtbYYub4Yuc4IrbX8obIIqZ40wZY4yaI4vaYwyaIs0a4o2bIw3aog4aoY3bYg5b4c4bYs5bI07bo09b4s9bY4/a5A+apFAapA8ao46aYM4Z4Q6bIM6aYE3aIAzaYExaX0zZ3w0aHwva38wbn0tdIAwcIEyboEyaHo2Zng3aXs4aXg0aHcyanUxbHcwbHQya3EzbXIubnYvcnYudXs0cXozb3kybHA1am42bHI3b24ycW0yc28xc2o0dW0zdmsxdW8ydHM0dXU2d3Q1eXY2eXg3eXIzcWk2b2g1cGs4cmU2c2M4dWQ4cmI6cmA6c2Q8c2I+d2Y8eGU+eGM/emc/e2s/eGo8d2g7cV45cls6cV42bl46bl08a109al88alk8Z1w+aF87aGA5ZmA4ZGA5Z2E1aWE0aWIya2E1amA4alY6alQ7bFc5aFY4ZlU5ZFk2ZFI0YVYzZFkzZloyaFs0aVwzaVwwaV0ubF4uaFwsZlssZVouZlswZVAzZE4zaFA0ZlEwZFEvZVIsZlUtZlErZU8qaFMpZlMnaFUrbFYrbFcpblctblYvcFYwbFQwalQvZkwqZUopZkwtaUwpaU0na0wmbU4nbEgmb0oncEolb00nb00qck0rc0wqck4ucE4vcE8xbk8ubk4rbEUnakQma0YqbkQnb0QlcUMlcUEmckIidEQhdkEkcz8lbj4kbTwjbDggcjggdkQgeEQidkYedkIeeEAedz4aeT8ZdzoZcT4ebz4eaj0cazsabToZcDoZeUEXfEIWd0MYeEAUeD4Udj0SdDwUdT4Qdj4Ocz0QczsOcjwTc0AVb0AWa0EXbjwUdkENeEELdkMOdEALcz4KcT8Ibz4KckIGbUAFbT8KaUELa0QSbkIQbkEOckUFdUUEckYHcEUEcEgEbUgDbEYFbEsEbEwCaUoEaEoCaUgGaEkJZkkIaEkMakkPbEgMbEgJbk4CblAAcE4DbVAEalEEaVIGaFEHa1YGaFYJaVIKalALbE4KbU0LbU4Obk4Qb0wRbU8SalITalEPblcFblgDb1QFb1kHcFgJcFoLb1wJcFkPb10PbV0La10KalwIaFwIZ10JZV4KY10IZF8LZmANaGANaV4Lb1YQcVUSblUObVcSbVkUa1oUalwSaVkYZ10WaFwSYlcKYVoNYVsOY1wQaFYZaFYbaFQXZVYYZFgaYVkZYVkWXlYbXFkXYFgVY1YTY1INX1MNXVQOXlYQX1McXVMeYVMcXlEaW1EZW1EWXVEVWU0WW04SYU8UYk8WZE4WZE0UaEwTZkwQZEwPYk0QYk4SWUoXV0oYW0oZWkkVWEkTWUgQW0kQWUMQW0UMXUgPYEgTYkgUZ0cTZUUOYkYOWUERVkARWkEUW0AQWz8NXT4MX0AMXjwNXToMYTwKYT8NYkAPYEERYUETZkAWaj0PZj8PXTgOXDYNXDkRYDcPYjYNZDYNZTgOZDQQZDEPZzQRaDMPZzcQaDgUajcUaDkWZToXZTsZZDoVZDkTYjAQYC8PYDISYy4SZS0RZisTaCwUZSoUZicVZSsXZCoZZywWaC8YZjAYZzIZajEZbDUbbjIabi8ZcC4ZbC4Yai8YZSUTZiMVZiURYiUUYSMWXyIVYCESXyAWXSAYWx8UXx4SYR0SYx0SZRsSYxkSZBcSZhYRXRUTXxkSYRoSXR8bXCAcYB4bXB0aWR0aWBoZWhkXVhgdVhUZWhYYXBYYWxIYYRUZYxQZYBcZXhgYVxcfVRghWRcgVhQfVxMhVxAgWRAeWA8hVw0jVwsfWg4eXREeYBEfZQ8fYwseYQoeXgseVw0mVQwnWQ8mWQsmWQklWwclXQgjXAUoXwQlXwgjZAgjZBAlYA4lXwwkXQUrWwQtXQgsYAUrYAIrYwIrZAMpZAMtZAEvaAEsZgQqagcqZg4qZAsqZAgqZAIxZQAzYQIyZQQxZwUzaQYzaQcwawc0bAY2bQgybgcyawgwZwsvZw0vaBMvcBAwbQ0wbAg5bQY7aQg5bQo4cAo4cQ03bw42cQ46cw85bxA6bxI7bxA3ag82aBE2aRM1ZRU0axc1bRU1axM2dRA7dg48dBE9dxI6dhQ5eBY5eBY7ehU4exg3fBU6fhU6exU/ehNAehNCfBVCfRZFfBVHfhhEfhlCgBtDfRlAfBdAexg0eRYzfhgzehs0eBs0dx40dx43eSAzdyIyeiA1eyM1eCA3eiA6eiI7eiQ6eyE9fR5Aex08eh06dyIweSEudiUvdCEvdB8tdRwucxwvdxoqdxcucxkvcBkvbxcwcRUwbBgvaRgubRoubxsudhoneBomdBondhcoeBUpeBMpdhMrdxEneREldw4pdBEqcRQqbxQpahIpbQsrcA4qeBAjehAhdxIidw4ieAwjdgokdAsldAkhdQggcgYjcgolcQ4kbxAkahEkaAkkbAoldAgddgYcdAsccgcccQQdbwQdbgYfbQMZagMdbAYfaAkfbA4dbBAdbgwdbgoebQQWbQIVbgYWagQWaAIWZgMWZQQYZAQSYQQWZAYYZQgZZwkZZwsZZhAaXg4ZYQsZZAUQZAMOZwYQYgcQYAcQXwkQYAoSXQsNXA0RYA0SZRETZw8SaRASZg0RZAwRXgsKXAoIYAoJXg4KXBAKXRIKXxIMXhMIXRQGYBUJXhcKYBQMYxMMZRUMZRcMZxMMaBEMahAMZRAMYxEMXhQDXBMCYBIDXxYDYRcDYRkEYxoGYhsDYBwBYx0EYR8FZBwHZhwHZx4IZh8Iah0IaxwHbRwHahoGZxoGvUw8vUk9u0g8u0Y9uUk7uEg6uEk+uUZBuURCuEJBuURFukZGu0ZIu0hFukhCtkk3t0g1tkw4tEg3s0c5skU5s0M7sEQ5r0I3r0Q7sUI8sT9As0ZFs0lCskY/rUE2rUA0q0Q2q0A5rD45qj08qz4+qD47pjw8qEA9qkA/q0RArEVBrUZGq0FHqkBEoz08ojs7oz88ozw/ozpAozpDpTxDoTpEoTlGoT1Eoz1FpEFDpENDpkdGpkJKpUFJnjhHnjZInTlGnzpJnzlMoDtNoT1MnzxPnztSnz9PoT9No0RPoEdIoENInkNGoEFKnjtUnjpWmztTnj5VoD9VoEFWoENTnkJXn0NZnURVn0VUoElSnEhLnEVOnURQnURbnkRemkNbnEdankhanktZnUtXm0xbnE5bmUtZm0xXmUhVmEhSlklNmlFPmk5Smk9dm1FfmE5emFFbmlNamFRYmFJWllVZlldZlFRXllNVlFNQkUxQk01UlE9VlFlalVtbk1hcklpYk1tWkltUkVhTj1xUj15TjVpTj1hSjU9SjlJUj1RUjV9UjWJUjF5Xi19Ti2BQiV9PiVxPh19PhmBNhl1Qh1tPh1lQiFlTiFdUiFFTh1RNh1ZNh1dQhmJLhGJJiGNLhWRNgmRNgWZPgmhPf2ZQfmRSfmhRgWlRgGxQgG1OgG9NgHBQgHRPgXBXgW5UgW5RfGNTfGFUemRRe2VVfWVXfWdYfWpXemhZemdcemtafGxYe3BaenFTenJSem5Te21Ud2Zcd2VfdmVadmlddmlgdmxgd25fc21gcmxic29gdnBedm9adXBYdHRVc3hcdHRcb2xhbmtjbmtfbm9hbnBjbnNjb3Rha3NiaXNka3ZhbnZfbnVdbXlcbnRYbnNWbnJab29abnNcZ3NjZnJmZnFhZnViZndjZXlhZ3pgY3lgYXphY3teZnteZn1ZZ3ZVZ3ZaZndcXnlhXHljXnZgXXpfXX1fXH5dXn5bWn1bWH5cW35ZXn5ZXn1UYXZUYHVZX3pZVnxcVH5dVnpdVXxZVX5YVH1VVnxUU3pVUHtVU3pSWHlSV3dPW3VTXXNTW3dVWXhUT3hVTHlWUHdXTndTTXlRTndOUHdOS3VOT3RMUXVNU3RRVXJRWG5RVHFLSXNPRnROSnJRSXBNSHBLSm9JTG9KSWxJR2xITGxIT2xLUGlJU2pQUG1PUG5RT25NRmlJRGlIR2lMSGdHSGVISmRHTGVHSmFISWBGTWFHTmNIUGBLT2VSTmZOTWVMRl9HRF9FRmBKRlxHSFtJSlpITFtJSlVHTVdJTlpKT1dOTV1TTF1PS2BQTFxNSFNIR1JGRlRKSVJKS1BJTlFMS05NTU5PTlBPT1FUSldUSVdPS1RPSUpMSUhLR0xKSEtOR0lQSUhRSEdUSEVUSkhWS0pUS0xZSU9YR1JXR1BURlFSSU5URURVRUFVQ0VTRUVYRkNZRkRcRkZcQ0ZeRUheREpcREpaQ0xZQlFZQlBeQk9fQ01fQ0xdP0JcPj9cP0NZPkNePkJgPkdiOERjOkhjPUliPE5iPE5aPUpcPUlZPUleNkRiNEJjNkRfNUZjNEdlM0lmNUtlL0plMU1kNE1jNU1hNUtgNktdNU5ZM1ReNFFgLUlkK0hmLUdiLEtjK01kKk9iLFBhJk1hKFBfK1FfLFNbME1XLkxbLU1dJExfIk1fJElgJktdJEtaJE1ZJk9ZI01WIUxWJE9WJlBXKk1XLExWL01RLFBQK1JRKlRPKVFTIEtUHUtUIUhVIUxSIUpPIktNJE1OI0pLIUlKJUtKJkxMKEtOK0xKLElQLkhRKklRKEtQIUdIH0dHIkVJIkhFI0dDJEhCJklDJkZAJUU+KEdAKElCKkhELEdELUhDLUVKKUZIKEdGQipqQyxpRClsQCtrQCxtQS9tPzBuQy9uRTBtQzFxQTJwPzNxPTNyPDR0PjV0Pjd2PDh4QDh2Qjh1QjZzQDVzSDBtSC9wSTJtSC5rSy1rTC5pSy9nTjBqUC9rTjJoTDFmSjRkSjNiSDZkRzdmRjlmSDdoSDhqSjVoUjBsVC9uUTNsVDBpVC5oVC9lUzFlVzBlWDBjVjNlVDNkUzZnUThoTzplTjxmTjpjTjhfUDdiWzBiWy1iXDFkWzFgWjBeVzNdXDRcXTNZWzZcWDZcVDhcUzpdUz1iVjtjWDljWDhhXDNXWjFXXjNVWjVXWTZVWDlXWjpUWjpRWTxVWDtXWjxbWj1dWUBhVkFeVEFcUkJcVT9aVz5bXTpQXDlNXjlSXT1PXT9RXkFQYUFQYUJOYkJSYENUXz9WXz5YX0BaXkFcXj9eXkNdXkVbX0RZX0JYY0FMY0JJYz9MZ0FOa0FPbUNPbD9QaT5XZztWZjpVZDhVZjpSZzxSb0RNbkZMcEJMcURPcUZRckVTckNUdUVTdkVVdUJTc0FUcj9Tcj5RcTxQcDtSbzlTbjhSbjlVbztXbztZcT1WcT1UeEdVeUhXeElTe0ZUfUdTfEdQfEpQfkZPfEZMf0hOfkpOf0xQf05Pf09MgFBQgVBSglJTgU5TgExSfURKfENIfkJMgEVJf0dIgUlHgkpJhEhEhUhIhUpJhk5LiExThkdRhklNhEdCgkhBhURChkhAhko/h0xAiEtCikw/ik49i01BiU1DikpHjFRJi1BHjU48jVA6jkw9jlA+jlM9j1Q/j1NBklU/klc/k1RBkVNDkU9EkU5Gk1VMklRIlVg+lVs9lVY8llhAlllCmFhEl1ZFnFpEm1VFmVVGmVNKl0tIl05FmFFFnlpDn1xCn1hCoFlFn1tHoFpJn1hKo1lJpFpLo1ZJoVZKn1NHn1FHnUxIn05Qn1FNp1lMqFtNqFhJp1dNp1hQplVRpVNQqVRSqVNUqVJQp1FPp1FLplBJpEtHpE1Oq1JVq1NYrVNTq09VqU5WqUxWqEtUq0pXqkhYrElUqklTqEZQqkpJrE5Mq0tPrEdZq0Zcr0harUVYq0NXrEJVrENTrUBVrD1VrkBSrUJRrEJMsEhKsEdOsklPr0ZQrjtWrDpYsDxXrjpUrDlSrThQrjpPsDdQrzROsThOsDpNsj5Ps0BOtERKsD9HsD5JsTJOsDBOszNQszNMsTJKszNHszZItTNHtjFGtjVGtTdGtTlItjlKtjxLtz1Itz9IuEFJt0BFtz5Etz9BtjxEtjtG"};var Fe=i=>!!(i.person||i.ghost||i.moc);function je(i){let t=i.filter(s=>!Fe(s)),e=s=>Math.max(1e-9,...t.map(s)),n={i:e(s=>Math.log1p(s.inlinks||0)),m:e(s=>Math.log1p(s.mentions||0)),b:e(s=>s.bc||0),r:e(s=>Math.log1p(s.recent||0))};return s=>.4*Math.log1p(s.inlinks||0)/n.i+.3*Math.log1p(s.mentions||0)/n.m+.2*(s.bc||0)/n.b+.1*Math.log1p(s.recent||0)/n.r}var en=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t=Math.imul(t^i.charCodeAt(e),16777619);return t>>>0},Hs=i=>{let t=Math.max(1,...i.filter(e=>!Fe(e)).map(e=>e.recent||0));return e=>Fe(e)?0:Math.min(1,Math.exp(-(e.age||0)/7)+.6*(e.recent||0)/t)},Di=i=>{let t=i.quality&&i.quality.stale_days||180;return e=>!Fe(e)&&!/\d{4}-\d{2}-\d{2}/.test(e.name||"")&&(e.age||0)>t};var qe={ATOM:1.8,SCALE:.16,PROTEIN:[.93,.93,.9],RNA:[.94,.34,.15],TARGET:[.13,.31,.8],OTHER:[.38,.64,.97],HIT:[1,.79,.2],NEAR:[.78,.62,.96],COIL:{lead:90,ease:40,radius:60,pitch:34},NEAR_AXIS:[0,1,0],FAR_AXIS:[-1,0,0]};function Qd(i,t,e,n){let s=new Float64Array(t*12),r=(y,S)=>y[0]*S[0]+y[1]*S[1]+y[2]*S[2],o=(y,S)=>[y[1]*S[2]-y[2]*S[1],y[2]*S[0]-y[0]*S[2],y[0]*S[1]-y[1]*S[0]],a=y=>{let S=Math.hypot(y[0],y[1],y[2])||1;return[y[0]/S,y[1]/S,y[2]/S]},l=(y,S,_)=>{let w=Math.cos(_),b=Math.sin(_);return[y.map((g,E)=>w*g+b*S[E]),S.map((g,E)=>w*g-b*y[E])]},h=i.o.slice(),c=a(i.z),d=a(i.x),f=o(c,d),p=0,u=null,M=null,x=0,m=0;if(n){let y=n.pitch/(2*Math.PI*n.radius);x=1/(n.radius*(1+y*y)),m=x*y;let S=n.axis,_=r(S,c);M=a([S[0]-_*c[0],S[1]-_*c[1],S[2]-_*c[2]]),u=o(M,c)}for(let y=0;y<t;y++){let S=i.phase+y*e.turn,_=Math.cos(S),w=Math.sin(S),b=y*12;for(let g=0;g<3;g++)s[b+g]=h[g],s[b+3+g]=_*d[g]+w*f[g],s[b+6+g]=_*f[g]-w*d[g],s[b+9+g]=c[g];if(n&&p>=n.lead){let g=Math.min(1,(p-n.lead)/(n.ease||1)+1e-9),E=g*g*(3-2*g);[c,u]=l(c,u,x*E*e.rise),[u,M]=l(u,M,m*E*e.rise),c=a(c);let I=r(d,c);d=a([d[0]-I*c[0],d[1]-I*c[1],d[2]-I*c[2]]),f=o(c,d)}for(let g=0;g<3;g++)h[g]+=c[g]*e.rise;p+=e.rise}return s}var ch=null;function ro(){if(ch)return ch;let i=qd,t=atob(i.atoms),e=t.length/3,n=new Float32Array(e*3),s=new Uint8Array(e),r=new Int16Array(e),o=new Int8Array(e).fill(-1),a=new Float32Array(e);for(let _=0;_<e*3;_++)n[_]=t.charCodeAt(_)*i.q+i.lo[_%3];let l=i.protein;if([i.rna,i.target,i.other].forEach((_,w)=>_.forEach(([b,g])=>{for(let E=0;E<g;E++,l++)s[l]=w+1,r[l]=b})),l!==e)throw new Error("the Cas9 model's tables don't add up to its atoms: run scripts/cas9_model.cjs again");for(let _=0;_<e;_++)i.flank.forEach(([w,b],g)=>{(s[_]===2&&r[_]===w||s[_]===3&&r[_]===b)&&(o[_]=g)});let h=12,c=new Map,d=_=>`${Math.floor(n[_*3]/h)},${Math.floor(n[_*3+1]/h)},${Math.floor(n[_*3+2]/h)}`,f=new Uint16Array(e);for(let _=0;_<e;_++){let w=d(_);c.has(w)||c.set(w,[]),c.get(w).push(_)}for(let _=0;_<e;_++){let w=n[_*3],b=n[_*3+1],g=n[_*3+2],E=Math.floor(w/h),I=Math.floor(b/h),R=Math.floor(g/h),k=0;for(let D=-1;D<=1;D++)for(let B=-1;B<=1;B++)for(let T=-1;T<=1;T++)for(let z of c.get(`${E+D},${I+B},${R+T}`)||[]){let L=n[z*3]-w,G=n[z*3+1]-b,V=n[z*3+2]-g;L*L+G*G+V*V<h*h&&k++}f[_]=k}let p=Array.from(f).sort((_,w)=>_-w),u=p[Math.floor(e*.08)],M=p[Math.floor(e*.97)];for(let _=0;_<e;_++)a[_]=1-.72*Math.max(0,Math.min(1,(f[_]-u)/Math.max(1,M-u)));let x=_=>{let w=[0,0,0],b=0;for(let g=0;g<e;g++)_(g)&&(w[0]+=n[g*3],w[1]+=n[g*3+1],w[2]+=n[g*3+2],b++);return w.map(g=>g/(b||1))},m=(_,w)=>{let b=-1,g=-1/0;for(let E=0;E<e;E++)if(_(E)){let I=w(E);I>g&&(g=I,b=E)}return[n[b*3],n[b*3+1],n[b*3+2]]},y=i.pair.map(([_,w,b,g,E])=>({x:_,y:w,z:b,strand:g,base:E,r:qe.ATOM})),S=[];for(let _ of[0,1])for(let w of[0,1]){let b=y.filter(E=>E.strand===_&&E.base===w),g=E=>b.reduce((I,R)=>I+R[E],0)/b.length;S.push({x:g("x"),y:g("y"),z:g("z"),strand:_,base:w,r:w?3.3:3.6})}return ch={M:i,n:e,xyz:n,kind:s,res:r,flank:o,shade:a,pair:y,beads:S,base:[qe.PROTEIN,qe.RNA,qe.TARGET,qe.OTHER],flankAt:i.flank.map((_,w)=>x(b=>o[b]===w)),held:x(_=>s[_]===1&&r[_]<=i.spacer+1||s[_]===2&&r[_]>30-i.spacer),labels:{protein:m(_=>s[_]===0,_=>-n[_*3+1]),rna:m(_=>s[_]===1,_=>Math.hypot(n[_*3],n[_*3+1],n[_*3+2]))}}}function Kd(i,t,e){let n=ro(),s=n.M,r=t&&t.ids?new Set(t.ids):null,o=new Map,a=i.filter(_=>!Fe(_)&&(!r||r.has(_.id))).sort((_,w)=>_.id<w.id?-1:_.id>w.id?1:0),l=new Set(a.map(_=>_.id));t&&t.notes.forEach(_=>{l.has(_.path)&&o.set(_.path,_.hits?"hit":"near")});let h=a.filter(_=>o.get(_.id)==="hit"),c=h.find(_=>_.id===e)||h[0]||null,d=c?a.indexOf(c):a.length>>1,f=a.slice(c?d+1:d),p=f.slice(0,s.flank.length).map(_=>_.id),u=f.slice(s.flank.length).map(_=>_.id),M=a.slice(0,d).reverse().map(_=>_.id),x=Qd(s.tails.near,u.length,s.step,{...qe.COIL,axis:qe.NEAR_AXIS}),m=Qd(s.tails.far,M.length,s.step,{...qe.COIL,axis:qe.FAR_AXIS}),y=new Map,S=new Map;return c&&(y.set(c.id,n.held),S.set(c.id,"held")),p.forEach((_,w)=>{y.set(_,n.flankAt[w]),S.set(_,"flank")}),[[u,x,"near"],[M,m,"far"]].forEach(([_,w,b])=>_.forEach((g,E)=>{y.set(g,[w[E*12],w[E*12+1],w[E*12+2]]),S.set(g,b)})),{pos:y,where:S,all:a,hits:o,sites:h,site:c?c.id:null,flankIds:p,nearIds:u,farIds:M,near:x,far:m,scan:t||null}}var v_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],vt=(i,t,e=`${t}s`)=>`${i} ${i===1?t:e}`,Jt=(i,t)=>i.length>t?i.slice(0,t-1)+"\u2026":i,Bn=i=>{let[,t,e]=i.split("-");return`${v_[+t-1]} ${+e}`},El=(i,t)=>Math.round(Math.abs(Date.parse(t)-Date.parse(i))/864e5);var oo=qe.SCALE,hh=28,S_=.3,Ws=i=>[i[0]*oo,-i[1]*oo,-i[2]*oo];function uh(i,t,e){let n=new Ve,s=new ge(t,e,i.n),r=new $t,o=new Ut;for(let a=0;a<i.n;a++){r.makeScale(qe.ATOM,qe.ATOM,qe.ATOM).setPosition(i.xyz[a*3],i.xyz[a*3+1],i.xyz[a*3+2]),s.setMatrixAt(a,r);let l=i.base[i.kind[a]];s.setColorAt(a,o.setRGB(l[0],l[1],l[2],Xe).multiplyScalar(i.shade[a]))}return n.rotation.x=Math.PI,n.scale.setScalar(oo),n.add(s),{root:n,mesh:s}}var $d={id:"cas9",name:"Cas9",hint:"Notes as DNA, the Guide scan's matches as cut sites",home:{yaw:0,pitch:.2,dist:44,min:14,max:240,minPitch:-1.4},stage:{light:"camera",fog:[70,260],ambient:.5,whole:!0},actions:["guide-scan"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,invalidate:o}){let a=ro(),l=new Map(e.nodes.map(Z=>[Z.id,Z])),h=Z=>l.get(Z)?l.get(Z).name:Z,c=new ci(1,1),d=new ji,{root:f,mesh:p}=uh(a,c,d);i.scene.add(f);let u=new $t,M=new Ut,x=(Z,Y)=>M.setRGB(Z[0],Z[1],Z[2],Xe).multiplyScalar(Y),m=null,y=null,S=[],_={atoms:0,pairs:0,fine:0,beads:0},w=n.scan||null,b=n.selected||null,g=null,E=null,I=Z=>{let Y=y.hits.get(Z);return Y==="hit"?qe.HIT:Y==="near"?qe.NEAR:null},R=Z=>E&&!E.has(Z)?S_:1;function k(){for(let Z=0;Z<a.n;Z++){let Y=a.flank[Z]>=0?y.flankIds[a.flank[Z]]:null,J=Y?I(Y):null;p.setColorAt(Z,x(J||a.base[a.kind[Z]],a.shade[Z]*(Y?R(Y):1)))}p.instanceColor.needsUpdate=!0}function D(){m&&(f.remove(m),m.dispose());let Z=[y.nearIds,y.farIds].reduce((J,F)=>J+Math.min(F.length,hh)*a.pair.length+Math.max(0,F.length-hh)*a.beads.length,0);m=new ge(c,d,Math.max(Z,1)),m.count=Z;let Y=0;_={atoms:a.n,pairs:y.nearIds.length+y.farIds.length,fine:0,beads:0},[[y.nearIds,y.near,!0],[y.farIds,y.far,!1]].forEach(([J,F,et])=>J.forEach((pt,dt)=>{let xt=dt<hh,Tt=dt*12,bt=I(pt),Nt=R(pt);xt?_.fine++:_.beads++;for(let It of xt?a.pair:a.beads){u.makeScale(It.r,It.r,It.r).setPosition(F[Tt]+F[Tt+3]*It.x+F[Tt+6]*It.y+F[Tt+9]*It.z,F[Tt+1]+F[Tt+4]*It.x+F[Tt+7]*It.y+F[Tt+10]*It.z,F[Tt+2]+F[Tt+5]*It.x+F[Tt+8]*It.y+F[Tt+11]*It.z),m.setMatrixAt(Y,u);let Ft=It.strand===0===et?qe.OTHER:qe.TARGET;m.setColorAt(Y++,x(bt&&(It.base||!xt)?bt:Ft,(It.base?.78:1)*Nt))}})),_.atoms+=Y,f.add(m)}let B=()=>{if(!w)return`${vt(y.all.length,"note")} \xB7 no guide`;let Z=`\u201C${w.guide}\u201D${w.where?" "+w.where:""}`,Y=[...y.hits.values()].filter(J=>J==="near").length;return y.sites.length?`${Z}: exact in ${vt(y.sites.length,"note")} of ${y.all.length}${Y?` \xB7 look-alikes in ${Y}`:""}`:`${Z}: no match in ${vt(y.all.length,"note")}`},T={label:"Open Guide scan",title:"Open Guide scan",run:()=>r("guide-scan")},z=()=>y.sites.findIndex(Z=>Z.id===y.site);function L(Z){let Y=y.sites.length;Y&&(g=y.sites[(z()+Z+Y)%Y].id,tt(),o())}function G(Z){y.hits.get(Z)==="hit"&&(g=Z,tt(),o())}function V(){t.stat(B());let Z=[{text:"Cas9 protein",at:Ws(a.labels.protein),dy:-16,run:()=>r("guide-scan"),title:"Cas9 protein. Open Guide scan"},{text:w?`RNA \xB7 ${Jt(w.guide,24)}`:"RNA",at:Ws(a.labels.rna),color:"#f2764a",dy:-14,run:()=>r("guide-scan"),title:"The guide. Open Guide scan"},{text:"DNA",at:Ws(a.M.tails.near.o),color:"#8fbcfb",dy:16,title:y.sites.length?"DNA. Show the exact matches":"DNA. Open Guide scan",run:()=>{if(!y.sites.length)return r("guide-scan");E=new Set(y.sites.map(J=>J.id)),j(),o()}}],Y=y.site||(b&&y.pos.has(b)?b:null);if(Y&&Z.unshift({text:Jt(h(Y),34),at:Ws(y.pos.get(Y)),strong:!0,dy:30,run:()=>s(Y),title:`Open ${h(Y)}`}),t.labels(Z),t.chip(E?`Exact matches of \u201C${Jt(w.guide,24)}\u201D`:null,()=>{E=null,j(),o()}),!w)t.controls({lines:[`${vt(y.all.length,"note")}, a base pair each. No guide yet.`],buttons:[T]});else if(!y.sites.length)t.controls({lines:[`No \u201C${Jt(w.guide,24)}\u201D in these ${vt(y.all.length,"note")}.`],buttons:[T]});else{let J=y.sites.length===1;t.controls({lines:[`Site ${z()+1} of ${y.sites.length}`],buttons:[{label:"\u2039",title:"Previous site",off:J,run:()=>L(-1)},{label:h(y.site),title:`Open ${h(y.site)}`,wide:!0,run:()=>s(y.site)},{label:"\u203A",title:"Next site",off:J,run:()=>L(1)}]})}}function j(){k(),D(),V()}function tt(){y=Kd(e.nodes,w,g),E&&!y.sites.length&&(E=null),S=[];for(let[Z,Y]of y.pos){let J=y.where.get(Z);S.push({at:Ws(Y),r:(J==="held"?14:J==="flank"?6:7)*oo,key:{kind:"note",id:Z,tip:h(Z)}})}j()}function K(){b&&y.hits.get(b)==="hit"&&y.site!==b?(g=b,tt()):g=y.site}return tt(),K(),{targets:()=>S,click(Z){b=Z.id,y.hits.get(Z.id)==="hit"?(g=Z.id,tt()):V(),s(Z.id)},update(Z){"scan"in Z&&(w=Z.scan||null,E=null),"selected"in Z&&(b=Z.selected||null),tt(),K()},stat:B,today(){if(!y.site)return null;let Z=y.sites.length;return{text:`Cas9 is on ${h(y.site)}: site ${z()+1} of ${Z} for \u201C${w.guide}\u201D`,label:Z>1?"Next site":"Open it",run:()=>Z>1?L(1):s(y.site)}},api:{layout:()=>y,drew:()=>_,at:Z=>y.pos.has(Z)?Ws(y.pos.get(Z)):null,step:L,go:G,highlighted:()=>E?[...E]:null}}}};var b_=new W(0,1,0),dh=new W,Tl=new W,tf=new W,w_=new W,ef=new Be,E_=new Ut;function ns(i,t,e,n){dh.set(t[0],t[1],t[2]),Tl.set(e[0],e[1],e[2]).sub(dh);let s=Tl.length()||1e-6;return tf.copy(dh).addScaledVector(Tl,.5),ef.setFromUnitVectors(b_,Tl.multiplyScalar(1/s)),i.compose(tf,ef,w_.set(n,s,n))}function bn(i,t,e,n){let s=new ge(i,t,Math.max(1,e.length)),r=new $t;return s.count=e.length,s.frustumCulled=!1,e.forEach((o,a)=>{r.identity();let l=n(o,a,r);s.setMatrixAt(a,r),l!=null&&s.setColorAt(a,E_.set(l))}),s}var fh=null;function T_(){if(fh||typeof document>"u")return fh;let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),fh=new Yi(i)}function be(i,t,{size:e=3.4,color:n="#ffffff",opacity:s=.95}={}){let r=new he().setAttribute("position",new Gt(new Float32Array(Math.max(1,i)*3),3)),o=new Zi(r,new Ti({color:n,size:e*2,map:T_(),sizeAttenuation:!1,transparent:!0,opacity:s,blending:Dn,depthWrite:!1}));o.frustumCulled=!1,o.userData.backdrop=!0;let a=l=>{let h=r.getAttribute("position");for(let c=0;c<i;c++){let d=t(c,l);h.setXYZ(c,d[0],d[1],d[2])}h.needsUpdate=!0};return a(0),{object:o,tick:a}}function mi(i,t){i.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose(),e.isInstancedMesh&&e.dispose()})}var Ee=(i,t,e)=>"#"+new Ut(i).lerp(new Ut(t),e).getHexString();var Al=18,nf=4,Rl="#facc15",sf="#7dd3fc",rf=10,A_=6,Cl=34,R_=6.5,C_=2.5,ph=12;function I_(i,t,e=!1){let n=t.n?t.domains.length?t.domains:[[0,t.n-1]]:[],s=new Array(t.n).fill(0),r=new Map,o=new Map;n.forEach(([m,y],S)=>{for(let _=m;_<=y&&_<t.n;_++)s[_]=S});let a=t.X.map(m=>[m[0]*Al,m[1]*Al,(m[2]||0)*Al]),l=a.map(m=>[...m]),h=[],c=e?1:0,d=e?0:1,f=e?-1:1,p=0;n.forEach((m,y)=>{let S=l.map((E,I)=>I).filter(E=>s[E]===y),_=[0,1,2].map(E=>S.reduce((I,R)=>I+a[R][E]/S.length,0)),w=R_*Math.cbrt(S.length/(t.n/n.length)),b=Math.max(0,...S.map(E=>Math.hypot(...a[E].map((I,R)=>I-_[R])))),g=[0,0,0];g[c]=f*(p+w),g[d]=(y%2?-1:1)*w*(e?1.5:.3),g[2]=(y%2?1:-1)*w*.25,p+=2*w+C_,S.forEach((E,I)=>{let R=b>1e-9?a[E].map((k,D)=>(k-_[D])*(w/b)):[Math.cos(I*2.4)*w*.6,(I/S.length-.5)*w,Math.sin(I*2.4)*w*.6];l[E]=R.map((k,D)=>k+g[D])}),h.push({c:g,r:w})});let u=t.loops.map(m=>{let y=l[m.a],S=l[m.b],_=[0,1,2].map(w=>(y[w]+S[w])/2);return _[d]+=Math.hypot(...y.map((w,b)=>w-S[b]))*(e?.28:.42),_}),M=[...l,...t.loops.map((m,y)=>u[y].map((S,_)=>(S+(l[m.a][_]+l[m.b][_])/2)/2))],x=[0,1,2].map(m=>(Math.min(...M.map(y=>y[m]))+Math.max(...M.map(y=>y[m])))/2);for(let m of[...l,...u,...h.map(y=>y.c)])for(let y=0;y<3;y++)m[y]-=x[y];i.rows.forEach((m,y)=>{for(let S of new Set(m)){let _=i.ids[S];r.has(_)||r.set(_,[]),r.get(_).push(y)}});for(let[m,y]of r){let S=h.map((k,D)=>y.filter(B=>s[B]===D).length),_=S.lastIndexOf(Math.max(...S)),w=y.filter(k=>s[k]===_),b=[0,0,0],g=en(m),E=g%628/100,I=(g>>>10)%314/100-1.57,R=Al*.07;for(let k of w)for(let D=0;D<3;D++)b[D]+=l[k][D]/w.length;o.set(m,[b[0]+Math.cos(E)*Math.cos(I)*R,b[1]+Math.sin(I)*R,b[2]+Math.sin(E)*Math.cos(I)*R])}return{beads:l,domainOf:s,daysOf:r,notes:o,knots:h,arcs:u}}function P_(i){let t=i.map(n=>new Set(n)),e=[];for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){let r=0;for(let o of t[n])t[s].has(o)&&r++;r&&e.push({a:n,b:s,count:r})}return e}var of={id:"genome",name:"Genome fold",hint:"The journals as one folded strand",home:{yaw:.3,pitch:.2,dist:60,min:12,max:160},stage:{fog:[60,170],ambient:.55,whole:!0,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=s.strand,d=r.fold,f=d.n;if(f<nf){let H=()=>`${vt(f,"day")} of journals`;return t.stat(H()),t.controls({at:"centre",lines:[`Genome fold needs ${nf} days of journals that name notes.`,`${vt(f,"day")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:H,today:()=>null,api:{empty:!0}}}let p=(i.camera.aspect||1)<1,u=I_(c,d,p),M=new Map(s.nodes.map(H=>[H.id,H])),x=je(s.nodes),m=[...u.notes.keys()].filter(H=>M.has(H)),y=new Map(m.map(H=>[H,x(M.get(H))])),S=H=>.12+.34*Math.sqrt(Math.max(0,y.get(H))),_=l.palette,w=H=>_[H%_.length],b=new $t,g=new Ut,E=H=>(i.scene.add(H),H),I=p,R=new Cs(u.beads.map(H=>new W(...H)),!1,"centripetal");R.getPointAt=(H,yt)=>R.getPoint(H,yt),R.getTangentAt=(H,yt)=>R.getTangent(H,yt);let k=(f-1)*ph,D=10,B=new Ai(R,k,.13,D),T=[];for(let H=0;H<=k;H++){let yt=Math.min(Math.floor(H/ph),f-2),ct=u.domainOf[yt],Rt=u.domainOf[yt+1],Et=H/ph-yt;g.set(w(Et<.5?ct:Rt)),ct!==Rt&&g.lerp(new Ut(l.bg),.55*Math.sin(Math.PI*Et));for(let At=0;At<=D;At++)T.push(g.r,g.g,g.b)}B.setAttribute("color",new Gt(T,3));let z=E(new se(B,new Ie({vertexColors:!0,roughness:.4,metalness:.15}))),L=E(new ge(new me(1,20,14),new Ie({roughness:.35,metalness:.15}),f)),G=E(new ge(new me(1,16,12),new Ie({roughness:.4}),Math.max(m.length,1)));G.count=m.length,G.frustumCulled=L.frustumCulled=!1;function V(H,yt){let ct=[...new Set(c.rows[H].filter(At=>c.rows[yt].includes(At)))].map(At=>c.ids[At]),Rt=El(c.days[H],c.days[yt]),Et=`${Bn(c.days[H])} and ${Bn(c.days[yt])}`;return{a:H,b:yt,ids:ct,apart:Rt,pair:Et,tip:`${Et}: ${vt(ct.length,"note")} named on both, ${vt(Rt,"day")} apart`}}let j=new ce({color:Rl,transparent:!0,opacity:.8}),tt=new me(.24,12,8),K=d.loops.map((H,yt)=>{let ct=u.beads[H.a],Rt=u.beads[H.b],Et=new li(new W(...ct),new W(...u.arcs[yt]),new W(...Rt)),At=Et.getPoint(.5),qt=E(new se(new Ai(Et,32,.035+.015*Math.min(4,H.count),6),j)),Pe=E(new se(tt,j));return Pe.position.copy(At),{...V(H.a,H.b),k:yt,count:H.count,arc:Et,body:qt,dot:Pe,mid:[At.x,At.y,At.z]}}),Z=[...K].sort((H,yt)=>yt.count-H.count||yt.apart-H.apart||H.k-yt.k),Y=new Ji(1,1.18,40),J=H=>E(new se(Y,new ce({color:H,side:ye,fog:!1}))),F=J(l.fg),et=J(l.accent);F.position.set(...u.beads[f-1]),F.scale.setScalar(.62);let pt=E(new $e(new he,new ze({color:l.accent,transparent:!0,opacity:.7})));pt.frustumCulled=!1;let dt=Cl/f,xt=H=>-Cl/2+(H+.5)*dt,Tt=(H,yt)=>[xt(H),0,xt(yt)],bt=P_(c.rows),Nt=bt.reduce((H,yt)=>Math.max(H,yt.count),1),It=[...u.beads.map((H,yt)=>({i:yt,j:yt})),...bt.flatMap(H=>[{i:H.a,j:H.b,count:H.count},{i:H.b,j:H.a,count:H.count}])],Ft=new Set(K.map(H=>`${H.a}-${H.b}`)),Qt=E(new ge(new Re(dt*.88,.1,dt*.88),new ce({fog:!1,toneMapped:!1}),It.length));Qt.frustumCulled=!1;let te=[];d.domains.forEach(([H,yt],ct)=>{let Rt=xt(H)-dt/2,Et=xt(Math.min(yt,f-1))+dt/2,At=[Rt,.1,Rt,Et,.1,Rt,Et,.1,Rt,Et,.1,Et,Et,.1,Et,Rt,.1,Et,Rt,.1,Et,Rt,.1,Rt];te.push(E(new $e(new he().setAttribute("position",new Gt(At,3)),new ze({color:w(ct),fog:!1}))))});let Ht=r.selected||null,Kt=null,st=null,Pt=!e.tilted,St=[],zt=()=>Kt&&u.notes.has(Kt)?Kt:Ht&&u.notes.has(Ht)?Ht:null,kt=null;function $(){let H=zt();if(st)return K.filter(ct=>ct.a===st.a&&ct.b===st.b);let yt=kt===null?[]:K.filter(ct=>ct.a===kt||ct.b===kt);return yt.length?yt:H?K.filter(ct=>ct.ids.includes(H)):Z.slice(0,rf)}let le=7,jt=be(le,(H,yt)=>R.getPoint(((yt*5-H*.18)%f+f)%f/f).toArray(),{size:4.5,color:"#e0f2fe",opacity:1}),ne=rf*2,N=be(ne,(H,yt)=>{let ct=St.length,Rt=H%Math.max(1,2*ct),Et=St[Rt%Math.max(1,ct)];return Et?Et.arc.getPoint((yt*.12+(Rt>=ct?.5:0)+Rt%ct*.137)%1).toArray():u.beads[f-1]},{size:4,color:Rl,opacity:1}),Mt=[jt,N],ft=0;for(let H of Mt)E(H.object);i.sky({top:"#04060c",haze:"#0e121c"});let ot=H=>M.get(H)?M.get(H).name:H,P=()=>`${vt(f,"day")} \xB7 ${vt(d.domains.length,"stretch","stretches")} \xB7 ${vt(d.loops.length,"loop")}`,v=Z[0]||null,O=[...m].sort((H,yt)=>y.get(yt)-y.get(H)).slice(0,I?4:A_),q=H=>H.filter(yt=>M.has(yt));function A(){let H=zt(),yt=H?new Set(u.daysOf.get(H)):null,ct=st?new Set(st.ids):null;for(let Et=0;Et<f;Et++){let At=st&&(st.a===Et||st.b===Et),qt=At?.55:yt&&yt.has(Et)?.45:.24;b.makeScale(qt,qt,qt).setPosition(...u.beads[Et]),L.setMatrixAt(Et,b),L.setColorAt(Et,g.set(w(u.domainOf[Et])).multiplyScalar(yt&&!yt.has(Et)||st&&!At?.35:1))}m.forEach((Et,At)=>{let qt=S(Et)*(Et===H||ct&&ct.has(Et)?1.35:1);b.makeScale(qt,qt,qt).setPosition(...u.notes.get(Et)),G.setMatrixAt(At,b),G.setColorAt(At,g.set(_[(M.get(Et).cluster||0)%_.length]).multiplyScalar(ct&&!ct.has(Et)||H&&Et!==H?.25:.8))});for(let Et of[L,G])Et.instanceMatrix.needsUpdate=!0,Et.instanceColor&&(Et.instanceColor.needsUpdate=!0),Et.boundingSphere=null;let Rt=[];if(H)for(let Et of u.daysOf.get(H))Rt.push(...u.notes.get(H),...u.beads[Et]);pt.geometry.dispose(),pt.geometry=new he().setAttribute("position",new Gt(Rt,3))}function Q(){let H=zt(),yt=H?new Set(u.daysOf.get(H)):null;It.forEach((ct,Rt)=>{let Et=st&&(ct.i===st.a&&ct.j===st.b||ct.i===st.b&&ct.j===st.a),At=!st&&!yt?!0:Et||yt&&yt.has(ct.i)&&yt.has(ct.j)||st&&ct.i===ct.j&&(ct.i===st.a||ct.i===st.b);ct.i===ct.j?g.set(w(u.domainOf[ct.i])):g.set(Ee(l.bg,Ft.has(`${Math.min(ct.i,ct.j)}-${Math.max(ct.i,ct.j)}`)?Rl:sf,.3+.7*(ct.count/Nt))),Et&&g.set(l.fg),At||g.lerp(new Ut(l.bg),.75),b.makeScale(1,1,1).setPosition(...Tt(ct.i,ct.j)),Qt.setMatrixAt(Rt,b),Qt.setColorAt(Rt,g)}),Qt.instanceMatrix.needsUpdate=!0,Qt.instanceColor&&(Qt.instanceColor.needsUpdate=!0),Qt.boundingSphere=null}let at=H=>({title:`Open the journal of ${c.days[H]}`,run:()=>o(c.paths[H])});function X(){let H=zt(),yt=[],ct=(Rt,Et)=>({text:Jt(ot(Rt),26),at:u.notes.get(Rt),dy:14,run:()=>it(Rt),title:`Open ${ot(Rt)}`,...Et});if(Pt){d.domains.forEach(([Et,At],qt)=>{At-Et>=3&&yt.push({text:Bn(c.days[Et]),at:[xt(Et),0,-Cl/2-1],color:w(qt)})});let Rt=st?[st.a,st.b]:H?u.daysOf.get(H).slice(-3):[0,f-1];for(let Et of Rt)yt.push({text:Bn(c.days[Et]),at:[-Cl/2-2.6,0,xt(Et)],strong:!!st,...st?at(Et):{}})}else{if(H&&yt.push(ct(H,{text:Jt(ot(H),34),strong:!0,dy:-22})),st)for(let Rt of[st.a,st.b])yt.push({text:Bn(c.days[Rt]),at:u.beads[Rt],strong:!0,dy:-20,...at(Rt)});st||d.domains.forEach(([Rt,Et],At)=>{let qt=u.knots[At];Et-Rt>=3&&yt.push({text:`${Bn(c.days[Rt])} \u2013 ${Bn(c.days[Math.min(Et,f-1)])}`,at:[qt.c[0],qt.c[1]-qt.r,qt.c[2]],color:w(At),dy:16,strong:!0})});for(let Rt of st?q(st.ids).slice(0,6):H?[]:O)Rt!==H&&yt.push(ct(Rt))}t.labels(yt)}function lt(){let H=Ht&&u.notes.has(Ht)&&M.has(Ht)?Ht:null,yt={label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a grid of days":"Fold it back up",run:n},ct={label:"Clear",title:"Show the whole strand",run:()=>nt(null)},Rt=Pt?"A square is two days: press one":"Pick a day, a note or a loop",Et=v?[{label:"Strongest loop",title:v.tip,run:()=>C(v)}]:[];if(st){let At=q(st.ids);Rt=At.length?`${st.pair} both name ${Jt(At.map(ot).join(", "),I?40:80)}`:`${st.pair} name no note in common`,Et=[...At.slice(0,I?1:3).map(qt=>({label:Jt(ot(qt),18),title:`Open ${ot(qt)}`,run:()=>it(qt)})),...I?[]:[st.a,st.b].map(qt=>({label:Bn(c.days[qt]),...at(qt)})),ct]}else if(H){let At=K.filter(qt=>qt.ids.includes(H));Rt=`${Jt(ot(H),40)} \xB7 named on ${vt(u.daysOf.get(H).length,"day")} \xB7 in ${vt(At.length,"loop")}`,Et=[...At.length?[{label:"Its strongest loop",title:At[0].tip,run:()=>C(Z.find(qt=>qt.ids.includes(H)))}]:[],ct]}t.controls({lines:[Rt],buttons:[...Et,yt]})}function _t(){St=Pt?[]:$();for(let H of K)H.body.visible=H.dot.visible=St.includes(H);for(let H of[z,L,G,pt,jt.object])H.visible=!Pt;F.visible=!Pt,N.object.visible=!Pt&&St.length>0,Qt.visible=Pt;for(let H of te)H.visible=Pt;et.visible=!Pt&&!!(Ht&&u.notes.has(Ht)&&M.has(Ht)),et.visible&&(et.position.set(...u.notes.get(Ht)),et.scale.setScalar(S(Ht)+.25)),Pt?Q():A(),N.tick(ft),X(),lt(),t.stat(P())}function C(H){st=H,kt=null,_t(),h()}function nt(H){Ht=H,st=null,_t(),h()}function it(H){Ht=H,st=null,_t(),h(),o(H)}let gt=H=>`${c.days[H]} \xB7 ${vt(new Set(c.rows[H]).size,"note")} named`,wt=[...u.beads.map((H,yt)=>({at:H,r:.4,key:{kind:"day",id:yt,tip:gt(yt)}})),...m.map(H=>({at:u.notes.get(H),r:S(H),key:{kind:"note",id:H,tip:ot(H)}}))],Ct=[...u.beads.map((H,yt)=>({at:Tt(yt,yt),r:dt*.45,key:{kind:"day",id:yt,tip:gt(yt)}})),...bt.flatMap(H=>{let yt=V(H.a,H.b).tip;return[[H.a,H.b],[H.b,H.a]].map(([ct,Rt])=>({at:Tt(ct,Rt),r:dt*.45,key:{kind:"cell",id:`${ct}-${Rt}`,tip:yt}}))})];return t.explain({plain:"Each journal day is a bead on one strand, in order. A knot of one colour is a stretch of days, oldest first; inside it, days that name the same notes sit close. A gold loop joins two days far apart in time that name the same notes. Laid flat it is a grid of day against day: the brighter a square, the more notes those two days share.",about:`A loop is a subject you came back to: open it to see which notes.${d.grade==="poor"?" These days don't fit neatly into three dimensions, so read the distances inside a knot as rough and the grid as exact.":""}`,legend:[{color:w(0),text:"a day; one colour a stretch"},{color:Rl,text:"a loop: far-apart days, same notes"},{color:sf,text:"grid: notes two days share"}],insights:v?[{text:`Strongest loop: ${v.pair} name the same ${vt(v.count,"note")}, ${vt(v.apart,"day")} apart.`,label:"Show it",run:()=>C(v)}]:[]}),_t(),{targets:()=>Pt?Ct:[...wt,...St.map(H=>({at:H.mid,r:.7,under:!0,key:{kind:"loop",id:H.k,tip:H.tip}}))],click(H){if(H.kind==="note")it(H.id);else if(H.kind==="day")o(c.paths[H.id]);else if(H.kind==="loop")C(K[H.id]);else{let[yt,ct]=H.id.split("-").map(Number),Rt=Math.min(yt,ct),Et=Math.max(yt,ct);C(K.find(At=>At.a===Rt&&At.b===Et)||V(Rt,Et))}},hover(H){let yt=H&&H.kind==="note"?H.id:null,ct=!Pt&&H&&H.kind==="day"?H.id:null;H&&H.kind==="loop"||(yt!==Kt||ct!==kt)&&(Kt=yt,kt=ct,_t())},frame(){F.quaternion.copy(i.camera.quaternion),et.quaternion.copy(i.camera.quaternion)},relabel(){Pt=!e.tilted,kt=Kt=null,_t(),h()},update(H){"selected"in H&&(Ht=H.selected||null,st=null,_t())},tick(H){ft=H;for(let yt of Mt)yt.tick(H)},fits:H=>H<1===I,stat:P,today:()=>v?{text:`Strongest loop: ${v.pair} name the same ${vt(v.count,"note")}, ${vt(v.apart,"day")} apart`,label:"Show them",run:()=>C(v)}:null,api:{layout:()=>u,loops:()=>K.map(H=>({a:H.a,b:H.b,count:H.count,ids:H.ids,mid:H.mid})),drawn:()=>St.map(H=>H.k).sort((H,yt)=>H-yt),shown:()=>st&&st.k!==void 0?st.k:null,pair:()=>st?{a:st.a,b:st.b,ids:st.ids}:null,cell:Tt,selected:()=>Ht,notes:()=>m,show:H=>C(K[H])},dispose(){for(let H of Mt)i.scene.remove(H.object),H.object.geometry.dispose(),H.object.material.dispose();j.dispose(),tt.dispose(),Y.dispose()}}}};var ss=18,Li="#60a5fa",is="#f59e0b",ao=864e5,On=ss*.8,U_=600,N_=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],F_=140,Il={long:40,across:24,tallLong:42,tallAcross:20};function D_(i,t){let e=new Map;for(let o of i)!Fe(o)&&typeof o.born=="string"&&Number.isFinite(Date.parse(o.born))&&e.set(o.id,Date.parse(o.born)/ao);let n=new Map,s=new Map;for(let o of e.keys())n.set(o,[]),s.set(o,[]);let r=new Set;for(let o of t){if(o.kind!=="link"||!e.has(o.source)||!e.has(o.target)||e.get(o.source)===e.get(o.target))continue;let[a,l]=e.get(o.source)<e.get(o.target)?[o.source,o.target]:[o.target,o.source],h=a+`
`+l;r.has(h)||(r.add(h),n.get(l).push(a),s.get(a).push(l))}return{day:e,older:n,newer:s}}function Ul(i,t){let e=new Set,n=[t];for(;n.length;)for(let s of i.get(n.pop())||[])e.has(s)||(e.add(s),n.push(s));return e}var Pl=i=>2+.45*Math.abs(i),lf=i=>{let t=[...i.day.values()],e=Math.min(...t),n=Math.max(...t);return{from:e,to:n,span:Math.max(n-e,1)}},cf=(i,t)=>{let e=new Map(i.map(n=>[n.id,n]));return{byId:e,clusters:[...new Set([...t.day.keys()].map(n=>e.get(n).cluster||0))].sort((n,s)=>n-s)}};function hf(i){let t=[...new Set(i.day.values())].sort((o,a)=>o-a),e=t[0],n=t[t.length-1],s=t.length-1,r=o=>.35*((t[o]-e)/Math.max(n-e,1))+.65*(s?o/s:0);return o=>{if(!s||o<=e)return s?0:.5;if(o>=n)return 1;let a=0,l=s;for(;l-a>1;){let h=a+l>>1;t[h]<=o?a=h:l=h}return r(a)+(o-t[a])/(t[l]-t[a])*(r(l)-r(a))}}var uf=i=>{let t=hf(i);return e=>(t(e)-.5)*On*2},df=i=>[i%1e3/1e3,(i>>>10)%1e3/1e3];function af(i,t,e=null){let{from:n,to:s}=lf(t),r=uf(t),{byId:o,clusters:a}=cf(i,t),l=Math.PI*2/Math.max(a.length,1),h=a.map((u,M)=>({cluster:u,angle:M*l})),c=e&&t.day.has(e)?Ul(t.older,e):null,d=c&&Ul(t.newer,e),f=c?r(t.day.get(e)):0,p=new Map;for(let u of t.day.keys()){let[M,x]=df(en(u)),m=a.indexOf(o.get(u).cluster||0)*l+(M-.5)*l*.8,y=r(t.day.get(u)),S=ss*(.25+.65*x);if(c){let _=Pl(y-f);S=u===e?0:c.has(u)||d.has(u)?_*(.2+.65*x):Math.max(S,_+2+3*x)}p.set(u,[Math.cos(m)*S,y,Math.sin(m)*S])}return{pos:p,from:n,to:s,sectors:h,axis:[[0,-On,0],[0,On,0]]}}function L_(i,t,e){let{from:n,to:s}=lf(t),r=hf(t),{byId:o,clusters:a}=cf(i,t),l=e?Il.tallLong:Il.long,h=e?Il.tallAcross:Il.across,c=h/Math.max(a.length,1),d=a.map((u,M)=>({cluster:u,at:-h/2+(M+.5)*c,width:c})),f=u=>(r(u)-.5)*l,p=new Map;for(let u of t.day.keys()){let[M]=df(en(u)),x=d[a.indexOf(o.get(u).cluster||0)],m=f(t.day.get(u)),y=x.at+(M-.5)*x.width*.7;p.set(u,e?[y,0,m]:[m,0,y])}return{pos:p,lanes:d,long:l,across:h,from:n,to:s,timeAt:f}}function k_(i,t){let e=new Date(i*ao),n=e.getUTCFullYear()*12+e.getUTCMonth();for(let s of[1,3,6,12,24,60,120]){let r=[];for(let o=Math.ceil(n/s)*s;Date.UTC(Math.floor(o/12),o%12,1)/ao<=t;o+=s){let a=Date.UTC(Math.floor(o/12),o%12,1)/ao;a>=i&&r.push({day:a,text:s>=12?String(Math.floor(o/12)):`${N_[o%12]} ${Math.floor(o/12)}`})}if(r.length<=12)return r}return[]}var mh=i=>new Date(i*ao).toISOString().slice(0,10),ff={id:"cones",name:"Light cones",hint:"What a note rested on and what it touched",home:{yaw:.7,pitch:.32,dist:52,fill:.88,min:14,max:120},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.5,radius:.4,threshold:.85}},actions:["graph"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,motion:o,onOpen:a,onAction:l,theme:h,invalidate:c}){let d=D_(s.nodes,s.links),f=[...d.day.keys()];if(f.length<2){let v=()=>vt(f.length,"dated note");return t.stat(v()),t.controls({at:"centre",lines:["Light cones needs notes with a date and links between them.",`${vt(f.length,"dated note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>l("graph")}]}),{targets:()=>[],click(){},update(){},stat:v,today:()=>null,api:{empty:!0}}}let p=new Map(s.nodes.map(v=>[v.id,v])),u=je(s.nodes),M=v=>p.get(v).name,x=new Map((s.clusters||[]).map(v=>[v.id,v.name])),m=v=>.28+.62*Math.sqrt(Math.max(0,u(p.get(v)))),y=h.palette,S=v=>y[(p.get(v).cluster||0)%y.length],_=new $t,w=new Ut,b=(v,O=i.scene)=>(O.add(v),v),g=(v,O,q)=>new $e(new he().setAttribute("position",new Gt(v,3)),new ze({color:O,transparent:!0,opacity:q,depthWrite:!1})),E=v=>{for(let O of[...v.children])v.remove(O),O.geometry&&O.geometry.dispose(),O.material&&O.material.dispose()},I=(i.camera.aspect||1)<1,R=L_(s.nodes,d,I),{from:k,to:D}=R,B=uf(d),T=k_(k,D).reduceRight((v,O)=>!v.length||B(v[0].day)-B(O.day)>On*.16?[O,...v]:v,[]),z=!o||!!(globalThis.matchMedia&&globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches),L=r.selected&&d.day.has(r.selected)?r.selected:null,G=null,V=!e.tilted,j=af(s.nodes,d,L),tt=()=>V?R.pos:j.pos,K=new Map(f.map(v=>[v,[...tt().get(v)]])),Z=null,Y=new Map,J=v=>(Y.has(v)||Y.set(v,{past:Ul(d.older,v),future:Ul(d.newer,v)}),Y.get(v)),F=()=>L||G,et=b(new ge(new me(1,20,14),new Ie({roughness:.35,metalness:.15}),f.length));et.frustumCulled=!1;let pt=[];for(let[v,O]of d.older)for(let q of O)pt.push([q,v]);let dt=b(g(new Array(pt.length*6).fill(0),h.muted,.14));dt.frustumCulled=!1;let xt=b(new Ve),Tt=b(new Ve),bt=b(new Ve),Nt=[],It=null,Ft=be(24,(v,O)=>[0,((v/24+O*.03)%1-.5)*On*2,0],{color:"#9cc4ff",size:1.6,opacity:.4});b(Ft.object),i.sky({top:"#03050b",haze:"#0b1020"});let Qt=T.map(()=>[0,0,0]);function te(){if(E(bt),V){let O=R.across/2,q=[],A=(Q,at)=>I?[at,-.4,Q]:[Q,-.4,at];for(let Q of T){let at=R.timeAt(Q.day);q.push(...A(at,-O),...A(at,O))}for(let Q of R.lanes)q.push(...A(-R.long/2,Q.at-Q.width/2),...A(R.long/2,Q.at-Q.width/2));q.push(...A(-R.long/2,O),...A(R.long/2,O)),b(g(q,h.muted,.22),bt);return}b(g([...j.axis[0],...j.axis[1]],h.muted,.5),bt),[-On,...T.map(O=>B(O.day))].forEach((O,q)=>{let A=[],Q=ss*1.05;for(let X=0;X<96;X++)A.push(Math.cos(X/96*Math.PI*2)*Q,O,Math.sin(X/96*Math.PI*2)*Q);b(new Sr(new he().setAttribute("position",new Gt(A,3)),new ze({color:Li,transparent:!0,opacity:q?.22:.45,depthWrite:!1})),bt);let at=b(new se(new ai(Q,96),new ce({color:"#16233f",transparent:!0,opacity:q?.05:.4,side:ye,depthWrite:!1})),bt);at.rotation.x=-Math.PI/2,at.position.y=O})}function Ht(){if(E(Tt),!L||V)return;let v=j.pos.get(L)[1],O=J(L);for(let[q,A,Q,at]of[[v+On,Li,-1,O.past.size],[On-v,is,1,O.future.size]]){if(q<.5||!at)continue;let X=Pl(0),lt=Pl(q),_t=b(new se(new Me(Q>0?lt:X,Q>0?X:lt,q,72,1,!0),new Ie({color:A,emissive:A,emissiveIntensity:.25,roughness:.2,transparent:!0,opacity:.055,side:ye,depthWrite:!1})),Tt);_t.position.y=v+Q*q/2;let C=[];for(let nt=0;nt<72;nt++){let it=nt/72*Math.PI*2,gt=(nt+1)/72*Math.PI*2;for(let[wt,Ct]of[[lt,v+Q*q],[X,v]])C.push(Math.cos(it)*wt,Ct,Math.sin(it)*wt,Math.cos(gt)*wt,Ct,Math.sin(gt)*wt);nt%6===0&&C.push(Math.cos(it)*X,v,Math.sin(it)*X,Math.cos(it)*lt,v+Q*q,Math.sin(it)*lt)}b(g(C,A,.28),Tt)}}function Kt([v,O]){let q=new W(...K.get(v)),A=new W(...K.get(O)),Q=q.clone().add(A).multiplyScalar(.5),at=q.distanceTo(A)*.14;if(V)Q.add(I?new W(at,0,0):new W(0,0,-at));else{let X=new W(Q.x,0,Q.z);X.lengthSq()>.01&&Q.add(X.normalize().multiplyScalar(at))}return new li(q,Q,A)}function st(){E(xt),It&&(It.object.removeFromParent(),It.object.geometry.dispose(),It.object.material.dispose(),It=null);let v=F(),O=v?J(v):null;if(Nt=v?pt.filter(([X,lt])=>O.past.has(X)&&(lt===v||O.past.has(lt))||O.future.has(lt)&&(X===v||O.future.has(X))):[],dt.material.opacity=v?.04:.14,!Nt.length)return;let q=Nt.map(Kt),A=[[],[]];Nt.forEach(([X,lt],_t)=>{let C=O.future.has(lt),nt=X===v||lt===v;if(Nt.length<=F_)b(new se(new Ai(q[_t],20,nt?.1:.05,6),new ce({color:C?is:Li,transparent:!0,opacity:nt?.95:.6})),xt);else{let it=q[_t].getPoints(12);for(let gt=0;gt<12;gt++)A[C?1:0].push(...it[gt].toArray(),...it[gt+1].toArray())}}),A.forEach((X,lt)=>{X.length&&b(g(X,lt?is:Li,.7),xt)});let Q=Math.min(q.length,80),at=new W;It=be(Q*2,(X,lt)=>q[X%Q].getPoint((lt*.25+Math.floor(X/Q)*.5+X%Q*.137)%1,at).toArray(),{color:"#ffffff",size:3.6,opacity:.85}),b(It.object),It.tick(0)}function Pt(){let v=F(),O=v?J(v):null;f.forEach((A,Q)=>{let at=!O||A===v||O.past.has(A)||O.future.has(A),X=m(A)*(A===v?1.4:at?1:.6)*(V?.75:1);_.makeScale(X,X,X).setPosition(...K.get(A)),et.setMatrixAt(Q,_),O?A===v?w.set(h.accent):O.past.has(A)?w.set(Li):O.future.has(A)?w.set(is):w.set(S(A)).multiplyScalar(.25):w.set(S(A)),et.setColorAt(Q,w)}),et.instanceMatrix.needsUpdate=!0,et.instanceColor&&(et.instanceColor.needsUpdate=!0),et.boundingSphere=null;let q=dt.geometry.attributes.position;pt.forEach(([A,Q],at)=>{q.array.set(K.get(A),at*6),q.array.set(K.get(Q),at*6+3)}),q.needsUpdate=!0,dt.geometry.computeBoundingSphere()}let St=()=>L?`${M(L)} \xB7 ${vt(J(L).past.size,"note")} in its past \xB7 ${vt(J(L).future.size,"note")} in its future`:`${vt(f.length,"dated note")} \xB7 ${vt(pt.length,"link")} \xB7 ${El(mh(k),mh(D))} days`,zt=v=>[...v].sort((O,q)=>u(p.get(q))-u(p.get(O)));function kt(){let v=F(),O=v?J(v):null,q=[],A=[],Q=(at,X)=>({text:Jt(M(at),28),at:K.get(at),dy:-16,run:()=>ot(at),title:`Open ${M(at)}`,...X});if(v){q.push(Q(v,{text:Jt(M(v),34),strong:!0,dy:-20}));for(let[at,X,lt]of[[d.older.get(v),Li,16],[d.newer.get(v),is,-16]])for(let _t of zt(at).slice(0,4))q.push(Q(_t,{color:X,dy:lt}));V||(O.past.size&&q.push({text:`Rested on ${O.past.size}`,at:[0,-On,0],dy:16,color:Li,strong:!0}),O.future.size&&q.push({text:`Could have touched ${O.future.size}`,at:[0,On,0],dy:-16,color:is,strong:!0}))}if(T.forEach((at,X)=>q.push({text:at.text,at:Qt[X],color:h.muted,dy:V&&!I?14:0})),V)R.lanes.forEach((at,X)=>{let lt=-R.long/2-.6,_t=at.at;A.push({text:Jt(x.get(at.cluster)||"No topic",I?12:22),at:I?[_t,0,lt]:[lt,0,_t-at.width*.32],color:y[at.cluster%y.length],...I?{dy:-(X%3)*22}:{side:"right",dx:12}})});else if(!v)for(let at of j.sectors.slice(0,6))q.push({text:Jt(x.get(at.cluster)||"No topic",20),at:[Math.cos(at.angle)*ss*.95,On+3,Math.sin(at.angle)*ss*.95],color:y[at.cluster%y.length]});if(!v)for(let at of zt(f).slice(0,4))q.push(Q(at));q.splice(v?1:q.length,0,...A),t.labels(q)}function $(){T.forEach((v,O)=>{let q=Qt[O];if(V){let A=R.timeAt(v.day),Q=-R.across/2-.7;q.splice(0,3,...I?[R.across/2+.6,0,A]:[A,0,-Q])}else q.splice(0,3,-Math.cos(e.yaw)*ss*1.1,B(v.day),Math.sin(e.yaw)*ss*1.1)})}function le(){let v=L,O=(at,X)=>[...at].sort((lt,_t)=>X*(d.day.get(lt)-d.day.get(_t)))[0],q=v&&O(d.older.get(v),-1),A=v&&O(d.newer.get(v),1),Q=jt();t.controls({lines:v?[`${Jt(M(v),40)} \xB7 ${Bn(mh(d.day.get(v)))}`]:["Pick a note to open its cones"],buttons:[...q?[{label:"Earlier",title:`Step back to ${M(q)}`,run:()=>ot(q)}]:[],...A?[{label:"Later",title:`Step on to ${M(A)}`,run:()=>ot(A)}]:[],...v?[{label:"Clear",title:"Show every note",run:()=>ft(null)}]:Q?[{label:"Furthest reach",title:`Show ${M(Q)}`,run:()=>ot(Q)}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Lay it flat as a timeline":"Stand it up: time runs upward",run:n}]})}let jt=()=>{let v=f.reduce((O,q)=>O&&J(O).future.size>=J(q).future.size?O:q,null);return v&&J(v).future.size?v:null};function ne(){st(),Pt(),kt(),t.stat(St()),le()}function N(){j=af(s.nodes,d,L),Z={start:performance.now(),from:new Map(f.map(v=>[v,[...K.get(v)]]))},Ft.object.visible=!V,Ht(),c()}function Mt(){if(!Z)return;let v=z?1:Math.min(1,(performance.now()-Z.start)/U_),O=v*v*(3-2*v),q=tt();for(let A of f){let Q=Z.from.get(A),at=q.get(A),X=K.get(A);for(let lt=0;lt<3;lt++)X[lt]=Q[lt]+(at[lt]-Q[lt])*O}v>=1&&(Z=null),st(),Pt(),Z&&c()}function ft(v){L=v&&d.day.has(v)?v:null,G=null,N(),ne()}function ot(v){ft(v),a(v)}let P=jt();return t.explain({plain:"Time runs upward: each note sits at the day it was written, with more room where more was written. Pick one and it moves to the middle. Below it, inside the blue cone, are the notes it could have rested on; above, in the amber cone, those it could have touched.",about:"A link counts only between notes of different days, followed in one direction through time. A note with a small past was written with little to build on; link it to the earlier notes it used.",legend:[{color:Li,text:"what it rested on"},{color:is,text:"what it could have touched"},{color:h.muted,text:"a dot: a note, bigger with more links"}],insights:P?[{text:`${Jt(M(P),40)} reaches the most: ${vt(J(P).future.size,"note")} in its future.`,label:"Show it",run:()=>ot(P)}]:[]}),E(Tt),te(),Ht(),$(),Ft.object.visible=!V,ne(),{targets:()=>f.map(v=>({at:K.get(v),r:m(v),key:{kind:"note",id:v,tip:`${M(v)} \xB7 ${p.get(v).born}`}})),tick(v){Ft.tick(v),It&&It.tick(v)},frame(){Mt(),$()},click(v){v.kind==="note"&&ot(v.id)},hover(v){let O=v&&v.kind==="note"?v.id:null;O!==G&&(G=O,L||(st(),Pt(),kt()))},update(v){"selected"in v&&v.selected!==L&&ft(v.selected)},relabel(){V=!e.tilted,te(),N(),$(),ne()},fits:v=>v<1===I,keep:()=>V&&I?[[0,0,-R.long/2-R.long*.13]]:[],stat:St,today:()=>{let v=jt();return v?{text:`${M(v)} reaches the most: ${vt(J(v).future.size,"note")} in its future`,label:"Show it",run:()=>{ft(v),c()}}:null},api:{layout:()=>j,graph:()=>d,cones:v=>J(v),selected:()=>L,notes:()=>f,pos:()=>Object.fromEntries(K),settled:()=>!Z,lit:()=>L?Nt.length:0,walls:()=>Tt.children.filter(v=>v.isMesh).length,curves:()=>xt.children.length,coneRadius:Pl},dispose(){E(xt),E(Tt),E(bt)}}}};function lo(i,t,{hubs:e=!1}={}){let n=new Map(i.filter(o=>!Fe(o)||e&&o.moc).map(o=>[o.id,o])),s=e?o=>o==="link"||o==="moc":o=>o==="link",r=new Map([...n.keys()].map(o=>[o,new Set]));for(let o of t)s(o.kind)&&o.source!==o.target&&r.has(o.source)&&r.has(o.target)&&(r.get(o.source).add(o.target),r.get(o.target).add(o.source));return{own:n,adj:r}}function Zs(i,t,{max:e=120,hubs:n=0}={}){let s=je(i),{own:r,adj:o}=lo(i,t,{hubs:!!n}),a=new Set,l=[];for(let M of[...o.keys()].sort()){if(a.has(M)||!o.get(M).size)continue;let x=[M];a.add(M);for(let m=0;m<x.length;m++)for(let y of o.get(x[m]))a.has(y)||(a.add(y),x.push(y));x.length>l.length&&(l=x)}let h=(M,x)=>s(r.get(x))-s(r.get(M))||(M<x?-1:1),c=M=>!!r.get(M).moc,f=[...l.filter(c).sort((M,x)=>o.get(x).size-o.get(M).size||(M<x?-1:1)).slice(0,n),...l.filter(M=>!c(M)).sort(h)].slice(0,e),p=new Map(f.map((M,x)=>[M,x])),u=[];for(let M of f)for(let x of o.get(M))p.has(x)&&p.get(M)<p.get(x)&&u.push([p.get(M),p.get(x)]);return{ids:f,bars:u,own:r,imp:s}}function Ys(i,t,{radius:e=14,rest:n=3}={}){let s=i.length,r=i.map((o,a)=>{let l=en(o)%6283/1e3,h=e*Math.sqrt((a+1)/s);return[Math.cos(l)*h,Math.sin(l)*h]});for(let o=0;o<80;o++){let a=r.map(()=>[0,0]),l=.5*(1-o/80);for(let h=0;h<s;h++)for(let c=h+1;c<s;c++){let d=r[h][0]-r[c][0],f=r[h][1]-r[c][1],p=6/(d*d+f*f+.01);a[h][0]+=d*p,a[h][1]+=f*p,a[c][0]-=d*p,a[c][1]-=f*p}for(let[h,c]of t){let d=r[c][0]-r[h][0],f=r[c][1]-r[h][1],p=Math.hypot(d,f)||1e-6,u=(p-n)*.08;a[h][0]+=d*u,a[h][1]+=f*u,a[c][0]-=d*u,a[c][1]-=f*u}for(let h=0;h<s;h++){let c=Math.hypot(...a[h])||1,d=Math.min(c,l*4)/c;r[h][0]+=a[h][0]*d,r[h][1]+=a[h][1]*d}}return r}function B_(i,{sweeps:t=60,tolerance:e=1e-12}={}){let n=i.length,s=i.map(a=>Float64Array.from(a)),r=Array.from({length:n},(a,l)=>{let h=new Float64Array(n);return h[l]=1,h});for(let a=0;a<t;a++){let l=0;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++)l+=s[h][c]*s[h][c];if(l<e*e)break;for(let h=0;h<n;h++)for(let c=h+1;c<n;c++){if(Math.abs(s[h][c])<1e-300)continue;let d=(s[c][c]-s[h][h])/(2*s[h][c]),f=Math.sign(d||1)/(Math.abs(d)+Math.sqrt(d*d+1)),p=1/Math.sqrt(f*f+1),u=f*p;for(let M=0;M<n;M++){let x=s[M][h],m=s[M][c];s[M][h]=p*x-u*m,s[M][c]=u*x+p*m}for(let M=0;M<n;M++){let x=s[h][M],m=s[c][M];s[h][M]=p*x-u*m,s[c][M]=u*x+p*m}for(let M=0;M<n;M++){let x=r[M][h],m=r[M][c];r[M][h]=p*x-u*m,r[M][c]=u*x+p*m}}}let o=[...Array(n).keys()].sort((a,l)=>s[a][a]-s[l][l]);return{values:o.map(a=>s[a][a]),vectors:o.map(a=>Array.from({length:n},(l,h)=>r[h][a]))}}function O_(i,t){let e=Array.from({length:i},()=>new Array(i).fill(0));for(let[n,s]of t)n!==s&&(e[n][n]++,e[s][s]++,e[n][s]--,e[s][n]--);return e}function V_(i,t){let{values:e,vectors:n}=B_(O_(i,t)),s=[];for(let r=0;r<i;r++){if(e[r]<1e-9)continue;let o=n[r],a=Math.max(...o.map(Math.abs))||1,l=o.find(h=>Math.abs(h)>1e-9*a)<0?-1:1;s.push({value:e[r],freq:Math.sqrt(e[r]),vector:o.map(h=>l*h/a)})}return s}var pf=.05,rs=(i,t=pf)=>i>t?1:i<-t?-1:0;function gh(i,t=pf){let e=[],n=[],s=[];return i.forEach((r,o)=>[n,s,e][rs(r,t)+1].push(o)),{up:e,down:n,rest:s}}function mf(i,t,{max:e=100}={}){let{ids:n,bars:s}=Zs(i,t,{max:e});return{ids:n,bars:s,pos:Ys(n,s),modes:n.length>=3?V_(n.length,s):[]}}var gf=(i,t)=>{let e=new Array(i).fill(0);for(let[n,s]of t)e[n]++,e[s]++;return e};function xf({n:i,bars:t,ground:e,sag:n,sagging:s,weakest:r,busiest:o,carry:a},l){let h=gf(i,t),c=[];n[s]>0&&c.push({text:`${l(s)} sags most (${n[s].toFixed(2)}). It is held by ${vt(h[s],"link")}; link it to a note near the ground notes and it stiffens.`,label:"Open note",note:s}),r>=0&&c.push({text:`${l(t[r][0])} \u2013 ${l(t[r][1])} is closest to buckling: it is pushed hardest, so if that link goes its notes lose their support. A second route between them takes the load.`,label:"Show link",bar:r}),o>=0&&c.push({text:`${l(t[o][0])} \u2013 ${l(t[o][1])} carries the most (${a[o].toFixed(1)}). Everything leaning on it is one edit from sagging.`,label:"Show link",bar:o});let d=h.map((f,p)=>[f,p]).filter(([f,p])=>f===1&&!e.includes(p)).length;return d&&c.push({text:`${vt(d,"note")} hang from a single link. Each is a note to link from a second place.`,label:"Show worst",note:s}),{plain:"Picture your notes as a bridge. Links are the beams and notes are the joints. A note held up by only one beam droops, and a beam doing all the carrying is the one that snaps first.",about:"Each written link is a steel bar and each note a joint; the most linked notes are the ground. Load is the notes' weight. A note sags when few links hold it, and a link carries more when more notes lean on it.",insights:c}}function yf({bars:i,vector:t,freq:e,k:n,count:s},r){let o=u=>rs(t[u]),a=t.filter((u,M)=>o(M)>0).length,l=t.filter((u,M)=>o(M)<0).length,h=i.filter(([u,M])=>o(u)*o(M)<0).length,c=t.indexOf(Math.max(...t)),d=t.indexOf(Math.min(...t)),f=[{text:`Mode ${n+1} splits the vault ${a} notes against ${l}; ${vt(h,"link")} cross the cut${h<=Math.max(2,i.length*.05)?", so the two halves are barely connected":""}.`,label:"Show it",show:!0}];c!==d&&f.push({text:`${r(c)} and ${r(d)} swing furthest apart. A link between them, or through a shared note, ties the halves together.`,label:"Open "+r(c).slice(0,18),note:c});let p=t.filter((u,M)=>o(M)===0).length;return p&&f.push({text:`${vt(p,"note")} sit on the nodal line, belonging to neither half. They are the bridges; keep their links.`,label:"Show it",show:!0}),{plain:"Picture your notes as a drum skin. Tap it and it wobbles in a pattern. The two halves that move against each other are the two clumps of your notes that hardly talk to each other.",about:"Notes are masses on a stretched sheet and links are springs. The sheet rings in the shapes the links allow; amber swings up while blue swings down, and the dark line between them does not move. A lower frequency means a cleaner cut.",insights:f,freq:e,count:s}}function _f({n:i,bars:t,kept:e,hubs:n,order:s},r){let o=new Array(i).fill(0);t.forEach(([d,f],p)=>{e[p]&&(o[d]++,o[f]++)});let a=s.filter(d=>!o[d]&&!n.includes(d)),l=gf(i,t),h=e.filter(Boolean).length,c=[];return c.push({text:`${h} of ${vt(t.length,"link")} carry the vault between its ${n.length} hubs. The rest are never the short way from one hub to another.`,label:"Show it",show:!0}),a.length&&c.push({text:`${vt(a.length,"note")} are off the backbone. ${r(a[0])} has ${vt(l[a[0]],"link")} but none that leads to a hub; link it to one.`,label:"Open note",note:a[0]}),c.push({text:"Links off the backbone are not wrong, but they add detours. Where two notes say the same thing, keep the one on the backbone.",label:"Show it",show:!0}),{plain:"Picture your notes as a slime mould finding food. It keeps the tubes that get used and lets the rest dry up. The links that stay thick are the ones your notes really rely on.",about:"A slime mould thickens the tubes that carry the most flow and lets the rest die. Here each written link is a tube and the hubs are the food: what survives is the shortest set of links that holds the vault together.",insights:c}}function Mf({pos:i,bars:t,fixed:e,loads:n},{iterations:s=2e3,tolerance:r=1e-10,sway:o=1e-9}={}){let a=i.length,l=new Uint8Array(a).fill(1);for(let _ of e)l[_]=0;let h=t.map(([_,w])=>{let b=[0,1,2].map(E=>i[w][E]-i[_][E]),g=Math.hypot(...b)||1e-9;return{L:g,c:b.map(E=>E/g)}}),c=o,d=_=>{let w=new Float64Array(3*a);t.forEach(([b,g],E)=>{let{L:I,c:R}=h[E],k=0;for(let D=0;D<3;D++)k+=R[D]*(_[3*g+D]-_[3*b+D]);k/=I;for(let D=0;D<3;D++)w[3*g+D]+=R[D]*k,w[3*b+D]-=R[D]*k});for(let b=0;b<a;b++)for(let g=0;g<3;g++)w[3*b+g]=l[b]?w[3*b+g]+c*_[3*b+g]:0;return w},f=new Float64Array(3*a),p=0;for(let _=0;_<a;_++)if(l[_]&&n[_])for(let w=0;w<3;w++)f[3*_+w]=n[_][w],p+=f[3*_+w]**2;let u=new Float64Array(3*a),M=Float64Array.from(f),x=Float64Array.from(f),m=M.reduce((_,w)=>_+w*w,0);for(let _=0;_<s&&m>r*Math.max(p,1e-30);_++){let w=d(x),b=0;for(let R=0;R<x.length;R++)b+=x[R]*w[R];if(b<=0)break;let g=m/b,E=0;for(let R=0;R<u.length;R++)u[R]+=g*x[R],M[R]-=g*w[R],E+=M[R]*M[R];let I=E/m;m=E;for(let R=0;R<x.length;R++)x[R]=M[R]+I*x[R]}let y=Array.from({length:a},(_,w)=>[u[3*w],u[3*w+1],u[3*w+2]]),S=t.map(([_,w],b)=>{let{L:g,c:E}=h[b],I=0;for(let R=0;R<3;R++)I+=E[R]*(y[w][R]-y[_][R]);return I/g});return{u:y,force:S,residual:p?Math.sqrt(m/p):0}}function vf(i,t,{max:e=120,ground:n=.1}={}){let{ids:s,bars:r,own:o,imp:a}=Zs(i,t,{max:e}),l=s.length,h=Ys(s,r),c=Math.max(1e-9,...s.map(x=>a(o.get(x)))),d=10,f=s.map((x,m)=>[h[m][0],(.5-a(o.get(x))/c)*2*d,h[m][1]]),p=Math.min(l,Math.max(3,Math.round(l*n))),u=[...Array(p).keys()],M=s.map(x=>(o.get(x).tasks||0)+.1);return{ids:s,pos:f,bars:r,fixed:u,loads:M.map(x=>[0,-x,0]),weight:M,ground:u.map(x=>s[x])}}function Sf(i,t){let e=i.bars.map(([a,l])=>Math.hypot(...[0,1,2].map(h=>i.pos[l][h]-i.pos[a][h]))),n=t.force.map(Math.abs),s=t.force.map((a,l)=>a<0?-a*e[l]*e[l]:0),r=a=>a.reduce((l,h,c)=>h>a[l]?c:l,0),o=t.u.map((a,l)=>i.fixed.includes(l)?0:Math.hypot(...a));return{len:e,carry:n,buckle:s,sag:o,busiest:n.length?r(n):-1,weakest:s.length&&Math.max(...s)>0?r(s):-1,sagging:o.length?r(o):-1}}var z_=.01,bf="#60a5fa",xh="#f87171",wf="#f59e0b",Ef={id:"loadpaths",name:"Load paths",hint:"Which links carry the vault, and which note sags first",home:{yaw:.6,pitch:.65,dist:46,min:12,max:110},stage:{light:"camera",fog:[60,150],ambient:.6,glow:{strength:.6,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=vf(e.nodes,e.links);if(l.ids.length<4){let F=()=>vt(l.ids.length,"linked note");return t.stat(F()),t.controls({at:"centre",lines:["Load paths needs a set of notes joined by written links.",`${vt(l.ids.length,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:F,today:()=>null,api:{empty:!0}}}let h=Mf(l,{sway:z_}),c=Sf(l,h),d=new Map(e.nodes.map(F=>[F.id,F])),f=je(e.nodes),p=l.ids.length,u=F=>d.get(l.ids[F]).name,M=new Map(l.ids.map((F,et)=>[F,et])),x=F=>.3+.55*Math.sqrt(Math.max(0,f(d.get(l.ids[F])))),m=Math.max(...c.carry,1e-9),y=o.palette,S=new $t,_=new Be,w=new Ut,b=new W(0,1,0),g=F=>(i.scene.add(F),F),E=new Set(l.fixed);i.sky({top:"#03050b",haze:"#0a0f1c"});let I=[!1,!0].map(F=>{let et=[];l.bars.forEach(([xt,Tt],bt)=>{if(h.force[bt]<0!==F)return;let Nt=Math.min(6,Math.round(1+5*c.carry[bt]/m));for(let It=0;It<Nt;It++)et.push({i:xt,j:Tt,phase:(bt*.618+It/Nt)%1,dir:F?-1:1})});let pt=(xt,Tt)=>{let bt=et[xt],Nt=((bt.phase+bt.dir*Tt*.12)%1+1)%1,It=l.pos[bt.i],Ft=l.pos[bt.j];return[It[0]+(Ft[0]-It[0])*Nt,It[1]+(Ft[1]-It[1])*Nt,It[2]+(Ft[2]-It[2])*Nt]},dt=be(et.length,pt,{color:F?"#ffb4a8":"#a8d0ff",size:3.4,opacity:.9});return g(dt.object),dt}),R=g(new ge(new me(1,16,12),new Ie({roughness:.45}),p)),k=g(new ge(new Me(1,1,1,8,1),new Ie({roughness:.6}),Math.max(l.bars.length,1))),D=F=>.03+.17*Math.sqrt(c.carry[F]/m),B=n.selected&&M.has(n.selected)?M.get(n.selected):null,T=null,z=null,L=F=>l.bars.map((et,pt)=>et[0]===F||et[1]===F?pt:-1).filter(et=>et>=0),G=F=>h.force[F]<0?"pushed":"pulled",V=F=>c.carry[F].toFixed(c.carry[F]<10?2:1),j=()=>{if(T!=null)return`${u(l.bars[T][0])} \u2013 ${u(l.bars[T][1])} \xB7 ${G(T)} with ${V(T)}`;let F=z??B;if(F!=null){let et=L(F),pt=et.reduce((dt,xt)=>dt+c.carry[xt],0);return`${u(F)} \xB7 ${E.has(F)?"ground":`sags ${c.sag[F].toFixed(2)}`} \xB7 ${vt(et.length,"bar")} carrying ${pt.toFixed(1)}`}return`${vt(p,"note")} \xB7 ${vt(l.bars.length,"bar")} \xB7 ${vt(l.ground.length,"ground note")} \xB7 load ${l.weight.reduce((et,pt)=>et+pt,0).toFixed(1)}`};function tt(){let F=z??B,et=new Set(F!=null?L(F):T!=null?[T]:[]),pt=new Set(T!=null?l.bars[T]:[]);for(let Tt=0;Tt<p;Tt++){let bt=x(Tt)*(Tt===F?1.4:1);S.makeScale(bt,bt,bt).setPosition(...l.pos[Tt]),R.setMatrixAt(Tt,S);let Nt=(F!=null||T!=null)&&Tt!==F&&!pt.has(Tt)&&!L(Tt).some(It=>et.has(It));w.set(E.has(Tt)?wf:y[(d.get(l.ids[Tt]).cluster||0)%y.length]),Tt===F&&w.set(o.fg),Nt&&w.multiplyScalar(.25),R.setColorAt(Tt,w)}l.bars.forEach(([Tt,bt],Nt)=>{let It=new W(...l.pos[Tt]),Ft=new W(...l.pos[bt]),Qt=Ft.clone().sub(It),te=Qt.length()||1e-6,Ht=D(Nt)*(et.has(Nt)?1.6:1);_.setFromUnitVectors(b,Qt.normalize()),S.compose(It.add(Ft).multiplyScalar(.5),_,new W(Ht,te,Ht)),k.setMatrixAt(Nt,S),w.set(h.force[Nt]<0?xh:bf),(F!=null||T!=null)&&!et.has(Nt)&&w.multiplyScalar(.25),k.setColorAt(Nt,w)});for(let Tt of[R,k])Tt.instanceMatrix.needsUpdate=!0,Tt.instanceColor&&(Tt.instanceColor.needsUpdate=!0);let dt=[],xt=(Tt,bt,Nt)=>dt.push({text:Jt(bt,34),at:l.pos[Tt],dy:-14,color:Nt});if(F!=null)dt.push({text:Jt(u(F),34),at:l.pos[F],strong:!0,dy:-18,run:()=>K(F),title:`Open ${u(F)}`});else if(T==null){if(c.sag[c.sagging]>0&&xt(c.sagging,`${u(c.sagging)} sags most`,o.fg),c.weakest>=0){let[Tt,bt]=l.bars[c.weakest];xt(c.sag[Tt]>=c.sag[bt]?Tt:bt,"closest to buckling",xh)}}else for(let Tt of l.bars[T])xt(Tt,u(Tt),o.fg);t.labels(dt),t.stat(j())}function K(F){B=F,T=null,tt(),a(),s(l.ids[F])}let Z=F=>[0,1,2].map(et=>(l.pos[l.bars[F][0]][et]+l.pos[l.bars[F][1]][et])/2),Y=[...l.ids.map((F,et)=>({at:l.pos[et],r:x(et),key:{kind:"note",id:F,tip:`${u(et)} \xB7 ${E.has(et)?"ground":`sags ${c.sag[et].toFixed(2)}`}`}})),...l.bars.map((F,et)=>({at:Z(et),r:Math.max(D(et)*2,.35),key:{kind:"bar",id:String(et),tip:`${u(F[0])} \u2013 ${u(F[1])} \xB7 ${G(et)} with ${V(et)}`}}))];return(()=>{let F=xf({n:p,bars:l.bars,ground:l.ground,sag:c.sag,sagging:c.sagging,weakest:c.weakest,busiest:c.busiest,carry:c.carry},u);t.explain({plain:F.plain,about:F.about,legend:[{color:bf,text:"pulled"},{color:xh,text:"pushed"},{color:wf,text:"ground"},{color:o.muted,text:"thicker bar = more load"}],insights:F.insights.map(et=>({text:et.text,label:et.label,run:()=>{et.bar!=null?(T=et.bar,B=null,tt(),a()):K(et.note)}}))})})(),tt(),{targets:()=>Y,tick(F){for(let et of I)et.tick(F)},click(F){F.kind==="note"?K(M.get(F.id)):F.kind==="bar"&&(T=+F.id,B=null,tt(),a())},hover(F){let et=F&&F.kind==="note"?M.get(F.id):null;et!==z&&(z=et,tt())},update(F){"selected"in F&&(B=F.selected&&M.has(F.selected)?M.get(F.selected):null,T=null,tt())},stat:j,today:()=>c.busiest<0?null:{text:`${u(l.bars[c.busiest][0])} \u2013 ${u(l.bars[c.busiest][1])} carries the most (${V(c.busiest)}), ${G(c.busiest)}`,label:"Show it",run:()=>{T=c.busiest,B=null,tt(),a()}},api:{truss:()=>l,solved:()=>h,read:()=>c,selected:()=>B==null?null:l.ids[B],bar:()=>T,notes:()=>l.ids},dispose(){R.material.dispose(),k.material.dispose()}}}};var yh="#f59e0b",_h="#38bdf8",G_=6,H_=.18,Tf=44,Af={id:"modes",name:"Normal modes",hint:"How the vault would ring: its natural cuts into halves",home:{yaw:.7,pitch:.8,dist:50,min:14,max:110},stage:{light:"camera",fog:[70,170],ambient:.6,glow:{strength:.55,radius:.5,threshold:.8}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=mf(e.nodes,e.links,{max:80}),h=l.ids.length;if(!l.modes.length){let ot=()=>vt(h,"linked note");return t.stat(ot()),t.controls({at:"centre",lines:["Normal modes needs a set of notes joined by written links.",`${vt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:ot,today:()=>null,api:{empty:!0}}}let c=new Map(e.nodes.map(ot=>[ot.id,ot])),d=ot=>c.get(l.ids[ot]).name,f=new Map(l.ids.map((ot,P)=>[ot,P])),p=new Ut(yh),u=new Ut(_h),M=new Ut(o.bg).lerp(new Ut(o.muted),.12),x=new $t,m=new Ut,y=ot=>(i.scene.add(ot),ot),S=l.pos.map(ot=>ot[0]),_=l.pos.map(ot=>ot[1]),w=2,b=Math.min(...S)-w,g=Math.max(...S)+w,E=Math.min(..._)-w,I=Math.max(..._)+w,R=(b+g)/2,k=(E+I)/2,D=g-b,B=I-E,T=ot=>[l.pos[ot][0]-R,l.pos[ot][1]-k],z=Math.max(G_,H_*Math.max(D,B)),L=new Xi(D,B,Tf,Tf).rotateX(-Math.PI/2),G=L.attributes.position.count,V=new Float32Array(G*h);for(let ot=0;ot<G;ot++){let P=L.attributes.position.getX(ot),v=L.attributes.position.getZ(ot),O=0;for(let q=0;q<h;q++){let[A,Q]=T(q),at=1/((P-A)**2+(v-Q)**2+4);V[ot*h+q]=at,O+=at}for(let q=0;q<h;q++)V[ot*h+q]/=O}L.setAttribute("color",new Gt(new Float32Array(G*3),3));let j=y(new se(L,new Ie({vertexColors:!0,roughness:.55,metalness:.05,side:ye,transparent:!0,opacity:.9}))),tt=y(new se(L,new Ie({color:o.fg,wireframe:!0,transparent:!0,opacity:.1}))),K=y(new ge(new me(1,16,12),new Ie({roughness:.4}),h)),Z=new he;Z.setAttribute("position",new _n(new Float32Array(l.bars.length*6),3));let Y=y(new $e(Z,new ze({color:o.fg,transparent:!0,opacity:.55})));Y.frustumCulled=K.frustumCulled=j.frustumCulled=tt.frustumCulled=!1,i.sky({top:"#03050b",haze:"#0a0f1c"});let J=ot=>.4+(ot<6?.2:0),F=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,et=!1,pt=0,dt=0,xt=!F,Tt=F?.25:0,bt=null,Nt=n.selected&&f.has(n.selected)?f.get(n.selected):null,It=null,Ft=()=>l.modes[dt],Qt=()=>Math.sin(Tt*2*Math.PI),te=new Float64Array(h),Ht=()=>gh(Ft().vector),Kt=ot=>Ft().vector[ot],st=()=>{let ot=It??Nt;if(ot!=null)return`${d(ot)} \xB7 ${["swings down","on a nodal line","swings up"][rs(Kt(ot))+1]} ${Math.abs(Kt(ot)).toFixed(2)} in mode ${dt+1}`;let P=Ht();return`Mode ${dt+1} of ${l.modes.length} \xB7 ${P.up.length} up, ${P.down.length} down \xB7 frequency ${Ft().freq.toFixed(2)}`};function Pt(){let ot=Ht(),P=[dt===0?"The cleanest cut of the vault into two halves":`${vt(ot.up.length,"note")} swinging up, ${vt(ot.down.length,"note")} down, ${vt(ot.rest.length,"note")} on a nodal line`];t.controls({lines:P,buttons:[{label:"\u25C0",title:"Previous mode (slower)",off:dt===0,run:()=>jt(dt-1)},{label:`Mode ${dt+1}`,title:"Back to mode 1, the slowest",run:()=>jt(0)},{label:"\u25B6",title:"Next mode (faster)",off:dt===l.modes.length-1,run:()=>jt(dt+1)},{label:xt?"Hold":"Ring",title:xt?"Hold the sheet still":"Let the sheet ring",run:()=>{xt=!xt,bt=null,Pt(),a()}}]})}function St(){let ot=[],P=Ft().vector,v=P.indexOf(Math.max(...P)),O=P.indexOf(Math.min(...P)),q=It??Nt,A=(Q,at,X)=>ot.push({text:Jt(at,34),at:[T(Q)[0],0,T(Q)[1]],dy:-14,color:X});q!=null?ot.push({text:Jt(d(q),34),at:[T(q)[0],0,T(q)[1]],strong:!0,dy:-18,run:()=>ne(q),title:`Open ${d(q)}`}):(A(v,d(v),yh),O!==v&&A(O,d(O),_h)),t.labels(ot)}function zt(){let ot=Ft().vector,P=L.attributes.color;for(let v=0;v<G;v++){let O=0;for(let q=0;q<h;q++)O+=V[v*h+q]*ot[q];m.copy(M).lerp(O>=0?p:u,Math.min(1,Math.abs(O)**.8*1.25)),P.setXYZ(v,m.r,m.g,m.b)}P.needsUpdate=!0,$()}function kt(){let ot=yf({bars:l.bars,vector:Ft().vector,freq:Ft().freq,k:dt,count:l.modes.length},d);t.explain({plain:ot.plain,about:ot.about,legend:[{color:yh,text:"swings up"},{color:_h,text:"swings down"},{color:o.muted,text:"nodal line, still"}],insights:ot.insights.map(P=>({text:P.text,label:P.label,run:()=>{P.note!=null?ne(P.note):(Nt=null,jt(dt))}}))})}function $(){St(),t.stat(st())}function le(){let ot=Ft().vector,P=Qt(),v=L.attributes.position;for(let q=0;q<G;q++){let A=0;for(let Q=0;Q<h;Q++)A+=V[q*h+Q]*ot[Q];v.setY(q,A*z*P)}v.needsUpdate=!0,L.computeVertexNormals();let O=Z.attributes.position;for(let q=0;q<h;q++)te[q]=ot[q]*z*P;l.bars.forEach(([q,A],Q)=>{let[at,X]=T(q),[lt,_t]=T(A);O.setXYZ(2*Q,at,te[q]+.05,X),O.setXYZ(2*Q+1,lt,te[A]+.05,_t)}),O.needsUpdate=!0;for(let q=0;q<h;q++){let[A,Q]=T(q),at=q===(It??Nt),X=J(q)*(at?1.5:1);x.makeScale(X,X,X).setPosition(A,te[q]+X*.6,Q),K.setMatrixAt(q,x),rs(ot[q])?m.copy(M).lerp(ot[q]>0?p:u,Math.min(1,Math.abs(ot[q])**.8*1.25+.25)):m.set(o.muted),at&&m.set(o.fg),K.setColorAt(q,m)}K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0)}function jt(ot){dt=Math.max(0,Math.min(l.modes.length-1,ot)),zt(),kt(),Pt(),le(),a()}function ne(ot){Nt=ot,$(),le(),a(),s(l.ids[ot])}let N=()=>l.ids.map((ot,P)=>{let[v,O]=T(P);return{at:[v,te[P]+.4,O],r:J(P)*1.2,key:{kind:"note",id:ot,tip:`${d(P)} \xB7 ${["down","still","up"][rs(Kt(P))+1]} ${Math.abs(Kt(P)).toFixed(2)}`}}}),Mt=()=>{et=!0,clearTimeout(pt)},ft=()=>{clearTimeout(pt),pt=setTimeout(()=>{et=!1,bt=null,a()},1500)};return i.canvas.addEventListener("pointerdown",Mt,!0),addEventListener("pointerup",ft),addEventListener("pointercancel",ft),kt(),zt(),Pt(),le(),{targets:N,click(ot){ot.kind==="note"&&ne(f.get(ot.id))},hover(ot){let P=ot&&ot.kind==="note"?f.get(ot.id):null;P!==It&&(It=P,$(),le())},update(ot){"selected"in ot&&(Nt=ot.selected&&f.has(ot.selected)?f.get(ot.selected):null,$(),le())},frame(){if(xt&&!et){let ot=performance.now();bt!=null&&(Tt=(Tt+(ot-bt)/1e3*.5*Math.min(2.2,.45+Ft().freq*.8))%1),bt=ot,le(),a()}else bt=null},stat:st,today:()=>{let ot=gh(l.modes[0].vector);return{text:`The vault's cleanest cut is ${ot.up.length} notes against ${ot.down.length}`,label:"Show it",run:()=>{Nt=null,jt(0)}}},api:{modes:()=>l.modes,ids:()=>l.ids,mode:()=>dt,setMode:jt,playing:()=>xt,moving:()=>xt&&!et,hold(ot){xt=!1,ot!=null&&(Tt=ot),le(),Pt(),a()},span:()=>Math.max(D,B),rise:()=>z,selected:()=>Nt==null?null:l.ids[Nt],heights:()=>Array.from(te),sheetHeights:()=>Array.from(L.attributes.position.array.filter((ot,P)=>P%3===1)),split:Ht,tones:()=>l.ids.map((ot,P)=>(K.getColorAt(P,m),m.getHexString()))},dispose(){clearTimeout(pt),i.canvas.removeEventListener("pointerdown",Mt,!0),removeEventListener("pointerup",ft),removeEventListener("pointercancel",ft);for(let ot of[j,tt,K,Y])ot.material.dispose();L.dispose(),Z.dispose()}}}};function Mh(i,t,e,n,s){let r=[],o=new Array(i).fill(-1);for(let c=0;c<i;c++)c!==s&&(o[c]=r.length,r.push(c));let a=r.length,l=Array.from({length:a},()=>new Float64Array(a+1));t.forEach(([c,d],f)=>{let p=e[f];for(let[u,M]of[[c,d],[d,c]])o[u]>=0&&(l[o[u]][o[u]]+=p,o[M]>=0&&(l[o[u]][o[M]]-=p))}),o[n]>=0&&(l[o[n]][a]=1);for(let c=0;c<a;c++)l[c][c]<1e-300&&(l[c][c]=1);for(let c=0;c<a;c++){let d=c;for(let p=c+1;p<a;p++)Math.abs(l[p][c])>Math.abs(l[d][c])&&(d=p);[l[c],l[d]]=[l[d],l[c]];let f=l[c][c];if(!(Math.abs(f)<1e-300))for(let p=c+1;p<a;p++){let u=l[p][c]/f;if(u)for(let M=c;M<=a;M++)l[p][M]-=u*l[c][M]}}let h=new Float64Array(a);for(let c=a-1;c>=0;c--){let d=l[c][a];for(let f=c+1;f<a;f++)d-=l[c][f]*h[f];h[c]=Math.abs(l[c][c])<1e-300?0:d/l[c][c]}return Array.from({length:i},(c,d)=>o[d]>=0?h[o[d]]:0)}function W_(i,t,e,n,s,r){let o=Mh(i,t,t.map((a,l)=>e[l]/n[l]),s,r);return t.map(([a,l],h)=>e[h]/n[h]*(o[a]-o[l]))}function Z_(i,t,{lengths:e,pairs:n,steps:s=200,dt:r=.5,floor:o=1e-6,keep:a=40}={}){let l=e||t.map(()=>1),h=t.map(()=>1),c=[Float32Array.from(h)],d=Math.max(1,Math.floor(s/(a-1)));for(let f=0;f<s&&n.length;f++){let[p,u]=n[f%n.length],M=W_(i,t,h,l,p,u);for(let x=0;x<h.length;x++)h[x]=Math.max(o,h[x]+r*(Math.abs(M[x])-h[x]));(f+1)%d===0&&c.length<a&&c.push(Float32Array.from(h))}for(;c.length<a;)c.push(Float32Array.from(h));return c[c.length-1]=Float32Array.from(h),{D:h,frames:c,steps:s}}function Y_(i,t=.1){let e=Math.max(...i,1e-12),n=Array.from(i,s=>s/e);return{share:n,kept:n.map(s=>s>=t)}}var X_=24;function Rf(i,t,{max:e=80,hubs:n=6,hubMax:s=X_,steps:r=200}={}){let{ids:o,bars:a,own:l}=Zs(i,t,{max:e,hubs:s}),h=o.map((m,y)=>l.get(m).moc?y:-1).filter(m=>m>=0),c=h.length>=2?"hubs":"top",d=o.map((m,y)=>y).filter(m=>!h.includes(m)),f=c==="hubs"?h:d.slice(0,Math.min(n,d.length)),p=[];for(let m=0;m<f.length;m++)for(let y=m+1;y<f.length;y++)p.push([f[m],f[y]]);let u=p.length?Z_(o.length,a,{pairs:p,steps:Math.max(r,p.length)}):{D:a.map(()=>1),frames:[Float32Array.from(a.map(()=>1))]},{share:M,kept:x}=Y_(u.D);return{ids:o,bars:a,pos:Ys(o,a),hubs:f,fed:c,D:u.D,frames:u.frames,share:M,kept:x}}function Cf(i=1){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function If(i,t){let e=Array.from({length:i},()=>[]);for(let[r,o]of t)e[r].push(o),e[o].push(r);let n=new Array(i).fill(-1),s=0;for(let r=0;r<i;r++){if(n[r]>=0)continue;let o=[r];for(n[r]=s;o.length;)for(let a of e[o.pop()])n[a]<0&&(n[a]=s,o.push(a));s++}return n}function Nl(i,t,e){if(e.length<2)return 0;let n=If(i,t),s=t.map(()=>1),r=0,o=0;for(let a=0;a<e.length;a++)for(let l=a+1;l<e.length;l++)o++,r+=n[e[a]]!==n[e[l]]?i:Mh(i,t,s,e[a],e[l])[e[a]];return r/o}function Pf(i,t,e){if(i<2)return null;let n=If(i,t),s=new Int32Array(i).fill(-1),r=new Set,o=0;for(let u=0;u<i;u++)r.has(n[u])?s[u]=o++:r.add(n[u]);let a=Array.from({length:o},(u,M)=>{let x=new Float64Array(2*o);return x[o+M]=1,x});for(let[u,M]of t){let x=s[u],m=s[M];x>=0&&a[x][x]++,m>=0&&a[m][m]++,x>=0&&m>=0&&(a[x][m]--,a[m][x]--)}for(let u=0;u<o;u++){let M=u;for(let m=u+1;m<o;m++)Math.abs(a[m][u])>Math.abs(a[M][u])&&(M=m);[a[u],a[M]]=[a[M],a[u]];let x=a[u][u];for(let m=u;m<2*o;m++)a[u][m]/=x;for(let m=0;m<o;m++){if(m===u||!a[m][u])continue;let y=a[m][u];for(let S=u;S<2*o;S++)a[m][S]-=y*a[u][S]}}let l=(u,M)=>s[u]<0||s[M]<0?0:a[s[u]][o+s[M]],h=(u,M)=>l(u,u)+l(M,M)-2*l(u,M),c=[];for(let u=0;u<e.length;u++)for(let M=u+1;M<e.length;M++)c.push([e[u],e[M]]);let d=(u,M)=>n[u]!==n[M],f=(u,M)=>d(u,M)?i:h(u,M),p=u=>c.length?c.reduce((M,[x,m])=>M+u(x,m),0)/c.length:0;return{base:p(f),after:([u,M])=>{if(d(u,M))return p((m,y)=>n[m]===n[u]&&n[y]===n[M]?h(m,u)+1+h(M,y):n[m]===n[M]&&n[y]===n[u]?h(m,M)+1+h(u,y):f(m,y));let x=h(u,M);return p((m,y)=>{if(d(m,y)||n[m]!==n[u])return f(m,y);let S=l(m,u)-l(m,M)-l(y,u)+l(y,M);return h(m,y)-S*S/(1+x)})}}}var Xs=(i,t)=>i<t?i+","+t:t+","+i;function J_(i,t,e,n=null){let s=(r,o)=>r!==o&&!t.has(Xs(r,o))&&!(n&&(n.has(r)||n.has(o)));for(let r=0;r<200;r++){let o=Math.floor(e()*i),a=Math.floor(e()*i);if(s(o,a))return[o,a]}for(let r=0;r<i;r++)for(let o=r+1;o<i;o++)if(s(r,o))return[r,o];return null}function j_(i,t,e,n,{shuffles:s=50,seed:r=1,fast:o,skip:a=null}={}){let l=o===void 0?Pf(i,t,e):o,h=l?l.base:Nl(i,t,e),c=m=>l?l.after(m):Nl(i,[...t,m],e),d=new Set(t.map(([m,y])=>Xs(m,y))),f=a&&a.length?new Set(a):null;if(n[0]===n[1]||d.has(Xs(n[0],n[1]))||f&&(f.has(n[0])||f.has(n[1])))return{gain:0,p:1,valid:!1};let p=h-c(n),u=Cf(r),M=0,x=new Set(d);x.add(Xs(n[0],n[1]));for(let m=0;m<s;m++){let y=J_(i,x,u,f);if(!y)break;h-c(y)>=p&&M++}return{gain:p,p:(1+M)/(1+s),valid:!0}}function q_(i,t,e,n,{shuffles:s=50,seed:r=1,alpha:o=.05,minGain:a=.001,skip:l=null}={}){let h=Pf(i,t,e);return n.map(c=>({link:c,...j_(i,t,e,c,{shuffles:s,seed:r,fast:h,skip:l})})).filter(c=>c.valid&&c.p<o&&c.gain>=a).sort((c,d)=>d.gain-c.gain||c.p-d.p)}function Q_(i,t,{max:e=200,seed:n=1,skip:s=null}={}){let r=new Set(t.map(([h,c])=>Xs(h,c))),o=[],a=new Set(s||[]);for(let h=0;h<i;h++)if(!a.has(h))for(let c=h+1;c<i;c++)!a.has(c)&&!r.has(Xs(h,c))&&o.push([h,c]);if(o.length<=e)return o;let l=Cf(n);for(let h=o.length-1;h>0;h--){let c=Math.floor(l()*(h+1));[o[h],o[c]]=[o[c],o[h]]}return o.slice(0,e).sort((h,c)=>h[0]-c[0]||h[1]-c[1])}function Uf(i,t,e,{steps:n=5,max:s=200,shuffles:r=50,seed:o=1,alpha:a=.05,minGain:l=.001,skip:h=null}={}){let c=t.map(([p,u])=>[p,u]),d=[],f=Nl(i,c,e);for(let p=0;p<n;p++){let u=q_(i,c,e,Q_(i,c,{max:s,seed:o+p,skip:h}),{shuffles:r,seed:o+p,alpha:a,minGain:l,skip:h})[0];if(!u)break;c=[...c,u.link],d.push(u)}return{added:d,before:f,after:Nl(i,c,e)}}var K_=8,vh=.1,Nf={id:"slime",name:"Slime mould",hint:"Which written links carry the vault, and which fade away",home:{yaw:.6,pitch:.75,dist:46,min:14,max:110},stage:{fog:[80,200],ambient:.55,glow:{strength:.6,radius:.5,threshold:.85}},actions:["graph","add-link","decline-link"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Rf(e.nodes,e.links,{max:80}),h=l.ids.length,c=l.frames.length-1;if(h<3||l.hubs.length<2){let C=()=>vt(h,"linked note");return t.stat(C()),t.controls({at:"centre",lines:["Slime mould needs a set of notes joined by written links.",`${vt(h,"note")} joined so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:C,today:()=>null,api:{empty:!0}}}let d=new Map(e.nodes.map(C=>[C.id,C])),f=C=>d.get(l.ids[C]).name,p=new Map(l.ids.map((C,nt)=>[C,nt])),u=l.fed==="hubs"?"hubs":"most linked notes",M=new Set(l.hubs),x=Math.max(...l.D,1e-12),m=C=>(i.scene.add(C),C),y=l.pos.map(C=>C[0]),S=l.pos.map(C=>C[1]),_=(Math.min(...y)+Math.max(...y))/2,w=(Math.min(...S)+Math.max(...S))/2,b=20,g=Math.max(1e-9,...l.pos.map(C=>Math.hypot(C[0]-_,C[1]-w))),E=b/g,I=C=>[(l.pos[C][0]-_)*E,(l.pos[C][1]-w)*E],R=9,k=new Float64Array(h),D=[],B=C=>[I(C)[0],k[C],I(C)[1]],T=()=>{let C=new Float64Array(h);l.bars.forEach(([it,gt],wt)=>{let Ct=Ht[wt]/x;C[it]+=Ct,C[gt]+=Ct});let nt=Math.max(...C,1e-9);for(let it=0;it<h;it++)k[it]=R*Math.sqrt(C[it]/nt)*(M.has(it)?1:.85)},z=new $t,L=new Ut,G=new Ut(o.bg).lerp(new Ut(o.muted),.55),V=new Ut("#f59e0b"),j=new Ut(o.accent||"#38bdf8"),tt=new Ut(o.fg),K=new W(0,1,0),Z=new W,Y=new W,J=new Be,F=new W,et=m(new ge(new Me(1,1,1,10,1),new Ie({roughness:.5}),l.bars.length)),pt=m(new ge(new me(1,16,12),new Ie({roughness:.4}),h));et.frustumCulled=pt.frustumCulled=!1;let dt=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,xt=dt?c:0,Tt=!dt,bt=null,Nt=n.selected&&p.has(n.selected)?p.get(n.selected):null,It=null,Ft=()=>{let C=l.frames[Math.floor(xt)],nt=l.frames[Math.min(c,Math.floor(xt)+1)],it=xt-Math.floor(xt);return Array.from(C,(gt,wt)=>gt+(nt[wt]-gt)*it)},Qt=C=>C.filter(nt=>nt/x>=vh).length,te=C=>M.has(C)?.75:.4,Ht=Ft(),Kt=new Float64Array(h),st=new Float64Array(h).fill(1/0);for(let C=0;C<=c;C++)Ht=l.frames[C],T(),k.forEach((nt,it)=>{Kt[it]=Math.max(Kt[it],nt),st[it]=Math.min(st[it],nt)});Ht=Ft(),T();let Pt=2,St=[...M],zt=be(Math.max(1,St.length),C=>St[C]===void 0?[0,-99,0]:B(St[C]),{size:14,color:o.accent||"#38bdf8",opacity:.6}),kt=be(l.bars.length*Pt,(C,nt)=>{let it=C%l.bars.length,[gt,wt]=l.bars[it],Ct=Ht[it]/x>=vh,[H,yt]=k[gt]<=k[wt]?[gt,wt]:[wt,gt];if(!Ct)return B(H);let ct=(nt*.35+Math.floor(C/l.bars.length)/Pt+it*.173)%1,Rt=B(H),Et=B(yt);return[0,1,2].map(At=>Rt[At]+(Et[At]-Rt[At])*ct)},{size:8,color:"#fde68a",opacity:.95}),$=[zt,kt];for(let C of $)m(C.object);i.sky({top:"#04060c",haze:"#0e121c"});let le=()=>{let C=It??Nt;if(C!=null){let nt=l.bars.map((gt,wt)=>gt[0]===C||gt[1]===C?wt:-1).filter(gt=>gt>=0),it=nt.filter(gt=>Ht[gt]/x>=vh).length;return`${f(C)} \xB7 ${M.has(C)?"hub \xB7 ":""}${it} of ${vt(nt.length,"link")} carry on`}return`${Qt(Ht)} of ${vt(l.bars.length,"link")} carry on \xB7 fed by ${l.hubs.length} ${u} \xB7 step ${Math.round(xt)} of ${c}`};function jt(){let C=xt>=c;t.controls({lines:[C?`The links that carry flow between the ${u}`:"Tubes thicken where flow is high and thin where it is not"],buttons:[{label:Tt&&!C?"Hold":C?"Grow again":"Play",title:Tt&&!C?"Hold the growth":C?"Start again from tubes of equal width":"Let the mould grow",run:()=>{xt>=c&&(xt=0),Tt=!(Tt&&!C),bt=null,N(),a()}},{label:"Start",title:"Back to tubes of equal width",off:xt===0,run:()=>{xt=0,Tt=!1,bt=null,N(),a()}},{label:"End",title:"Jump to the finished backbone",off:xt>=c,run:()=>{xt=c,Tt=!1,N(),a()}},{label:"Simulate",title:`Find links that would shorten the routes between your ${u}, and test each against random links`,run:X}]})}function ne(){let C=[],nt=It??Nt;D.length=0;let it=(gt,wt)=>{wt.at=B(gt),D.push([gt,wt.at]),C.push(wt)};for(let gt of l.hubs.slice(0,4))gt!==nt&&it(gt,{text:Jt(f(gt),30),dy:-16,color:o.accent});nt!=null&&it(nt,{text:Jt(f(nt),34),strong:!0,dy:-20,run:()=>ft(nt),title:`Open ${f(nt)}`}),t.labels(C)}function N(){Ht=Ft(),Mt(),ne(),jt(),t.stat(le())}function Mt(){T(),l.bars.forEach(([C,nt],it)=>{let[gt,wt,Ct]=B(C),[H,yt,ct]=B(nt),Rt=Math.min(1,Ht[it]/x),Et=.05+.4*Math.sqrt(Rt);Z.set(H-gt,yt-wt,ct-Ct);let At=Z.length()||1e-6;Z.normalize(),Y.set((gt+H)/2,(wt+yt)/2,(Ct+ct)/2),J.setFromUnitVectors(K,Z),F.set(Et,At,Et),z.compose(Y,J,F),et.setMatrixAt(it,z),L.copy(G).lerp(V,Math.min(1,Math.sqrt(Rt)*1.1)),et.setColorAt(it,L)}),et.instanceMatrix.needsUpdate=!0,et.instanceColor&&(et.instanceColor.needsUpdate=!0);for(let C=0;C<h;C++){let[nt,it,gt]=B(C),wt=C===(It??Nt),Ct=te(C)*(wt?1.4:1);z.makeScale(Ct,Ct,Ct).setPosition(nt,it,gt),pt.setMatrixAt(C,z),L.copy(M.has(C)?j:G).lerp(tt,M.has(C)?0:.35),wt&&L.copy(tt),pt.setColorAt(C,L)}for(let[C,nt]of D)nt[1]=k[C];pt.instanceMatrix.needsUpdate=!0,pt.instanceColor&&(pt.instanceColor.needsUpdate=!0)}function ft(C){Nt=C,N(),a(),s(l.ids[C])}let ot=()=>l.ids.flatMap((C,nt)=>[Kt[nt],st[nt]].map(it=>[I(nt)[0],it,I(nt)[1]])),P=()=>l.ids.map((C,nt)=>({at:B(nt),r:te(nt)*1.3,key:{kind:"note",id:C,tip:`${f(nt)}${M.has(nt)?" \xB7 hub":""}`}})),v=_f({n:h,bars:l.bars,kept:l.kept,hubs:l.hubs,order:l.ids.map((C,nt)=>nt)},f),O=null,q=new Set,A=()=>{q.clear();for(let C of n.declined||[])q.add(C.from+">"+C.to)};A();let Q=()=>O?O.rows.filter(C=>!q.has(C.from+">"+C.to)):[],at=C=>{let nt=C.from+">"+C.to,it=[p.get(C.from),p.get(C.to)],gt=`about 1 in ${Math.max(2,Math.round(1/C.p))}`;return{text:`Link ${f(it[0])} to ${f(it[1])}: routes between your ${u} get ${Math.max(1,Math.round(C.pct*100))}% shorter. A random link would do this ${gt} times.`,label:"Add link",title:`Add a link between ${f(it[0])} and ${f(it[1])}`,run:()=>{q.add(nt),lt(),r("add-link",{from:C.from,to:C.to})},extra:[{label:"Decline",title:"Skip this link",run:()=>{q.add(nt),lt(),r("decline-link",{from:C.from,to:C.to})}},{label:"Show",title:`Show ${f(it[0])}`,run:()=>ft(it[0])}]}};function X(){let C=Uf(h,l.bars,l.hubs,{steps:5,max:200,shuffles:50,seed:1,skip:l.fed==="hubs"?l.hubs:null}),nt=C.before;O={rows:C.added.map(gt=>{let wt={from:l.ids[gt.link[0]],to:l.ids[gt.link[1]],p:gt.p,pct:nt>0?gt.gain/nt:0};return nt-=gt.gain,wt})},A(),lt(),t.card(!0)}function lt(){let C=Q(),nt=O&&!C.length?[{text:O.rows.length?"No more links to test.":`No link does better than a random one would. Your ${u} already reach each other about as well as links can.`,label:"Show it",run:()=>{Nt=null,xt=c,Tt=!1,N(),a()}}]:[];t.explain({plain:v.plain,about:v.about,legend:_t,insights:[...C.map(at),...nt,...v.insights.map(it=>({text:it.text,label:it.label,run:()=>{it.note!=null?ft(it.note):(Nt=null,xt=c,Tt=!1,N(),a())}}))]})}let _t=[{color:"#f59e0b",text:"carries flow (higher = more)"},{color:o.muted,text:"fading"},{color:o.accent||"#38bdf8",text:"hub"}];return lt(),N(),{targets:P,framing:ot,keep:()=>l.hubs.flatMap(C=>[[I(C)[0],Kt[C],I(C)[1]],[I(C)[0],st[C],I(C)[1]]]),click(C){C.kind==="note"&&ft(p.get(C.id))},hover(C){let nt=C&&C.kind==="note"?p.get(C.id):null;nt!==It&&(It=nt,N())},update(C){"declined"in C&&(n={...n,declined:C.declined},O&&(A(),lt())),"selected"in C&&(Nt=C.selected&&p.has(C.selected)?p.get(C.selected):null,N())},frame(){if(Tt&&xt<c){let C=performance.now();bt!=null&&(xt=Math.min(c,xt+(C-bt)/1e3*K_)),bt=C,xt>=c?(Tt=!1,N()):(Ht=Ft(),Mt(),t.stat(le())),a()}else bt=null},tick(C){for(let nt of $)nt.tick(C)},stat:le,today:()=>({text:`${Qt(l.frames[c])} of ${vt(l.bars.length,"link")} carry the vault between its ${l.hubs.length} ${u}`,label:"Show it",run:()=>{Nt=null,xt=c,Tt=!1,N()}}),api:{ids:()=>l.ids,hubs:()=>l.hubs.map(C=>l.ids[C]),step:()=>xt,steps:()=>c,playing:()=>Tt&&xt<c,widths:()=>Array.from(Ht),final:()=>Array.from(l.D),setStep(C){xt=Math.max(0,Math.min(c,C)),Tt=!1,N(),a()},hold(){Tt=!1,N()},selected:()=>Nt==null?null:l.ids[Nt],carrying:()=>Qt(Ht),links:()=>l.bars.length,hubAt:()=>l.hubs.map(B)},dispose(){for(let C of $)i.scene.remove(C.object),C.object.geometry.dispose(),C.object.material.dispose();for(let C of[et,pt])C.material.dispose(),C.geometry.dispose()}}}};function Fl(i,{linkedOnly:t=!0}={}){let e=je(i.nodes),n=new Map;for(let s of i.nodes)s.moc&&!n.has(s.cluster)&&n.set(s.cluster,s);return[...i.clusters].sort((s,r)=>r.size-s.size||s.id-r.id).map(s=>({cluster:s.id,name:s.label||s.name,moc:n.get(s.id)||null,notes:i.nodes.filter(r=>r.cluster===s.id&&!Fe(r)&&!(t&&r.isolated)).sort((r,o)=>e(o)-e(r)||(r.id<o.id?-1:1))})).filter(s=>s.notes.length)}var Dl=(i,t=1)=>{let e=Math.max(1,Math.ceil(Math.sqrt(i*t)));return{cols:e,rows:Math.ceil(i/e)}},co=i=>{let t=en(i),e=Math.imul(t^t>>>15,2246822507)>>>0;return[(t>>>4)%1e3/1e3,(e>>>7)%1e3/1e3]};function Ff(i){let{cols:t,rows:e}=Dl(i),n=(t-1)/2,s=(e-1)/2,r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++)r.push([a-n,o-s]);return r.sort((o,a)=>Math.hypot(o[0],o[1])-Math.hypot(a[0],a[1])||o[1]-a[1]||o[0]-a[0]).slice(0,i)}var Sh=2.4,$_=(i,t,e)=>e(i)?0:t(i)>.3?2:1;function tM(i,{now:t=Date.now()}={}){let e=je(i.nodes),n=Hs(i.nodes),s=Di(i),r=Fl(i),o=Math.max(...r.map(S=>Dl(S.notes.length).cols),2)*Sh+3,{cols:a,rows:l}=Dl(Math.max(r.length,1),.8),h=[],c=[],d=new Set,f=-(a-1)*o/2,p=-(l-1)*o/2;r.forEach((S,_)=>{S.x=f+_%a*o,S.z=p+Math.floor(_/a)*o,c.push({x:S.x,z:S.z,size:o-1.2,d:_});let w=Ff(S.notes.length);S.notes.forEach((b,g)=>{let E=Math.max(.7,Math.min(1.8,.35+Math.log1p(b.words||0)*.2)),I=.9+9*Math.sqrt(Math.max(0,e(b))),[R,k]=w[g];h.push({n:b,x:S.x+R*Sh,z:S.z+k*Sh,w:E,h:I,kind:"tower",d:_,level:$_(b,n,s)}),d.add(b.id)}),S.moc&&(h.push({n:S.moc,x:S.x,z:S.z+o/2-1.3,w:1.4,h:1.1,kind:"hall",d:_,level:2}),d.add(S.moc.id)),S.cars=Math.round(2+10*Math.min(1,S.notes.reduce((b,g)=>b+n(g),0)/6))});let u=p+(l-1)*o+o/2+3,M=Math.max(a*o-4,8);for(let S of i.nodes){if(Fe(S)||d.has(S.id))continue;let[_]=co("stall:"+S.id);h.push({n:S,x:f-o/2+2+_*M,z:u+en(S.id)%3*1.4,w:.7,h:.8,kind:"stall",d:-1,level:1})}let x=t-7*864e5,m=S=>typeof S.n.born=="string"?Date.parse(S.n.born):NaN,y=h.filter(S=>S.kind==="tower"&&m(S)>=x).sort((S,_)=>m(_)-m(S)).slice(0,15).map(S=>S.n.id);return{towers:h,pads:c,districts:r,cell:o,front:u,fresh:y,bounds:{x:[f-o/2,-f+o/2],z:[p-o/2,u+3]}}}function eM(i,t){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.fillStyle=t.wall,n.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let o=0;o<8;o++){let a=en(`${i}:${o}:${r}`)%1e3/1e3,l=a<i;n.fillStyle=l?t.lit[(o+r*3)%t.lit.length]:t.pane,n.globalAlpha=l?.55+.45*(a/i):.5,n.fillRect(o*16+3,r*16+3,10,11)}let s=new Yi(e);return s.wrapS=s.wrapT=bs,s.colorSpace=Xe,s.magFilter=ke,s}var Vn=(i,t,e)=>new Ut(i).lerp(new Ut(t),e),kf="#e5e7eb",bh="#facc15",Df="#5e626d",nM="#6b7280",iM={night:!1,stage:{fog:[55,170],ambient:.6,glow:{strength:.3,radius:.4,threshold:.85}},sky:i=>i<5||i>=21?"#4f5fc4":i<8?"#f9a8d4":i<17?"#7dd3fc":"#fb923c",ground:"#6b8f71",sheet:{wall:"#d9dbe3",pane:"#3d4352",lit:["#ffd977","#ffe9a8","#ffc94d"]},windows:"#ffd977",stale:{color:Df,word:"grey"},beacon:{color:"#ef4444",name:"red"},stall:"#a8a29e",arc:"#ffd977",lamp:"#ffe2a0",glow:"#fff2b0",wall:(i,t)=>t===0?Vn(i,Df,.72):Vn(i,"#ffffff",.18),lane:(i,t,e,n)=>({y:.1,z:(e%2?1:-1)*(n/2-.3),c:e%2?"#fef08a":"#f87171"})},sM={night:!0,stage:{fog:[55,170],ambient:.4,glow:{strength:.55,radius:.55,threshold:.62}},sheet:{wall:"#2a2a36",pane:"#3a3a4a",lit:["#22d3ee","#f472b6","#facc15","#a5f3fc"]},windows:"#22d3ee",stale:{color:nM,word:"dark"},beacon:{color:"#fb7185",name:"pink"},stall:"#facc15",arc:"#22d3ee",lamp:"#ff9be0",glow:"#e0f2fe",wall:(i,t)=>Vn(i,"#ffffff",t===0?.55:.3).multiplyScalar(t===0?.5:1),lane:(i,t,e,n)=>({y:4+t*8,z:(i-.5)*(n-3),c:e%3?"#fca5a5":"#e0f2fe"})},Lf=i=>i&&i.night?sM:iM,rM=i=>({stat:t=>`${vt(t.towers,"building")} \xB7 ${t.fresh} new this week \xB7 tallest: ${t.tallest}`,plain:`Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${i.stale.word} building has been left alone for a long time.`,about:`Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${i.stale.word} is stale. A crane stands on a note written this week, a ${i.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, and a stall on the street is a note in no topic.`,legend:[{color:i.windows,text:"height = relied on, windows = recent"},{color:i.stale.color,text:`${i.stale.word} = stale`},{color:bh,text:"crane = new this week"},{color:i.beacon.color,text:"beacon = open task"},{color:kf,text:"hall = the topic's map"}]}),Bf={id:"city",name:"City",hint:"Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",home:{yaw:.55,pitch:.38,dist:58,min:12,max:140},stage:i=>Lf(i).stage,actions:["graph","look"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Lf(n),h=rM(l),c=tM(e),d=c.towers,f=d.filter(A=>A.kind!=="stall");if(f.length<3){let A=()=>vt(d.length,"note");return t.stat(A()),t.controls({at:"centre",lines:["City needs notes in topics, linked to one another.",`${vt(f.length,"building")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:A,today:()=>null,api:{empty:!0}}}let p=new Map(d.map(A=>[A.n.id,A])),u=A=>A.n.name,M=A=>(i.scene.add(A),A),x=A=>A.kind==="stall"?l.stall:A.kind==="hall"?kf:o.palette[(A.n.cluster||0)%o.palette.length],m=new Map,y=(A,Q)=>{m.has(A)||m.set(A,new Set),m.get(A).add(Q)};for(let A of e.links)A.kind!=="wanted"&&p.has(A.source)&&p.has(A.target)&&(y(A.source,A.target),y(A.target,A.source));let S=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,_=new $t,w=typeof n.hour=="number"?n.hour:new Date().getHours(),b=w<5||w>=21,g=new Ut(o.bg).getHSL({}).l<.5,E=l.sky?l.sky(w):null,I=null;!E&&l.stage.glow&&i.sky({top:"#04060c",haze:"#0e121c"}),E&&(i.sky({top:Vn(o.bg,E,g?0:.3),haze:Vn(o.bg,E,g?.025:.1),stars:b&&g?160:0}),I=M(new se(new ai(Math.max(c.bounds.x[1]-c.bounds.x[0],c.cell*3)*4,48).rotateX(-Math.PI/2),new ce({color:Vn(l.ground,o.bg,g?.94:.45)}))),I.position.set((c.bounds.x[0]+c.bounds.x[1])/2,-.16,c.front),I.userData.backdrop=!0);let R=M(new ge(new Re(1,.1,1),new ce,c.pads.length));c.pads.forEach((A,Q)=>{R.setMatrixAt(Q,_.makeScale(A.size,1,A.size).setPosition(A.x,-.05,A.z)),R.setColorAt(Q,Vn(o.palette[c.districts[A.d].cluster%o.palette.length],o.bg,.86))});let k=M(new se(new Re(c.bounds.x[1]-c.bounds.x[0],.1,5),new ce({color:Vn(l.stall,o.bg,.9)})));k.position.set((c.bounds.x[0]+c.bounds.x[1])/2,-.06,c.front+.5);let D=[0,1,2].map(A=>{let Q=d.filter(nt=>nt.level===A&&nt.kind==="tower"),at=[],X=[],lt=[];Q.forEach(nt=>{let it=nt.w/2,gt=en(nt.n.id)%8/8;for(let[wt,Ct,H,yt]of[[-it,-it,it,-it],[it,-it,it,it],[it,it,-it,it],[-it,it,-it,-it]]){let ct=at.length/3,Rt=Math.hypot(H-wt,yt-Ct)/4,Et=nt.h/4;at.push(nt.x+wt,0,nt.z+Ct,nt.x+H,0,nt.z+yt,nt.x+H,nt.h,nt.z+yt,nt.x+wt,nt.h,nt.z+Ct),X.push(gt,0,gt+Rt,0,gt+Rt,Et,gt,Et),lt.push(ct,ct+1,ct+2,ct,ct+2,ct+3)}});let _t=new he().setAttribute("position",new Gt(at,3)).setAttribute("uv",new Gt(X,2)).setAttribute("color",new Gt(new Float32Array(at.length),3));_t.setIndex(lt);let C=M(new se(_t,new ce({map:eM([.04,.28,.7][A],l.sheet),vertexColors:!0,side:ye})));return C.frustumCulled=!1,{list:Q,geo:_t,mesh:C}}),B=M(new ge(new Re(1,1,1),new ce,d.length));B.frustumCulled=!1;let T=d.filter(A=>A.n.tasks>0),z=M(new ge(new me(1,10,8),new ce({color:l.beacon.color}),Math.max(T.length,1)));z.count=T.length,z.frustumCulled=!1;let L=A=>A.kind==="tower"&&A.h>4?Math.min(1.4,A.h*.12):0;T.forEach((A,Q)=>z.setMatrixAt(Q,_.makeScale(.28,.28,.28).setPosition(A.x,A.h+L(A)+.35,A.z)));let G=d.filter(A=>L(A)>0),V=M(new ge(new Re(1,1,1),new ce,Math.max(G.length,1)));V.count=G.length,V.frustumCulled=!1,G.forEach((A,Q)=>{let at=L(A);V.setMatrixAt(Q,_.makeScale(A.w*.66,at,A.w*.66).setPosition(A.x,A.h+.12+at/2,A.z)),V.setColorAt(Q,l.wall(x(A),A.level).multiplyScalar(.7))});let j=G.filter(A=>en(A.n.id)%3===0),tt=M(new ge(new Re(1,1,1),new ce,Math.max(j.length,1)));tt.count=j.length,tt.frustumCulled=!1,j.forEach((A,Q)=>{let at=1.2+en(A.n.id)%5*.35;tt.setMatrixAt(Q,_.makeScale(.05,at,.05).setPosition(A.x,A.h+.12+L(A)+at/2,A.z)),tt.setColorAt(Q,Vn(x(A),"#ffffff",.4))});let K=c.districts.flatMap(A=>Array.from({length:A.cars},(Q,at)=>{let[X,lt]=co(`car:${A.cluster}:${at}`);return{d:A,u:X,v:(.02+lt*.05)*(at%2?1:-1),...l.lane(X,lt,at,c.cell)}})),Z=M(new ge(new Re(.7,.12,.14),new ce,Math.max(K.length,1)));Z.count=K.length,Z.frustumCulled=!1,K.forEach((A,Q)=>Z.setColorAt(Q,new Ut(A.c)));let Y=M(new $e(new he,new ze({color:l.arc,transparent:!0,opacity:.9})));Y.frustumCulled=!1;let J=c.fresh.map(A=>p.get(A)),F=d.filter(A=>A.kind==="hall"),et=[];for(let A of J)et.push([A.x+A.w/2,A.h+.8,A.z+A.w/2,.09,1.6,.09,bh],[A.x+A.w/2-.45,A.h+1.55,A.z+A.w/2,1.5,.09,.09,bh]);for(let A of F)et.push([A.x,A.h+.7,A.z,.07,1.4,.07,"#94a3b8"],[A.x+.32,A.h+1.2,A.z,.6,.36,.05,o.palette[c.districts[A.d].cluster%o.palette.length]]);let pt=M(new ge(new Re(1,1,1),new ce,Math.max(et.length,1)));pt.count=et.length,pt.frustumCulled=!1,et.forEach(([A,Q,at,X,lt,_t,C],nt)=>{pt.setMatrixAt(nt,_.makeScale(X,lt,_t).setPosition(A,Q,at)),pt.setColorAt(nt,new Ut(C))});let dt=d.filter(A=>A.kind==="tower").sort((A,Q)=>Q.h-A.h)[0]||null,xt=n.selected&&p.has(n.selected)?n.selected:null,Tt=null,bt=null,Nt=S,It=()=>Tt||xt,Ft=new Set,Qt=A=>(bt==null||A.d===bt||A.d<0)&&(!It()||Ft.has(A.n.id)),te=d.filter(A=>A.kind==="tower"&&A.level===0),Ht=A=>te.filter(Q=>Q.d===A),Kt=()=>{let A=It()&&p.get(It());return A&&A.kind==="hall"?`${u(A)} \xB7 map of ${vt(c.districts[A.d].notes.length,"note")}`:A?`${u(A)} \xB7 ${vt(A.n.inlinks||0,"link")} in \xB7 ${A.level===0?"dark":A.level===2?"busy":"dim"}${A.n.tasks?` \xB7 ${vt(A.n.tasks,"open task")}`:""}`:h.stat({towers:d.filter(Q=>Q.kind==="tower").length,dark:te.length,districts:c.districts.length,fresh:c.fresh.length,tallest:dt?Jt(u(dt),22):""})};function st(){let A=It();if(Ft.clear(),A){Ft.add(A);for(let X of m.get(A)||[])Ft.add(X)}for(let X of D){let lt=X.geo.getAttribute("color"),_t=0;X.list.forEach(C=>{let nt=l.wall(x(C),C.level).multiplyScalar(Qt(C)?1:.16);for(let it=0;it<16;it++)lt.setXYZ(_t++,nt.r,nt.g,nt.b)}),lt.needsUpdate=!0}d.forEach((X,lt)=>{let _t=X.kind==="stall"||X.kind==="hall",C=_t?X.w:X.w*1.04;B.setMatrixAt(lt,_.makeScale(C,_t?X.h:.12,C).setPosition(X.x,_t?X.h/2:X.h+.06,X.z)),B.setColorAt(lt,Vn(x(X),o.bg,Qt(X)?X.level===0?.55:0:.85))}),B.instanceMatrix.needsUpdate=!0,B.instanceColor.needsUpdate=!0;let Q=[];if(A){let X=p.get(A);for(let lt of m.get(A)||[]){let _t=p.get(lt),C=[X.x,X.h,X.z],nt=[_t.x,_t.h,_t.z],it=[(X.x+_t.x)/2,Math.max(X.h,_t.h)+3+Math.hypot(X.x-_t.x,X.z-_t.z)*.25,(X.z+_t.z)/2],gt=C;for(let wt=1;wt<=12;wt++){let Ct=wt/12,H=[0,1,2].map(yt=>(1-Ct)*(1-Ct)*C[yt]+2*(1-Ct)*Ct*it[yt]+Ct*Ct*nt[yt]);Q.push(...gt,...H),gt=H}}}Y.geometry.setAttribute("position",new Gt(Q,3)),Y.visible=Q.length>0;let at=c.districts.map((X,lt)=>({d:X,i:lt})).filter(X=>bt==null||bt===X.i).map(({d:X})=>({text:Jt(X.name,28)+(X.moc?"":" \xB7 no map"),at:[X.x,.4,X.z+c.cell/2-.6],color:Vn(o.palette[X.cluster%o.palette.length],"#ffffff",.45).getStyle(),dy:6}));if(A){let X=p.get(A);at.unshift({text:Jt(u(X),34),at:[X.x,X.h,X.z],strong:!0,dy:-18,run:()=>Pt(A),title:`Open ${u(X)}`})}t.labels(at),t.stat(Kt()),t.chip(bt==null?null:`District: ${Jt(c.districts[bt].name,24)}`,()=>{bt=null,st(),a()})}function Pt(A){xt=A,st(),a(),s(A)}let St=A=>{bt=null,xt=A,st(),a()},zt=A=>{bt=A,xt=null,st(),a()},kt=c.districts.map((A,Q)=>[Ht(Q).length,Q]).sort((A,Q)=>Q[0]-A[0])[0],$=d.filter(A=>A.kind==="stall"),le=[...te].sort((A,Q)=>Q.h-A.h)[0],jt=[];kt&&kt[0]&&jt.push({text:`${c.districts[kt[1]].name} is the darkest district: ${vt(kt[0],"stale note")}. Open the tallest and decide whether it is still true.`,label:"Show district",run:()=>zt(kt[1])}),le&&le.h>3&&jt.push({text:`${u(le)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${le.n.age} days.`,label:"Open note",run:()=>Pt(le.n.id)}),T.length&&jt.push({text:`${vt(T.length,"building")} with a ${l.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`,label:"Open note",run:()=>Pt([...T].sort((A,Q)=>Q.h-A.h)[0].n.id)}),$.length&&jt.push({text:`${vt($.length,"note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`,label:"Open note",run:()=>Pt($[0].n.id)}),dt&&jt.unshift({text:`${u(dt)} is the tallest building: ${vt(dt.n.inlinks||0,"note")} link to it.`,label:"Show tallest",run:()=>St(dt.n.id)}),J.length&&jt.push({text:`${vt(J.length,"building")} went up this week, each with a crane. The newest is ${u(J[0])}: link it to the notes it belongs with.`,label:"Open note",run:()=>Pt(J[0].n.id)});let ne=c.districts.filter(A=>!A.moc);ne.length&&jt.push({text:`${vt(ne.length,"district")} have no town hall: the topic has no map note. The biggest is ${ne[0].name}.`,label:"Show district",run:()=>zt(c.districts.indexOf(ne[0]))}),t.explain({plain:h.plain,about:h.about,legend:h.legend,insights:jt}),t.controls({lines:["Pick a building to see what it links to"],buttons:[{label:l.night?"Day":"Night",title:l.night?"Show the city by day":"Show the city at night",run:()=>r("look",{night:!l.night})}]}),st();let N=performance.now(),Mt=(A,Q)=>[A.d.x+(((A.u+A.v*Q)%1+1)%1-.5)*(c.cell-2),A.y,A.d.z+A.z],ft=[],ot=4.8;for(let A of c.pads)for(let Q=0;Q<=Math.floor(A.size/ot);Q++){let at=-A.size/2+.3+Q*ot;ft.push([A.x+at,.5,A.z-A.size/2+.3],[A.x+at,.5,A.z+A.size/2-.3])}let P=be(ft.length,A=>ft[A],{size:3,color:l.lamp,opacity:.8});M(P.object);let v=be(K.length,(A,Q)=>Mt(K[A],Q),{size:3.5,color:l.glow,opacity:.9});M(v.object);let O=A=>{v.tick(A),K.forEach((Q,at)=>Z.setMatrixAt(at,_.makeTranslation(...Mt(Q,A)))),Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0)};O(0);let q=0;return{targets:()=>d.filter(A=>bt==null||A.d===bt||A.d<0).map(A=>({at:[A.x,A.h/2,A.z],r:Math.max(A.w*.7,Math.min(A.h*.3,1.5)),key:{kind:"note",id:A.n.id,tip:`${u(A)}${A.level===0?" \xB7 dark":""}${A.n.tasks?` \xB7 ${vt(A.n.tasks,"open task")}`:""}`}})),click(A){A.kind==="note"&&Pt(A.id)},hover(A){let Q=A&&A.kind==="note"?A.id:null;Q!==Tt&&(Tt=Q,st())},update(A){"selected"in A&&(xt=A.selected&&p.has(A.selected)?A.selected:null,st())},frame(){if(Nt)return;let A=(performance.now()-N)/1e3;z.visible=Math.sin(A*4)>-.3,O(A),clearTimeout(q),q=setTimeout(a,33)},stat:Kt,today:()=>kt&&kt[0]?{text:`Darkest district: ${c.districts[kt[1]].name} \xB7 ${vt(kt[0],"stale note")}`,label:"Go there",run:()=>zt(kt[1])}:null,api:{night:()=>l.night,back:()=>i.camera.position.distanceTo(i.centre),sky:()=>E?{hour:w,glow:E,stars:b&&g}:null,layout:()=>c,selected:()=>xt,district:()=>bt==null?null:c.districts[bt].cluster,hold(){Nt=!0,z.visible=!0,a()},towers:()=>d.filter(A=>A.kind==="tower").length,stalls:()=>$.length,dark:()=>te.length,halls:()=>F.length,cranes:()=>J.length,tallest:()=>dt?dt.n.id:null},dispose(){Nt=!0,clearTimeout(q);for(let A of[R,k,...I?[I]:[],B,z,Z,Y,pt,V,tt,...D.map(Q=>Q.mesh)])A.material.map&&A.material.map.dispose()}}}};var kl=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],Vf=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Js=3.2,ho=1.5,zf=1.2,oM=2.2,wh=12,Gf=3,Ll="#fde047",Of="#f87171",gi=90,Th=-1,ki=[{upTo:7,short:"\u22641 wk",long:"up to a week"},{upTo:30,short:"\u22641 mo",long:"1 to 4 weeks"},{upTo:gi,short:"\u22643 mo",long:"1 to 3 months"},{upTo:365,short:"\u22641 yr",long:"3 to 12 months"},{upTo:1/0,short:"1 yr+",long:"over a year"}],Ah=i=>ki.findIndex(t=>i<=t.upTo),cn=i=>(i.taskAge!=null?i.taskAge:i.age)||0,aM=[{key:"wd",n:7,name:"WEEK",labels:kl},{key:"mo",n:12,name:"YEAR",labels:Vf}],lM={key:"age",n:ki.length,name:"WAITING",labels:ki.map(i=>i.short)},Jn=(i,t)=>i/t*2*Math.PI-Math.PI/2;function cM(i){let t=new Map(i.clusters.map(c=>[c.id,c.name])),e=i.nodes.filter(c=>!Fe(c)&&c.tasks>0),n=(c,d,f,p)=>({cluster:c,name:d,wd:f?f.wd:new Array(7).fill(0),mo:f?f.mo:new Array(12).fill(0),tot:f?f.wd.reduce((u,M)=>u+M,0):0,tasked:[...p].sort((u,M)=>cn(M)-cn(u)||(u.id<M.id?-1:1)),tasks:p.reduce((u,M)=>u+M.tasks,0)}),s=i.rhythm||{},r=[...t.keys()].map(c=>n(c,t.get(c),s[c],e.filter(d=>d.cluster===c))).filter(c=>c.tot>=Gf||c.tasks).sort((c,d)=>c.tot-d.tot||c.tasks-d.tasks||c.cluster-d.cluster),a=e.filter(c=>!t.has(c.cluster)).length>0||r.slice(0,-wh).some(c=>c.tasks),l=r.slice(-(a?wh-1:wh));if(!a)return l;let h=new Set(l.map(c=>c.cluster));return[n(Th,"Other topics",null,e.filter(c=>!h.has(c.cluster))),...l]}function hM(i,t=new Date,e=!1){let n=cM(i),s=Js+n.length*ho,r=2*s+6,o=n.some(u=>u.tot>=Gf),a=n.flatMap(u=>u.tasked),l=[...o?aM:[],...a.length?[lM]:[]],h=[],c=l.map((u,M)=>{let x=new Array(u.n).fill(0);n.forEach((y,S)=>{let _=u.key==="age"?ki.map((g,E)=>y.tasked.filter(I=>Ah(cn(I))===E)):null,w=_?_.map(g=>g.length):y[u.key],b=Math.max(1,...w);for(let g=0;g<u.n;g++){let E=w[g],I=E/b;x[g]+=E,h.push({dial:M,ring:S,s:g,v:E,t:I,cluster:y.cluster,a0:Jn(g,u.n),a1:Jn(g+1,u.n),r0:Js+S*ho,r1:Js+S*ho+zf,h:E?.15+oM*I:.04,..._?{tasks:_[g].reduce((R,k)=>R+k.tasks,0),holding:E>0&&ki[g].upTo>gi}:{}})}});let m=(M-(l.length-1)/2)*r;return{...u,centre:e?[0,m]:[m,0],totals:x,peak:x.indexOf(Math.max(...x))}}),d=(t.getDay()+6)%7,f=new Date(t.getFullYear(),t.getMonth()+1,0).getDate(),p=t.getMonth();return{rings:c.length?n:[],dials:c,cells:h,rOut:s,now:{wd:d,mo:p,frac:{wd:(d+(t.getHours()+t.getMinutes()/60)/24)/7,mo:(p+(t.getDate()-1+t.getHours()/24)/f)/12}},tasks:a.reduce((u,M)=>u+M.tasks,0),notes:a.length,holding:a.filter(u=>cn(u)>gi).length}}var Eh=(i,t)=>i[t].indexOf(Math.max(...i[t])),Hf={id:"clock",name:"Heat clock",hint:"When topics come up, and how long their open tasks have waited",home:{yaw:0,pitch:1.5,dist:60,fill:.87,min:20,max:140,minPitch:.55,maxPitch:1.5,pan:!0},stage:{fog:!1,ambient:1,glow:{strength:.3,radius:.4,threshold:.8}},actions:["graph","triage"],build({stage:i,frame:t,orbit:e,lift:n,data:s,inputs:r,onOpen:o,onAction:a,theme:l,invalidate:h}){let c=(i.camera.aspect||1)<1,d=hM(s,r.now||new Date,c),f=N=>(i.scene.add(N),N);if(d.rings.length<1){let N=()=>"Nothing to show yet";return t.stat(N()),t.controls({at:"centre",lines:["The Heat clock shows when each topic comes up in your daily notes, and how long open tasks have waited.","There is nothing to show yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>a("graph")}]}),{targets:()=>[],click(){},update(){},stat:N,today:()=>null,api:{empty:!0}}}let p=N=>N===Th?"#94a3b8":l.palette[Math.max(0,s.clusters.findIndex(Mt=>Mt.id===N))%l.palette.length],u=d.dials.filter(N=>N.key!=="age"),M=new Ut("#1f2933"),x=new Ut("#1a2027"),m=new Ut,y=new Ut,S=(N,Mt,ft)=>[N.centre[0]+Math.cos(Mt)*ft,N.centre[1]+Math.sin(Mt)*ft];i.sky({top:"#02040a",haze:"#070b14"});let _=[],w=[],b=N=>N.n<9?3:2,g=(...N)=>{for(let Mt of N)_.push(Mt[0],Mt[1],Mt[2])};for(let N of d.cells){let Mt=d.dials[N.dial],ft=_.length/3,ot=b(Mt),P=(N.a1-N.a0)/ot,v=.012,O=(Q,at,X)=>{let[lt,_t]=S(Mt,Q,at);return[lt,X,_t]};for(let Q=0;Q<ot;Q++){let at=N.a0+Q*P+(Q===0?v:0),X=N.a0+(Q+1)*P-(Q===ot-1?v:0);g(O(at,N.r0,N.h),O(X,N.r0,N.h),O(X,N.r1,N.h),O(at,N.r0,N.h),O(X,N.r1,N.h),O(at,N.r1,N.h)),g(O(at,N.r1,0),O(X,N.r1,0),O(X,N.r1,N.h),O(at,N.r1,0),O(X,N.r1,N.h),O(at,N.r1,N.h)),g(O(at,N.r0,0),O(X,N.r0,N.h),O(X,N.r0,0),O(at,N.r0,0),O(at,N.r0,N.h),O(X,N.r0,N.h))}let q=N.a0+v,A=N.a1-v;g(O(q,N.r0,0),O(q,N.r1,0),O(q,N.r1,N.h),O(q,N.r0,0),O(q,N.r1,N.h),O(q,N.r0,N.h)),g(O(A,N.r0,0),O(A,N.r1,N.h),O(A,N.r1,0),O(A,N.r0,0),O(A,N.r0,N.h),O(A,N.r1,N.h)),w.push([ft,_.length/3-ft,ot*6])}let E=new he().setAttribute("position",new Gt(_,3)),I=new Gt(new Float32Array(_.length),3);E.setAttribute("color",I),f(new se(E,new ce({vertexColors:!0,side:ye}))).frustumCulled=!1;let R=[],k=(N,Mt,ft)=>{for(let ot=0;ot<96;ot++){let[P,v]=S(N,ot/96*2*Math.PI,Mt),[O,q]=S(N,(ot+1)/96*2*Math.PI,Mt);ft.push(P,.02,v,O,.02,q)}};d.dials.forEach(N=>{k(N,Js-.6,R),k(N,d.rOut+.7,R);for(let Mt=0;Mt<N.n;Mt++){let ft=Jn(Mt,N.n),[ot,P]=S(N,ft,d.rOut+.7),[v,O]=S(N,ft,d.rOut+1.1);R.push(ot,.02,P,v,.02,O)}});{let N=new he().setAttribute("position",new Gt(R,3));f(new $e(N,new ze({color:"#94a3b8",transparent:!0,opacity:.55})))}let D=[],B=[];u.forEach(N=>{let Mt=d.now.frac[N.key],ft=Jn(Mt*N.n,N.n),ot=d.now[N.key],P=Js-.6,v=d.rOut+.4,[O,q]=S(N,ft,P),[A,Q]=S(N,ft,v);D.push(O,.3,q,A,.3,Q);for(let at of[Jn(ot,N.n),Jn(ot+1,N.n)]){let[X,lt]=S(N,at,P),[_t,C]=S(N,at,v);B.push(X,.3,lt,_t,.3,C)}});let T=(N,Mt)=>{let ft=new he().setAttribute("position",new Gt(N,3));return f(new $e(ft,new ze({color:Ll,transparent:!0,opacity:Mt})))};T(D,1);let z=T(B,.55),L=u.map(N=>{let Mt=Jn(d.now.frac[N.key]*N.n,N.n),[ft,ot]=S(N,Mt,d.rOut+.4),P=f(new se(new me(.4,12,8),new ce({color:Ll})));return P.position.set(ft,.3,ot),P}),G=new Map(d.rings.map(N=>[N.cluster,N])),V=N=>(N===Th?G.get(N).tasked:s.nodes.filter(Mt=>Mt.cluster===N&&!Fe(Mt))).slice().sort((Mt,ft)=>ft.inlinks+ft.outlinks-(Mt.inlinks+Mt.outlinks)||(Mt.id<ft.id?-1:1)),j=new Map(d.rings.flatMap(N=>N.tasked.map(Mt=>[Mt.id,{n:Mt,cluster:N.cluster}]))),tt=null,K=null,Z=null,Y=null,J=N=>d.dials[N.dial].key==="age",F=N=>J(N)?ki[N.s].long:d.dials[N.dial].labels[N.s],et=N=>Math.round(100*N.v/Math.max(1,G.get(N.cluster).tot)),pt=new Map(d.cells.map((N,Mt)=>[`${N.dial}:${N.ring}:${N.s}`,Mt])),dt=N=>{let Mt=j.get(N);return Mt&&d.cells.find(ft=>J(ft)&&ft.cluster===Mt.cluster&&ft.s===Ah(cn(Mt.n)))},xt=N=>G.get(N.cluster).tasked.filter(Mt=>Ah(cn(Mt))===N.s),Tt=N=>`${Jt(G.get(N.cluster).name,28)} \xB7 ${F(N)} \xB7 `+(J(N)?`${vt(N.v,"note")} \xB7 ${vt(N.tasks,"open task")}`:vt(N.v,"mention")),bt=()=>u.map(N=>N.labels[N.peak]).join(" \xB7 "),Nt=()=>{if(Y!=null)return Tt(d.cells[Y]);if(Z){let N=j.get(Z).n;return`${Jt(N.name,28)} \xB7 ${vt(N.tasks,"open task")} \xB7 waiting ${vt(cn(N),"day")}`}if(K!=null)return Tt(d.cells[K]);if(tt!=null){let N=G.get(tt);return[Jt(N.name,28),...N.tot?[`busiest ${kl[Eh(N,"wd")]} \xB7 ${Vf[Eh(N,"mo")]} \xB7 ${vt(N.tot,"mention")}`]:[],...N.tasks?[vt(N.tasks,"open task")]:[]].join(" \xB7 ")}return[vt(d.rings.length,"topic"),...u.length?[`busiest ${bt()}`]:[],...d.tasks?[vt(d.tasks,"open task")]:[]].join(" \xB7 ")};function It(){let N=I.array;d.cells.forEach((ft,ot)=>{let P=tt==null||ft.cluster===tt,[v,O,q]=w[ot],A=ot===Y||ot===K;ft.v?y.copy(M).lerp(m.set(ft.holding?Of:p(ft.cluster)),ft.holding?.45+.55*ft.t:.15+.85*ft.t):y.copy(x),P||y.multiplyScalar(.3),A&&y.lerp(m.set(l.fg),.35);for(let Q=0;Q<O;Q++){let at=Q<q?1:.62;N[(v+Q)*3]=y.r*at,N[(v+Q)*3+1]=y.g*at,N[(v+Q)*3+2]=y.b*at}}),I.needsUpdate=!0;let Mt=[];if(d.dials.forEach(ft=>{let ot=ft.key==="age"?null:d.now[ft.key];ft.labels.forEach((P,v)=>{let O=(Jn(v,ft.n)+Jn(v+1,ft.n))/2,[q,A]=S(ft,O,d.rOut+1.6);Mt.push({text:P,at:[q,0,A],color:v===ot?Ll:ft.key==="age"&&ki[v].upTo>gi?"#fecaca":"#e2e8f0"})}),Mt.push({text:ft.name,at:[ft.centre[0],0,ft.centre[1]],dy:-11,color:"#94a3b8"},{text:ft.key==="age"?`${d.holding} past ${gi} days`:`busiest: ${ft.labels[ft.peak]}`,at:[ft.centre[0],0,ft.centre[1]],dy:11,color:"#f8fafc"})}),tt!=null){let ft=V(tt)[0],ot=G.get(tt),P=d.dials[0],v=d.rings.indexOf(ot),[O,q]=S(P,Jn(0,P.n),Js+v*ho+zf/2);Mt.push({text:Jt(ot.name,26),at:[O,.5,q],strong:!0,dy:-10,...ft?{run:()=>o(ft.id),title:`Open ${ft.name}`}:{}})}if(Z){let ft=dt(Z),ot=d.dials[ft.dial],[P,v]=S(ot,(ft.a0+ft.a1)/2,(ft.r0+ft.r1)/2),O=j.get(Z).n;Mt.unshift({text:Jt(O.name,30),at:[P,ft.h+.5,v],strong:!0,dy:-18,run:()=>st(Z),title:`Open ${O.name}`})}t.labels(Mt),t.stat(Nt())}let Ft=()=>{It(),jt(),h()};function Qt(N){tt=tt===N&&K==null&&!Z?null:N,K=Z=null,Ft()}function te(N){let Mt=d.cells[N],ft=K===N&&!Z;K=ft?null:N,tt=ft?null:Mt.cluster,Z=null,Ft()}function Ht(){tt=K=Z=null,Ft()}function Kt(N){let Mt=j.get(N);Mt&&(Z=N,tt=Mt.cluster,K=Y=null,Ft())}function st(N){Kt(N),o(N)}let Pt=()=>a("triage"),St=d.rings.flatMap(N=>N.tasked).filter(N=>cn(N)>gi).sort((N,Mt)=>cn(Mt)-cn(N)),zt=d.rings.flatMap(N=>N.tasked).sort((N,Mt)=>cn(Mt)-cn(N))[0],kt=d.rings.filter(N=>N.tot>=10).map(N=>({r:N,k:Math.max(...N.wd)/N.tot})).sort((N,Mt)=>Mt.k-N.k)[0],$=[];St.length&&$.push({text:`${vt(St.length,"note")} ${St.length===1?"has":"have"} a task waiting more than ${gi} days. Each is either still wanted or can be crossed off.`,label:"Triage",run:Pt}),zt&&cn(zt)>30&&$.push({text:`${Jt(zt.name,40)} has waited longest: ${cn(zt)} days.`,label:"Open note",run:()=>st(zt.id)}),u.length&&$.push({text:`Mentions peak on ${u[0].labels[u[0].peak]} and in ${u[1].labels[u[1].peak]}.`,label:"Busiest topic",run:()=>Qt(d.rings[d.rings.length-1].cluster)}),kt&&kt.k>.3&&$.push({text:`${kt.r.name} clusters on ${kl[Eh(kt.r,"wd")]}: ${Math.round(kt.k*100)}% of its mentions.`,label:"Show its ring",run:()=>Qt(kt.r.cluster)}),t.explain({plain:"Picture clock faces where each topic is a ring. On the week and year faces a cell glows when the topic comes up in your daily notes then. On the Waiting face a cell shows notes whose open tasks have sat that long, red past three months.",about:"Each ring is a topic, the busiest outside. On the week and year dials a cell's heat, and its height when you tilt, is that topic's share of its own mentions that fall on that weekday or month. It counts mentions in daily notes, not hours worked, and the yellow hand is right now. On the Waiting dial each note with open tasks counts once, by how long its oldest task has waited; pick a cell to open its notes and tick tasks off.",legend:[{color:l.fg,text:"bright, tall cell: the topic's fullest slot"},{color:"#1f2933",text:"dark cell: rarely, or nothing waiting"},...d.tasks?[{color:Of,text:`tasks waiting ${gi}+ days`}]:[],...u.length?[{color:Ll,text:"now"}]:[]],insights:$});let le=N=>{let Mt=((s.timeline||{}).clusters||{})[N];return!Mt||Mt.length<2?[]:[`This week ${vt(Mt[Mt.length-1],"mention")} \xB7 usual ${(Mt.slice(0,-1).reduce((ft,ot)=>ft+ot,0)/(Mt.length-1)).toFixed(1)}`]};function jt(){let N=K!=null||Z,Mt=tt!=null&&!N?V(tt)[0]:null,ft=Z?dt(Z):K!=null?d.cells[K]:null,ot=ft?xt(ft).slice(0,3):[];t.controls({lines:ft?[`${G.get(ft.cluster).name} \xB7 ${ki[ft.s].long}`,...le(ft.cluster)]:tt!=null?[G.get(tt).name,...le(tt)]:["Pick a cell to see its topic"],buttons:[...ot.map(P=>({label:Jt(P.name,18),title:`Open ${P.name}, ${vt(P.tasks,"open task")}, waiting ${vt(cn(P),"day")}`,run:()=>st(P.id)})),...Mt?[{label:`Open ${Jt(Mt.name,18)}`,title:`Open ${Mt.name}, the topic's most linked note`,run:()=>o(Mt.id)}]:[],...d.tasks?[{label:"Triage",title:"Go through the open tasks one by one",run:Pt}]:[],...tt!=null?[{label:"Clear",title:"Show every topic again",run:Ht}]:[],{label:e.tilted?"Flat":"Tilt",title:e.tilted?"Look straight down again":"Tilt into 3D: a cell is as tall as its heat",run:n}]})}r.selected&&Kt(r.selected),jt(),It();let ne=d.rings[d.rings.length-1];return{targets:()=>d.cells.map((N,Mt)=>{let ft=d.dials[N.dial],ot=(N.a0+N.a1)/2,[P,v]=S(ft,ot,(N.r0+N.r1)/2),O=(N.a1-N.a0)*(N.r0+N.r1)/2,q=`${G.get(N.cluster).name} \xB7 ${F(N)} \xB7 `+(J(N)?`${vt(N.v,"note")}, ${vt(N.tasks,"open task")}`:`${vt(N.v,"mention")} (${et(N)}%)`);return{at:[P,N.h/2,v],r:Math.max(.55,Math.min(ho*.6,O*.4)),key:{kind:"ring",id:N.cluster,cell:Mt,tip:q}}}),click(N){if(N.kind!=="ring")return;let Mt=d.cells[N.cell];J(Mt)&&Mt.v?te(N.cell):Qt(N.id)},hover(N){let Mt=N&&N.kind==="ring"?N.cell:null;Mt!==Y&&(Y=Mt,It())},update(N){!("selected"in N)||N.selected===Z||(j.has(N.selected)?Kt(N.selected):Z&&Ht())},tick(N){let Mt=.5+.5*Math.sin(N*2*Math.PI/4);L.forEach(ft=>ft.scale.setScalar(.85+.45*Mt)),z.material.opacity=.3+.5*Mt},stat:Nt,today(){if(St.length)return{text:`${vt(St.length,"note")} ${St.length===1?"has":"have"} tasks waiting ${gi}+ days \xB7 oldest: ${Jt(St[0].name,30)} (${cn(St[0])} days)`,label:"Triage",run:Pt};if(!u.length)return null;let N=d.now.wd,Mt=d.rings.filter(ot=>ot.tot).map(ot=>({r:ot,k:ot.wd[N]/ot.tot})).sort((ot,P)=>P.k-ot.k)[0],ft=Mt&&V(Mt.r.cluster)[0];return Mt&&Mt.k>0?{text:`It is ${kl[N]}: ${Jt(Mt.r.name,30)} usually comes up most on this day (${Math.round(Mt.k*100)}% of its mentions)`,label:ft?"Open note":"Show ring",run:()=>ft?o(ft.id):Qt(Mt.r.cluster)}:null},relabel:()=>jt(),fits:N=>N<1===c,api:{beadScale:()=>L[0]?L[0].scale.x:null,layout:()=>d,focus:()=>tt,selected:()=>Z,hovered:()=>Y,tilted:()=>e.tilted,rings:()=>d.rings.length,cells:()=>d.cells.length,vertical:()=>c,cell:(N,Mt,ft)=>pt.get(`${N}:${Mt}:${ft}`),top:()=>ne&&ne.cluster},dispose(){}}}};var uM=4,dM=1.3,fM=1.15,Jf=4,Wf="#f87171",Zf="#fde047",Yf="#22d3ee",pM=2.399963;function mM(i,t){let e=new Map(t.ids.map((u,M)=>[u,M])),n=je(i.nodes),s=Di(i),r=new Map,o=new Map,a=(u,M,x)=>{u.has(M)||u.set(M,[]),u.get(M).push(x)};for(let[u,M]of t.edges)a(r,t.ids[u],t.ids[M]),a(o,t.ids[M],t.ids[u]);let l=i.nodes.filter(u=>e.has(u.id)&&!Fe(u)&&!u.isolated),h=Math.max(2,Math.ceil(Math.max(1,...l.map(u=>t.level[e.get(u.id)])))),c=Array.from({length:h},()=>[]);for(let u of l)c[Math.max(0,Math.min(h-1,Math.round(t.level[e.get(u.id)])-1))].push(u);let d=[];c.forEach((u,M)=>{u.sort((x,m)=>x.cluster-m.cluster||n(m)-n(x)),u.forEach((x,m)=>{let y=t.level[e.get(x.id)],S=fM*Math.sqrt(m+.5)*1.5,_=m*pM,w=(o.get(x.id)||[]).length;d.push({n:x,x:S*Math.cos(_),z:S*Math.sin(_),y:y-1,r:.3+.9*Math.sqrt(Math.max(0,n(x))),level:y,band:M,reliedOn:w,leansOn:(r.get(x.id)||[]).length,endangered:w>=Jf&&s(x)})})});let f=Math.max(4,...d.map(u=>Math.hypot(u.x,u.z)))+2,p=Math.max(uM,dM*f/(h-1));for(let u of d)u.y*=p;return{notes:d,bands:c.map(u=>u.length),radius:f,gap:p,up:u=>o.get(u)||[],down:u=>r.get(u)||[]}}var Xf=(i,t,e)=>new Ut(i).lerp(new Ut(t),e),jf={id:"foodweb",name:"Food web",hint:"Which notes feed which: the notes everything rests on at the base, logs and plans on top, stale ones others rest on in red",home:{yaw:.6,pitch:.3,dist:46,min:10,max:130},stage:{fog:[60,190],ambient:.5},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=mM(e,n.web),h=l.notes,c=n.web.stats,d=V=>(i.scene.add(V),V);if(h.length<3){let V=()=>vt(h.length,"note");return t.stat(V()),t.controls({at:"centre",lines:["The Food web needs notes that link to one another.",`${vt(h.length,"note")} so far.`],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:V,today:()=>null,api:{empty:!0}}}let f=new Map(h.map(V=>[V.n.id,V])),p=V=>V.n.name,u=new $t,M=V=>V.endangered?Wf:o.palette[(V.n.cluster||0)%o.palette.length],x=l.bands.map((V,j)=>{if(!V)return null;let tt=d(new se(new ai(l.radius,48),new ce({color:Xf(o.palette[j%o.palette.length],o.bg,.9),transparent:!0,opacity:.55,side:ye})));return tt.rotation.x=-Math.PI/2,tt.position.y=j*l.gap-.4,tt.frustumCulled=!1,tt}),m=d(new ge(new me(1,14,10),new ce,h.length));m.frustumCulled=!1;let y=V=>d(new $e(new he,new ze({color:V,transparent:!0,opacity:.9}))),S=y(Zf),_=y(Yf);S.frustumCulled=_.frustumCulled=!1;let w=n.selected&&f.has(n.selected)?n.selected:null,b=null,g=()=>b||w,E=new Set,I=h.filter(V=>V.endangered),R=V=>V.endangered?" \xB7 stale, others rest on it":"",k=()=>{let V=g()&&f.get(g());return V?`${p(V)} \xB7 rests on ${vt(V.leansOn,"note")} \xB7 ${vt(V.reliedOn,"note")} rest on it${R(V)}`:`mean level ${c.mean.toFixed(1)} \xB7 top ${c.maxLevel.toFixed(1)} \xB7 incoherence ${c.incoherence.toFixed(2)} \xB7 ${vt(I.length,"endangered note")}`},D=(V,j,tt)=>tt.push(V.x,V.y,V.z,j.x,j.y,j.z);function B(){let V=g();E.clear(),V&&(E.add(V),l.up(V).forEach(Z=>E.add(Z)),l.down(V).forEach(Z=>E.add(Z))),h.forEach((Z,Y)=>{m.setMatrixAt(Y,u.makeScale(Z.r,Z.r,Z.r).setPosition(Z.x,Z.y,Z.z)),m.setColorAt(Y,Xf(M(Z),o.bg,!V||E.has(Z.n.id)?0:.8))}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0;let j=[],tt=[];if(V){let Z=f.get(V);l.up(V).forEach(Y=>f.has(Y)&&D(f.get(Y),Z,j)),l.down(V).forEach(Y=>f.has(Y)&&D(Z,f.get(Y),tt))}S.geometry.setAttribute("position",new Gt(j,3)),S.visible=j.length>0,_.geometry.setAttribute("position",new Gt(tt,3)),_.visible=tt.length>0;let K=l.bands.map((Z,Y)=>Z?{text:`${Y===0?"Level 1 \xB7 the base":"Level "+(Y+1)} (${Z})`,at:[-l.radius,Y*l.gap,0],color:"#bbf7d0"}:null).filter(Boolean);if(V){let Z=f.get(V);K.unshift({text:Jt(p(Z),34),at:[Z.x,Z.y+Z.r,Z.z],strong:!0,dy:-18,run:()=>T(V),title:`Open ${p(Z)}`})}t.labels(K),t.stat(k())}function T(V){w=V,B(),a(),s(V)}let z=[...I].sort((V,j)=>j.reliedOn-V.reliedOn)[0],L=[...h].filter(V=>V.band===0).sort((V,j)=>j.reliedOn-V.reliedOn)[0],G=[];return z&&G.push({text:`${p(z)} holds up ${vt(z.reliedOn,"note")} and has not been edited in ${z.n.age} days. Open it and decide whether it is still true.`,label:"Open note",run:()=>T(z.n.id)}),L&&L.reliedOn&&G.push({text:`${p(L)} is the most relied-on note at the base: ${vt(L.reliedOn,"note")} rest on it.`,label:"Open note",run:()=>T(L.n.id)}),t.explain({plain:"Picture a food chain. The notes everything rests on are the plants at the bottom; logs and plans that mostly point at other notes are the animals at the top. If a note at the bottom goes out of date, everything standing on it is built on something stale.",about:`A note rests on the notes it links to, so each note gets a level: the more links lead up from the base to it, the higher it sits. Level is worked out so that every link climbs by about one; incoherence ${c.incoherence.toFixed(2)} is how far the links are from a clean hierarchy (0 is a clean one, 1 shows no direction at all). A red sphere is a note ${Jf} or more notes link to that has not been edited within the vault's stale limit. Pick a note: yellow lines go to the notes resting on it, blue to the notes it rests on.`,legend:[{color:"#bbf7d0",text:"height = level, the base at the bottom"},{color:Wf,text:"stale, and others rest on it"},{color:Zf,text:"rests on the picked note"},{color:Yf,text:"the picked note rests on"}],insights:G}),t.controls({lines:["Pick a note to see what rests on it"]}),B(),{targets:()=>h.map(V=>({at:[V.x,V.y,V.z],r:Math.max(V.r*1.2,.9),key:{kind:"note",id:V.n.id,tip:`${p(V)} \xB7 level ${V.level.toFixed(1)}${R(V)}`}})),click(V){V.kind==="note"&&T(V.id)},hover(V){let j=V&&V.kind==="note"?V.id:null;j!==b&&(b=j,B())},update(V){"selected"in V&&(w=V.selected&&f.has(V.selected)?V.selected:null,B())},stat:k,today:()=>z?{text:`${p(z)} is stale and ${vt(z.reliedOn,"note")} rest on it`,label:"Open note",run:()=>T(z.n.id)}:null,api:{layout:()=>l,selected:()=>w,hold(){},notes:()=>h.length},dispose(){for(let V of[...x.filter(Boolean),m,S,_])V.geometry.dispose(),V.material.dispose()}}}};var Rh=18,gM=1.15,xM=1.3,yM=7,_M=.16,MM=.55,Qf=1.25,Bl="#f8fafc",vM=(i,t)=>{let e=t[0]-i[0],n=t[1]-i[1],s=Math.min(Math.abs(e),Math.abs(n));return[[i[0]+Math.sign(e)*s,i[1]+Math.sign(n)*s],t]};function SM(i,t){let e=new Map(i.nodes.map(m=>[m.id,m])),n=new Map(t.stations.filter(m=>e.has(m.id)).map(m=>[m.id,m])),s=t.lines.map(m=>({...m,stops:m.stops.filter(y=>n.has(y))})).filter(m=>m.stops.length>1),r=[...new Set(s.flatMap(m=>m.stops))],o=r.map(m=>n.get(m).x),a=r.map(m=>n.get(m).y),l=(Math.min(...o)+Math.max(...o))/2,h=(Math.min(...a)+Math.max(...a))/2,c=Math.max(1e-6,...r.map(m=>Math.hypot(n.get(m).x-l,n.get(m).y-h))),d=Rh/c,f=m=>[(n.get(m).x-l)*d,(n.get(m).y-h)*d],p=Math.min(yM,Math.max(xM,gM*Rh/Math.max(1,s.length-1))),u=s.map((m,y)=>{let S=(s.length-1-y)*p,_=[];return m.stops.forEach((w,b)=>{let g=f(w);if(!b)_.push([g[0],S,g[1]]);else for(let[E,I]of vM(f(m.stops[b-1]),g))_.push([E,S,I])}),{c:m.c,name:m.name,y:S,stops:m.stops,track:_}}),M=new Map;for(let m of s)m.stops.forEach((y,S)=>{if(!S)return;let _=f(y),w=f(m.stops[S-1]),b=Math.hypot(_[0]-w[0],_[1]-w[1]);for(let g of[y,m.stops[S-1]])M.set(g,Math.min(M.has(g)?M.get(g):1/0,b))});let x=r.map(m=>{let y=e.get(m),S=u.map((b,g)=>b.stops.includes(m)?g:-1).filter(b=>b>=0),[_,w]=f(m);return{id:m,n:y,x:_,z:w,lines:S,ys:S.map(b=>u[b].y),r:Math.max(_M,Math.min(MM,.26+(y.recent||0)*.02,M.get(m)*.45/Qf)),connects:S.length>1||!!y.bridge}});return{lines:u,stations:x,gap:p,radius:Rh}}var qf=(i,t,e)=>new Ut(i).lerp(new Ut(t),e),Kf={id:"subway",name:"Subway",hint:"Each topic as a line of its notes, one line to a level; shafts join the notes two lines share",home:{yaw:.5,pitch:.45,dist:46,min:8,max:160},stage:{fog:[80,240],ambient:.6,whole:!0},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=SM(e,n.subway),h=Y=>(i.scene.add(Y),Y.frustumCulled=!1,Y);if(!l.lines.length){let Y=()=>"No lines yet";return t.stat(Y()),t.controls({at:"centre",lines:["The Subway draws a line for each topic with notes that link to one another.","There is none yet."],buttons:[{label:"Open the graph",title:"Open the graph",run:()=>r("graph")}]}),{targets:()=>[],click(){},update(){},stat:Y,today:()=>null,api:{empty:!0}}}let c=Y=>o.palette[(l.lines[Y].c||0)%o.palette.length],d=new Map(l.stations.map(Y=>[Y.id,Y])),f=new $t,p=new Be,u=new W(0,1,0),M=new W,x=new W,m=new W,y=new W,S=new W,_=[];l.lines.forEach((Y,J)=>Y.track.forEach((F,et)=>{et&&_.push({from:Y.track[et-1],to:F,r:.13,line:J})}));for(let Y of l.stations)Y.ys.length>1&&_.push({from:[Y.x,Math.min(...Y.ys),Y.z],to:[Y.x,Math.max(...Y.ys),Y.z],r:.07,shaft:Y});let w=h(new ge(new Me(1,1,1,8),new ce,_.length)),b=l.stations.flatMap(Y=>Y.lines.map(J=>({s:Y,line:J,y:l.lines[J].y}))),g=h(new ge(new me(1,14,10),new ce,b.length));_.forEach((Y,J)=>{M.set(...Y.from),x.set(...Y.to),y.subVectors(x,M);let F=y.length();w.setMatrixAt(J,f.compose(m.addVectors(M,x).multiplyScalar(.5),p.setFromUnitVectors(u,F?y.normalize():u),S.set(Y.r,Math.max(.001,F),Y.r)))}),b.forEach((Y,J)=>{let F=Y.s.r*(Y.s.connects?Qf:1);g.setMatrixAt(J,f.makeScale(F,F,F).setPosition(Y.s.x,Y.y,Y.s.z))});let E=n.selected&&d.has(n.selected)?n.selected:null,I=null,R=null,k=()=>I||E,D=l.stations.filter(Y=>Y.connects),B=()=>R!=null?[R]:k()?d.get(k()).lines:null,T=()=>{let Y=k()&&d.get(k());return Y?`${Jt(Y.n.name,40)} \xB7 on ${Y.lines.map(J=>l.lines[J].name).join(" and ")}`:R!=null?`${l.lines[R].name} \xB7 ${vt(l.lines[R].stops.length,"station")}`:`${vt(l.lines.length,"line")} \xB7 ${vt(l.stations.length,"station")} \xB7 ${D.length} connect topics`};function z(){let Y=B(),J=(F,et)=>qf(F,o.bg,et?0:.82);_.forEach((F,et)=>w.setColorAt(et,F.shaft?J(Bl,!Y||F.shaft.lines.some(pt=>Y.includes(pt))):J(c(F.line),!Y||Y.includes(F.line)))),b.forEach((F,et)=>g.setColorAt(et,J(F.s.connects?Bl:qf(c(F.line),Bl,.45),!Y||Y.includes(F.line)))),w.instanceColor.needsUpdate=!0,g.instanceColor.needsUpdate=!0,t.stat(T())}function L(){let Y=E&&d.get(E),J=l.lines.map((F,et)=>({text:F.name,at:F.track[0],color:c(et),dy:-16,run:()=>V(et),title:`Show the ${F.name} line alone`}));if(R!=null)for(let F of l.lines[R].stops){let et=d.get(F);J.push({text:Jt(et.n.name,28),at:[et.x,l.lines[R].y,et.z],dy:18,run:()=>G(F),title:`Open ${et.n.name}`})}Y&&J.unshift({text:Jt(Y.n.name,34),at:[Y.x,Math.max(...Y.ys),Y.z],strong:!0,dy:-20,run:()=>G(Y.id),title:`Open ${Y.n.name}`}),t.labels(J),t.chip(R!=null?`Line: ${l.lines[R].name}`:null,()=>V(R))}function G(Y){E=Y,z(),L(),a(),s(Y)}function V(Y){R=R===Y?null:Y,R!=null&&(E=I=null),z(),L(),a()}let j=Y=>l.lines[Y].stops.reduce((J,F)=>J+(d.get(F).n.recent||0),0),tt=l.lines.map((Y,J)=>J).sort((Y,J)=>j(J)-j(Y))[0],K=[...l.stations].sort((Y,J)=>J.lines.length-Y.lines.length)[0],Z=[];return j(tt)&&Z.push({text:`${l.lines[tt].name} is the busiest line: ${vt(j(tt),"mention")} in daily notes, last 30 days.`,label:"Show it",run:()=>V(tt)}),K.lines.length>1&&Z.push({text:`${K.n.name} is on ${K.lines.length} lines. If it goes out of date, each of those topics leans on something stale.`,label:"Open note",run:()=>G(K.id)}),t.explain({plain:"Picture an underground railway with a floor for each line. A line is a topic and a station is a note. A shaft between floors is a note that two topics share.",about:"A line carries its topic's most relied-on notes, in the order they stand on the flat map, plus the notes of other topics it links to most. Neighbouring stations are not necessarily linked. A note linked from two topics puts both on it.",legend:[{color:o.palette[0],text:"line = topic, one to a level"},{color:Bl,text:"station that connects topics"},{color:"#94a3b8",text:"bigger = named in recent daily notes"}],insights:Z}),t.controls({lines:["Pick a station to open its note, or a line's name to see it alone"]}),z(),L(),{targets:()=>b.map(Y=>({at:[Y.s.x,Y.y,Y.s.z],r:Math.max(Y.s.r*1.3,.8),key:{kind:"note",id:Y.s.id,tip:`${Y.s.n.name} \xB7 ${l.lines[Y.line].name}`}})),click(Y){Y.kind==="note"&&G(Y.id)},hover(Y){let J=Y&&Y.kind==="note"?Y.id:null;J!==I&&(I=J,z())},update(Y){"selected"in Y&&(E=Y.selected&&d.has(Y.selected)?Y.selected:null,E&&(R=null),z(),L())},stat:T,today:()=>j(tt)?{text:`Busiest line: ${l.lines[tt].name} \xB7 ${vt(j(tt),"mention")} in daily notes, last 30 days`,label:"Show it",run:()=>V(tt)}:null,api:{layout:()=>l,selected:()=>E,only:()=>R},dispose(){for(let Y of[w,g])Y.geometry.dispose(),Y.material.dispose()}}}};var Ih=[8,18,32],jn=[6,9,12],ep=40,$f="#ef4444",Ol="#60a5fa",Vl=[[1.15,0,.3,"ZXY"],[1.15,0,.3+Math.PI/3,"ZXY"],[1.15,0,.3+2*Math.PI/3,"ZXY"]],bM=2.399963,uo=.95;function Ch(i,t){let{own:e,adj:n}=lo(i.nodes,i.links),s=je(i.nodes),r=(g,E)=>s(e.get(E))-s(e.get(g))||(g<E?-1:1),o=[...e.keys()].filter(g=>n.get(g).size).sort(r);if(!o.length)return{centre:null,linked:0};let a=t&&e.has(t)&&n.get(t).size?t:o[0],l=new Map([[a,0]]),h=[a];for(let g=0;g<h.length;g++)for(let E of n.get(h[g]))l.has(E)||(l.set(E,l.get(h[g])+1),h.push(E));let c=Ih.map((g,E)=>{let I=h.filter(R=>l.get(R)===E+1).sort(r);return{all:I.length,ids:I.slice(0,g)}}),d=new Set,f=new Set;for(let g of i.links)g.kind==="link"&&g.source!==g.target&&e.has(g.source)&&e.has(g.target)&&(g.target===a&&d.add(g.source),g.source===a&&f.add(g.target));let p=d.size,u=f.size,M=p+u,x=Math.min(M,ep),m=M?Math.max(p?1:0,Math.min(x-(u?1:0),Math.round(x*p/M))):0,y=[];for(let g=0,E=0;g<x;g++){let I=x>1?uo*.92*Math.cbrt(g+.35):0,R=1-2*((g*.618034+.5)%1),k=Math.sqrt(1-R*R),D=g*bM,B=Math.floor((g+1)*m/x)>E;B&&E++,y.push({at:[I*k*Math.cos(D),I*R,I*k*Math.sin(D)],proton:B})}let S=new W,_=[];c.forEach((g,E)=>{let I=new pn(...Vl[E]);g.ids.forEach((R,k)=>{let D=k/g.ids.length*Math.PI*2+E*.7;S.set(jn[E]*Math.cos(D),jn[E]*Math.sin(D),0).applyEuler(I),_.push({id:R,shell:E,at:[S.x,S.y,S.z],r:.5+.5*Math.sqrt(Math.max(0,s(e.get(R))))})})});let w=c.map((g,E)=>{let I=.5/Math.max(1,g.ids.length)*Math.PI*2+E*.7+Math.PI;return S.set(jn[E]*Math.cos(I),jn[E]*Math.sin(I),0).applyEuler(new pn(...Vl[E])),[S.x,S.y,S.z]}),b=h[h.length-1];return{centre:a,own:e,protons:p,neutrons:u,shells:c,electrons:_,gaps:w,nucleus:y,nucleusR:uo*(1+.92*Math.cbrt(Math.max(x,1))),dist:g=>l.has(g)?l.get(g):null,within:h.filter(g=>l.get(g)>=1&&l.get(g)<=Ih.length).length,linked:o.length,unreached:o.filter(g=>!l.has(g)),far:{id:b,d:l.get(b)}}}var tp=["one link away","two links away","three links away"],np={id:"atom",name:"Atom",hint:"One note as an atom: its links are the nucleus, the notes one, two and three links away its shells",drift:.08,home:{yaw:.25,pitch:.2,dist:33,min:10,max:160,minPitch:-1.4},stage:{light:"camera",fog:[70,240],ambient:.55,glow:{strength:.9,radius:.7,threshold:.5}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=Ch(e,n.selected),h=null,c=null,d=null,f=null,p=[];if(!l.centre)return Fi(t,r,vt(e.nodes.length,"note"),["The Atom needs notes that link to one another.","No written links yet."]);let u=b=>l.own.get(b).name,M=b=>o.palette[(l.own.get(b).cluster||0)%o.palette.length],x=[],m=()=>new tn({color:"#ffffff",specular:"#777777",shininess:55}),y=()=>`${u(l.centre)} \xB7 ${vt(l.protons,"link")} in \xB7 ${l.neutrons} out \xB7 ${l.shells.map(b=>b.all).join(", ")} notes one, two and three links away`;function S(){h&&mi(i.scene,h),h=new Ve;let b=()=>new me(1,24,16);h.add(bn(b(),m(),l.nucleus,(T,z,L)=>(L.makeScale(uo,uo,uo).setPosition(...T.at),T.proton?$f:Ol))),p=[[1.35,.16],[1.9,.07]].map(([T,z])=>{let L=new se(new me(l.nucleusR*T,32,16),new ce({color:Ol,transparent:!0,opacity:z,blending:Dn,depthWrite:!1,side:Ne}));return h.add(L),L});let g=Vl.map(T=>new pn(...T)),E=new W;c=be(9,(T,z)=>{let L=Math.floor(T/3),G=z*(.9-.25*L)+T%3*Math.PI*2/3;return E.set(jn[L]*Math.cos(G),jn[L]*Math.sin(G),0).applyEuler(g[L]).toArray()},{size:5,color:"#bfdcff"}),h.add(c.object),d=be(63,(T,z)=>{let L=T%9,G=Math.floor(T/9)+1,V=Math.floor(L/3),j=z*(.9-.25*V)+L%3*Math.PI*2/3-G*.09;return E.set(jn[V]*Math.cos(j),jn[V]*Math.sin(j),0).applyEuler(g[V]).toArray()},{size:2.6,color:"#6aa8ff",opacity:.55}),h.add(d.object);let I=720,R=T=>[jn[T%3],(T*2654435761>>>0)%10007/10007,(T*40503>>>0)%7919/7919,(T*69069>>>0)%6007/6007];f=be(I,(T,z)=>{let[L,G,V,j]=R(T),tt=G*Math.PI*2+.05*z*(1+T%3),K=Math.acos(2*V-1),Z=L*(1+.16*(j-.5)+.02*Math.sin(z*2+T));return[Z*Math.sin(K)*Math.cos(tt),Z*Math.cos(K),Z*Math.sin(K)*Math.sin(tt)]},{size:1.6,color:"#7fb6ff",opacity:.5}),h.add(f.object),l.shells.forEach((T,z)=>{let L=new se(new Mn(jn[z],.16-.04*z,8,160),new ce({color:Ee(Ol,o.fg,.35+.15*z),transparent:!0,opacity:T.ids.length?.85-.2*z:.25}));L.rotation.set(...Vl[z]),h.add(L)}),h.add(bn(b(),m(),l.electrons,(T,z,L)=>(L.makeScale(T.r,T.r,T.r).setPosition(...T.at),M(T.id)))),i.scene.add(h);let k=[{text:Jt(u(l.centre),34),at:[0,l.nucleusR,0],strong:!0,dy:-18,run:()=>s(l.centre),title:`Open ${u(l.centre)}`}];l.shells.forEach((T,z)=>{T.ids.length&&k.push({text:`${tp[z]} (${T.ids.length<T.all?`${T.ids.length} of ${T.all}`:T.all})`,at:l.gaps[z],color:o.muted,dy:14})});for(let T of l.electrons.filter(z=>z.shell===0).slice(0,4))k.push({text:Jt(u(T.id),22),at:T.at,dy:-16,run:()=>R(T.id),title:`Open ${u(T.id)}`});t.labels(k),t.stat(y());let D=l.unreached[0],B=[];B.push({text:`${l.within} of ${vt(l.linked-1,"other linked note")} are within three links of ${u(l.centre)}.${l.far.d>3?` The farthest, ${u(l.far.id)}, is ${l.far.d} links away.`:""}`,...l.far.d>3?{label:"Open farthest",run:()=>R(l.far.id)}:{}}),l.shells[0].all===1&&B.push({text:`One link holds ${u(l.centre)} to the rest of the vault. A second link from a related note keeps it reachable if that one goes.`,label:"Open its neighbour",run:()=>R(l.shells[0].ids[0])}),D&&B.push({text:`${vt(l.unreached.length,"linked note")} can't be reached from here by any chain of links. ${u(D)} is the most relied-on of them.`,label:"Open note",run:()=>R(D)}),t.explain({plain:"Picture one note as an atom. Its own links are packed in the middle. The notes one link away circle closest, the notes two links away further out, and so on. A full, close shell means the note is well tied in.",about:`The nucleus is ${u(l.centre)}: a red ball for each note that links to it and a blue ball for each note it links to (at most ${ep} are drawn, in the same share). Each shell holds the notes that many written links away, the most relied-on first; a shell shows at most ${Ih.join(", ")} of them, as an atom's shells do, and its label says how many there are in all. An electron takes its topic's colour and is bigger the more the vault leans on it.`,legend:[{color:$f,text:"a note that links to it"},{color:Ol,text:"a note it links to"},{color:o.palette[0],text:"electron = a note, shell = links away, colour = topic"}],insights:B}),t.controls({lines:["Pick an electron to make it the nucleus"],buttons:[{label:"\u2039 Back",title:"Back to the note before",off:!x.length,run:()=>{l=Ch(e,x.pop()),S(),a()}},{label:u(l.centre),title:`Open ${u(l.centre)}`,wide:!0,run:()=>s(l.centre)}]})}function _(b){if(b===l.centre||!l.own.has(b))return;let g=Ch(e,b);g.centre===b&&(x.push(l.centre),l=g,S())}function w(b){_(b),a(),s(b)}return i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),S(),{targets:()=>[{at:[0,0,0],r:l.nucleusR,key:{kind:"note",id:l.centre,tip:`${u(l.centre)} \xB7 ${vt(l.protons,"link")} in, ${l.neutrons} out`}},...l.electrons.map(b=>({at:b.at,r:Math.max(b.r*1.3,.9),key:{kind:"note",id:b.id,tip:`${u(b.id)} \xB7 ${tp[b.shell]}`}}))],click(b){b.kind==="note"&&w(b.id)},update(b){"selected"in b&&b.selected&&_(b.selected)},stat:y,today:()=>null,api:{layout:()=>l,centre:()=>l.centre,back:()=>x.length},tick(b){c&&c.tick(b),d&&d.tick(b),f&&f.tick(b),p.forEach((g,E)=>g.scale.setScalar(1+.05*Math.sin(b*1.6+E)))},dispose(){h&&mi(i.scene,h)}}}};var hn=9,mn=1.8,Ph=48,rp=40,ip="#fbbf24";function sp(i,t){let e=Fl(i,{linkedOnly:!1});if(!e.length)return{topics:[],core:null};let n=Math.max(0,e.findIndex(S=>S.cluster===t)),s=e[n],{adj:r}=lo(i.nodes,i.links,{hubs:!0}),o=je(i.nodes),a=Hs(i.nodes),l=Di(i),h=s.moc||s.notes[0],c=s.notes.filter(S=>S!==h),d=new Set(c.map(S=>S.id)),f=r.get(h.id)||new Set,p=S=>({id:S.id,state:l(S)?"stale":a(S)>.35?"active":"steady",size:.7+.6*Math.sqrt(Math.max(0,o(S)))}),u={docked:[],second:[],adrift:[]};for(let S of c)(f.has(S.id)?u.docked:[...r.get(S.id)||[]].some(_=>d.has(_))?u.second:u.adrift).push(S);let M=u.docked.slice(0,Ph).map((S,_,w)=>{let b=_/w.length*Math.PI*2+Math.PI/2;return{...p(S),a:b,at:[hn*Math.cos(b),hn*Math.sin(b),mn]}}),x=new Map(M.map(S=>[S.id,S.a])),m=u.second.slice(0,Ph).map(S=>({...p(S),anchor:[...r.get(S.id)].filter(_=>x.has(_)).sort((_,w)=>x.get(_)-x.get(w))[0]||null})).sort((S,_)=>(S.anchor?x.get(S.anchor):99)-(_.anchor?x.get(_.anchor):99)||(S.id<_.id?-1:1)).map((S,_,w)=>{let b=_/w.length*Math.PI*2+Math.PI/2;return{...S,a:b,at:[hn*Math.cos(b),hn*Math.sin(b),-mn]}}),y=u.adrift.slice(0,rp).map(S=>{let[_,w]=co(S.id),b=_*Math.PI*2,g=hn+4.5+4*w;return{...p(S),at:[g*Math.cos(b),g*Math.sin(b),(en(S.id)%100/100-.5)*8]}});return{topics:e.map(S=>({cluster:S.cluster,name:S.name})),index:n,cluster:s.cluster,name:s.name,core:{id:h.id,name:h.name,map:!!h.moc},docked:M,second:m,adrift:y,counts:{docked:u.docked.length,second:u.second.length,adrift:u.adrift.length}}}var op={id:"station",name:"Station",hint:"One topic as a ring station: notes its map links are docked, the rest ride the second ring or drift outside",drift:.06,home:{yaw:.65,pitch:.28,dist:50,min:12,max:170,minPitch:-1.4},stage:{light:"camera",fog:[80,260],ambient:.5,glow:{strength:.8,radius:.6,threshold:.78}},actions:["graph"],build({stage:i,frame:t,data:e,inputs:n,onOpen:s,onAction:r,theme:o,invalidate:a}){let l=new Map(e.nodes.map(w=>[w.id,w])),h=w=>l.has(w)?l.get(w).cluster:void 0,c=sp(e,h(n.selected)),d=null,f=null,p=null;if(!c.core)return Fi(t,r,vt(e.nodes.length,"note"),["The Station needs notes in a topic.","No notes yet."]);let u=w=>l.get(w).name,M=(w,b)=>w.length<b?`${w.length} of ${b}`:`${b}`,x=()=>`${c.name} \xB7 ${c.counts.docked} docked \xB7 ${c.counts.second} on the second ring \xB7 ${c.counts.adrift} adrift`;function m(){d&&mi(i.scene,d),d=new Ve;let w=o.palette[(c.cluster||0)%o.palette.length],b=Ee(o.muted,o.bg,.25),g=Ee(o.muted,o.fg,.3),E=st=>st.state==="stale"?b:st.state==="active"?ip:w,I=st=>new tn({color:st,specular:"#888888",shininess:40}),R=(st,Pt,St,zt)=>{let kt=new se(st,Pt);return kt.position.set(...St),zt&&kt.rotation.set(...zt),d.add(kt),kt},k=Ee(g,"#000000",.45),D=Ee(w,"#ffffff",.1),B=new W,T=new Be,z=new $t,L=(st,Pt,St,zt)=>d.add(bn(st,Pt,St,zt));R(new Me(1.5,1.5,7,28),I(g),[0,0,0],[Math.PI/2,0,0]),R(new me(1.5,28,16),I(w),[0,0,3.5]),R(new me(1.5,28,16),I(k),[0,0,-3.5]),R(new Me(.22,.22,16,10),I(g),[0,0,0],[Math.PI/2,0,0]);for(let st of[-2.7,-.9,.9,2.7])R(new Mn(1.56,.07,6,40),I(k),[0,0,st]);for(let st of[mn,-mn])R(new Me(2.1,2.1,.22,36),I(k),[0,0,st],[Math.PI/2,0,0]),R(new Mn(2.1,.06,6,48),new tn({color:D,emissive:D,emissiveIntensity:.6}),[0,0,st+(st>0?.12:-.12)]);L(new Me(.16,.26,.5,8),I(k),Array.from({length:6},(st,Pt)=>Pt),(st,Pt,St)=>St.makeRotationZ(st/6*Math.PI*2).multiply(z.makeTranslation(1.05,0,-4.8)).multiply(z.makeRotationX(Math.PI/2)));let G=new me(1.5,24,8,0,Math.PI*2,0,.8);G.rotateX(-Math.PI/2),R(G,new tn({color:"#d9e2f2",specular:"#ffffff",shininess:70,side:ye}),[0,0,8.4]),R(new Me(.05,.05,1.2,6),I(g),[0,0,8.7],[Math.PI/2,0,0]);let V=new tn({color:"#1e3a8a",emissive:"#0b1a45",specular:"#93c5fd",shininess:90}),j=[];for(let st of[7.2,-7.2]){R(new Me(.12,.12,13,8),I(g),[0,0,st],[0,0,Math.PI/2]);for(let Pt of[4,-4]){R(new Re(5,2.6,.08),V,[Pt,0,st]);for(let St=-2;St<=2;St++)j.push({at:[Pt+St*.83,0,st+.06],sc:[.04,2.6,.05]});for(let St of[-.86,.86,1.3,-1.3])j.push({at:[Pt,St,st+.06],sc:[5,.04,.05]})}}L(new Re(1,1,1),I("#ffffff"),j,(st,Pt,St)=>(St.compose(B.set(...st.at),T.identity(),new W(...st.sc)),"#6f84ad"));for(let st of[mn,-mn]){R(new Mn(hn,.16,8,96),I(g),[0,0,st]);for(let St of[.55,-.55])R(new Mn(hn-.15,.05,6,96),I(k),[0,0,st+St]);let Pt=R(new Me(hn-.8,hn-.8,.9,96,1,!0),new tn({color:k,specular:"#555555",shininess:30,side:ye}),[0,0,st],[Math.PI/2,0,0]);Pt.material.transparent=!0,Pt.material.opacity=.85}let tt=Array.from({length:96},(st,Pt)=>({a:Pt/96*Math.PI*2,z:Pt%2?mn:-mn}));L(new Re(1,1,1),I("#ffffff"),tt,(st,Pt,St)=>(St.makeRotationZ(st.a).setPosition(hn*Math.cos(st.a),hn*Math.sin(st.a),st.z).multiply(z.makeScale(.12,.12,1.15)),k));let K=Array.from({length:12},(st,Pt)=>Pt/12*Math.PI*2);L(new Re(1,1,1),I("#ffffff"),K,(st,Pt,St)=>(St.makeRotationZ(st).setPosition((hn-.8)*Math.cos(st),(hn-.8)*Math.sin(st),0).multiply(z.makeScale(.28,.28,mn*2+.6)),g));let Z=[...c.docked,...c.second],Y=new W,J=(st,Pt,St,zt)=>Pt.makeRotationZ(st.a).setPosition(...st.at).multiply(z.compose(B.set(St[0],St[1],St[2]),T.identity(),Y.set(zt[0],zt[1],zt[2]))),F=st=>st.rotateZ(Math.PI/2);L(new Re(1,1,1),I("#ffffff"),Z,(st,Pt,St)=>(J(st,St,[0,0,0],[.85*st.size,1.15*st.size,1.1*st.size]),E(st))),L(F(new Me(.34,.42,1,10)),I("#ffffff"),Z,(st,Pt,St)=>(J(st,St,[-.42*st.size-.3,0,0],[.6,st.size,st.size]),k)),L(F(new Me(.03,.03,1,5)),I("#ffffff"),Z,(st,Pt,St)=>(J(st,St,[.42*st.size+.5+Pt%3*.25,0,.2],[1+Pt%3*.5,1,1]),"#8a96ad")),L(new Re(1,1,1),I("#ffffff"),Z,(st,Pt,St)=>(J(st,St,[0,0,Math.sign(st.at[2])*(.55*st.size+.5)],[.7*st.size,1*st.size,.04]),Ee(E(st),"#000000",.35))),L(new Re(1,1,1),new ce,Z,(st,Pt,St)=>(J(st,St,[.43*st.size,0,0],[.03,.85*st.size,.14*st.size]),st.state==="stale"?"#3a3f4c":"#c9a05a"));let et=new Map(c.docked.map(st=>[st.id,st.at])),pt=()=>new Me(1,1,1,6),dt=()=>new tn({color:g,transparent:!0,opacity:.35,depthWrite:!1});d.add(bn(pt(),dt(),c.docked,(st,Pt,St)=>{ns(St,[0,0,mn],st.at,.05)})),d.add(bn(pt(),dt(),c.second.filter(st=>st.anchor),(st,Pt,St)=>{ns(St,st.at,et.get(st.anchor),.05)}));let xt=new ci(1,1),Tt=xt.getAttribute("position");for(let st=0;st<Tt.count;st++){let Pt=Tt.getX(st),St=Tt.getY(st),zt=Tt.getZ(st),kt=1+.28*Math.sin(Pt*4.1+St*2.3)*Math.cos(zt*3.7+Pt*1.9)+.12*Math.sin(St*9+zt*7);Tt.setXYZ(st,Pt*kt,St*kt,zt*kt)}xt.computeVertexNormals(),d.add(bn(xt,new tn({color:"#ffffff",flatShading:!0,shininess:6}),c.adrift,(st,Pt,St)=>(St.makeRotationZ(Pt).scale(Y.set(.6*st.size,.45*st.size,.5*st.size)).setPosition(...st.at),st.state==="stale"?b:Ee(w,b,.6))));let bt=[[8.7,0,7.2],[-8.7,0,7.2],[8.7,0,-7.2],[-8.7,0,-7.2],[0,0,9],[0,0,-9]];d.add(be(bt.length,st=>bt[st],{size:5,color:"#ff8a7a"}).object);let Nt=[...c.docked.map(st=>[[0,0,mn],st.at]),...c.second.filter(st=>st.anchor).map(st=>[et.get(st.anchor),st.at])];f=be(Nt.length,(st,Pt)=>{let[St,zt]=Nt[st],kt=(Pt*.35+st*.618)%1;return[St[0]+(zt[0]-St[0])*kt,St[1]+(zt[1]-St[1])*kt,St[2]+(zt[2]-St[2])*kt]},{size:4,color:"#ffe9a8"}),d.add(f.object);let It=150;p=be(It,(st,Pt)=>{let St=st/It*Math.PI*2,zt=st%2?mn:-mn,kt=hn+(st%3-1)*.35;return[kt*Math.cos(St),kt*Math.sin(St),zt+.45*(st%5===0?1:-1)*(.6+.4*Math.sin(Pt*2.5+st*7)*(st%7===0?1:0))]},{size:2.4,color:"#ffd98a",opacity:.9}),d.add(p.object),i.scene.add(d);let Ft=st=>({run:()=>s(st.id),title:`Open ${u(st.id)}`}),Qt=[{text:Jt(c.core.name,34),at:[0,1.6,3.5],strong:!0,dy:-16,run:()=>s(c.core.id),title:`Open ${c.core.name}`}];for(let st of c.docked.slice(0,5))Qt.push({text:Jt(u(st.id),22),at:st.at,dy:-14,...Ft(st)});c.docked.length&&Qt.push({text:`docked (${M(c.docked,c.counts.docked)})`,at:[0,-hn,mn],color:o.muted,dy:16}),c.second.length&&Qt.push({text:`second ring (${M(c.second,c.counts.second)})`,at:[hn,0,-mn],color:o.muted,dy:16}),c.adrift.length&&Qt.push({text:`adrift (${M(c.adrift,c.counts.adrift)})`,at:c.adrift[0].at,color:o.muted,dy:16}),t.labels(Qt),t.stat(x());let te=[],Ht=c.counts.docked+c.counts.second+c.counts.adrift;Ht&&te.push({text:`${c.counts.docked} of ${vt(Ht,"note")} in ${c.name} link with ${c.core.name}.`+(c.core.map?"":` ${c.name} has no map; ${c.core.name} is its most relied-on note.`),label:`Open ${Jt(c.core.name,18)}`,run:()=>s(c.core.id)}),c.second.length&&te.push({text:`${vt(c.counts.second,"note")} link with the topic but not with ${c.core.name}. ${u(c.second[0].id)} is the most relied-on of them; a link from ${c.core.name} docks it.`,label:"Open note",run:()=>s(c.second[0].id)}),c.adrift.length&&te.push({text:`${vt(c.counts.adrift,"note")} link with nothing in ${c.name}. ${u(c.adrift[0].id)} is the most relied-on of them.`,label:"Open note",run:()=>s(c.adrift[0].id)}),t.explain({plain:"Picture a topic as a space station. The hub in the middle is the topic's map. Every note the map links with is a module bolted to the front ring. Notes that only link with other notes ride the second ring. Notes that link with nothing here drift outside as rocks.",about:`The hub is ${c.core.name}${c.core.map?", the topic's map":", the topic's most relied-on note (the topic has no map)"}. A spoke is a link between the hub and a note; a strut is a link between a second-ring note and a docked one. A module is bigger the more the vault leans on the note. A ring shows at most ${Ph} modules and ${rp} rocks are drawn, the most relied-on first; each label says how many there are in all.`,legend:[{color:ip,text:"edited lately"},{color:w,text:"a note of the topic"},{color:b,text:"stale"},{color:g,text:"spoke or strut = a link"}],insights:te});let Kt=st=>()=>{y(c.topics[(c.index+st+c.topics.length)%c.topics.length].cluster),a()};t.controls({lines:[`Topic ${c.index+1} of ${c.topics.length}`],buttons:[{label:"\u2039",title:"The topic before",off:c.topics.length<2,run:Kt(-1)},{label:c.name,title:`Open ${c.core.name}`,wide:!0,run:()=>s(c.core.id)},{label:"\u203A",title:"The next topic",off:c.topics.length<2,run:Kt(1)}]})}function y(w){if(w===void 0||w===c.cluster)return;let b=sp(e,w);b.cluster===w&&(c=b,m())}i.sky({top:"#02050f",haze:"#0b1432",stars:500,starColor:"#cfe0ff"}),m();let S={active:"edited lately",steady:"",stale:"stale"},_=(w,b)=>[u(w.id),b,S[w.state]].filter(Boolean).join(" \xB7 ");return{targets:()=>[{at:[0,0,0],r:2.2,key:{kind:"note",id:c.core.id,tip:`${c.core.name} \xB7 the hub of ${c.name}`}},...c.docked.map(w=>({at:w.at,r:.9*w.size,key:{kind:"note",id:w.id,tip:_(w,"docked")}})),...c.second.map(w=>({at:w.at,r:.9*w.size,key:{kind:"note",id:w.id,tip:_(w,"second ring")}})),...c.adrift.map(w=>({at:w.at,r:.8*w.size,key:{kind:"note",id:w.id,tip:_(w,"adrift")}}))],click(w){w.kind==="note"&&s(w.id)},update(w){"selected"in w&&w.selected&&y(h(w.selected))},stat:x,today:()=>c.adrift.length?{text:`${u(c.adrift[0].id)} links with nothing in ${c.name}.`,label:"Open note",run:()=>s(c.adrift[0].id)}:null,api:{layout:()=>c,go:w=>{y(w),a()}},tick(w){f&&f.tick(w),p&&p.tick(w)},dispose(){d&&mi(i.scene,d)}}}};var qs=30,hp=37,up=12,dp=4,ap=1.5,lp="#ef4444",Uh="#3b82f6",fo=.6,js=2.1,qn=7.2,os=5;function cp(i,t=[]){let e=[];for(let n=-i-1;n<=i;n++)for(let s=-i-1;s<=i;s++)for(let r of t.length?t:[0]){let o=n+r,a=s+r,l=ap*(o+a/2),h=ap*a*.8660254;(t.length||Math.max(Math.abs(n),Math.abs(s),Math.abs(n+s))<=i)&&e.push([l,h])}return e.sort((n,s)=>Math.hypot(...n)-Math.hypot(...s)||Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0]))}function wM(i){let t=i.nodes.filter(y=>!Fe(y)),e=Hs(i.nodes),n=Di(i),s=i.quality&&i.quality.stale_days||180,r=(y,S)=>y.id<S.id?-1:1,o=t.filter(y=>(y.age||0)<=qs).sort((y,S)=>e(S)-e(y)||r(y,S)),a=t.filter(n),l=a.filter(y=>y.age<=s+qs),h=cp(3),c=cp(3,[1/3,2/3]),d=o.slice(0,hp).map((y,S)=>({id:y.id,cluster:y.cluster,heat:e(y),at:h[S],h:2.2+3.2*e(y)})),f=a.filter(y=>y.inlinks>0).sort((y,S)=>S.inlinks-y.inlinks||r(y,S)),p=f.length?f[0].inlinks:1,u=f.slice(0,up).map((y,S)=>({id:y.id,cluster:y.cluster,links:y.inlinks,depth:.25+.75*(y.inlinks/p),at:c[S]})),M=new Map;for(let y of o)M.set(y.cluster,(M.get(y.cluster)||0)+1);let x=new Map(i.clusters.map(y=>[y.id,y.label||y.name])),m=[...M].sort((y,S)=>S[1]-y[1]||y[0]-S[0]).slice(0,dp).map(([y,S])=>({cluster:y,name:x.get(y)||`Topic ${y}`,edited:S,share:S/o.length}));return{edited:o.length,wentStale:l.length,stale:a.length,leaned:f.length,fuel:d,control:u,loops:m}}var fp={id:"reactor",name:"Reactor",hint:"The last 30 days as a reactor: edited notes are fuel, stale notes others link to are control rods",home:{yaw:fo,pitch:.42,dist:62,min:10,max:200},stage:{light:"camera",fog:[90,300],ambient:.6,glow:{strength:.7,radius:.5,threshold:.85}},actions:["graph"],build({stage:i,frame:t,data:e,onOpen:n,onAction:s,theme:r,invalidate:o}){let a=wM(e),l=new Map(e.nodes.map(g=>[g.id,g])),h=g=>l.get(g).name;if(!a.fuel.length&&!a.control.length)return Fi(t,s,vt(e.nodes.length,"note"),[`The Reactor needs notes edited in the last ${qs} days, or stale notes other notes link to.`,"Neither yet."]);let c=null,d=null,f=null,p=null,u=null,M=null,x=g=>r.palette[(g||0)%r.palette.length],m=()=>`${vt(a.edited,"note")} edited in ${qs} days${a.edited>a.fuel.length?`, ${a.fuel.length} drawn`:""} \xB7 ${a.wentStale||"none"} went stale \xB7 ${a.leaned>a.control.length?`${a.control.length} of ${a.leaned} control rods drawn`:vt(a.leaned,"control rod")}`,y=g=>fo+Math.PI+(g-(a.loops.length-1)/2)*1,S=(g,E,I)=>[E*Math.sin(g),I,E*Math.cos(g)];function _(){c&&mi(i.scene,c),c=new Ve;let g=Ee("#5b6b86",r.bg,.25),E=Ee("#1b2742",r.bg,.2),I=Ee(r.fg,r.bg,.25),R=F=>d==null||d===F?0:.82,k=(F,et)=>new tn({color:F,specular:"#666666",shininess:35,...et}),D=(F,et,pt)=>{let dt=new se(F,et);return dt.position.y=pt,c.add(dt),dt},B=(F,et)=>new Me(F,F,et,64,1,!0,fo+js/2,Math.PI*2-js),T=(F,et)=>new me(F,64,20,fo+js/2+Math.PI/2,Math.PI*2-js,et?0:Math.PI/2,Math.PI/2);D(new Me(19,19,1,64),k(E),-5.5);let z=(F,et,pt=ye)=>new ce({color:F,transparent:!0,opacity:et,blending:Dn,depthWrite:!1,side:pt});[8,12.5,16,18.4].forEach((F,et)=>{let pt=D(new Ji(F-.07,F+.07,96),z(et===3?"#38bdf8":"#1d4ed8",.55-et*.08),-4.98);pt.rotation.x=-Math.PI/2}),[-3,1,5,9,13].forEach(F=>{let et=D(new Mn(18,.045,6,128),z("#3b82f6",.5),F-1);et.rotation.x=Math.PI/2});for(let F=0;F<12;F++){let et=D(new Mn(18,.045,6,64,Math.PI/2),z("#3b82f6",.38),12);et.scale.y=.6,et.rotation.order="YXZ",et.rotation.y=F/12*Math.PI*2,et.rotation.z=0}let L=new Ir("#38bdf8",90,40,1.6);L.position.set(0,3.5,0),c.add(L),D(new Me(5.9,5.9,qn,48,1,!0),z("#22d3ee",.16,Ne),qn/2);let G={side:ye,transparent:!0,opacity:.3,depthWrite:!1};D(B(18,17),k(E,G),3.5),D(T(18,!0),k(E,G),12).scale.y=.6,D(B(6.2,12),k(g,{side:ye}),3),D(T(6.2,!1),k(g,{side:ye}),-3).scale.y=.5,D(T(6.2,!0),k(g,{side:ye}),9).scale.y=.5,D(new Me(5.9,5.9,.3,48),k(I),-.2),D(new Me(5.9,5.9,.3,48),k(I),qn),D(new Me(5.8,5.8,qn,48,1,!1,fo+js/2,Math.PI*2-js),new tn({color:"#38bdf8",transparent:!0,opacity:.2,depthWrite:!1,side:ye}),qn/2);let V=F=>new Me(1,1,1,F);c.add(bn(V(12),new tn({color:"#ffffff",shininess:70}),a.fuel,(F,et,pt)=>(ns(pt,[F.at[0],0,F.at[1]],[F.at[0],F.h,F.at[1]],.42),Ee(Ee(I,x(F.cluster),.5+.5*F.heat),r.bg,R(F.cluster))))),c.add(bn(V(8),k("#ffffff"),a.control,(F,et,pt)=>{let dt=qn-os*F.depth;return ns(pt,[F.at[0],dt,F.at[1]],[F.at[0],dt+os+1.4,F.at[1]],.2),Ee(I,r.bg,R(F.cluster))})),c.add(bn(new me(1,12,8),k("#ffffff"),a.control,(F,et,pt)=>(pt.makeScale(.36,.36,.36).setPosition(F.at[0],qn-os*F.depth+os+1.4,F.at[1]),Ee(I,r.bg,R(F.cluster)))));let j=[];a.loops.forEach((F,et)=>{let pt=y(et),dt=.28+.5*F.share,xt=R(F.cluster),Tt=S(pt,13.5,0),bt=S(pt+.2,10.5,0),Nt=new se(new Me(1.9,1.4,12,24),k(Ee(x(F.cluster),r.bg,xt)));Nt.position.set(Tt[0],1,Tt[2]),c.add(Nt);let It=new se(new me(1.9,24,12,0,Math.PI*2,0,Math.PI/2),k(Ee(x(F.cluster),r.bg,xt)));It.position.set(Tt[0],7,Tt[2]),c.add(It);let Ft=new se(new Me(.9,.9,3.4,16),k(Ee(g,r.bg,xt)));Ft.position.set(bt[0],1.2,bt[2]),c.add(Ft),j.push({from:S(pt-.07,6.1,5),to:S(pt-.05,12.4,5),w:dt,c:Ee(lp,r.bg,xt)},{from:S(pt+.05,12.6,1),to:[bt[0],1,bt[2]],w:dt,c:Ee(Uh,r.bg,xt)},{from:[bt[0],2.4,bt[2]],to:S(pt+.12,6.1,3.2),w:dt,c:Ee(Uh,r.bg,xt)})});let tt=a.fuel.slice(0,48);f=be(tt.length,(F,et)=>{let pt=tt[F],dt=(et*(.18+.1*(F*7%5)/5)+F*.37)%1;return[pt.at[0]+.35*Math.sin(et*2+F),dt*qn,pt.at[1]+.35*Math.cos(et*2+F)]},{size:3,color:"#bfe9ff",opacity:.8}),c.add(f.object);let K=a.fuel.map(F=>[F.at[0],F.h,F.at[1]]);p=be(K.length,(F,et)=>[K[F][0],K[F][1]+.1+.05*Math.sin(et*3+F),K[F][2]],{size:6,color:"#a5f3fc",opacity:1}),c.add(p.object);let Z=a.loops.map((F,et)=>S(y(et),13.5,8));u=Z.length?be(Z.length*14,(F,et)=>{let pt=Z[F%Z.length],dt=(et*.12+F*.173)%1;return[pt[0]+.9*Math.sin(F*2.3+dt*4),pt[1]+dt*6,pt[2]+.9*Math.cos(F*1.7+dt*4)]},{size:9,color:"#cbd5e1",opacity:.12}):null,u&&c.add(u.object),M=j.length?be(j.length*4,(F,et)=>{let pt=j[F%j.length],dt=(et*.22+Math.floor(F/j.length)/4)%1;return[0,1,2].map(xt=>pt.from[xt]+(pt.to[xt]-pt.from[xt])*dt)},{size:4,color:"#fff1c2",opacity:.95}):null,M&&c.add(M.object),c.add(bn(V(12),k("#ffffff"),j,(F,et,pt)=>(ns(pt,F.from,F.to,F.w),F.c))),i.scene.add(c);let Y=a.loops.map((F,et)=>({text:`${Jt(F.name,20)} (${F.edited})`,at:S(y(et),13.5,9),dy:-14,run:()=>w(F.cluster),title:`Only ${F.name}`}));for(let F of a.fuel.slice(0,3))Y.push({text:Jt(h(F.id),22),at:[F.at[0],F.h,F.at[1]],dy:-14,run:()=>n(F.id),title:`Open ${h(F.id)}`});a.control[0]&&Y.push({text:Jt(h(a.control[0].id),22),at:[a.control[0].at[0],qn+os+1.4,a.control[0].at[1]],dy:-14,color:r.muted,run:()=>n(a.control[0].id),title:`Open ${h(a.control[0].id)}`}),t.labels(Y),t.stat(m());let J=d==null?null:a.loops.find(F=>F.cluster===d);t.chip(J?`Only ${J.name}`:null,()=>w(null))}function w(g){d=g===d?null:g,_(),o()}let b=[];return b.push({text:`${vt(a.edited,"note")} edited in the last ${qs} days, and ${a.wentStale?`${vt(a.wentStale,"note")} went stale in them`:"none went stale in them"}.`,...a.fuel[0]?{label:"Open liveliest",run:()=>n(a.fuel[0].id)}:{}}),a.control[0]&&b.push({text:`${vt(a.leaned,"stale note")} still ${a.leaned===1?"has":"have"} notes linking to ${a.leaned===1?"it":"them"}. ${h(a.control[0].id)} has the most: ${vt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}),a.loops[0]&&b.push({text:`${a.loops[0].name} had the most edits: ${a.loops[0].edited} of the ${a.edited}.`,label:"Only this topic",run:()=>w(a.loops[0].cluster)}),t.explain({plain:"Picture a reactor. Every note you edited this month is a fuel rod giving off heat. A note left untouched that others still link to is a control rod: the more notes link to it, the further it is pushed in.",about:`A fuel rod is a note edited in the last ${qs} days, taller and brighter the livelier it is; the ${hp} liveliest are drawn, the liveliest in the middle. A control rod is a stale note that other notes still link to, pushed deeper the more notes link to it; the ${up} most linked are drawn. Each coolant loop is one of the ${dp} topics with the most edited notes; its pipes are wider the bigger its share.`,legend:[{color:r.palette[0],text:"fuel rod = a note edited lately, colour = topic"},{color:Ee(r.fg,r.bg,.25),text:"control rod = a stale note others link to"},{color:lp,text:"hot leg"},{color:Uh,text:"cold leg, back to the vessel"}],insights:b}),t.controls({lines:["Pick a rod to open its note, a loop to see only its topic"],buttons:[]}),i.sky({top:"#04060c",haze:"#0e121c"}),_(),{targets:()=>[...a.fuel.map(g=>({at:[g.at[0],g.h*.6,g.at[1]],r:.7,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 edited ${vt(l.get(g.id).age||0,"day")} ago`}})),...a.control.map(g=>({at:[g.at[0],qn-os*g.depth+os+1.4,g.at[1]],r:.6,key:{kind:"note",id:g.id,tip:`${h(g.id)} \xB7 stale \xB7 ${vt(g.links,"note")} link to it`}})),...a.loops.map((g,E)=>({at:S(y(E),13.5,4),r:2.4,key:{kind:"loop",id:g.cluster,tip:`${g.name} \xB7 ${vt(g.edited,"note")} edited \xB7 pick to see only this topic`}}))],click(g){g.kind==="note"?n(g.id):g.kind==="loop"&&w(g.id)},update(){},stat:m,today:()=>a.control[0]?{text:`${h(a.control[0].id)} is stale and ${vt(a.control[0].links,"note")} link to it.`,label:"Open note",run:()=>n(a.control[0].id)}:null,api:{layout:()=>a,filter:w,only:()=>d},tick(g){for(let E of[f,p,u,M])E&&E.tick(g)},dispose(){c&&mi(i.scene,c)}}}};var zl={low:0,medium:1,high:2},EM=i=>20*(i+1)**2;async function pp({host:i,detail:t="medium",pbr:e=!1,warmup:n=3e3,run:s=5e3}={}){if(!(t in zl))throw new Error(`bench: detail is one of ${Object.keys(zl).join(", ")}`);if(!i)throw new Error("bench: host (an element to draw in) is required");let r=ro(),o=wl(i,go(),{fog:!1});try{o.scene.add(uh(r,new ci(1,zl[t]),e?new Ie({roughness:.6}):new ji).root);let a=o.renderer.getContext(),l=a.getExtension("WEBGL_debug_renderer_info"),h=String(l&&a.getParameter(l.UNMASKED_RENDERER_WEBGL)||a.getParameter(a.RENDERER)||"unknown"),c=()=>new Promise(y=>requestAnimationFrame(y)),d=performance.now(),f=d,p=d,u=0,M=0,x=0;for(;f-d<n+s;)f=await c(),o.orbit(f/2e3,.3,42),o.render(),f-d>=n&&(x?(u++,M=Math.max(M,f-p)):x=f),p=f;let m=f-x;return{atoms:r.n,detail:t,triangles:r.n*EM(zl[t]),light:e?"pbr":"basic",fps:m>0?Math.round(u*1e3/m*10)/10:0,worstMs:Math.round(M*10)/10,frames:u,gpu:h}}finally{o.dispose()}}var Nh={cas9:$d,genome:of,cones:ff,loadpaths:Ef,modes:Af,slime:Nf,clock:Hf,foodweb:jf,subway:Kf,city:Bf,atom:np,station:op,reactor:fp},TM=Object.values(Nh).map(i=>({id:i.id,name:i.name,hint:i.hint,actions:i.actions||[],under:(i.home.minPitch||0)<0})),mp={cyberpunk:{view:"city",inputs:{night:!0}},radar:{view:"clock",inputs:{}}};function AM(i,{view:t="city",data:e,inputs:n,onOpen:s,onAction:r,onTilt:o,theme:a,motion:l=!1}={}){let h=mp[t];h&&(t=h.view,n={...h.inputs,...n});let c=Nh[t];if(!c)throw new Error(`vault-graph-views: no view "${t}" (there is ${Object.keys(Nh).join(", ")})`);let d=Zl(e);if(d.length||d.push(...Yl(t,e,n)),d.length)throw new Error("vault-graph-views: "+d.join("; "));if(typeof s!="function")throw new Error("vault-graph-views: onOpen is required");if((c.actions||[]).length&&typeof r!="function")throw new Error(`vault-graph-views: onAction is required for the ${c.name} view (it asks the host for: ${c.actions.join(", ")})`);return jd(i,c,{data:e,inputs:n||{},onOpen:s,onAction:r,onTilt:o,motion:l,theme:go(a)})}return Tp(RM);})();
