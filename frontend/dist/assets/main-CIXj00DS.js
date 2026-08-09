(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(a){if(a.ep)return;a.ep=!0;const n=t(a);fetch(a.href,n)}})();function Wt(s,e){return function(){return s.apply(e,arguments)}}const{toString:Ss}=Object.prototype,{getPrototypeOf:ye}=Object,{iterator:ke,toStringTag:Gt}=Symbol,je=(({hasOwnProperty:s})=>(e,t)=>s.call(e,t))(Object.prototype),Ce=(s,e)=>{let t=s;const r=[];for(;t!=null&&t!==Object.prototype;){if(r.indexOf(t)!==-1)return!1;if(r.push(t),je(t,e))return!0;t=ye(t)}return!1},Ls=(s,e)=>s!=null&&Ce(s,e)?s[e]:void 0,ct=(s=>e=>{const t=Ss.call(e);return s[t]||(s[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),G=s=>(s=s.toLowerCase(),e=>ct(e)===s),Ve=s=>e=>typeof e===s,{isArray:le}=Array,we=Ve("undefined");function be(s){return s!==null&&!we(s)&&s.constructor!==null&&!we(s.constructor)&&U(s.constructor.isBuffer)&&s.constructor.isBuffer(s)}const Vt=G("ArrayBuffer");function Rs(s){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(s):e=s&&s.buffer&&Vt(s.buffer),e}const As=Ve("string"),U=Ve("function"),Jt=Ve("number"),ve=s=>s!==null&&typeof s=="object",Ts=s=>s===!0||s===!1,Ne=s=>{if(!ve(s))return!1;const e=ye(s);return(e===null||e===Object.prototype||ye(e)===null)&&!Ce(s,Gt)&&!Ce(s,ke)},Cs=s=>{if(!ve(s)||be(s))return!1;try{return Object.keys(s).length===0&&Object.getPrototypeOf(s)===Object.prototype}catch{return!1}},Os=G("Date"),ks=G("File"),xs=s=>!!(s&&typeof s.uri<"u"),Fs=s=>s&&typeof s.getParts<"u",_s=G("Blob"),Ds=G("FileList"),$s=s=>ve(s)&&U(s.pipe);function Is(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const At=Is(),Tt=typeof At.FormData<"u"?At.FormData:void 0,Bs=s=>{if(!s)return!1;if(Tt&&s instanceof Tt)return!0;const e=ye(s);if(!e||e===Object.prototype||!U(s.append))return!1;const t=ct(s);return t==="formdata"||t==="object"&&U(s.toString)&&s.toString()==="[object FormData]"},Ns=G("URLSearchParams"),[Us,Ms,qs,Hs]=["ReadableStream","Request","Response","Headers"].map(G),js=s=>s.trim?s.trim():s.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function xe(s,e,{allOwnKeys:t=!1}={}){if(s===null||typeof s>"u")return;let r,a;if(typeof s!="object"&&(s=[s]),le(s))for(r=0,a=s.length;r<a;r++)e.call(null,s[r],r,s);else{if(be(s))return;const n=t?Object.getOwnPropertyNames(s):Object.keys(s),i=n.length;let o;for(r=0;r<i;r++)o=n[r],e.call(null,s[o],o,s)}}function Kt(s,e){if(be(s))return null;e=e.toLowerCase();const t=Object.keys(s);let r=t.length,a;for(;r-- >0;)if(a=t[r],e===a.toLowerCase())return a;return null}const ie=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Xt=s=>!we(s)&&s!==ie;function nt(...s){const{caseless:e,skipUndefined:t}=Xt(this)&&this||{},r={},a=(n,i)=>{if(i==="__proto__"||i==="constructor"||i==="prototype")return;const o=e&&typeof i=="string"&&Kt(r,i)||i,c=je(r,o)?r[o]:void 0;Ne(c)&&Ne(n)?r[o]=nt(c,n):Ne(n)?r[o]=nt({},n):le(n)?r[o]=n.slice():(!t||!we(n))&&(r[o]=n)};for(let n=0,i=s.length;n<i;n++){const o=s[n];if(!o||be(o)||(xe(o,a),typeof o!="object"||le(o)))continue;const c=Object.getOwnPropertySymbols(o);for(let h=0;h<c.length;h++){const u=c[h];tr.call(o,u)&&a(o[u],u)}}return r}const zs=(s,e,t,{allOwnKeys:r}={})=>(xe(e,(a,n)=>{t&&U(a)?Object.defineProperty(s,n,{__proto__:null,value:Wt(a,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(s,n,{__proto__:null,value:a,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),s),Ws=s=>(s.charCodeAt(0)===65279&&(s=s.slice(1)),s),Gs=(s,e,t,r)=>{s.prototype=Object.create(e.prototype,r),Object.defineProperty(s.prototype,"constructor",{__proto__:null,value:s,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(s,"super",{__proto__:null,value:e.prototype}),t&&Object.assign(s.prototype,t)},Vs=(s,e,t,r)=>{let a,n,i;const o={};if(e=e||{},s==null)return e;do{for(a=Object.getOwnPropertyNames(s),n=a.length;n-- >0;)i=a[n],(!r||r(i,s,e))&&!o[i]&&(e[i]=s[i],o[i]=!0);s=t!==!1&&ye(s)}while(s&&(!t||t(s,e))&&s!==Object.prototype);return e},Js=(s,e,t)=>{s=String(s),(t===void 0||t>s.length)&&(t=s.length),t-=e.length;const r=s.indexOf(e,t);return r!==-1&&r===t},Ks=s=>{if(!s)return null;if(le(s))return s;let e=s.length;if(!Jt(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=s[e];return t},Xs=(s=>e=>s&&e instanceof s)(typeof Uint8Array<"u"&&ye(Uint8Array)),Ys=(s,e)=>{const r=(s&&s[ke]).call(s);let a;for(;(a=r.next())&&!a.done;){const n=a.value;e.call(s,n[0],n[1])}},Qs=(s,e)=>{let t;const r=[];for(;(t=s.exec(e))!==null;)r.push(t);return r},Zs=G("HTMLFormElement"),er=s=>s.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,r,a){return r.toUpperCase()+a}),{propertyIsEnumerable:tr}=Object.prototype,sr=G("RegExp"),Yt=(s,e)=>{const t=Object.getOwnPropertyDescriptors(s),r={};xe(t,(a,n)=>{let i;(i=e(a,n,s))!==!1&&(r[n]=i||a)}),Object.defineProperties(s,r)},rr=s=>{Yt(s,(e,t)=>{if(U(s)&&["arguments","caller","callee"].includes(t))return!1;const r=s[t];if(U(r)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},ar=(s,e)=>{const t={},r=a=>{a.forEach(n=>{t[n]=!0})};return le(s)?r(s):r(String(s).split(e)),t},nr=()=>{},ir=(s,e)=>s!=null&&Number.isFinite(s=+s)?s:e;function or(s){return!!(s&&U(s.append)&&s[Gt]==="FormData"&&s[ke])}const lr=s=>{const e=new WeakSet,t=r=>{if(ve(r)){if(e.has(r))return;if(be(r))return r;if(!("toJSON"in r)){e.add(r);const a=le(r)?[]:{};return xe(r,(n,i)=>{const o=t(n);!we(o)&&(a[i]=o)}),e.delete(r),a}}return r};return t(s)},cr=G("AsyncFunction"),dr=s=>s&&(ve(s)||U(s))&&U(s.then)&&U(s.catch),Qt=((s,e)=>s?setImmediate:e?((t,r)=>(ie.addEventListener("message",({source:a,data:n})=>{a===ie&&n===t&&r.length&&r.shift()()},!1),a=>{r.push(a),ie.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",U(ie.postMessage)),ur=typeof queueMicrotask<"u"?queueMicrotask.bind(ie):typeof process<"u"&&process.nextTick||Qt,Zt=s=>s!=null&&U(s[ke]),hr=s=>s!=null&&Ce(s,ke)&&Zt(s),l={isArray:le,isArrayBuffer:Vt,isBuffer:be,isFormData:Bs,isArrayBufferView:Rs,isString:As,isNumber:Jt,isBoolean:Ts,isObject:ve,isPlainObject:Ne,isEmptyObject:Cs,isReadableStream:Us,isRequest:Ms,isResponse:qs,isHeaders:Hs,isUndefined:we,isDate:Os,isFile:ks,isReactNativeBlob:xs,isReactNative:Fs,isBlob:_s,isRegExp:sr,isFunction:U,isStream:$s,isURLSearchParams:Ns,isTypedArray:Xs,isFileList:Ds,forEach:xe,merge:nt,extend:zs,trim:js,stripBOM:Ws,inherits:Gs,toFlatObject:Vs,kindOf:ct,kindOfTest:G,endsWith:Js,toArray:Ks,forEachEntry:Ys,matchAll:Qs,isHTMLForm:Zs,hasOwnProperty:je,hasOwnProp:je,hasOwnInPrototypeChain:Ce,getSafeProp:Ls,reduceDescriptors:Yt,freezeMethods:rr,toObjectSet:ar,toCamelCase:er,noop:nr,toFiniteNumber:ir,findKey:Kt,global:ie,isContextDefined:Xt,isSpecCompliantForm:or,toJSONObject:lr,isAsyncFn:cr,isThenable:dr,setImmediate:Qt,asap:ur,isIterable:Zt,isSafeIterable:hr},fr=l.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),pr=s=>{const e={};let t,r,a;return s&&s.split(`
`).forEach(function(i){a=i.indexOf(":"),t=i.substring(0,a).trim().toLowerCase(),r=i.substring(a+1).trim(),!(!t||e[t]&&fr[t])&&(t==="set-cookie"?e[t]?e[t].push(r):e[t]=[r]:e[t]=e[t]?e[t]+", "+r:r)}),e};function gr(s){let e=0,t=s.length;for(;e<t;){const r=s.charCodeAt(e);if(r!==9&&r!==32)break;e+=1}for(;t>e;){const r=s.charCodeAt(t-1);if(r!==9&&r!==32)break;t-=1}return e===0&&t===s.length?s:s.slice(e,t)}const mr=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),yr=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function dt(s,e){return l.isArray(s)?s.map(t=>dt(t,e)):gr(String(s).replace(e,""))}const wr=s=>dt(s,mr),br=s=>dt(s,yr);function es(s){const e=Object.create(null);return l.forEach(s.toJSON(),(t,r)=>{e[r]=br(t)}),e}const Ct=Symbol("internals");function Le(s){return s&&String(s).trim().toLowerCase()}function Ue(s){return s===!1||s==null?s:l.isArray(s)?s.map(Ue):wr(String(s))}function vr(s){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=t.exec(s);)e[r[1]]=r[2];return e}const Er=s=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(s.trim());function Qe(s,e,t,r,a){if(l.isFunction(r))return r.call(this,e,t);if(a&&(e=t),!!l.isString(e)){if(l.isString(r))return e.indexOf(r)!==-1;if(l.isRegExp(r))return r.test(e)}}function Pr(s){return s.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,r)=>t.toUpperCase()+r)}function Sr(s,e){const t=l.toCamelCase(" "+e);["get","set","has"].forEach(r=>{Object.defineProperty(s,r+t,{__proto__:null,value:function(a,n,i){return this[r].call(this,e,a,n,i)},configurable:!0})})}let B=class{constructor(e){e&&this.set(e)}set(e,t,r){const a=this;function n(o,c,h){const u=Le(c);if(!u)return;const f=l.findKey(a,u);(!f||a[f]===void 0||h===!0||h===void 0&&a[f]!==!1)&&(a[f||c]=Ue(o))}const i=(o,c)=>l.forEach(o,(h,u)=>n(h,u,c));if(l.isPlainObject(e)||e instanceof this.constructor)i(e,t);else if(l.isString(e)&&(e=e.trim())&&!Er(e))i(pr(e),t);else if(l.isObject(e)&&l.isSafeIterable(e)){let o=Object.create(null),c,h;for(const u of e){if(!l.isArray(u))throw new TypeError("Object iterator must return a key-value pair");h=u[0],l.hasOwnProp(o,h)?(c=o[h],o[h]=l.isArray(c)?[...c,u[1]]:[c,u[1]]):o[h]=u[1]}i(o,t)}else e!=null&&n(t,e,r);return this}get(e,t){if(e=Le(e),e){const r=l.findKey(this,e);if(r){const a=this[r];if(!t)return a;if(t===!0)return vr(a);if(l.isFunction(t))return t.call(this,a,r);if(l.isRegExp(t))return t.exec(a);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=Le(e),e){const r=l.findKey(this,e);return!!(r&&this[r]!==void 0&&(!t||Qe(this,this[r],r,t)))}return!1}delete(e,t){const r=this;let a=!1;function n(i){if(i=Le(i),i){const o=l.findKey(r,i);o&&(!t||Qe(r,r[o],o,t))&&(delete r[o],a=!0)}}return l.isArray(e)?e.forEach(n):n(e),a}clear(e){const t=Object.keys(this);let r=t.length,a=!1;for(;r--;){const n=t[r];(!e||Qe(this,this[n],n,e,!0))&&(delete this[n],a=!0)}return a}normalize(e){const t=this,r={};return l.forEach(this,(a,n)=>{const i=l.findKey(r,n);if(i){t[i]=Ue(a),delete t[n];return}const o=e?Pr(n):String(n).trim();o!==n&&delete t[n],t[o]=Ue(a),r[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return l.forEach(this,(r,a)=>{r!=null&&r!==!1&&(t[a]=e&&l.isArray(r)?r.join(", "):r)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const r=new this(e);return t.forEach(a=>r.set(a)),r}static accessor(e){const r=(this[Ct]=this[Ct]={accessors:{}}).accessors,a=this.prototype;function n(i){const o=Le(i);r[o]||(Sr(a,i),r[o]=!0)}return l.isArray(e)?e.forEach(n):n(e),this}};B.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);l.reduceDescriptors(B.prototype,({value:s},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>s,set(r){this[t]=r}}});l.freezeMethods(B);const Lr="[REDACTED ****]";function Rr(s){if(l.hasOwnProp(s,"toJSON"))return!0;let e=Object.getPrototypeOf(s);for(;e&&e!==Object.prototype;){if(l.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function Ar(s,e){const t=new Set(e.map(n=>String(n).toLowerCase())),r=[],a=n=>{if(n===null||typeof n!="object"||l.isBuffer(n))return n;if(r.indexOf(n)!==-1)return;n instanceof B&&(n=n.toJSON()),r.push(n);let i;if(l.isArray(n))i=[],n.forEach((o,c)=>{const h=a(o);l.isUndefined(h)||(i[c]=h)});else{if(!l.isPlainObject(n)&&Rr(n))return r.pop(),n;i=Object.create(null);for(const[o,c]of Object.entries(n)){const h=t.has(o.toLowerCase())?Lr:a(c);l.isUndefined(h)||(i[o]=h)}}return r.pop(),i};return a(s)}let y=class ts extends Error{static from(e,t,r,a,n,i){const o=new ts(e.message,t||e.code,r,a,n);return Object.defineProperty(o,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),o.name=e.name,e.status!=null&&o.status==null&&(o.status=e.status),i&&Object.assign(o,i),o}constructor(e,t,r,a,n){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),r&&(this.config=r),a&&(this.request=a),n&&(this.response=n,this.status=n.status)}toJSON(){const e=this.config,t=e&&l.hasOwnProp(e,"redact")?e.redact:void 0,r=l.isArray(t)&&t.length>0?Ar(e,t):l.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};y.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";y.ERR_BAD_OPTION="ERR_BAD_OPTION";y.ECONNABORTED="ECONNABORTED";y.ETIMEDOUT="ETIMEDOUT";y.ECONNREFUSED="ECONNREFUSED";y.ERR_NETWORK="ERR_NETWORK";y.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";y.ERR_DEPRECATED="ERR_DEPRECATED";y.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";y.ERR_BAD_REQUEST="ERR_BAD_REQUEST";y.ERR_CANCELED="ERR_CANCELED";y.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";y.ERR_INVALID_URL="ERR_INVALID_URL";y.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const Tr=null,ss=100;function it(s){return l.isPlainObject(s)||l.isArray(s)}function rs(s){return l.endsWith(s,"[]")?s.slice(0,-2):s}function Ze(s,e,t){return s?s.concat(e).map(function(a,n){return a=rs(a),!t&&n?"["+a+"]":a}).join(t?".":""):e}function Cr(s){return l.isArray(s)&&!s.some(it)}const Or=l.toFlatObject(l,{},null,function(e){return/^is[A-Z]/.test(e)});function Je(s,e,t){if(!l.isObject(s))throw new TypeError("target must be an object");e=e||new FormData,t=l.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(E,L){return!l.isUndefined(L[E])});const r=t.metaTokens,a=t.visitor||m,n=t.dots,i=t.indexes,o=t.Blob||typeof Blob<"u"&&Blob,c=t.maxDepth===void 0?ss:t.maxDepth,h=o&&l.isSpecCompliantForm(e),u=[];if(!l.isFunction(a))throw new TypeError("visitor must be a function");function f(p){if(p===null)return"";if(l.isDate(p))return p.toISOString();if(l.isBoolean(p))return p.toString();if(!h&&l.isBlob(p))throw new y("Blob is not supported. Use a Buffer instead.");if(l.isArrayBuffer(p)||l.isTypedArray(p)){if(h&&typeof o=="function")return new o([p]);if(typeof Buffer<"u")return Buffer.from(p);throw new y("Blob is not supported. Use a Buffer instead.",y.ERR_NOT_SUPPORT)}return p}function v(p){if(p>c)throw new y("Object is too deeply nested ("+p+" levels). Max depth: "+c,y.ERR_FORM_DATA_DEPTH_EXCEEDED)}function P(p,E){if(c===1/0)return JSON.stringify(p);const L=[];return JSON.stringify(p,function(k,O){if(!l.isObject(O))return O;for(;L.length&&L[L.length-1]!==this;)L.pop();return L.push(O),v(E+L.length-1),O})}function m(p,E,L){let A=p;if(l.isReactNative(e)&&l.isReactNativeBlob(p))return e.append(Ze(L,E,n),f(p)),!1;if(p&&!L&&typeof p=="object"){if(l.endsWith(E,"{}"))E=r?E:E.slice(0,-2),p=P(p,1);else if(l.isArray(p)&&Cr(p)||(l.isFileList(p)||l.endsWith(E,"[]"))&&(A=l.toArray(p)))return E=rs(E),A.forEach(function(O,j){!(l.isUndefined(O)||O===null)&&e.append(i===!0?Ze([E],j,n):i===null?E:E+"[]",f(O))}),!1}return it(p)?!0:(e.append(Ze(L,E,n),f(p)),!1)}const S=Object.assign(Or,{defaultVisitor:m,convertValue:f,isVisitable:it});function w(p,E,L=0){if(!l.isUndefined(p)){if(v(L),u.indexOf(p)!==-1)throw new Error("Circular reference detected in "+E.join("."));u.push(p),l.forEach(p,function(k,O){(!(l.isUndefined(k)||k===null)&&a.call(e,k,l.isString(O)?O.trim():O,E,S))===!0&&w(k,E?E.concat(O):[O],L+1)}),u.pop()}}if(!l.isObject(s))throw new TypeError("data must be an object");return w(s),e}function Ot(s){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(s).replace(/[!'()~]|%20/g,function(r){return e[r]})}function ut(s,e){this._pairs=[],s&&Je(s,this,e)}const as=ut.prototype;as.append=function(e,t){this._pairs.push([e,t])};as.toString=function(e){const t=e?r=>e.call(this,r,Ot):Ot;return this._pairs.map(function(a){return t(a[0])+"="+t(a[1])},"").join("&")};function kr(s){return encodeURIComponent(s).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function ns(s,e,t){if(!e)return s;s=s||"";const r=l.isFunction(t)?{serialize:t}:t,a=l.getSafeProp(r,"encode")||kr,n=l.getSafeProp(r,"serialize");let i;if(n?i=n(e,r):i=l.isURLSearchParams(e)?e.toString():new ut(e,r).toString(a),i){const o=s.indexOf("#");o!==-1&&(s=s.slice(0,o)),s+=(s.indexOf("?")===-1?"?":"&")+i}return s}class kt{constructor(){this.handlers=[]}use(e,t,r){return this.handlers.push({fulfilled:e,rejected:t,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){l.forEach(this.handlers,function(r){r!==null&&e(r)})}}const ht={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},xr=typeof URLSearchParams<"u"?URLSearchParams:ut,Fr=typeof FormData<"u"?FormData:null,_r=typeof Blob<"u"?Blob:null,Dr={isBrowser:!0,classes:{URLSearchParams:xr,FormData:Fr,Blob:_r},protocols:["http","https","file","blob","url","data"]},ft=typeof window<"u"&&typeof document<"u",ot=typeof navigator=="object"&&navigator||void 0,$r=ft&&(!ot||["ReactNative","NativeScript","NS"].indexOf(ot.product)<0),Ir=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Br=ft&&window.location.href||"http://localhost",Nr=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:ft,hasStandardBrowserEnv:$r,hasStandardBrowserWebWorkerEnv:Ir,navigator:ot,origin:Br},Symbol.toStringTag,{value:"Module"})),$={...Nr,...Dr};function Ur(s,e){return Je(s,new $.classes.URLSearchParams,{visitor:function(t,r,a,n){return $.isNode&&l.isBuffer(t)?(this.append(r,t.toString("base64")),!1):n.defaultVisitor.apply(this,arguments)},...e})}const xt=ss;function is(s){if(s>xt)throw new y("FormData field is too deeply nested ("+s+" levels). Max depth: "+xt,y.ERR_FORM_DATA_DEPTH_EXCEEDED)}function Mr(s){const e=[],t=/\w+|\[(\w*)]/g;let r;for(;(r=t.exec(s))!==null;)is(e.length),e.push(r[0]==="[]"?"":r[1]||r[0]);return e}function qr(s){const e={},t=Object.keys(s);let r;const a=t.length;let n;for(r=0;r<a;r++)n=t[r],e[n]=s[n];return e}function os(s){function e(t,r,a,n){is(n);let i=t[n++];if(i==="__proto__")return!0;const o=Number.isFinite(+i),c=n>=t.length;return i=!i&&l.isArray(a)?a.length:i,c?(l.hasOwnProp(a,i)?a[i]=l.isArray(a[i])?a[i].concat(r):[a[i],r]:a[i]=r,!o):((!l.hasOwnProp(a,i)||!l.isObject(a[i]))&&(a[i]=[]),e(t,r,a[i],n)&&l.isArray(a[i])&&(a[i]=qr(a[i])),!o)}if(l.isFormData(s)&&l.isFunction(s.entries)){const t={};return l.forEachEntry(s,(r,a)=>{e(Mr(r),a,t,0)}),t}return null}const pe=(s,e)=>s!=null&&l.hasOwnProp(s,e)?s[e]:void 0;function Hr(s,e,t){if(l.isString(s))try{return(e||JSON.parse)(s),l.trim(s)}catch(r){if(r.name!=="SyntaxError")throw r}return(t||JSON.stringify)(s)}const Fe={transitional:ht,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const r=t.getContentType()||"",a=r.indexOf("application/json")>-1,n=l.isObject(e);if(n&&l.isHTMLForm(e)&&(e=new FormData(e)),l.isFormData(e))return a?JSON.stringify(os(e)):e;if(l.isArrayBuffer(e)||l.isBuffer(e)||l.isStream(e)||l.isFile(e)||l.isBlob(e)||l.isReadableStream(e))return e;if(l.isArrayBufferView(e))return e.buffer;if(l.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let o;if(n){const c=pe(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return Ur(e,c).toString();if((o=l.isFileList(e))||r.indexOf("multipart/form-data")>-1){const h=pe(this,"env"),u=h&&h.FormData;return Je(o?{"files[]":e}:e,u&&new u,c)}}return n||a?(t.setContentType("application/json",!1),Hr(e)):e}],transformResponse:[function(e){const t=pe(this,"transitional")||Fe.transitional,r=t&&t.forcedJSONParsing,a=pe(this,"responseType"),n=a==="json";if(l.isResponse(e)||l.isReadableStream(e))return e;if(e&&l.isString(e)&&(r&&!a||n)){const o=!(t&&t.silentJSONParsing)&&n;try{return JSON.parse(e,pe(this,"parseReviver"))}catch(c){if(o)throw c.name==="SyntaxError"?y.from(c,y.ERR_BAD_RESPONSE,this,null,pe(this,"response")):c}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:$.classes.FormData,Blob:$.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};l.forEach(["delete","get","head","post","put","patch","query"],s=>{Fe.headers[s]={}});function et(s,e){const t=this||Fe,r=e||t,a=B.from(r.headers);let n=r.data;return l.forEach(s,function(o){n=o.call(t,n,a.normalize(),e?e.status:void 0)}),a.normalize(),n}function ls(s){return!!(s&&s.__CANCEL__)}let _e=class extends y{constructor(e,t,r){super(e??"canceled",y.ERR_CANCELED,t,r),this.name="CanceledError",this.__CANCEL__=!0}};function cs(s,e,t){const r=t.config.validateStatus;!t.status||!r||r(t.status)?s(t):e(new y("Request failed with status code "+t.status,t.status>=400&&t.status<500?y.ERR_BAD_REQUEST:y.ERR_BAD_RESPONSE,t.config,t.request,t))}function jr(s){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(s);return e&&e[1]||""}function zr(s,e){s=s||10;const t=new Array(s),r=new Array(s);let a=0,n=0,i;return e=e!==void 0?e:1e3,function(c){const h=Date.now(),u=r[n];i||(i=h),t[a]=c,r[a]=h;let f=n,v=0;for(;f!==a;)v+=t[f++],f=f%s;if(a=(a+1)%s,a===n&&(n=(n+1)%s),h-i<e)return;const P=u&&h-u;return P?Math.round(v*1e3/P):void 0}}function Wr(s,e){let t=0,r=1e3/e,a,n;const i=(h,u=Date.now())=>{t=u,a=null,n&&(clearTimeout(n),n=null),s(...h)};return[(...h)=>{const u=Date.now(),f=u-t;f>=r?i(h,u):(a=h,n||(n=setTimeout(()=>{n=null,i(a)},r-f)))},()=>a&&i(a)]}const ze=(s,e,t=3)=>{let r=0;const a=zr(50,250);return Wr(n=>{if(!n||typeof n.loaded!="number")return;const i=n.loaded,o=n.lengthComputable?n.total:void 0,c=o!=null?Math.min(i,o):i,h=Math.max(0,c-r),u=a(h);r=Math.max(r,c);const f={loaded:c,total:o,progress:o?c/o:void 0,bytes:h,rate:u||void 0,estimated:u&&o?(o-c)/u:void 0,event:n,lengthComputable:o!=null,[e?"download":"upload"]:!0};s(f)},t)},Ft=(s,e)=>{const t=s!=null;return[r=>e[0]({lengthComputable:t,total:s,loaded:r}),e[1]]},_t=s=>(...e)=>l.asap(()=>s(...e)),Gr=$.hasStandardBrowserEnv?((s,e)=>t=>(t=new URL(t,$.origin),s.protocol===t.protocol&&s.host===t.host&&(e||s.port===t.port)))(new URL($.origin),$.navigator&&/(msie|trident)/i.test($.navigator.userAgent)):()=>!0,Vr=$.hasStandardBrowserEnv?{write(s,e,t,r,a,n,i){if(typeof document>"u")return;const o=[`${s}=${encodeURIComponent(e)}`];l.isNumber(t)&&o.push(`expires=${new Date(t).toUTCString()}`),l.isString(r)&&o.push(`path=${r}`),l.isString(a)&&o.push(`domain=${a}`),n===!0&&o.push("secure"),l.isString(i)&&o.push(`SameSite=${i}`),document.cookie=o.join("; ")},read(s){if(typeof document>"u")return null;const e=document.cookie.split(";");for(let t=0;t<e.length;t++){const r=e[t].replace(/^\s+/,""),a=r.indexOf("=");if(a!==-1&&r.slice(0,a)===s)try{return decodeURIComponent(r.slice(a+1))}catch{return r.slice(a+1)}}return null},remove(s){this.write(s,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function Jr(s){return typeof s!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(s)}function Kr(s,e){return e?s.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):s}const Xr=/^https?:(?!\/\/)/i,Yr=/[\t\n\r]/g;function Qr(s){let e=0;for(;e<s.length&&s.charCodeAt(e)<=32;)e++;return s.slice(e)}function Zr(s){return Qr(s).replace(Yr,"")}function Dt(s,e){if(typeof s=="string"&&Xr.test(Zr(s)))throw new y('Invalid URL: missing "//" after protocol',y.ERR_INVALID_URL,e)}function ds(s,e,t,r){Dt(e,r);let a=!Jr(e);return s&&(a||t===!1)?(Dt(s,r),Kr(s,e)):e}const $t=s=>s instanceof B?{...s}:s;function ce(s,e){s=s||{},e=e||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(u,f,v,P){return l.isPlainObject(u)&&l.isPlainObject(f)?l.merge.call({caseless:P},u,f):l.isPlainObject(f)?l.merge({},f):l.isArray(f)?f.slice():f}function a(u,f,v,P){if(l.isUndefined(f)){if(!l.isUndefined(u))return r(void 0,u,v,P)}else return r(u,f,v,P)}function n(u,f){if(!l.isUndefined(f))return r(void 0,f)}function i(u,f){if(l.isUndefined(f)){if(!l.isUndefined(u))return r(void 0,u)}else return r(void 0,f)}function o(u){const f=l.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!l.isUndefined(f))if(l.isPlainObject(f)){if(l.hasOwnProp(f,u))return f[u]}else return;const v=l.hasOwnProp(s,"transitional")?s.transitional:void 0;if(l.isPlainObject(v)&&l.hasOwnProp(v,u))return v[u]}function c(u,f,v){if(l.hasOwnProp(e,v))return r(u,f);if(l.hasOwnProp(s,v))return r(void 0,u)}const h={url:n,method:n,data:n,baseURL:i,transformRequest:i,transformResponse:i,paramsSerializer:i,timeout:i,timeoutMessage:i,withCredentials:i,withXSRFToken:i,adapter:i,responseType:i,xsrfCookieName:i,xsrfHeaderName:i,onUploadProgress:i,onDownloadProgress:i,decompress:i,maxContentLength:i,maxBodyLength:i,beforeRedirect:i,transport:i,httpAgent:i,httpsAgent:i,cancelToken:i,socketPath:i,allowedSocketPaths:i,responseEncoding:i,validateStatus:c,headers:(u,f,v)=>a($t(u),$t(f),v,!0)};return l.forEach(Object.keys({...s,...e}),function(f){if(f==="__proto__"||f==="constructor"||f==="prototype")return;const v=l.hasOwnProp(h,f)?h[f]:a,P=l.hasOwnProp(s,f)?s[f]:void 0,m=l.hasOwnProp(e,f)?e[f]:void 0,S=v(P,m,f);l.isUndefined(S)&&v!==c||(t[f]=S)}),l.hasOwnProp(e,"validateStatus")&&l.isUndefined(e.validateStatus)&&o("validateStatusUndefinedResolves")===!1&&(l.hasOwnProp(s,"validateStatus")?t.validateStatus=r(void 0,s.validateStatus):delete t.validateStatus),t}const ea=["content-type","content-length"];function ta(s,e,t){if(t!=="content-only"){s.set(e);return}Object.entries(e||{}).forEach(([r,a])=>{ea.includes(r.toLowerCase())&&s.set(r,a)})}const sa=s=>encodeURIComponent(s).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16)));function us(s){const e=ce({},s),t=v=>l.hasOwnProp(e,v)?e[v]:void 0,r=t("data");let a=t("withXSRFToken");const n=t("xsrfHeaderName"),i=t("xsrfCookieName");let o=t("headers");const c=t("auth"),h=t("baseURL"),u=t("allowAbsoluteUrls"),f=t("url");if(e.headers=o=B.from(o),e.url=ns(ds(h,f,u,e),t("params"),t("paramsSerializer")),c){const v=l.getSafeProp(c,"username")||"",P=l.getSafeProp(c,"password")||"";try{o.set("Authorization","Basic "+btoa(v+":"+(P?sa(P):"")))}catch(m){throw y.from(m,y.ERR_BAD_OPTION_VALUE,s)}}if(l.isFormData(r)&&($.hasStandardBrowserEnv||$.hasStandardBrowserWebWorkerEnv||l.isReactNative(r)?o.setContentType(void 0):l.isFunction(r.getHeaders)&&ta(o,r.getHeaders(),t("formDataHeaderPolicy"))),$.hasStandardBrowserEnv&&(l.isFunction(a)&&(a=a(e)),a===!0||a==null&&Gr(e.url))){const P=n&&i&&Vr.read(i);P&&o.set(n,P)}return e}const ra=typeof XMLHttpRequest<"u",aa=ra&&function(s){return new Promise(function(t,r){const a=us(s);let n=a.data;const i=B.from(a.headers).normalize();let{responseType:o,onUploadProgress:c,onDownloadProgress:h}=a,u,f,v,P,m;function S(){P&&P(),m&&m(),a.cancelToken&&a.cancelToken.unsubscribe(u),a.signal&&a.signal.removeEventListener("abort",u)}let w=new XMLHttpRequest;w.open(a.method.toUpperCase(),a.url,!0),w.timeout=a.timeout;function p(){if(!w)return;const L=B.from("getAllResponseHeaders"in w&&w.getAllResponseHeaders()),k={data:!o||o==="text"||o==="json"?w.responseText:w.response,status:w.status,statusText:w.statusText,headers:L,config:s,request:w};cs(function(j){t(j),S()},function(j){r(j),S()},k),w=null}"onloadend"in w?w.onloadend=p:w.onreadystatechange=function(){!w||w.readyState!==4||w.status===0&&!(w.responseURL&&w.responseURL.startsWith("file:"))||setTimeout(p)},w.onabort=function(){w&&(r(new y("Request aborted",y.ECONNABORTED,s,w)),S(),w=null)},w.onerror=function(A){const k=A&&A.message?A.message:"Network Error",O=new y(k,y.ERR_NETWORK,s,w);O.event=A||null,r(O),S(),w=null},w.ontimeout=function(){let A=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const k=a.transitional||ht;a.timeoutErrorMessage&&(A=a.timeoutErrorMessage),r(new y(A,k.clarifyTimeoutError?y.ETIMEDOUT:y.ECONNABORTED,s,w)),S(),w=null},n===void 0&&i.setContentType(null),"setRequestHeader"in w&&l.forEach(es(i),function(A,k){w.setRequestHeader(k,A)}),l.isUndefined(a.withCredentials)||(w.withCredentials=!!a.withCredentials),o&&o!=="json"&&(w.responseType=a.responseType),h&&([v,m]=ze(h,!0),w.addEventListener("progress",v)),c&&w.upload&&([f,P]=ze(c),w.upload.addEventListener("progress",f),w.upload.addEventListener("loadend",P)),(a.cancelToken||a.signal)&&(u=L=>{w&&(r(!L||L.type?new _e(null,s,w):L),w.abort(),S(),w=null)},a.cancelToken&&a.cancelToken.subscribe(u),a.signal&&(a.signal.aborted?u():a.signal.addEventListener("abort",u)));const E=jr(a.url);if(E&&!$.protocols.includes(E)){r(new y("Unsupported protocol "+E+":",y.ERR_BAD_REQUEST,s)),S();return}w.send(n||null)})},na=(s,e)=>{if(s=s?s.filter(Boolean):[],!e&&!s.length)return;const t=new AbortController;let r=!1;const a=function(c){if(!r){r=!0,i();const h=c instanceof Error?c:this.reason;t.abort(h instanceof y?h:new _e(h instanceof Error?h.message:h))}};let n=e&&setTimeout(()=>{n=null,a(new y(`timeout of ${e}ms exceeded`,y.ETIMEDOUT))},e);const i=()=>{s&&(n&&clearTimeout(n),n=null,s.forEach(c=>{c.unsubscribe?c.unsubscribe(a):c.removeEventListener("abort",a)}),s=null)};s.forEach(c=>c.addEventListener("abort",a,{once:!0}));const{signal:o}=t;return o.unsubscribe=()=>l.asap(i),o},ia=function*(s,e){let t=s.byteLength;if(t<e){yield s;return}let r=0,a;for(;r<t;)a=r+e,yield s.slice(r,a),r=a},oa=async function*(s,e){for await(const t of la(s))yield*ia(t,e)},la=async function*(s){if(s[Symbol.asyncIterator]){yield*s;return}const e=s.getReader();try{for(;;){const{done:t,value:r}=await e.read();if(t)break;yield r}}finally{await e.cancel()}},It=(s,e,t,r)=>{const a=oa(s,e);let n=0,i,o=c=>{i||(i=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:h,value:u}=await a.next();if(h){o(),c.close();return}let f=u.byteLength;if(t){let v=n+=f;t(v)}c.enqueue(new Uint8Array(u))}catch(h){throw o(h),h}},cancel(c){return o(c),a.return()}},{highWaterMark:2})},We=s=>s>=48&&s<=57||s>=65&&s<=70||s>=97&&s<=102,ca=(s,e,t)=>e+2<t&&We(s.charCodeAt(e+1))&&We(s.charCodeAt(e+2));function da(s){if(!s||typeof s!="string"||!s.startsWith("data:"))return 0;const e=s.indexOf(",");if(e<0)return 0;const t=s.slice(5,e),r=s.slice(e+1);if(/;base64/i.test(t)){let i=r.length;const o=r.length;for(let P=0;P<o;P++)if(r.charCodeAt(P)===37&&P+2<o){const m=r.charCodeAt(P+1),S=r.charCodeAt(P+2);We(m)&&We(S)&&(i-=2,P+=2)}let c=0,h=o-1;const u=P=>P>=2&&r.charCodeAt(P-2)===37&&r.charCodeAt(P-1)===51&&(r.charCodeAt(P)===68||r.charCodeAt(P)===100);h>=0&&(r.charCodeAt(h)===61?(c++,h--):u(h)&&(c++,h-=3)),c===1&&h>=0&&(r.charCodeAt(h)===61||u(h))&&c++;const v=Math.floor(i/4)*3-(c||0);return v>0?v:0}let n=0;for(let i=0,o=r.length;i<o;i++){const c=r.charCodeAt(i);if(c===37&&ca(r,i,o))n+=1,i+=2;else if(c<128)n+=1;else if(c<2048)n+=2;else if(c>=55296&&c<=56319&&i+1<o){const h=r.charCodeAt(i+1);h>=56320&&h<=57343?(n+=4,i++):n+=3}else n+=3}return n}const pt="1.18.1",Bt=64*1024,{isFunction:Be}=l,ua=s=>encodeURIComponent(s).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),Nt=s=>{if(!l.isString(s))return s;try{return decodeURIComponent(s)}catch{return s}},Ut=(s,...e)=>{try{return!!s(...e)}catch{return!1}},ha=s=>{const e=s.indexOf("://");let t=s;return e!==-1&&(t=t.slice(e+3)),t.includes("@")||t.includes(":")},fa=s=>{const e=l.global!==void 0&&l.global!==null?l.global:globalThis,{ReadableStream:t,TextEncoder:r}=e;s=l.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response},s);const{fetch:a,Request:n,Response:i}=s,o=a?Be(a):typeof fetch=="function",c=Be(n),h=Be(i);if(!o)return!1;const u=o&&Be(t),f=o&&(typeof r=="function"?(p=>E=>p.encode(E))(new r):async p=>new Uint8Array(await new n(p).arrayBuffer())),v=c&&u&&Ut(()=>{let p=!1;const E=new n($.origin,{body:new t,method:"POST",get duplex(){return p=!0,"half"}}),L=E.headers.has("Content-Type");return E.body!=null&&E.body.cancel(),p&&!L}),P=h&&u&&Ut(()=>l.isReadableStream(new i("").body)),m={stream:P&&(p=>p.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(p=>{!m[p]&&(m[p]=(E,L)=>{let A=E&&E[p];if(A)return A.call(E);throw new y(`Response type '${p}' is not supported`,y.ERR_NOT_SUPPORT,L)})});const S=async p=>{if(p==null)return 0;if(l.isBlob(p))return p.size;if(l.isSpecCompliantForm(p))return(await new n($.origin,{method:"POST",body:p}).arrayBuffer()).byteLength;if(l.isArrayBufferView(p)||l.isArrayBuffer(p))return p.byteLength;if(l.isURLSearchParams(p)&&(p=p+""),l.isString(p))return(await f(p)).byteLength},w=async(p,E)=>{const L=l.toFiniteNumber(p.getContentLength());return L??S(E)};return async p=>{let{url:E,method:L,data:A,signal:k,cancelToken:O,timeout:j,onDownloadProgress:de,onUploadProgress:ue,responseType:z,headers:W,withCredentials:te="same-origin",fetchOptions:Ee,maxContentLength:M,maxBodyLength:se}=us(p);const Z=l.isNumber(M)&&M>-1,he=l.isNumber(se)&&se>-1,$e=T=>l.hasOwnProp(p,T)?p[T]:void 0;let x=a||fetch;z=z?(z+"").toLowerCase():"text";let V=na([k,O&&O.toAbortSignal()],j),_=null;const X=V&&V.unsubscribe&&(()=>{V.unsubscribe()});let fe,Pe=null;const Et=()=>new y("Request body larger than maxBodyLength limit",y.ERR_BAD_REQUEST,p,_);try{let T;const H=$e("auth");if(H){const R=l.getSafeProp(H,"username")||"",q=l.getSafeProp(H,"password")||"";T={username:R,password:q}}if(ha(E)){const R=new URL(E,$.origin);if(!T&&(R.username||R.password)){const q=Nt(R.username),ee=Nt(R.password);T={username:q,password:ee}}(R.username||R.password)&&(R.username="",R.password="",E=R.href)}if(T&&(W.delete("authorization"),W.set("Authorization","Basic "+btoa(ua((T.username||"")+":"+(T.password||""))))),Z&&typeof E=="string"&&E.startsWith("data:")&&da(E)>M)throw new y("maxContentLength size of "+M+" exceeded",y.ERR_BAD_RESPONSE,p,_);if(he&&L!=="get"&&L!=="head"){const R=await S(A);if(typeof R=="number"&&isFinite(R)&&(fe=R,R>se))throw Et()}const Ie=he&&(l.isReadableStream(A)||l.isStream(A)),Pt=(R,q,ee)=>It(R,Bt,re=>{if(he&&re>se)throw Pe=Et();q&&q(re)},ee);if(v&&L!=="get"&&L!=="head"&&(ue||Ie)){if(fe=fe??await w(W,A),fe!==0||Ie){let R=new n(E,{method:"POST",body:A,duplex:"half"}),q;if(l.isFormData(A)&&(q=R.headers.get("content-type"))&&W.setContentType(q),R.body){const[ee,re]=ue&&Ft(fe,ze(_t(ue)))||[];A=Pt(R.body,ee,re)}}}else if(Ie&&!c&&u&&L!=="get"&&L!=="head")A=Pt(A);else if(Ie&&c&&!v&&L!=="get"&&L!=="head")throw new y("Stream request bodies are not supported by the current fetch implementation",y.ERR_NOT_SUPPORT,p,_);l.isString(te)||(te=te?"include":"omit");const Es=c&&"credentials"in n.prototype;if(l.isFormData(A)){const R=W.getContentType();R&&/^multipart\/form-data/i.test(R)&&!/boundary=/i.test(R)&&W.delete("content-type")}W.set("User-Agent","axios/"+pt,!1);const St={...Ee,signal:V,method:L.toUpperCase(),headers:es(W.normalize()),body:A,duplex:"half",credentials:Es?te:void 0};_=c&&new n(E,St);let Y=await(c?x(_,Ee):x(E,St));const Lt=B.from(Y.headers);if(Z){const R=l.toFiniteNumber(Lt.getContentLength());if(R!=null&&R>M)throw new y("maxContentLength size of "+M+" exceeded",y.ERR_BAD_RESPONSE,p,_)}const Ye=P&&(z==="stream"||z==="response");if(P&&Y.body&&(de||Z||Ye&&X)){const R={};["status","statusText","headers"].forEach(Se=>{R[Se]=Y[Se]});const q=l.toFiniteNumber(Lt.getContentLength()),[ee,re]=de&&Ft(q,ze(_t(de),!0))||[];let Rt=0;const Ps=Se=>{if(Z&&(Rt=Se,Rt>M))throw new y("maxContentLength size of "+M+" exceeded",y.ERR_BAD_RESPONSE,p,_);ee&&ee(Se)};Y=new i(It(Y.body,Bt,Ps,()=>{re&&re(),X&&X()}),R)}z=z||"text";let Q=await m[l.findKey(m,z)||"text"](Y,p);if(Z&&!P&&!Ye){let R;if(Q!=null&&(typeof Q.byteLength=="number"?R=Q.byteLength:typeof Q.size=="number"?R=Q.size:typeof Q=="string"&&(R=typeof r=="function"?new r().encode(Q).byteLength:Q.length)),typeof R=="number"&&R>M)throw new y("maxContentLength size of "+M+" exceeded",y.ERR_BAD_RESPONSE,p,_)}return!Ye&&X&&X(),await new Promise((R,q)=>{cs(R,q,{data:Q,headers:B.from(Y.headers),status:Y.status,statusText:Y.statusText,config:p,request:_})})}catch(T){if(X&&X(),V&&V.aborted&&V.reason instanceof y){const H=V.reason;throw H.config=p,_&&(H.request=_),T!==H&&Object.defineProperty(H,"cause",{__proto__:null,value:T,writable:!0,enumerable:!1,configurable:!0}),H}if(Pe)throw _&&!Pe.request&&(Pe.request=_),Pe;if(T instanceof y)throw _&&!T.request&&(T.request=_),T;if(T&&T.name==="TypeError"&&/Load failed|fetch/i.test(T.message)){const H=new y("Network Error",y.ERR_NETWORK,p,_,T&&T.response);throw Object.defineProperty(H,"cause",{__proto__:null,value:T.cause||T,writable:!0,enumerable:!1,configurable:!0}),H}throw y.from(T,T&&T.code,p,_,T&&T.response)}}},pa=new Map,hs=s=>{let e=s&&s.env||{};const{fetch:t,Request:r,Response:a}=e,n=[r,a,t];let i=n.length,o=i,c,h,u=pa;for(;o--;)c=n[o],h=u.get(c),h===void 0&&u.set(c,h=o?new Map:fa(e)),u=h;return h};hs();const gt={http:Tr,xhr:aa,fetch:{get:hs}};l.forEach(gt,(s,e)=>{if(s){try{Object.defineProperty(s,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(s,"adapterName",{__proto__:null,value:e})}});const Mt=s=>`- ${s}`,ga=s=>l.isFunction(s)||s===null||s===!1;function ma(s,e){s=l.isArray(s)?s:[s];const{length:t}=s;let r,a;const n={};for(let i=0;i<t;i++){r=s[i];let o;if(a=r,!ga(r)&&(a=gt[(o=String(r)).toLowerCase()],a===void 0))throw new y(`Unknown adapter '${o}'`);if(a&&(l.isFunction(a)||(a=a.get(e))))break;n[o||"#"+i]=a}if(!a){const i=Object.entries(n).map(([c,h])=>`adapter ${c} `+(h===!1?"is not supported by the environment":"is not available in the build"));let o=t?i.length>1?`since :
`+i.map(Mt).join(`
`):" "+Mt(i[0]):"as no adapter specified";throw new y("There is no suitable adapter to dispatch the request "+o,y.ERR_NOT_SUPPORT)}return a}const fs={getAdapter:ma,adapters:gt};function tt(s){if(s.cancelToken&&s.cancelToken.throwIfRequested(),s.signal&&s.signal.aborted)throw new _e(null,s)}function qt(s){return tt(s),s.headers=B.from(s.headers),s.data=et.call(s,s.transformRequest),["post","put","patch"].indexOf(s.method)!==-1&&s.headers.setContentType("application/x-www-form-urlencoded",!1),fs.getAdapter(s.adapter||Fe.adapter,s)(s).then(function(r){tt(s),s.response=r;try{r.data=et.call(s,s.transformResponse,r)}finally{delete s.response}return r.headers=B.from(r.headers),r},function(r){if(!ls(r)&&(tt(s),r&&r.response)){s.response=r.response;try{r.response.data=et.call(s,s.transformResponse,r.response)}finally{delete s.response}r.response.headers=B.from(r.response.headers)}return Promise.reject(r)})}const Ke={};["object","boolean","number","function","string","symbol"].forEach((s,e)=>{Ke[s]=function(r){return typeof r===s||"a"+(e<1?"n ":" ")+s}});const Ht={};Ke.transitional=function(e,t,r){function a(n,i){return"[Axios v"+pt+"] Transitional option '"+n+"'"+i+(r?". "+r:"")}return(n,i,o)=>{if(e===!1)throw new y(a(i," has been removed"+(t?" in "+t:"")),y.ERR_DEPRECATED);return t&&!Ht[i]&&(Ht[i]=!0,console.warn(a(i," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(n,i,o):!0}};Ke.spelling=function(e){return(t,r)=>(console.warn(`${r} is likely a misspelling of ${e}`),!0)};function ya(s,e,t){if(typeof s!="object"||s===null)throw new y("options must be an object",y.ERR_BAD_OPTION_VALUE);const r=Object.keys(s);let a=r.length;for(;a-- >0;){const n=r[a],i=Object.prototype.hasOwnProperty.call(e,n)?e[n]:void 0;if(i){const o=s[n],c=o===void 0||i(o,n,s);if(c!==!0)throw new y("option "+n+" must be "+c,y.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new y("Unknown option "+n,y.ERR_BAD_OPTION)}}const Me={assertOptions:ya,validators:Ke},I=Me.validators;let oe=class{constructor(e){this.defaults=e||{},this.interceptors={request:new kt,response:new kt}}async request(e,t){try{return await this._request(e,t)}catch(r){if(r instanceof Error){let a={};Error.captureStackTrace?Error.captureStackTrace(a):a=new Error;const n=(()=>{if(!a.stack)return"";const i=a.stack.indexOf(`
`);return i===-1?"":a.stack.slice(i+1)})();try{if(!r.stack)r.stack=n;else if(n){const i=n.indexOf(`
`),o=i===-1?-1:n.indexOf(`
`,i+1),c=o===-1?"":n.slice(o+1);String(r.stack).endsWith(c)||(r.stack+=`
`+n)}}catch{}}throw r}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=ce(this.defaults,t);const{transitional:r,paramsSerializer:a,headers:n}=t;r!==void 0&&Me.assertOptions(r,{silentJSONParsing:I.transitional(I.boolean),forcedJSONParsing:I.transitional(I.boolean),clarifyTimeoutError:I.transitional(I.boolean),legacyInterceptorReqResOrdering:I.transitional(I.boolean),advertiseZstdAcceptEncoding:I.transitional(I.boolean),validateStatusUndefinedResolves:I.transitional(I.boolean)},!1),a!=null&&(l.isFunction(a)?t.paramsSerializer={serialize:a}:Me.assertOptions(a,{encode:I.function,serialize:I.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Me.assertOptions(t,{baseUrl:I.spelling("baseURL"),withXsrfToken:I.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let i=n&&l.merge(n.common,n[t.method]);n&&l.forEach(["delete","get","head","post","put","patch","query","common"],m=>{delete n[m]}),t.headers=B.concat(i,n);const o=[];let c=!0;this.interceptors.request.forEach(function(S){if(typeof S.runWhen=="function"&&S.runWhen(t)===!1)return;c=c&&S.synchronous;const w=t.transitional||ht;w&&w.legacyInterceptorReqResOrdering?o.unshift(S.fulfilled,S.rejected):o.push(S.fulfilled,S.rejected)});const h=[];this.interceptors.response.forEach(function(S){h.push(S.fulfilled,S.rejected)});let u,f=0,v;if(!c){const m=[qt.bind(this),void 0];for(m.unshift(...o),m.push(...h),v=m.length,u=Promise.resolve(t);f<v;)u=u.then(m[f++],m[f++]);return u}v=o.length;let P=t;for(;f<v;){const m=o[f++],S=o[f++];try{P=m(P)}catch(w){S.call(this,w);break}}try{u=qt.call(this,P)}catch(m){return Promise.reject(m)}for(f=0,v=h.length;f<v;)u=u.then(h[f++],h[f++]);return u}getUri(e){e=ce(this.defaults,e);const t=ds(e.baseURL,e.url,e.allowAbsoluteUrls,e);return ns(t,e.params,e.paramsSerializer)}};l.forEach(["delete","get","head","options"],function(e){oe.prototype[e]=function(t,r){return this.request(ce(r||{},{method:e,url:t,data:r&&l.hasOwnProp(r,"data")?r.data:void 0}))}});l.forEach(["post","put","patch","query"],function(e){function t(r){return function(n,i,o){return this.request(ce(o||{},{method:e,headers:r?{"Content-Type":"multipart/form-data"}:{},url:n,data:i}))}}oe.prototype[e]=t(),e!=="query"&&(oe.prototype[e+"Form"]=t(!0))});let wa=class ps{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(n){t=n});const r=this;this.promise.then(a=>{if(!r._listeners)return;let n=r._listeners.length;for(;n-- >0;)r._listeners[n](a);r._listeners=null}),this.promise.then=a=>{let n;const i=new Promise(o=>{r.subscribe(o),n=o}).then(a);return i.cancel=function(){r.unsubscribe(n)},i},e(function(n,i,o){r.reason||(r.reason=new _e(n,i,o),t(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=r=>{e.abort(r)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new ps(function(a){e=a}),cancel:e}}};function ba(s){return function(t){return s.apply(null,t)}}function va(s){return l.isObject(s)&&s.isAxiosError===!0}const lt={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(lt).forEach(([s,e])=>{lt[e]=s});function gs(s){const e=new oe(s),t=Wt(oe.prototype.request,e);return l.extend(t,oe.prototype,e,{allOwnKeys:!0}),l.extend(t,e,null,{allOwnKeys:!0}),t.create=function(a){return gs(ce(s,a))},t}const F=gs(Fe);F.Axios=oe;F.CanceledError=_e;F.CancelToken=wa;F.isCancel=ls;F.VERSION=pt;F.toFormData=Je;F.AxiosError=y;F.Cancel=F.CanceledError;F.all=function(e){return Promise.all(e)};F.spread=ba;F.isAxiosError=va;F.mergeConfig=ce;F.AxiosHeaders=B;F.formToJSON=s=>os(l.isHTMLForm(s)?new FormData(s):s);F.getAdapter=fs.getAdapter;F.HttpStatusCode=lt;F.default=F;const{Axios:ja,AxiosError:za,CanceledError:Wa,isCancel:Ga,CancelToken:Va,VERSION:Ja,all:Ka,Cancel:Xa,isAxiosError:Ya,spread:Qa,toFormData:Za,AxiosHeaders:en,HttpStatusCode:tn,formToJSON:sn,getAdapter:rn,mergeConfig:an,create:nn}=F,d=(s,e="info",t=3e3)=>{if(!document.getElementById("notification-container")){const o=document.createElement("div");o.id="notification-container",o.style.position="fixed",o.style.top="20px",o.style.right="20px",o.style.zIndex="9999",o.style.maxWidth="400px",document.body.appendChild(o)}const a=document.createElement("div");a.className=`notification notification-${e}`,a.style.cssText=`
    background: ${e==="success"?"#4CAF50":e==="error"?"#f44336":e==="warning"?"#ff9800":"#2196F3"};
    color: white;
    padding: 16px 20px;
    margin-bottom: 10px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    animation: slideInRight 0.3s ease;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    position: relative;
    opacity: 0;
    transform: translateX(100%);
  `,a.textContent=s;const n=document.createElement("button");n.innerHTML="×",n.style.cssText=`
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.7;
    padding: 0 5px;
  `,n.addEventListener("click",()=>{jt(a)}),a.appendChild(n),document.getElementById("notification-container").appendChild(a),setTimeout(()=>{a.style.opacity="1",a.style.transform="translateX(0)"},10),t>0&&setTimeout(()=>{jt(a)},t)},jt=s=>{s.parentElement&&(s.style.opacity="0",s.style.transform="translateX(100%)",setTimeout(()=>{s.parentElement&&s.remove()},300))},J=s=>{const e=document.getElementById(`loading-${s}`);e&&(e.style.display="flex");const t=document.getElementById("global-loading");t&&!document.querySelector(".loading-overlay.active")&&t.classList.add("active")},K=s=>{const e=document.getElementById(`loading-${s}`);e&&(e.style.display="none");const t=document.getElementById("global-loading");t&&document.querySelectorAll('.loading-overlay:not([style*="display: none"])').length===0&&t.classList.remove("active")},N=(s,e="USD")=>new Intl.NumberFormat("en-US",{style:"currency",currency:e}).format(s),Oe=(s,e={})=>new Intl.DateTimeFormat("en-US",{year:"numeric",month:"long",day:"numeric",...e}).format(new Date(s)),Ea=(s,e)=>{let t;return function(...a){const n=()=>{clearTimeout(t),s(...a)};clearTimeout(t),t=setTimeout(n,e)}},ms=s=>{const e=document.getElementById("cart-badge");e&&(s>0?(e.textContent=s,e.style.display="flex"):e.style.display="none")},Pa=s=>{const e=document.getElementById("wishlist-badge");e&&(s>0?(e.textContent=s,e.style.display="flex"):e.style.display="none")},zt=s=>s?s.split(" ").map(e=>e[0]).join("").toUpperCase().slice(0,2):"",st={},ys=(st==null?void 0:st.VITE_API_URL)||"/api",Sa=3e4,g=F.create({baseURL:ys,timeout:Sa,headers:{"Content-Type":"application/json",Accept:"application/json"}});g.interceptors.request.use(s=>{const e=bt();return e&&(s.headers.Authorization=`Bearer ${e}`),s},s=>(console.error("Request interceptor error:",s),Promise.reject(s)));g.interceptors.response.use(s=>s,async s=>{var a,n,i,o,c,h,u,f,v,P,m,S,w,p,E,L,A,k,O,j,de,ue,z,W,te,Ee,M,se,Z,he,$e;const e=s.config,t=((a=e.url)==null?void 0:a.includes("/auth/login"))||((n=e.url)==null?void 0:n.includes("/auth/register"))||((i=e.url)==null?void 0:i.includes("/auth/refresh-token"));if(((o=s.response)==null?void 0:o.status)===401&&!e._retry&&!t){e._retry=!0;try{const x=La();if(!x)throw new Error("No refresh token available");console.log("🔄 Refreshing token...");const V=await F.post(`${ys}/auth/refresh-token`,{refreshToken:x}),{accessToken:_,refreshToken:X}=V.data.data;return qe(_),ws(X),e.headers.Authorization=`Bearer ${_}`,console.log("✅ Token refreshed successfully"),g(e)}catch(x){return console.error("❌ Token refresh failed:",x),Ae(),Ae(),window.location.pathname.includes("/login")||(d("Your session has expired. Please login again.","warning"),setTimeout(()=>{window.location.href="/login"},1e3)),Promise.reject(x)}}if(((c=s.response)==null?void 0:c.status)===401){if(t)return Promise.reject(s);const x=((u=(h=s.response)==null?void 0:h.data)==null?void 0:u.message)||"Unauthorized. Please login again.";return!window.location.pathname.includes("/login")&&!window.location.pathname.includes("/register")&&setTimeout(()=>{window.location.href="/login"},1e3),Promise.reject({status:401,message:x,data:null})}if(((f=s.response)==null?void 0:f.status)===403){const x=((P=(v=s.response)==null?void 0:v.data)==null?void 0:P.message)||"You do not have permission to perform this action";return d(x,"error"),Promise.reject({status:403,message:x,data:((S=(m=s.response)==null?void 0:m.data)==null?void 0:S.data)||null})}if(((w=s.response)==null?void 0:w.status)===404){const x=((E=(p=s.response)==null?void 0:p.data)==null?void 0:E.message)||"Resource not found";return d(x,"warning"),Promise.reject({status:404,message:x,data:null})}if(((L=s.response)==null?void 0:L.status)===409){const x=((k=(A=s.response)==null?void 0:A.data)==null?void 0:k.message)||"Conflict occurred";return d(x,"warning"),Promise.reject({status:409,message:x,data:((j=(O=s.response)==null?void 0:O.data)==null?void 0:j.data)||null})}if(((de=s.response)==null?void 0:de.status)>=500){const x=((z=(ue=s.response)==null?void 0:ue.data)==null?void 0:z.message)||"Server error. Please try again later.";return d(x,"error"),Promise.reject({status:s.response.status,message:x,data:null})}if(s.request&&!s.response)return d("Network error - please check your connection","error"),Promise.reject({status:0,message:"Network error",data:null});const r=s.message||"An unexpected error occurred";return((W=s.response)==null?void 0:W.status)!==401&&d(r,"error"),Promise.reject({status:((te=s.response)==null?void 0:te.status)||-1,message:((M=(Ee=s.response)==null?void 0:Ee.data)==null?void 0:M.message)||r,data:((Z=(se=s.response)==null?void 0:se.data)==null?void 0:Z.data)||null,errors:(($e=(he=s.response)==null?void 0:he.data)==null?void 0:$e.errors)||null})});const b={auth:{register:s=>(console.log("📝 Registering user:",{...s,password:"***"}),g.post("/auth/register",s)),login:s=>(console.log("🔑 Logging in user:",{email:s.email}),g.post("/auth/login",s)),logout:()=>(console.log("🚪 Logging out"),g.post("/auth/logout")),refreshToken:s=>(console.log("🔄 Refreshing token"),g.post("/auth/refresh-token",s)),verifyEmail:s=>(console.log("✅ Verifying email"),g.get(`/auth/verify-email/${s}`)),forgotPassword:s=>(console.log("📧 Requesting password reset for:",s),g.post("/auth/forgot-password",{email:s})),resetPassword:(s,e)=>(console.log("🔐 Resetting password"),g.post(`/auth/reset-password/${s}`,e)),changePassword:s=>(console.log("🔑 Changing password"),g.post("/auth/change-password",s)),getProfile:()=>(console.log("👤 Getting profile"),g.get("/auth/profile")),updateProfile:s=>(console.log("👤 Updating profile"),g.put("/auth/profile",s)),socialLogin:s=>(console.log("🌐 Social login with token"),g.post("/auth/social-login",s)),getAddresses:()=>(console.log("🏠 Getting addresses"),g.get("/users/addresses")),addAddress:s=>(console.log("🏠 Adding address"),g.post("/users/addresses",s)),updateAddress:(s,e)=>(console.log("🏠 Updating address:",s),g.put(`/users/addresses/${s}`,e)),deleteAddress:s=>(console.log("🏠 Deleting address:",s),g.delete(`/users/addresses/${s}`)),setDefaultAddress:s=>(console.log("🏠 Setting default address:",s),g.put(`/users/addresses/${s}/default`))},products:{getAll:s=>(console.log("📦 Getting products with params:",s),g.get("/products",{params:s})),getById:s=>(console.log("📦 Getting product:",s),g.get(`/products/${s}`)),getBySlug:s=>(console.log("📦 Getting product by slug:",s),g.get(`/products/${s}`)),search:(s,e=10)=>(console.log("🔍 Searching products:",s),g.get("/products/search",{params:{q:s,limit:e}})),getFeatured:(s=8)=>(console.log("⭐ Getting featured products"),g.get("/products/featured",{params:{limit:s}})),getRelated:(s,e=4)=>(console.log("🔗 Getting related products for:",s),g.get(`/products/${s}/related`,{params:{limit:e}})),getReviews:(s,e)=>(console.log("⭐ Getting reviews for product:",s),g.get(`/products/${s}/reviews`,{params:e})),getCategories:()=>(console.log("📂 Getting categories"),g.get("/products/categories")),create:s=>(console.log("➕ Creating product:",s.name),g.post("/products",s)),update:(s,e)=>(console.log("✏️ Updating product:",s),g.put(`/products/${s}`,e)),delete:s=>(console.log("🗑️ Deleting product:",s),g.delete(`/products/${s}`))},cart:{get:()=>(console.log("🛒 Getting cart"),g.get("/cart")),addItem:s=>(console.log("➕ Adding to cart:",s),g.post("/cart/items",s)),updateItem:(s,e)=>(console.log("✏️ Updating cart item:",s),g.put(`/cart/items/${s}`,e)),removeItem:s=>(console.log("🗑️ Removing cart item:",s),g.delete(`/cart/items/${s}`)),clear:()=>(console.log("🧹 Clearing cart"),g.delete("/cart/clear")),applyPromo:s=>(console.log("🏷️ Applying promo:",s.code),g.post("/cart/promo",s)),removePromo:()=>(console.log("🏷️ Removing promo"),g.delete("/cart/promo"))},orders:{getAll:s=>(console.log("📋 Getting orders with params:",s),g.get("/orders",{params:s})),getById:s=>(console.log("📋 Getting order:",s),g.get(`/orders/${s}`)),create:s=>(console.log("📋 Creating order"),g.post("/orders",s)),cancel:(s,e)=>(console.log("❌ Cancelling order:",s),g.post(`/orders/${s}/cancel`,e)),track:s=>(console.log("📦 Tracking order:",s),g.get(`/orders/${s}/track`)),getInvoice:s=>(console.log("📄 Getting invoice for order:",s),g.get(`/orders/${s}/invoice`))},wishlist:{get:()=>(console.log("❤️ Getting wishlist"),g.get("/wishlist")),add:s=>(console.log("❤️ Adding to wishlist:",s.productId),g.post("/wishlist",s)),remove:s=>(console.log("❤️ Removing from wishlist:",s),g.delete(`/wishlist/${s}`)),moveToCart:(s,e)=>(console.log("🔄 Moving wishlist item to cart:",s),g.post(`/wishlist/move-to-cart/${s}`,e))},reviews:{create:s=>(console.log("⭐ Creating review for product:",s.productId),g.post("/reviews",s)),update:(s,e)=>(console.log("✏️ Updating review:",s),g.put(`/reviews/${s}`,e)),delete:s=>(console.log("🗑️ Deleting review:",s),g.delete(`/reviews/${s}`)),like:(s,e)=>(console.log("👍 Liking review:",s),g.post(`/reviews/${s}/like`,e))},admin:{getDashboard:()=>(console.log("📊 Getting admin dashboard"),g.get("/admin/dashboard")),getProducts:s=>(console.log("📦 Getting admin products with params:",s),g.get("/admin/products",{params:s})),importProducts:s=>(console.log("📥 Importing products"),g.post("/admin/products/import",s)),exportProducts:()=>(console.log("📤 Exporting products"),g.get("/admin/products/export")),getOrders:s=>(console.log("📋 Getting admin orders with params:",s),g.get("/admin/orders",{params:s})),updateOrderStatus:(s,e)=>(console.log("✏️ Updating order status:",s),g.patch(`/admin/orders/${s}/status`,e)),getInventory:()=>(console.log("📦 Getting inventory"),g.get("/admin/inventory")),getLowStock:()=>(console.log("⚠️ Getting low stock products"),g.get("/admin/inventory/low-stock")),getSalesAnalytics:s=>(console.log("📊 Getting sales analytics with params:",s),g.get("/admin/analytics/sales",{params:s})),getProductAnalytics:()=>(console.log("📊 Getting product analytics"),g.get("/admin/analytics/products")),getCustomerAnalytics:()=>(console.log("📊 Getting customer analytics"),g.get("/admin/analytics/customers"))},promos:{validate:s=>(console.log("🏷️ Validating promo:",s.code),g.post("/promos/validate",s)),getAll:()=>(console.log("🏷️ Getting all promos"),g.get("/promos")),create:s=>(console.log("➕ Creating promo:",s.code),g.post("/promos",s)),update:(s,e)=>(console.log("✏️ Updating promo:",s),g.put(`/promos/${s}`,e)),delete:s=>(console.log("🗑️ Deleting promo:",s),g.delete(`/promos/${s}`)),toggle:s=>(console.log("🔄 Toggling promo:",s),g.patch(`/promos/${s}/toggle`))},analytics:{getDashboard:()=>(console.log("📊 Getting analytics dashboard"),g.get("/analytics/dashboard")),getSales:s=>(console.log("📊 Getting sales analytics with params:",s),g.get("/analytics/sales",{params:s})),getProducts:s=>(console.log("📊 Getting product analytics with params:",s),g.get("/analytics/products",{params:s})),getCustomers:s=>(console.log("📊 Getting customer analytics with params:",s),g.get("/analytics/customers",{params:s})),getRevenue:s=>(console.log("📊 Getting revenue analytics with params:",s),g.get("/analytics/revenue",{params:s})),getOrders:s=>(console.log("📊 Getting order analytics with params:",s),g.get("/analytics/orders",{params:s})),trackEvent:s=>(console.log("📊 Tracking event:",s.event),g.post("/analytics/track",s))},upload:{file:(s,e)=>{console.log("📤 Uploading file:",s.name);const t=new FormData;return t.append("file",s),g.post("/uploads",t,{headers:{"Content-Type":"multipart/form-data"},onUploadProgress:e})},multiple:(s,e)=>{console.log("📤 Uploading multiple files:",s.length);const t=new FormData;return s.forEach(r=>t.append("files",r)),g.post("/uploads/multiple",t,{headers:{"Content-Type":"multipart/form-data"},onUploadProgress:e})},avatar:(s,e)=>{console.log("👤 Uploading avatar:",s.name);const t=new FormData;return t.append("avatar",s),g.post("/uploads/avatar",t,{headers:{"Content-Type":"multipart/form-data"},onUploadProgress:e})}},health:()=>(console.log("🏥 Checking API health"),g.get("/health")),version:()=>(console.log("📌 Getting API version"),g.get("/version"))},rt={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1},mt="auth_token",yt="refresh_token",wt="user_data",bt=()=>localStorage.getItem(mt),qe=s=>s&&localStorage.setItem(mt,s),Ae=()=>{localStorage.removeItem(mt),localStorage.removeItem(yt),localStorage.removeItem(wt)},La=()=>localStorage.getItem(yt),ws=s=>s&&localStorage.setItem(yt,s),Te=()=>{try{const s=localStorage.getItem(wt);return s?JSON.parse(s):null}catch{return null}},ge=s=>s&&localStorage.setItem(wt,JSON.stringify(s)),Ge=()=>!!bt(),at=()=>{const s=Te();return s&&(s.role==="admin"||s.role==="super_admin")};class C{static async register(e){var t,r,a,n,i,o,c,h;try{if(!((t=e.name)!=null&&t.trim()))throw new Error("Name is required");if(!((r=e.email)!=null&&r.trim()))throw new Error("Email is required");if(!e.password||e.password.length<8)throw new Error("Password must be at least 8 characters");if(e.password!==e.confirmPassword)throw new Error("Passwords do not match");J("register");const u={name:e.name.trim(),email:e.email.trim().toLowerCase(),password:e.password,confirmPassword:e.confirmPassword,phone:e.phone||null};console.log("📝 Registering user:",{name:u.name,email:u.email,phone:u.phone});const f=await b.auth.register(u);console.log("✅ Registration successful");const{user:v,token:P}=f.data.data;return qe(P),ge(v),d(`Welcome ${v.name}! Registration successful! 🎉`,"success"),{success:!0,user:v}}catch(u){console.error("❌ Registration error:",u);let f=u.message||"Registration failed";if((n=(a=u.response)==null?void 0:a.data)!=null&&n.message&&(f=u.response.data.message),((i=u.response)==null?void 0:i.status)===409)d("Email already registered. Please login.","warning");else if(((o=u.response)==null?void 0:o.status)===400){const v=(h=(c=u.response)==null?void 0:c.data)==null?void 0:h.errors;if(v&&Array.isArray(v)){const P=v.map(m=>m.message).join(", ");d(P,"error")}else d(f,"error")}else d(f,"error");return{success:!1,error:f}}finally{K("register")}}static async login(e,t){var r,a,n,i;try{if(!(e!=null&&e.trim())||!t)throw new Error("Email and password are required");J("login");const o={email:e.trim().toLowerCase(),password:t};console.log("🔑 Logging in user:",{email:o.email});const c=await b.auth.login(o);console.log("✅ Login successful");const{user:h,accessToken:u,refreshToken:f}=c.data.data;return qe(u),ws(f),ge(h),d(`Welcome back, ${h.name}! 👋`,"success"),{success:!0,user:h}}catch(o){console.error("❌ Login error:",o);let c="Invalid email or password. Please try again.";return(a=(r=o.response)==null?void 0:r.data)!=null&&a.message?c=o.response.data.message:o.message&&(c=o.message),c.toLowerCase().includes("locked")?d("Account is locked. Please try again after 15 minutes.","error"):c.toLowerCase().includes("deactivated")?d("Account is deactivated. Please contact support.","error"):((n=o.response)==null?void 0:n.status)===401?d("Invalid email or password. Please try again.","error"):((i=o.response)==null?void 0:i.status)===500?d("Server error. Please try again later.","error"):d(c,"error"),{success:!1,error:c}}finally{K("login")}}static async handleSocialLogin(e){var t,r;try{if(J("social"),!e)throw new Error("No token provided");const n=(await b.auth.socialLogin({token:e})).data.data;return qe(e),ge(n),d(`Welcome ${n.name}! 🎉`,"success"),{success:!0,user:n}}catch(a){console.error("Social login error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Social login failed";return d(n,"error"),{success:!1,error:n}}finally{K("social")}}static socialLogin(e){try{const t=(rt==null?void 0:rt.VITE_API_URL)||"http://localhost:5000/api";window.location.href=`${t}/auth/${e}`}catch(t){console.error(`${e} login error:`,t),d(`Failed to initiate ${e} login`,"error")}}static googleLogin(){this.socialLogin("google")}static facebookLogin(){this.socialLogin("facebook")}static githubLogin(){this.socialLogin("github")}static async logout(){try{await b.auth.logout()}catch(e){console.error("Logout error:",e)}finally{Ae(),window.location.href="/login"}}static async getProfile(){try{const t=(await b.auth.getProfile()).data.data;return ge(t),{success:!0,user:t}}catch(e){return console.error("Get profile error:",e),{success:!1,error:e.message}}}static async updateProfile(e){var t,r,a;try{J("profile");const n={name:(t=e.name)==null?void 0:t.trim(),phone:e.phone||null,bio:e.bio||null,preferredLanguage:e.preferredLanguage||null,avatarUrl:e.avatarUrl||null,dateOfBirth:e.dateOfBirth||null,gender:e.gender||null},o=(await b.auth.updateProfile(n)).data.data;return ge(o),d("Profile updated successfully!","success"),{success:!0,user:o}}catch(n){console.error("Update profile error:",n);const i=((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to update profile";return d(i,"error"),{success:!1,error:i}}finally{K("profile")}}static async updateAvatar(e){var t,r;try{if(!e)throw new Error("No file selected");J("avatar");const a=await b.upload.avatar(e),{url:n}=a.data.data;return(await this.updateProfile({avatarUrl:n})).success&&d("Avatar updated successfully!","success"),{success:!0,url:n}}catch(a){console.error("Avatar update error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to update avatar";return d(n,"error"),{success:!1,error:n}}finally{K("avatar")}}static async getAddresses(){var e,t;try{return{success:!0,addresses:(await b.auth.getAddresses()).data.data}}catch(r){return console.error("Get addresses error:",r),{success:!1,error:((t=(e=r.response)==null?void 0:e.data)==null?void 0:t.message)||r.message||"Failed to get addresses",addresses:[]}}}static async addAddress(e){var t,r;try{J("address");const a=await b.auth.addAddress(e);return d("Address added successfully!","success"),{success:!0,address:a.data.data}}catch(a){console.error("Add address error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to add address";return d(n,"error"),{success:!1,error:n}}finally{K("address")}}static async updateAddress(e,t){var r,a;try{J("address");const n=await b.auth.updateAddress(e,t);return d("Address updated successfully!","success"),{success:!0,address:n.data.data}}catch(n){console.error("Update address error:",n);const i=((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to update address";return d(i,"error"),{success:!1,error:i}}finally{K("address")}}static async deleteAddress(e){var t,r;try{return await b.auth.deleteAddress(e),d("Address deleted!","success"),{success:!0}}catch(a){console.error("Delete address error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to delete address";return d(n,"error"),{success:!1,error:n}}}static async setDefaultAddress(e){var t,r;try{const a=await b.auth.setDefaultAddress(e);return d("Default address set!","success"),{success:!0,address:a.data.data}}catch(a){console.error("Set default address error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to set default address";return d(n,"error"),{success:!1,error:n}}}static async changePassword(e,t){var r,a,n;try{if(!e||!t)throw new Error("Current password and new password are required");if(t.length<8)throw new Error("New password must be at least 8 characters");return J("password"),await b.auth.changePassword({currentPassword:e,newPassword:t}),d("Password changed successfully!","success"),{success:!0}}catch(i){console.error("Change password error:",i);const o=((a=(r=i.response)==null?void 0:r.data)==null?void 0:a.message)||i.message||"Failed to change password";return((n=i.response)==null?void 0:n.status)===401?d("Current password is incorrect","error"):d(o,"error"),{success:!1,error:o}}finally{K("password")}}static async forgotPassword(e){var t,r;try{if(!(e!=null&&e.trim()))throw new Error("Email is required");return J("forgot"),await b.auth.forgotPassword(e.trim().toLowerCase()),d("Password reset email sent! Please check your inbox.","success"),{success:!0}}catch(a){console.error("Forgot password error:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to send reset email";return d(n,"error"),{success:!1,error:n}}finally{K("forgot")}}static async resetPassword(e,t){var r,a,n;try{if(!e)throw new Error("Reset token is required");if(!t||t.length<8)throw new Error("Password must be at least 8 characters");return J("reset"),await b.auth.resetPassword(e,{password:t}),d("Password reset successfully! Please login.","success"),{success:!0}}catch(i){console.error("Reset password error:",i);const o=((a=(r=i.response)==null?void 0:r.data)==null?void 0:a.message)||i.message||"Failed to reset password";return((n=i.response)==null?void 0:n.status)===400?d("Invalid or expired reset token","error"):d(o,"error"),{success:!1,error:o}}finally{K("reset")}}static async verifyEmail(e){var t,r,a;try{if(!e)throw new Error("Verification token is required");return await b.auth.verifyEmail(e),d("Email verified successfully!","success"),{success:!0}}catch(n){console.error("Verify email error:",n);const i=((r=(t=n.response)==null?void 0:t.data)==null?void 0:r.message)||n.message||"Failed to verify email";return((a=n.response)==null?void 0:a.status)===400?d("Invalid or expired verification token","error"):d(i,"error"),{success:!1,error:i}}}static async checkAuth(){if(!Ge())return{authenticated:!1};try{const e=await this.getProfile();return e.success?{authenticated:!0,user:e.user}:(Ae(),{authenticated:!1})}catch(e){return console.error("Check auth error:",e),Ae(),{authenticated:!1}}}static getAuthHeaders(){const e=bt();return e?{Authorization:`Bearer ${e}`}:{}}}class Ra{constructor(){this.cart=null,this.listeners=[],this.loading=!1}async init(){try{this.loading=!0;const e=await b.cart.get();return this.cart=e.data.data,this.updateBadge(),this.notifyListeners(),this.cart}catch(e){return console.error("Failed to load cart:",e),null}finally{this.loading=!1}}getCart(){return this.cart}getItems(){var e;return((e=this.cart)==null?void 0:e.items)||[]}getTotals(){if(!this.cart)return{items:0,subtotal:0,discount:0,total:0};const e=this.cart.items||[],t=e.reduce((i,o)=>i+o.quantity,0),r=e.reduce((i,o)=>i+o.totalPrice,0),a=this.cart.discountAmount||0,n=this.cart.finalPrice||r-a;return{items:t,subtotal:r,discount:a,total:n,formattedSubtotal:N(r),formattedDiscount:N(a),formattedTotal:N(n)}}async addItem(e,t=1,r=null){var a,n;try{this.loading=!0;const i={productId:e,quantity:parseInt(t)};r&&(i.variantId=r);const o=await b.cart.addItem(i);return this.cart=o.data.data,this.updateBadge(),this.notifyListeners(),{success:!0,data:o.data.data}}catch(i){return console.error("Add to cart error:",i),{success:!1,error:((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||"Failed to add to cart"}}finally{this.loading=!1}}async updateItem(e,t){try{this.loading=!0;const r=await b.cart.updateItem(e,{quantity:t});return this.cart=r.data.data,this.updateBadge(),this.notifyListeners(),{success:!0,data:r.data.data}}catch(r){return d(r.message||i18n.t("cart.updateError"),"error"),{success:!1,error:r.message}}finally{this.loading=!1}}async removeItem(e){try{return this.loading=!0,await b.cart.removeItem(e),this.cart.items=this.cart.items.filter(t=>t.id!==e),await this.updateTotals(),this.updateBadge(),this.notifyListeners(),d(i18n.t("cart.itemRemoved"),"success"),{success:!0}}catch(t){return d(t.message||i18n.t("cart.removeError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async clear(){try{return this.loading=!0,await b.cart.clear(),this.cart.items=[],await this.updateTotals(),this.updateBadge(),this.notifyListeners(),d(i18n.t("cart.cleared"),"success"),{success:!0}}catch(e){return d(e.message||i18n.t("cart.clearError"),"error"),{success:!1,error:e.message}}finally{this.loading=!1}}async applyPromo(e){try{this.loading=!0;const t=await b.cart.applyPromo({code:e});return this.cart=t.data.data,this.updateBadge(),this.notifyListeners(),d(i18n.t("cart.promoApplied"),"success"),{success:!0,data:t.data.data}}catch(t){return d(t.message||i18n.t("cart.promoError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async removePromo(){try{this.loading=!0;const e=await b.cart.removePromo();return this.cart=e.data.data,this.updateBadge(),this.notifyListeners(),d(i18n.t("cart.promoRemoved"),"success"),{success:!0}}catch(e){return d(e.message||i18n.t("cart.promoRemoveError"),"error"),{success:!1,error:e.message}}finally{this.loading=!1}}async updateTotals(){try{const e=this.getTotals();return this.cart&&(this.cart.totalItems=e.items,this.cart.totalPrice=e.subtotal,this.cart.finalPrice=e.total,this.cart.discountAmount=e.discount),e}catch(e){return console.error("Failed to update totals:",e),null}}updateBadge(){const e=this.getTotals();ms(e.items)}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e(this.cart)}catch(t){console.error("Error in cart listener:",t)}})}getItemCount(){var e,t;return((t=(e=this.cart)==null?void 0:e.items)==null?void 0:t.reduce((r,a)=>r+a.quantity,0))||0}isInCart(e,t=null){var r;return(r=this.cart)!=null&&r.items?this.cart.items.some(a=>a.productId===e&&(t?a.variantId===t:!a.variantId)):!1}getCartItem(e,t=null){var r;return(r=this.cart)!=null&&r.items?this.cart.items.find(a=>a.productId===e&&(t?a.variantId===t:!a.variantId)):null}getCheckoutData(){return this.cart?{items:this.cart.items.map(e=>({productId:e.productId,variantId:e.variantId,quantity:e.quantity,price:e.price})),subtotal:this.cart.totalPrice,discount:this.cart.discountAmount||0,total:this.cart.finalPrice||this.cart.totalPrice,promoCode:this.cart.promoCodeId}:null}reset(){this.cart=null,this.updateBadge(),this.notifyListeners()}}const ne=new Ra;class Aa{constructor(){this.products=[],this.categories=[],this.filters={category:null,minPrice:null,maxPrice:null,rating:null,inStock:null,sortBy:"createdAt",sortOrder:"desc",search:"",page:1,limit:20},this.pagination={total:0,pages:0,currentPage:1},this.loading=!1,this.listeners=[]}async init(){await this.loadCategories(),await this.loadProducts()}async loadProducts(e={}){try{this.loading=!0;const t={...this.filters,...e},r=await b.products.getAll(t);return this.products=r.data.data,this.pagination=r.data.pagination,this.filters.page=t.page||1,this.notifyListeners(),{products:this.products,pagination:this.pagination}}catch(t){return d(t.message||i18n.t("products.loadError"),"error"),{products:[],pagination:null}}finally{this.loading=!1}}async getProduct(e){try{return this.loading=!0,(await b.products.getById(e)).data.data}catch(t){return d(t.message||i18n.t("products.loadError"),"error"),null}finally{this.loading=!1}}async getProductBySlug(e){try{return this.loading=!0,(await b.products.getBySlug(e)).data.data}catch(t){return d(t.message||i18n.t("products.loadError"),"error"),null}finally{this.loading=!1}}async loadCategories(){try{const e=await b.products.getCategories();return this.categories=e.data.data,this.categories}catch(e){return console.error("Failed to load categories:",e),[]}}async search(e,t=10){try{return!e||e.length<2?[]:(await b.products.search(e,t)).data.data}catch(r){return console.error("Search error:",r),[]}}async getFeatured(e=8){try{return(await b.products.getFeatured(e)).data.data}catch(t){return console.error("Failed to load featured products:",t),[]}}async getRelated(e,t=4){try{return(await b.products.getRelated(e,t)).data.data}catch(r){return console.error("Failed to load related products:",r),[]}}async getReviews(e,t={}){try{return(await b.products.getReviews(e,t)).data}catch(r){return console.error("Failed to load reviews:",r),{data:[],pagination:null}}}setFilter(e,t){this.filters[e]=t,e!=="page"&&(this.filters.page=1)}getFilters(){return{...this.filters}}clearFilters(){this.filters={category:null,minPrice:null,maxPrice:null,rating:null,inStock:null,sortBy:"createdAt",sortOrder:"desc",search:"",page:1,limit:20}}applyFilters(e){this.filters={...this.filters,...e,page:1}}goToPage(e){this.filters.page=e}getCategories(){return this.categories}getCategory(e){return this.categories.find(t=>t.id===e)}getCategoryBySlug(e){return this.categories.find(t=>t.slug===e)}applyCategory(e){if(!e||e==="all")this.filters.category=null;else{const r=/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(String(e))?this.getCategory(e):this.getCategoryBySlug(e);this.filters.category=r?r.id:e}this.filters.page=1}getCategoryTree(){return this.categories.filter(e=>!e.parentId)}getSubcategories(e){return this.categories.filter(t=>t.parentId===e)}formatPrice(e){return N(e)}getDiscountPercentage(e){return!e.comparePrice||e.comparePrice<=e.price?0:Math.round((e.comparePrice-e.price)/e.comparePrice*100)}isInStock(e){return e.stockQuantity>0}getStockStatus(e){return e.stockQuantity<=0?{text:i18n.t("products.outOfStock"),class:"out-of-stock"}:e.stockQuantity<=e.lowStockThreshold?{text:i18n.t("products.lowStock"),class:"low-stock"}:{text:i18n.t("products.inStock"),class:"in-stock"}}getRating(e){return{average:e.averageRating||0,count:e.totalReviews||0,stars:this.getRatingStars(e.averageRating||0)}}getRatingStars(e){const t=Math.floor(e),r=e%1>=.5,a=5-t-(r?1:0);return{full:t,half:r,empty:a}}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e({products:this.products,pagination:this.pagination,filters:this.filters})}catch(t){console.error("Error in product listener:",t)}})}getVariants(e){return e.variants||[]}getImages(e){return e.images||[]}getPrimaryImage(e){const t=this.getImages(e);return t.find(r=>r.isPrimary)||t[0]||null}getAttributes(e){return e.attributes||[]}getAttributeValues(e,t){return this.getAttributes(e).filter(a=>a.attributeName===t).map(a=>a.attributeValue)}getAttributeNames(e){const t=this.getAttributes(e);return[...new Set(t.map(r=>r.attributeName))]}}const D=new Aa;class Ta{constructor(){this.items=[],this.loading=!1,this.listeners=[]}async init(){await this.loadWishlist()}async loadWishlist(){try{this.loading=!0;const e=await b.wishlist.get();return this.items=e.data.data||[],this.notifyListeners(),this.items}catch(e){return console.error("Failed to load wishlist:",e),[]}finally{this.loading=!1}}getItems(){return this.items}getCount(){return this.items.length}async addItem(e,t=null,r=""){try{this.loading=!0;const a=await b.wishlist.add({productId:e,variantId:t,notes:r});return this.items=a.data.data||[],this.notifyListeners(),d(i18n.t("wishlist.added"),"success"),{success:!0,data:a.data.data}}catch(a){return d(a.message||i18n.t("wishlist.addError"),"error"),{success:!1,error:a.message}}finally{this.loading=!1}}async removeItem(e){try{return this.loading=!0,await b.wishlist.remove(e),this.items=this.items.filter(t=>t.id!==e),this.notifyListeners(),d(i18n.t("wishlist.removed"),"success"),{success:!0}}catch(t){return d(t.message||i18n.t("wishlist.removeError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async removeByProductId(e,t=null){const r=this.items.find(a=>a.productId===e&&(t?a.variantId===t:!a.variantId));return r?this.removeItem(r.id):{success:!1,error:"Item not found"}}async moveToCart(e,t=1){try{this.loading=!0;const r=await b.wishlist.moveToCart(e,{quantity:t});return this.items=this.items.filter(a=>a.id!==e),this.notifyListeners(),await ne.init(),d(i18n.t("wishlist.movedToCart"),"success"),{success:!0,data:r.data.data}}catch(r){return d(r.message||i18n.t("wishlist.moveError"),"error"),{success:!1,error:r.message}}finally{this.loading=!1}}async moveAllToCart(){try{this.loading=!0;let e=0,t=0;for(const r of this.items)(await this.moveToCart(r.id,1)).success?e++:t++;return e>0&&d(i18n.t("wishlist.movedAll",{count:e}),"success"),t>0&&d(i18n.t("wishlist.moveAllError",{count:t}),"error"),{success:!0,successCount:e,errorCount:t}}catch(e){return d(e.message||i18n.t("wishlist.moveAllError"),"error"),{success:!1,error:e.message}}finally{this.loading=!1}}isInWishlist(e,t=null){return this.items.some(r=>r.productId===e&&(t?r.variantId===t:!r.variantId))}getWishlistItem(e,t=null){return this.items.find(r=>r.productId===e&&(t?r.variantId===t:!r.variantId))}async toggleItem(e,t=null,r=""){return this.isInWishlist(e,t)?this.removeByProductId(e,t):this.addItem(e,t,r)}async clear(){try{this.loading=!0;const e=[...this.items];let t=0;for(const r of e)(await this.removeItem(r.id)).success&&t++;return d(i18n.t("wishlist.cleared"),"success"),{success:!0,count:t}}catch(e){return d(e.message||i18n.t("wishlist.clearError"),"error"),{success:!1,error:e.message}}finally{this.loading=!1}}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e(this.items)}catch(t){console.error("Error in wishlist listener:",t)}})}}const ae=new Ta;class Ca{constructor(){this.reviews=[],this.loading=!1,this.listeners=[]}async loadReviews(e,t={}){try{this.loading=!0;const r=await b.products.getReviews(e,t);return this.reviews=r.data.data||[],this.pagination=r.data.pagination||null,this.notifyListeners(),this.reviews}catch(r){return console.error("Failed to load reviews:",r),[]}finally{this.loading=!1}}getReviews(){return this.reviews}getPagination(){return this.pagination}async createReview(e){try{this.loading=!0;const r=(await b.reviews.create(e)).data.data;return r.productId===this.currentProductId&&(this.reviews.unshift(r),this.notifyListeners()),d(i18n.t("reviews.created"),"success"),{success:!0,data:r}}catch(t){return d(t.message||i18n.t("reviews.createError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async updateReview(e,t){try{this.loading=!0;const a=(await b.reviews.update(e,t)).data.data,n=this.reviews.findIndex(i=>i.id===e);return n!==-1&&(this.reviews[n]=a,this.notifyListeners()),d(i18n.t("reviews.updated"),"success"),{success:!0,data:a}}catch(r){return d(r.message||i18n.t("reviews.updateError"),"error"),{success:!1,error:r.message}}finally{this.loading=!1}}async deleteReview(e){try{return this.loading=!0,await b.reviews.delete(e),this.reviews=this.reviews.filter(t=>t.id!==e),this.notifyListeners(),d(i18n.t("reviews.deleted"),"success"),{success:!0}}catch(t){return d(t.message||i18n.t("reviews.deleteError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async likeReview(e){try{this.loading=!0;const t=await b.reviews.like(e,{isLike:!0}),r=this.reviews.findIndex(a=>a.id===e);return r!==-1&&(this.reviews[r]={...this.reviews[r],...t.data.data},this.notifyListeners()),{success:!0,data:t.data.data}}catch(t){return d(t.message||i18n.t("reviews.likeError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async unlikeReview(e){try{this.loading=!0;const t=await b.reviews.like(e,{isLike:!1}),r=this.reviews.findIndex(a=>a.id===e);return r!==-1&&(this.reviews[r]={...this.reviews[r],...t.data.data},this.notifyListeners()),{success:!0,data:t.data.data}}catch(t){return d(t.message||i18n.t("reviews.unlikeError"),"error"),{success:!1,error:t.message}}finally{this.loading=!1}}async toggleLike(e){var a;const t=this.reviews.find(n=>n.id===e);return t?((a=t._count)==null?void 0:a.likes)>0?this.unlikeReview(e):this.likeReview(e):{success:!1,error:"Review not found"}}getReview(e){return this.reviews.find(t=>t.id===e)}getCount(){return this.reviews.length}getAverageRating(){if(this.reviews.length===0)return 0;const e=this.reviews.reduce((t,r)=>t+r.rating,0);return Math.round(e/this.reviews.length*10)/10}getRatingDistribution(){const e={1:0,2:0,3:0,4:0,5:0};return this.reviews.forEach(t=>{e[t.rating]!==void 0&&e[t.rating]++}),e}getReviewsByRating(e){return this.reviews.filter(t=>t.rating===e)}formatDate(e){return Oe(e)}async canReview(e){try{return(await b.products.canReview(e)).data.data.canReview}catch{return!1}}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e(this.reviews)}catch(t){console.error("Error in review listener:",t)}})}}const bs=new Ca;class Oa{constructor(){this.orders=[],this.currentOrder=null,this.listeners=[],this.loading=!1,this.pagination={currentPage:1,pages:1,total:0,limit:10}}async init(){try{await this.loadOrders()}catch(e){console.error("Failed to initialize orders:",e)}}async loadOrders(e={}){try{this.loading=!0;const t=await b.orders.getAll({page:e.page||this.pagination.currentPage,limit:e.limit||this.pagination.limit,...e});return this.orders=t.data.data||[],this.pagination=t.data.pagination||this.pagination,this.notifyListeners(),this.orders}catch(t){return console.error("Failed to load orders:",t),[]}finally{this.loading=!1}}async getOrder(e){try{this.loading=!0;const t=await b.orders.getById(e);return this.currentOrder=t.data.data,this.currentOrder}catch(t){return d(t.message||"Failed to load order","error"),null}finally{this.loading=!1}}async createOrder(e){try{this.loading=!0;const r=(await b.orders.create(e)).data.data;return this.orders.unshift(r),this.notifyListeners(),d("Order placed successfully!","success"),{success:!0,data:r}}catch(t){return d(t.message||"Failed to place order","error"),{success:!1,error:t.message}}finally{this.loading=!1}}async cancelOrder(e,t=""){var r;try{this.loading=!0;const n=(await b.orders.cancel(e,{reason:t})).data.data,i=this.orders.findIndex(o=>o.id===e);return i!==-1&&(this.orders[i]=n),((r=this.currentOrder)==null?void 0:r.id)===e&&(this.currentOrder=n),this.notifyListeners(),d("Order cancelled successfully","success"),{success:!0,data:n}}catch(a){return d(a.message||"Failed to cancel order","error"),{success:!1,error:a.message}}finally{this.loading=!1}}async trackOrder(e){try{return(await b.orders.track(e)).data.data}catch(t){return d(t.message||"Failed to track order","error"),null}}async getInvoice(e){try{return(await b.orders.getInvoice(e)).data}catch(t){return d(t.message||"Failed to get invoice","error"),null}}getOrdersByStatus(e){return this.orders.filter(t=>t.status===e)}getOrderCountByStatus(e){return this.getOrdersByStatus(e).length}getTotalSpent(){return this.orders.reduce((e,t)=>e+(t.totalAmount||0),0)}getRecentOrders(e=5){return this.orders.slice(0,e)}formatStatus(e){return{pending:"Pending",confirmed:"Confirmed",processing:"Processing",shipped:"Shipped",delivered:"Delivered",cancelled:"Cancelled",refunded:"Refunded",on_hold:"On Hold"}[e]||e}getStatusColor(e){return{pending:"warning",confirmed:"info",processing:"info",shipped:"primary",delivered:"success",cancelled:"danger",refunded:"secondary",on_hold:"warning"}[e]||"secondary"}formatOrder(e){var t;return{...e,formattedDate:Oe(e.createdAt),formattedTotal:N(e.totalAmount),formattedSubtotal:N(e.subtotal||e.totalAmount),formattedDiscount:N(e.discountAmount||0),formattedShipping:N(e.shippingCost||0),formattedTax:N(e.taxAmount||0),statusText:this.formatStatus(e.status),statusColor:this.getStatusColor(e.status),itemCount:((t=e.items)==null?void 0:t.reduce((r,a)=>r+a.quantity,0))||0}}formatOrders(e){return e.map(t=>this.formatOrder(t))}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e(this.orders)}catch(t){console.error("Error in order listener:",t)}})}getPagination(){return this.pagination}async goToPage(e){if(!(e<1||e>this.pagination.pages))return this.loadOrders({page:e})}reset(){this.orders=[],this.currentOrder=null,this.pagination={currentPage:1,pages:1,total:0,limit:10},this.notifyListeners()}}const He=new Oa;class ka{constructor(){this.query="",this.results=[],this.suggestions=[],this.loading=!1,this.active=!1,this.listeners=[],this.debouncedSearch=Ea(this.performSearch.bind(this),300)}init(){const e=document.getElementById("search-input");e&&(e.addEventListener("input",t=>{this.handleInput(t.target.value)}),e.addEventListener("focus",()=>{this.activate()}),e.addEventListener("blur",()=>{setTimeout(()=>this.deactivate(),200)}),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.clear(),t.key==="Enter"&&this.handleSubmit()})),document.addEventListener("click",t=>{const r=document.getElementById("search-container");r&&!r.contains(t.target)&&this.deactivate()})}handleInput(e){if(this.query=e.trim(),this.query.length===0){this.clearResults(),this.notifyListeners();return}this.query.length>=2&&(this.loading=!0,this.notifyListeners(),this.debouncedSearch(this.query))}async performSearch(e){try{const t=await b.products.search(e,10);this.suggestions=t.data.data||[],this.loading=!1,this.active=!0,this.notifyListeners()}catch(t){console.error("Search error:",t),this.suggestions=[],this.loading=!1,this.notifyListeners()}}async getResults(e={}){try{this.loading=!0;const t=await b.products.getAll({search:this.query,...e});return this.results=t.data.data||[],this.pagination=t.data.pagination||null,this.loading=!1,this.notifyListeners(),this.results}catch(t){return console.error("Search results error:",t),this.results=[],this.loading=!1,[]}}handleSubmit(){this.query.length>=2&&(window.location.href=`/search?q=${encodeURIComponent(this.query)}`)}getSuggestions(){return this.suggestions}getQuery(){return this.query}setQuery(e){this.query=e.trim(),this.query.length>=2&&this.performSearch(this.query),this.notifyListeners()}clear(){this.query="",this.results=[],this.suggestions=[],this.loading=!1,this.active=!1;const e=document.getElementById("search-input");e&&(e.value=""),this.notifyListeners()}clearResults(){this.suggestions=[],this.results=[],this.loading=!1}activate(){this.query.length>=2&&(this.active=!0,this.notifyListeners())}deactivate(){this.active=!1,this.notifyListeners()}isActive(){return this.active}isLoading(){return this.loading}getRecentSearches(e=5){try{const t=localStorage.getItem("recent_searches");return t?JSON.parse(t).slice(0,e):[]}catch{return[]}}saveRecentSearch(e){if(!(!e||e.length<2))try{const r=this.getRecentSearches(20).filter(a=>a!==e);r.unshift(e),localStorage.setItem("recent_searches",JSON.stringify(r))}catch{}}clearRecentSearches(){localStorage.removeItem("recent_searches")}highlightMatch(e,t){if(!e||!t)return e;const r=new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`,"gi");return e.replace(r,"<mark>$1</mark>")}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){this.listeners.forEach(e=>{try{e({query:this.query,suggestions:this.suggestions,results:this.results,loading:this.loading,active:this.active,pagination:this.pagination})}catch(t){console.error("Error in search listener:",t)}})}}const Re=new ka;class xa{constructor(){this.stats=null,this.products=[],this.pagination=null,this.orders=[],this.orderPagination=null,this.inventory=[],this.inventoryPagination=null,this.analytics=null,this.loading=!1,this.listeners=[]}async loadDashboard(){var e,t,r;try{this.loading=!0;const a=await b.admin.getDashboard();return this.stats=((e=a.data)==null?void 0:e.data)||a.data||null,this.notifyListeners(),this.stats}catch(a){return console.error("Failed to load dashboard metrics:",a),d(((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to load dashboard metrics","error"),null}finally{this.loading=!1}}getStats(){return this.stats}async loadProducts(e={}){var t,r,a,n;try{this.loading=!0;const i=await b.admin.getProducts(e);return this.products=((t=i.data)==null?void 0:t.data)||i.data||[],this.pagination=((r=i.data)==null?void 0:r.pagination)||null,this.notifyListeners(),this.products}catch(i){return console.error("Failed to load products:",i),d(((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to load products","error"),[]}finally{this.loading=!1}}getProducts(){return this.products}async createProduct(e){var t,r,a;try{this.loading=!0;const n=await b.admin.createProduct(e),i=((t=n.data)==null?void 0:t.data)||n.data;return this.products=[i,...this.products],this.notifyListeners(),d("Product created successfully","success"),{success:!0,data:i}}catch(n){console.error("Failed to create product:",n);const i=((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to create product";return d(i,"error"),{success:!1,error:i}}finally{this.loading=!1}}async updateProduct(e,t){var r,a,n;try{this.loading=!0;const i=await b.admin.updateProduct(e,t),o=((r=i.data)==null?void 0:r.data)||i.data,c=this.products.findIndex(h=>h.id===e||h._id===e);return c!==-1&&(this.products[c]={...this.products[c],...o},this.notifyListeners()),d("Product updated successfully","success"),{success:!0,data:o}}catch(i){console.error("Failed to update product:",i);const o=((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to update product";return d(o,"error"),{success:!1,error:o}}finally{this.loading=!1}}async deleteProduct(e){var t,r;try{return this.loading=!0,await b.admin.deleteProduct(e),this.products=this.products.filter(a=>a.id!==e&&a._id!==e),this.notifyListeners(),d("Product deleted successfully","success"),{success:!0}}catch(a){console.error("Failed to delete product:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to delete product";return d(n,"error"),{success:!1,error:n}}finally{this.loading=!1}}async bulkDeleteProducts(e=[]){var t,r;try{return this.loading=!0,await b.admin.bulkDeleteProducts({ids:e}),this.products=this.products.filter(a=>!e.includes(a.id)&&!e.includes(a._id)),this.notifyListeners(),d(`${e.length} products deleted successfully`,"success"),{success:!0}}catch(a){console.error("Failed bulk product deletion:",a);const n=((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to delete selected products";return d(n,"error"),{success:!1,error:n}}finally{this.loading=!1}}async importProducts(e,t){var r,a,n;try{this.loading=!0;const i=new FormData;i.append("file",e);const o=await b.admin.importProducts(i,{onUploadProgress:t});return d("Products imported successfully","success"),await this.loadProducts(),{success:!0,data:((r=o.data)==null?void 0:r.data)||o.data}}catch(i){console.error("Product import failed:",i);const o=((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to import products";return d(o,"error"),{success:!1,error:o}}finally{this.loading=!1}}async exportProducts(){var e,t;try{this.loading=!0;const r=await b.admin.exportProducts(),a=new Blob([r.data],{type:"text/csv"}),n=window.URL.createObjectURL(a),i=document.createElement("a");return i.href=n,i.download=`products_export_${Oe(new Date,"YYYY-MM-DD")}.csv`,document.body.appendChild(i),i.click(),document.body.removeChild(i),window.URL.revokeObjectURL(n),d("Products exported successfully","success"),{success:!0}}catch(r){console.error("Product export failed:",r);const a=((t=(e=r.response)==null?void 0:e.data)==null?void 0:t.message)||r.message||"Failed to export products";return d(a,"error"),{success:!1,error:a}}finally{this.loading=!1}}async loadOrders(e={}){var t,r,a,n;try{this.loading=!0;const i=await b.admin.getOrders(e);return this.orders=((t=i.data)==null?void 0:t.data)||i.data||[],this.orderPagination=((r=i.data)==null?void 0:r.pagination)||null,this.notifyListeners(),this.orders}catch(i){return console.error("Failed to load orders:",i),d(((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to load orders","error"),[]}finally{this.loading=!1}}getOrders(){return this.orders}async getOrderDetails(e){var t,r,a;try{this.loading=!0;const n=await b.admin.getOrderDetails(e);return((t=n.data)==null?void 0:t.data)||n.data}catch(n){return console.error("Failed to fetch order details:",n),d(((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to fetch order details","error"),null}finally{this.loading=!1}}async updateOrderStatus(e,t,r={}){var a,n,i;try{this.loading=!0;const o=await b.admin.updateOrderStatus(e,{status:t,...r}),c=((a=o.data)==null?void 0:a.data)||o.data,h=this.orders.findIndex(u=>u.id===e||u._id===e);return h!==-1&&(this.orders[h]={...this.orders[h],...c},this.notifyListeners()),d("Order status updated successfully","success"),{success:!0,data:c}}catch(o){console.error("Failed to update order status:",o);const c=((i=(n=o.response)==null?void 0:n.data)==null?void 0:i.message)||o.message||"Failed to update order status";return d(c,"error"),{success:!1,error:c}}finally{this.loading=!1}}async bulkUpdateOrderStatus(e=[],t){var r,a;try{return this.loading=!0,await b.admin.bulkUpdateOrderStatus({ids:e,status:t}),this.orders=this.orders.map(n=>e.includes(n.id)||e.includes(n._id)?{...n,status:t}:n),this.notifyListeners(),d("Selected orders updated successfully","success"),{success:!0}}catch(n){console.error("Bulk order status update failed:",n);const i=((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to update order statuses";return d(i,"error"),{success:!1,error:i}}finally{this.loading=!1}}async loadInventory(e={}){var t,r,a,n;try{this.loading=!0;const i=await b.admin.getInventory(e);return this.inventory=((t=i.data)==null?void 0:t.data)||i.data||[],this.inventoryPagination=((r=i.data)==null?void 0:r.pagination)||null,this.notifyListeners(),this.inventory}catch(i){return console.error("Failed to load inventory:",i),d(((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to load inventory","error"),[]}finally{this.loading=!1}}getInventory(){return this.inventory}async getLowStock(){var e,t,r;try{const a=await b.admin.getLowStock();return((e=a.data)==null?void 0:e.data)||a.data||[]}catch(a){return console.error("Failed to retrieve low stock list:",a),d(((r=(t=a.response)==null?void 0:t.data)==null?void 0:r.message)||a.message||"Failed to retrieve low stock alerts","error"),[]}}async updateStock(e,t){var r,a,n;try{this.loading=!0;const i=await b.admin.updateStock(e,t),o=((r=i.data)==null?void 0:r.data)||i.data,c=this.inventory.findIndex(h=>h.productId===e||h.id===e);return c!==-1&&(this.inventory[c]={...this.inventory[c],...o},this.notifyListeners()),d("Inventory updated successfully","success"),{success:!0,data:o}}catch(i){console.error("Failed to update inventory stock:",i);const o=((n=(a=i.response)==null?void 0:a.data)==null?void 0:n.message)||i.message||"Failed to update stock";return d(o,"error"),{success:!1,error:o}}finally{this.loading=!1}}async loadSalesAnalytics(e={}){var t,r,a;try{this.loading=!0;const n=await b.admin.getSalesAnalytics(e);return this.analytics={...this.analytics,sales:((t=n.data)==null?void 0:t.data)||n.data},this.notifyListeners(),this.analytics.sales}catch(n){return console.error("Failed to load sales analytics:",n),d(((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to load sales analytics","error"),null}finally{this.loading=!1}}async loadProductAnalytics(e={}){var t,r,a;try{this.loading=!0;const n=await b.admin.getProductAnalytics(e);return this.analytics={...this.analytics,products:((t=n.data)==null?void 0:t.data)||n.data},this.notifyListeners(),this.analytics.products}catch(n){return console.error("Failed to load product performance analytics:",n),d(((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to load product analytics","error"),null}finally{this.loading=!1}}async loadCustomerAnalytics(e={}){var t,r,a;try{this.loading=!0;const n=await b.admin.getCustomerAnalytics(e);return this.analytics={...this.analytics,customers:((t=n.data)==null?void 0:t.data)||n.data},this.notifyListeners(),this.analytics.customers}catch(n){return console.error("Failed to load customer analytics:",n),d(((a=(r=n.response)==null?void 0:r.data)==null?void 0:a.message)||n.message||"Failed to load customer analytics","error"),null}finally{this.loading=!1}}getAnalytics(){return this.analytics}addListener(e){typeof e=="function"&&this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(){const e={stats:this.stats,products:this.products,pagination:this.pagination,orders:this.orders,orderPagination:this.orderPagination,inventory:this.inventory,inventoryPagination:this.inventoryPagination,analytics:this.analytics,loading:this.loading};this.listeners.forEach(t=>{try{t(e)}catch(r){console.error("Error executing admin state listener:",r)}})}resetState(){this.stats=null,this.products=[],this.pagination=null,this.orders=[],this.orderPagination=null,this.inventory=[],this.inventoryPagination=null,this.analytics=null,this.loading=!1,this.notifyListeners()}}const me=new xa;class Fa{constructor(e={}){this.props=e,this.state={},this.element=null,this.listeners=[],this._childComponents=[],this._isMounted=!1}setState(e){return this.state={...this.state,...e},this.render(),this}getState(){return{...this.state}}getProps(){return{...this.props}}setProps(e){return this.props={...this.props,...e},this.render(),this}render(){return this.element&&this._isMounted&&(this.element.innerHTML=this.template(),this.afterRender(),this._attachEvents()),this.element}template(){return""}afterRender(){}attachEvents(){}_attachEvents(){this.attachEvents()}mount(e){return typeof e=="string"&&(e=document.querySelector(e)),e?(this.element||(this.element=document.createElement("div")),e.appendChild(this.element),this._isMounted=!0,this.render(),this):this}unmount(){this._childComponents.forEach(e=>{e.unmount&&e.unmount()}),this._childComponents=[],this.listeners.forEach(({element:e,event:t,handler:r})=>{e.removeEventListener(t,r)}),this.listeners=[],this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element),this._isMounted=!1,this.element=null}addListener(e,t,r){if(e)return e.addEventListener(t,r),this.listeners.push({element:e,event:t,handler:r}),this}removeListener(e,t,r){if(e)return e.removeEventListener(t,r),this.listeners=this.listeners.filter(a=>!(a.element===e&&a.event===t&&a.handler===r)),this}emit(e,t={}){if(this.element){const r=new CustomEvent(e,{detail:t,bubbles:!0,composed:!0});this.element.dispatchEvent(r)}return this}on(e,t){return this.element&&this.element.addEventListener(e,t),this}addChild(e){return this._childComponents.push(e),e}removeChild(e){return this._childComponents=this._childComponents.filter(t=>t!==e),e.unmount&&e.unmount(),this}getChildren(){return[...this._childComponents]}showLoading(){return this.element&&(this.element.innerHTML=`
                <div class="loading-container">
                    <div class="spinner"></div>
                    <p>Loading...</p>
                </div>
            `),this}showError(e="Something went wrong"){return this.element&&(this.element.innerHTML=`
                <div class="error-container">
                    <i class="fas fa-exclamation-circle"></i>
                    <h3>Error</h3>
                    <p>${e}</p>
                    <button class="btn btn-primary" onclick="location.reload()">Retry</button>
                </div>
            `),this}showEmpty(e="No items found"){return this.element&&(this.element.innerHTML=`
                <div class="empty-container">
                    <i class="fas fa-box-open"></i>
                    <h3>${e}</h3>
                    <p>Nothing to display here yet.</p>
                </div>
            `),this}isMounted(){return this._isMounted}getElement(){return this.element}find(e){var t;return(t=this.element)==null?void 0:t.querySelector(e)}findAll(e){var t;return((t=this.element)==null?void 0:t.querySelectorAll(e))||[]}}class vt extends Fa{constructor(e={}){super(e),this.app=e.app||null,this.container=e.container||null,this.loading=!1,this.title=e.title||"",this.description=e.description||""}showLoading(){this.loading=!0,this.element&&this.render()}hideLoading(){this.loading=!1,this.element&&this.render()}navigate(e,t={}){this.app&&this.app.navigateTo?this.app.navigateTo(e,t):window.location.href=`/${e}`}getQueryParams(){const e=new URLSearchParams(window.location.search),t={};for(const[r,a]of e)t[r]=a;return t}getTitle(){return this.title||"Page"}getDescription(){return this.description||""}updateMeta(){document.title=this.getTitle();const e=document.querySelector('meta[name="description"]');e&&(e.content=this.getDescription())}render(){return this.element&&(this.loading?this.element.innerHTML=`
          <div class="loading-container">
            <div class="spinner"></div>
            <p>Loading...</p>
          </div>
        `:(this.element.innerHTML=this.template(),this.afterRender(),this.attachEvents())),this.element}template(){return""}afterRender(){}attachEvents(){}mount(e){return typeof e=="string"&&(e=document.querySelector(e)),e?(this.container=e,this.element=document.createElement("div"),e.appendChild(this.element),this.render(),this.updateMeta(),this):this}unmount(){this.element&&this.element.parentNode&&(this.element.parentNode.removeChild(this.element),this.element=null),this._listeners=[],this._childComponents=[]}}class Xe extends vt{constructor(e={}){super(e),this.redirectIfAuthenticated=e.redirectIfAuthenticated!==!1,this.app=e.app||null,this.onLogin=e.onLogin||null,this.onRegister=e.onRegister||null}mount(e){return this.redirectIfAuthenticated&&Ge()?(this.app&&this.app.navigateTo?this.app.navigateTo("home"):window.location.href="/",this):super.mount(e)}showFieldError(e,t,r){if(!e)return;const a=e.querySelector(`[name="${t}"]`);if(a){a.classList.add("is-invalid");const n=a.parentElement.querySelector(".form-error");n&&n.remove();const i=document.createElement("div");i.className="form-error",i.textContent=r,a.parentElement.appendChild(i)}}clearFormErrors(e){e&&(e.querySelectorAll(".is-invalid").forEach(t=>{t.classList.remove("is-invalid")}),e.querySelectorAll(".form-error").forEach(t=>{t.remove()}))}getFormData(e){if(!e)return{};const t=new FormData(e),r={};for(const[a,n]of t.entries())r[a]=n;return r}navigate(e){this.app&&this.app.navigateTo?this.app.navigateTo(e):window.location.href=`/${e}`}async handleSocialLogin(e){console.log(`Social login with ${e}`)}template(){return""}}class _a extends Xe{constructor(e){super(e),this.title="Login",this.description="Welcome back! Sign in to your account.",this.app=(e==null?void 0:e.app)||null,this.onLogin=(e==null?void 0:e.onLogin)||null,this.checkSocialLogin()}async checkSocialLogin(){const e=new URLSearchParams(window.location.search),t=e.get("token"),r=e.get("error");if(r){d({google_auth_failed:"Google authentication failed. Please try again.",facebook_auth_failed:"Facebook authentication failed. Please try again.",github_auth_failed:"GitHub authentication failed. Please try again."}[r]||"Social login failed. Please try again.","error"),window.history.replaceState({},"","/login");return}if(t){try{const a=await C.handleSocialLogin(t);a.success&&(this.onLogin&&await this.onLogin(a.user),this.navigate("home"))}catch(a){console.error("Social login error:",a),d("Social login failed. Please try again.","error")}window.history.replaceState({},"","/login")}}template(){return`
            <div class="auth-container fade-in">
                <div class="auth-card">
                    <div class="auth-header">
                        <span class="auth-logo">🛍️</span>
                        <h2>Welcome Back</h2>
                        <p>Sign in to your account to continue shopping</p>
                    </div>
                    
                    <form id="loginForm" data-action="login" novalidate>
                        <div class="form-group">
                            <label class="form-label">Email Address <span class="required">*</span></label>
                            <input 
                                type="email" 
                                class="form-control" 
                                name="email" 
                                placeholder="Enter your email" 
                                required 
                                autocomplete="email"
                                autofocus
                            />
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Password <span class="required">*</span></label>
                            <input 
                                type="password" 
                                class="form-control" 
                                name="password" 
                                placeholder="Enter your password" 
                                required 
                                autocomplete="current-password"
                            />
                        </div>
                        
                        <div class="form-options">
                            <label class="remember-me">
                                <input type="checkbox" name="remember" />
                                Remember me
                            </label>
                            <a href="/forgot-password" data-page="forgot-password" class="forgot-link">
                                Forgot Password?
                            </a>
                        </div>
                        
                        <button type="submit" class="btn btn-primary btn-block btn-lg" id="loginBtn">
                            <i class="fas fa-sign-in-alt"></i> Sign In
                        </button>
                    </form>
                    
                    <div class="auth-divider"><span>or continue with</span></div>
                    
                    <div class="social-login">
                        <button class="btn-social google" data-provider="google">
                            <i class="fab fa-google"></i> Google
                        </button>
                        <button class="btn-social facebook" data-provider="facebook">
                            <i class="fab fa-facebook-f"></i> Facebook
                        </button>
                        <button class="btn-social github" data-provider="github">
                            <i class="fab fa-github"></i> GitHub
                        </button>
                    </div>
                    
                    <div class="auth-footer">
                        Don't have an account? <a href="/register" data-page="register">Sign Up</a>
                    </div>
                </div>
            </div>
        `}attachEvents(){var t,r;const e=(t=this.element)==null?void 0:t.querySelector("#loginForm");e&&this.addListener(e,"submit",async a=>{a.preventDefault(),await this.handleLogin(e)}),(r=this.element)==null||r.querySelectorAll(".btn-social").forEach(a=>{this.addListener(a,"click",()=>{const n=a.dataset.provider;this.handleSocialLogin(n)})})}async handleLogin(e){this.clearFormErrors(e);const t=this.getFormData(e),{email:r,password:a}=t;if(!r||!a){this.showFieldError(e,r?"password":"email",r?"Password is required":"Email is required");return}const n=e.querySelector("#loginBtn"),i=n.innerHTML;n.disabled=!0,n.innerHTML='<i class="fas fa-spinner fa-spin"></i> Signing in...';try{const o=await C.login(r,a);if(o.success)d("Login successful! Welcome back!","success"),this.onLogin&&await this.onLogin(o.user),setTimeout(()=>{this.navigate("home")},500);else{this.showFieldError(e,"email",o.error||"Invalid credentials");const c=e.querySelector('input[name="password"]');c&&(c.value="",c.focus())}}catch(o){console.error("Login error:",o),d("An error occurred during login","error")}finally{n.disabled=!1,n.innerHTML=i}}async handleSocialLogin(e){var t,r;try{const a=(t=this.element)==null?void 0:t.querySelector(`.btn-social.${e}`);a&&(a.disabled=!0,a.innerHTML='<i class="fas fa-spinner fa-spin"></i> Connecting...'),e==="google"?C.googleLogin():e==="facebook"?C.facebookLogin():e==="github"&&C.githubLogin()}catch(a){console.error("Social login error:",a),d(`Failed to connect to ${e}. Please try again.`,"error");const n=(r=this.element)==null?void 0:r.querySelector(`.btn-social.${e}`);n&&(n.disabled=!1,n.innerHTML=this.getSocialButtonHTML(e))}}getSocialButtonHTML(e){return{google:'<i class="fab fa-google"></i> Google',facebook:'<i class="fab fa-facebook-f"></i> Facebook',github:'<i class="fab fa-github"></i> GitHub'}[e]||e}}class Da extends Xe{constructor(e){super(e),this.title="Register",this.description="Create your account to start shopping",this.app=(e==null?void 0:e.app)||null,this.onRegister=(e==null?void 0:e.onRegister)||null}template(){return`
            <div class="auth-container fade-in">
                <div class="auth-card register-card">
                    <div class="auth-header">
                        <span class="auth-logo">🛍️</span>
                        <h2>Create Account</h2>
                        <p>Join us and start shopping today</p>
                    </div>
                    
                    <form id="registerForm" data-action="register" novalidate>
                        <!-- Name -->
                        <div class="form-group">
                            <label class="form-label">Full Name <span class="required">*</span></label>
                            <input 
                                type="text" 
                                class="form-control" 
                                name="name" 
                                placeholder="Enter your full name" 
                                required 
                                autocomplete="name"
                                autofocus
                            />
                        </div>
                        
                        <!-- Email -->
                        <div class="form-group">
                            <label class="form-label">Email Address <span class="required">*</span></label>
                            <input 
                                type="email" 
                                class="form-control" 
                                name="email" 
                                placeholder="Enter your email" 
                                required 
                                autocomplete="email"
                            />
                        </div>
                        
                        <!-- Phone (Optional) -->
                        <div class="form-group">
                            <label class="form-label">Phone (optional)</label>
                            <input 
                                type="tel" 
                                class="form-control" 
                                name="phone" 
                                placeholder="Enter your phone number" 
                                autocomplete="tel"
                            />
                        </div>
                        
                        <!-- Password -->
                        <div class="form-group">
                            <label class="form-label">Password <span class="required">*</span></label>
                            <input 
                                type="password" 
                                class="form-control" 
                                name="password" 
                                placeholder="Create a password (min 8 chars)" 
                                required 
                                minlength="8"
                                autocomplete="new-password"
                            />
                            <div class="password-hint">
                                <small>Must contain at least 8 characters with uppercase, lowercase, and number</small>
                            </div>
                        </div>
                        
                        <!-- Confirm Password -->
                        <div class="form-group">
                            <label class="form-label">Confirm Password <span class="required">*</span></label>
                            <input 
                                type="password" 
                                class="form-control" 
                                name="confirmPassword" 
                                placeholder="Confirm your password" 
                                required
                                autocomplete="new-password"
                            />
                        </div>
                        
                        <!-- Terms -->
                        <div class="form-group">
                            <label class="checkbox-label">
                                <input type="checkbox" name="terms" required />
                                I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
                            </label>
                        </div>
                        
                        <!-- Submit Button -->
                        <button type="submit" class="btn btn-primary btn-block btn-lg" id="registerBtn">
                            <i class="fas fa-user-plus"></i> Create Account
                        </button>
                    </form>
                    
                    <div class="auth-divider"><span>or continue with</span></div>
                    
                    <div class="social-login">
                        <button class="btn-social google" data-provider="google">
                            <i class="fab fa-google"></i> Google
                        </button>
                        <button class="btn-social facebook" data-provider="facebook">
                            <i class="fab fa-facebook-f"></i> Facebook
                        </button>
                        <button class="btn-social github" data-provider="github">
                            <i class="fab fa-github"></i> GitHub
                        </button>
                    </div>
                    
                    <div class="auth-footer">
                        Already have an account? <a href="/login" data-page="login">Sign In</a>
                    </div>
                </div>
            </div>
        `}attachEvents(){var t,r;const e=(t=this.element)==null?void 0:t.querySelector("#registerForm");e&&this.addListener(e,"submit",async a=>{a.preventDefault(),await this.handleRegister(e)}),(r=this.element)==null||r.querySelectorAll(".btn-social").forEach(a=>{this.addListener(a,"click",()=>{const n=a.dataset.provider;this.handleSocialLogin(n)})})}async handleRegister(e){var v,P;this.clearFormErrors(e);const t=this.getFormData(e),{name:r,email:a,password:n,confirmPassword:i,phone:o,terms:c}=t;let h=!1;if((!r||r.length<2)&&(this.showFieldError(e,"name","Name must be at least 2 characters"),h=!0),a?this.isValidEmail(a)||(this.showFieldError(e,"email","Please enter a valid email address"),h=!0):(this.showFieldError(e,"email","Email is required"),h=!0),(!n||n.length<8)&&(this.showFieldError(e,"password","Password must be at least 8 characters"),h=!0),n!==i&&(this.showFieldError(e,"confirmPassword","Passwords do not match"),h=!0),c||(d("Please agree to the Terms of Service","warning"),h=!0),h)return;const u=e.querySelector("#registerBtn"),f=u.innerHTML;u.disabled=!0,u.innerHTML='<i class="fas fa-spinner fa-spin"></i> Creating account...';try{const m=await C.register({name:r.trim(),email:a.trim().toLowerCase(),password:n,confirmPassword:i,phone:o||null});if(m.success){d("Registration successful! Welcome to E-Shop! 🎉","success"),this.onRegister&&await this.onRegister(m.user),setTimeout(()=>{this.navigate("home")},1500),e.reset(),u.disabled=!1,u.innerHTML=f;return}else{const S=m.error||"Registration failed";S.toLowerCase().includes("already registered")?this.showFieldError(e,"email","Email already registered. Please login."):S.toLowerCase().includes("password")?this.showFieldError(e,"password",S):(this.showFieldError(e,"email",S),d(S,"error"))}}catch(m){if(console.error("Registration error:",m),m.message==="Network Error"||m.code==="ECONNABORTED")d("Network error. Please check your connection.","error");else if(m.response){const S=m.response.status,w=((v=m.response.data)==null?void 0:v.message)||"Registration failed";if(S===400){const p=(P=m.response.data)==null?void 0:P.errors;if(p&&Array.isArray(p)){const E=p[0];this.showFieldError(e,E.field||"email",E.message)}else d(w,"error")}else S===409?this.showFieldError(e,"email","Email already registered. Please login."):d(w,"error")}else d("Registration failed. Please try again.","error")}finally{u.disabled=!1,u.innerHTML=f}}async handleSocialLogin(e){var t;try{const r=(t=this.element)==null?void 0:t.querySelector(`.btn-social.${e}`);r&&(r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin"></i> Connecting...'),e==="google"?C.googleLogin():e==="facebook"?C.facebookLogin():e==="github"&&C.githubLogin()}catch(r){console.error("Social login error:",r),d(`Failed to connect to ${e}. Please try again.`,"error")}}isValidEmail(e){return/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(e)}showFieldError(e,t,r){const a=e.querySelector(`[name="${t}"]`);if(a){a.classList.add("is-invalid");const n=a.parentElement.querySelector(".form-error");n&&n.remove();const i=document.createElement("div");i.className="form-error",i.textContent=r,a.parentElement.appendChild(i)}}clearFormErrors(e){e.querySelectorAll(".is-invalid").forEach(t=>t.classList.remove("is-invalid")),e.querySelectorAll(".form-error").forEach(t=>t.remove())}getFormData(e){const t=new FormData(e),r={};for(const[a,n]of t.entries())r[a]=n;return r}}class $a extends Xe{constructor(e){super(e),this.title="Forgot Password",this.redirectIfAuthenticated=!1,this.app=(e==null?void 0:e.app)||null}template(){return`
      <div class="auth-container fade-in">
        <div class="auth-card">
          <div class="auth-header">
            <span class="auth-logo">🔐</span>
            <h2>Reset Password</h2>
            <p>Enter your email to receive a password reset link</p>
          </div>
          
          <form id="forgotPasswordForm" novalidate>
            <div class="form-group">
              <label class="form-label">Email Address <span class="required">*</span></label>
              <input 
                type="email" 
                class="form-control" 
                name="email" 
                placeholder="Enter your email" 
                required 
                autocomplete="email"
                autofocus
              />
            </div>
            
            <button type="submit" class="btn btn-primary btn-block btn-lg" id="resetBtn">
              <i class="fas fa-paper-plane"></i> Send Reset Link
            </button>
          </form>
          
          <div class="auth-footer" style="margin-top:20px;">
            <a href="/login" data-page="login">Back to Login</a>
          </div>
        </div>
      </div>
    `}attachEvents(){var t;const e=(t=this.element)==null?void 0:t.querySelector("#forgotPasswordForm");e&&this._addListener(e,"submit",async r=>{r.preventDefault(),await this.handleForgotPassword(e)})}async handleForgotPassword(e){this.clearFormErrors(e);const t=this.getFormData(e),{email:r}=t;if(!r){this.showFieldError(e,"email","Email is required");return}const a=e.querySelector("#resetBtn"),n=a.innerHTML;a.disabled=!0,a.innerHTML='<i class="fas fa-spinner fa-spin"></i> Sending...';try{(await C.forgotPassword(r)).success&&(d("Password reset link sent to your email!","success"),e.innerHTML=`
          <div class="text-center" style="padding:20px 0;">
            <i class="fas fa-check-circle" style="font-size:48px;color:var(--success);"></i>
            <h3>Check Your Email</h3>
            <p>We've sent a password reset link to <strong>${r}</strong></p>
            <a href="/login" data-page="login" class="btn btn-primary" style="margin-top:10px;">
              Back to Login
            </a>
          </div>
        `)}catch(i){console.error("Forgot password error:",i),d("Failed to send reset link. Please try again.","error")}finally{a.disabled=!1,a.innerHTML=n}}}class Ia extends Xe{constructor(e){super(e),this.title="Reset Password",this.redirectIfAuthenticated=!1,this.app=(e==null?void 0:e.app)||null,this.token=(e==null?void 0:e.token)||""}template(){return`
      <div class="auth-container fade-in">
        <div class="auth-card">
          <div class="auth-header">
            <span class="auth-logo">🔐</span>
            <h2>Create New Password</h2>
            <p>Enter your new password below</p>
          </div>
          
          <form id="resetPasswordForm" novalidate>
            <input type="hidden" name="token" value="${this.token}" />
            
            <div class="form-group">
              <label class="form-label">New Password <span class="required">*</span></label>
              <input 
                type="password" 
                class="form-control" 
                name="password" 
                placeholder="Enter new password" 
                required 
                minlength="8"
                autocomplete="new-password"
                autofocus
              />
            </div>
            
            <div class="form-group">
              <label class="form-label">Confirm Password <span class="required">*</span></label>
              <input 
                type="password" 
                class="form-control" 
                name="confirmPassword" 
                placeholder="Confirm new password" 
                required
                autocomplete="new-password"
              />
            </div>
            
            <button type="submit" class="btn btn-primary btn-block btn-lg" id="resetBtn">
              <i class="fas fa-lock"></i> Reset Password
            </button>
          </form>
          
          <div class="auth-footer" style="margin-top:20px;">
            <a href="/login" data-page="login">Back to Login</a>
          </div>
        </div>
      </div>
    `}attachEvents(){var t;const e=(t=this.element)==null?void 0:t.querySelector("#resetPasswordForm");e&&this._addListener(e,"submit",async r=>{r.preventDefault(),await this.handleResetPassword(e)})}async handleResetPassword(e){this.clearFormErrors(e);const t=this.getFormData(e),{token:r,password:a,confirmPassword:n}=t;let i=!1;if((!a||a.length<8)&&(this.showFieldError(e,"password","Password must be at least 8 characters"),i=!0),a!==n&&(this.showFieldError(e,"confirmPassword","Passwords do not match"),i=!0),i)return;const o=e.querySelector("#resetBtn"),c=o.innerHTML;o.disabled=!0,o.innerHTML='<i class="fas fa-spinner fa-spin"></i> Resetting...';try{(await C.resetPassword(r,a)).success&&(d("Password reset successfully! Please login.","success"),setTimeout(()=>{this.navigate("login")},2e3))}catch(h){console.error("Reset password error:",h),d("Failed to reset password. Please try again.","error")}finally{o.disabled=!1,o.innerHTML=c}}}class Ba extends vt{constructor(e){super(e),this.app=(e==null?void 0:e.app)||null,this.onSocialLogin=(e==null?void 0:e.onSocialLogin)||null}async mount(e){const t=new URLSearchParams(window.location.search),r=t.get("token"),a=t.get("error");if(a){d({google_auth_failed:"Google authentication failed. Please try again.",facebook_auth_failed:"Facebook authentication failed. Please try again.",github_auth_failed:"GitHub authentication failed. Please try again.",google_not_configured:"Google login is not configured yet. Please use email registration.",facebook_not_configured:"Facebook login is not configured yet. Please use email registration.",github_not_configured:"GitHub login is not configured yet. Please use email registration."}[a]||"Social login failed. Please try again.","error"),window.history.replaceState({},"","/login"),setTimeout(()=>{window.location.href="/login"},2e3);return}if(!r){d("Invalid login attempt.","error"),window.history.replaceState({},"","/login"),setTimeout(()=>{window.location.href="/login"},2e3);return}e.innerHTML=`
            <div class="auth-container fade-in">
                <div class="auth-card text-center">
                    <div class="auth-header">
                        <span class="auth-logo">🔄</span>
                        <h2>Processing Login</h2>
                        <p>Please wait while we log you in...</p>
                    </div>
                    <div class="loading-container">
                        <div class="spinner"></div>
                        <p style="margin-top: 1rem; color: var(--gray-500);">Redirecting...</p>
                    </div>
                </div>
            </div>
        `;try{const n=await C.handleSocialLogin(r);n.success?(window.history.replaceState({},"","/social-login"),typeof this.onSocialLogin=="function"?await this.onSocialLogin(n.user):this.app&&(this.app.user=n.user,typeof this.app.loadUserData=="function"&&await this.app.loadUserData(),typeof this.app.updateUI=="function"&&this.app.updateUI()),d(`Welcome ${n.user.name}! 🎉`,"success"),setTimeout(()=>{window.location.href="/"},1500)):(d("Login failed. Please try again.","error"),setTimeout(()=>{window.location.href="/login"},2e3))}catch(n){console.error("Social login error:",n),d("Login failed. Please try again.","error"),setTimeout(()=>{window.location.href="/login"},2e3)}}template(){return""}}class Na extends vt{constructor(e){super(e),this.title="My Profile",this.description="Manage your account details, addresses, and preferences",this.app=(e==null?void 0:e.app)||null,this.activeTab="overview",this.user=Te()||null,this.addresses=[],this.recentOrders=[],this.loading=!1}mount(e){return super.mount(e),this.loadData(),this}async loadData(){var r;this.loading=!0,this.render();const e=await C.getProfile();e.success&&(this.user=e.user,ge(this.user));const t=await C.getAddresses();t.success&&(this.addresses=t.addresses||[]),this.app&&((r=this.app.modules)!=null&&r.orders)&&(this.recentOrders=this.app.modules.orders.orders||[]),this.loading=!1,this.render()}template(){if(this.loading)return`
                <div class="profile-page fade-in">
                    <div class="loading-container">
                        <div class="spinner"></div>
                        <p>Loading profile...</p>
                    </div>
                </div>
            `;const e=this.user||{},r=(e.profile||{}).avatarUrl||e.avatarUrl,a=e.name||"User",n=zt(a);return`
            <div class="profile-page fade-in">
                <div class="profile-layout">
                    <!-- Sidebar -->
                    <aside class="profile-sidebar">
                        <div class="profile-avatar-wrapper">
                            ${r?`<img src="${r}" alt="${a}" class="profile-avatar" onerror="this.src='/placeholder.jpg'" />`:`<div class="profile-avatar profile-avatar-initials">${n}</div>`}
                            <button class="avatar-upload-btn" data-action="upload-avatar" title="Change avatar">
                                <i class="fas fa-camera"></i>
                            </button>
                            <input type="file" id="avatarInput" accept="image/*" style="display:none;" />
                        </div>
                        <h2 class="profile-name">${a}</h2>
                        <p class="profile-email">${e.email||""}</p>
                        <div class="profile-role-badge">${e.role||"customer"}</div>

                        <nav class="profile-nav">
                            <button class="profile-nav-item ${this.activeTab==="overview"?"active":""}" data-tab="overview">
                                <i class="fas fa-id-card"></i> Overview
                            </button>
                            <button class="profile-nav-item ${this.activeTab==="info"?"active":""}" data-tab="info">
                                <i class="fas fa-user-edit"></i> Profile Info
                            </button>
                            <button class="profile-nav-item ${this.activeTab==="password"?"active":""}" data-tab="password">
                                <i class="fas fa-key"></i> Change Password
                            </button>
                            <button class="profile-nav-item ${this.activeTab==="addresses"?"active":""}" data-tab="addresses">
                                <i class="fas fa-map-marker-alt"></i> Addresses
                            </button>
                        </nav>
                    </aside>

                    <!-- Main Content -->
                    <main class="profile-content">
                        ${this.renderTabContent()}
                    </main>
                </div>
            </div>
        `}renderTabContent(){switch(this.activeTab){case"info":return this.renderInfoTab();case"password":return this.renderPasswordTab();case"addresses":return this.renderAddressesTab();case"overview":default:return this.renderOverviewTab()}}renderOverviewTab(){const e=this.user||{},t=e.profile||{},r=this.addresses.find(o=>o.isDefault)||this.addresses[0],a=this.recentOrders.length,n=this.recentOrders.reduce((o,c)=>o+(c.totalAmount||0),0);return`
            <div class="profile-tab">
                <h1 class="profile-title">Overview</h1>

                <div class="profile-stats-grid">
                    ${[{icon:"fa-box",label:"Orders",value:a},{icon:"fa-dollar-sign",label:"Total Spent",value:N(n)},{icon:"fa-map-marker-alt",label:"Addresses",value:this.addresses.length}].map(o=>`
                        <div class="profile-stat-card">
                            <div class="profile-stat-icon"><i class="fas ${o.icon}"></i></div>
                            <div class="profile-stat-value">${o.value}</div>
                            <div class="profile-stat-label">${o.label}</div>
                        </div>
                    `).join("")}
                </div>

                <div class="profile-cards-grid">
                    <div class="profile-card">
                        <h3><i class="fas fa-user"></i> Account Details</h3>
                        <div class="profile-detail-row">
                            <span class="detail-label">Name</span>
                            <span class="detail-value">${e.name||"—"}</span>
                        </div>
                        <div class="profile-detail-row">
                            <span class="detail-label">Email</span>
                            <span class="detail-value">${e.email||"—"}</span>
                        </div>
                        <div class="profile-detail-row">
                            <span class="detail-label">Phone</span>
                            <span class="detail-value">${e.phone||"—"}</span>
                        </div>
                        <div class="profile-detail-row">
                            <span class="detail-label">Member Since</span>
                            <span class="detail-value">${e.createdAt?Oe(e.createdAt):"—"}</span>
                        </div>
                        <div class="profile-detail-row">
                            <span class="detail-label">Bio</span>
                            <span class="detail-value">${t.bio||"—"}</span>
                        </div>
                    </div>

                    <div class="profile-card">
                        <h3><i class="fas fa-map-marker-alt"></i> Default Address</h3>
                        ${r?`
                            <p class="address-title">${r.addressType||"Shipping"}</p>
                            <p>${r.street}</p>
                            <p>${r.city}, ${r.state} ${r.zipCode}</p>
                            <p>${r.country}</p>
                        `:`
                            <p class="text-muted">No address on file.</p>
                            <button class="btn btn-outline btn-sm" data-tab="addresses">
                                <i class="fas fa-plus"></i> Add Address
                            </button>
                        `}
                    </div>

                    ${this.recentOrders.length>0?`
                        <div class="profile-card profile-card-wide">
                            <div class="profile-card-header">
                                <h3><i class="fas fa-box"></i> Recent Orders</h3>
                                <a href="/orders" class="btn btn-outline btn-sm" data-page="orders">View All</a>
                            </div>
                            <div class="recent-orders-list">
                                ${this.recentOrders.slice(0,5).map(o=>{var c;return`
                                    <div class="recent-order-item">
                                        <div class="recent-order-info">
                                            <span class="recent-order-number">${o.orderNumber||((c=o.id)==null?void 0:c.slice(0,8))}</span>
                                            <span class="recent-order-date">${Oe(o.createdAt)}</span>
                                        </div>
                                        <span class="recent-order-total">${N(o.totalAmount)}</span>
                                    </div>
                                `}).join("")}
                            </div>
                        </div>
                    `:""}
                </div>
            </div>
        `}renderInfoTab(){const e=this.user||{},t=e.profile||{},r=t.avatarUrl||e.avatarUrl;return`
            <div class="profile-tab">
                <h1 class="profile-title">Profile Information</h1>

                <div class="profile-form-card">
                    <div class="profile-avatar-edit">
                        ${r?`<img src="${r}" alt="Avatar" class="profile-avatar-lg" onerror="this.src='/placeholder.jpg'" />`:`<div class="profile-avatar-lg profile-avatar-initials">${zt(e.name||"U")}</div>`}
                        <div>
                            <button class="btn btn-outline btn-sm" data-action="upload-avatar">
                                <i class="fas fa-camera"></i> Change Avatar
                            </button>
                            <p class="text-muted" style="margin-top:6px;font-size:12px;">JPG, PNG or WebP. Max 10MB.</p>
                        </div>
                    </div>

                    <form id="profileForm" novalidate>
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-control" name="name" value="${e.name||""}" required />
                        </div>

                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-control" value="${e.email||""}" disabled />
                            <small class="text-muted">Email cannot be changed.</small>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Phone</label>
                                <input type="tel" class="form-control" name="phone" value="${e.phone||""}" placeholder="Enter phone number" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Gender</label>
                                <select class="form-control" name="gender">
                                    <option value="">Select</option>
                                    <option value="male" ${t.gender==="male"?"selected":""}>Male</option>
                                    <option value="female" ${t.gender==="female"?"selected":""}>Female</option>
                                    <option value="other" ${t.gender==="other"?"selected":""}>Other</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Date of Birth</label>
                                <input type="date" class="form-control" name="dateOfBirth" value="${t.dateOfBirth?t.dateOfBirth.toString().slice(0,10):""}" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Preferred Language</label>
                                <select class="form-control" name="preferredLanguage">
                                    <option value="en" ${t.preferredLanguage==="en"?"selected":""}>English</option>
                                    <option value="es" ${t.preferredLanguage==="es"?"selected":""}>Spanish</option>
                                    <option value="fr" ${t.preferredLanguage==="fr"?"selected":""}>French</option>
                                    <option value="de" ${t.preferredLanguage==="de"?"selected":""}>German</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Bio</label>
                            <textarea class="form-control" name="bio" maxlength="500" placeholder="Tell us a little about yourself">${t.bio||""}</textarea>
                            <small class="text-muted">Max 500 characters.</small>
                        </div>

                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-save"></i> Save Changes
                        </button>
                    </form>
                </div>
            </div>
        `}renderPasswordTab(){return`
            <div class="profile-tab">
                <h1 class="profile-title">Change Password</h1>

                <div class="profile-form-card">
                    <form id="passwordForm" novalidate>
                        <div class="form-group">
                            <label class="form-label">Current Password</label>
                            <input type="password" class="form-control" name="currentPassword" required autocomplete="current-password" />
                        </div>

                        <div class="form-group">
                            <label class="form-label">New Password</label>
                            <input type="password" class="form-control" name="newPassword" required minlength="8" autocomplete="new-password" />
                            <small class="text-muted">Must be at least 8 characters.</small>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Confirm New Password</label>
                            <input type="password" class="form-control" name="confirmNewPassword" required autocomplete="new-password" />
                        </div>

                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-key"></i> Update Password
                        </button>
                    </form>
                </div>
            </div>
        `}renderAddressesTab(){return`
            <div class="profile-tab">
                <div class="profile-tab-header">
                    <h1 class="profile-title">My Addresses</h1>
                    <button class="btn btn-primary" data-action="add-address">
                        <i class="fas fa-plus"></i> Add Address
                    </button>
                </div>

                ${this.addresses.length===0?`
                    <div class="empty-state">
                        <i class="fas fa-map-marked-alt"></i>
                        <h3>No addresses yet</h3>
                        <p>Add an address to speed up checkout.</p>
                        <button class="btn btn-primary" data-action="add-address">
                            <i class="fas fa-plus"></i> Add Address
                        </button>
                    </div>
                `:`
                    <div class="addresses-grid">
                        ${this.addresses.map(e=>`
                            <div class="address-card ${e.isDefault?"default":""}">
                                <div class="address-card-header">
                                    <span class="address-type">${e.addressType||"Shipping"}</span>
                                    ${e.isDefault?'<span class="address-default-badge"><i class="fas fa-check-circle"></i> Default</span>':""}
                                </div>
                                <p class="address-street">${e.street}</p>
                                <p>${e.city}, ${e.state} ${e.zipCode}</p>
                                <p>${e.country}</p>
                                <div class="address-actions">
                                    <button class="btn btn-outline btn-sm" data-action="edit-address" data-address-id="${e.id}">
                                        <i class="fas fa-edit"></i> Edit
                                    </button>
                                    ${e.isDefault?"":`
                                        <button class="btn btn-outline btn-sm" data-action="set-default" data-address-id="${e.id}">
                                            <i class="fas fa-check"></i> Set Default
                                        </button>
                                    `}
                                    <button class="btn btn-danger btn-sm" data-action="delete-address" data-address-id="${e.id}">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                `}
            </div>
        `}renderAddressForm(e=null){const t=!!e,r=e||{};return`
            <div class="modal-overlay profile-modal">
                <div class="modal profile-modal-box">
                    <div class="modal-header">
                        <h3>${t?"Edit Address":"Add New Address"}</h3>
                        <button class="modal-close" data-action="close-modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="addressForm" novalidate>
                            <div class="form-group">
                                <label class="form-label">Street Address</label>
                                <input type="text" class="form-control" name="street" value="${r.street||""}" required />
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">City</label>
                                    <input type="text" class="form-control" name="city" value="${r.city||""}" required />
                                </div>
                                <div class="form-group">
                                    <label class="form-label">State/Province</label>
                                    <input type="text" class="form-control" name="state" value="${r.state||""}" required />
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">ZIP Code</label>
                                    <input type="text" class="form-control" name="zipCode" value="${r.zipCode||""}" required />
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Country</label>
                                    <input type="text" class="form-control" name="country" value="${r.country||""}" required />
                                </div>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Address Type</label>
                                    <select class="form-control" name="addressType">
                                        <option value="shipping" ${r.addressType==="shipping"?"selected":""}>Shipping</option>
                                        <option value="billing" ${r.addressType==="billing"?"selected":""}>Billing</option>
                                    </select>
                                </div>
                                <div class="form-group set-default-check">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="isDefault" ${r.isDefault?"checked":""} />
                                        Set as default address
                                    </label>
                                </div>
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-outline" data-action="close-modal">Cancel</button>
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save"></i> ${t?"Update Address":"Add Address"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `}attachEvents(){this.findAll(".profile-nav-item").forEach(a=>{this.addListener(a,"click",()=>{this.activeTab=a.dataset.tab,this.render(),window.scrollTo({top:0,behavior:"smooth"})})}),this.findAll('[data-action="upload-avatar"]').forEach(a=>{this.addListener(a,"click",()=>{const n=this.find("#avatarInput");n&&n.click()})});const e=this.find("#avatarInput");e&&this.addListener(e,"change",async a=>{const n=a.target.files[0];if(!n)return;(await C.updateAvatar(n)).success&&await this.loadData()});const t=this.find("#profileForm");t&&this.addListener(t,"submit",async a=>{a.preventDefault(),await this.handleProfileSave(t)});const r=this.find("#passwordForm");r&&this.addListener(r,"submit",async a=>{a.preventDefault(),await this.handlePasswordChange(r)}),this.findAll('[data-action="add-address"]').forEach(a=>{this.addListener(a,"click",()=>{this.showAddressForm(null)})}),this.findAll("[data-tab]").forEach(a=>{this.addListener(a,"click",()=>{this.activeTab=a.dataset.tab,this.render()})}),this.findAll('[data-action="edit-address"]').forEach(a=>{this.addListener(a,"click",()=>{const n=a.dataset.addressId,i=this.addresses.find(o=>o.id===n);i&&this.showAddressForm(i)})}),this.findAll('[data-action="set-default"]').forEach(a=>{this.addListener(a,"click",async()=>{const n=a.dataset.addressId;(await C.setDefaultAddress(n)).success&&await this.loadData()})}),this.findAll('[data-action="delete-address"]').forEach(a=>{this.addListener(a,"click",async()=>{const n=a.dataset.addressId;confirm("Are you sure you want to delete this address?")&&(await C.deleteAddress(n)).success&&await this.loadData()})})}showAddressForm(e=null){const t=this.find(".profile-modal");t&&t.remove();const r=document.createElement("div");r.innerHTML=this.renderAddressForm(e),this.element.appendChild(r.firstElementChild);const a=this.find("#addressForm"),n=()=>{const i=this.find(".profile-modal");i&&i.remove()};a&&this.addListener(a,"submit",async i=>{i.preventDefault();const o=this.getFormData(a);let c;e?c=await C.updateAddress(e.id,o):c=await C.addAddress({...o,isDefault:o.isDefault==="on"||o.isDefault===!0}),c.success&&(n(),await this.loadData())}),this.findAll('[data-action="close-modal"]').forEach(i=>{this.addListener(i,"click",n)})}async handleProfileSave(e){const t=this.getFormData(e),r=e.querySelector('button[type="submit"]'),a=r.innerHTML;r.disabled=!0,r.innerHTML='<i class="fas fa-spinner fa-spin"></i> Saving...';const n=await C.updateProfile({name:t.name,phone:t.phone,bio:t.bio,gender:t.gender,dateOfBirth:t.dateOfBirth,preferredLanguage:t.preferredLanguage});n.success&&(this.user=n.user,d("Profile updated successfully!","success"),this.app&&this.app.updateUI()),r.disabled=!1,r.innerHTML=a}async handlePasswordChange(e){const t=this.getFormData(e),{currentPassword:r,newPassword:a,confirmNewPassword:n}=t;if(!r||!a||!n){d("Please fill in all password fields","warning");return}if(a.length<8){d("New password must be at least 8 characters","warning");return}if(a!==n){d("New passwords do not match","warning");return}const i=e.querySelector('button[type="submit"]'),o=i.innerHTML;i.disabled=!0,i.innerHTML='<i class="fas fa-spinner fa-spin"></i> Updating...',(await C.changePassword(r,a)).success&&e.reset(),i.disabled=!1,i.innerHTML=o}getFormData(e){const t=new FormData(e),r={};for(const[a,n]of t.entries())r[a]=n;return r}}class Ua{constructor(){this.modules={auth:C,cart:ne,products:D,wishlist:ae,reviews:bs,orders:He,search:Re,admin:me},this.initialized=!1,this.currentPage="home",this.listeners=[],this.user=null,this.loading=!1,this.pageHandlers={home:this.renderHome.bind(this),products:this.renderProducts.bind(this),product:this.renderProductDetail.bind(this),cart:this.renderCart.bind(this),checkout:this.renderCheckout.bind(this),orders:this.renderOrders.bind(this),wishlist:this.renderWishlist.bind(this),profile:this.renderProfile.bind(this),admin:this.renderAdmin.bind(this),login:this.renderLoginPage.bind(this),register:this.renderRegisterPage.bind(this),"forgot-password":this.renderForgotPasswordPage.bind(this),"reset-password":this.renderResetPasswordPage.bind(this),"social-login":this.renderSocialLoginPage.bind(this),404:this.renderNotFound.bind(this)},this.routeAliases={signin:"login",signup:"register","sign-out":"logout","my-account":"profile","my-orders":"orders","my-wishlist":"wishlist"}}async init(){if(!this.initialized)try{console.log("🚀 Initializing app..."),this.renderBaseLayout(),await this.checkAuth(),console.log("✅ Auth checked"),await this.initModules(),console.log("✅ Modules initialized"),this.setupEventListeners(),console.log("✅ Event listeners set up"),this.updateUI(),await this.initPage(),console.log("✅ Page rendered"),this.initialized=!0,this.notifyListeners("init",{success:!0}),console.log("✅ App initialized successfully")}catch(e){console.error("❌ App initialization error:",e),d("An error occurred during initialization","error")}}renderBaseLayout(){const e=document.getElementById("main-header"),t=document.getElementById("main-footer");e&&(e.innerHTML=`
                <header class="header">
                    <div class="header-inner">
                        <a href="/" class="logo" data-page="home">
                            <span class="logo-icon">🛍️</span>
                            <span>E-Shop</span>
                        </a>
                        <div class="header-search" id="search-container">
                            <input type="text" class="form-control" id="search-input" placeholder="Search products..." />
                            <button class="search-btn" id="search-btn"><i class="fas fa-search"></i></button>
                            <div id="search-results" class="search-results"></div>
                        </div>
                        <div class="header-actions">
                            <!-- Wishlist -->
                            <a href="/wishlist" class="btn" data-page="wishlist" aria-label="Wishlist">
                                <i class="fas fa-heart"></i>
                                <span class="badge" id="wishlist-badge" style="display:none;">0</span>
                            </a>
                            
                            <!-- Cart -->
                            <a href="/cart" class="btn" data-page="cart" aria-label="Cart">
                                <i class="fas fa-shopping-cart"></i>
                                <span class="badge" id="cart-badge" style="display:none;">0</span>
                            </a>
                            
                            <!-- User Menu -->
                            <div class="dropdown">
                                <button class="btn" id="userMenuBtn" aria-label="User Menu">
                                    <i class="fas fa-user"></i>
                                </button>
                                <div class="dropdown-menu" id="userDropdown">
                                    <!-- Guest Menu (Logged Out) -->
                                    <div id="guestMenu">
                                        <a href="/login" class="dropdown-item" data-page="login">
                                            <i class="fas fa-sign-in-alt"></i> Login
                                        </a>
                                        <a href="/register" class="dropdown-item" data-page="register">
                                            <i class="fas fa-user-plus"></i> Register
                                        </a>
                                    </div>
                                    
                                    <!-- User Menu (Logged In) -->
                                    <div id="userMenu" style="display:none;">
                                        <div class="dropdown-header">
                                            <span class="user-name" id="userName">User</span>
                                            <span class="user-email" id="userEmail">user@email.com</span>
                                        </div>
                                        <div class="dropdown-divider"></div>
                                        <a href="/profile" class="dropdown-item" data-page="profile">
                                            <i class="fas fa-user-circle"></i> Profile
                                        </a>
                                        <a href="/orders" class="dropdown-item" data-page="orders">
                                            <i class="fas fa-box"></i> Orders
                                        </a>
                                        <a href="/wishlist" class="dropdown-item" data-page="wishlist">
                                            <i class="fas fa-heart"></i> Wishlist
                                        </a>
                                        <a href="/admin" class="dropdown-item" data-page="admin" id="adminLink" style="display:none;">
                                            <i class="fas fa-tachometer-alt"></i> Admin Dashboard
                                        </a>
                                        <div class="dropdown-divider"></div>
                                        <button class="dropdown-item text-danger" data-action="logout">
                                            <i class="fas fa-sign-out-alt"></i> Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Mobile Toggle -->
                            <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle Menu">
                                <i class="fas fa-bars"></i>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Mobile Navigation -->
                    <nav class="mobile-nav" id="mobileNav">
                        <ul>
                            <li><a href="/" data-page="home"><i class="fas fa-home"></i> Home</a></li>
                            <li><a href="/products" data-page="products"><i class="fas fa-box"></i> Products</a></li>
                            <li><a href="/cart" data-page="cart"><i class="fas fa-shopping-cart"></i> Cart</a></li>
                            <li><a href="/wishlist" data-page="wishlist"><i class="fas fa-heart"></i> Wishlist</a></li>
                            
                            <!-- Guest Menu (Mobile) -->
                            <div id="mobileGuestMenu">
                                <li><a href="/login" data-page="login"><i class="fas fa-sign-in-alt"></i> Login</a></li>
                                <li><a href="/register" data-page="register"><i class="fas fa-user-plus"></i> Register</a></li>
                            </div>
                            
                            <!-- User Menu (Mobile) -->
                            <div id="mobileUserMenu" style="display:none;">
                                <li><a href="/profile" data-page="profile"><i class="fas fa-user-circle"></i> Profile</a></li>
                                <li><a href="/orders" data-page="orders"><i class="fas fa-box"></i> Orders</a></li>
                                <li><a href="/admin" data-page="admin" id="mobileAdminLink" style="display:none;">
                                    <i class="fas fa-tachometer-alt"></i> Admin
                                </a></li>
                                <li><button data-action="logout"><i class="fas fa-sign-out-alt"></i> Logout</button></li>
                            </div>
                        </ul>
                    </nav>
                </header>
            `),t&&(t.innerHTML=`
                <footer class="footer">
                    <div class="container">
                        <div class="footer-bottom">
                            <p>&copy; <span data-year></span> E-Shop. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            `)}async checkAuth(){try{const e=await C.checkAuth();return e.authenticated&&(this.user=Te(),await this.loadUserData()),e}catch(e){return console.error("Auth check error:",e),{authenticated:!1}}}async loadUserData(){try{this.user=Te(),this.user&&(await ne.init(),await ae.init(),await He.loadOrders())}catch(e){console.error("Failed to load user data:",e)}}async initModules(){try{Re.init(),await D.init(),await D.getFeatured(),at()&&(await me.loadDashboard(),await me.loadProducts(),await me.loadOrders(),await me.loadInventory()),this.setupModuleListeners()}catch(e){console.error("Module initialization error:",e)}}setupModuleListeners(){ne.addListener(()=>this.updateUI()),ae.addListener(()=>this.updateUI()),D.addListener(()=>this.updateUI()),He.addListener(()=>this.updateUI()),Re.addListener(e=>this.updateSearchUI(e))}setupEventListeners(){document.addEventListener("click",e=>{const t=e.target.closest("a[data-page]");if(t){e.preventDefault();const r=t.dataset.page;this.navigateTo(r)}}),document.addEventListener("click",e=>{e.target.closest('[data-action="logout"]')&&(e.preventDefault(),this.handleLogout())}),document.addEventListener("click",e=>{const t=e.target.closest('[data-action="add-to-cart"]');if(t){e.preventDefault();const r=t.dataset.productId,a=parseInt(t.dataset.quantity)||1;this.handleAddToCart(r,a)}}),document.addEventListener("click",e=>{const t=e.target.closest('[data-action="wishlist-toggle"]');if(t){e.preventDefault();const r=t.dataset.productId;this.handleWishlistToggle(r)}}),document.addEventListener("click",e=>{var r;e.target.closest("#mobileToggle")&&(e.preventDefault(),(r=document.getElementById("mobileNav"))==null||r.classList.toggle("active"))}),document.addEventListener("click",e=>{const t=e.target.closest("#userMenuBtn"),r=document.getElementById("userDropdown");t&&r?(e.preventDefault(),r.classList.toggle("show")):r&&r.classList.remove("show")}),document.addEventListener("input",e=>{const t=e.target.closest("#search-input");t&&Re.handleInput(t.value)}),window.addEventListener("popstate",()=>{this.initPage()}),window.addEventListener("scroll",()=>{const e=document.querySelector(".header");e&&e.classList.toggle("scrolled",window.scrollY>50)}),document.addEventListener("click",e=>{const t=e.target.closest("[data-provider]");if(t){e.preventDefault();const r=t.dataset.provider;this.handleSocialLogin(r)}})}handleSocialLogin(e){try{const t=document.querySelector(`[data-provider="${e}"]`);t&&(t.disabled=!0,t.innerHTML='<i class="fas fa-spinner fa-spin"></i> Connecting...'),e==="google"?C.googleLogin():e==="facebook"?C.facebookLogin():e==="github"&&C.githubLogin()}catch(t){console.error("Social login error:",t),d(`Failed to connect to ${e}. Please try again.`,"error")}}async handleLogout(){await C.logout(),this.user=null,this.navigateTo("login")}async handleAddToCart(e,t=1){if(!(this._addingToCart&&this._addingToCart.has(e))){this._addingToCart||(this._addingToCart=new Set),this._addingToCart.add(e);try{(await ne.addItem(e,t)).success&&(d("Product added to cart! 🛒","success"),this.updateBadges())}catch(r){console.error("Add to cart error:",r),d("Failed to add to cart. Please try again.","error")}finally{this._addingToCart.delete(e)}}}async handleWishlistToggle(e){try{const t=await ae.toggleItem(e);t.success&&(document.querySelectorAll(`[data-product-id="${e}"]`).forEach(r=>{r.classList.toggle("active")}),d(t.inWishlist?"Added to wishlist! ❤️":"Removed from wishlist! 💔","success"),this.updateBadges())}catch(t){console.error("Wishlist toggle error:",t),d("Failed to update wishlist.","error")}}updateUI(){this.updateHeader(),this.updateFooter(),this.updateBadges()}updateHeader(){const e=Ge(),t=Te(),r=at(),a=document.getElementById("guestMenu"),n=document.getElementById("userMenu"),i=document.getElementById("adminLink"),o=document.getElementById("mobileGuestMenu"),c=document.getElementById("mobileUserMenu"),h=document.getElementById("mobileAdminLink");if(e){if(a&&(a.style.display="none"),n&&(n.style.display="block"),i&&(i.style.display=r?"block":"none"),o&&(o.style.display="none"),c&&(c.style.display="block"),h&&(h.style.display=r?"block":"none"),t){const u=document.getElementById("userName"),f=document.getElementById("userEmail");u&&(u.textContent=t.name||"User"),f&&(f.textContent=t.email||"")}}else a&&(a.style.display="block"),n&&(n.style.display="none"),o&&(o.style.display="block"),c&&(c.style.display="none");document.querySelectorAll("[data-auth]").forEach(u=>{const f=u.dataset.auth==="true";u.style.display=f===e?"":"none"})}updateFooter(){const e=document.querySelector("[data-year]");e&&(e.textContent=new Date().getFullYear())}updateBadges(){const e=ne.getItemCount(),t=ae.getCount();ms(e),Pa(t)}updateSearchUI(e){var r;const t=document.getElementById("search-results");t&&(e.active&&((r=e.suggestions)==null?void 0:r.length)>0?(t.style.display="block",t.innerHTML=e.suggestions.map(a=>{var n,i;return`
                <div class="search-suggestion" data-product-id="${a.id}">
                    <img src="${((i=(n=a.images)==null?void 0:n[0])==null?void 0:i.imageUrl)||"/placeholder.jpg"}" />
                    <div class="suggestion-info">
                        <div class="suggestion-name">${a.name}</div>
                        <div class="suggestion-price">${N(a.price)}</div>
                    </div>
                </div>
            `}).join("")):t.style.display="none")}getCurrentPage(){let t=window.location.pathname.replace(/^\//,"").split("/")[0]||"home";return this.routeAliases[t]&&(t=this.routeAliases[t]),t}navigateTo(e,t={}){const n=Object.keys(this.routeAliases).find(o=>this.routeAliases[o]===e)||e;this.currentPage=e;const i=e==="home"?"/":`/${n}`;window.history.pushState({page:e,params:t},"",i),this.initPage()}async initPage(){const e=this.getCurrentPage();this.currentPage=e,this.updateMetaTags(e),this.updateActiveNav(e);const t=document.getElementById("page-content");if(t){t.innerHTML=`
            <div class="loading-container">
                <div class="spinner"></div>
                <p>Loading ${this.getPageTitle(e)}...</p>
            </div>
        `;try{if(["profile","orders","wishlist","checkout"].includes(e)&&!Ge()){d("Please login to access this page","warning"),this.navigateTo("login");return}if(["admin"].includes(e)&&!at()){d("Admin access required","error"),this.navigateTo("home");return}const n=window.history.state&&window.history.state.params||{},i=this.pageHandlers[e];i?await i(t,n):await this.renderNotFound(t)}catch(r){console.error("Page render error:",r),t.innerHTML=`
                <div class="error-page text-center" style="padding:60px 20px;">
                    <i class="fas fa-exclamation-circle" style="font-size:48px;color:var(--danger);"></i>
                    <h2 style="margin-top:20px;">Something went wrong</h2>
                    <p class="text-muted">${r.message||"An unexpected error occurred"}</p>
                    <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;">
                        <button class="btn btn-primary" onclick="location.reload()">
                            <i class="fas fa-sync"></i> Retry
                        </button>
                        <a href="/" class="btn btn-outline" data-page="home">
                            <i class="fas fa-home"></i> Go Home
                        </a>
                    </div>
                </div>
            `}}}updateMetaTags(e){const t={home:"Home",products:"Products",product:"Product Details",cart:"Shopping Cart",checkout:"Checkout",orders:"My Orders",wishlist:"Wishlist",profile:"My Profile",admin:"Admin Dashboard",login:"Login",register:"Register","forgot-password":"Forgot Password","reset-password":"Reset Password","social-login":"Social Login"};document.title=`${t[e]||"E-Shop"} | E-Shop`}updateActiveNav(e){document.querySelectorAll("[data-page]").forEach(t=>{const r=t.dataset.page,a=r===e||e==="home"&&r==="home"||e==="product"&&r==="products";t.classList.toggle("active",a)})}renderNotFound(e){e.innerHTML=`
            <div class="error-page text-center" style="padding:80px 20px;">
                <i class="fas fa-exclamation-triangle" style="font-size:64px;color:var(--gray-400);"></i>
                <h1 style="font-size:72px;margin:20px 0;">404</h1>
                <h2>Page Not Found</h2>
                <p class="text-muted">The page you're looking for doesn't exist or has been moved.</p>
                <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;">
                    <a href="/" class="btn btn-primary" data-page="home">
                        <i class="fas fa-home"></i> Go Home
                    </a>
                    <a href="/products" class="btn btn-outline" data-page="products">
                        <i class="fas fa-box"></i> Browse Products
                    </a>
                </div>
            </div>
        `}getPageTitle(e){return{home:"Home",products:"Products",product:"Product Details",cart:"Shopping Cart",checkout:"Checkout",orders:"My Orders",wishlist:"Wishlist",profile:"My Profile",admin:"Admin Dashboard",login:"Login",register:"Register","forgot-password":"Forgot Password","reset-password":"Reset Password","social-login":"Social Login"}[e]||"E-Shop"}async renderLoginPage(e){new _a({app:this,onLogin:async r=>{this.user=r,await this.loadUserData(),this.updateUI(),d(`Welcome back, ${r.name}! 👋`,"success")}}).mount(e)}async renderRegisterPage(e){new Da({app:this,onRegister:async r=>{this.user=r,await this.loadUserData(),this.updateUI(),d(`Welcome to E-Shop, ${r.name}! 🎉`,"success")}}).mount(e)}async renderForgotPasswordPage(e){new $a({app:this}).mount(e)}async renderResetPasswordPage(e){const r=window.location.pathname.split("/").pop();new Ia({app:this,token:r}).mount(e)}async renderSocialLoginPage(e){await new Ba({app:this,onSocialLogin:async r=>{this.user=r,await this.loadUserData(),this.updateUI(),d(`Welcome ${r.name}! 🎉`,"success")}}).mount(e)}async renderHome(e){try{const t=await D.getFeatured(8),r=await D.getCategories();e.innerHTML=`
                <div class="home-page fade-in">
                    <section class="hero-section">
                        <div class="hero-content">
                            <h1>Welcome to E-Shop</h1>
                            <p>Discover amazing products at unbeatable prices. Shop the latest trends today!</p>
                            <a href="/products" class="btn btn-primary btn-lg" data-page="products">
                                <i class="fas fa-shopping-bag"></i> Start Shopping
                            </a>
                        </div>
                    </section>

                    <section class="categories-section">
                        <h2>Shop by Category</h2>
                        <div class="categories-grid">
                            ${r&&r.length>0?r.slice(0,8).map(a=>`
                                    <div class="category-item" data-category="${a.id}">
                                        <div class="category-icon">${a.iconUrl||"📦"}</div>
                                        <div class="category-name">${a.name}</div>
                                    </div>
                                `).join(""):'<p class="text-muted">No categories available</p>'}
                        </div>
                    </section>

                    <section class="products-section">
                        <div class="section-header">
                            <h2>Featured Products</h2>
                            <a href="/products" class="btn btn-outline" data-page="products">
                                View All <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                        <div class="products-grid" id="featuredProducts">
                            ${t&&t.length>0?t.map(a=>this.renderProductCard(a)).join(""):'<p class="text-muted">No featured products available</p>'}
                        </div>
                    </section>
                </div>
            `,e.querySelectorAll(".category-item").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.category;this.navigateTo("products",{category:n})})})}catch(t){console.error("Error loading home page:",t),e.innerHTML=`
                <div class="error-page">
                    <h2>Error Loading Products</h2>
                    <p>${t.message||"Something went wrong"}</p>
                    <button class="btn btn-primary" onclick="location.reload()">Retry</button>
                </div>
            `}}async renderProducts(e,t={}){try{t&&t.category&&await D.applyCategory(t.category);const r=D.getFilters(),a=D.getCategories(),n=r.category,i=(a||[]).filter(m=>!m.parentId),o=`
                <div class="filter-section">
                    <h4>Categories</h4>
                    <div class="category-filter-list">
                        <a href="/products" class="category-option ${n?"":"active"}"
                           data-category="all" data-page="products">All Categories</a>
                        ${i.map(m=>{var p;const S=n===m.id,w=m.children||[];return`
                                <div class="category-group">
                                    <a href="/products" class="category-option ${S?"active":""}"
                                       data-category="${m.id}" data-page="products">
                                        <span>${m.iconUrl||"📦"} ${m.name}</span>
                                        <span class="count">${((p=m._count)==null?void 0:p.products)||0}</span>
                                    </a>
                                    ${w.length>0?`
                                        <div class="subcategory-list">
                                            ${w.map(E=>{var A;return`
                                                    <a href="/products" class="category-option sub ${n===E.id?"active":""}"
                                                       data-category="${E.id}" data-page="products">
                                                        <span>${E.name}</span>
                                                        <span class="count">${((A=E._count)==null?void 0:A.products)||0}</span>
                                                    </a>
                                                `}).join("")}
                                        </div>
                                    `:""}
                                </div>
                            `}).join("")}
                    </div>
                </div>
            `,c=await D.loadProducts(),h=(c==null?void 0:c.products)||[],u=(c==null?void 0:c.pagination)||null;e.innerHTML=`
                <div class="products-page fade-in">
                    <div class="products-layout">
                        <!-- Sidebar Filters -->
                        <aside class="filters-sidebar">
                            ${o}

                            <!-- Price Range -->
                            <div class="filter-section">
                                <h4>Price</h4>
                                <div class="price-inputs">
                                    <input type="number" id="filterMinPrice" class="form-control" placeholder="Min" min="0" step="0.01" value="${r.minPrice||""}" />
                                    <input type="number" id="filterMaxPrice" class="form-control" placeholder="Max" min="0" step="0.01" value="${r.maxPrice||""}" />
                                </div>
                            </div>

                            <!-- Rating -->
                            <div class="filter-section">
                                <h4>Rating</h4>
                                <div class="rating-filter">
                                    ${[4,3,2,1].map(m=>`
                                        <label class="filter-option">
                                            <input type="radio" name="filterRating" value="${m}" ${r.rating==m?"checked":""} />
                                            <span class="stars">${this.renderStars(m)}</span>
                                            <span class="count">${m}+ &amp; up</span>
                                        </label>
                                    `).join("")}
                                    <label class="filter-option">
                                        <input type="radio" name="filterRating" value="" ${r.rating?"":"checked"} />
                                        <span>Any rating</span>
                                    </label>
                                </div>
                            </div>

                            <!-- Availability -->
                            <div class="filter-section">
                                <h4>Availability</h4>
                                <label class="filter-option">
                                    <input type="checkbox" id="filterInStock" ${r.inStock?"checked":""} />
                                    <span>In Stock Only</span>
                                </label>
                            </div>

                            <div class="filter-actions">
                                <button class="btn btn-primary" id="applyFiltersBtn">Apply Filters</button>
                                <button class="btn btn-outline-secondary" id="clearFiltersBtn">Clear</button>
                            </div>
                        </aside>

                        <!-- Products Column -->
                        <div class="products-column">
                            <div class="section-header">
                                <h1>All Products</h1>
                                <div class="filters">
                                    <select id="sortProducts" class="form-control">
                                        <option value="createdAt:desc" ${r.sortBy==="createdAt"?"selected":""}>Newest</option>
                                        <option value="price:asc" ${r.sortBy==="price"&&r.sortOrder==="asc"?"selected":""}>Price: Low to High</option>
                                        <option value="price:desc" ${r.sortBy==="price"&&r.sortOrder==="desc"?"selected":""}>Price: High to Low</option>
                                        <option value="salesCount:desc" ${r.sortBy==="salesCount"?"selected":""}>Best Selling</option>
                                        <option value="averageRating:desc" ${r.sortBy==="averageRating"?"selected":""}>Highest Rated</option>
                                    </select>
                                </div>
                            </div>

                            <div class="products-count">
                                Showing ${h.length} of ${(u==null?void 0:u.total)||0} results
                            </div>

                            <div class="products-grid" id="productsGrid">
                                ${h&&h.length>0?h.map(m=>this.renderProductCard(m)).join(""):`
                                        <div class="empty-state" style="grid-column:1/-1;text-align:center;padding:60px 0;">
                                            <i class="fas fa-box-open" style="font-size:48px;color:var(--gray-400);"></i>
                                            <h3>No products found</h3>
                                            <p class="text-muted">Try adjusting your filters or search terms</p>
                                            <button class="btn btn-primary" id="clearFiltersBtn2">Clear Filters</button>
                                        </div>
                                    `}
                            </div>

                            ${this.renderPagination(u)}
                        </div>
                    </div>
                </div>
            `,e.querySelectorAll(".category-option").forEach(m=>{m.addEventListener("click",S=>{S.preventDefault();const w=m.dataset.category;D.applyCategory(w),this.renderProducts(e)})});const f=e.querySelector("#sortProducts");f&&f.addEventListener("change",()=>{const[m,S]=f.value.split(":");D.setFilter("sortBy",m),D.setFilter("sortOrder",S),this.renderProducts(e)});const v=e.querySelector("#applyFiltersBtn");v&&v.addEventListener("click",()=>{var E,L,A,k;const m=(E=e.querySelector("#filterMinPrice"))==null?void 0:E.value,S=(L=e.querySelector("#filterMaxPrice"))==null?void 0:L.value,w=(A=e.querySelector('input[name="filterRating"]:checked'))==null?void 0:A.value,p=(k=e.querySelector("#filterInStock"))==null?void 0:k.checked;D.applyFilters({minPrice:m?parseFloat(m):null,maxPrice:S?parseFloat(S):null,rating:w?parseInt(w):null,inStock:p?"true":null}),this.renderProducts(e)}),[e.querySelector("#clearFiltersBtn"),e.querySelector("#clearFiltersBtn2")].forEach(m=>{m&&m.addEventListener("click",()=>{D.clearFilters(),this.renderProducts(e)})}),e.querySelectorAll("[data-page-number]").forEach(m=>{m.addEventListener("click",S=>{S.preventDefault();const w=parseInt(m.dataset.pageNumber);D.goToPage(w),this.renderProducts(e)})})}catch(r){console.error("Error loading products:",r),e.innerHTML=`
                <div class="error-page">
                    <h2>Error Loading Products</h2>
                    <p>${r.message||"Something went wrong"}</p>
                    <button class="btn btn-primary" onclick="location.reload()">Retry</button>
                </div>
            `}}renderPagination(e){if(!e||e.pages<=1)return"";const{currentPage:t,pages:r}=e;let a='<div class="pagination">';t>1&&(a+=`<button class="btn btn-outline" data-page-number="${t-1}">Prev</button>`);for(let n=1;n<=r;n++)a+=`<button class="btn ${n===t?"btn-primary":"btn-outline"}" data-page-number="${n}">${n}</button>`;return t<r&&(a+=`<button class="btn btn-outline" data-page-number="${t+1}">Next</button>`),a+="</div>",a}renderProductCard(e){var f,v;const t=N(e.price),r=e.comparePrice?N(e.comparePrice):null,a=e.comparePrice?Math.round((e.comparePrice-e.price)/e.comparePrice*100):0,n=((v=(f=e.images)==null?void 0:f[0])==null?void 0:v.imageUrl)||"/placeholder.jpg",i=e.stockQuantity>0,o=e.averageRating||0,c=e.totalReviews||0,h=ae.isInWishlist(e.id);let u="";return a>0&&(u+=`<span class="badge badge-sale">-${a}%</span>`),e.isFeatured&&(u+='<span class="badge badge-featured">Featured</span>'),i||(u+='<span class="badge badge-sold-out">Sold Out</span>'),`
            <div class="product-card" data-product-id="${e.id}">
                <div class="product-image">
                    <img src="${n}" alt="${e.name}" loading="lazy" onerror="this.src='/placeholder.jpg'" />
                    ${u?`<div class="product-badges">${u}</div>`:""}
                    <button class="wishlist-btn ${h?"active":""}" 
                            data-action="wishlist-toggle" 
                            data-product-id="${e.id}"
                            aria-label="Add to wishlist">
                        <i class="fa${h?"s":"r"} fa-heart"></i>
                    </button>
                </div>
                <div class="product-body">
                    <div class="product-rating">
                        <div class="stars">${this.renderStars(o)}</div>
                        <span class="rating-count">(${c})</span>
                    </div>
                    <div class="product-name">
                        <a href="/product/${e.id}" data-page="product" data-product-id="${e.id}">
                            ${e.name}
                        </a>
                    </div>
                    <div class="product-price">
                        <span class="current">${t}</span>
                        ${r?`<span class="original">${r}</span>`:""}
                        ${a>0?`<span class="discount-badge">-${a}%</span>`:""}
                    </div>
                    <div class="product-stock ${i?"in-stock":"out-of-stock"}">
                        ${i?"✓ In Stock":"✕ Out of Stock"}
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-primary btn-add-cart" 
                                data-action="add-to-cart" 
                                data-product-id="${e.id}"
                                ${i?"":"disabled"}>
                            <i class="fas fa-shopping-cart"></i>
                            ${i?"Add to Cart":"Sold Out"}
                        </button>
                        <button class="btn btn-outline btn-wishlist ${h?"active":""}" 
                                data-action="wishlist-toggle" 
                                data-product-id="${e.id}"
                                aria-label="Add to wishlist">
                            <i class="fa${h?"s":"r"} fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `}renderStars(e){const t=Math.floor(e),r=e%1>=.5,a=5-t-(r?1:0);let n="";for(let i=0;i<t;i++)n+='<i class="fas fa-star"></i>';r&&(n+='<i class="fas fa-star-half-alt"></i>');for(let i=0;i<a;i++)n+='<i class="far fa-star"></i>';return n}async renderProductDetail(e){e.innerHTML=`
            <div class="product-detail-page fade-in">
                <h1>Product Details</h1>
                <p class="text-muted">Loading product...</p>
            </div>
        `}async renderCart(e){e.innerHTML=`
            <div class="cart-page fade-in">
                <h1>Shopping Cart</h1>
                <div class="cart-container">
                    <p class="text-muted">Loading cart...</p>
                </div>
            </div>
        `}async renderCheckout(e){e.innerHTML=`
            <div class="checkout-page fade-in">
                <h1>Checkout</h1>
                <p class="text-muted">Loading checkout...</p>
            </div>
        `}async renderOrders(e){e.innerHTML=`
            <div class="orders-page fade-in">
                <h1>My Orders</h1>
                <p class="text-muted">Loading orders...</p>
            </div>
        `}async renderWishlist(e){e.innerHTML=`
            <div class="wishlist-page fade-in">
                <h1>My Wishlist</h1>
                <p class="text-muted">Loading wishlist...</p>
            </div>
        `}async renderProfile(e){new Na({app:this}).mount(e)}async renderAdmin(e){e.innerHTML=`
            <div class="admin-page fade-in">
                <h1>Admin Dashboard</h1>
                <p class="text-muted">Loading admin dashboard...</p>
            </div>
        `}addListener(e){this.listeners.push(e)}removeListener(e){this.listeners=this.listeners.filter(t=>t!==e)}notifyListeners(e,t){this.listeners.forEach(r=>{try{r(e,t)}catch(a){console.error("Error in app listener:",a)}})}}const De=new Ua;document.addEventListener("DOMContentLoaded",()=>{De.init()});window.addEventListener("popstate",()=>{De.initPage()});window.__APP={app:De,auth:C,cart:ne,products:D,wishlist:ae,reviews:bs,orders:He,search:Re,admin:me};"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").then(s=>{console.log("ServiceWorker registration successful")}).catch(s=>{console.log("ServiceWorker registration failed:",s)})});window.addEventListener("online",()=>{console.log("Back online"),De.init()});window.addEventListener("offline",()=>{console.log("Offline"),d("You are offline. Some features may not work.","warning")});const vs=window.matchMedia("(prefers-color-scheme: dark)");vs.addEventListener("change",s=>{document.documentElement.classList.toggle("dark-mode",s.matches)});vs.matches&&document.documentElement.classList.add("dark-mode");console.log("🚀 E-Commerce App v1.0.0");console.log("📱 Environment: production");document.addEventListener("DOMContentLoaded",()=>{De.init()});
//# sourceMappingURL=main-CIXj00DS.js.map
