(function(){if(window.__tvcode)return;window.__tvcode="31 dec 01:40";
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).firebase=t()}(this,function(){"use strict";const e=function(e){const t=[];let r=0;for(let n=0;n<e.length;n++){let i=e.charCodeAt(n);i<128?t[r++]=i:i<2048?(t[r++]=i>>6|192,t[r++]=63&i|128):55296==(64512&i)&&n+1<e.length&&56320==(64512&e.charCodeAt(n+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++n)),t[r++]=i>>18|240,t[r++]=i>>12&63|128,t[r++]=i>>6&63|128,t[r++]=63&i|128):(t[r++]=i>>12|224,t[r++]=i>>6&63|128,t[r++]=63&i|128)}return t},t={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:"function"==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const r=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let i=0;i<e.length;i+=3){const t=e[i],s=i+1<e.length,o=s?e[i+1]:0,a=i+2<e.length,c=a?e[i+2]:0,l=t>>2,h=(3&t)<<4|o>>4;let d=(15&o)<<2|c>>6,u=63&c;a||(u=64,s||(d=64)),n.push(r[l],r[h],r[d],r[u])}return n.join("")},encodeString(t,r){return this.HAS_NATIVE_SUPPORT&&!r?btoa(t):this.encodeByteArray(e(t),r)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):function(e){const t=[];let r=0,n=0;for(;r<e.length;){const i=e[r++];if(i<128)t[n++]=String.fromCharCode(i);else if(i>191&&i<224){const s=e[r++];t[n++]=String.fromCharCode((31&i)<<6|63&s)}else if(i>239&&i<365){const s=((7&i)<<18|(63&e[r++])<<12|(63&e[r++])<<6|63&e[r++])-65536;t[n++]=String.fromCharCode(55296+(s>>10)),t[n++]=String.fromCharCode(56320+(1023&s))}else{const s=e[r++],o=e[r++];t[n++]=String.fromCharCode((15&i)<<12|(63&s)<<6|63&o)}}return t.join("")}(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<e.length;){const t=n[e.charAt(s++)],o=s<e.length?n[e.charAt(s)]:0;++s;const a=s<e.length?n[e.charAt(s)]:64;++s;const c=s<e.length?n[e.charAt(s)]:64;if(++s,null==t||null==o||null==a||null==c)throw new r;const l=t<<2|o>>4;if(i.push(l),64!==a){const e=o<<4&240|a>>2;if(i.push(e),64!==c){const e=a<<6&192|c;i.push(e)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class r extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const n=function(r){return function(r){const n=e(r);return t.encodeByteArray(n,!0)}(r).replace(/\./g,"")},i=function(e){try{return t.decodeString(e,!0)}catch(r){console.error("base64Decode failed: ",r)}return null};function s(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const r in t)t.hasOwnProperty(r)&&o(r)&&(e[r]=s(e[r],t[r]));return e}function o(e){return"__proto__"!==e}function a(){if("undefined"!=typeof self)return self;if("undefined"!=typeof window)return window;if("undefined"!=typeof global)return global;throw new Error("Unable to locate global object.")}const c=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,l=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,h=new Set;function d(e){h.has(e)||(h.add(e),console.warn(`[@firebase/util] ${e}`))}function u(e){if("string"!=typeof e)return!1;const t=l.exec(e);if(!t)return!1;const r=Number(t[1]);return r>=1&&r<=65535}const f=()=>{if("undefined"==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(r){return}const t=e&&i(e[1]);return t?function(e){if(!e||"object"!=typeof e||Array.isArray(e))return;const t=e;if("forceEnvironment"in t&&(d("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){const e="undefined"!=typeof location&&location?location.hostname:document.location?.hostname;if(e&&c.test(e))if(!t.emulatorHosts||"object"!=typeof t.emulatorHosts||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(const e of Object.keys(t.emulatorHosts)){const r=t.emulatorHosts[e];u(r)||(d(`Ignoring \`emulatorHosts.${e}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${e}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[e])}0===Object.keys(t.emulatorHosts).length&&delete t.emulatorHosts}else d(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts}return Object.keys(t).length>0?t:void 0}(JSON.parse(t)):void 0},p=()=>{try{return a().__FIREBASE_DEFAULTS__||(()=>{if("undefined"==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0})()||f()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},g=()=>p()?.config;class m{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),"function"==typeof e&&(this.promise.catch(()=>{}),1===e.length?e(t):e(t,r))}}}function b(){return"undefined"!=typeof WorkerGlobalScope&&"undefined"!=typeof self&&self instanceof WorkerGlobalScope}class v extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name="FirebaseError",Object.setPrototypeOf(this,v.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,_.prototype.create)}}class _{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},n=`${this.service}/${e}`,i=this.errors[e],s=i?function(e,t){try{let r=0,n="";for(;r<e.length;){const i=e.indexOf("{$",r);if(-1===i){n+=e.substring(r);break}const s=e.indexOf("}",i+2);if(-1===s){n+=e.substring(r);break}const o=e.substring(i+2,s),a=t[o];n+=e.substring(r,i)+(null!=a?String(a):`<${o}?>`),r=s+1}return n}catch(r){return e}}(i,r):"Error",o=`${this.serviceName}: ${s} (${n}).`;return new v(n,o,r)}}function y(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function E(e,t){if(e===t)return!0;const r=Object.keys(e),n=Object.keys(t);for(const i of r){if(!n.includes(i))return!1;const r=e[i],s=t[i];if(w(r)&&w(s)){if(!E(r,s))return!1}else if(r!==s)return!1}for(const i of n)if(!r.includes(i))return!1;return!0}function w(e){return null!==e&&"object"==typeof e}function C(e,t){const r=new I(e,t);return r.subscribe.bind(r)}class I{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(e=>{this.error(e)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let n;if(void 0===e&&void 0===t&&void 0===r)throw new Error("Missing Observer.");n=function(e,t){if("object"!=typeof e||null===e)return!1;for(const r of t)if(r in e&&"function"==typeof e[r])return!0;return!1}(e,["next","error","complete"])?e:{next:e,error:t,complete:r},void 0===n.next&&(n.next=S),void 0===n.error&&(n.error=S),void 0===n.complete&&(n.complete=S);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?n.error(this.finalError):n.complete()}catch(e){}}),this.observers.push(n),i}unsubscribeOne(e){void 0!==this.observers&&void 0!==this.observers[e]&&(delete this.observers[e],this.observerCount-=1,0===this.observerCount&&void 0!==this.onNoObservers&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(void 0!==this.observers&&void 0!==this.observers[e])try{t(this.observers[e])}catch(r){"undefined"!=typeof console&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,void 0!==e&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function S(){}class D{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}const A="[DEFAULT]";class O{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const e=new m;if(this.instancesDeferred.set(t,e),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&e.resolve(r)}catch(r){}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(!this.isInitialized(t)&&!this.shouldAutoInitialize()){if(r)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:t})}catch(n){if(r)return null;throw n}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(function(e){return"EAGER"===e.instantiationMode}(e))try{this.getOrInitializeService({instanceIdentifier:A})}catch(t){}for(const[e,r]of this.instancesDeferred.entries()){const n=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:n});r.resolve(e)}catch(t){}}}}clearInstance(e=A){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return null!=this.component}isInitialized(e=A){return this.instances.has(e)}getOptions(e=A){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const n=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,s]of this.instancesDeferred.entries()){r===this.normalizeInstanceIdentifier(i)&&s.resolve(n)}return n}onInit(e,t){const r=this.normalizeInstanceIdentifier(t),n=this.onInitCallbacks.get(r)??new Set;n.add(e),this.onInitCallbacks.set(r,n);const i=this.instances.get(r);return i&&e(i,r),()=>{n.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const n of r)try{n(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:(n=e,n===A?void 0:n),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}var n;return r||null}normalizeInstanceIdentifier(e=A){return this.component?this.component.multipleInstances?e:A:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}class L{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new O(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}var N,T;!function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"}(N||(N={})),function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"}(T||(T={}));const B=[];var k;!function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"}(k||(k={}));const R={debug:k.DEBUG,verbose:k.VERBOSE,info:k.INFO,warn:k.WARN,error:k.ERROR,silent:k.SILENT},P=k.INFO,F={[k.DEBUG]:"log",[k.VERBOSE]:"log",[k.INFO]:"info",[k.WARN]:"warn",[k.ERROR]:"error"},$=(e,t,...r)=>{if(t<e.logLevel)return;const n=(new Date).toISOString(),i=F[t];if(!i)throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);console[i](`[${n}]  ${e.name}:`,...r)};class H{constructor(e){this.name=e,this._logLevel=P,this._logHandler=$,this._userLogHandler=null,B.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in k))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel="string"==typeof e?R[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if("function"!=typeof e)throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,k.DEBUG,...e),this._logHandler(this,k.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,k.VERBOSE,...e),this._logHandler(this,k.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,k.INFO,...e),this._logHandler(this,k.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,k.WARN,...e),this._logHandler(this,k.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,k.ERROR,...e),this._logHandler(this,k.ERROR,...e)}}let M,z;const j=new WeakMap,x=new WeakMap,V=new WeakMap,U=new WeakMap,W=new WeakMap;let J={get(e,t,r){if(e instanceof IDBTransaction){if("done"===t)return x.get(e);if("objectStoreNames"===t)return e.objectStoreNames||V.get(e);if("store"===t)return r.objectStoreNames[1]?void 0:r.objectStore(r.objectStoreNames[0])}return Y(e[t])},set:(e,t,r)=>(e[t]=r,!0),has:(e,t)=>e instanceof IDBTransaction&&("done"===t||"store"===t)||t in e};function G(e){return e!==IDBDatabase.prototype.transaction||"objectStoreNames"in IDBTransaction.prototype?(z||(z=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])).includes(e)?function(...t){return e.apply(X(this),t),Y(j.get(this))}:function(...t){return Y(e.apply(X(this),t))}:function(t,...r){const n=e.call(X(this),t,...r);return V.set(n,t.sort?t.sort():[t]),Y(n)}}function K(e){return"function"==typeof e?G(e):(e instanceof IDBTransaction&&function(e){if(x.has(e))return;const t=new Promise((t,r)=>{const n=()=>{e.removeEventListener("complete",i),e.removeEventListener("error",s),e.removeEventListener("abort",s)},i=()=>{t(),n()},s=()=>{r(e.error||new DOMException("AbortError","AbortError")),n()};e.addEventListener("complete",i),e.addEventListener("error",s),e.addEventListener("abort",s)});x.set(e,t)}(e),t=e,(M||(M=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])).some(e=>t instanceof e)?new Proxy(e,J):e);var t}function Y(e){if(e instanceof IDBRequest)return function(e){const t=new Promise((t,r)=>{const n=()=>{e.removeEventListener("success",i),e.removeEventListener("error",s)},i=()=>{t(Y(e.result)),n()},s=()=>{r(e.error),n()};e.addEventListener("success",i),e.addEventListener("error",s)});return t.then(t=>{t instanceof IDBCursor&&j.set(t,e)}).catch(()=>{}),W.set(t,e),t}(e);if(U.has(e))return U.get(e);const t=K(e);return t!==e&&(U.set(e,t),W.set(t,e)),t}const X=e=>W.get(e);const Z=["get","getKey","getAll","getAllKeys","count"],q=["put","add","delete","clear"],Q=new Map;function ee(e,t){if(!(e instanceof IDBDatabase)||t in e||"string"!=typeof t)return;if(Q.get(t))return Q.get(t);const r=t.replace(/FromIndex$/,""),n=t!==r,i=q.includes(r);if(!(r in(n?IDBIndex:IDBObjectStore).prototype)||!i&&!Z.includes(r))return;const s=async function(e,...t){const s=this.transaction(e,i?"readwrite":"readonly");let o=s.store;return n&&(o=o.index(t.shift())),(await Promise.all([o[r](...t),i&&s.done]))[0]};return Q.set(t,s),s}J=(e=>({...e,get:(t,r,n)=>ee(t,r)||e.get(t,r,n),has:(t,r)=>!!ee(t,r)||e.has(t,r)}))(J);class te{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(function(e){const t=e.getComponent();return"VERSION"===t?.type}(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(" ")}}const re="@firebase/app",ne="0.16.8",ie=new H("@firebase/app"),se="@firebase/app-compat",oe="@firebase/analytics-compat",ae="@firebase/analytics",ce="@firebase/app-check-compat",le="@firebase/app-check",he="@firebase/auth",de="@firebase/auth-compat",ue="@firebase/crashlytics",fe="@firebase/database",pe="@firebase/data-connect",ge="@firebase/database-compat",me="@firebase/functions",be="@firebase/functions-compat",ve="@firebase/installations",_e="@firebase/installations-compat",ye="@firebase/messaging",Ee="@firebase/messaging-compat",we="@firebase/performance",Ce="@firebase/performance-compat",Ie="@firebase/remote-config",Se="@firebase/remote-config-compat",De="@firebase/storage",Ae="@firebase/storage-compat",Oe="@firebase/firestore",Le="@firebase/ai",Ne="@firebase/firestore-compat",Te="firebase",Be="[DEFAULT]",ke={[re]:"fire-core",[se]:"fire-core-compat",[ae]:"fire-analytics",[oe]:"fire-analytics-compat",[le]:"fire-app-check",[ce]:"fire-app-check-compat",[he]:"fire-auth",[de]:"fire-auth-compat",[ue]:"fire-cls",[fe]:"fire-rtdb",[pe]:"fire-data-connect",[ge]:"fire-rtdb-compat",[me]:"fire-fn",[be]:"fire-fn-compat",[ve]:"fire-iid",[_e]:"fire-iid-compat",[ye]:"fire-fcm",[Ee]:"fire-fcm-compat",[we]:"fire-perf",[Ce]:"fire-perf-compat",[Ie]:"fire-rc",[Se]:"fire-rc-compat",[De]:"fire-gcs",[Ae]:"fire-gcs-compat",[Oe]:"fire-fst",[Ne]:"fire-fst-compat",[Le]:"fire-vertex","fire-js":"fire-js",[Te]:"fire-js-all"},Re=new Map,Pe=new Map,Fe=new Map;function $e(e,t){try{e.container.addComponent(t)}catch(r){ie.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,r)}}function He(e,t){e.container.addOrOverwriteComponent(t)}function Me(e){const t=e.name;if(Fe.has(t))return ie.debug(`There were multiple attempts to register component ${t}.`),!1;Fe.set(t,e);for(const r of Re.values())$e(r,e);for(const r of Pe.values())$e(r,e);return!0}function ze(e,t){const r=e.container.getProvider("heartbeat").getImmediate({optional:!0});return r&&r.triggerHeartbeat(),e.container.getProvider(t)}function je(e){return void 0!==e.options}function xe(e){return!je(e)&&("authIdToken"in e||"appCheckToken"in e||"releaseOnDeref"in e||"automaticDataCollectionEnabled"in e)}const Ve=new _("app","Firebase",{"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."});let Ue=class{constructor(e,t,r){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new D("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ve.create("app-deleted",{appName:this._name})}};function We(e,t){const r=i(e.split(".")[1]);if(null===r)return void console.error(`FirebaseServerApp ${t} is invalid: second part could not be parsed.`);if(void 0===JSON.parse(r).exp)return void console.error(`FirebaseServerApp ${t} is invalid: expiration claim could not be parsed`);1e3*JSON.parse(r).exp-(new Date).getTime()<=0&&console.error(`FirebaseServerApp ${t} is invalid: the token has expired.`)}class Je extends Ue{constructor(e,t,r,n){const i=void 0===t.automaticDataCollectionEnabled||t.automaticDataCollectionEnabled,s={name:r,automaticDataCollectionEnabled:i};if(void 0!==e.apiKey)super(e,s,n);else{super(e.options,s,n)}this._serverConfig={automaticDataCollectionEnabled:i,...t},this._serverConfig.authIdToken&&We(this._serverConfig.authIdToken,"authIdToken"),this._serverConfig.appCheckToken&&We(this._serverConfig.appCheckToken,"appCheckToken"),this._finalizationRegistry=null,"undefined"!=typeof FinalizationRegistry&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,Xe(re,ne,"serverapp")}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,void 0!==e&&null!==this._finalizationRegistry&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){this.isDeleted||Ye(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw Ve.create("server-app-deleted")}}const Ge="13.5.1";function Ke(e,t={}){let r=e;if("object"!=typeof t){t={name:t}}const n={name:Be,automaticDataCollectionEnabled:!0,...t},i=n.name;if("string"!=typeof i||!i)throw Ve.create("bad-app-name",{appName:String(i)});if(r||(r=g()),!r)throw Ve.create("no-options");const s=Re.get(i);if(s){if(E(r,s.options)){if(E(n,s.config))return s;throw Ve.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(s.config),newValue:JSON.stringify(n)})}throw Ve.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(s.options),newValue:JSON.stringify(r)})}const o=new L(i);for(const c of Fe.values())o.addComponent(c);const a=new Ue(r,n,o);return Re.set(i,a),a}async function Ye(e){let t=!1;const r=e.name;if(Re.has(r))t=!0,Re.delete(r);else if(Pe.has(r)){e.decRefCount()<=0&&(Pe.delete(r),t=!0)}t&&(await Promise.all(e.container.getProviders().map(e=>e.delete())),e.isDeleted=!0)}function Xe(e,t,r){let n=ke[e]??e;r&&(n+=`-${r}`);const i=n.match(/\s|\//),s=t.match(/\s|\//);if(i||s){const e=[`Unable to register library "${n}" with version "${t}":`];return i&&e.push(`library name "${n}" contains illegal characters (whitespace or "/")`),i&&s&&e.push("and"),s&&e.push(`version name "${t}" contains illegal characters (whitespace or "/")`),void ie.warn(e.join(" "))}Me(new D(`${n}-version`,()=>({library:n,version:t}),"VERSION"))}function Ze(e,t){if(null!==e&&"function"!=typeof e)throw Ve.create("invalid-log-argument");!function(e,t){for(const r of B){let n=null;t&&t.level&&(n=R[t.level]),r.userLogHandler=null===e?null:(t,r,...i)=>{const s=i.map(e=>{if(null==e)return null;if("string"==typeof e)return e;if("number"==typeof e||"boolean"==typeof e)return e.toString();if(e instanceof Error)return e.message;try{return JSON.stringify(e)}catch(t){return null}}).filter(e=>e).join(" ");r>=(n??t.logLevel)&&e({level:k[r].toLowerCase(),message:s,args:i,type:t.name})}}}(e,t)}function qe(e){var t;t=e,B.forEach(e=>{e.setLogLevel(t)})}const Qe="firebase-heartbeat-store";let et=null;function tt(){return et||(et=function(e,t,{blocked:r,upgrade:n,blocking:i,terminated:s}={}){const o=indexedDB.open(e,t),a=Y(o);return n&&o.addEventListener("upgradeneeded",e=>{n(Y(o.result),e.oldVersion,e.newVersion,Y(o.transaction),e)}),r&&o.addEventListener("blocked",e=>r(e.oldVersion,e.newVersion,e)),a.then(e=>{s&&e.addEventListener("close",()=>s()),i&&e.addEventListener("versionchange",e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),a}("firebase-heartbeat-database",1,{upgrade:(e,t)=>{if(0===t)try{e.createObjectStore(Qe)}catch(r){console.warn(r)}}}).catch(e=>{throw Ve.create("idb-open",{originalErrorMessage:e.message})})),et}async function rt(e,t){try{const r=(await tt()).transaction(Qe,"readwrite"),n=r.objectStore(Qe);await n.put(t,nt(e)),await r.done}catch(r){if(r instanceof v)ie.warn(r.message);else{const e=Ve.create("idb-set",{originalErrorMessage:r?.message});ie.warn(e.message)}}}function nt(e){return`${e.name}!${e.options.appId}`}class it{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ot(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{const e=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),t=st();if(null==this._heartbeatsCache?.heartbeats&&(this._heartbeatsCache=await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats))return;if(this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>30){const e=function(e){if(0===e.length)return-1;let t=0,r=e[0].date;for(let n=1;n<e.length;n++)e[n].date<r&&(r=e[n].date,t=n);return t}(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){ie.warn(e)}}async getHeartbeatsHeader(){try{if(null===this._heartbeatsCache&&await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats||0===this._heartbeatsCache.heartbeats.length)return"";const e=st(),{heartbeatsToSend:t,unsentEntries:r}=function(e,t=1024){const r=[];let n=e.slice();for(const i of e){const e=r.find(e=>e.agent===i.agent);if(e){if(e.dates.push(i.date),at(r)>t){e.dates.pop();break}}else if(r.push({agent:i.agent,dates:[i.date]}),at(r)>t){r.pop();break}n=n.slice(1)}return{heartbeatsToSend:r,unsentEntries:n}}(this._heartbeatsCache.heartbeats),i=n(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return ie.warn(e),""}}}function st(){return(new Date).toISOString().substring(0,10)}class ot{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return!!function(){try{return"object"==typeof indexedDB}catch(e){return!1}}()&&new Promise((e,t)=>{try{let r=!0;const n="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(n);i.onsuccess=()=>{i.result.close(),r||self.indexedDB.deleteDatabase(n),e(!0)},i.onupgradeneeded=()=>{r=!1},i.onerror=()=>{t(i.error?.message||"")}}catch(r){t(r)}}).then(()=>!0).catch(()=>!1)}async read(){if(await this._canUseIndexedDBPromise){const e=await async function(e){try{const t=(await tt()).transaction(Qe),r=await t.objectStore(Qe).get(nt(e));return await t.done,r}catch(t){if(t instanceof v)ie.warn(t.message);else{const e=Ve.create("idb-get",{originalErrorMessage:t?.message});ie.warn(e.message)}}}(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return rt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return rt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}}function at(e){return n(JSON.stringify({version:2,heartbeats:e})).length}const ct="firebase-js-sdk-policy",lt=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let ht,dt=!1;function ut(e){if(!lt.some(t=>e.startsWith(t)&&(e.length===t.length||"?"===e.charAt(t.length))))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}var ft;ft="",Me(new D("platform-logger",e=>new te(e),"PRIVATE")),Me(new D("heartbeat",e=>new it(e),"PRIVATE")),Xe(re,ne,ft),Xe(re,ne,"esm2020"),Xe("fire-js","");var pt=Object.freeze({__proto__:null,FirebaseError:v,SDK_VERSION:Ge,_DEFAULT_ENTRY_NAME:Be,_addComponent:$e,_addOrOverwriteComponent:He,_apps:Re,_clearComponents:function(){Fe.clear()},_components:Fe,_getProvider:ze,_isFirebaseApp:je,_isFirebaseServerApp:function(e){return null!=e&&void 0!==e.settings},_isFirebaseServerAppSettings:xe,_registerComponent:Me,_removeServiceInstance:function(e,t,r=Be){ze(e,t).clearInstance(r)},_serverApps:Pe,_setTrustedScriptSrc:function(e,t){ut(t);const r=function(){if(void 0===ht){ht=null;const e="undefined"!=typeof window?window.trustedTypes:void 0;if(e?.createPolicy)try{ht=e.createPolicy(ct,{createScriptURL:ut})}catch{dt=!0}}return ht}();if(r)e.src=r.createScriptURL(t);else try{e.src=t}catch(n){throw dt&&ie.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${ct}" Trusted Types policy. To fix this, add "${ct}" to the trusted-types directive of the page's Content-Security-Policy.`),n}},deleteApp:Ye,getApp:function(e=Be){const t=Re.get(e);if(!t&&e===Be&&g())return Ke();if(!t)throw Ve.create("no-app",{appName:e});return t},getApps:function(){return Array.from(Re.values())},initializeApp:Ke,initializeServerApp:function(e,t={}){if(("undefined"!=typeof window||b())&&!b())throw Ve.create("invalid-server-app-environment");let r,n=t||{};if(e&&(je(e)?r=e.options:xe(e)?n=e:r=e),void 0===n.automaticDataCollectionEnabled&&(n.automaticDataCollectionEnabled=!0),r||(r=g()),!r)throw Ve.create("no-options");const i={...n,...r};if(void 0!==i.releaseOnDeref&&delete i.releaseOnDeref,void 0!==n.releaseOnDeref&&"undefined"==typeof FinalizationRegistry)throw Ve.create("finalization-registry-not-supported",{});const s=""+(o=JSON.stringify(i),[...o].reduce((e,t)=>Math.imul(31,e)+t.charCodeAt(0)|0,0));var o;const a=Pe.get(s);if(a)return a.incRefCount(n.releaseOnDeref),a;const c=new L(s);for(const h of Fe.values())c.addComponent(h);const l=new Je(r,n,s,c);return Pe.set(s,l),l},onLog:Ze,registerVersion:Xe,setLogLevel:qe});class gt{constructor(e,t){this._delegate=e,this.firebase=t,$e(e,new D("app-compat",()=>this,"PUBLIC")),this.container=e.container}get automaticDataCollectionEnabled(){return this._delegate.automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this._delegate.automaticDataCollectionEnabled=e}get name(){return this._delegate.name}get options(){return this._delegate.options}delete(){return new Promise(e=>{this._delegate.checkDestroyed(),e()}).then(()=>(this.firebase.INTERNAL.removeApp(this.name),Ye(this._delegate)))}_getService(e,t=Be){this._delegate.checkDestroyed();const r=this._delegate.container.getProvider(e);return r.isInitialized()||"EXPLICIT"!==r.getComponent()?.instantiationMode||r.initialize(),r.getImmediate({identifier:t})}_removeServiceInstance(e,t=Be){this._delegate.container.getProvider(e).clearInstance(t)}_addComponent(e){$e(this._delegate,e)}_addOrOverwriteComponent(e){He(this._delegate,e)}toJSON(){return{name:this.name,automaticDataCollectionEnabled:this.automaticDataCollectionEnabled,options:this.options}}}const mt=new _("app-compat","Firebase",{"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance."});const bt=function e(){const t=function(e){const t={},r={__esModule:!0,initializeApp:function(n,i={}){const s=Ke(n,i);if(y(t,s.name))return t[s.name];const o=new e(s,r);return t[s.name]=o,o},app:n,registerVersion:Xe,setLogLevel:qe,onLog:Ze,apps:null,SDK_VERSION:Ge,INTERNAL:{registerComponent:function(t){const i=t.name,o=i.replace("-compat","");if(Me(t)&&"PUBLIC"===t.type){const a=(e=n())=>{if("function"!=typeof e[o])throw mt.create("invalid-app-argument",{appName:i});return e[o]()};void 0!==t.serviceProps&&s(a,t.serviceProps),r[o]=a,e.prototype[o]=function(...e){return this._getService.bind(this,i).apply(this,t.multipleInstances?e:[])}}return"PUBLIC"===t.type?r[o]:null},removeApp:function(e){delete t[e]},useAsService:function(e,t){if("serverAuth"===t)return null;return t},modularAPIs:pt}};function n(e){if(!y(t,e=e||Be))throw mt.create("no-app",{appName:e});return t[e]}return r.default=r,Object.defineProperty(r,"apps",{get:function(){return Object.keys(t).map(e=>t[e])}}),n.App=e,r}(gt);return t.INTERNAL={...t.INTERNAL,createFirebaseNamespace:e,extendNamespace:function(e){s(t,e)},createSubscribe:C,ErrorFactory:_,deepExtend:s},t}(),vt=new H("@firebase/app-compat");try{const e=a();if(void 0!==e.firebase){vt.warn("\n      Warning: Firebase is already defined in the global scope. Please make sure\n      Firebase library is only loaded once.\n    ");const t=e.firebase.SDK_VERSION;t&&t.indexOf("LITE")>=0&&vt.warn("\n        Warning: You are trying to load Firebase while using Firebase Performance standalone script.\n        You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.\n        ")}}catch{}const _t=bt;!function(e){Xe("@firebase/app-compat","0.5.24",e)}();return _t.registerVersion("firebase","13.5.1","app-compat-cdn"),_t});
//# sourceMappingURL=firebase-app-compat.js.map
;
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(require("@firebase/app-compat"),require("@firebase/app")):"function"==typeof define&&define.amd?define(["@firebase/app-compat","@firebase/app"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).firebase,e.firebase.INTERNAL.modularAPIs)}(this,function(e,t){"use strict";try{(function(){const n="${JSCORE_VERSION}",i=function(e,t){if(!e)throw s(t)},s=function(e){return new Error("Firebase Database ("+n+") INTERNAL ASSERT FAILED: "+e)},r=function(e){const t=[];let n=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);s<128?t[n++]=s:s<2048?(t[n++]=s>>6|192,t[n++]=63&s|128):55296==(64512&s)&&i+1<e.length&&56320==(64512&e.charCodeAt(i+1))?(s=65536+((1023&s)<<10)+(1023&e.charCodeAt(++i)),t[n++]=s>>18|240,t[n++]=s>>12&63|128,t[n++]=s>>6&63|128,t[n++]=63&s|128):(t[n++]=s>>12|224,t[n++]=s>>6&63|128,t[n++]=63&s|128)}return t},o={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:"function"==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let s=0;s<e.length;s+=3){const t=e[s],r=s+1<e.length,o=r?e[s+1]:0,a=s+2<e.length,l=a?e[s+2]:0,h=t>>2,c=(3&t)<<4|o>>4;let u=(15&o)<<2|l>>6,d=63&l;a||(d=64,r||(u=64)),i.push(n[h],n[c],n[u],n[d])}return i.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(r(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):function(e){const t=[];let n=0,i=0;for(;n<e.length;){const s=e[n++];if(s<128)t[i++]=String.fromCharCode(s);else if(s>191&&s<224){const r=e[n++];t[i++]=String.fromCharCode((31&s)<<6|63&r)}else if(s>239&&s<365){const r=((7&s)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[i++]=String.fromCharCode(55296+(r>>10)),t[i++]=String.fromCharCode(56320+(1023&r))}else{const r=e[n++],o=e[n++];t[i++]=String.fromCharCode((15&s)<<12|(63&r)<<6|63&o)}}return t.join("")}(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let s=0;s<e.length;){const t=n[e.charAt(s++)],r=s<e.length?n[e.charAt(s)]:0;++s;const o=s<e.length?n[e.charAt(s)]:64;++s;const l=s<e.length?n[e.charAt(s)]:64;if(++s,null==t||null==r||null==o||null==l)throw new a;const h=t<<2|r>>4;if(i.push(h),64!==o){const e=r<<4&240|o>>2;if(i.push(e),64!==l){const e=o<<6&192|l;i.push(e)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};class a extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const l=function(e){const t=r(e);return o.encodeByteArray(t,!0)},h=function(e){return l(e).replace(/\./g,"")},c=function(e){try{return o.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function u(e){return d(void 0,e)}function d(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&_(n)&&(e[n]=d(e[n],t[n]));return e}function _(e){return"__proto__"!==e}class p{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),"function"==typeof e&&(this.promise.catch(()=>{}),1===e.length?e(t):e(t,n))}}}function f(){return"undefined"!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test("undefined"!=typeof navigator&&"string"==typeof navigator.userAgent?navigator.userAgent:"")}function g(e){return JSON.parse(e)}function m(e){return JSON.stringify(e)}const y=function(e){let t={},n={},i={},s="";try{const r=e.split(".");t=g(c(r[0])||""),n=g(c(r[1])||""),s=r[2],i=n.d||{},delete n.d}catch(r){}return{header:t,claims:n,data:i,signature:s}};function v(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function w(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function C(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function b(e,t,n){const i={};for(const s in e)Object.prototype.hasOwnProperty.call(e,s)&&(i[s]=t.call(n,e[s],s,e));return i}function I(e,t){if(e===t)return!0;const n=Object.keys(e),i=Object.keys(t);for(const s of n){if(!i.includes(s))return!1;const n=e[s],r=t[s];if(T(n)&&T(r)){if(!I(n,r))return!1}else if(n!==r)return!1}for(const s of i)if(!n.includes(s))return!1;return!0}function T(e){return null!==e&&"object"==typeof e}class E{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const n=this.W_;if("string"==typeof e)for(let c=0;c<16;c++)n[c]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let c=0;c<16;c++)n[c]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let c=16;c<80;c++){const e=n[c-3]^n[c-8]^n[c-14]^n[c-16];n[c]=4294967295&(e<<1|e>>>31)}let i,s,r=this.chain_[0],o=this.chain_[1],a=this.chain_[2],l=this.chain_[3],h=this.chain_[4];for(let c=0;c<80;c++){c<40?c<20?(i=l^o&(a^l),s=1518500249):(i=o^a^l,s=1859775393):c<60?(i=o&a|l&(o|a),s=2400959708):(i=o^a^l,s=3395469782);const e=(r<<5|r>>>27)+i+h+s+n[c]&4294967295;h=l,l=a,a=4294967295&(o<<30|o>>>2),o=r,r=e}this.chain_[0]=this.chain_[0]+r&4294967295,this.chain_[1]=this.chain_[1]+o&4294967295,this.chain_[2]=this.chain_[2]+a&4294967295,this.chain_[3]=this.chain_[3]+l&4294967295,this.chain_[4]=this.chain_[4]+h&4294967295}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let i=0;const s=this.buf_;let r=this.inbuf_;for(;i<t;){if(0===r)for(;i<=n;)this.compress_(e,i),i+=this.blockSize;if("string"==typeof e){for(;i<t;)if(s[r]=e.charCodeAt(i),++r,++i,r===this.blockSize){this.compress_(s),r=0;break}}else for(;i<t;)if(s[r]=e[i],++r,++i,r===this.blockSize){this.compress_(s),r=0;break}}this.inbuf_=r,this.total_+=t}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let i=0;i<5;i++)for(let t=24;t>=0;t-=8)e[n]=this.chain_[i]>>t&255,++n;return e}}const S=function(e,t,n,i){let s;if(i<t?s="at least "+t:i>n&&(s=0===n?"none":"no more than "+n),s){throw new Error(e+" failed: Was called with "+i+(1===i?" argument.":" arguments.")+" Expects "+s+".")}};function k(e,t){return`${e} failed: ${t} argument `}function P(e,t,n,i){if((!i||n)&&"function"!=typeof n)throw new Error(k(e,t)+"must be a valid function.")}function N(e,t,n,i){if(n&&("object"!=typeof n||null===n))throw new Error(k(e,t)+"must be a valid context object.")}const R=function(e){let t=0;for(let n=0;n<e.length;n++){const i=e.charCodeAt(n);i<128?t++:i<2048?t+=2:i>=55296&&i<=56319?(t+=4,n++):t+=3}return t};function x(e){return e&&e._delegate?e._delegate:e}function A(e){try{return(e.startsWith("http://")||e.startsWith("https://")?new URL(e).hostname:e).endsWith(".cloudworkstations.dev")}catch{return!1}}class D{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}const O="[DEFAULT]";class L{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const e=new p;if(this.instancesDeferred.set(t,e),this.isInitialized(t)||this.shouldAutoInitialize())try{const n=this.getOrInitializeService({instanceIdentifier:t});n&&e.resolve(n)}catch(n){}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(!this.isInitialized(t)&&!this.shouldAutoInitialize()){if(n)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(n)return null;throw i}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(function(e){return"EAGER"===e.instantiationMode}(e))try{this.getOrInitializeService({instanceIdentifier:O})}catch(t){}for(const[e,n]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:i});n.resolve(e)}catch(t){}}}}clearInstance(e=O){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return null!=this.component}isInitialized(e=O){return this.instances.has(e)}getOptions(e=O){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[s,r]of this.instancesDeferred.entries()){n===this.normalizeInstanceIdentifier(s)&&r.resolve(i)}return i}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(n)??new Set;i.add(e),this.onInitCallbacks.set(n,i);const s=this.instances.get(n);return s&&e(s,n),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const i of n)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:(i=e,i===O?void 0:i),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}var i;return n||null}normalizeInstanceIdentifier(e=O){return this.component?this.component.multipleInstances?e:O:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}class M{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new L(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}var F,q,W;!function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"}(F||(F={})),function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"}(q||(q={})),function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"}(W||(W={}));const U={debug:W.DEBUG,verbose:W.VERBOSE,info:W.INFO,warn:W.WARN,error:W.ERROR,silent:W.SILENT},B=W.INFO,V={[W.DEBUG]:"log",[W.VERBOSE]:"log",[W.INFO]:"info",[W.WARN]:"warn",[W.ERROR]:"error"},j=(e,t,...n)=>{if(t<e.logLevel)return;const i=(new Date).toISOString(),s=V[t];if(!s)throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`);console[s](`[${i}]  ${e.name}:`,...n)};class z{constructor(e){this.name=e,this._logLevel=B,this._logHandler=j,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in W))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel="string"==typeof e?U[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if("function"!=typeof e)throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,W.DEBUG,...e),this._logHandler(this,W.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,W.VERBOSE,...e),this._logHandler(this,W.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,W.INFO,...e),this._logHandler(this,W.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,W.WARN,...e),this._logHandler(this,W.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,W.ERROR,...e),this._logHandler(this,W.ERROR,...e)}}const H="@firebase/database",Q="1.1.8";let Y="";function K(e){Y=e}class ${constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){null==t?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),m(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return null==t?null:g(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}class G{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){null==t?delete this.cache_[e]:this.cache_[e]=t}get(e){return v(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}const J=function(e){try{if("undefined"!=typeof window&&void 0!==window[e]){const t=window[e];return t.setItem("firebase:sentinel","cache"),t.removeItem("firebase:sentinel"),new $(t)}}catch(t){}return new G},X=J("localStorage"),Z=J("sessionStorage"),ee=new z("@firebase/database"),te=function(){let e=1;return function(){return e++}}(),ne=function(e){const t=function(e){const t=[];let n=0;for(let s=0;s<e.length;s++){let r=e.charCodeAt(s);if(r>=55296&&r<=56319){const t=r-55296;s++,i(s<e.length,"Surrogate pair missing trail surrogate."),r=65536+(t<<10)+(e.charCodeAt(s)-56320)}r<128?t[n++]=r:r<2048?(t[n++]=r>>6|192,t[n++]=63&r|128):r<65536?(t[n++]=r>>12|224,t[n++]=r>>6&63|128,t[n++]=63&r|128):(t[n++]=r>>18|240,t[n++]=r>>12&63|128,t[n++]=r>>6&63|128,t[n++]=63&r|128)}return t}(e),n=new E;n.update(t);const s=n.digest();return o.encodeByteArray(s)},ie=function(...e){let t="";for(let n=0;n<e.length;n++){const i=e[n];Array.isArray(i)||i&&"object"==typeof i&&"number"==typeof i.length?t+=ie.apply(null,i):t+="object"==typeof i?m(i):i,t+=" "}return t};let se=null,re=!0;const oe=function(e,t){i(!t||!0===e||!1===e,"Can't turn on custom loggers persistently."),!0===e?(ee.logLevel=W.VERBOSE,se=ee.log.bind(ee),t&&Z.set("logging_enabled",!0)):"function"==typeof e?se=e:(se=null,Z.remove("logging_enabled"))},ae=function(...e){if(!0===re&&(re=!1,null===se&&!0===Z.get("logging_enabled")&&oe(!0)),se){const t=ie.apply(null,e);se(t)}},le=function(e){return function(...t){ae(e,...t)}},he=function(...e){const t="FIREBASE INTERNAL ERROR: "+ie(...e);ee.error(t)},ce=function(...e){const t=`FIREBASE FATAL ERROR: ${ie(...e)}`;throw ee.error(t),new Error(t)},ue=function(...e){const t="FIREBASE WARNING: "+ie(...e);ee.warn(t)},de=function(e){return"number"==typeof e&&(e!=e||e===Number.POSITIVE_INFINITY||e===Number.NEGATIVE_INFINITY)},_e="[MIN_NAME]",pe="[MAX_NAME]",fe=function(e,t){if(e===t)return 0;if(e===_e||t===pe)return-1;if(t===_e||e===pe)return 1;{const n=Ie(e),i=Ie(t);return null!==n?null!==i?n-i===0?e.length-t.length:n-i:-1:null!==i?1:e<t?-1:1}},ge=function(e,t){return e===t?0:e<t?-1:1},me=function(e,t){if(t&&e in t)return t[e];throw new Error("Missing required key ("+e+") in object: "+m(t))},ye=function(e){if("object"!=typeof e||null===e)return m(e);const t=[];for(const i in e)t.push(i);t.sort();let n="{";for(let i=0;i<t.length;i++)0!==i&&(n+=","),n+=m(t[i]),n+=":",n+=ye(e[t[i]]);return n+="}",n},ve=function(e,t){const n=e.length;if(n<=t)return[e];const i=[];for(let s=0;s<n;s+=t)s+t>n?i.push(e.substring(s,n)):i.push(e.substring(s,s+t));return i};function we(e,t){for(const n in e)e.hasOwnProperty(n)&&t(n,e[n])}const Ce=function(e){i(!de(e),"Invalid JSON number");const t=1023;let n,s,r,o,a;0===e?(s=0,r=0,n=1/e==-1/0?1:0):(n=e<0,(e=Math.abs(e))>=Math.pow(2,-1022)?(o=Math.min(Math.floor(Math.log(e)/Math.LN2),t),s=o+t,r=Math.round(e*Math.pow(2,52-o)-Math.pow(2,52))):(s=0,r=Math.round(e/Math.pow(2,-1074))));const l=[];for(a=52;a;a-=1)l.push(r%2?1:0),r=Math.floor(r/2);for(a=11;a;a-=1)l.push(s%2?1:0),s=Math.floor(s/2);l.push(n?1:0),l.reverse();const h=l.join("");let c="";for(a=0;a<64;a+=8){let e=parseInt(h.substr(a,8),2).toString(16);1===e.length&&(e="0"+e),c+=e}return c.toLowerCase()},be=new RegExp("^-?(0*)\\d{1,10}$"),Ie=function(e){if(be.test(e)){const t=Number(e);if(t>=-2147483648&&t<=2147483647)return t}return null},Te=function(e){try{e()}catch(t){setTimeout(()=>{const e=t.stack||"";throw ue("Exception was thrown by user callback.",e),t},Math.floor(0))}},Ee=function(e,t){const n=setTimeout(e,t);return"number"==typeof n&&"undefined"!=typeof Deno&&Deno.unrefTimer?Deno.unrefTimer(n):"object"==typeof n&&n.unref&&n.unref(),n};class Se{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,t._isFirebaseServerApp(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n?.getImmediate({optional:!0}),this.appCheck||n?.get().then(e=>this.appCheck=e)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,n)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){ue(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}class ke{constructor(e,t,n){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=n,this.auth_=null,this.auth_=n.getImmediate({optional:!0}),this.auth_||n.onInit(e=>this.auth_=e)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(e=>e&&"auth/token-not-initialized"===e.code?(ae("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(e)):new Promise((t,n)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',ue(e)}}class Pe{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Pe.OWNER="owner";const Ne=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Re="ac",xe="websocket",Ae="long_polling";class De{constructor(e,t,n,i,s=!1,r="",o=!1,a=!1,l=null){this.secure=t,this.namespace=n,this.webSocketOnly=i,this.nodeAdmin=s,this.persistenceKey=r,this.includeNamespaceInQueryParams=o,this.isUsingEmulator=a,this.emulatorOptions=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=X.get("host:"+e)||this._host}isCacheableHost(){return"s-"===this.internalHost.substr(0,2)}isCustomHost(){return"firebaseio.com"!==this._domain&&"firebaseio-demo.com"!==this._domain}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&X.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function Oe(e,t,n){let s;if(i("string"==typeof t,"typeof type must == string"),i("object"==typeof n,"typeof params must == object"),t===xe)s=(e.secure?"wss://":"ws://")+e.internalHost+"/.ws?";else{if(t!==Ae)throw new Error("Unknown connection type: "+t);s=(e.secure?"https://":"http://")+e.internalHost+"/.lp?"}(function(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams})(e)&&(n.ns=e.namespace);const r=[];return we(n,(e,t)=>{r.push(e+"="+t)}),s+r.join("&")}class Le{constructor(){this.counters_={}}incrementCounter(e,t=1){v(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return u(this.counters_)}}const Me={},Fe={};function qe(e){const t=e.toString();return Me[t]||(Me[t]=new Le),Me[t]}class We{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const e=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let t=0;t<e.length;++t)e[t]&&Te(()=>{this.onMessage_(e[t])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}const Ue="start";class Be{constructor(e,t,n,i,s,r,o){this.connId=e,this.repoInfo=t,this.applicationId=n,this.appCheckToken=i,this.authToken=s,this.transportSessionId=r,this.lastSessionId=o,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=le(e),this.stats_=qe(t),this.urlFn=e=>(this.appCheckToken&&(e[Re]=this.appCheckToken),Oe(t,Ae,e))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new We(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(3e4)),function(e){if("complete"===document.readyState)e();else{let t=!1;const n=function(){document.body?t||(t=!0,e()):setTimeout(n,Math.floor(10))};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{"complete"===document.readyState&&n()}),window.attachEvent("onload",n))}}(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Ve((...e)=>{const[t,n,i,s,r]=e;if(this.incrementIncomingBytes_(e),this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,t===Ue)this.id=n,this.password=i;else{if("close"!==t)throw new Error("Unrecognized command received: "+t);n?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(n,()=>{this.onClosed_()})):this.onClosed_()}},(...e)=>{const[t,n]=e;this.incrementIncomingBytes_(e),this.myPacketOrderer.handleResponse(t,n)},()=>{this.onClosed_()},this.urlFn);const e={};e[Ue]="t",e.ser=Math.floor(1e8*Math.random()),this.scriptTagHolder.uniqueCallbackIdentifier&&(e.cb=this.scriptTagHolder.uniqueCallbackIdentifier),e.v="5",this.transportSessionId&&(e.s=this.transportSessionId),this.lastSessionId&&(e.ls=this.lastSessionId),this.applicationId&&(e.p=this.applicationId),this.appCheckToken&&(e[Re]=this.appCheckToken),"undefined"!=typeof location&&location.hostname&&Ne.test(location.hostname)&&(e.r="f");const t=this.urlFn(e);this.log_("Connecting via long-poll to "+t),this.scriptTagHolder.addTag(t,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Be.forceAllow_=!0}static forceDisallow(){Be.forceDisallow_=!0}static isAvailable(){return!!Be.forceAllow_||!(Be.forceDisallow_||"undefined"==typeof document||null==document.createElement||"object"==typeof window&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href)||"object"==typeof Windows&&"object"==typeof Windows.UI)}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=m(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=l(t),i=ve(n,1840);for(let s=0;s<i.length;s++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[s]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const n={dframe:"t"};n.id=e,n.pw=t,this.myDisconnFrame.src=this.urlFn(n),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=m(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class Ve{constructor(e,t,n,i){this.onDisconnect=n,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(1e8*Math.random()),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=te(),window["pLPCommand"+this.uniqueCallbackIdentifier]=e,window["pRTLPCB"+this.uniqueCallbackIdentifier]=t,this.myIFrame=Ve.createIFrame_();let n="";if(this.myIFrame.src&&"javascript:"===this.myIFrame.src.substr(0,11)){n='<script>document.domain="'+document.domain+'";<\/script>'}const i="<html><body>"+n+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(i),this.myIFrame.doc.close()}catch(s){ae("frame writing exception"),s.stack&&ae(s.stack),ae(s)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",!document.body)throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";document.body.appendChild(e);try{e.contentWindow.document||ae("No IE domain setting required")}catch(t){const n=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+n+"';document.close();})())"}return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{null!==this.myIFrame&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e.id=this.myID,e.pw=this.myPW,e.ser=this.currentSerial;let t=this.urlFn(e),n="",i=0;for(;this.pendingSegs.length>0;){if(!(this.pendingSegs[0].d.length+30+n.length<=1870))break;{const e=this.pendingSegs.shift();n=n+"&seg"+i+"="+e.seg+"&ts"+i+"="+e.ts+"&d"+i+"="+e.d,i++}}return t+=n,this.addLongPollTag_(t,this.currentSerial),!0}return!1}enqueueSegment(e,t,n){this.pendingSegs.push({seg:e,ts:t,d:n}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const n=()=>{this.outstandingRequests.delete(t),this.newRequest_()},i=setTimeout(n,Math.floor(25e3));this.addTag(e,()=>{clearTimeout(i),n()})}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const n=this.myIFrame.doc.createElement("script");n.type="text/javascript",n.async=!0,n.src=e,n.onload=n.onreadystatechange=function(){const e=n.readyState;e&&"loaded"!==e&&"complete"!==e||(n.onload=n.onreadystatechange=null,n.parentNode&&n.parentNode.removeChild(n),t())},n.onerror=()=>{ae("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(n)}catch(n){}},Math.floor(1))}}let je=null;"undefined"!=typeof MozWebSocket?je=MozWebSocket:"undefined"!=typeof WebSocket&&(je=WebSocket);class ze{constructor(e,t,n,i,s,r,o){this.connId=e,this.applicationId=n,this.appCheckToken=i,this.authToken=s,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=le(this.connId),this.stats_=qe(t),this.connURL=ze.connectionURL_(t,r,o,i,n),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,n,i,s){const r={v:"5"};return"undefined"!=typeof location&&location.hostname&&Ne.test(location.hostname)&&(r.r="f"),t&&(r.s=t),n&&(r.ls=n),i&&(r[Re]=i),s&&(r.p=s),Oe(e,xe,r)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,X.set("previous_websocket_failure",!0);try{let e;this.mySock=new je(this.connURL,[],e)}catch(n){this.log_("Error instantiating WebSocket.");const e=n.message||n.data;return e&&this.log_(e),void this.onClosed_()}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=e=>{this.handleIncomingFrame(e)},this.mySock.onerror=e=>{this.log_("WebSocket error.  Closing connection.");const t=e.message||e.data;t&&this.log_(t),this.onClosed_()}}start(){}static forceDisallow(){ze.forceDisallow_=!0}static isAvailable(){let e=!1;if("undefined"!=typeof navigator&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,n=navigator.userAgent.match(t);n&&n.length>1&&parseFloat(n[1])<4.4&&(e=!0)}return!e&&null!==je&&!ze.forceDisallow_}static previouslyFailed(){return X.isInMemoryStorage||!0===X.get("previous_websocket_failure")}markConnectionHealthy(){X.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const e=this.frames.join("");this.frames=null;const t=g(e);this.onMessage(t)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(i(null===this.frames,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(null===this.mySock)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),null!==this.frames)this.appendFrame_(t);else{const e=this.extractFrameCount_(t);null!==e&&this.appendFrame_(e)}}send(e){this.resetKeepAlive();const t=m(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const n=ve(t,16384);n.length>1&&this.sendString_(String(n.length));for(let i=0;i<n.length;i++)this.sendString_(n[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(45e3))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}ze.responsesRequiredToBeHealthy=2,ze.healthyTimeout=3e4;class He{static get ALL_TRANSPORTS(){return[Be,ze]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=ze&&ze.isAvailable();let n=t&&!ze.previouslyFailed();if(e.webSocketOnly&&(t||ue("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),n=!0),n)this.transports_=[ze];else{const e=this.transports_=[];for(const t of He.ALL_TRANSPORTS)t&&t.isAvailable()&&e.push(t);He.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}He.globalTransportInitialized_=!1;class Qe{constructor(e,t,n,i,s,r,o,a,l,h){this.id=e,this.repoInfo_=t,this.applicationId_=n,this.appCheckToken_=i,this.authToken_=s,this.onMessage_=r,this.onReady_=o,this.onDisconnect_=a,this.onKill_=l,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=le("c:"+this.id+":"),this.transportManager_=new He(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),n=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,n)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Ee(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>102400?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>10240?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{2!==this.state_&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if("t"in e){const t=e.t;"a"===t?this.upgradeIfSecondaryHealthy_():"r"===t?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),this.tx_!==this.secondaryConn_&&this.rx_!==this.secondaryConn_||this.close()):"o"===t&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=me("t",e),n=me("d",e);if("c"===t)this.onSecondaryControl_(n);else{if("d"!==t)throw new Error("Unknown protocol layer: "+t);this.pendingDataMessages.push(n)}}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:"p",d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:"a",d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:"n",d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=me("t",e),n=me("d",e);"c"===t?this.onControl_(n):"d"===t&&this.onDataMessage_(n)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=me("t",e);if("d"in e){const n=e.d;if("h"===t){const e={...n};this.repoInfo_.isUsingEmulator&&(e.h=this.repoInfo_.host),this.onHandshake_(e)}else if("n"===t){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let e=0;e<this.pendingDataMessages.length;++e)this.onDataMessage_(this.pendingDataMessages[e]);this.pendingDataMessages=[],this.tryCleanupConnection()}else"s"===t?this.onConnectionShutdown_(n):"r"===t?this.onReset_(n):"e"===t?he("Server Error: "+n):"o"===t?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):he("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,n=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,0===this.state_&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),"5"!==n&&ue("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),n=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,n),Ee(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(6e4))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,1===this.state_?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),0===this.primaryResponsesRequired_?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ee(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(5e3))}sendPingOnPrimaryIfNecessary_(){this.isHealthy_||1!==this.state_||(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:"p",d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,this.tx_!==e&&this.rx_!==e||this.close()}onConnectionLost_(e){this.conn_=null,e||0!==this.state_?1===this.state_&&this.log_("Realtime connection lost."):(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(X.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(1!==this.state_)throw"Connection is not connected";this.tx_.send(e)}close(){2!==this.state_&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}class Ye{put(e,t,n,i){}merge(e,t,n,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,n){}onDisconnectMerge(e,t,n){}onDisconnectCancel(e,t){}reportStats(e){}}class Ke{constructor(e){this.allowedEvents_=e,this.listeners_={},i(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const n=[...this.listeners_[e]];for(let e=0;e<n.length;e++)n[e].callback.apply(n[e].context,t)}}on(e,t,n){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:n});const i=this.getInitialEvent(e);i&&t.apply(n,i)}off(e,t,n){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let s=0;s<i.length;s++)if(i[s].callback===t&&(!n||n===i[s].context))return void i.splice(s,1)}validateEventType_(e){i(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}class $e extends Ke{static getInstance(){return new $e}constructor(){super(["online"]),this.online_=!0,"undefined"==typeof window||void 0===window.addEventListener||f()||(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return i("online"===e,"Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}class Ge{constructor(e,t){if(void 0===t){this.pieces_=e.split("/");let t=0;for(let e=0;e<this.pieces_.length;e++)this.pieces_[e].length>0&&(this.pieces_[t]=this.pieces_[e],t++);this.pieces_.length=t,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)""!==this.pieces_[t]&&(e+="/"+this.pieces_[t]);return e||"/"}}function Je(){return new Ge("")}function Xe(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function Ze(e){return e.pieces_.length-e.pieceNum_}function et(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new Ge(e.pieces_,t)}function tt(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function nt(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function it(e){if(e.pieceNum_>=e.pieces_.length)return null;const t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new Ge(t,0)}function st(e,t){const n=[];for(let i=e.pieceNum_;i<e.pieces_.length;i++)n.push(e.pieces_[i]);if(t instanceof Ge)for(let i=t.pieceNum_;i<t.pieces_.length;i++)n.push(t.pieces_[i]);else{const e=t.split("/");for(let t=0;t<e.length;t++)e[t].length>0&&n.push(e[t])}return new Ge(n,0)}function rt(e){return e.pieceNum_>=e.pieces_.length}function ot(e,t){const n=Xe(e),i=Xe(t);if(null===n)return t;if(n===i)return ot(et(e),et(t));throw new Error("INTERNAL ERROR: innerPath ("+t+") is not within outerPath ("+e+")")}function at(e,t){const n=nt(e,0),i=nt(t,0);for(let s=0;s<n.length&&s<i.length;s++){const e=fe(n[s],i[s]);if(0!==e)return e}return n.length===i.length?0:n.length<i.length?-1:1}function lt(e,t){if(Ze(e)!==Ze(t))return!1;for(let n=e.pieceNum_,i=t.pieceNum_;n<=e.pieces_.length;n++,i++)if(e.pieces_[n]!==t.pieces_[i])return!1;return!0}function ht(e,t){let n=e.pieceNum_,i=t.pieceNum_;if(Ze(e)>Ze(t))return!1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[i])return!1;++n,++i}return!0}class ct{constructor(e,t){this.errorPrefix_=t,this.parts_=nt(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let n=0;n<this.parts_.length;n++)this.byteLength_+=R(this.parts_[n]);ut(this)}}function ut(e){if(e.byteLength_>768)throw new Error(e.errorPrefix_+"has a key path longer than 768 bytes ("+e.byteLength_+").");if(e.parts_.length>32)throw new Error(e.errorPrefix_+"path specified exceeds the maximum depth that can be written (32) or object contains a cycle "+dt(e))}function dt(e){return 0===e.parts_.length?"":"in property '"+e.parts_.join(".")+"'"}class _t extends Ke{static getInstance(){return new _t}constructor(){let e,t;super(["visible"]),"undefined"!=typeof document&&void 0!==document.addEventListener&&(void 0!==document.hidden?(t="visibilitychange",e="hidden"):void 0!==document.mozHidden?(t="mozvisibilitychange",e="mozHidden"):void 0!==document.msHidden?(t="msvisibilitychange",e="msHidden"):void 0!==document.webkitHidden&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger("visible",t))},!1)}getInitialEvent(e){return i("visible"===e,"Unknown event type: "+e),[this.visible_]}}const pt=1e3;class ft extends Ye{constructor(e,t,n,i,s,r,o,a){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=n,this.onConnectStatus_=i,this.onServerInfoUpdate_=s,this.authTokenProvider_=r,this.appCheckTokenProvider_=o,this.authOverride_=a,this.id=ft.nextPersistentConnectionId_++,this.log_=le("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=pt,this.maxReconnectDelay_=3e5,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,a)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");_t.getInstance().on("visible",this.onVisible_,this),-1===e.host.indexOf("fblocal")&&$e.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,n){const s=++this.requestNumber_,r={r:s,a:e,b:t};this.log_(m(r)),i(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),n&&(this.requestCBHash_[s]=n)}get(e){this.initConnection_();const t=new p,n={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:e=>{const n=e.d;"ok"===e.s?t.resolve(n):t.reject(n)}};this.outstandingGets_.push(n),this.outstandingGetCount_++;const i=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(i),t.promise}listen(e,t,n,s){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),i(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),i(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:s,hashFn:t,query:e,tag:n};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,n=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,0===this.outstandingGetCount_&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(n)})}sendListen_(e){const t=e.query,n=t._path.toString(),i=t._queryIdentifier;this.log_("Listen on "+n+" for "+i);const s={p:n};e.tag&&(s.q=t._queryObject,s.t=e.tag),s.h=e.hashFn(),this.sendRequest("q",s,s=>{const r=s.d,o=s.s;ft.warnOnListenWarnings_(r,t);(this.listens.get(n)&&this.listens.get(n).get(i))===e&&(this.log_("listen response",s),"ok"!==o&&this.removeListen_(n,i),e.onComplete&&e.onComplete(o,r))})}static warnOnListenWarnings_(e,t){if(e&&"object"==typeof e&&v(e,"w")){const n=w(e,"w");if(Array.isArray(n)&&~n.indexOf("no_index")){const e='".indexOn": "'+t._queryParams.getIndex().toString()+'"',n=t._path.toString();ue(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${e} at ${n} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&40===e.length||function(e){const t=y(e).claims;return"object"==typeof t&&!0===t.admin}(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=3e4)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=function(e){const t=y(e).claims;return!!t&&"object"==typeof t&&t.hasOwnProperty("iat")}(e)?"auth":"gauth",n={cred:e};null===this.authOverride_?n.noauth=!0:"object"==typeof this.authOverride_&&(n.authvar=this.authOverride_),this.sendRequest(t,n,t=>{const n=t.s,i=t.d||"error";this.authToken_===e&&("ok"===n?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(n,i))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,n=e.d||"error";"ok"===t?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,n)})}unlisten(e,t){const n=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+n+" "+s),i(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query");this.removeListen_(n,s)&&this.connected_&&this.sendUnlisten_(n,s,e._queryObject,t)}sendUnlisten_(e,t,n,i){this.log_("Unlisten on "+e+" for "+t);const s={p:e};i&&(s.q=n,s.t=i),this.sendRequest("n",s)}onDisconnectPut(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:n})}onDisconnectMerge(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:n})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,n,i){const s={p:t,d:n};this.log_("onDisconnect "+e,s),this.sendRequest(e,s,e=>{i&&setTimeout(()=>{i(e.s,e.d)},Math.floor(0))})}put(e,t,n,i){this.putInternal("p",e,t,n,i)}merge(e,t,n,i){this.putInternal("m",e,t,n,i)}putInternal(e,t,n,i,s){this.initConnection_();const r={p:t,d:n};void 0!==s&&(r.h=s),this.outstandingPuts_.push({action:e,request:r,onComplete:i}),this.outstandingPutCount_++;const o=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(o):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,n=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,n,n=>{this.log_(t+" response",n),delete this.outstandingPuts_[e],this.outstandingPutCount_--,0===this.outstandingPutCount_&&(this.outstandingPuts_=[]),i&&i(n.s,n.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,e=>{if("ok"!==e.s){const t=e.d;this.log_("reportStats","Error sending stats: "+t)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+m(e));const t=e.r,n=this.requestCBHash_[t];n&&(delete this.requestCBHash_[t],n(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),"d"===e?this.onDataUpdate_(t.p,t.d,!1,t.t):"m"===e?this.onDataUpdate_(t.p,t.d,!0,t.t):"c"===e?this.onListenRevoked_(t.p,t.q):"ac"===e?this.onAuthRevoked_(t.s,t.d):"apc"===e?this.onAppCheckRevoked_(t.s,t.d):"sd"===e?this.onSecurityDebugPacket_(t):he("Unrecognized action received from server: "+m(e)+"\nAre you using the latest client?")}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=(new Date).getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){i(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=pt,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=pt,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){if(this.visible_){if(this.lastConnectionEstablishedTime_){(new Date).getTime()-this.lastConnectionEstablishedTime_>3e4&&(this.reconnectDelay_=pt),this.lastConnectionEstablishedTime_=null}}else this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=(new Date).getTime();const e=Math.max(0,(new Date).getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,1.3*this.reconnectDelay_)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=(new Date).getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),n=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+ft.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,n())},h=function(e){i(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(e)};this.realtime_={close:l,sendRequest:h};const c=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[i,l]=await Promise.all([this.authTokenProvider_.getToken(c),this.appCheckTokenProvider_.getToken(c)]);o?ae("getToken() completed but was canceled"):(ae("getToken() completed. Creating connection."),this.authToken_=i&&i.accessToken,this.appCheckToken_=l&&l.token,a=new Qe(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,n,e=>{ue(e+" ("+this.repoInfo_.toString()+")"),this.interrupt("server_kill")},r))}catch(he){this.log_("Failed to get token: "+he),o||(this.repoInfo_.nodeAdmin&&ue(he),l())}}}interrupt(e){ae("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){ae("Resuming connection for reason: "+e),delete this.interruptReasons_[e],C(this.interruptReasons_)&&(this.reconnectDelay_=pt,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-(new Date).getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}0===this.outstandingPutCount_&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let n;n=t?t.map(e=>ye(e)).join("$"):"default";const i=this.removeListen_(e,n);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,t){const n=new Ge(e).toString();let i;if(this.listens.has(n)){const e=this.listens.get(n);i=e.get(t),e.delete(t),0===e.size&&this.listens.delete(n)}else i=void 0;return i}onAuthRevoked_(e,t){ae("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=3&&(this.reconnectDelay_=3e4,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){ae("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,"invalid_token"!==e&&"permission_denied"!==e||(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=3&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace("\n","\nFIREBASE: "))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};e["sdk.js."+Y.replace(/\./g,"-")]=1,f()?e["framework.cordova"]=1:"object"==typeof navigator&&"ReactNative"===navigator.product&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=$e.getInstance().currentlyOnline();return C(this.interruptReasons_)&&e}}ft.nextPersistentConnectionId_=0,ft.nextConnectionId_=0;class gt{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new gt(e,t)}}class mt{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const n=new gt(_e,e),i=new gt(_e,t);return 0!==this.compare(n,i)}minPost(){return gt.MIN}}let yt;class vt extends mt{static get __EMPTY_NODE(){return yt}static set __EMPTY_NODE(e){yt=e}compare(e,t){return fe(e.name,t.name)}isDefinedOn(e){throw s("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return gt.MIN}maxPost(){return new gt(pe,yt)}makePost(e,t){return i("string"==typeof e,"KeyIndex indexValue must always be a string."),new gt(e,yt)}toString(){return".key"}}const wt=new vt;class Ct{constructor(e,t,n,i,s=null){this.isReverse_=i,this.resultGenerator_=s,this.nodeStack_=[];let r=1;for(;!e.isEmpty();)if(r=t?n(e.key,t):1,i&&(r*=-1),r<0)e=this.isReverse_?e.left:e.right;else{if(0===r){this.nodeStack_.push(e);break}this.nodeStack_.push(e),e=this.isReverse_?e.right:e.left}}getNext(){if(0===this.nodeStack_.length)return null;let e,t=this.nodeStack_.pop();if(e=this.resultGenerator_?this.resultGenerator_(t.key,t.value):{key:t.key,value:t.value},this.isReverse_)for(t=t.left;!t.isEmpty();)this.nodeStack_.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack_.push(t),t=t.left;return e}hasNext(){return this.nodeStack_.length>0}peek(){if(0===this.nodeStack_.length)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class bt{constructor(e,t,n,i,s){this.key=e,this.value=t,this.color=null!=n?n:bt.RED,this.left=null!=i?i:It.EMPTY_NODE,this.right=null!=s?s:It.EMPTY_NODE}copy(e,t,n,i,s){return new bt(null!=e?e:this.key,null!=t?t:this.value,null!=n?n:this.color,null!=i?i:this.left,null!=s?s:this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let i=this;const s=n(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,n),null):0===s?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,n)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return It.EMPTY_NODE;let e=this;return e.left.isRed_()||e.left.left.isRed_()||(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let n,i;if(n=this,t(e,n.key)<0)n.left.isEmpty()||n.left.isRed_()||n.left.left.isRed_()||(n=n.moveRedLeft_()),n=n.copy(null,null,null,n.left.remove(e,t),null);else{if(n.left.isRed_()&&(n=n.rotateRight_()),n.right.isEmpty()||n.right.isRed_()||n.right.left.isRed_()||(n=n.moveRedRight_()),0===t(e,n.key)){if(n.right.isEmpty())return It.EMPTY_NODE;i=n.right.min_(),n=n.copy(i.key,i.value,null,null,n.right.removeMin_())}n=n.copy(null,null,null,null,n.right.remove(e,t))}return n.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,bt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,bt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}bt.RED=!0,bt.BLACK=!1;class It{constructor(e,t=It.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new It(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,bt.BLACK,null,null))}remove(e){return new It(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,bt.BLACK,null,null))}get(e){let t,n=this.root_;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t)return n.value;t<0?n=n.left:t>0&&(n=n.right)}return null}getPredecessorKey(e){let t,n=this.root_,i=null;for(;!n.isEmpty();){if(t=this.comparator_(e,n.key),0===t){if(n.left.isEmpty())return i?i.key:null;for(n=n.left;!n.right.isEmpty();)n=n.right;return n.key}t<0?n=n.left:t>0&&(i=n,n=n.right)}throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Ct(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new Ct(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new Ct(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new Ct(this.root_,null,this.comparator_,!0,e)}}function Tt(e,t){return fe(e.name,t.name)}function Et(e,t){return fe(e,t)}let St;It.EMPTY_NODE=new class{copy(e,t,n,i,s){return this}insert(e,t,n){return new bt(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}};const kt=function(e){return"number"==typeof e?"number:"+Ce(e):"string:"+e},Pt=function(e){if(e.isLeafNode()){const t=e.val();i("string"==typeof t||"number"==typeof t||"object"==typeof t&&v(t,".sv"),"Priority must be a string or number.")}else i(e===St||e.isEmpty(),"priority of unexpected type.");i(e===St||e.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};let Nt,Rt,xt;class At{static set __childrenNodeConstructor(e){Nt=e}static get __childrenNodeConstructor(){return Nt}constructor(e,t=At.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,i(void 0!==this.value_&&null!==this.value_,"LeafNode shouldn't be created with null/undefined value."),Pt(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new At(this.value_,e)}getImmediateChild(e){return".priority"===e?this.priorityNode_:At.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return rt(e)?this:".priority"===Xe(e)?this.priorityNode_:At.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return".priority"===e?this.updatePriority(t):t.isEmpty()&&".priority"!==e?this:At.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const n=Xe(e);return null===n?t:t.isEmpty()&&".priority"!==n?this:(i(".priority"!==n||1===Ze(e),".priority must be the last token in a path"),this.updateImmediateChild(n,At.__childrenNodeConstructor.EMPTY_NODE.updateChild(et(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(null===this.lazyHash_){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+kt(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",e+="number"===t?Ce(this.value_):this.value_,this.lazyHash_=ne(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===At.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof At.__childrenNodeConstructor?-1:(i(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,n=typeof this.value_,s=At.VALUE_TYPE_ORDER.indexOf(t),r=At.VALUE_TYPE_ORDER.indexOf(n);return i(s>=0,"Unknown leaf type: "+t),i(r>=0,"Unknown leaf type: "+n),s===r?"object"===n?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}return!1}}At.VALUE_TYPE_ORDER=["object","boolean","number","string"];const Dt=new class extends mt{compare(e,t){const n=e.node.getPriority(),i=t.node.getPriority(),s=n.compareTo(i);return 0===s?fe(e.name,t.name):s}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return gt.MIN}maxPost(){return new gt(pe,new At("[PRIORITY-POST]",xt))}makePost(e,t){const n=Rt(e);return new gt(t,new At("[PRIORITY-POST]",n))}toString(){return".priority"}},Ot=Math.log(2);class Lt{constructor(e){var t;this.count=(t=e+1,parseInt(Math.log(t)/Ot,10)),this.current_=this.count-1;const n=(i=this.count,parseInt(Array(i+1).join("1"),2));var i;this.bits_=e+1&n}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Mt=function(e,t,n,i){e.sort(t);const s=function(t,i){const r=i-t;let o,a;if(0===r)return null;if(1===r)return o=e[t],a=n?n(o):o,new bt(a,o.node,bt.BLACK,null,null);{const l=parseInt(r/2,10)+t,h=s(t,l),c=s(l+1,i);return o=e[l],a=n?n(o):o,new bt(a,o.node,bt.BLACK,h,c)}},r=function(t){let i=null,r=null,o=e.length;const a=function(t,i){const r=o-t,a=o;o-=t;const h=s(r+1,a),c=e[r],u=n?n(c):c;l(new bt(u,c.node,i,null,h))},l=function(e){i?(i.left=e,i=e):(r=e,i=e)};for(let e=0;e<t.count;++e){const n=t.nextBitIsOne(),i=Math.pow(2,t.count-(e+1));n?a(i,bt.BLACK):(a(i,bt.BLACK),a(i,bt.RED))}return r}(new Lt(e.length));return new It(i||t,r)};let Ft;const qt={};class Wt{static get Default(){return i(qt&&Dt,"ChildrenNode.ts has not been loaded"),Ft=Ft||new Wt({".priority":qt},{".priority":Dt}),Ft}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=w(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof It?t:null}hasIndex(e){return v(this.indexSet_,e.toString())}addIndex(e,t){i(e!==wt,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const n=[];let s=!1;const r=t.getIterator(gt.Wrap);let o,a=r.getNext();for(;a;)s=s||e.isDefinedOn(a.node),n.push(a),a=r.getNext();o=s?Mt(n,e.getCompare()):qt;const l=e.toString(),h={...this.indexSet_};h[l]=e;const c={...this.indexes_};return c[l]=o,new Wt(c,h)}addToIndexes(e,t){const n=b(this.indexes_,(n,s)=>{const r=w(this.indexSet_,s);if(i(r,"Missing index implementation for "+s),n===qt){if(r.isDefinedOn(e.node)){const n=[],i=t.getIterator(gt.Wrap);let s=i.getNext();for(;s;)s.name!==e.name&&n.push(s),s=i.getNext();return n.push(e),Mt(n,r.getCompare())}return qt}{const i=t.get(e.name);let s=n;return i&&(s=s.remove(new gt(e.name,i))),s.insert(e,e.node)}});return new Wt(n,this.indexSet_)}removeFromIndexes(e,t){const n=b(this.indexes_,n=>{if(n===qt)return n;{const i=t.get(e.name);return i?n.remove(new gt(e.name,i)):n}});return new Wt(n,this.indexSet_)}}let Ut;class Bt{static get EMPTY_NODE(){return Ut||(Ut=new Bt(new It(Et),null,Wt.Default))}constructor(e,t,n){this.children_=e,this.priorityNode_=t,this.indexMap_=n,this.lazyHash_=null,this.priorityNode_&&Pt(this.priorityNode_),this.children_.isEmpty()&&i(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Ut}updatePriority(e){return this.children_.isEmpty()?this:new Bt(this.children_,e,this.indexMap_)}getImmediateChild(e){if(".priority"===e)return this.getPriority();{const t=this.children_.get(e);return null===t?Ut:t}}getChild(e){const t=Xe(e);return null===t?this:this.getImmediateChild(t).getChild(et(e))}hasChild(e){return null!==this.children_.get(e)}updateImmediateChild(e,t){if(i(t,"We should always be passing snapshot nodes"),".priority"===e)return this.updatePriority(t);{const n=new gt(e,t);let i,s;t.isEmpty()?(i=this.children_.remove(e),s=this.indexMap_.removeFromIndexes(n,this.children_)):(i=this.children_.insert(e,t),s=this.indexMap_.addToIndexes(n,this.children_));const r=i.isEmpty()?Ut:this.priorityNode_;return new Bt(i,r,s)}}updateChild(e,t){const n=Xe(e);if(null===n)return t;{i(".priority"!==Xe(e)||1===Ze(e),".priority must be the last token in a path");const s=this.getImmediateChild(n).updateChild(et(e),t);return this.updateImmediateChild(n,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let n=0,i=0,s=!0;if(this.forEachChild(Dt,(r,o)=>{t[r]=o.val(e),n++,s&&Bt.INTEGER_REGEXP_.test(r)?i=Math.max(i,Number(r)):s=!1}),!e&&s&&i<2*n){const e=[];for(const n in t)e[n]=t[n];return e}return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(null===this.lazyHash_){let e="";this.getPriority().isEmpty()||(e+="priority:"+kt(this.getPriority().val())+":"),this.forEachChild(Dt,(t,n)=>{const i=n.hash();""!==i&&(e+=":"+t+":"+i)}),this.lazyHash_=""===e?"":ne(e)}return this.lazyHash_}getPredecessorChildName(e,t,n){const i=this.resolveIndex_(n);if(i){const n=i.getPredecessorKey(new gt(e,t));return n?n.name:null}return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.minKey();return e&&e.name}return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new gt(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const e=t.maxKey();return e&&e.name}return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new gt(t,this.children_.get(t)):null}forEachChild(e,t){const n=this.resolveIndex_(e);return n?n.inorderTraversal(e=>t(e.name,e.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getIteratorFrom(e,e=>e);{const n=this.children_.getIteratorFrom(e.name,gt.Wrap);let i=n.peek();for(;null!=i&&t.compare(i,e)<0;)n.getNext(),i=n.peek();return n}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const n=this.resolveIndex_(t);if(n)return n.getReverseIteratorFrom(e,e=>e);{const n=this.children_.getReverseIteratorFrom(e.name,gt.Wrap);let i=n.peek();for(;null!=i&&t.compare(i,e)>0;)n.getNext(),i=n.peek();return n}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Vt?-1:0}withIndex(e){if(e===wt||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new Bt(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===wt||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority())){if(this.children_.count()===t.children_.count()){const e=this.getIterator(Dt),n=t.getIterator(Dt);let i=e.getNext(),s=n.getNext();for(;i&&s;){if(i.name!==s.name||!i.node.equals(s.node))return!1;i=e.getNext(),s=n.getNext()}return null===i&&null===s}return!1}return!1}}resolveIndex_(e){return e===wt?null:this.indexMap_.get(e.toString())}}Bt.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;const Vt=new class extends Bt{constructor(){super(new It(Et),Bt.EMPTY_NODE,Wt.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return Bt.EMPTY_NODE}isEmpty(){return!1}};Object.defineProperties(gt,{MIN:{value:new gt(_e,Bt.EMPTY_NODE)},MAX:{value:new gt(pe,Vt)}}),vt.__EMPTY_NODE=Bt.EMPTY_NODE,At.__childrenNodeConstructor=Bt,St=Vt,function(e){xt=e}(Vt);function jt(e,t=null){if(null===e)return Bt.EMPTY_NODE;if("object"==typeof e&&".priority"in e&&(t=e[".priority"]),i(null===t||"string"==typeof t||"number"==typeof t||"object"==typeof t&&".sv"in t,"Invalid priority type found: "+typeof t),"object"==typeof e&&".value"in e&&null!==e[".value"]&&(e=e[".value"]),"object"!=typeof e||".sv"in e){return new At(e,jt(t))}if(e instanceof Array){let n=Bt.EMPTY_NODE;return we(e,(t,i)=>{if(v(e,t)&&"."!==t.substring(0,1)){const e=jt(i);!e.isLeafNode()&&e.isEmpty()||(n=n.updateImmediateChild(t,e))}}),n.updatePriority(jt(t))}{const n=[];let i=!1;if(we(e,(e,t)=>{if("."!==e.substring(0,1)){const s=jt(t);s.isEmpty()||(i=i||!s.getPriority().isEmpty(),n.push(new gt(e,s)))}}),0===n.length)return Bt.EMPTY_NODE;const s=Mt(n,Tt,e=>e.name,Et);if(i){const e=Mt(n,Dt.getCompare());return new Bt(s,jt(t),new Wt({".priority":e},{".priority":Dt}))}return new Bt(s,jt(t),Wt.Default)}}!function(e){Rt=e}(jt);class zt extends mt{constructor(e){super(),this.indexPath_=e,i(!rt(e)&&".priority"!==Xe(e),"Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const n=this.extractChild(e.node),i=this.extractChild(t.node),s=n.compareTo(i);return 0===s?fe(e.name,t.name):s}makePost(e,t){const n=jt(e),i=Bt.EMPTY_NODE.updateChild(this.indexPath_,n);return new gt(t,i)}maxPost(){const e=Bt.EMPTY_NODE.updateChild(this.indexPath_,Vt);return new gt(pe,e)}toString(){return nt(this.indexPath_,0).join("/")}}const Ht=new class extends mt{compare(e,t){const n=e.node.compareTo(t.node);return 0===n?fe(e.name,t.name):n}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return gt.MIN}maxPost(){return gt.MAX}makePost(e,t){const n=jt(e);return new gt(t,n)}toString(){return".value"}};function Qt(e){return{type:"value",snapshotNode:e}}function Yt(e,t){return{type:"child_added",snapshotNode:t,childName:e}}function Kt(e,t){return{type:"child_removed",snapshotNode:t,childName:e}}function $t(e,t,n){return{type:"child_changed",snapshotNode:t,childName:e,oldSnap:n}}class Gt{constructor(e){this.index_=e}updateChild(e,t,n,s,r,o){i(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(t);return a.getChild(s).equals(n.getChild(s))&&a.isEmpty()===n.isEmpty()?e:(null!=o&&(n.isEmpty()?e.hasChild(t)?o.trackChildChange(Kt(t,a)):i(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Yt(t,n)):o.trackChildChange($t(t,n,a))),e.isLeafNode()&&n.isEmpty()?e:e.updateImmediateChild(t,n).withIndex(this.index_))}updateFullNode(e,t,n){return null!=n&&(e.isLeafNode()||e.forEachChild(Dt,(e,i)=>{t.hasChild(e)||n.trackChildChange(Kt(e,i))}),t.isLeafNode()||t.forEachChild(Dt,(t,i)=>{if(e.hasChild(t)){const s=e.getImmediateChild(t);s.equals(i)||n.trackChildChange($t(t,i,s))}else n.trackChildChange(Yt(t,i))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?Bt.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}class Jt{constructor(e){this.indexedFilter_=new Gt(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Jt.getStartPost_(e),this.endPost_=Jt.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,n=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&n}updateChild(e,t,n,i,s,r){return this.matches(new gt(t,n))||(n=Bt.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,n,i,s,r)}updateFullNode(e,t,n){t.isLeafNode()&&(t=Bt.EMPTY_NODE);let i=t.withIndex(this.index_);i=i.updatePriority(Bt.EMPTY_NODE);const s=this;return t.forEachChild(Dt,(e,t)=>{s.matches(new gt(e,t))||(i=i.updateImmediateChild(e,Bt.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,n)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}return e.getIndex().maxPost()}}class Xt{constructor(e){this.withinDirectionalStart=e=>this.reverse_?this.withinEndPost(e):this.withinStartPost(e),this.withinDirectionalEnd=e=>this.reverse_?this.withinStartPost(e):this.withinEndPost(e),this.withinStartPost=e=>{const t=this.index_.compare(this.rangedFilter_.getStartPost(),e);return this.startIsInclusive_?t<=0:t<0},this.withinEndPost=e=>{const t=this.index_.compare(e,this.rangedFilter_.getEndPost());return this.endIsInclusive_?t<=0:t<0},this.rangedFilter_=new Jt(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,n,i,s,r){return this.rangedFilter_.matches(new gt(t,n))||(n=Bt.EMPTY_NODE),e.getImmediateChild(t).equals(n)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,n,i,s,r):this.fullLimitUpdateChild_(e,t,n,s,r)}updateFullNode(e,t,n){let i;if(t.isLeafNode()||t.isEmpty())i=Bt.EMPTY_NODE.withIndex(this.index_);else if(2*this.limit_<t.numChildren()&&t.isIndexed(this.index_)){let e;i=Bt.EMPTY_NODE.withIndex(this.index_),e=this.reverse_?t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let n=0;for(;e.hasNext()&&n<this.limit_;){const t=e.getNext();if(this.withinDirectionalStart(t)){if(!this.withinDirectionalEnd(t))break;i=i.updateImmediateChild(t.name,t.node),n++}}}else{let e;i=t.withIndex(this.index_),i=i.updatePriority(Bt.EMPTY_NODE),e=this.reverse_?i.getReverseIterator(this.index_):i.getIterator(this.index_);let n=0;for(;e.hasNext();){const t=e.getNext();n<this.limit_&&this.withinDirectionalStart(t)&&this.withinDirectionalEnd(t)?n++:i=i.updateImmediateChild(t.name,Bt.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,n)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,n,s,r){let o;if(this.reverse_){const e=this.index_.getCompare();o=(t,n)=>e(n,t)}else o=this.index_.getCompare();const a=e;i(a.numChildren()===this.limit_,"");const l=new gt(t,n),h=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),c=this.rangedFilter_.matches(l);if(a.hasChild(t)){const e=a.getImmediateChild(t);let i=s.getChildAfterChild(this.index_,h,this.reverse_);for(;null!=i&&(i.name===t||a.hasChild(i.name));)i=s.getChildAfterChild(this.index_,i,this.reverse_);const u=null==i?1:o(i,l);if(c&&!n.isEmpty()&&u>=0)return null!=r&&r.trackChildChange($t(t,n,e)),a.updateImmediateChild(t,n);{null!=r&&r.trackChildChange(Kt(t,e));const n=a.updateImmediateChild(t,Bt.EMPTY_NODE);return null!=i&&this.rangedFilter_.matches(i)?(null!=r&&r.trackChildChange(Yt(i.name,i.node)),n.updateImmediateChild(i.name,i.node)):n}}return n.isEmpty()?e:c&&o(h,l)>=0?(null!=r&&(r.trackChildChange(Kt(h.name,h.node)),r.trackChildChange(Yt(t,n))),a.updateImmediateChild(t,n).updateImmediateChild(h.name,Bt.EMPTY_NODE)):e}}class Zt{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Dt}hasStart(){return this.startSet_}isViewFromLeft(){return""===this.viewFrom_?this.startSet_:"l"===this.viewFrom_}getIndexStartValue(){return i(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return i(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:_e}hasEnd(){return this.endSet_}getIndexEndValue(){return i(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return i(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:pe}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&""!==this.viewFrom_}getLimit(){return i(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Dt}copy(){const e=new Zt;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function en(e,t,n){const i=e.copy();return i.startSet_=!0,void 0===t&&(t=null),i.indexStartValue_=t,null!=n?(i.startNameSet_=!0,i.indexStartName_=n):(i.startNameSet_=!1,i.indexStartName_=""),i}function tn(e,t,n){const i=e.copy();return i.endSet_=!0,void 0===t&&(t=null),i.indexEndValue_=t,void 0!==n?(i.endNameSet_=!0,i.indexEndName_=n):(i.endNameSet_=!1,i.indexEndName_=""),i}function nn(e,t){const n=e.copy();return n.index_=t,n}function sn(e){const t={};if(e.isDefault())return t;let n;if(e.index_===Dt?n="$priority":e.index_===Ht?n="$value":e.index_===wt?n="$key":(i(e.index_ instanceof zt,"Unrecognized index type!"),n=e.index_.toString()),t.orderBy=m(n),e.startSet_){const n=e.startAfterSet_?"startAfter":"startAt";t[n]=m(e.indexStartValue_),e.startNameSet_&&(t[n]+=","+m(e.indexStartName_))}if(e.endSet_){const n=e.endBeforeSet_?"endBefore":"endAt";t[n]=m(e.indexEndValue_),e.endNameSet_&&(t[n]+=","+m(e.indexEndName_))}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function rn(e){const t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;""===n&&(n=e.isViewFromLeft()?"l":"r"),t.vf=n}return e.index_!==Dt&&(t.i=e.index_.toString()),t}class on extends Ye{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return void 0!==t?"tag$"+t:(i(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,n,i){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=n,this.appCheckTokenProvider_=i,this.log_=le("p:rest:"),this.listens_={}}listen(e,t,n,i){const s=e._path.toString();this.log_("Listen called for "+s+" "+e._queryIdentifier);const r=on.getListenId_(e,n),o={};this.listens_[r]=o;const a=sn(e._queryParams);this.restRequest_(s+".json",a,(e,t)=>{let a=t;if(404===e&&(a=null,e=null),null===e&&this.onDataUpdate_(s,a,!1,n),w(this.listens_,r)===o){let t;t=e?401===e?"permission_denied":"rest_error:"+e:"ok",i(t,null)}})}unlisten(e,t){const n=on.getListenId_(e,t);delete this.listens_[n]}get(e){const t=sn(e._queryParams),n=e._path.toString(),i=new p;return this.restRequest_(n+".json",t,(e,t)=>{let s=t;404===e&&(s=null,e=null),null===e?(this.onDataUpdate_(n,s,!1,null),i.resolve(s)):i.reject(new Error(s))}),i.promise}refreshAuthToken(e){}restRequest_(e,t={},n){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,s])=>{i&&i.accessToken&&(t.auth=i.accessToken),s&&s.token&&(t.ac=s.token);const r=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+function(e){const t=[];for(const[n,i]of Object.entries(e))Array.isArray(i)?i.forEach(e=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(i));return t.length?"&"+t.join("&"):""}(t);this.log_("Sending REST request for "+r);const o=new XMLHttpRequest;o.onreadystatechange=()=>{if(n&&4===o.readyState){this.log_("REST Response for "+r+" received. status:",o.status,"response:",o.responseText);let t=null;if(o.status>=200&&o.status<300){try{t=g(o.responseText)}catch(e){ue("Failed to parse JSON response for "+r+": "+o.responseText)}n(null,t)}else 401!==o.status&&404!==o.status&&ue("Got unsuccessful REST response for "+r+" Status: "+o.status),n(o.status);n=null}},o.open("GET",r,!0),o.send()})}}class an{constructor(){this.rootNode_=Bt.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}function ln(){return{value:null,children:new Map}}function hn(e,t,n){if(rt(t))e.value=n,e.children.clear();else if(null!==e.value)e.value=e.value.updateChild(t,n);else{const i=Xe(t);e.children.has(i)||e.children.set(i,ln());hn(e.children.get(i),t=et(t),n)}}function cn(e,t){if(rt(t))return e.value=null,e.children.clear(),!0;if(null!==e.value){if(e.value.isLeafNode())return!1;{const n=e.value;return e.value=null,n.forEachChild(Dt,(t,n)=>{hn(e,new Ge(t),n)}),cn(e,t)}}if(e.children.size>0){const n=Xe(t);if(t=et(t),e.children.has(n)){cn(e.children.get(n),t)&&e.children.delete(n)}return 0===e.children.size}return!0}function un(e,t,n){null!==e.value?n(t,e.value):function(e,t){e.children.forEach((e,n)=>{t(n,e)})}(e,(e,i)=>{un(i,new Ge(t.toString()+"/"+e),n)})}class dn{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&we(this.last_,(e,n)=>{t[e]=t[e]-n}),this.last_=e,t}}class _n{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new dn(e);const n=1e4+2e4*Math.random();Ee(this.reportStats_.bind(this),Math.floor(n))}reportStats_(){const e=this.statsListener_.get(),t={};let n=!1;we(e,(e,i)=>{i>0&&v(this.statsToReport_,e)&&(t[e]=i,n=!0)}),n&&this.server_.reportStats(t),Ee(this.reportStats_.bind(this),Math.floor(2*Math.random()*3e5))}}var pn;function fn(e){return{fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}!function(e){e[e.OVERWRITE=0]="OVERWRITE",e[e.MERGE=1]="MERGE",e[e.ACK_USER_WRITE=2]="ACK_USER_WRITE",e[e.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"}(pn||(pn={}));class gn{constructor(e,t,n){this.path=e,this.affectedTree=t,this.revert=n,this.type=pn.ACK_USER_WRITE,this.source={fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}operationForChild(e){if(rt(this.path)){if(null!=this.affectedTree.value)return i(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new Ge(e));return new gn(Je(),t,this.revert)}}return i(Xe(this.path)===e,"operationForChild called for unrelated child."),new gn(et(this.path),this.affectedTree,this.revert)}}class mn{constructor(e,t){this.source=e,this.path=t,this.type=pn.LISTEN_COMPLETE}operationForChild(e){return rt(this.path)?new mn(this.source,Je()):new mn(this.source,et(this.path))}}class yn{constructor(e,t,n){this.source=e,this.path=t,this.snap=n,this.type=pn.OVERWRITE}operationForChild(e){return rt(this.path)?new yn(this.source,Je(),this.snap.getImmediateChild(e)):new yn(this.source,et(this.path),this.snap)}}class vn{constructor(e,t,n){this.source=e,this.path=t,this.children=n,this.type=pn.MERGE}operationForChild(e){if(rt(this.path)){const t=this.children.subtree(new Ge(e));return t.isEmpty()?null:t.value?new yn(this.source,Je(),t.value):new vn(this.source,Je(),t)}return i(Xe(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new vn(this.source,et(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}class wn{constructor(e,t,n){this.node_=e,this.fullyInitialized_=t,this.filtered_=n}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(rt(e))return this.isFullyInitialized()&&!this.filtered_;const t=Xe(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}class Cn{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function bn(e,t,n,i,r,o){const a=i.filter(e=>e.type===n);a.sort((t,n)=>function(e,t,n){if(null==t.childName||null==n.childName)throw s("Should only compare child_ events.");const i=new gt(t.childName,t.snapshotNode),r=new gt(n.childName,n.snapshotNode);return e.index_.compare(i,r)}(e,t,n)),a.forEach(n=>{const i=function(e,t,n){return"value"===t.type||"child_removed"===t.type||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}(e,n,o);r.forEach(s=>{s.respondsTo(n.type)&&t.push(s.createEvent(i,e.query_))})})}function In(e,t){return{eventCache:e,serverCache:t}}function Tn(e,t,n,i){return In(new wn(t,n,i),e.serverCache)}function En(e,t,n,i){return In(e.eventCache,new wn(t,n,i))}function Sn(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function kn(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}let Pn;class Nn{static fromObject(e){let t=new Nn(null);return we(e,(e,n)=>{t=t.set(new Ge(e),n)}),t}constructor(e,t=(()=>(Pn||(Pn=new It(ge)),Pn))()){this.value=e,this.children=t}isEmpty(){return null===this.value&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(null!=this.value&&t(this.value))return{path:Je(),value:this.value};if(rt(e))return null;{const n=Xe(e),i=this.children.get(n);if(null!==i){const s=i.findRootMostMatchingPathAndValue(et(e),t);if(null!=s){return{path:st(new Ge(n),s.path),value:s.value}}return null}return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(rt(e))return this;{const t=Xe(e),n=this.children.get(t);return null!==n?n.subtree(et(e)):new Nn(null)}}set(e,t){if(rt(e))return new Nn(t,this.children);{const n=Xe(e),i=(this.children.get(n)||new Nn(null)).set(et(e),t),s=this.children.insert(n,i);return new Nn(this.value,s)}}remove(e){if(rt(e))return this.children.isEmpty()?new Nn(null):new Nn(null,this.children);{const t=Xe(e),n=this.children.get(t);if(n){const i=n.remove(et(e));let s;return s=i.isEmpty()?this.children.remove(t):this.children.insert(t,i),null===this.value&&s.isEmpty()?new Nn(null):new Nn(this.value,s)}return this}}get(e){if(rt(e))return this.value;{const t=Xe(e),n=this.children.get(t);return n?n.get(et(e)):null}}setTree(e,t){if(rt(e))return t;{const n=Xe(e),i=(this.children.get(n)||new Nn(null)).setTree(et(e),t);let s;return s=i.isEmpty()?this.children.remove(n):this.children.insert(n,i),new Nn(this.value,s)}}fold(e){return this.fold_(Je(),e)}fold_(e,t){const n={};return this.children.inorderTraversal((i,s)=>{n[i]=s.fold_(st(e,i),t)}),t(e,this.value,n)}findOnPath(e,t){return this.findOnPath_(e,Je(),t)}findOnPath_(e,t,n){const i=!!this.value&&n(t,this.value);if(i)return i;if(rt(e))return null;{const i=Xe(e),s=this.children.get(i);return s?s.findOnPath_(et(e),st(t,i),n):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,Je(),t)}foreachOnPath_(e,t,n){if(rt(e))return this;{this.value&&n(t,this.value);const i=Xe(e),s=this.children.get(i);return s?s.foreachOnPath_(et(e),st(t,i),n):new Nn(null)}}foreach(e){this.foreach_(Je(),e)}foreach_(e,t){this.children.inorderTraversal((n,i)=>{i.foreach_(st(e,n),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,n)=>{n.value&&e(t,n.value)})}}class Rn{constructor(e){this.writeTree_=e}static empty(){return new Rn(new Nn(null))}}function xn(e,t,n){if(rt(t))return new Rn(new Nn(n));{const i=e.writeTree_.findRootMostValueAndPath(t);if(null!=i){const s=i.path;let r=i.value;const o=ot(s,t);return r=r.updateChild(o,n),new Rn(e.writeTree_.set(s,r))}{const i=new Nn(n),s=e.writeTree_.setTree(t,i);return new Rn(s)}}}function An(e,t,n){let i=e;return we(n,(e,n)=>{i=xn(i,st(t,e),n)}),i}function Dn(e,t){if(rt(t))return Rn.empty();{const n=e.writeTree_.setTree(t,new Nn(null));return new Rn(n)}}function On(e,t){return null!=Ln(e,t)}function Ln(e,t){const n=e.writeTree_.findRootMostValueAndPath(t);return null!=n?e.writeTree_.get(n.path).getChild(ot(n.path,t)):null}function Mn(e){const t=[],n=e.writeTree_.value;return null!=n?n.isLeafNode()||n.forEachChild(Dt,(e,n)=>{t.push(new gt(e,n))}):e.writeTree_.children.inorderTraversal((e,n)=>{null!=n.value&&t.push(new gt(e,n.value))}),t}function Fn(e,t){if(rt(t))return e;{const n=Ln(e,t);return new Rn(null!=n?new Nn(n):e.writeTree_.subtree(t))}}function qn(e){return e.writeTree_.isEmpty()}function Wn(e,t){return Un(Je(),e.writeTree_,t)}function Un(e,t,n){if(null!=t.value)return n.updateChild(e,t.value);{let s=null;return t.children.inorderTraversal((t,r)=>{".priority"===t?(i(null!==r.value,"Priority writes must always be leaf nodes"),s=r.value):n=Un(st(e,t),r,n)}),n.getChild(e).isEmpty()||null===s||(n=n.updateChild(st(e,".priority"),s)),n}}function Bn(e,t){return ei(t,e)}function Vn(e,t){const n=e.allWrites.findIndex(e=>e.writeId===t);i(n>=0,"removeWrite called with nonexistent writeId.");const s=e.allWrites[n];e.allWrites.splice(n,1);let r=s.visible,o=!1,a=e.allWrites.length-1;for(;r&&a>=0;){const t=e.allWrites[a];t.visible&&(a>=n&&jn(t,s.path)?r=!1:ht(s.path,t.path)&&(o=!0)),a--}if(r){if(o)return function(e){e.visibleWrites=Hn(e.allWrites,zn,Je()),e.allWrites.length>0?e.lastWriteId=e.allWrites[e.allWrites.length-1].writeId:e.lastWriteId=-1}(e),!0;if(s.snap)e.visibleWrites=Dn(e.visibleWrites,s.path);else{we(s.children,t=>{e.visibleWrites=Dn(e.visibleWrites,st(s.path,t))})}return!0}return!1}function jn(e,t){if(e.snap)return ht(e.path,t);for(const n in e.children)if(e.children.hasOwnProperty(n)&&ht(st(e.path,n),t))return!0;return!1}function zn(e){return e.visible}function Hn(e,t,n){let i=Rn.empty();for(let r=0;r<e.length;++r){const o=e[r];if(t(o)){const e=o.path;let t;if(o.snap)ht(n,e)?(t=ot(n,e),i=xn(i,t,o.snap)):ht(e,n)&&(t=ot(e,n),i=xn(i,Je(),o.snap.getChild(t)));else{if(!o.children)throw s("WriteRecord should have .snap or .children");if(ht(n,e))t=ot(n,e),i=An(i,t,o.children);else if(ht(e,n))if(t=ot(e,n),rt(t))i=An(i,Je(),o.children);else{const e=w(o.children,Xe(t));if(e){const n=e.getChild(et(t));i=xn(i,Je(),n)}}}}}return i}function Qn(e,t,n,i,s){if(i||s){const r=Fn(e.visibleWrites,t);if(!s&&qn(r))return n;if(s||null!=n||On(r,Je())){const r=function(e){return(e.visible||s)&&(!i||!~i.indexOf(e.writeId))&&(ht(e.path,t)||ht(t,e.path))};return Wn(Hn(e.allWrites,r,t),n||Bt.EMPTY_NODE)}return null}{const i=Ln(e.visibleWrites,t);if(null!=i)return i;{const i=Fn(e.visibleWrites,t);if(qn(i))return n;if(null!=n||On(i,Je())){return Wn(i,n||Bt.EMPTY_NODE)}return null}}}function Yn(e,t,n,i){return Qn(e.writeTree,e.treePath,t,n,i)}function Kn(e,t){return function(e,t,n){let i=Bt.EMPTY_NODE;const s=Ln(e.visibleWrites,t);if(s)return s.isLeafNode()||s.forEachChild(Dt,(e,t)=>{i=i.updateImmediateChild(e,t)}),i;if(n){const s=Fn(e.visibleWrites,t);return n.forEachChild(Dt,(e,t)=>{const n=Wn(Fn(s,new Ge(e)),t);i=i.updateImmediateChild(e,n)}),Mn(s).forEach(e=>{i=i.updateImmediateChild(e.name,e.node)}),i}return Mn(Fn(e.visibleWrites,t)).forEach(e=>{i=i.updateImmediateChild(e.name,e.node)}),i}(e.writeTree,e.treePath,t)}function $n(e,t,n,s){return function(e,t,n,s,r){i(s||r,"Either existingEventSnap or existingServerSnap must exist");const o=st(t,n);if(On(e.visibleWrites,o))return null;{const t=Fn(e.visibleWrites,o);return qn(t)?r.getChild(n):Wn(t,r.getChild(n))}}(e.writeTree,e.treePath,t,n,s)}function Gn(e,t){return function(e,t){return Ln(e.visibleWrites,t)}(e.writeTree,st(e.treePath,t))}function Jn(e,t,n,i,s,r){return function(e,t,n,i,s,r,o){let a;const l=Fn(e.visibleWrites,t),h=Ln(l,Je());if(null!=h)a=h;else{if(null==n)return[];a=Wn(l,n)}if(a=a.withIndex(o),a.isEmpty()||a.isLeafNode())return[];{const e=[],t=o.getCompare(),n=r?a.getReverseIteratorFrom(i,o):a.getIteratorFrom(i,o);let l=n.getNext();for(;l&&e.length<s;)0!==t(l,i)&&e.push(l),l=n.getNext();return e}}(e.writeTree,e.treePath,t,n,i,s,r)}function Xn(e,t,n){return function(e,t,n,i){const s=st(t,n),r=Ln(e.visibleWrites,s);if(null!=r)return r;if(i.isCompleteForChild(n))return Wn(Fn(e.visibleWrites,s),i.getNode().getImmediateChild(n));return null}(e.writeTree,e.treePath,t,n)}function Zn(e,t){return ei(st(e.treePath,t),e.writeTree)}function ei(e,t){return{treePath:e,writeTree:t}}class ti{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,n=e.childName;i("child_added"===t||"child_changed"===t||"child_removed"===t,"Only child changes supported for tracking"),i(".priority"!==n,"Only non-priority child changes can be tracked.");const r=this.changeMap.get(n);if(r){const i=r.type;if("child_added"===t&&"child_removed"===i)this.changeMap.set(n,$t(n,e.snapshotNode,r.snapshotNode));else if("child_removed"===t&&"child_added"===i)this.changeMap.delete(n);else if("child_removed"===t&&"child_changed"===i)this.changeMap.set(n,Kt(n,r.oldSnap));else if("child_changed"===t&&"child_added"===i)this.changeMap.set(n,Yt(n,e.snapshotNode));else{if("child_changed"!==t||"child_changed"!==i)throw s("Illegal combination of changes: "+e+" occurred after "+r);this.changeMap.set(n,$t(n,e.snapshotNode,r.oldSnap))}}else this.changeMap.set(n,e)}getChanges(){return Array.from(this.changeMap.values())}}const ni=new class{getCompleteChild(e){return null}getChildAfterChild(e,t,n){return null}};class ii{constructor(e,t,n=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=n}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const t=null!=this.optCompleteServerCache_?new wn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Xn(this.writes_,e,t)}}getChildAfterChild(e,t,n){const i=null!=this.optCompleteServerCache_?this.optCompleteServerCache_:kn(this.viewCache_),s=Jn(this.writes_,i,t,1,n,e);return 0===s.length?null:s[0]}}function si(e,t,n,r,o){const a=new ti;let l,h;if(n.type===pn.OVERWRITE){const s=n;s.source.fromUser?l=ai(e,t,s.path,s.snap,r,o,a):(i(s.source.fromServer,"Unknown source."),h=s.source.tagged||t.serverCache.isFiltered()&&!rt(s.path),l=oi(e,t,s.path,s.snap,r,o,h,a))}else if(n.type===pn.MERGE){const s=n;s.source.fromUser?l=function(e,t,n,i,s,r,o){let a=t;return i.foreach((i,l)=>{const h=st(n,i);li(t,Xe(h))&&(a=ai(e,a,h,l,s,r,o))}),i.foreach((i,l)=>{const h=st(n,i);li(t,Xe(h))||(a=ai(e,a,h,l,s,r,o))}),a}(e,t,s.path,s.children,r,o,a):(i(s.source.fromServer,"Unknown source."),h=s.source.tagged||t.serverCache.isFiltered(),l=ci(e,t,s.path,s.children,r,o,h,a))}else if(n.type===pn.ACK_USER_WRITE){const s=n;l=s.revert?function(e,t,n,s,r,o){let a;if(null!=Gn(s,n))return t;{const l=new ii(s,t,r),h=t.eventCache.getNode();let c;if(rt(n)||".priority"===Xe(n)){let n;if(t.serverCache.isFullyInitialized())n=Yn(s,kn(t));else{const e=t.serverCache.getNode();i(e instanceof Bt,"serverChildren would be complete if leaf node"),n=Kn(s,e)}c=e.filter.updateFullNode(h,n,o)}else{const i=Xe(n);let r=Xn(s,i,t.serverCache);null==r&&t.serverCache.isCompleteForChild(i)&&(r=h.getImmediateChild(i)),c=null!=r?e.filter.updateChild(h,i,r,et(n),l,o):t.eventCache.getNode().hasChild(i)?e.filter.updateChild(h,i,Bt.EMPTY_NODE,et(n),l,o):h,c.isEmpty()&&t.serverCache.isFullyInitialized()&&(a=Yn(s,kn(t)),a.isLeafNode()&&(c=e.filter.updateFullNode(c,a,o)))}return a=t.serverCache.isFullyInitialized()||null!=Gn(s,Je()),Tn(t,c,a,e.filter.filtersNodes())}}(e,t,s.path,r,o,a):function(e,t,n,i,s,r,o){if(null!=Gn(s,n))return t;const a=t.serverCache.isFiltered(),l=t.serverCache;if(null!=i.value){if(rt(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return oi(e,t,n,l.getNode().getChild(n),s,r,a,o);if(rt(n)){let i=new Nn(null);return l.getNode().forEachChild(wt,(e,t)=>{i=i.set(new Ge(e),t)}),ci(e,t,n,i,s,r,a,o)}return t}{let h=new Nn(null);return i.foreach((e,t)=>{const i=st(n,e);l.isCompleteForPath(i)&&(h=h.set(e,l.getNode().getChild(i)))}),ci(e,t,n,h,s,r,a,o)}}(e,t,s.path,s.affectedTree,r,o,a)}else{if(n.type!==pn.LISTEN_COMPLETE)throw s("Unknown operation type: "+n.type);l=function(e,t,n,i,s){const r=t.serverCache,o=En(t,r.getNode(),r.isFullyInitialized()||rt(n),r.isFiltered());return ri(e,o,n,i,ni,s)}(e,t,n.path,r,a)}const c=a.getChanges();return function(e,t,n){const i=t.eventCache;if(i.isFullyInitialized()){const s=i.getNode().isLeafNode()||i.getNode().isEmpty(),r=Sn(e);(n.length>0||!e.eventCache.isFullyInitialized()||s&&!i.getNode().equals(r)||!i.getNode().getPriority().equals(r.getPriority()))&&n.push(Qt(Sn(t)))}}(t,l,c),{viewCache:l,changes:c}}function ri(e,t,n,s,r,o){const a=t.eventCache;if(null!=Gn(s,n))return t;{let l,h;if(rt(n))if(i(t.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),t.serverCache.isFiltered()){const n=kn(t),i=Kn(s,n instanceof Bt?n:Bt.EMPTY_NODE);l=e.filter.updateFullNode(t.eventCache.getNode(),i,o)}else{const n=Yn(s,kn(t));l=e.filter.updateFullNode(t.eventCache.getNode(),n,o)}else{const c=Xe(n);if(".priority"===c){i(1===Ze(n),"Can't have a priority with additional path components");const r=a.getNode();h=t.serverCache.getNode();const o=$n(s,n,r,h);l=null!=o?e.filter.updatePriority(r,o):a.getNode()}else{const i=et(n);let u;if(a.isCompleteForChild(c)){h=t.serverCache.getNode();const e=$n(s,n,a.getNode(),h);u=null!=e?a.getNode().getImmediateChild(c).updateChild(i,e):a.getNode().getImmediateChild(c)}else u=Xn(s,c,t.serverCache);l=null!=u?e.filter.updateChild(a.getNode(),c,u,i,r,o):a.getNode()}}return Tn(t,l,a.isFullyInitialized()||rt(n),e.filter.filtersNodes())}}function oi(e,t,n,i,s,r,o,a){const l=t.serverCache;let h;const c=o?e.filter:e.filter.getIndexedFilter();if(rt(n))h=c.updateFullNode(l.getNode(),i,null);else if(c.filtersNodes()&&!l.isFiltered()){const e=l.getNode().updateChild(n,i);h=c.updateFullNode(l.getNode(),e,null)}else{const e=Xe(n);if(!l.isCompleteForPath(n)&&Ze(n)>1)return t;const s=et(n),r=l.getNode().getImmediateChild(e).updateChild(s,i);h=".priority"===e?c.updatePriority(l.getNode(),r):c.updateChild(l.getNode(),e,r,s,ni,null)}const u=En(t,h,l.isFullyInitialized()||rt(n),c.filtersNodes());return ri(e,u,n,s,new ii(s,u,r),a)}function ai(e,t,n,i,s,r,o){const a=t.eventCache;let l,h;const c=new ii(s,t,r);if(rt(n))h=e.filter.updateFullNode(t.eventCache.getNode(),i,o),l=Tn(t,h,!0,e.filter.filtersNodes());else{const s=Xe(n);if(".priority"===s)h=e.filter.updatePriority(t.eventCache.getNode(),i),l=Tn(t,h,a.isFullyInitialized(),a.isFiltered());else{const r=et(n),h=a.getNode().getImmediateChild(s);let u;if(rt(r))u=i;else{const e=c.getCompleteChild(s);u=null!=e?".priority"===tt(r)&&e.getChild(it(r)).isEmpty()?e:e.updateChild(r,i):Bt.EMPTY_NODE}if(h.equals(u))l=t;else{l=Tn(t,e.filter.updateChild(a.getNode(),s,u,r,c,o),a.isFullyInitialized(),e.filter.filtersNodes())}}}return l}function li(e,t){return e.eventCache.isCompleteForChild(t)}function hi(e,t,n){return n.foreach((e,n)=>{t=t.updateChild(e,n)}),t}function ci(e,t,n,i,s,r,o,a){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let l,h=t;l=rt(n)?i:new Nn(null).setTree(n,i);const c=t.serverCache.getNode();return l.children.inorderTraversal((n,i)=>{if(c.hasChild(n)){const l=hi(0,t.serverCache.getNode().getImmediateChild(n),i);h=oi(e,h,new Ge(n),l,s,r,o,a)}}),l.children.inorderTraversal((n,i)=>{const l=!t.serverCache.isCompleteForChild(n)&&null===i.value;if(!c.hasChild(n)&&!l){const l=hi(0,t.serverCache.getNode().getImmediateChild(n),i);h=oi(e,h,new Ge(n),l,s,r,o,a)}}),h}class ui{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const n=this.query_._queryParams,i=new Gt(n.getIndex()),s=(r=n).loadsAllData()?new Gt(r.getIndex()):r.hasLimit()?new Xt(r):new Jt(r);var r;this.processor_=function(e){return{filter:e}}(s);const o=t.serverCache,a=t.eventCache,l=i.updateFullNode(Bt.EMPTY_NODE,o.getNode(),null),h=s.updateFullNode(Bt.EMPTY_NODE,a.getNode(),null),c=new wn(l,o.isFullyInitialized(),i.filtersNodes()),u=new wn(h,a.isFullyInitialized(),s.filtersNodes());this.viewCache_=In(u,c),this.eventGenerator_=new Cn(this.query_)}get query(){return this.query_}}function di(e,t){const n=kn(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!rt(t)&&!n.getImmediateChild(Xe(t)).isEmpty())?n.getChild(t):null}function _i(e){return 0===e.eventRegistrations_.length}function pi(e,t,n){const s=[];if(n){i(null==t,"A cancel should cancel all event registrations.");const r=e.query._path;e.eventRegistrations_.forEach(e=>{const t=e.createCancelEvent(n,r);t&&s.push(t)})}if(t){let n=[];for(let i=0;i<e.eventRegistrations_.length;++i){const s=e.eventRegistrations_[i];if(s.matches(t)){if(t.hasAnyCallback()){n=n.concat(e.eventRegistrations_.slice(i+1));break}}else n.push(s)}e.eventRegistrations_=n}else e.eventRegistrations_=[];return s}function fi(e,t,n,s){t.type===pn.MERGE&&null!==t.source.queryId&&(i(kn(e.viewCache_),"We should always have a full cache before handling merges"),i(Sn(e.viewCache_),"Missing event cache, even though we have a server cache"));const r=e.viewCache_,o=si(e.processor_,r,t,n,s);var a,l;return a=e.processor_,l=o.viewCache,i(l.eventCache.getNode().isIndexed(a.filter.getIndex()),"Event snap not indexed"),i(l.serverCache.getNode().isIndexed(a.filter.getIndex()),"Server snap not indexed"),i(o.viewCache.serverCache.isFullyInitialized()||!r.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),e.viewCache_=o.viewCache,gi(e,o.changes,o.viewCache.eventCache.getNode(),null)}function gi(e,t,n,i){const s=i?[i]:e.eventRegistrations_;return function(e,t,n,i){const s=[],r=[];return t.forEach(t=>{var n;"child_changed"===t.type&&e.index_.indexedValueChanged(t.oldSnap,t.snapshotNode)&&r.push((n=t.childName,{type:"child_moved",snapshotNode:t.snapshotNode,childName:n}))}),bn(e,s,"child_removed",t,i,n),bn(e,s,"child_added",t,i,n),bn(e,s,"child_moved",r,i,n),bn(e,s,"child_changed",t,i,n),bn(e,s,"value",t,i,n),s}(e.eventGenerator_,t,n,s)}let mi,yi;class vi{constructor(){this.views=new Map}}function wi(e,t,n,s){const r=t.source.queryId;if(null!==r){const o=e.views.get(r);return i(null!=o,"SyncTree gave us an op for an invalid query."),fi(o,t,n,s)}{let i=[];for(const r of e.views.values())i=i.concat(fi(r,t,n,s));return i}}function Ci(e,t,n,i,s){const r=t._queryIdentifier,o=e.views.get(r);if(!o){let e=Yn(n,s?i:null),r=!1;e?r=!0:i instanceof Bt?(e=Kn(n,i),r=!1):(e=Bt.EMPTY_NODE,r=!1);const o=In(new wn(e,r,!1),new wn(i,s,!1));return new ui(t,o)}return o}function bi(e,t,n,i,s,r){const o=Ci(e,t,i,s,r);return e.views.has(t._queryIdentifier)||e.views.set(t._queryIdentifier,o),function(e,t){e.eventRegistrations_.push(t)}(o,n),function(e,t){const n=e.viewCache_.eventCache,i=[];n.getNode().isLeafNode()||n.getNode().forEachChild(Dt,(e,t)=>{i.push(Yt(e,t))});return n.isFullyInitialized()&&i.push(Qt(n.getNode())),gi(e,i,n.getNode(),t)}(o,n)}function Ii(e,t,n,s){const r=t._queryIdentifier,o=[];let a=[];const l=Pi(e);if("default"===r)for(const[i,h]of e.views.entries())a=a.concat(pi(h,n,s)),_i(h)&&(e.views.delete(i),h.query._queryParams.loadsAllData()||o.push(h.query));else{const t=e.views.get(r);t&&(a=a.concat(pi(t,n,s)),_i(t)&&(e.views.delete(r),t.query._queryParams.loadsAllData()||o.push(t.query)))}return l&&!Pi(e)&&o.push(new(i(mi,"Reference.ts has not been loaded"),mi)(t._repo,t._path)),{removed:o,events:a}}function Ti(e){const t=[];for(const n of e.views.values())n.query._queryParams.loadsAllData()||t.push(n);return t}function Ei(e,t){let n=null;for(const i of e.views.values())n=n||di(i,t);return n}function Si(e,t){if(t._queryParams.loadsAllData())return Ni(e);{const n=t._queryIdentifier;return e.views.get(n)}}function ki(e,t){return null!=Si(e,t)}function Pi(e){return null!=Ni(e)}function Ni(e){for(const t of e.views.values())if(t.query._queryParams.loadsAllData())return t;return null}let Ri=1;class xi{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Nn(null),this.pendingWriteTree_={visibleWrites:Rn.empty(),allWrites:[],lastWriteId:-1},this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Ai(e,t,n,s,r){return function(e,t,n,s,r){i(s>e.lastWriteId,"Stacking an older write on top of newer ones"),void 0===r&&(r=!0),e.allWrites.push({path:t,snap:n,writeId:s,visible:r}),r&&(e.visibleWrites=xn(e.visibleWrites,t,n)),e.lastWriteId=s}(e.pendingWriteTree_,t,n,s,r),r?Bi(e,new yn({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,n)):[]}function Di(e,t,n,s){!function(e,t,n,s){i(s>e.lastWriteId,"Stacking an older merge on top of newer ones"),e.allWrites.push({path:t,children:n,writeId:s,visible:!0}),e.visibleWrites=An(e.visibleWrites,t,n),e.lastWriteId=s}(e.pendingWriteTree_,t,n,s);const r=Nn.fromObject(n);return Bi(e,new vn({fromUser:!0,fromServer:!1,queryId:null,tagged:!1},t,r))}function Oi(e,t,n=!1){const i=function(e,t){for(let n=0;n<e.allWrites.length;n++){const i=e.allWrites[n];if(i.writeId===t)return i}return null}(e.pendingWriteTree_,t);if(Vn(e.pendingWriteTree_,t)){let t=new Nn(null);return null!=i.snap?t=t.set(Je(),!0):we(i.children,e=>{t=t.set(new Ge(e),!0)}),Bi(e,new gn(i.path,t,n))}return[]}function Li(e,t,n){return Bi(e,new yn({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,n))}function Mi(e,t,n,i,s=!1){const r=t._path,o=e.syncPointTree_.get(r);let a=[];if(o&&("default"===t._queryIdentifier||ki(o,t))){const l=Ii(o,t,n,i);0===o.views.size&&(e.syncPointTree_=e.syncPointTree_.remove(r));const h=l.removed;if(a=l.events,!s){const n=-1!==h.findIndex(e=>e._queryParams.loadsAllData()),s=e.syncPointTree_.findOnPath(r,(e,t)=>Pi(t));if(n&&!s){const t=e.syncPointTree_.subtree(r);if(!t.isEmpty()){const n=function(e){return e.fold((e,t,n)=>{if(t&&Pi(t)){return[Ni(t)]}{let e=[];return t&&(e=Ti(t)),we(n,(t,n)=>{e=e.concat(n)}),e}})}(t);for(let t=0;t<n.length;++t){const i=n[t],s=i.query,r=zi(e,i);e.listenProvider_.startListening(Gi(s),Hi(e,s),r.hashFn,r.onComplete)}}}if(!s&&h.length>0&&!i)if(n){const n=null;e.listenProvider_.stopListening(Gi(t),n)}else h.forEach(t=>{const n=e.queryToTagMap.get(Qi(t));e.listenProvider_.stopListening(Gi(t),n)})}!function(e,t){for(let n=0;n<t.length;++n){const i=t[n];if(!i._queryParams.loadsAllData()){const t=Qi(i),n=e.queryToTagMap.get(t);e.queryToTagMap.delete(t),e.tagToQueryMap.delete(n)}}}(e,h)}return a}function Fi(e,t,n,i){const s=Yi(e,i);if(null!=s){const i=Ki(s),r=i.path,o=i.queryId,a=ot(r,t);return $i(e,r,new yn(fn(o),a,n))}return[]}function qi(e,t,n,s=!1){const r=t._path;let o=null,a=!1;e.syncPointTree_.foreachOnPath(r,(e,t)=>{const n=ot(e,r);o=o||Ei(t,n),a=a||Pi(t)});let l,h=e.syncPointTree_.get(r);if(h?(a=a||Pi(h),o=o||Ei(h,Je())):(h=new vi,e.syncPointTree_=e.syncPointTree_.set(r,h)),null!=o)l=!0;else{l=!1,o=Bt.EMPTY_NODE;e.syncPointTree_.subtree(r).foreachChild((e,t)=>{const n=Ei(t,Je());n&&(o=o.updateImmediateChild(e,n))})}const c=ki(h,t);if(!c&&!t._queryParams.loadsAllData()){const n=Qi(t);i(!e.queryToTagMap.has(n),"View does not exist, but we have a tag");const s=Ri++;e.queryToTagMap.set(n,s),e.tagToQueryMap.set(s,n)}let u=bi(h,t,n,Bn(e.pendingWriteTree_,r),o,l);if(!c&&!a&&!s){const n=Si(h,t);u=u.concat(function(e,t,n){const s=t._path,r=Hi(e,t),o=zi(e,n),a=e.listenProvider_.startListening(Gi(t),r,o.hashFn,o.onComplete),l=e.syncPointTree_.subtree(s);if(r)i(!Pi(l.value),"If we're adding a query, it shouldn't be shadowed");else{const t=l.fold((e,t,n)=>{if(!rt(e)&&t&&Pi(t))return[Ni(t).query];{let e=[];return t&&(e=e.concat(Ti(t).map(e=>e.query))),we(n,(t,n)=>{e=e.concat(n)}),e}});for(let n=0;n<t.length;++n){const i=t[n];e.listenProvider_.stopListening(Gi(i),Hi(e,i))}}return a}(e,t,n))}return u}function Wi(e,t,n){const i=e.pendingWriteTree_,s=e.syncPointTree_.findOnPath(t,(e,n)=>{const i=Ei(n,ot(e,t));if(i)return i});return Qn(i,t,s,n,!0)}function Ui(e,t){const n=t._path;let i=null;e.syncPointTree_.foreachOnPath(n,(e,t)=>{const s=ot(e,n);i=i||Ei(t,s)});let s=e.syncPointTree_.get(n);s?i=i||Ei(s,Je()):(s=new vi,e.syncPointTree_=e.syncPointTree_.set(n,s));const r=null!=i,o=r?new wn(i,!0,!1):null;return function(e){return Sn(e.viewCache_)}(Ci(s,t,Bn(e.pendingWriteTree_,t._path),r?o.getNode():Bt.EMPTY_NODE,r))}function Bi(e,t){return Vi(t,e.syncPointTree_,null,Bn(e.pendingWriteTree_,Je()))}function Vi(e,t,n,i){if(rt(e.path))return ji(e,t,n,i);{const s=t.get(Je());null==n&&null!=s&&(n=Ei(s,Je()));let r=[];const o=Xe(e.path),a=e.operationForChild(o),l=t.children.get(o);if(l&&a){const e=n?n.getImmediateChild(o):null,t=Zn(i,o);r=r.concat(Vi(a,l,e,t))}return s&&(r=r.concat(wi(s,e,i,n))),r}}function ji(e,t,n,i){const s=t.get(Je());null==n&&null!=s&&(n=Ei(s,Je()));let r=[];return t.children.inorderTraversal((t,s)=>{const o=n?n.getImmediateChild(t):null,a=Zn(i,t),l=e.operationForChild(t);l&&(r=r.concat(ji(l,s,o,a)))}),s&&(r=r.concat(wi(s,e,i,n))),r}function zi(e,t){const n=t.query,i=Hi(e,n);return{hashFn:()=>{const e=function(e){return e.viewCache_.serverCache.getNode()}(t)||Bt.EMPTY_NODE;return e.hash()},onComplete:t=>{if("ok"===t)return i?function(e,t,n){const i=Yi(e,n);if(i){const n=Ki(i),s=n.path,r=n.queryId,o=ot(s,t);return $i(e,s,new mn(fn(r),o))}return[]}(e,n._path,i):function(e,t){return Bi(e,new mn({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t))}(e,n._path);{const i=function(e,t){let n="Unknown Error";"too_big"===e?n="The data requested exceeds the maximum size that can be accessed with a single request.":"permission_denied"===e?n="Client doesn't have permission to access the desired data.":"unavailable"===e&&(n="The service is unavailable");const i=new Error(e+" at "+t._path.toString()+": "+n);return i.code=e.toUpperCase(),i}(t,n);return Mi(e,n,null,i)}}}}function Hi(e,t){const n=Qi(t);return e.queryToTagMap.get(n)}function Qi(e){return e._path.toString()+"$"+e._queryIdentifier}function Yi(e,t){return e.tagToQueryMap.get(t)}function Ki(e){const t=e.indexOf("$");return i(-1!==t&&t<e.length-1,"Bad queryKey."),{queryId:e.substr(t+1),path:new Ge(e.substr(0,t))}}function $i(e,t,n){const s=e.syncPointTree_.get(t);i(s,"Missing sync point for query tag that we're tracking");return wi(s,n,Bn(e.pendingWriteTree_,t),null)}function Gi(e){return e._queryParams.loadsAllData()&&!e._queryParams.isDefault()?new(i(yi,"Reference.ts has not been loaded"),yi)(e._repo,e._path):e}class Ji{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new Ji(t)}node(){return this.node_}}class Xi{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=st(this.path_,e);return new Xi(this.syncTree_,t)}node(){return Wi(this.syncTree_,this.path_)}}const Zi=function(e,t,n){return e&&"object"==typeof e?(i(".sv"in e,"Unexpected leaf node or priority contents"),"string"==typeof e[".sv"]?es(e[".sv"],t,n):"object"==typeof e[".sv"]?ts(e[".sv"],t):void i(!1,"Unexpected server value: "+JSON.stringify(e,null,2))):e},es=function(e,t,n){if("timestamp"===e)return n.timestamp;i(!1,"Unexpected server value: "+e)},ts=function(e,t,n){e.hasOwnProperty("increment")||i(!1,"Unexpected server value: "+JSON.stringify(e,null,2));const s=e.increment;"number"!=typeof s&&i(!1,"Unexpected increment value: "+s);const r=t.node();if(i(null!=r,"Expected ChildrenNode.EMPTY_NODE for nulls"),!r.isLeafNode())return s;const o=r.getValue();return"number"!=typeof o?s:o+s},ns=function(e,t,n,i){return ss(t,new Xi(n,e),i)},is=function(e,t,n){return ss(e,new Ji(t),n)};function ss(e,t,n){const i=e.getPriority().val(),s=Zi(i,t.getImmediateChild(".priority"),n);let r;if(e.isLeafNode()){const i=e,r=Zi(i.getValue(),t,n);return r!==i.getValue()||s!==i.getPriority().val()?new At(r,jt(s)):e}{const i=e;return r=i,s!==i.getPriority().val()&&(r=r.updatePriority(new At(s))),i.forEachChild(Dt,(e,i)=>{const s=ss(i,t.getImmediateChild(e),n);s!==i&&(r=r.updateImmediateChild(e,s))}),r}}class rs{constructor(e="",t=null,n={children:{},childCount:0}){this.name=e,this.parent=t,this.node=n}}function os(e,t){let n=t instanceof Ge?t:new Ge(t),i=e,s=Xe(n);for(;null!==s;){const e=w(i.node.children,s)||{children:{},childCount:0};i=new rs(s,i,e),n=et(n),s=Xe(n)}return i}function as(e){return e.node.value}function ls(e,t){e.node.value=t,_s(e)}function hs(e){return e.node.childCount>0}function cs(e,t){we(e.node.children,(n,i)=>{t(new rs(n,e,i))})}function us(e,t,n,i){n&&t(e),cs(e,e=>{us(e,t,!0)})}function ds(e){return new Ge(null===e.parent?e.name:ds(e.parent)+"/"+e.name)}function _s(e){null!==e.parent&&function(e,t,n){const i=function(e){return void 0===as(e)&&!hs(e)}(n),s=v(e.node.children,t);i&&s?(delete e.node.children[t],e.node.childCount--,_s(e)):i||s||(e.node.children[t]=n.node,e.node.childCount++,_s(e))}(e.parent,e.name,e)}const ps=/[\[\].#$\/\u0000-\u001F\u007F]/,fs=/[\[\].#$\u0000-\u001F\u007F]/,gs=10485760,ms=function(e){return"string"==typeof e&&0!==e.length&&!ps.test(e)},ys=function(e){return"string"==typeof e&&0!==e.length&&!fs.test(e)},vs=function(e){return null===e||"string"==typeof e||"number"==typeof e&&!de(e)||e&&"object"==typeof e&&v(e,".sv")},ws=function(e,t,n,i){i&&void 0===t||Cs(k(e,"value"),t,n)},Cs=function(e,t,n){const i=n instanceof Ge?new ct(n,e):n;if(void 0===t)throw new Error(e+"contains undefined "+dt(i));if("function"==typeof t)throw new Error(e+"contains a function "+dt(i)+" with contents = "+t.toString());if(de(t))throw new Error(e+"contains "+t.toString()+" "+dt(i));if("string"==typeof t&&t.length>gs/3&&R(t)>gs)throw new Error(e+"contains a string greater than "+gs+" utf8 bytes "+dt(i)+" ('"+t.substring(0,50)+"...')");if(t&&"object"==typeof t){let n=!1,s=!1;if(we(t,(t,r)=>{if(".value"===t)n=!0;else if(".priority"!==t&&".sv"!==t&&(s=!0,!ms(t)))throw new Error(e+" contains an invalid key ("+t+") "+dt(i)+'.  Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"');!function(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=R(t),ut(e)}(i,t),Cs(e,r,i),function(e){const t=e.parts_.pop();e.byteLength_-=R(t),e.parts_.length>0&&(e.byteLength_-=1)}(i)}),n&&s)throw new Error(e+' contains ".value" child '+dt(i)+" in addition to actual children.")}},bs=function(e,t,n,i){const s=k(e,"values");if(!t||"object"!=typeof t||Array.isArray(t))throw new Error(s+" must be an object containing the children to replace.");const r=[];we(t,(e,t)=>{const i=new Ge(e);if(Cs(s,t,st(n,i)),".priority"===tt(i)&&!vs(t))throw new Error(s+"contains an invalid value for '"+i.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(i)}),function(e,t){let n,i;for(n=0;n<t.length;n++){i=t[n];const s=nt(i);for(let t=0;t<s.length;t++)if(".priority"===s[t]&&t===s.length-1);else if(!ms(s[t]))throw new Error(e+"contains an invalid key ("+s[t]+") in path "+i.toString()+'. Keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]"')}t.sort(at);let s=null;for(n=0;n<t.length;n++){if(i=t[n],null!==s&&ht(s,i))throw new Error(e+"contains a path "+s.toString()+" that is ancestor of another path "+i.toString());s=i}}(s,r)},Is=function(e,t,n){if(de(t))throw new Error(k(e,"priority")+"is "+t.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!vs(t))throw new Error(k(e,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Ts=function(e,t,n,i){if(void 0!==n&&!ms(n))throw new Error(k(e,t)+'was an invalid key = "'+n+'".  Firebase keys must be non-empty strings and can\'t contain ".", "#", "$", "/", "[", or "]").')},Es=function(e,t,n,i){if(!ys(n))throw new Error(k(e,t)+'was an invalid path = "'+n+'". Paths must be non-empty strings and can\'t contain ".", "#", "$", "[", or "]"')},Ss=function(e,t){if(".info"===Xe(t))throw new Error(e+" failed = Can't modify data under /.info/")},ks=function(e,t){const n=t.path.toString();if("string"!=typeof t.repoInfo.host||0===t.repoInfo.host.length||!ms(t.repoInfo.namespace)&&"localhost"!==t.repoInfo.host.split(":")[0]||0!==n.length&&!function(e){return e&&(e=e.replace(/^\/*\.info(\/|$)/,"/")),ys(e)}(n))throw new Error(k(e,"url")+'must be a valid firebase URL and the path can\'t contain ".", "#", "$", "[", or "]".')};class Ps{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Ns(e,t){let n=null;for(let i=0;i<t.length;i++){const s=t[i],r=s.getPath();null===n||lt(r,n.path)||(e.eventLists_.push(n),n=null),null===n&&(n={events:[],path:r}),n.events.push(s)}n&&e.eventLists_.push(n)}function Rs(e,t,n){Ns(e,n),As(e,e=>lt(e,t))}function xs(e,t,n){Ns(e,n),As(e,e=>ht(e,t)||ht(t,e))}function As(e,t){e.recursionDepth_++;let n=!0;for(let i=0;i<e.eventLists_.length;i++){const s=e.eventLists_[i];if(s){t(s.path)?(Ds(e.eventLists_[i]),e.eventLists_[i]=null):n=!1}}n&&(e.eventLists_=[]),e.recursionDepth_--}function Ds(e){for(let t=0;t<e.events.length;t++){const n=e.events[t];if(null!==n){e.events[t]=null;const i=n.getEventRunner();se&&ae("event: "+n.toString()),Te(i)}}}const Os="repo_interrupt";class Ls{constructor(e,t,n,i){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=n,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Ps,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=ln(),this.transactionQueueTree_=new rs,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function Ms(e,t,n){if(e.stats_=qe(e.repoInfo_),e.forceRestClient_||("object"==typeof window&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0)e.server_=new on(e.repoInfo_,(t,n,i,s)=>{Ws(e,t,n,i,s)},e.authTokenProvider_,e.appCheckProvider_),setTimeout(()=>Us(e,!0),0);else{if(null!=n){if("object"!=typeof n)throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{m(n)}catch(i){throw new Error("Invalid authOverride provided: "+i)}}e.persistentConnection_=new ft(e.repoInfo_,t,(t,n,i,s)=>{Ws(e,t,n,i,s)},t=>{Us(e,t)},t=>{!function(e,t){we(t,(t,n)=>{Bs(e,t,n)})}(e,t)},e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_}e.authTokenProvider_.addTokenChangeListener(t=>{e.server_.refreshAuthToken(t)}),e.appCheckProvider_.addTokenChangeListener(t=>{e.server_.refreshAppCheckToken(t.token)}),e.statsReporter_=function(e,t){const n=e.toString();return Fe[n]||(Fe[n]=t()),Fe[n]}(e.repoInfo_,()=>new _n(e.stats_,e.server_)),e.infoData_=new an,e.infoSyncTree_=new xi({startListening:(t,n,i,s)=>{let r=[];const o=e.infoData_.getNode(t._path);return o.isEmpty()||(r=Li(e.infoSyncTree_,t._path,o),setTimeout(()=>{s("ok")},0)),r},stopListening:()=>{}}),Bs(e,"connected",!1),e.serverSyncTree_=new xi({startListening:(t,n,i,s)=>(e.server_.listen(t,i,n,(n,i)=>{const r=s(n,i);xs(e.eventQueue_,t._path,r)}),[]),stopListening:(t,n)=>{e.server_.unlisten(t,n)}})}function Fs(e){const t=e.infoData_.getNode(new Ge(".info/serverTimeOffset")).val()||0;return(new Date).getTime()+t}function qs(e){return(t=(t={timestamp:Fs(e)})||{}).timestamp=t.timestamp||(new Date).getTime(),t;var t}function Ws(e,t,n,i,s){e.dataUpdateCount++;const r=new Ge(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let o=[];if(s)if(i){const t=b(n,e=>jt(e));o=function(e,t,n,i){const s=Yi(e,i);if(s){const i=Ki(s),r=i.path,o=i.queryId,a=ot(r,t),l=Nn.fromObject(n);return $i(e,r,new vn(fn(o),a,l))}return[]}(e.serverSyncTree_,r,t,s)}else{const t=jt(n);o=Fi(e.serverSyncTree_,r,t,s)}else if(i){const t=b(n,e=>jt(e));o=function(e,t,n){const i=Nn.fromObject(n);return Bi(e,new vn({fromUser:!1,fromServer:!0,queryId:null,tagged:!1},t,i))}(e.serverSyncTree_,r,t)}else{const t=jt(n);o=Li(e.serverSyncTree_,r,t)}let a=r;o.length>0&&(a=Xs(e,r)),xs(e.eventQueue_,a,o)}function Us(e,t){Bs(e,"connected",t),!1===t&&function(e){Ks(e,"onDisconnectEvents");const t=qs(e),n=ln();un(e.onDisconnect_,Je(),(i,s)=>{const r=ns(i,s,e.serverSyncTree_,t);hn(n,i,r)});let i=[];un(n,Je(),(t,n)=>{i=i.concat(Li(e.serverSyncTree_,t,n));const s=ir(e,t);Xs(e,s)}),e.onDisconnect_=ln(),xs(e.eventQueue_,Je(),i)}(e)}function Bs(e,t,n){const i=new Ge("/.info/"+t),s=jt(n);e.infoData_.updateSnapshot(i,s);const r=Li(e.infoSyncTree_,i,s);xs(e.eventQueue_,i,r)}function Vs(e){return e.nextWriteId_++}function js(e,t,n,i,s){Ks(e,"set",{path:t.toString(),value:n,priority:i});const r=qs(e),o=jt(n,i),a=Wi(e.serverSyncTree_,t),l=is(o,a,r),h=Vs(e),c=Ai(e.serverSyncTree_,t,l,h,!0);Ns(e.eventQueue_,c),e.server_.put(t.toString(),o.val(!0),(n,i)=>{const r="ok"===n;r||ue("set at "+t+" failed: "+n);const o=Oi(e.serverSyncTree_,h,!r);xs(e.eventQueue_,t,o),$s(e,s,n,i)});const u=ir(e,t);Xs(e,u),xs(e.eventQueue_,u,[])}function zs(e,t,n){e.server_.onDisconnectCancel(t.toString(),(i,s)=>{"ok"===i&&cn(e.onDisconnect_,t),$s(e,n,i,s)})}function Hs(e,t,n,i){const s=jt(n);e.server_.onDisconnectPut(t.toString(),s.val(!0),(n,r)=>{"ok"===n&&hn(e.onDisconnect_,t,s),$s(e,i,n,r)})}function Qs(e,t,n){let i;i=".info"===Xe(t._path)?Mi(e.infoSyncTree_,t,n):Mi(e.serverSyncTree_,t,n),Rs(e.eventQueue_,t._path,i)}function Ys(e){e.persistentConnection_&&e.persistentConnection_.interrupt(Os)}function Ks(e,...t){let n="";e.persistentConnection_&&(n=e.persistentConnection_.id+":"),ae(n,...t)}function $s(e,t,n,i){t&&Te(()=>{if("ok"===n)t(null);else{const e=(n||"error").toUpperCase();let s=e;i&&(s+=": "+i);const r=new Error(s);r.code=e,t(r)}})}function Gs(e,t,n){return Wi(e.serverSyncTree_,t,n)||Bt.EMPTY_NODE}function Js(e,t=e.transactionQueueTree_){if(t||nr(e,t),as(t)){const n=er(e,t);i(n.length>0,"Sending zero length transaction queue");n.every(e=>0===e.status)&&function(e,t,n){const s=n.map(e=>e.currentWriteId),r=Gs(e,t,s);let o=r;const a=r.hash();for(let c=0;c<n.length;c++){const e=n[c];i(0===e.status,"tryToSendTransactionQueue_: items in queue should all be run."),e.status=1,e.retryCount++;const s=ot(t,e.path);o=o.updateChild(s,e.currentOutputSnapshotRaw)}const l=o.val(!0),h=t;e.server_.put(h.toString(),l,i=>{Ks(e,"transaction put response",{path:h.toString(),status:i});let s=[];if("ok"===i){const i=[];for(let t=0;t<n.length;t++)n[t].status=2,s=s.concat(Oi(e.serverSyncTree_,n[t].currentWriteId)),n[t].onComplete&&i.push(()=>n[t].onComplete(null,!0,n[t].currentOutputSnapshotResolved)),n[t].unwatcher();nr(e,os(e.transactionQueueTree_,t)),Js(e,e.transactionQueueTree_),xs(e.eventQueue_,t,s);for(let e=0;e<i.length;e++)Te(i[e])}else{if("datastale"===i)for(let e=0;e<n.length;e++)3===n[e].status?n[e].status=4:n[e].status=0;else{ue("transaction at "+h.toString()+" failed: "+i);for(let e=0;e<n.length;e++)n[e].status=4,n[e].abortReason=i}Xs(e,t)}},a)}(e,ds(t),n)}else hs(t)&&cs(t,t=>{Js(e,t)})}function Xs(e,t){const n=Zs(e,t),s=ds(n);return function(e,t,n){if(0===t.length)return;const s=[];let r=[];const o=t.filter(e=>0===e.status),a=o.map(e=>e.currentWriteId);for(let l=0;l<t.length;l++){const o=t[l],h=ot(n,o.path);let c,u=!1;if(i(null!==h,"rerunTransactionsUnderNode_: relativePath should not be null."),4===o.status)u=!0,c=o.abortReason,r=r.concat(Oi(e.serverSyncTree_,o.currentWriteId,!0));else if(0===o.status)if(o.retryCount>=25)u=!0,c="maxretry",r=r.concat(Oi(e.serverSyncTree_,o.currentWriteId,!0));else{const n=Gs(e,o.path,a);o.currentInputSnapshot=n;const i=t[l].update(n.val());if(void 0!==i){Cs("transaction failed: Data returned ",i,o.path);let t=jt(i);"object"==typeof i&&null!=i&&v(i,".priority")||(t=t.updatePriority(n.getPriority()));const s=o.currentWriteId,l=qs(e),h=is(t,n,l);o.currentOutputSnapshotRaw=t,o.currentOutputSnapshotResolved=h,o.currentWriteId=Vs(e),a.splice(a.indexOf(s),1),r=r.concat(Ai(e.serverSyncTree_,o.path,h,o.currentWriteId,o.applyLocally)),r=r.concat(Oi(e.serverSyncTree_,s,!0))}else u=!0,c="nodata",r=r.concat(Oi(e.serverSyncTree_,o.currentWriteId,!0))}xs(e.eventQueue_,n,r),r=[],u&&(t[l].status=2,function(e){setTimeout(e,Math.floor(0))}(t[l].unwatcher),t[l].onComplete&&("nodata"===c?s.push(()=>t[l].onComplete(null,!1,t[l].currentInputSnapshot)):s.push(()=>t[l].onComplete(new Error(c),!1,null))))}nr(e,e.transactionQueueTree_);for(let i=0;i<s.length;i++)Te(s[i]);Js(e,e.transactionQueueTree_)}(e,er(e,n),s),s}function Zs(e,t){let n,i=e.transactionQueueTree_;for(n=Xe(t);null!==n&&void 0===as(i);)i=os(i,n),n=Xe(t=et(t));return i}function er(e,t){const n=[];return tr(e,t,n),n.sort((e,t)=>e.order-t.order),n}function tr(e,t,n){const i=as(t);if(i)for(let s=0;s<i.length;s++)n.push(i[s]);cs(t,t=>{tr(e,t,n)})}function nr(e,t){const n=as(t);if(n){let e=0;for(let t=0;t<n.length;t++)2!==n[t].status&&(n[e]=n[t],e++);n.length=e,ls(t,n.length>0?n:void 0)}cs(t,t=>{nr(e,t)})}function ir(e,t){const n=ds(Zs(e,t)),i=os(e.transactionQueueTree_,t);return function(e,t){let n=e.parent;for(;null!==n;){if(t(n))return!0;n=n.parent}}(i,t=>{sr(e,t)}),sr(e,i),us(i,t=>{sr(e,t)}),n}function sr(e,t){const n=as(t);if(n){const s=[];let r=[],o=-1;for(let t=0;t<n.length;t++)3===n[t].status?(i(o===t-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),o=t):1===n[t].status?(i(o===t-1,"All SENT items should be at beginning of queue."),o=t,n[t].status=3,n[t].abortReason="set"):(i(0===n[t].status,"Unexpected transaction status in abort"),n[t].unwatcher(),r=r.concat(Oi(e.serverSyncTree_,n[t].currentWriteId,!0)),n[t].onComplete&&s.push(n[t].onComplete.bind(null,new Error("set"),!1,null)));-1===o?ls(t,void 0):n.length=o+1,xs(e.eventQueue_,ds(t),r);for(let e=0;e<s.length;e++)Te(s[e])}}const rr=function(e,t){const n=or(e),i=n.namespace;"firebase.com"===n.domain&&ce(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),i&&"undefined"!==i||"localhost"===n.domain||ce("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||"undefined"!=typeof window&&window.location&&window.location.protocol&&-1!==window.location.protocol.indexOf("https:")&&ue("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");const s="ws"===n.scheme||"wss"===n.scheme;return{repoInfo:new De(n.host,n.secure,i,s,t,"",i!==n.subdomain),path:new Ge(n.pathString)}},or=function(e){let t="",n="",i="",s="",r="",o=!0,a="https",l=443;if("string"==typeof e){let h=e.indexOf("//");h>=0&&(a=e.substring(0,h-1),e=e.substring(h+2));let c=e.indexOf("/");-1===c&&(c=e.length);let u=e.indexOf("?");-1===u&&(u=e.length),t=e.substring(0,Math.min(c,u)),c<u&&(s=function(e){let t="";const n=e.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let e=n[s];try{e=decodeURIComponent(e.replace(/\+/g," "))}catch(i){}t+="/"+e}return t}(e.substring(c,u)));const d=function(e){const t={};"?"===e.charAt(0)&&(e=e.substring(1));for(const n of e.split("&")){if(0===n.length)continue;const i=n.split("=");2===i.length?t[decodeURIComponent(i[0])]=decodeURIComponent(i[1]):ue(`Invalid query segment '${n}' in query '${e}'`)}return t}(e.substring(Math.min(e.length,u)));h=t.indexOf(":"),h>=0?(o="https"===a||"wss"===a,l=parseInt(t.substring(h+1),10)):h=t.length;const _=t.slice(0,h);if("localhost"===_.toLowerCase())n="localhost";else if(_.split(".").length<=2)n=_;else{const e=t.indexOf(".");i=t.substring(0,e).toLowerCase(),n=t.substring(e+1),r=i}"ns"in d&&(r=d.ns)}return{host:t,port:l,domain:n,subdomain:i,secure:o,scheme:a,pathString:s,namespace:r}},ar="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",lr=function(){let e=0;const t=[];return function(n){const s=n===e;let r;e=n;const o=new Array(8);for(r=7;r>=0;r--)o[r]=ar.charAt(n%64),n=Math.floor(n/64);i(0===n,"Cannot push at time == 0");let a=o.join("");if(s){for(r=11;r>=0&&63===t[r];r--)t[r]=0;t[r]++}else for(r=0;r<12;r++)t[r]=Math.floor(64*Math.random());for(r=0;r<12;r++)a+=ar.charAt(t[r]);return i(20===a.length,"nextPushId: Length should be 20."),a}}();class hr{constructor(e,t,n,i){this.eventType=e,this.eventRegistration=t,this.snapshot=n,this.prevName=i}getPath(){const e=this.snapshot.ref;return"value"===this.eventType?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+m(this.snapshot.exportVal())}}class cr{constructor(e,t,n){this.eventRegistration=e,this.error=t,this.path=n}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}class ur{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return i(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||void 0!==this.snapshotCallback.userCallback&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}let dr=class{constructor(e,t){this._repo=e,this._path=t}cancel(){const e=new p;return zs(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Ss("OnDisconnect.remove",this._path);const e=new p;return Hs(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Ss("OnDisconnect.set",this._path),ws("OnDisconnect.set",e,this._path,!1);const t=new p;return Hs(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){Ss("OnDisconnect.setWithPriority",this._path),ws("OnDisconnect.setWithPriority",e,this._path,!1),Is("OnDisconnect.setWithPriority",t);const n=new p;return function(e,t,n,i,s){const r=jt(n,i);e.server_.onDisconnectPut(t.toString(),r.val(!0),(n,i)=>{"ok"===n&&hn(e.onDisconnect_,t,r),$s(0,s,n,i)})}(this._repo,this._path,e,t,n.wrapCallback(()=>{})),n.promise}update(e){Ss("OnDisconnect.update",this._path),bs("OnDisconnect.update",e,this._path);const t=new p;return function(e,t,n,i){if(C(n))return ae("onDisconnect().update() called with empty data.  Don't do anything."),void $s(0,i,"ok",void 0);e.server_.onDisconnectMerge(t.toString(),n,(s,r)=>{"ok"===s&&we(n,(n,i)=>{const s=jt(i);hn(e.onDisconnect_,st(t,n),s)}),$s(0,i,s,r)})}(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}};class _r{constructor(e,t,n,i){this._repo=e,this._path=t,this._queryParams=n,this._orderByCalled=i}get key(){return rt(this._path)?null:tt(this._path)}get ref(){return new mr(this._repo,this._path)}get _queryIdentifier(){const e=rn(this._queryParams),t=ye(e);return"{}"===t?"default":t}get _queryObject(){return rn(this._queryParams)}isEqual(e){if(!((e=x(e))instanceof _r))return!1;const t=this._repo===e._repo,n=lt(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return t&&n&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+function(e){let t="";for(let n=e.pieceNum_;n<e.pieces_.length;n++)""!==e.pieces_[n]&&(t+="/"+encodeURIComponent(String(e.pieces_[n])));return t||"/"}(this._path)}}function pr(e,t){if(!0===e._orderByCalled)throw new Error(t+": You can't combine multiple orderBy calls.")}function fr(e){let t=null,n=null;if(e.hasStart()&&(t=e.getIndexStartValue()),e.hasEnd()&&(n=e.getIndexEndValue()),e.getIndex()===wt){const i="Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",s="Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";if(e.hasStart()){if(e.getIndexStartName()!==_e)throw new Error(i);if("string"!=typeof t)throw new Error(s)}if(e.hasEnd()){if(e.getIndexEndName()!==pe)throw new Error(i);if("string"!=typeof n)throw new Error(s)}}else if(e.getIndex()===Dt){if(null!=t&&!vs(t)||null!=n&&!vs(n))throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).")}else if(i(e.getIndex()instanceof zt||e.getIndex()===Ht,"unknown index type."),null!=t&&"object"==typeof t||null!=n&&"object"==typeof n)throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.")}function gr(e){if(e.hasStart()&&e.hasEnd()&&e.hasLimit()&&!e.hasAnchoredLimit())throw new Error("Query: Can't combine startAt(), startAfter(), endAt(), endBefore(), and limit(). Use limitToFirst() or limitToLast() instead.")}class mr extends _r{constructor(e,t){super(e,t,new Zt,!1)}get parent(){const e=it(this._path);return null===e?null:new mr(this._repo,e)}get root(){let e=this;for(;null!==e.parent;)e=e.parent;return e}}let yr=class e{constructor(e,t,n){this._node=e,this.ref=t,this._index=n}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(t){const n=new Ge(t),i=Cr(this.ref,t);return new e(this._node.getChild(n),i,Dt)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(t){if(this._node.isLeafNode())return!1;return!!this._node.forEachChild(this._index,(n,i)=>t(new e(i,Cr(this.ref,n),Dt)))}hasChild(e){const t=new Ge(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return!this._node.isLeafNode()&&!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}};function vr(e,t){return(e=x(e))._checkNotDeleted("ref"),void 0!==t?Cr(e._root,t):e._root}function wr(e,t){(e=x(e))._checkNotDeleted("refFromURL");const n=rr(t,e._repo.repoInfo_.nodeAdmin);ks("refFromURL",n);const i=n.repoInfo;return e._repo.repoInfo_.isCustomHost()||i.host===e._repo.repoInfo_.host||ce("refFromURL: Host name does not match the current database: (found "+i.host+" but expected "+e._repo.repoInfo_.host+")"),vr(e,n.path.toString())}function Cr(e,t){var n,i,s;return null===Xe((e=x(e))._path)?(n="child",i="path",(s=t)&&(s=s.replace(/^\/*\.info(\/|$)/,"/")),Es(n,i,s)):Es("child","path",t),new mr(e._repo,st(e._path,t))}function br(e,t){e=x(e),Ss("set",e._path),ws("set",t,e._path,!1);const n=new p;return js(e._repo,e._path,t,null,n.wrapCallback(()=>{})),n.promise}function Ir(e,t){bs("update",t,e._path);const n=new p;return function(e,t,n,i){Ks(e,"update",{path:t.toString(),value:n});let s=!0;const r=qs(e),o={};if(we(n,(n,i)=>{s=!1,o[n]=ns(st(t,n),jt(i),e.serverSyncTree_,r)}),s)ae("update() called with empty data.  Don't do anything."),$s(0,i,"ok",void 0);else{const s=Vs(e),r=Di(e.serverSyncTree_,t,o,s);Ns(e.eventQueue_,r),e.server_.merge(t.toString(),n,(n,r)=>{const o="ok"===n;o||ue("update at "+t+" failed: "+n);const a=Oi(e.serverSyncTree_,s,!o),l=a.length>0?Xs(e,t):t;xs(e.eventQueue_,l,a),$s(0,i,n,r)}),we(n,n=>{const i=ir(e,st(t,n));Xs(e,i)}),xs(e.eventQueue_,t,[])}}(e._repo,e._path,t,n.wrapCallback(()=>{})),n.promise}function Tr(e){e=x(e);const t=new ur(()=>{}),n=new Er(t);return function(e,t,n){const i=Ui(e.serverSyncTree_,t);return null!=i?Promise.resolve(i):e.server_.get(t).then(i=>{const s=jt(i).withIndex(t._queryParams.getIndex());let r;if(qi(e.serverSyncTree_,t,n,!0),t._queryParams.loadsAllData())r=Li(e.serverSyncTree_,t._path,s);else{const n=Hi(e.serverSyncTree_,t);r=Fi(e.serverSyncTree_,t._path,s,n)}return xs(e.eventQueue_,t._path,r),Mi(e.serverSyncTree_,t,n,null,!0),s},n=>(Ks(e,"get for query "+m(t)+" failed: "+n),Promise.reject(new Error(n))))}(e._repo,e,n).then(t=>new yr(t,new mr(e._repo,e._path),e._queryParams.getIndex()))}class Er{constructor(e){this.callbackContext=e}respondsTo(e){return"value"===e}createEvent(e,t){const n=t._queryParams.getIndex();return new hr("value",this,new yr(e.snapshotNode,new mr(t._repo,t._path),n))}getEventRunner(e){return"cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new cr(this,e,t):null}matches(e){return e instanceof Er&&(!e.callbackContext||!this.callbackContext||e.callbackContext.matches(this.callbackContext))}hasAnyCallback(){return null!==this.callbackContext}}class Sr{constructor(e,t){this.eventType=e,this.callbackContext=t}respondsTo(e){let t="children_added"===e?"child_added":e;return t="children_removed"===t?"child_removed":t,this.eventType===t}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new cr(this,e,t):null}createEvent(e,t){i(null!=e.childName,"Child events should have a childName.");const n=Cr(new mr(t._repo,t._path),e.childName),s=t._queryParams.getIndex();return new hr(e.type,this,new yr(e.snapshotNode,n,s),e.prevName)}getEventRunner(e){return"cancel"===e.getEventType()?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,e.prevName)}matches(e){return e instanceof Sr&&(this.eventType===e.eventType&&(!this.callbackContext||!e.callbackContext||this.callbackContext.matches(e.callbackContext)))}hasAnyCallback(){return!!this.callbackContext}}function kr(e,t,n,i,s){let r;if("object"==typeof i&&(r=void 0,s=i),"function"==typeof i&&(r=i),s&&s.onlyOnce){const t=n,i=(n,i)=>{Qs(e._repo,e,a),t(n,i)};i.userCallback=n.userCallback,i.context=n.context,n=i}const o=new ur(n,r||void 0),a="value"===t?new Er(o):new Sr(t,o);return function(e,t,n){let i;i=".info"===Xe(t._path)?qi(e.infoSyncTree_,t,n):qi(e.serverSyncTree_,t,n),Rs(e.eventQueue_,t._path,i)}(e._repo,e,a),()=>Qs(e._repo,e,a)}function Pr(e,t,n,i){return kr(e,"value",t,n,i)}function Nr(e,t,n,i){return kr(e,"child_added",t,n,i)}function Rr(e,t,n,i){return kr(e,"child_changed",t,n,i)}function xr(e,t,n,i){return kr(e,"child_moved",t,n,i)}function Ar(e,t,n,i){return kr(e,"child_removed",t,n,i)}function Dr(e,t,n){let i=null;const s=n?new ur(n):null;"value"===t?i=new Er(s):t&&(i=new Sr(t,s)),Qs(e._repo,e,i)}class Or{}class Lr extends Or{constructor(e,t){super(),this._value=e,this._key=t,this.type="endAt"}_apply(e){ws("endAt",this._value,e._path,!0);const t=tn(e._queryParams,this._value,this._key);if(gr(t),fr(t),e._queryParams.hasEnd())throw new Error("endAt: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new _r(e._repo,e._path,t,e._orderByCalled)}}class Mr extends Or{constructor(e,t){super(),this._value=e,this._key=t,this.type="endBefore"}_apply(e){ws("endBefore",this._value,e._path,!1);const t=function(e,t,n){let i;return i=e.index_===wt||n?tn(e,t,n):tn(e,t,_e),i.endBeforeSet_=!0,i}(e._queryParams,this._value,this._key);if(gr(t),fr(t),e._queryParams.hasEnd())throw new Error("endBefore: Starting point was already set (by another call to endAt, endBefore or equalTo).");return new _r(e._repo,e._path,t,e._orderByCalled)}}class Fr extends Or{constructor(e,t){super(),this._value=e,this._key=t,this.type="startAt"}_apply(e){ws("startAt",this._value,e._path,!0);const t=en(e._queryParams,this._value,this._key);if(gr(t),fr(t),e._queryParams.hasStart())throw new Error("startAt: Starting point was already set (by another call to startAt, startBefore or equalTo).");return new _r(e._repo,e._path,t,e._orderByCalled)}}class qr extends Or{constructor(e,t){super(),this._value=e,this._key=t,this.type="startAfter"}_apply(e){ws("startAfter",this._value,e._path,!1);const t=function(e,t,n){let i;return i=e.index_===wt||n?en(e,t,n):en(e,t,pe),i.startAfterSet_=!0,i}(e._queryParams,this._value,this._key);if(gr(t),fr(t),e._queryParams.hasStart())throw new Error("startAfter: Starting point was already set (by another call to startAt, startAfter, or equalTo).");return new _r(e._repo,e._path,t,e._orderByCalled)}}class Wr extends Or{constructor(e){super(),this._limit=e,this.type="limitToFirst"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToFirst: Limit was already set (by another call to limitToFirst or limitToLast).");return new _r(e._repo,e._path,function(e,t){const n=e.copy();return n.limitSet_=!0,n.limit_=t,n.viewFrom_="l",n}(e._queryParams,this._limit),e._orderByCalled)}}class Ur extends Or{constructor(e){super(),this._limit=e,this.type="limitToLast"}_apply(e){if(e._queryParams.hasLimit())throw new Error("limitToLast: Limit was already set (by another call to limitToFirst or limitToLast).");return new _r(e._repo,e._path,function(e,t){const n=e.copy();return n.limitSet_=!0,n.limit_=t,n.viewFrom_="r",n}(e._queryParams,this._limit),e._orderByCalled)}}class Br extends Or{constructor(e){super(),this._path=e,this.type="orderByChild"}_apply(e){pr(e,"orderByChild");const t=new Ge(this._path);if(rt(t))throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");const n=new zt(t),i=nn(e._queryParams,n);return fr(i),new _r(e._repo,e._path,i,!0)}}class Vr extends Or{constructor(){super(...arguments),this.type="orderByKey"}_apply(e){pr(e,"orderByKey");const t=nn(e._queryParams,wt);return fr(t),new _r(e._repo,e._path,t,!0)}}class jr extends Or{constructor(){super(...arguments),this.type="orderByPriority"}_apply(e){pr(e,"orderByPriority");const t=nn(e._queryParams,Dt);return fr(t),new _r(e._repo,e._path,t,!0)}}class zr extends Or{constructor(){super(...arguments),this.type="orderByValue"}_apply(e){pr(e,"orderByValue");const t=nn(e._queryParams,Ht);return fr(t),new _r(e._repo,e._path,t,!0)}}class Hr extends Or{constructor(e,t){super(),this._value=e,this._key=t,this.type="equalTo"}_apply(e){if(ws("equalTo",this._value,e._path,!1),e._queryParams.hasStart())throw new Error("equalTo: Starting point was already set (by another call to startAt/startAfter or equalTo).");if(e._queryParams.hasEnd())throw new Error("equalTo: Ending point was already set (by another call to endAt/endBefore or equalTo).");return new Lr(this._value,this._key)._apply(new Fr(this._value,this._key)._apply(e))}}function Qr(e,...t){let n=x(e);for(const i of t)n=i._apply(n);return n}!function(e){i(!mi,"__referenceConstructor has already been defined"),mi=e}(mr),function(e){i(!yi,"__referenceConstructor has already been defined"),yi=e}(mr);const Yr={};let Kr=!1;function $r(e,t,n,i,s){let r=i||e.options.databaseURL;void 0===r&&(e.options.projectId||ce("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),ae("Using default host for project ",e.options.projectId),r=`${e.options.projectId}-default-rtdb.firebaseio.com`);let o,a,l=rr(r,s),h=l.repoInfo;"undefined"!=typeof process&&process.env&&(a=process.env.FIREBASE_DATABASE_EMULATOR_HOST),a?(o=!0,r=`http://${a}?ns=${h.namespace}`,l=rr(r,s),h=l.repoInfo):o=!l.repoInfo.secure;const c=s&&o?new Pe(Pe.OWNER):new ke(e.name,e.options,t);ks("Invalid Firebase Database URL",l),rt(l.path)||ce("Database URL must point to the root of a Firebase Database (not including a child path).");const u=function(e,t,n,i){let s=Yr[t.name];s||(s={},Yr[t.name]=s);let r=s[e.toURLString()];r&&ce("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.");return r=new Ls(e,Kr,n,i),s[e.toURLString()]=r,r}(h,e,c,new Se(e,n));return new Gr(u,e)}let Gr=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(Ms(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new mr(this._repo,Je())),this._rootInternal}_delete(){return null!==this._rootInternal&&(!function(e,t){const n=Yr[t];n&&n[e.key]===e||ce(`Database ${t}(${e.repoInfo_}) has already been deleted.`),Ys(e),delete n[e.key]}(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){null===this._rootInternal&&ce("Cannot call "+e+" on a deleted database.")}};function Jr(){He.IS_TRANSPORT_INITIALIZED&&ue("Transport has already been initialized. Please call this function before calling ref or setting up a listener")}function Xr(){Jr(),Be.forceDisallow()}function Zr(){Jr(),ze.forceDisallow(),Be.forceAllow()}function eo(e,t,n,i={}){(e=x(e))._checkNotDeleted("useEmulator");const s=`${t}:${n}`,r=e._repoInternal;if(e._instanceStarted){if(s===e._repoInternal.repoInfo_.host&&I(i,r.repoInfo_.emulatorOptions))return;ce("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)i.mockUserToken&&ce('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Pe(Pe.OWNER);else if(i.mockUserToken){const t="string"==typeof i.mockUserToken?i.mockUserToken:function(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||"demo-project",i=e.iat||0,s=e.sub||e.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const r={iss:`https://securetoken.google.com/${n}`,aud:n,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}},...e};return[h(JSON.stringify({alg:"none",type:"JWT"})),h(JSON.stringify(r)),""].join(".")}(i.mockUserToken,e.app.options.projectId);o=new Pe(t)}A(t)&&async function(e){(await fetch(e,{credentials:"include"})).ok}(t),function(e,t,n,i){const s=t.lastIndexOf(":"),r=A(t.substring(0,s));e.repoInfo_=new De(t,r,e.repoInfo_.namespace,e.repoInfo_.webSocketOnly,e.repoInfo_.nodeAdmin,e.repoInfo_.persistenceKey,e.repoInfo_.includeNamespaceInQueryParams,!0,n),i&&(e.authTokenProvider_=i)}(r,s,i,o)}function to(e){var t;(e=x(e))._checkNotDeleted("goOnline"),(t=e._repo).persistentConnection_&&t.persistentConnection_.resume(Os)}function no(e,t){oe(e,t)}const io={".sv":"timestamp"};let so=class{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}};function ro(e,t,n){if(e=x(e),Ss("Reference.transaction",e._path),".length"===e.key||".keys"===e.key)throw"Reference.transaction failed: "+e.key+" is a read-only object.";const s=n?.applyLocally??!0,r=new p,o=Pr(e,()=>{});return function(e,t,n,s,r,o){Ks(e,"transaction on "+t);const a={path:t,update:n,onComplete:s,status:null,order:te(),applyLocally:o,retryCount:0,unwatcher:r,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},l=Gs(e,t,void 0);a.currentInputSnapshot=l;const h=a.update(l.val());if(void 0===h)a.unwatcher(),a.currentOutputSnapshotRaw=null,a.currentOutputSnapshotResolved=null,a.onComplete&&a.onComplete(null,!1,a.currentInputSnapshot);else{Cs("transaction failed: Data returned ",h,a.path),a.status=0;const n=os(e.transactionQueueTree_,t),s=as(n)||[];let r;s.push(a),ls(n,s),"object"==typeof h&&null!==h&&v(h,".priority")?(r=w(h,".priority"),i(vs(r),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):r=(Wi(e.serverSyncTree_,t)||Bt.EMPTY_NODE).getPriority().val();const o=qs(e),c=jt(h,r),u=is(c,l,o);a.currentOutputSnapshotRaw=c,a.currentOutputSnapshotResolved=u,a.currentWriteId=Vs(e);const d=Ai(e.serverSyncTree_,t,u,a.currentWriteId,a.applyLocally);xs(e.eventQueue_,t,d),Js(e,e.transactionQueueTree_)}}(e._repo,e._path,t,(t,n,i)=>{let s=null;t?r.reject(t):(s=new yr(i,new mr(e._repo,e._path),Dt),r.resolve(new so(n,s)))},o,s),r.promise}var oo;ft.prototype.simpleListen=function(e,t){this.sendRequest("q",{p:e},t)},ft.prototype.echo=function(e,t){this.sendRequest("echo",{d:e},t)},K(t.SDK_VERSION),t._registerComponent(new D("database",(e,{instanceIdentifier:t})=>$r(e.getProvider("app").getImmediate(),e.getProvider("auth-internal"),e.getProvider("app-check-internal"),t),"PUBLIC").setMultipleInstances(!0)),t.registerVersion(H,Q,oo),t.registerVersion(H,Q,"esm2020");const ao=new z("@firebase/database-compat"),lo=function(e){const t="FIREBASE WARNING: "+e;ao.warn(t)};class ho{constructor(e){this._delegate=e}cancel(e){S("OnDisconnect.cancel",0,1,arguments.length),P("OnDisconnect.cancel","onComplete",e,!0);const t=this._delegate.cancel();return e&&t.then(()=>e(null),t=>e(t)),t}remove(e){S("OnDisconnect.remove",0,1,arguments.length),P("OnDisconnect.remove","onComplete",e,!0);const t=this._delegate.remove();return e&&t.then(()=>e(null),t=>e(t)),t}set(e,t){S("OnDisconnect.set",1,2,arguments.length),P("OnDisconnect.set","onComplete",t,!0);const n=this._delegate.set(e);return t&&n.then(()=>t(null),e=>t(e)),n}setWithPriority(e,t,n){S("OnDisconnect.setWithPriority",2,3,arguments.length),P("OnDisconnect.setWithPriority","onComplete",n,!0);const i=this._delegate.setWithPriority(e,t);return n&&i.then(()=>n(null),e=>n(e)),i}update(e,t){if(S("OnDisconnect.update",1,2,arguments.length),Array.isArray(e)){const t={};for(let n=0;n<e.length;++n)t[""+n]=e[n];e=t,lo("Passing an Array to firebase.database.onDisconnect().update() is deprecated. Use set() if you want to overwrite the existing data, or an Object with integer keys if you really do want to only update some of the children.")}P("OnDisconnect.update","onComplete",t,!0);const n=this._delegate.update(e);return t&&n.then(()=>t(null),e=>t(e)),n}}class co{constructor(e,t){this.committed=e,this.snapshot=t}toJSON(){return S("TransactionResult.toJSON",0,1,arguments.length),{committed:this.committed,snapshot:this.snapshot.toJSON()}}}class uo{constructor(e,t){this._database=e,this._delegate=t}val(){return S("DataSnapshot.val",0,0,arguments.length),this._delegate.val()}exportVal(){return S("DataSnapshot.exportVal",0,0,arguments.length),this._delegate.exportVal()}toJSON(){return S("DataSnapshot.toJSON",0,1,arguments.length),this._delegate.toJSON()}exists(){return S("DataSnapshot.exists",0,0,arguments.length),this._delegate.exists()}child(e){return S("DataSnapshot.child",0,1,arguments.length),e=String(e),Es("DataSnapshot.child","path",e),new uo(this._database,this._delegate.child(e))}hasChild(e){return S("DataSnapshot.hasChild",1,1,arguments.length),Es("DataSnapshot.hasChild","path",e),this._delegate.hasChild(e)}getPriority(){return S("DataSnapshot.getPriority",0,0,arguments.length),this._delegate.priority}forEach(e){return S("DataSnapshot.forEach",1,1,arguments.length),P("DataSnapshot.forEach","action",e,!1),this._delegate.forEach(t=>e(new uo(this._database,t)))}hasChildren(){return S("DataSnapshot.hasChildren",0,0,arguments.length),this._delegate.hasChildren()}get key(){return this._delegate.key}numChildren(){return S("DataSnapshot.numChildren",0,0,arguments.length),this._delegate.size}getRef(){return S("DataSnapshot.ref",0,0,arguments.length),new po(this._database,this._delegate.ref)}get ref(){return this.getRef()}}class _o{constructor(e,t){this.database=e,this._delegate=t}on(e,t,n,i){S("Query.on",2,4,arguments.length),P("Query.on","callback",t,!1);const s=_o.getCancelAndContextArgs_("Query.on",n,i),r=(e,n)=>{t.call(s.context,new uo(this.database,e),n)};r.userCallback=t,r.context=s.context;const o=s.cancel?.bind(s.context);switch(e){case"value":return Pr(this._delegate,r,o),t;case"child_added":return Nr(this._delegate,r,o),t;case"child_removed":return Ar(this._delegate,r,o),t;case"child_changed":return Rr(this._delegate,r,o),t;case"child_moved":return xr(this._delegate,r,o),t;default:throw new Error(k("Query.on","eventType")+'must be a valid event type = "value", "child_added", "child_removed", "child_changed", or "child_moved".')}}off(e,t,n){if(S("Query.off",0,3,arguments.length),function(e,t){if(void 0!==t)switch(t){case"value":case"child_added":case"child_removed":case"child_changed":case"child_moved":break;default:throw new Error(k(e,"eventType")+'must be a valid event type = "value", "child_added", "child_removed", "child_changed", or "child_moved".')}}("Query.off",e),P("Query.off","callback",t,!0),N("Query.off","context",n),t){const i=()=>{};i.userCallback=t,i.context=n,Dr(this._delegate,e,i)}else Dr(this._delegate,e)}get(){return Tr(this._delegate).then(e=>new uo(this.database,e))}once(e,t,n,i){S("Query.once",1,4,arguments.length),P("Query.once","callback",t,!0);const s=_o.getCancelAndContextArgs_("Query.once",n,i),r=new p,o=(e,n)=>{const i=new uo(this.database,e);t&&t.call(s.context,i,n),r.resolve(i)};o.userCallback=t,o.context=s.context;const a=e=>{s.cancel&&s.cancel.call(s.context,e),r.reject(e)};switch(e){case"value":Pr(this._delegate,o,a,{onlyOnce:!0});break;case"child_added":Nr(this._delegate,o,a,{onlyOnce:!0});break;case"child_removed":Ar(this._delegate,o,a,{onlyOnce:!0});break;case"child_changed":Rr(this._delegate,o,a,{onlyOnce:!0});break;case"child_moved":xr(this._delegate,o,a,{onlyOnce:!0});break;default:throw new Error(k("Query.once","eventType")+'must be a valid event type = "value", "child_added", "child_removed", "child_changed", or "child_moved".')}return r.promise}limitToFirst(e){return S("Query.limitToFirst",1,1,arguments.length),new _o(this.database,Qr(this._delegate,function(e){if("number"!=typeof e||Math.floor(e)!==e||e<=0)throw new Error("limitToFirst: First argument must be a positive integer.");return new Wr(e)}(e)))}limitToLast(e){return S("Query.limitToLast",1,1,arguments.length),new _o(this.database,Qr(this._delegate,function(e){if("number"!=typeof e||Math.floor(e)!==e||e<=0)throw new Error("limitToLast: First argument must be a positive integer.");return new Ur(e)}(e)))}orderByChild(e){return S("Query.orderByChild",1,1,arguments.length),new _o(this.database,Qr(this._delegate,function(e){if("$key"===e)throw new Error('orderByChild: "$key" is invalid.  Use orderByKey() instead.');if("$priority"===e)throw new Error('orderByChild: "$priority" is invalid.  Use orderByPriority() instead.');if("$value"===e)throw new Error('orderByChild: "$value" is invalid.  Use orderByValue() instead.');return Es("orderByChild","path",e),new Br(e)}(e)))}orderByKey(){return S("Query.orderByKey",0,0,arguments.length),new _o(this.database,Qr(this._delegate,new Vr))}orderByPriority(){return S("Query.orderByPriority",0,0,arguments.length),new _o(this.database,Qr(this._delegate,new jr))}orderByValue(){return S("Query.orderByValue",0,0,arguments.length),new _o(this.database,Qr(this._delegate,new zr))}startAt(e=null,t){return S("Query.startAt",0,2,arguments.length),new _o(this.database,Qr(this._delegate,function(e=null,t){return Ts("startAt","key",t),new Fr(e,t)}(e,t)))}startAfter(e=null,t){return S("Query.startAfter",0,2,arguments.length),new _o(this.database,Qr(this._delegate,function(e,t){return Ts("startAfter","key",t),new qr(e,t)}(e,t)))}endAt(e=null,t){return S("Query.endAt",0,2,arguments.length),new _o(this.database,Qr(this._delegate,function(e,t){return Ts("endAt","key",t),new Lr(e,t)}(e,t)))}endBefore(e=null,t){return S("Query.endBefore",0,2,arguments.length),new _o(this.database,Qr(this._delegate,function(e,t){return Ts("endBefore","key",t),new Mr(e,t)}(e,t)))}equalTo(e,t){return S("Query.equalTo",1,2,arguments.length),new _o(this.database,Qr(this._delegate,function(e,t){return Ts("equalTo","key",t),new Hr(e,t)}(e,t)))}toString(){return S("Query.toString",0,0,arguments.length),this._delegate.toString()}toJSON(){return S("Query.toJSON",0,1,arguments.length),this._delegate.toJSON()}isEqual(e){if(S("Query.isEqual",1,1,arguments.length),!(e instanceof _o)){throw new Error("Query.isEqual failed: First argument must be an instance of firebase.database.Query.")}return this._delegate.isEqual(e._delegate)}static getCancelAndContextArgs_(e,t,n){const i={cancel:void 0,context:void 0};if(t&&n)i.cancel=t,P(e,"cancel",i.cancel,!0),i.context=n,N(e,"context",i.context);else if(t)if("object"==typeof t&&null!==t)i.context=t;else{if("function"!=typeof t)throw new Error(k(e,"cancelOrContext")+" must either be a cancel callback or a context object.");i.cancel=t}return i}get ref(){return new po(this.database,new mr(this._delegate._repo,this._delegate._path))}}class po extends _o{constructor(e,t){super(e,new _r(t._repo,t._path,new Zt,!1)),this.database=e,this._delegate=t}getKey(){return S("Reference.key",0,0,arguments.length),this._delegate.key}child(e){return S("Reference.child",1,1,arguments.length),"number"==typeof e&&(e=String(e)),new po(this.database,Cr(this._delegate,e))}getParent(){S("Reference.parent",0,0,arguments.length);const e=this._delegate.parent;return e?new po(this.database,e):null}getRoot(){return S("Reference.root",0,0,arguments.length),new po(this.database,this._delegate.root)}set(e,t){S("Reference.set",1,2,arguments.length),P("Reference.set","onComplete",t,!0);const n=br(this._delegate,e);return t&&n.then(()=>t(null),e=>t(e)),n}update(e,t){if(S("Reference.update",1,2,arguments.length),Array.isArray(e)){const t={};for(let n=0;n<e.length;++n)t[""+n]=e[n];e=t,lo("Passing an Array to Firebase.update() is deprecated. Use set() if you want to overwrite the existing data, or an Object with integer keys if you really do want to only update some of the children.")}Ss("Reference.update",this._delegate._path),P("Reference.update","onComplete",t,!0);const n=Ir(this._delegate,e);return t&&n.then(()=>t(null),e=>t(e)),n}setWithPriority(e,t,n){S("Reference.setWithPriority",2,3,arguments.length),P("Reference.setWithPriority","onComplete",n,!0);const i=function(e,t,n){if(Ss("setWithPriority",e._path),ws("setWithPriority",t,e._path,!1),Is("setWithPriority",n),".length"===e.key||".keys"===e.key)throw"setWithPriority failed: "+e.key+" is a read-only object.";const i=new p;return js(e._repo,e._path,t,n,i.wrapCallback(()=>{})),i.promise}(this._delegate,e,t);return n&&i.then(()=>n(null),e=>n(e)),i}remove(e){S("Reference.remove",0,1,arguments.length),P("Reference.remove","onComplete",e,!0);const t=function(e){return Ss("remove",e._path),br(e,null)}(this._delegate);return e&&t.then(()=>e(null),t=>e(t)),t}transaction(e,t,n){S("Reference.transaction",1,3,arguments.length),P("Reference.transaction","transactionUpdate",e,!1),P("Reference.transaction","onComplete",t,!0),function(e,t,n){if(void 0!==n&&"boolean"!=typeof n)throw new Error(k(e,t)+"must be a boolean.")}("Reference.transaction","applyLocally",n);const i=ro(this._delegate,e,{applyLocally:n}).then(e=>new co(e.committed,new uo(this.database,e.snapshot)));return t&&i.then(e=>t(null,e.committed,e.snapshot),e=>t(e,!1,null)),i}setPriority(e,t){S("Reference.setPriority",1,2,arguments.length),P("Reference.setPriority","onComplete",t,!0);const n=function(e,t){e=x(e),Ss("setPriority",e._path),Is("setPriority",t);const n=new p;return js(e._repo,st(e._path,".priority"),t,null,n.wrapCallback(()=>{})),n.promise}(this._delegate,e);return t&&n.then(()=>t(null),e=>t(e)),n}push(e,t){S("Reference.push",0,2,arguments.length),P("Reference.push","onComplete",t,!0);const n=function(e,t){e=x(e),Ss("push",e._path),ws("push",t,e._path,!0);const n=Fs(e._repo),i=lr(n),s=Cr(e,i),r=Cr(e,i);let o;return o=null!=t?br(r,t).then(()=>r):Promise.resolve(r),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}(this._delegate,e),i=n.then(e=>new po(this.database,e));t&&i.then(()=>t(null),e=>t(e));const s=new po(this.database,n);return s.then=i.then.bind(i),s.catch=i.catch.bind(i,void 0),s}onDisconnect(){return Ss("Reference.onDisconnect",this._delegate._path),new ho(new dr(this._delegate._repo,this._delegate._path))}get key(){return this.getKey()}get parent(){return this.getParent()}get root(){return this.getRoot()}}class fo{constructor(e,t){this._delegate=e,this.app=t,this.INTERNAL={delete:()=>this._delegate._delete(),forceWebSockets:Xr,forceLongPolling:Zr}}useEmulator(e,t,n={}){eo(this._delegate,e,t,n)}ref(e){if(S("database.ref",0,1,arguments.length),e instanceof po){const t=wr(this._delegate,e.toString());return new po(this,t)}{const t=vr(this._delegate,e);return new po(this,t)}}refFromURL(e){S("database.refFromURL",1,1,arguments.length);const t=wr(this._delegate,e);return new po(this,t)}goOffline(){return S("database.goOffline",0,0,arguments.length),(e=x(e=this._delegate))._checkNotDeleted("goOffline"),void Ys(e._repo);var e}goOnline(){return S("database.goOnline",0,0,arguments.length),to(this._delegate)}}fo.ServerValue={TIMESTAMP:io,increment:e=>function(e){return{".sv":{increment:e}}}(e)};var go=Object.freeze({__proto__:null,initStandalone:function({app:e,url:t,version:n,customAuthImpl:i,customAppCheckImpl:s,namespace:r,nodeAdmin:o=!1}){K(n);const a=new M("database-standalone"),l=new L("auth-internal",a);let h;return l.setComponent(new D("auth-internal",()=>i,"PRIVATE")),s&&(h=new L("app-check-internal",a),h.setComponent(new D("app-check-internal",()=>s,"PRIVATE"))),{instance:new fo($r(e,l,h,t,o),e),namespace:r}}});const mo=fo.ServerValue;var yo;(yo=e).INTERNAL.registerComponent(new D("database-compat",(e,{instanceIdentifier:t})=>{const n=e.getProvider("app-compat").getImmediate(),i=e.getProvider("database").getImmediate({identifier:t});return new fo(i,n)},"PUBLIC").setServiceProps({Reference:po,Query:_o,Database:fo,DataSnapshot:uo,enableLogging:no,INTERNAL:go,ServerValue:mo}).setMultipleInstances(!0)),yo.registerVersion("@firebase/database-compat","2.1.10")}).apply(this,arguments)}catch(n){throw console.error(n),new Error("Cannot instantiate firebase-database-compat.js - be sure to load firebase-app.js first.")}});
//# sourceMappingURL=firebase-database-compat.js.map
;
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
;
(()=>{var Dc=0,Lo=1,Nc=2;var jl=1,Ks=2,ui=3,gi=0,bt=1,kt=2,fi=0,Ri=1,Ar=2,Uo=3,Do=4,Oc=5,ji=100,Fc=101,Bc=102,zc=103,kc=104,Gc=200,Vc=201,Hc=202,Wc=203,as=204,ns=205,Xc=206,jc=207,qc=208,Yc=209,Jc=210,Zc=211,Kc=212,$c=213,Qc=214,ss=0,os=1,ls=2,Cr=3,hs=4,cs=5,us=6,ds=7,ql=0,eu=1,tu=2,Pi=0,Yl=1,Jl=2,Zl=3,Kl=4,iu=5,$l=6,nn=7;var Ql=300,Rr=301,Pr=302,ps=303,fs=304,sn=306,Ir=1e3,Yi=1001,ms=1002,wt=1003,ru=1004;var pa=1005;var $t=1006,bn=1007;var Ji=1008;var vi=1009,eh=1010,th=1011,ia=1012,$s=1013,Zi=1014,Qt=1015,qt=1016,Qs=1017,eo=1018,Lr=1020,ih=35902,rh=1021,ah=1022,jt=1023,nh=1024,sh=1025,Tr=1026,Ur=1027,to=1028,io=1029,oh=1030,ro=1031;var ao=1033,Wa=33776,Xa=33777,ja=33778,qa=33779,gs=35840,vs=35841,_s=35842,xs=35843,ys=36196,Ms=37492,Ss=37496,bs=37808,Ts=37809,ws=37810,Es=37811,As=37812,Cs=37813,Rs=37814,Ps=37815,Is=37816,Ls=37817,Us=37818,Ds=37819,Ns=37820,Os=37821,Ya=36492,Fs=36494,Bs=36495,lh=36283,zs=36284,ks=36285,Gs=36286;var Qa=2300,Vs=2301,Tn=2302,No=2400,Oo=2401,Fo=2402;var au=3200,nu=3201;var no=0,su=1,di="",It="srgb",Nr="srgb-linear",on="linear",$e="srgb";var ar=7680;var Bo=519,ou=512,lu=513,hu=514,hh=515,cu=516,uu=517,du=518,pu=519,zo=35044,ch=35048;var ko="300 es",pi=2e3,en=2001,Or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ja=Math.PI/180,Hs=180/Math.PI;function Fr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(yt[e&255]+yt[e>>8&255]+yt[e>>16&255]+yt[e>>24&255]+"-"+yt[t&255]+yt[t>>8&255]+"-"+yt[t>>16&15|64]+yt[t>>24&255]+"-"+yt[i&63|128]+yt[i>>8&255]+"-"+yt[i>>16&255]+yt[i>>24&255]+yt[r&255]+yt[r>>8&255]+yt[r>>16&255]+yt[r>>24&255]).toLowerCase()}function gt(e,t,i){return Math.max(t,Math.min(i,e))}function fu(e,t){return(e%t+t)%t}function wn(e,t,i){return(1-i)*e+i*t}function Xr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Pt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Y=class uh{constructor(t=0,i=0){uh.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class dh{constructor(t,i,r,a,n,s,o,l,h){dh.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],p=r[5],v=r[8],g=a[0],m=a[3],f=a[6],x=a[1],_=a[4],M=a[7],C=a[2],w=a[5],E=a[8];return n[0]=s*g+o*x+l*C,n[3]=s*m+o*_+l*w,n[6]=s*f+o*M+l*E,n[1]=h*g+c*x+u*C,n[4]=h*m+c*_+u*w,n[7]=h*f+c*M+u*E,n[2]=d*g+p*x+v*C,n[5]=d*m+p*_+v*w,n[8]=d*f+p*M+v*E,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,p=h*n-s*l,v=i*u+r*d+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(a*h-c*r)*g,t[2]=(o*r-a*s)*g,t[3]=d*g,t[4]=(c*i-a*l)*g,t[5]=(a*n-o*i)*g,t[6]=p*g,t[7]=(r*l-h*i)*g,t[8]=(s*i-r*n)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(En.makeScale(t,i)),this}rotate(t){return this.premultiply(En.makeRotation(-t)),this}translate(t,i){return this.premultiply(En.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},En=new He;function ph(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function mu(){let e=tn("canvas");return e.style.display="block",e}var Go={};function $r(e){e in Go||(Go[e]=!0,console.warn(e))}function gu(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function vu(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _u(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qe={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(e,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===$e&&(e.r=mi(e.r),e.g=mi(e.g),e.b=mi(e.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===$e&&(e.r=wr(e.r),e.g=wr(e.g),e.b=wr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===di?on:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,i){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function mi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function wr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vo=[.64,.33,.3,.6,.15,.06],Ho=[.2126,.7152,.0722],Wo=[.3127,.329],Xo=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Nr]:{primaries:Vo,whitePoint:Wo,transfer:on,toXYZ:Xo,fromXYZ:jo,luminanceCoefficients:Ho,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:Vo,whitePoint:Wo,transfer:$e,toXYZ:Xo,fromXYZ:jo,luminanceCoefficients:Ho,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var nr,xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=tn("canvas")),nr.width=e.width,nr.height=e.height;let i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=mi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,fh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(An(r[n].image)):a.push(An(r[n]))}else a=An(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function An(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mu=0,Gt=class Za extends Or{constructor(t=Za.DEFAULT_IMAGE,i=Za.DEFAULT_MAPPING,r=Yi,a=Yi,n=$t,s=Ji,o=jt,l=vi,h=Za.DEFAULT_ANISOTROPY,c=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Fr(),this.name="",this.source=new fh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case ms:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case ms:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Ql;Gt.DEFAULT_ANISOTROPY=1;var ht=class mh{constructor(t=0,i=0,r=0,a=1){mh.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],p=s[2],v=s[6],g=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-p)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,x=(u+1)/2,_=(g+1)/2,M=(l+c)/4,C=(h+p)/4,w=(d+v)/4;return f>x&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=M/r,n=C/r):x>_?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=M/a,n=w/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=C/n,a=w/n),this.set(r,a,n,i),this}let m=Math.sqrt((v-d)*(v-d)+(h-p)*(h-p)+(c-l)*(c-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(h-p)/m,this.z=(c-l)/m,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Su=class extends Or{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Gt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Su{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gh=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=wt,this.minFilter=wt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],v=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(c!==v||o!==u||l!==d||h!==p){let g=1-s,m=o*u+l*d+h*p+c*v,f=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let M=Math.sqrt(x),C=Math.atan2(M,m*f);g=Math.sin(g*C)/M,s=Math.sin(s*C)/M}let _=s*f;if(o=o*g+u*_,l=l*g+d*_,h=h*g+p*_,c=c*g+v*_,g===1-s){let M=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=M,l*=M,h*=M,c*=M}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return e[t]=s*p+h*c+o*d-l*u,e[t+1]=o*p+h*u+l*c-s*d,e[t+2]=l*p+h*d+s*u-o*c,e[t+3]=h*p-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"YXZ":this._x=u*h*c+l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"ZXY":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c-u*d*p;break;case"ZYX":this._x=u*h*c-l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c+u*d*p;break;case"YZX":this._x=u*h*c+l*d*p,this._y=l*d*c+u*h*p,this._z=l*h*p-u*d*c,this._w=l*h*c-u*d*p;break;case"XZY":this._x=u*h*c-l*d*p,this._y=l*d*c-u*h*p,this._z=l*h*p+u*d*c,this._w=l*h*c+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class vh{constructor(t=0,i=0,r=0){vh.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(qo.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(qo.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Cn.copy(this).projectOnVector(t),this.sub(Cn)}reflect(t){return this.sub(Cn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(gt(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new A,qo=new ei,ti=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ht):Ht.fromBufferAttribute(a,n),Ht.applyMatrix4(e.matrixWorld),this.expandByPoint(Ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),ma.subVectors(this.max,jr),sr.subVectors(e.a,jr),or.subVectors(e.b,jr),lr.subVectors(e.c,jr),bi.subVectors(or,sr),Ti.subVectors(lr,or),Bi.subVectors(sr,lr);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Bi.z,Bi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Bi.z,0,-Bi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Bi.y,Bi.x,0];return!Rn(t,sr,or,lr,ma)||(t=[1,0,0,0,1,0,0,0,1],!Rn(t,sr,or,lr,ma))?!1:(ga.crossVectors(bi,Ti),t=[ga.x,ga.y,ga.z],Rn(t,sr,or,lr,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new A,new A,new A,new A,new A,new A,new A,new A],Ht=new A,fa=new ti,sr=new A,or=new A,lr=new A,bi=new A,Ti=new A,Bi=new A,jr=new A,ma=new A,ga=new A,zi=new A;function Rn(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){zi.fromArray(e,n);let o=a.x*Math.abs(zi.x)+a.y*Math.abs(zi.y)+a.z*Math.abs(zi.z),l=t.dot(zi),h=i.dot(zi),c=r.dot(zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Tu=new ti,qr=new A,Pn=new A,_i=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tu.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Pn)),this.expandByPoint(qr.copy(e.center).sub(Pn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new A,In=new A,va=new A,wi=new A,Ln=new A,_a=new A,Un=new A,ln=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){In.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(In);let a=e.distanceTo(t)*.5,n=-this.direction.dot(va),s=wi.dot(this.direction),o=-wi.dot(va),l=wi.lengthSq(),h=Math.abs(1-n*n),c,u,d,p;if(h>0)if(c=n*o-s,u=n*s-o,p=a*h,c>=0)if(u>=-p)if(u<=p){let v=1/h;c*=v,u*=v,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-p?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=p?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(In).addScaledVector(va,u),d}intersectSphere(e,t){oi.subVectors(e.center,this.origin);let i=oi.dot(this.direction),r=oi.dot(oi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,i,r,a){Ln.subVectors(t,e),_a.subVectors(i,e),Un.crossVectors(Ln,_a);let n=this.direction.dot(Un),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;wi.subVectors(this.origin,e);let o=s*this.direction.dot(_a.crossVectors(wi,_a));if(o<0)return null;let l=s*this.direction.dot(Ln.cross(wi));if(l<0||o+l>n)return null;let h=-s*wi.dot(Un);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class Ws{constructor(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m){Ws.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m)}set(t,i,r,a,n,s,o,l,h,c,u,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ws().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/hr.setFromMatrixColumn(t,0).length(),n=1/hr.setFromMatrixColumn(t,1).length(),s=1/hr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=p+v*h,i[5]=d-g*h,i[9]=-o*l,i[2]=g-d*h,i[6]=v+p*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d+g*o,i[4]=v*o-p,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=p*o-v,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,v=h*c,g=h*u;i[0]=d-g*o,i[4]=-s*u,i[8]=v+p*o,i[1]=p+v*o,i[5]=s*c,i[9]=g-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,p=s*u,v=o*c,g=o*u;i[0]=l*c,i[4]=v*h-p,i[8]=d*h+g,i[1]=l*u,i[5]=g*h+d,i[9]=p*h-v,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=g-d*u,i[8]=v*u+p,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=p*u+v,i[10]=d-g*u}else if(t.order==="XZY"){let d=s*l,p=s*h,v=o*l,g=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+g,i[5]=s*c,i[9]=p*u-v,i[2]=v*u-p,i[6]=o*c,i[10]=g*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wu,t,Eu)}lookAt(t,i,r){let a=this.elements;return Dt.subVectors(t,i),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),Ei.crossVectors(r,Dt),Ei.lengthSq()===0&&(Math.abs(r.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),Ei.crossVectors(r,Dt)),Ei.normalize(),xa.crossVectors(Dt,Ei),a[0]=Ei.x,a[4]=xa.x,a[8]=Dt.x,a[1]=Ei.y,a[5]=xa.y,a[9]=Dt.y,a[2]=Ei.z,a[6]=xa.z,a[10]=Dt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],p=r[13],v=r[2],g=r[6],m=r[10],f=r[14],x=r[3],_=r[7],M=r[11],C=r[15],w=a[0],E=a[4],I=a[8],y=a[12],b=a[1],L=a[5],F=a[9],k=a[13],G=a[2],q=a[6],V=a[10],Q=a[14],H=a[3],se=a[7],de=a[11],Le=a[15];return n[0]=s*w+o*b+l*G+h*H,n[4]=s*E+o*L+l*q+h*se,n[8]=s*I+o*F+l*V+h*de,n[12]=s*y+o*k+l*Q+h*Le,n[1]=c*w+u*b+d*G+p*H,n[5]=c*E+u*L+d*q+p*se,n[9]=c*I+u*F+d*V+p*de,n[13]=c*y+u*k+d*Q+p*Le,n[2]=v*w+g*b+m*G+f*H,n[6]=v*E+g*L+m*q+f*se,n[10]=v*I+g*F+m*V+f*de,n[14]=v*y+g*k+m*Q+f*Le,n[3]=x*w+_*b+M*G+C*H,n[7]=x*E+_*L+M*q+C*se,n[11]=x*I+_*F+M*V+C*de,n[15]=x*y+_*k+M*Q+C*Le,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*p-r*l*p)+g*(+i*l*p-i*h*d+n*s*d-a*s*p+a*h*c-n*l*c)+m*(+i*h*u-i*o*p-n*s*u+r*s*p+n*o*c-r*h*c)+f*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],x=u*m*h-g*d*h+g*l*p-o*m*p-u*l*f+o*d*f,_=v*d*h-c*m*h-v*l*p+s*m*p+c*l*f-s*d*f,M=c*g*h-v*u*h+v*o*p-s*g*p-c*o*f+s*u*f,C=v*u*l-c*g*l-v*o*d+s*g*d+c*o*m-s*u*m,w=i*x+r*_+a*M+n*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=x*E,t[1]=(g*d*n-u*m*n-g*a*p+r*m*p+u*a*f-r*d*f)*E,t[2]=(o*m*n-g*l*n+g*a*h-r*m*h-o*a*f+r*l*f)*E,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*p-r*l*p)*E,t[4]=_*E,t[5]=(c*m*n-v*d*n+v*a*p-i*m*p-c*a*f+i*d*f)*E,t[6]=(v*l*n-s*m*n-v*a*h+i*m*h+s*a*f-i*l*f)*E,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*p+i*l*p)*E,t[8]=M*E,t[9]=(v*u*n-c*g*n-v*r*p+i*g*p+c*r*f-i*u*f)*E,t[10]=(s*g*n-v*o*n+v*r*h-i*g*h-s*r*f+i*o*f)*E,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*p-i*o*p)*E,t[12]=C*E,t[13]=(c*g*a-v*u*a+v*r*d-i*g*d-c*r*m+i*u*m)*E,t[14]=(v*o*a-s*g*a-v*r*l+i*g*l+s*r*m-i*o*m)*E,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*E,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,p=n*c,v=n*u,g=s*c,m=s*u,f=o*u,x=l*h,_=l*c,M=l*u,C=r.x,w=r.y,E=r.z;return a[0]=(1-(g+f))*C,a[1]=(p+M)*C,a[2]=(v-_)*C,a[3]=0,a[4]=(p-M)*w,a[5]=(1-(d+f))*w,a[6]=(m+x)*w,a[7]=0,a[8]=(v+_)*E,a[9]=(m-x)*E,a[10]=(1-(d+g))*E,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=hr.set(a[0],a[1],a[2]).length(),s=hr.set(a[4],a[5],a[6]).length(),o=hr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],Wt.copy(this);let l=1/n,h=1/s,c=1/o;return Wt.elements[0]*=l,Wt.elements[1]*=l,Wt.elements[2]*=l,Wt.elements[4]*=h,Wt.elements[5]*=h,Wt.elements[6]*=h,Wt.elements[8]*=c,Wt.elements[9]*=c,Wt.elements[10]*=c,i.setFromRotationMatrix(Wt),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=pi){let l=this.elements,h=2*n/(i-t),c=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),p,v;if(o===pi)p=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===en)p=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=pi){let l=this.elements,h=1/(i-t),c=1/(r-a),u=1/(s-n),d=(i+t)*h,p=(r+a)*c,v,g;if(o===pi)v=(s+n)*u,g=-2*u;else if(o===en)v=n*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},hr=new A,Wt=new Ve,wu=new A(0,0,0),Eu=new A(1,1,1),Ei=new A,xa=new A,Dt=new A,Yo=new Ve,Jo=new ei,Ii=class _h{constructor(t=0,i=0,r=0,a=_h.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Yo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yo,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Jo.setFromEuler(this),this.setFromQuaternion(Jo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var xh=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Au=0,Zo=new A,cr=new ei,li=new Ve,ya=new A,Yr=new A,Cu=new A,Ru=new ei,Ko=new A(1,0,0),$o=new A(0,1,0),Qo=new A(0,0,1),el={type:"added"},Pu={type:"removed"},ur={type:"childadded",child:null},Dn={type:"childremoved",child:null},_t=class Ka extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ka.DEFAULT_UP.clone();let t=new A,i=new Ii,r=new ei,a=new A(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ve},normalMatrix:{value:new He}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Ka.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ka.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return cr.setFromAxisAngle(t,i),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,i){return cr.setFromAxisAngle(t,i),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Ko,t)}rotateY(t){return this.rotateOnAxis($o,t)}rotateZ(t){return this.rotateOnAxis(Qo,t)}translateOnAxis(t,i){return Zo.copy(t).applyQuaternion(this.quaternion),this.position.add(Zo.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Ko,t)}translateY(t){return this.translateOnAxis($o,t)}translateZ(t){return this.translateOnAxis(Qo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ya.copy(t):ya.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Yr,ya,this.up):li.lookAt(ya,Yr,this.up),this.quaternion.setFromRotationMatrix(li),a&&(li.extractRotation(a.matrixWorld),cr.setFromRotationMatrix(li),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(el),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Pu),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(el),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};_t.DEFAULT_UP=new A(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xt=new A,hi=new A,Nn=new A,ci=new A,dr=new A,pr=new A,tl=new A,On=new A,Fn=new A,Bn=new A,zn=new ht,kn=new ht,Gn=new ht,xr=class yr{constructor(t=new A,i=new A,r=new A){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Xt.subVectors(t,i),a.cross(Xt);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Xt.subVectors(a,i),hi.subVectors(r,i),Nn.subVectors(t,i);let s=Xt.dot(Xt),o=Xt.dot(hi),l=Xt.dot(Nn),h=hi.dot(hi),c=hi.dot(Nn),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,v=(s*c-o*l)*d;return n.set(1-p-v,v,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ci.x),l.addScaledVector(s,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return zn.setScalar(0),kn.setScalar(0),Gn.setScalar(0),zn.fromBufferAttribute(t,i),kn.fromBufferAttribute(t,r),Gn.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(zn,n.x),s.addScaledVector(kn,n.y),s.addScaledVector(Gn,n.z),s}static isFrontFacing(t,i,r,a){return Xt.subVectors(r,i),hi.subVectors(t,i),Xt.cross(hi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xt.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Xt.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return yr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return yr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return yr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;dr.subVectors(a,r),pr.subVectors(n,r),On.subVectors(t,r);let l=dr.dot(On),h=pr.dot(On);if(l<=0&&h<=0)return i.copy(r);Fn.subVectors(t,a);let c=dr.dot(Fn),u=pr.dot(Fn);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(dr,s);Bn.subVectors(t,n);let p=dr.dot(Bn),v=pr.dot(Bn);if(v>=0&&p<=v)return i.copy(n);let g=p*h-l*v;if(g<=0&&h>=0&&v<=0)return o=h/(h-v),i.copy(r).addScaledVector(pr,o);let m=c*v-p*u;if(m<=0&&u-c>=0&&p-v>=0)return tl.subVectors(n,a),o=(u-c)/(u-c+(p-v)),i.copy(a).addScaledVector(tl,o);let f=1/(m+g+d);return s=g*f,o=d*f,i.copy(r).addScaledVector(dr,s).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Vn(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=fu(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Vn(n,a,e+1/3),this.g=Vn(n,a,e),this.b=Vn(n,a,e-1/3)}return qe.toWorkingColorSpace(this,r),this}setStyle(e,t=It){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=yh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return qe.fromWorkingColorSpace(Mt.copy(this),e),Math.round(gt(Mt.r*255,0,255))*65536+Math.round(gt(Mt.g*255,0,255))*256+Math.round(gt(Mt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Mt.copy(this),t);let i=Mt.r,r=Mt.g,a=Mt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Mt.copy(this),t),e.r=Mt.r,e.g=Mt.g,e.b=Mt.b,e}getStyle(e=It){qe.fromWorkingColorSpace(Mt.copy(this),e);let t=Mt.r,i=Mt.g,r=Mt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ma);let i=wn(Ai.h,Ma.h,t),r=wn(Ai.s,Ma.s,t),a=wn(Ai.l,Ma.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mt=new we;we.NAMES=yh;var Iu=0,$i=class extends Or{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Fr(),this.name="",this.blending=Ri,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=as,this.blendDst=ns,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==as&&(i.blendSrc=this.blendSrc),this.blendDst!==ns&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},iv=Lu();function Lu(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[l]=h|c}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}var ut=new A,Sa=new Y,Et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zo,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),a=Pt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zo&&(e.usage=this.usage),e}};var Mh=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sh=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},Uu=0,zt=new Ve,Hn=new _t,fr=new A,Nt=new ti,Jr=new ti,mt=new A,Qe=class bh extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Sh:Mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new He().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zt.makeRotationFromQuaternion(t),this.applyMatrix4(zt),this}rotateX(t){return zt.makeRotationX(t),this.applyMatrix4(zt),this}rotateY(t){return zt.makeRotationY(t),this.applyMatrix4(zt),this}rotateZ(t){return zt.makeRotationZ(t),this.applyMatrix4(zt),this}translate(t,i,r){return zt.makeTranslation(t,i,r),this.applyMatrix4(zt),this}scale(t,i,r){return zt.makeScale(t,i,r),this.applyMatrix4(zt),this}lookAt(t){return Hn.lookAt(t),Hn.updateMatrix(),this.applyMatrix4(Hn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ie(r,3))}else{for(let r=0,a=i.count;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Nt.setFromBufferAttribute(n),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let r=this.boundingSphere.center;if(Nt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Nt.min,Jr.min),Nt.expandByPoint(mt),mt.addVectors(Nt.max,Jr.max),Nt.expandByPoint(mt)):(Nt.expandByPoint(Jr.min),Nt.expandByPoint(Jr.max))}Nt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)mt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(mt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)mt.fromBufferAttribute(o,h),l&&(fr.fromBufferAttribute(t,h),mt.add(fr)),a=Math.max(a,r.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<r.count;I++)o[I]=new A,l[I]=new A;let h=new A,c=new A,u=new A,d=new Y,p=new Y,v=new Y,g=new A,m=new A;function f(I,y,b){h.fromBufferAttribute(r,I),c.fromBufferAttribute(r,y),u.fromBufferAttribute(r,b),d.fromBufferAttribute(n,I),p.fromBufferAttribute(n,y),v.fromBufferAttribute(n,b),c.sub(h),u.sub(h),p.sub(d),v.sub(d);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-v.x).multiplyScalar(L),o[I].add(g),o[y].add(g),o[b].add(g),l[I].add(m),l[y].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,y=x.length;I<y;++I){let b=x[I],L=b.start,F=b.count;for(let k=L,G=L+F;k<G;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new A,M=new A,C=new A,w=new A;function E(I){C.fromBufferAttribute(a,I),w.copy(C);let y=o[I];_.copy(y),_.sub(C.multiplyScalar(C.dot(y))).normalize(),M.crossVectors(w,y);let b=M.dot(l[I])<0?-1:1;s.setXYZW(I,_.x,_.y,_.z,b)}for(let I=0,y=x.length;I<y;++I){let b=x[I],L=b.start,F=b.count;for(let k=L,G=L+F;k<G;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Et(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new A,n=new A,s=new A,o=new A,l=new A,h=new A,c=new A,u=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),h.fromBufferAttribute(r,m),o.add(c),l.add(c),h.add(c),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)mt.fromBufferAttribute(t,i),mt.normalize(),t.setXYZ(i,mt.x,mt.y,mt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*c;for(let f=0;f<c;f++)d[v++]=h[p++]}return new Et(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new bh,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone(i));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},il=new Ve,ki=new ln,ba=new _i,rl=new A,Ta=new A,wa=new A,Ea=new A,Wn=new A,Aa=new A,al=new A,Ca=new A,et=class extends _t{constructor(e=new Qe,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Aa.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Wn.fromBufferAttribute(c,e),n?Aa.addScaledVector(Wn,h):Aa.addScaledVector(Wn.sub(t),h))}t.add(Aa)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(a),ki.copy(e.ray).recast(e.near),!(ba.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ba,rl)===null||ki.origin.distanceToSquared(rl)>(e.far-e.near)**2))&&(il.copy(a).invert(),ki.copy(e.ray).applyMatrix4(il),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=n[g.materialIndex],f=Math.max(g.start,d.start),x=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let _=f,M=x;_<M;_+=3){let C=s.getX(_),w=s.getX(_+1),E=s.getX(_+2);r=Ra(this,m,e,i,l,h,c,C,w,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=s.getX(g),x=s.getX(g+1),_=s.getX(g+2);r=Ra(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=n[g.materialIndex],f=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=f,M=x;_<M;_+=3){let C=_,w=_+1,E=_+2;r=Ra(this,m,e,i,l,h,c,C,w,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let f=g,x=g+1,_=g+2;r=Ra(this,n,e,i,l,h,c,f,x,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Du(e,t,i,r,a,n,s,o){let l;if(t.side===bt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===gi,o),l===null)return null;Ca.copy(o),Ca.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Ca);return h<i.near||h>i.far?null:{distance:h,point:Ca.clone(),object:e}}function Ra(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,Ta),e.getVertexPosition(l,wa),e.getVertexPosition(h,Ea);let c=Du(e,t,i,r,Ta,wa,Ea,al);if(c){let u=new A;xr.getBarycoord(al,Ta,wa,Ea,u),a&&(c.uv=xr.getInterpolatedAttribute(a,o,l,h,u,new Y)),n&&(c.uv1=xr.getInterpolatedAttribute(n,o,l,h,u,new Y)),s&&(c.normal=xr.getInterpolatedAttribute(s,o,l,h,u,new A),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new A,materialIndex:0};xr.getNormal(Ta,wa,Ea,d.normal),c.face=d,c.barycoord=u}return c}var xt=class Th extends Qe{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,p=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(u,2));function v(g,m,f,x,_,M,C,w,E,I,y){let b=M/E,L=C/I,F=M/2,k=C/2,G=w/2,q=E+1,V=I+1,Q=0,H=0,se=new A;for(let de=0;de<V;de++){let Le=de*L-k;for(let ze=0;ze<q;ze++){let X=ze*b-F;se[g]=X*x,se[m]=Le*_,se[f]=G,h.push(se.x,se.y,se.z),se[g]=0,se[m]=0,se[f]=w>0?1:-1,c.push(se.x,se.y,se.z),u.push(ze/E),u.push(1-de/I),Q+=1}}for(let de=0;de<I;de++)for(let Le=0;Le<E;Le++){let ze=d+Le+q*de,X=d+Le+q*(de+1),re=d+(Le+1)+q*(de+1),be=d+(Le+1)+q*de;l.push(ze,X,be),l.push(X,re,be),H+=6}o.addGroup(p,H,y),p+=H,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Th(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Dr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Tt(e){let t={};for(let i=0;i<e.length;i++){let r=Dr(e[i]);for(let a in r)t[a]=r[a]}return t}function Nu(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function wh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var ra={clone:Dr,merge:Tt},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends $i{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Dr(e.uniforms),this.uniformsGroups=Nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},so=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new A,nl=new Y,sl=new Y,Ot=class extends so{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,nl,sl),t.subVectors(sl,nl)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,Bu=class extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new Ot(mr,gr,e,t);a.layers=this.layers,this.add(a);let n=new Ot(mr,gr,e,t);n.layers=this.layers,this.add(n);let s=new Ot(mr,gr,e,t);s.layers=this.layers,this.add(s);let o=new Ot(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new Ot(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===en)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eh=class extends Gt{constructor(e,t,i,r,a,n,s,o,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Rr,super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zu=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Eh(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xt(5,5,5),a=new dt({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bt,blending:fi});a.uniforms.tEquirect.value=t;let n=new et(r,a),s=t.minFilter;return t.minFilter===Ji&&(t.minFilter=$t),new Bu(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Xn=new A,ku=new A,Gu=new He,Wi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xn.subVectors(i,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xn),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gu.getNormalMatrix(e),r=this.coplanarPoint(Xn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new _i,Pa=new A,hn=class{constructor(e=new Wi,t=new Wi,i=new Wi,r=new Wi,a=new Wi,n=new Wi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi){let i=this.planes,r=e.elements,a=r[0],n=r[1],s=r[2],o=r[3],l=r[4],h=r[5],c=r[6],u=r[7],d=r[8],p=r[9],v=r[10],g=r[11],m=r[12],f=r[13],x=r[14],_=r[15];if(i[0].setComponents(o-a,u-l,g-d,_-m).normalize(),i[1].setComponents(o+a,u+l,g+d,_+m).normalize(),i[2].setComponents(o+n,u+h,g+p,_+f).normalize(),i[3].setComponents(o-n,u-h,g-p,_-f).normalize(),i[4].setComponents(o-s,u-c,g-v,_-x).normalize(),t===pi)i[5].setComponents(o+s,u+c,g+v,_+x).normalize();else if(t===en)i[5].setComponents(s,c,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Pa.x=r.normal.x>0?e.max.x:e.min.x,Pa.y=r.normal.y>0?e.max.y:e.min.y,Pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ah(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Vu(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];e.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var Li=class Ch extends Qe{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,p=[],v=[],g=[],m=[];for(let f=0;f<c;f++){let x=f*d-s;for(let _=0;_<h;_++){let M=_*u-n;v.push(M,-x,0),g.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let _=x+h*f,M=x+h*(f+1),C=x+1+h*(f+1),w=x+1+h*f;p.push(_,M,w),p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ch(t.width,t.height,t.widthSegments,t.heightSegments)}},Hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Nd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Gd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$d=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ap=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Up=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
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
}`,tf=`uniform vec3 diffuse;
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
}`,rf=`#include <common>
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
}`,af=`uniform vec3 diffuse;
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
}`,nf=`#define LAMBERT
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
}`,sf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,of=`#define MATCAP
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
}`,lf=`#define MATCAP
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
}`,hf=`#define NORMAL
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
}`,cf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,uf=`#define PHONG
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
}`,df=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pf=`#define STANDARD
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
}`,ff=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mf=`#define TOON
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
}`,gf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vf=`uniform float size;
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
}`,_f=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,yf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mf=`uniform float rotation;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Hu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:ju,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Ju,aomap_pars_fragment:Zu,batching_pars_vertex:Ku,batching_vertex:$u,begin_vertex:Qu,beginnormal_vertex:ed,bsdfs:td,iridescence_fragment:id,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:nd,clipping_planes_pars_vertex:sd,clipping_planes_vertex:od,color_fragment:ld,color_pars_fragment:hd,color_pars_vertex:cd,color_vertex:ud,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:fd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:vd,emissivemap_pars_fragment:_d,colorspace_fragment:xd,colorspace_pars_fragment:yd,envmap_fragment:Md,envmap_common_pars_fragment:Sd,envmap_pars_fragment:bd,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Nd,envmap_vertex:wd,fog_vertex:Ed,fog_pars_vertex:Ad,fog_fragment:Cd,fog_pars_fragment:Rd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Id,lights_lambert_fragment:Ld,lights_lambert_pars_fragment:Ud,lights_pars_begin:Dd,lights_toon_fragment:Od,lights_toon_pars_fragment:Fd,lights_phong_fragment:Bd,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Vd,lights_fragment_maps:Hd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:qd,logdepthbuf_vertex:Yd,map_fragment:Jd,map_pars_fragment:Zd,map_particle_fragment:Kd,map_particle_pars_fragment:$d,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:ip,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:np,normal_fragment_begin:sp,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:hp,normal_vertex:cp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:vp,premultiplied_alpha_fragment:_p,project_vertex:xp,dithering_fragment:yp,dithering_pars_fragment:Mp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Ap,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Pp,skinnormal_vertex:Ip,specularmap_fragment:Lp,specularmap_pars_fragment:Up,tonemapping_fragment:Dp,tonemapping_pars_fragment:Np,transmission_fragment:Op,transmission_pars_fragment:Fp,uv_pars_fragment:Bp,uv_pars_vertex:zp,uv_vertex:kp,worldpos_vertex:Gp,background_vert:Vp,background_frag:Hp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:jp,cube_frag:qp,depth_vert:Yp,depth_frag:Jp,distanceRGBA_vert:Zp,distanceRGBA_frag:Kp,equirect_vert:$p,equirect_frag:Qp,linedashed_vert:ef,linedashed_frag:tf,meshbasic_vert:rf,meshbasic_frag:af,meshlambert_vert:nf,meshlambert_frag:sf,meshmatcap_vert:of,meshmatcap_frag:lf,meshnormal_vert:hf,meshnormal_frag:cf,meshphong_vert:uf,meshphong_frag:df,meshphysical_vert:pf,meshphysical_frag:ff,meshtoon_vert:mf,meshtoon_frag:gf,points_vert:vf,points_frag:_f,shadow_vert:xf,shadow_frag:yf,sprite_vert:Mf,sprite_frag:Sf},ce={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Kt={basic:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Tt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Tt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Tt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Tt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Tt([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Tt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Tt([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Tt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Tt([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Tt([ce.common,ce.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Tt([ce.lights,ce.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Kt.physical={uniforms:Tt([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ia={r:0,b:0,g:0},Vi=new Ii,bf=new Ve;function Tf(e,t,i,r,a,n,s){let o=new we(0),l=n===!0?0:1,h,c,u=null,d=0,p=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?i:t).get(_)),_}function g(x){let _=!1,M=v(x);M===null?f(o,l):M&&M.isColor&&(f(M,1),_=!0);let C=e.xr.getEnvironmentBlendMode();C==="additive"?r.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,_){let M=v(_);M&&(M.isCubeTexture||M.mapping===sn)?(c===void 0&&(c=new et(new xt(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Dr(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),Vi.copy(_.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bf.makeRotationFromEuler(Vi)),c.material.toneMapped=qe.getTransfer(M.colorSpace)!==$e,(u!==M||d!==M.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new et(new Li(2,2),new dt({name:"BackgroundMaterial",uniforms:Dr(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=qe.getTransfer(M.colorSpace)!==$e,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function f(x,_){x.getRGB(Ia,wh(e)),r.buffers.color.setClear(Ia.r,Ia.g,Ia.b,_,s)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:g,addToRenderList:m}}function wf(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(b,L,F,k,G){let q=!1,V=u(k,F,L);n!==V&&(n=V,h(n.object)),q=p(b,k,F,G),q&&v(b,k,F,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,M(b,L,F,k),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function h(b){return e.bindVertexArray(b)}function c(b){return e.deleteVertexArray(b)}function u(b,L,F){let k=F.wireframe===!0,G=r[b.id];G===void 0&&(G={},r[b.id]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let V=q[k];return V===void 0&&(V=d(l()),q[k]=V),V}function d(b){let L=[],F=[],k=[];for(let G=0;G<i;G++)L[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:b,attributes:{},index:null}}function p(b,L,F,k){let G=n.attributes,q=L.attributes,V=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let se=G[H],de=q[H];if(de===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),se===void 0||se.attribute!==de||de&&se.data!==de.data)return!0;V++}return n.attributesNum!==V||n.index!==k}function v(b,L,F,k){let G={},q=L.attributes,V=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let se=q[H];se===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let de={};de.attribute=se,se&&se.data&&(de.data=se.data),G[H]=de,V++}n.attributes=G,n.attributesNum=V,n.index=k}function g(){let b=n.newAttributes;for(let L=0,F=b.length;L<F;L++)b[L]=0}function m(b){f(b,0)}function f(b,L){let F=n.newAttributes,k=n.enabledAttributes,G=n.attributeDivisors;F[b]=1,k[b]===0&&(e.enableVertexAttribArray(b),k[b]=1),G[b]!==L&&(e.vertexAttribDivisor(b,L),G[b]=L)}function x(){let b=n.newAttributes,L=n.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==b[F]&&(e.disableVertexAttribArray(F),L[F]=0)}function _(b,L,F,k,G,q,V){V===!0?e.vertexAttribIPointer(b,L,F,G,q):e.vertexAttribPointer(b,L,F,k,G,q)}function M(b,L,F,k){g();let G=k.attributes,q=F.getAttributes(),V=L.defaultAttributeValues;for(let Q in q){let H=q[Q];if(H.location>=0){let se=G[Q];if(se===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){let de=se.normalized,Le=se.itemSize,ze=t.get(se);if(ze===void 0)continue;let X=ze.buffer,re=ze.type,be=ze.bytesPerElement,ye=re===e.INT||re===e.UNSIGNED_INT||se.gpuType===$s;if(se.isInterleavedBufferAttribute){let le=se.data,Pe=le.stride,We=se.offset;if(le.isInstancedInterleavedBuffer){for(let Ue=0;Ue<H.locationSize;Ue++)f(H.location+Ue,le.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ue=0;Ue<H.locationSize;Ue++)m(H.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Ue=0;Ue<H.locationSize;Ue++)_(H.location+Ue,Le/H.locationSize,re,de,Pe*be,(We+Le/H.locationSize*Ue)*be,ye)}else{if(se.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)f(H.location+le,se.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);e.bindBuffer(e.ARRAY_BUFFER,X);for(let le=0;le<H.locationSize;le++)_(H.location+le,Le/H.locationSize,re,de,Le*be,Le/H.locationSize*le*be,ye)}}else if(V!==void 0){let de=V[Q];if(de!==void 0)switch(de.length){case 2:e.vertexAttrib2fv(H.location,de);break;case 3:e.vertexAttrib3fv(H.location,de);break;case 4:e.vertexAttrib4fv(H.location,de);break;default:e.vertexAttrib1fv(H.location,de)}}}}x()}function C(){I();for(let b in r){let L=r[b];for(let F in L){let k=L[F];for(let G in k)c(k[G].object),delete k[G];delete L[F]}delete r[b]}}function w(b){if(r[b.id]===void 0)return;let L=r[b.id];for(let F in L){let k=L[F];for(let G in k)c(k[G].object),delete k[G];delete L[F]}delete r[b.id]}function E(b){for(let L in r){let F=r[L];if(F[b.id]===void 0)continue;let k=F[b.id];for(let G in k)c(k[G].object),delete k[G];delete F[b.id]}}function I(){y(),s=!0,n!==a&&(n=a,h(n.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:I,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Ef(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)s(h[v],c[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=c[g]*d[g];i.update(v,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Af(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(E){return!(E!==jt&&r.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===qt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vi&&r.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qt&&!I)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,w=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:C,maxSamples:w}}function Cf(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Wi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!a||v===null||v.length===0||n&&!m)n?c(null):h();else{let x=n?0:r,_=x*4,M=f.clippingState||null;l.value=M,M=c(v,d,_,p);for(let C=0;C!==_;++C)M[C]=i[C];f.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let f=p+g*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,M=p;_!==g;++_,M+=4)s.copy(u[_]).applyMatrix4(x,o),s.normal.toArray(m,M),m[M+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Rf(e){let t=new WeakMap;function i(s,o){return o===ps?s.mapping=Rr:o===fs&&(s.mapping=Pr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===ps||o===fs)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new zu(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var oo=class extends so{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sr=4,ol=[.125,.215,.35,.446,.526,.582],qi=20,jn=new oo,ll=new we,qn=null,Yn=0,Jn=0,Zn=!1,Xi=(1+Math.sqrt(5))/2,vr=1/Xi,hl=[new A(-Xi,vr,0),new A(Xi,vr,0),new A(-vr,0,Xi),new A(vr,0,Xi),new A(0,Xi,-vr),new A(0,Xi,vr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],rn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qn=this._renderer.getRenderTarget(),Yn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),Zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qn,Yn,Jn),this._renderer.xr.enabled=Zn,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rr||e.mapping===Pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qn=this._renderer.getRenderTarget(),Yn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),Zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:qt,format:jt,colorSpace:Nr,depthBuffer:!1},r=cl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pf(a)),this._blurMaterial=If(a,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,jn)}_sceneToCubeUV(e,t,i,r){let a=new Ot(90,1,t,i),n=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,l=o.autoClear,h=o.toneMapping;o.getClearColor(ll),o.toneMapping=Pi,o.autoClear=!1;let c=new xi({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),u=new et(new xt,c),d=!1,p=e.background;p?p.isColor&&(c.color.copy(p),e.background=null,d=!0):(c.color.copy(ll),d=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(a.up.set(0,n[v],0),a.lookAt(s[v],0,0)):g===1?(a.up.set(0,0,n[v]),a.lookAt(0,s[v],0)):(a.up.set(0,n[v],0),a.lookAt(0,0,s[v]));let m=this._cubeSize;La(r,g*m,v>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(u,a),o.render(e,a)}u.geometry.dispose(),u.material.dispose(),o.toneMapping=h,o.autoClear=l,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Rr||e.mapping===Pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new et(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;La(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,jn)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=hl[(r-a-1)%hl.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new et(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*qi-1),v=a/p,g=isFinite(a)?1+Math.floor(h*v):qi;g>qi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);let m=[],f=0;for(let w=0;w<qi;++w){let E=w/v,I=Math.exp(-E*E/2);m.push(I),w===0?f+=I:w<g&&(f+=2*I)}for(let w=0;w<m.length;w++)m[w]=m[w]/f;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let _=this._sizeLods[r],M=3*_*(r>x-Sr?r-x+Sr:0),C=4*(this._cubeSize-_);La(t,M,C,3*_,2*_),o.setRenderTarget(t),o.render(c,jn)}};function Pf(e){let t=[],i=[],r=[],a=e,n=e-Sr+1+ol.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-Sr?l=ol[s-e+Sr-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,v=6,g=3,m=2,f=1,x=new Float32Array(g*v*p),_=new Float32Array(m*v*p),M=new Float32Array(f*v*p);for(let w=0;w<p;w++){let E=w%3*2/3-1,I=w>2?0:-1,y=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];x.set(y,g*v*w),_.set(d,m*v*w);let b=[w,w,w,w,w,w];M.set(b,f*v*w)}let C=new Qe;C.setAttribute("position",new Et(x,g)),C.setAttribute("uv",new Et(_,m)),C.setAttribute("faceIndex",new Et(M,f)),t.push(C),a>Sr&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function cl(e,t,i){let r=new Ft(e,t,i);return r.texture.mapping=sn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function La(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function If(e,t,i){let r=new Float32Array(qi),a=new A(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function ul(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function dl(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function lo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lf(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===ps||l===fs,c=l===Rr||l===Pr;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new rn(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(i===null&&(i=new rn(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Uf(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&$r("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Df(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);for(let v in d.morphAttributes){let g=d.morphAttributes[v];for(let m=0,f=g.length;m<f;m++)t.remove(g[m])}d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(t.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let v in d)t.update(d[v],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let g=p[v];for(let m=0,f=g.length;m<f;m++)t.update(g[m],e.ARRAY_BUFFER)}}function h(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let x=p.array;g=p.version;for(let _=0,M=x.length;_<M;_+=3){let C=x[_+0],w=x[_+1],E=x[_+2];d.push(C,w,w,E,E,C)}}else if(v!==void 0){let x=v.array;g=v.version;for(let _=0,M=x.length/3-1;_<M;_+=3){let C=_+0,w=_+1,E=_+2;d.push(C,w,w,E,E,C)}}else return;let m=new(ph(d)?Sh:Mh)(d,1);m.version=g;let f=n.get(u);f&&t.remove(f),n.set(u,m)}function c(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Nf(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){e.drawElements(r,p,n,d*s),i.update(p,r,1)}function h(d,p,v){v!==0&&(e.drawElementsInstanced(r,p,n,d*s,v),i.update(p,r,v))}function c(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,v);let g=0;for(let m=0;m<v;m++)g+=p[m];i.update(g,r,1)}function u(d,p,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/s,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,g,0,v);let f=0;for(let x=0;x<v;x++)f+=p[x]*g[x];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Of(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Ff(e,t,i){let r=new WeakMap,a=new ht;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){I.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;v===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let C=o.attributes.position.count*M,w=1;C>t.maxTextureSize&&(w=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let E=new Float32Array(C*w*4*u),I=new gh(E,C,w,u);I.type=Qt,I.needsUpdate=!0;let y=M*4;for(let b=0;b<u;b++){let L=f[b],F=x[b],k=_[b],G=C*w*4*b;for(let q=0;q<L.count;q++){let V=q*y;v===!0&&(a.fromBufferAttribute(L,q),E[G+V+0]=a.x,E[G+V+1]=a.y,E[G+V+2]=a.z,E[G+V+3]=0),g===!0&&(a.fromBufferAttribute(F,q),E[G+V+4]=a.x,E[G+V+5]=a.y,E[G+V+6]=a.z,E[G+V+7]=0),m===!0&&(a.fromBufferAttribute(k,q),E[G+V+8]=a.x,E[G+V+9]=a.y,E[G+V+10]=a.z,E[G+V+11]=k.itemSize===4?a.w:1)}}d={count:u,texture:I,size:new Y(C,w)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function Bf(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Rh=class extends Gt{constructor(e,t,i,r,a,n,s,o,l,h=Tr){if(h!==Tr&&h!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Tr&&(i=Zi),i===void 0&&h===Ur&&(i=Lr),super(null,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:wt,this.minFilter=o!==void 0?o:wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ph=new Gt,pl=new Rh(1,1),Ih=new gh,Lh=new bu,Uh=new Eh,fl=[],ml=[],gl=new Float32Array(16),vl=new Float32Array(9),_l=new Float32Array(4);function Br(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=fl[a];if(n===void 0&&(n=new Float32Array(a),fl[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function pt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ft(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function cn(e,t){let i=ml[t];i===void 0&&(i=new Int32Array(t),ml[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function zf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function kf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pt(i,t))return;e.uniform2fv(this.addr,t),ft(i,t)}}function Gf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(pt(i,t))return;e.uniform3fv(this.addr,t),ft(i,t)}}function Vf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pt(i,t))return;e.uniform4fv(this.addr,t),ft(i,t)}}function Hf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ft(i,t)}else{if(pt(i,r))return;_l.set(r),e.uniformMatrix2fv(this.addr,!1,_l),ft(i,r)}}function Wf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ft(i,t)}else{if(pt(i,r))return;vl.set(r),e.uniformMatrix3fv(this.addr,!1,vl),ft(i,r)}}function Xf(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ft(i,t)}else{if(pt(i,r))return;gl.set(r),e.uniformMatrix4fv(this.addr,!1,gl),ft(i,r)}}function jf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function qf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pt(i,t))return;e.uniform2iv(this.addr,t),ft(i,t)}}function Yf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pt(i,t))return;e.uniform3iv(this.addr,t),ft(i,t)}}function Jf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pt(i,t))return;e.uniform4iv(this.addr,t),ft(i,t)}}function Zf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Kf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pt(i,t))return;e.uniform2uiv(this.addr,t),ft(i,t)}}function $f(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pt(i,t))return;e.uniform3uiv(this.addr,t),ft(i,t)}}function Qf(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pt(i,t))return;e.uniform4uiv(this.addr,t),ft(i,t)}}function em(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(pl.compareFunction=hh,n=pl):n=Ph,i.setTexture2D(t||n,a)}function tm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Lh,a)}function im(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Uh,a)}function rm(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Ih,a)}function am(e){switch(e){case 5126:return zf;case 35664:return kf;case 35665:return Gf;case 35666:return Vf;case 35674:return Hf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return jf;case 35667:case 35671:return qf;case 35668:case 35672:return Yf;case 35669:case 35673:return Jf;case 5125:return Zf;case 36294:return Kf;case 36295:return $f;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return rm}}function nm(e,t){e.uniform1fv(this.addr,t)}function sm(e,t){let i=Br(t,this.size,2);e.uniform2fv(this.addr,i)}function om(e,t){let i=Br(t,this.size,3);e.uniform3fv(this.addr,i)}function lm(e,t){let i=Br(t,this.size,4);e.uniform4fv(this.addr,i)}function hm(e,t){let i=Br(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function cm(e,t){let i=Br(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function um(e,t){let i=Br(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function dm(e,t){e.uniform1iv(this.addr,t)}function pm(e,t){e.uniform2iv(this.addr,t)}function fm(e,t){e.uniform3iv(this.addr,t)}function mm(e,t){e.uniform4iv(this.addr,t)}function gm(e,t){e.uniform1uiv(this.addr,t)}function vm(e,t){e.uniform2uiv(this.addr,t)}function _m(e,t){e.uniform3uiv(this.addr,t)}function xm(e,t){e.uniform4uiv(this.addr,t)}function ym(e,t,i){let r=this.cache,a=t.length,n=cn(i,a);pt(r,n)||(e.uniform1iv(this.addr,n),ft(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Ph,n[s])}function Mm(e,t,i){let r=this.cache,a=t.length,n=cn(i,a);pt(r,n)||(e.uniform1iv(this.addr,n),ft(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Lh,n[s])}function Sm(e,t,i){let r=this.cache,a=t.length,n=cn(i,a);pt(r,n)||(e.uniform1iv(this.addr,n),ft(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Uh,n[s])}function bm(e,t,i){let r=this.cache,a=t.length,n=cn(i,a);pt(r,n)||(e.uniform1iv(this.addr,n),ft(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Ih,n[s])}function Tm(e){switch(e){case 5126:return nm;case 35664:return sm;case 35665:return om;case 35666:return lm;case 35674:return hm;case 35675:return cm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return pm;case 35668:case 35672:return fm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return vm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return bm}}var wm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=am(t.type)}},Em=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tm(t.type)}},Am=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Kn=/(\w+)(\])?(\[|\.)?/g;function xl(e,t){e.seq.push(t),e.map[t.id]=t}function Cm(e,t,i){let r=e.name,a=r.length;for(Kn.lastIndex=0;;){let n=Kn.exec(r),s=Kn.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){xl(i,h===void 0?new wm(o,e,t):new Em(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new Am(o),xl(i,c)),i=c}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);Cm(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function yl(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Rm=37297,Pm=0;function Im(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Ml=new He;function Lm(e){qe._getMatrix(Ml,qe.workingColorSpace,e);let t=`mat3( ${Ml.elements.map(i=>i.toFixed(4))} )`;switch(qe.getTransfer(e)){case on:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Sl(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=e.getShaderInfoLog(t).trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Im(e.getShaderSource(t),s)}else return a}function Um(e,t){let i=Lm(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Dm(e,t){let i;switch(t){case Yl:i="Linear";break;case Jl:i="Reinhard";break;case Zl:i="Cineon";break;case Kl:i="ACESFilmic";break;case $l:i="AgX";break;case nn:i="Neutral";break;case iu:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Ua=new A;function Nm(){qe.getLuminanceCoefficients(Ua);let e=Ua.x.toFixed(4),t=Ua.y.toFixed(4),i=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Fm(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Bm(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Qr(e){return e!==""}function bl(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xs(e){return e.replace(zm,Gm)}var km=new Map;function Gm(e,t){let i=Ge[t];if(i===void 0){let r=km.get(t);if(r!==void 0)i=Ge[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Xs(i)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(e){return e.replace(Vm,Hm)}function Hm(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function El(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wm(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Ks?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Xm(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Rr:case Pr:t="ENVMAP_TYPE_CUBE";break;case sn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jm(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Pr&&(t="ENVMAP_MODE_REFRACTION"),t}function qm(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ql:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function Ym(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Jm(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Wm(i),h=Xm(i),c=jm(i),u=qm(i),d=Ym(i),p=Om(i),v=Fm(n),g=a.createProgram(),m,f,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Qr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(m=[El(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[El(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Pi?"#define TONE_MAPPING":"",i.toneMapping!==Pi?Ge.tonemapping_pars_fragment:"",i.toneMapping!==Pi?Dm("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Um("linearToOutputTexel",i.outputColorSpace),Nm(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Qr).join(`
`)),s=Xs(s),s=bl(s,i),s=Tl(s,i),o=Xs(o),o=bl(o,i),o=Tl(o,i),s=wl(s),o=wl(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+m+s,M=x+f+o,C=yl(a,a.VERTEX_SHADER,_),w=yl(a,a.FRAGMENT_SHADER,M);a.attachShader(g,C),a.attachShader(g,w),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function E(L){if(e.debug.checkShaderErrors){let F=a.getProgramInfoLog(g).trim(),k=a.getShaderInfoLog(C).trim(),G=a.getShaderInfoLog(w).trim(),q=!0,V=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,C,w);else{let Q=Sl(a,C,"vertex"),H=Sl(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+Q+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(V=!1);V&&(L.diagnostics={runnable:q,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:f}})}a.deleteShader(C),a.deleteShader(w),I=new $a(a,g),y=Bm(a,g)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(g,Rm)),b},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}var Zm=0,Km=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $m(e),t.set(e,i)),i}},$m=class{constructor(e){this.id=Zm++,this.code=e,this.usedTimes=0}};function Qm(e,t,i,r,a,n,s){let o=new xh,l=new Km,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,b,L,F,k){let G=F.fog,q=k.geometry,V=y.isMeshStandardMaterial?F.environment:null,Q=(y.isMeshStandardMaterial?i:t).get(y.envMap||V),H=Q&&Q.mapping===sn?Q.image.height:null,se=v[y.type];y.precision!==null&&(p=a.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Le=de!==void 0?de.length:0,ze=0;q.morphAttributes.position!==void 0&&(ze=1),q.morphAttributes.normal!==void 0&&(ze=2),q.morphAttributes.color!==void 0&&(ze=3);let X,re,be,ye;if(se){let Ke=Kt[se];X=Ke.vertexShader,re=Ke.fragmentShader}else X=y.vertexShader,re=y.fragmentShader,l.update(y),be=l.getVertexShaderID(y),ye=l.getFragmentShaderID(y);let le=e.getRenderTarget(),Pe=e.state.buffers.depth.getReversed(),We=k.isInstancedMesh===!0,Ue=k.isBatchedMesh===!0,Z=!!y.map,oe=!!y.matcap,P=!!Q,xe=!!y.aoMap,ae=!!y.lightMap,Se=!!y.bumpMap,ee=!!y.normalMap,De=!!y.displacementMap,fe=!!y.emissiveMap,Me=!!y.metalnessMap,R=!!y.roughnessMap,S=y.anisotropy>0,O=y.clearcoat>0,J=y.dispersion>0,$=y.iridescence>0,W=y.sheen>0,Ce=y.transmission>0,ue=S&&!!y.anisotropyMap,ge=O&&!!y.clearcoatMap,Oe=O&&!!y.clearcoatNormalMap,ne=O&&!!y.clearcoatRoughnessMap,ve=$&&!!y.iridescenceMap,je=$&&!!y.iridescenceThicknessMap,Ne=W&&!!y.sheenColorMap,_e=W&&!!y.sheenRoughnessMap,ke=!!y.specularMap,Xe=!!y.specularColorMap,nt=!!y.specularIntensityMap,D=Ce&&!!y.transmissionMap,ie=Ce&&!!y.thicknessMap,j=!!y.gradientMap,K=!!y.alphaMap,pe=y.alphaTest>0,he=!!y.alphaHash,Ye=!!y.extensions,ot=Pi;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ot=e.toneMapping);let vt={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:re,defines:y.defines,customVertexShaderID:be,customFragmentShaderID:ye,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&k._colorsTexture!==null,instancing:We,instancingColor:We&&k.instanceColor!==null,instancingMorph:We&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Nr,alphaToCoverage:!!y.alphaToCoverage,map:Z,matcap:oe,envMap:P,envMapMode:P&&Q.mapping,envMapCubeUVHeight:H,aoMap:xe,lightMap:ae,bumpMap:Se,normalMap:ee,displacementMap:d&&De,emissiveMap:fe,normalMapObjectSpace:ee&&y.normalMapType===su,normalMapTangentSpace:ee&&y.normalMapType===no,metalnessMap:Me,roughnessMap:R,anisotropy:S,anisotropyMap:ue,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:Oe,clearcoatRoughnessMap:ne,dispersion:J,iridescence:$,iridescenceMap:ve,iridescenceThicknessMap:je,sheen:W,sheenColorMap:Ne,sheenRoughnessMap:_e,specularMap:ke,specularColorMap:Xe,specularIntensityMap:nt,transmission:Ce,transmissionMap:D,thicknessMap:ie,gradientMap:j,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:pe,alphaHash:he,combine:y.combine,mapUv:Z&&g(y.map.channel),aoMapUv:xe&&g(y.aoMap.channel),lightMapUv:ae&&g(y.lightMap.channel),bumpMapUv:Se&&g(y.bumpMap.channel),normalMapUv:ee&&g(y.normalMap.channel),displacementMapUv:De&&g(y.displacementMap.channel),emissiveMapUv:fe&&g(y.emissiveMap.channel),metalnessMapUv:Me&&g(y.metalnessMap.channel),roughnessMapUv:R&&g(y.roughnessMap.channel),anisotropyMapUv:ue&&g(y.anisotropyMap.channel),clearcoatMapUv:ge&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:je&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(y.sheenRoughnessMap.channel),specularMapUv:ke&&g(y.specularMap.channel),specularColorMapUv:Xe&&g(y.specularColorMap.channel),specularIntensityMapUv:nt&&g(y.specularIntensityMap.channel),transmissionMapUv:D&&g(y.transmissionMap.channel),thicknessMapUv:ie&&g(y.thicknessMap.channel),alphaMapUv:K&&g(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ee||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Z||K),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:ze,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:Z&&y.map.isVideoTexture===!0&&qe.getTransfer(y.map.colorSpace)===$e,decodeVideoTextureEmissive:fe&&y.emissiveMap.isVideoTexture===!0&&qe.getTransfer(y.emissiveMap.colorSpace)===$e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===bt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||Ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return vt.vertexUv1s=h.has(1),vt.vertexUv2s=h.has(2),vt.vertexUv3s=h.has(3),h.clear(),vt}function f(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(b,y),_(b,y),b.push(e.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){let b=v[y.type],L;if(b){let F=Kt[b];L=ra.clone(F.uniforms)}else L=y.uniforms;return L}function C(y,b){let L;for(let F=0,k=c.length;F<k;F++){let G=c[F];if(G.cacheKey===b){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Jm(e,b,y,n),c.push(L)),L}function w(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),y.destroy()}}function E(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:I}}function eg(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function tg(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Al(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Cl(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,v,g,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,v,g,m){let f=s(u,d,p,v,g,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function h(u,d){i.length>1&&i.sort(u||tg),r.length>1&&r.sort(d||Al),a.length>1&&a.sort(d||Al)}function c(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function ig(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Cl,e.set(r,[s])):a>=n.length?(s=new Cl,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function rg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new A,color:new we};break;case"SpotLight":i={position:new A,direction:new A,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new A,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new A,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new A,halfWidth:new A,halfHeight:new A};break}return e[t.id]=i,i}}}function ag(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var ng=0;function sg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function og(e){let t=new rg,i=ag(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new A);let a=new A,n=new Ve,s=new Ve;function o(h){let c=0,u=0,d=0;for(let y=0;y<9;y++)r.probe[y].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,x=0,_=0,M=0,C=0,w=0,E=0;h.sort(sg);for(let y=0,b=h.length;y<b;y++){let L=h[y],F=L.color,k=L.intensity,G=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)c+=F.r*k,u+=F.g*k,d+=F.b*k;else if(L.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(L.sh.coefficients[V],k);E++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,H=i.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,r.directionalShadow[p]=H,r.directionalShadowMap[p]=q,r.directionalShadowMatrix[p]=L.shadow.matrix,x++}r.directional[p]=V,p++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(F).multiplyScalar(k),V.distance=G,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,r.spot[g]=V;let Q=L.shadow;if(L.map&&(r.spotLightMap[C]=L.map,C++,Q.updateMatrices(L),L.castShadow&&w++),r.spotLightMatrix[g]=Q.matrix,L.castShadow){let H=i.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,r.spotShadow[g]=H,r.spotShadowMap[g]=q,M++}g++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(F).multiplyScalar(k),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),r.rectArea[m]=V,m++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let Q=L.shadow,H=i.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,r.pointShadow[v]=H,r.pointShadowMap[v]=q,r.pointShadowMatrix[v]=L.shadow.matrix,_++}r.point[v]=V,v++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(k),V.groundColor.copy(L.groundColor).multiplyScalar(k),r.hemi[f]=V,f++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let I=r.hash;(I.directionalLength!==p||I.pointLength!==v||I.spotLength!==g||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==x||I.numPointShadows!==_||I.numSpotShadows!==M||I.numSpotMaps!==C||I.numLightProbes!==E)&&(r.directional.length=p,r.spot.length=g,r.rectArea.length=m,r.point.length=v,r.hemi.length=f,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=M,r.spotShadowMap.length=M,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=M+C-w,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=w,r.numLightProbes=E,I.directionalLength=p,I.pointLength=v,I.spotLength=g,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=x,I.numPointShadows=_,I.numSpotShadows=M,I.numSpotMaps=C,I.numLightProbes=E,r.version=ng++)}function l(h,c){let u=0,d=0,p=0,v=0,g=0,m=c.matrixWorldInverse;for(let f=0,x=h.length;f<x;f++){let _=h[f];if(_.isDirectionalLight){let M=r.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=r.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let M=r.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let M=r.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let M=r.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function Rl(e){let t=new og(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function lg(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Rl(e),t.set(a,[o])):n>=s.length?(o=new Rl(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var hg=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cg=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function pg(e,t,i){let r=new hn,a=new Y,n=new Y,s=new ht,o=new hg({depthPacking:nu}),l=new cg,h={},c=i.maxTextureSize,u={[gi]:bt,[bt]:gi,[kt]:kt},d=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:ug,fragmentShader:dg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Qe;v.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new et(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let f=this.type;this.render=function(w,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let y=e.getRenderTarget(),b=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),F=e.state;F.setBlending(fi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=f!==ui&&this.type===ui,G=f===ui&&this.type!==ui;for(let q=0,V=w.length;q<V;q++){let Q=w[q],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);let se=H.getFrameExtents();if(a.multiply(se),n.copy(H.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/se.x),a.x=n.x*se.x,H.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/se.y),a.y=n.y*se.y,H.mapSize.y=n.y)),H.map===null||k===!0||G===!0){let Le=this.type!==ui?{minFilter:wt,magFilter:wt}:{};H.map!==null&&H.map.dispose(),H.map=new Ft(a.x,a.y,Le),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();let de=H.getViewportCount();for(let Le=0;Le<de;Le++){let ze=H.getViewport(Le);s.set(n.x*ze.x,n.y*ze.y,n.x*ze.z,n.y*ze.w),F.viewport(s),H.updateMatrices(Q,Le),r=H.getFrustum(),M(E,I,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===ui&&x(H,I),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(y,b,L)};function x(w,E){let I=t.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ft(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(E,null,I,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(E,null,I,p,g,null)}function _(w,E,I,y){let b=null,L=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)b=L;else if(b=I.isPointLight===!0?l:o,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let F=b.uuid,k=E.uuid,G=h[F];G===void 0&&(G={},h[F]=G);let q=G[k];q===void 0&&(q=b.clone(),G[k]=q,E.addEventListener("dispose",C)),b=q}if(b.visible=E.visible,b.wireframe=E.wireframe,y===ui?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=e.properties.get(b);F.light=I}return b}function M(w,E,I,y,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ui)&&(!w.frustumCulled||r.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let F=t.update(w),k=w.material;if(Array.isArray(k)){let G=F.groups;for(let q=0,V=G.length;q<V;q++){let Q=G[q],H=k[Q.materialIndex];if(H&&H.visible){let se=_(w,H,y,b);w.onBeforeShadow(e,w,E,I,F,se,Q),e.renderBufferDirect(I,null,F,se,w,Q),w.onAfterShadow(e,w,E,I,F,se,Q)}}}else if(k.visible){let G=_(w,k,y,b);w.onBeforeShadow(e,w,E,I,F,G,null),e.renderBufferDirect(I,null,F,G,w,null),w.onAfterShadow(e,w,E,I,F,G,null)}}let L=w.children;for(let F=0,k=L.length;F<k;F++)M(L[F],E,I,y,b)}function C(w){w.target.removeEventListener("dispose",C);for(let E in h){let I=h[E],y=w.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}var fg={[ss]:os,[ls]:us,[hs]:ds,[Cr]:cs,[os]:ss,[us]:ls,[ds]:hs,[cs]:Cr};function mg(e,t){function i(){let D=!1,ie=new ht,j=null,K=new ht(0,0,0,0);return{setMask:function(pe){j!==pe&&!D&&(e.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){D=pe},setClear:function(pe,he,Ye,ot,vt){vt===!0&&(pe*=ot,he*=ot,Ye*=ot),ie.set(pe,he,Ye,ot),K.equals(ie)===!1&&(e.clearColor(pe,he,Ye,ot),K.copy(ie))},reset:function(){D=!1,j=null,K.set(-1,0,0,0)}}}function r(){let D=!1,ie=!1,j=null,K=null,pe=null;return{setReversed:function(he){if(ie!==he){let Ye=t.get("EXT_clip_control");ie?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let ot=pe;pe=null,this.setClear(ot)}ie=he},getReversed:function(){return ie},setTest:function(he){he?le(e.DEPTH_TEST):Pe(e.DEPTH_TEST)},setMask:function(he){j!==he&&!D&&(e.depthMask(he),j=he)},setFunc:function(he){if(ie&&(he=fg[he]),K!==he){switch(he){case ss:e.depthFunc(e.NEVER);break;case os:e.depthFunc(e.ALWAYS);break;case ls:e.depthFunc(e.LESS);break;case Cr:e.depthFunc(e.LEQUAL);break;case hs:e.depthFunc(e.EQUAL);break;case cs:e.depthFunc(e.GEQUAL);break;case us:e.depthFunc(e.GREATER);break;case ds:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}K=he}},setLocked:function(he){D=he},setClear:function(he){pe!==he&&(ie&&(he=1-he),e.clearDepth(he),pe=he)},reset:function(){D=!1,j=null,K=null,pe=null,ie=!1}}}function a(){let D=!1,ie=null,j=null,K=null,pe=null,he=null,Ye=null,ot=null,vt=null;return{setTest:function(Ke){D||(Ke?le(e.STENCIL_TEST):Pe(e.STENCIL_TEST))},setMask:function(Ke){ie!==Ke&&!D&&(e.stencilMask(Ke),ie=Ke)},setFunc:function(Ke,ni,Jt){(j!==Ke||K!==ni||pe!==Jt)&&(e.stencilFunc(Ke,ni,Jt),j=Ke,K=ni,pe=Jt)},setOp:function(Ke,ni,Jt){(he!==Ke||Ye!==ni||ot!==Jt)&&(e.stencilOp(Ke,ni,Jt),he=Ke,Ye=ni,ot=Jt)},setLocked:function(Ke){D=Ke},setClear:function(Ke){vt!==Ke&&(e.clearStencil(Ke),vt=Ke)},reset:function(){D=!1,ie=null,j=null,K=null,pe=null,he=null,Ye=null,ot=null,vt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,x=null,_=null,M=null,C=null,w=null,E=new we(0,0,0),I=0,y=!1,b=null,L=null,F=null,k=null,G=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Q>=2);let se=null,de={},Le=e.getParameter(e.SCISSOR_BOX),ze=e.getParameter(e.VIEWPORT),X=new ht().fromArray(Le),re=new ht().fromArray(ze);function be(D,ie,j,K){let pe=new Uint8Array(4),he=e.createTexture();e.bindTexture(D,he),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<j;Ye++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(ie,0,e.RGBA,1,1,K,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D(ie+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return he}let ye={};ye[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),ye[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ye[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(e.DEPTH_TEST),s.setFunc(Cr),Se(!1),ee(Lo),le(e.CULL_FACE),xe(fi);function le(D){c[D]!==!0&&(e.enable(D),c[D]=!0)}function Pe(D){c[D]!==!1&&(e.disable(D),c[D]=!1)}function We(D,ie){return u[D]!==ie?(e.bindFramebuffer(D,ie),u[D]=ie,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ie),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ue(D,ie){let j=p,K=!1;if(D){j=d.get(ie),j===void 0&&(j=[],d.set(ie,j));let pe=D.textures;if(j.length!==pe.length||j[0]!==e.COLOR_ATTACHMENT0){for(let he=0,Ye=pe.length;he<Ye;he++)j[he]=e.COLOR_ATTACHMENT0+he;j.length=pe.length,K=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,K=!0);K&&e.drawBuffers(j)}function Z(D){return v!==D?(e.useProgram(D),v=D,!0):!1}let oe={[ji]:e.FUNC_ADD,[Fc]:e.FUNC_SUBTRACT,[Bc]:e.FUNC_REVERSE_SUBTRACT};oe[zc]=e.MIN,oe[kc]=e.MAX;let P={[Gc]:e.ZERO,[Vc]:e.ONE,[Hc]:e.SRC_COLOR,[as]:e.SRC_ALPHA,[Jc]:e.SRC_ALPHA_SATURATE,[qc]:e.DST_COLOR,[Xc]:e.DST_ALPHA,[Wc]:e.ONE_MINUS_SRC_COLOR,[ns]:e.ONE_MINUS_SRC_ALPHA,[Yc]:e.ONE_MINUS_DST_COLOR,[jc]:e.ONE_MINUS_DST_ALPHA,[Zc]:e.CONSTANT_COLOR,[Kc]:e.ONE_MINUS_CONSTANT_COLOR,[$c]:e.CONSTANT_ALPHA,[Qc]:e.ONE_MINUS_CONSTANT_ALPHA};function xe(D,ie,j,K,pe,he,Ye,ot,vt,Ke){if(D===fi){g===!0&&(Pe(e.BLEND),g=!1);return}if(g===!1&&(le(e.BLEND),g=!0),D!==Oc){if(D!==m||Ke!==y){if((f!==ji||M!==ji)&&(e.blendEquation(e.FUNC_ADD),f=ji,M=ji),Ke)switch(D){case Ri:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ar:e.blendFunc(e.ONE,e.ONE);break;case Uo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Do:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ri:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ar:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case Uo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Do:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,_=null,C=null,w=null,E.set(0,0,0),I=0,m=D,y=Ke}return}pe=pe||ie,he=he||j,Ye=Ye||K,(ie!==f||pe!==M)&&(e.blendEquationSeparate(oe[ie],oe[pe]),f=ie,M=pe),(j!==x||K!==_||he!==C||Ye!==w)&&(e.blendFuncSeparate(P[j],P[K],P[he],P[Ye]),x=j,_=K,C=he,w=Ye),(ot.equals(E)===!1||vt!==I)&&(e.blendColor(ot.r,ot.g,ot.b,vt),E.copy(ot),I=vt),m=D,y=!1}function ae(D,ie){D.side===kt?Pe(e.CULL_FACE):le(e.CULL_FACE);let j=D.side===bt;ie&&(j=!j),Se(j),D.blending===Ri&&D.transparent===!1?xe(fi):xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),n.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(D){b!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),b=D)}function ee(D){D!==Dc?(le(e.CULL_FACE),D!==L&&(D===Lo?e.cullFace(e.BACK):D===Nc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pe(e.CULL_FACE),L=D}function De(D){D!==F&&(V&&e.lineWidth(D),F=D)}function fe(D,ie,j){D?(le(e.POLYGON_OFFSET_FILL),(k!==ie||G!==j)&&(e.polygonOffset(ie,j),k=ie,G=j)):Pe(e.POLYGON_OFFSET_FILL)}function Me(D){D?le(e.SCISSOR_TEST):Pe(e.SCISSOR_TEST)}function R(D){D===void 0&&(D=e.TEXTURE0+q-1),se!==D&&(e.activeTexture(D),se=D)}function S(D,ie,j){j===void 0&&(se===null?j=e.TEXTURE0+q-1:j=se);let K=de[j];K===void 0&&(K={type:void 0,texture:void 0},de[j]=K),(K.type!==D||K.texture!==ie)&&(se!==j&&(e.activeTexture(j),se=j),e.bindTexture(D,ie||ye[D]),K.type=D,K.texture=ie)}function O(){let D=de[se];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{e.compressedTexImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{e.compressedTexImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{e.texSubImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{e.texSubImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{e.texStorage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{e.texStorage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{e.texImage2D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{e.texImage3D.apply(e,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(D){X.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function _e(D){re.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function ke(D,ie){let j=h.get(ie);j===void 0&&(j=new WeakMap,h.set(ie,j));let K=j.get(D);K===void 0&&(K=e.getUniformBlockIndex(ie,D.name),j.set(D,K))}function Xe(D,ie){let j=h.get(ie).get(D);l.get(ie)!==j&&(e.uniformBlockBinding(ie,j,D.__bindingPointIndex),l.set(ie,j))}function nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},se=null,de={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,x=null,_=null,M=null,C=null,w=null,E=new we(0,0,0),I=0,y=!1,b=null,L=null,F=null,k=null,G=null,X.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:le,disable:Pe,bindFramebuffer:We,drawBuffers:Ue,useProgram:Z,setBlending:xe,setMaterial:ae,setFlipSided:Se,setCullFace:ee,setLineWidth:De,setPolygonOffset:fe,setScissorTest:Me,activeTexture:R,bindTexture:S,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:ve,texImage3D:je,updateUBOMapping:ke,uniformBlockBinding:Xe,texStorage2D:Oe,texStorage3D:ne,texSubImage2D:W,texSubImage3D:Ce,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:Ne,viewport:_e,reset:nt}}function Pl(e,t,i,r){let a=gg(r);switch(i){case rh:return e*t;case nh:return e*t;case sh:return e*t*2;case to:return e*t/a.components*a.byteLength;case io:return e*t/a.components*a.byteLength;case oh:return e*t*2/a.components*a.byteLength;case ro:return e*t*2/a.components*a.byteLength;case ah:return e*t*3/a.components*a.byteLength;case jt:return e*t*4/a.components*a.byteLength;case ao:return e*t*4/a.components*a.byteLength;case Wa:case Xa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ja:case qa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vs:case xs:return Math.max(e,16)*Math.max(t,8)/4;case gs:case _s:return Math.max(e,8)*Math.max(t,8)/2;case ys:case Ms:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ts:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ws:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Es:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case As:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Cs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Rs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ps:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Is:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ls:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Us:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ds:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ns:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Os:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ya:case Fs:case Bs:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lh:case zs:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ks:case Gs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gg(e){switch(e){case vi:case eh:return{byteLength:1,components:1};case ia:case th:case qt:return{byteLength:2,components:1};case Qs:case eo:return{byteLength:2,components:4};case Zi:case $s:case Qt:return{byteLength:4,components:1};case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function vg(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Y,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,S){return p?new OffscreenCanvas(R,S):tn("canvas")}function g(R,S,O){let J=1,$=Me(R);if(($.width>O||$.height>O)&&(J=O/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let W=Math.floor(J*$.width),Ce=Math.floor(J*$.height);u===void 0&&(u=v(W,Ce));let ue=S?v(W,Ce):u;return ue.width=W,ue.height=Ce,ue.getContext("2d").drawImage(R,0,0,W,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+W+"x"+Ce+")."),ue}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){e.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(R,S,O,J,$=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=S;if(S===e.RED&&(O===e.FLOAT&&(W=e.R32F),O===e.HALF_FLOAT&&(W=e.R16F),O===e.UNSIGNED_BYTE&&(W=e.R8)),S===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.R8UI),O===e.UNSIGNED_SHORT&&(W=e.R16UI),O===e.UNSIGNED_INT&&(W=e.R32UI),O===e.BYTE&&(W=e.R8I),O===e.SHORT&&(W=e.R16I),O===e.INT&&(W=e.R32I)),S===e.RG&&(O===e.FLOAT&&(W=e.RG32F),O===e.HALF_FLOAT&&(W=e.RG16F),O===e.UNSIGNED_BYTE&&(W=e.RG8)),S===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RG8UI),O===e.UNSIGNED_SHORT&&(W=e.RG16UI),O===e.UNSIGNED_INT&&(W=e.RG32UI),O===e.BYTE&&(W=e.RG8I),O===e.SHORT&&(W=e.RG16I),O===e.INT&&(W=e.RG32I)),S===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGB8UI),O===e.UNSIGNED_SHORT&&(W=e.RGB16UI),O===e.UNSIGNED_INT&&(W=e.RGB32UI),O===e.BYTE&&(W=e.RGB8I),O===e.SHORT&&(W=e.RGB16I),O===e.INT&&(W=e.RGB32I)),S===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),O===e.UNSIGNED_INT&&(W=e.RGBA32UI),O===e.BYTE&&(W=e.RGBA8I),O===e.SHORT&&(W=e.RGBA16I),O===e.INT&&(W=e.RGBA32I)),S===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),S===e.RGBA){let Ce=$?on:qe.getTransfer(J);O===e.FLOAT&&(W=e.RGBA32F),O===e.HALF_FLOAT&&(W=e.RGBA16F),O===e.UNSIGNED_BYTE&&(W=Ce===$e?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function M(R,S){let O;return R?S===null||S===Zi||S===Lr?O=e.DEPTH24_STENCIL8:S===Qt?O=e.DEPTH32F_STENCIL8:S===ia&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Lr?O=e.DEPTH_COMPONENT24:S===Qt?O=e.DEPTH_COMPONENT32F:S===ia&&(O=e.DEPTH_COMPONENT16),O}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==wt&&R.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){let S=R.target;S.removeEventListener("dispose",w),I(S),S.isVideoTexture&&c.delete(S)}function E(R){let S=R.target;S.removeEventListener("dispose",E),b(S)}function I(R){let S=r.get(R);if(S.__webglInit===void 0)return;let O=R.source,J=d.get(O);if(J){let $=J[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&y(R),Object.keys(J).length===0&&d.delete(O)}r.remove(R)}function y(R){let S=r.get(R);e.deleteTexture(S.__webglTexture);let O=R.source,J=d.get(O);delete J[S.__cacheKey],s.memory.textures--}function b(R){let S=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let $=0;$<S.__webglFramebuffer[J].length;$++)e.deleteFramebuffer(S.__webglFramebuffer[J][$]);else e.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)e.deleteFramebuffer(S.__webglFramebuffer[J]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let O=R.textures;for(let J=0,$=O.length;J<$;J++){let W=r.get(O[J]);W.__webglTexture&&(e.deleteTexture(W.__webglTexture),s.memory.textures--),r.remove(O[J])}r.remove(R)}let L=0;function F(){L=0}function k(){let R=L;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),L+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let O=r.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(O,R,S);return}}i.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+S)}function V(R,S){let O=r.get(R);if(R.version>0&&O.__version!==R.version){re(O,R,S);return}i.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+S)}function Q(R,S){let O=r.get(R);if(R.version>0&&O.__version!==R.version){re(O,R,S);return}i.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+S)}function H(R,S){let O=r.get(R);if(R.version>0&&O.__version!==R.version){be(O,R,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+S)}let se={[Ir]:e.REPEAT,[Yi]:e.CLAMP_TO_EDGE,[ms]:e.MIRRORED_REPEAT},de={[wt]:e.NEAREST,[ru]:e.NEAREST_MIPMAP_NEAREST,[pa]:e.NEAREST_MIPMAP_LINEAR,[$t]:e.LINEAR,[bn]:e.LINEAR_MIPMAP_NEAREST,[Ji]:e.LINEAR_MIPMAP_LINEAR},Le={[ou]:e.NEVER,[pu]:e.ALWAYS,[lu]:e.LESS,[hh]:e.LEQUAL,[hu]:e.EQUAL,[du]:e.GEQUAL,[cu]:e.GREATER,[uu]:e.NOTEQUAL};function ze(R,S){if(S.type===Qt&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===bn||S.magFilter===pa||S.magFilter===Ji||S.minFilter===$t||S.minFilter===bn||S.minFilter===pa||S.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,se[S.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,se[S.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,se[S.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,de[S.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wt||S.minFilter!==pa&&S.minFilter!==Ji||S.type===Qt&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function X(R,S){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));let J=S.source,$=d.get(J);$===void 0&&($={},d.set(J,$));let W=G(S);if(W!==R.__cacheKey){$[W]===void 0&&($[W]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,O=!0),$[W].usedTimes++;let Ce=$[R.__cacheKey];Ce!==void 0&&($[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(S)),R.__cacheKey=W,R.__webglTexture=$[W].texture}return O}function re(R,S,O){let J=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=e.TEXTURE_3D);let $=X(R,S),W=S.source;i.bindTexture(J,R.__webglTexture,e.TEXTURE0+O);let Ce=r.get(W);if(W.version!==Ce.__version||$===!0){i.activeTexture(e.TEXTURE0+O);let ue=qe.getPrimaries(qe.workingColorSpace),ge=S.colorSpace===di?null:qe.getPrimaries(S.colorSpace),Oe=S.colorSpace===di||ue===ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ne=g(S.image,!1,a.maxTextureSize);ne=fe(S,ne);let ve=n.convert(S.format,S.colorSpace),je=n.convert(S.type),Ne=_(S.internalFormat,ve,je,S.colorSpace,S.isVideoTexture);ze(J,S);let _e,ke=S.mipmaps,Xe=S.isVideoTexture!==!0,nt=Ce.__version===void 0||$===!0,D=W.dataReady,ie=C(S,ne);if(S.isDepthTexture)Ne=M(S.format===Ur,S.type),nt&&(Xe?i.texStorage2D(e.TEXTURE_2D,1,Ne,ne.width,ne.height):i.texImage2D(e.TEXTURE_2D,0,Ne,ne.width,ne.height,0,ve,je,null));else if(S.isDataTexture)if(ke.length>0){Xe&&nt&&i.texStorage2D(e.TEXTURE_2D,ie,Ne,ke[0].width,ke[0].height);for(let j=0,K=ke.length;j<K;j++)_e=ke[j],Xe?D&&i.texSubImage2D(e.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,je,_e.data):i.texImage2D(e.TEXTURE_2D,j,Ne,_e.width,_e.height,0,ve,je,_e.data);S.generateMipmaps=!1}else Xe?(nt&&i.texStorage2D(e.TEXTURE_2D,ie,Ne,ne.width,ne.height),D&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,je,ne.data)):i.texImage2D(e.TEXTURE_2D,0,Ne,ne.width,ne.height,0,ve,je,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&nt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ie,Ne,ke[0].width,ke[0].height,ne.depth);for(let j=0,K=ke.length;j<K;j++)if(_e=ke[j],S.format!==jt)if(ve!==null)if(Xe){if(D)if(S.layerUpdates.size>0){let pe=Pl(_e.width,_e.height,S.format,S.type);for(let he of S.layerUpdates){let Ye=_e.data.subarray(he*pe/_e.data.BYTES_PER_ELEMENT,(he+1)*pe/_e.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,he,_e.width,_e.height,1,ve,Ye)}S.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,ne.depth,ve,_e.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,Ne,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?D&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,_e.width,_e.height,ne.depth,ve,je,_e.data):i.texImage3D(e.TEXTURE_2D_ARRAY,j,Ne,_e.width,_e.height,ne.depth,0,ve,je,_e.data)}else{Xe&&nt&&i.texStorage2D(e.TEXTURE_2D,ie,Ne,ke[0].width,ke[0].height);for(let j=0,K=ke.length;j<K;j++)_e=ke[j],S.format!==jt?ve!==null?Xe?D&&i.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,_e.data):i.compressedTexImage2D(e.TEXTURE_2D,j,Ne,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?D&&i.texSubImage2D(e.TEXTURE_2D,j,0,0,_e.width,_e.height,ve,je,_e.data):i.texImage2D(e.TEXTURE_2D,j,Ne,_e.width,_e.height,0,ve,je,_e.data)}else if(S.isDataArrayTexture)if(Xe){if(nt&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ie,Ne,ne.width,ne.height,ne.depth),D)if(S.layerUpdates.size>0){let j=Pl(ne.width,ne.height,S.format,S.type);for(let K of S.layerUpdates){let pe=ne.data.subarray(K*j/ne.data.BYTES_PER_ELEMENT,(K+1)*j/ne.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,ne.width,ne.height,1,ve,je,pe)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,je,ne.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Ne,ne.width,ne.height,ne.depth,0,ve,je,ne.data);else if(S.isData3DTexture)Xe?(nt&&i.texStorage3D(e.TEXTURE_3D,ie,Ne,ne.width,ne.height,ne.depth),D&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,je,ne.data)):i.texImage3D(e.TEXTURE_3D,0,Ne,ne.width,ne.height,ne.depth,0,ve,je,ne.data);else if(S.isFramebufferTexture){if(nt)if(Xe)i.texStorage2D(e.TEXTURE_2D,ie,Ne,ne.width,ne.height);else{let j=ne.width,K=ne.height;for(let pe=0;pe<ie;pe++)i.texImage2D(e.TEXTURE_2D,pe,Ne,j,K,0,ve,je,null),j>>=1,K>>=1}}else if(ke.length>0){if(Xe&&nt){let j=Me(ke[0]);i.texStorage2D(e.TEXTURE_2D,ie,Ne,j.width,j.height)}for(let j=0,K=ke.length;j<K;j++)_e=ke[j],Xe?D&&i.texSubImage2D(e.TEXTURE_2D,j,0,0,ve,je,_e):i.texImage2D(e.TEXTURE_2D,j,Ne,ve,je,_e);S.generateMipmaps=!1}else if(Xe){if(nt){let j=Me(ne);i.texStorage2D(e.TEXTURE_2D,ie,Ne,j.width,j.height)}D&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,je,ne)}else i.texImage2D(e.TEXTURE_2D,0,Ne,ve,je,ne);m(S)&&f(J),Ce.__version=W.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function be(R,S,O){if(S.image.length!==6)return;let J=X(R,S),$=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+O);let W=r.get($);if($.version!==W.__version||J===!0){i.activeTexture(e.TEXTURE0+O);let Ce=qe.getPrimaries(qe.workingColorSpace),ue=S.colorSpace===di?null:qe.getPrimaries(S.colorSpace),ge=S.colorSpace===di||Ce===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!Oe&&!ne?ve[K]=g(S.image[K],!0,a.maxCubemapSize):ve[K]=ne?S.image[K].image:S.image[K],ve[K]=fe(S,ve[K]);let je=ve[0],Ne=n.convert(S.format,S.colorSpace),_e=n.convert(S.type),ke=_(S.internalFormat,Ne,_e,S.colorSpace),Xe=S.isVideoTexture!==!0,nt=W.__version===void 0||J===!0,D=$.dataReady,ie=C(S,je);ze(e.TEXTURE_CUBE_MAP,S);let j;if(Oe){Xe&&nt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ie,ke,je.width,je.height);for(let K=0;K<6;K++){j=ve[K].mipmaps;for(let pe=0;pe<j.length;pe++){let he=j[pe];S.format!==jt?Ne!==null?Xe?D&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,he.width,he.height,Ne,he.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,ke,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?D&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,he.width,he.height,Ne,_e,he.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,ke,he.width,he.height,0,Ne,_e,he.data)}}}else{if(j=S.mipmaps,Xe&&nt){j.length>0&&ie++;let K=Me(ve[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ie,ke,K.width,K.height)}for(let K=0;K<6;K++)if(ne){Xe?D&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,Ne,_e,ve[K].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,ve[K].width,ve[K].height,0,Ne,_e,ve[K].data);for(let pe=0;pe<j.length;pe++){let he=j[pe].image[K].image;Xe?D&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,he.width,he.height,Ne,_e,he.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,ke,he.width,he.height,0,Ne,_e,he.data)}}else{Xe?D&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ne,_e,ve[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,Ne,_e,ve[K]);for(let pe=0;pe<j.length;pe++){let he=j[pe];Xe?D&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,Ne,_e,he.image[K]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,ke,Ne,_e,he.image[K])}}}m(S)&&f(e.TEXTURE_CUBE_MAP),W.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ye(R,S,O,J,$,W){let Ce=n.convert(O.format,O.colorSpace),ue=n.convert(O.type),ge=_(O.internalFormat,Ce,ue,O.colorSpace),Oe=r.get(S),ne=r.get(O);if(ne.__renderTarget=S,!Oe.__hasExternalTextures){let ve=Math.max(1,S.width>>W),je=Math.max(1,S.height>>W);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?i.texImage3D($,W,ge,ve,je,S.depth,0,Ce,ue,null):i.texImage2D($,W,ge,ve,je,0,Ce,ue,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),ee(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,$,ne.__webglTexture,0,Se(S)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,J,$,ne.__webglTexture,W),i.bindFramebuffer(e.FRAMEBUFFER,null)}function le(R,S,O){if(e.bindRenderbuffer(e.RENDERBUFFER,R),S.depthBuffer){let J=S.depthTexture,$=J&&J.isDepthTexture?J.type:null,W=M(S.stencilBuffer,$),Ce=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=Se(S);ee(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,W,S.width,S.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,W,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,W,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ce,e.RENDERBUFFER,R)}else{let J=S.textures;for(let $=0;$<J.length;$++){let W=J[$],Ce=n.convert(W.format,W.colorSpace),ue=n.convert(W.type),ge=_(W.internalFormat,Ce,ue,W.colorSpace),Oe=Se(S);O&&ee(S)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,ge,S.width,S.height):ee(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,ge,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,ge,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pe(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=r.get(S.depthTexture);O.__renderTarget=S,(!O.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let J=O.__webglTexture,$=Se(S);if(S.depthTexture.format===Tr)ee(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,J,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,J,0);else if(S.depthTexture.format===Ur)ee(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,J,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function We(R){let S=r.get(R),O=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=J}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(S.__webglFramebuffer,R)}else if(O){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=e.createRenderbuffer(),le(S.__webglDepthbuffer[J],R,!1);else{let $=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,W),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,W)}}else if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),le(S.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,$)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(R,S,O){let J=r.get(R);S!==void 0&&ye(J.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&We(R)}function Z(R){let S=R.texture,O=r.get(R),J=r.get(S);R.addEventListener("dispose",E);let $=R.textures,W=R.isWebGLCubeRenderTarget===!0,Ce=$.length>1;if(Ce||(J.__webglTexture===void 0&&(J.__webglTexture=e.createTexture()),J.__version=S.version,s.memory.textures++),W){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let ge=0;ge<S.mipmaps.length;ge++)O.__webglFramebuffer[ue][ge]=e.createFramebuffer()}else O.__webglFramebuffer[ue]=e.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)O.__webglFramebuffer[ue]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Ce)for(let ue=0,ge=$.length;ue<ge;ue++){let Oe=r.get($[ue]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&ee(R)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<$.length;ue++){let ge=$[ue];O.__webglColorRenderbuffer[ue]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);let Oe=n.convert(ge.format,ge.colorSpace),ne=n.convert(ge.type),ve=_(ge.internalFormat,Oe,ne,ge.colorSpace,R.isXRRenderTarget===!0),je=Se(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,je,ve,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),le(O.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(W){i.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),ze(e.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)ye(O.__webglFramebuffer[ue][ge],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else ye(O.__webglFramebuffer[ue],R,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ce){for(let ue=0,ge=$.length;ue<ge;ue++){let Oe=$[ue],ne=r.get(Oe);i.bindTexture(e.TEXTURE_2D,ne.__webglTexture),ze(e.TEXTURE_2D,Oe),ye(O.__webglFramebuffer,R,Oe,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,0),m(Oe)&&f(e.TEXTURE_2D)}i.unbindTexture()}else{let ue=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ue,J.__webglTexture),ze(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)ye(O.__webglFramebuffer[ge],R,S,e.COLOR_ATTACHMENT0,ue,ge);else ye(O.__webglFramebuffer,R,S,e.COLOR_ATTACHMENT0,ue,0);m(S)&&f(ue),i.unbindTexture()}R.depthBuffer&&We(R)}function oe(R){let S=R.textures;for(let O=0,J=S.length;O<J;O++){let $=S[O];if(m($)){let W=x(R),Ce=r.get($).__webglTexture;i.bindTexture(W,Ce),f(W),i.unbindTexture()}}}let P=[],xe=[];function ae(R){if(R.samples>0){if(ee(R)===!1){let S=R.textures,O=R.width,J=R.height,$=e.COLOR_BUFFER_BIT,W=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ce=r.get(R),ue=S.length>1;if(ue)for(let ge=0;ge<S.length;ge++)i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ue){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);let Oe=r.get(S[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Oe,0)}e.blitFramebuffer(0,0,O,J,0,0,O,J,$,e.NEAREST),l===!0&&(P.length=0,xe.length=0,P.push(e.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.resolveDepthBuffer===!1&&(P.push(W),xe.push(W),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,P))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<S.length;ge++){i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,Ce.__webglColorRenderbuffer[ge]);let Oe=r.get(S[ge]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Oe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function Se(R){return Math.min(a.maxSamples,R.samples)}function ee(R){let S=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(R){let S=s.render.frame;c.get(R)!==S&&(c.set(R,S),R.update())}function fe(R,S){let O=R.colorSpace,J=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Nr&&O!==di&&(qe.getTransfer(O)===$e?(J!==jt||$!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Ue,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ee}function _g(e,t){function i(r,a=di){let n,s=qe.getTransfer(a);if(r===vi)return e.UNSIGNED_BYTE;if(r===Qs)return e.UNSIGNED_SHORT_4_4_4_4;if(r===eo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===ih)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===eh)return e.BYTE;if(r===th)return e.SHORT;if(r===ia)return e.UNSIGNED_SHORT;if(r===$s)return e.INT;if(r===Zi)return e.UNSIGNED_INT;if(r===Qt)return e.FLOAT;if(r===qt)return e.HALF_FLOAT;if(r===rh)return e.ALPHA;if(r===ah)return e.RGB;if(r===jt)return e.RGBA;if(r===nh)return e.LUMINANCE;if(r===sh)return e.LUMINANCE_ALPHA;if(r===Tr)return e.DEPTH_COMPONENT;if(r===Ur)return e.DEPTH_STENCIL;if(r===to)return e.RED;if(r===io)return e.RED_INTEGER;if(r===oh)return e.RG;if(r===ro)return e.RG_INTEGER;if(r===ao)return e.RGBA_INTEGER;if(r===Wa||r===Xa||r===ja||r===qa)if(s===$e)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Wa)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qa)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Wa)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xa)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qa)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gs||r===vs||r===_s||r===xs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===gs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_s)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===xs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ys||r===Ms||r===Ss)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===ys||r===Ms)return s===$e?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ss)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bs||r===Ts||r===ws||r===Es||r===As||r===Cs||r===Rs||r===Ps||r===Is||r===Ls||r===Us||r===Ds||r===Ns||r===Os)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===bs)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ts)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ws)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Es)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===As)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cs)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rs)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ps)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Is)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ls)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Us)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ds)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ns)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Os)return s===$e?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ya||r===Fs||r===Bs)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Ya)return s===$e?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fs)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bs)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lh||r===zs||r===ks||r===Gs)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Ya)return n.COMPRESSED_RED_RGTC1_EXT;if(r===zs)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ks)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gs)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Lr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var xg=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},$n=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,bg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Gt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tg=class extends Or{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,p=null,v=new bg,g=t.getContextAttributes(),m=null,f=null,x=[],_=[],M=new Y,C=null,w=new Ot;w.viewport=new ht;let E=new Ot;E.viewport=new ht;let I=[w,E],y=new xg,b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=x[X];return re===void 0&&(re=new $n,x[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=x[X];return re===void 0&&(re=new $n,x[X]=re),re.getGripSpace()},this.getHand=function(X){let re=x[X];return re===void 0&&(re=new $n,x[X]=re),re.getHandSpace()};function F(X){let re=_.indexOf(X.inputSource);if(re===-1)return;let be=x[re];be!==void 0&&(be.update(X.inputSource,X.frame,l||n),be.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let X=0;X<x.length;X++){let re=_[X];re!==null&&(_[X]=null,x[X].disconnect(re))}b=null,L=null,v.reset(),e.setRenderTarget(m),d=null,u=null,c=null,r=null,f=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0){let re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),f=new Ft(d.framebufferWidth,d.framebufferHeight,{format:jt,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let re=null,be=null,ye=null;g.depth&&(ye=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=g.stencil?Ur:Tr,be=g.stencil?Lr:Zi);let le={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};c=new XRWebGLBinding(r,t),u=c.createProjectionLayer(le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new Ft(u.textureWidth,u.textureHeight,{format:jt,type:vi,depthTexture:new Rh(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let re=0;re<X.removed.length;re++){let be=X.removed[re],ye=_.indexOf(be);ye>=0&&(_[ye]=null,x[ye].disconnect(be))}for(let re=0;re<X.added.length;re++){let be=X.added[re],ye=_.indexOf(be);if(ye===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=_.length){_.push(be),ye=Pe;break}else if(_[Pe]===null){_[Pe]=be,ye=Pe;break}if(ye===-1)break}let le=x[ye];le&&le.connect(be)}}let q=new A,V=new A;function Q(X,re,be){q.setFromMatrixPosition(re.matrixWorld),V.setFromMatrixPosition(be.matrixWorld);let ye=q.distanceTo(V),le=re.projectionMatrix.elements,Pe=be.projectionMatrix.elements,We=le[14]/(le[10]-1),Ue=le[14]/(le[10]+1),Z=(le[9]+1)/le[5],oe=(le[9]-1)/le[5],P=(le[8]-1)/le[0],xe=(Pe[8]+1)/Pe[0],ae=We*P,Se=We*xe,ee=ye/(-P+xe),De=ee*-P;if(re.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(De),X.translateZ(ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),le[10]===-1)X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let fe=We+ee,Me=Ue+ee,R=ae-De,S=Se+(ye-De),O=Z*Ue/Me*fe,J=oe*Ue/Me*fe;X.projectionMatrix.makePerspective(R,S,O,J,fe,Me),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function H(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let re=X.near,be=X.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(be=v.depthFar)),y.near=E.near=w.near=re,y.far=E.far=w.far=be,(b!==y.near||L!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,L=y.far),w.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,y.layers.mask=w.layers.mask|E.layers.mask;let ye=X.parent,le=y.cameras;H(y,ye);for(let Pe=0;Pe<le.length;Pe++)H(le[Pe],ye);le.length===2?Q(y,w,E):y.projectionMatrix.copy(w.projectionMatrix),se(X,y,ye)};function se(X,re,be){be===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(be.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(X){o=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let de=null;function Le(X,re){if(h=re.getViewerPose(l||n),p=re,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(f,d.framebuffer),e.setRenderTarget(f));let ye=!1;be.length!==y.cameras.length&&(y.cameras.length=0,ye=!0);for(let Pe=0;Pe<be.length;Pe++){let We=be[Pe],Ue=null;if(d!==null)Ue=d.getViewport(We);else{let oe=c.getViewSubImage(u,We);Ue=oe.viewport,Pe===0&&(e.setRenderTargetTextures(f,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(f))}let Z=I[Pe];Z===void 0&&(Z=new Ot,Z.layers.enable(Pe),Z.viewport=new ht,I[Pe]=Z),Z.matrix.fromArray(We.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(We.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Pe===0&&(y.matrix.copy(Z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ye===!0&&y.cameras.push(Z)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let Pe=c.getDepthInformation(be[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,r.renderState)}}for(let be=0;be<x.length;be++){let ye=_[be],le=x[be];ye!==null&&le!==void 0&&le.update(ye,re,l||n)}de&&de(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}let ze=new Ah;ze.setAnimationLoop(Le),this.setAnimationLoop=function(X){de=X},this.dispose=function(){}}},Hi=new Ii,wg=new Ve;function Eg(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,wh(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,x,_,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),c(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(n(m,f),v(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),g(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,Hi.copy(M),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Hi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Ag(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let M=_.program;r.uniformBlockBinding(x,M)}function h(x,_){let M=a[x.id];M===void 0&&(v(x),M=c(x),a[x.id]=M,x.addEventListener("dispose",m));let C=_.program;r.updateUBOMapping(x,C);let w=t.render.frame;n[x.id]!==w&&(d(x),n[x.id]=w)}function c(x){let _=u();x.__bindingPointIndex=_;let M=e.createBuffer(),C=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,C,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,M),M}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=a[x.id],M=x.uniforms,C=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,E=M.length;w<E;w++){let I=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,b=I.length;y<b;y++){let L=I[y];if(p(L,w,y,C)===!0){let F=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],G=0;for(let q=0;q<k.length;q++){let V=k[q],Q=g(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,F+G,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,F,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,_,M,C){let w=x.value,E=_+"_"+M;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let I=C[E];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[E]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function v(x){let _=x.uniforms,M=0,C=16;for(let E=0,I=_.length;E<I;E++){let y=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,L=y.length;b<L;b++){let F=y[b],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,q=k.length;G<q;G++){let V=k[G],Q=g(V),H=M%C,se=H%Q.boundary,de=H+se;M+=se,de!==0&&C-de<Q.storage&&(M+=C-de),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=Q.storage}}}let w=M%C;return w>0&&(M+=C-w),x.__size=M,x.__cache={},this}function g(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let M=s.indexOf(_.__bindingPointIndex);s.splice(M,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function f(){for(let x in a)e.deleteBuffer(a[x]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var Dh=class{constructor(e={}){let{canvas:t=mu(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Pi,this.toneMappingExposure=1;let _=this,M=!1,C=0,w=0,E=null,I=-1,y=null,b=new ht,L=new ht,F=null,k=new we(0),G=0,q=t.width,V=t.height,Q=1,H=null,se=null,de=new ht(0,0,q,V),Le=new ht(0,0,q,V),ze=!1,X=new hn,re=!1,be=!1,ye=new Ve,le=new Ve,Pe=new A,We=new ht,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function oe(){return E===null?Q:1}let P=i;function xe(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",pe,!1),P===null){let N="webgl2";if(P=xe(N,T),P===null)throw xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ae,Se,ee,De,fe,Me,R,S,O,J,$,W,Ce,ue,ge,Oe,ne,ve,je,Ne,_e,ke,Xe,nt;function D(){ae=new Uf(P),ae.init(),ke=new _g(P,ae),Se=new Af(P,ae,e,ke),ee=new mg(P,ae),Se.reverseDepthBuffer&&u&&ee.buffers.depth.setReversed(!0),De=new Of(P),fe=new eg,Me=new vg(P,ae,ee,fe,Se,ke,De),R=new Rf(_),S=new Lf(_),O=new Vu(P),Xe=new wf(P,O),J=new Df(P,O,De,Xe),$=new Bf(P,J,O,De),je=new Ff(P,Se,Me),Oe=new Cf(fe),W=new Qm(_,R,S,ae,Se,Xe,Oe),Ce=new Eg(_,fe),ue=new ig,ge=new lg(ae),ve=new Tf(_,R,S,ee,$,d,o),ne=new pg(_,$,Se),nt=new Ag(P,De,Se,ee),Ne=new Ef(P,ae,De),_e=new Nf(P,ae,De),De.programs=W.programs,_.capabilities=Se,_.extensions=ae,_.properties=fe,_.renderLists=ue,_.shadowMap=ne,_.state=ee,_.info=De}D();let ie=new Tg(_,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(q,V,!1))},this.getSize=function(T){return T.set(q,V)},this.setSize=function(T,N,B=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,V=N,t.width=Math.floor(T*Q),t.height=Math.floor(N*Q),B===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(q*Q,V*Q).floor()},this.setDrawingBufferSize=function(T,N,B){q=T,V=N,Q=B,t.width=Math.floor(T*B),t.height=Math.floor(N*B),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(de)},this.setViewport=function(T,N,B,z){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,N,B,z),ee.viewport(b.copy(de).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,N,B,z){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,N,B,z),ee.scissor(L.copy(Le).multiplyScalar(Q).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){ee.setScissorTest(ze=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(T=!0,N=!0,B=!0){let z=0;if(T){let U=!1;if(E!==null){let te=E.texture.format;U=te===ao||te===ro||te===io}if(U){let te=E.texture.type,me=te===vi||te===Zi||te===ia||te===Lr||te===Qs||te===eo,Te=ve.getClearColor(),Ee=ve.getClearAlpha(),Fe=Te.r,Be=Te.g,Re=Te.b;me?(p[0]=Fe,p[1]=Be,p[2]=Re,p[3]=Ee,P.clearBufferuiv(P.COLOR,0,p)):(v[0]=Fe,v[1]=Be,v[2]=Re,v[3]=Ee,P.clearBufferiv(P.COLOR,0,v))}else z|=P.COLOR_BUFFER_BIT}N&&(z|=P.DEPTH_BUFFER_BIT),B&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ue.dispose(),ge.dispose(),fe.dispose(),R.dispose(),S.dispose(),$.dispose(),Xe.dispose(),nt.dispose(),W.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Jt),ie.removeEventListener("sessionend",wo),Ni.stop()};function j(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=De.autoReset,N=ne.enabled,B=ne.autoUpdate,z=ne.needsUpdate,U=ne.type;D(),De.autoReset=T,ne.enabled=N,ne.autoUpdate=B,ne.needsUpdate=z,ne.type=U}function pe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let N=T.target;N.removeEventListener("dispose",he),Ye(N)}function Ye(T){ot(T),fe.remove(T)}function ot(T){let N=fe.get(T).programs;N!==void 0&&(N.forEach(function(B){W.releaseProgram(B)}),T.isShaderMaterial&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,B,z,U,te){N===null&&(N=Ue);let me=U.isMesh&&U.matrixWorld.determinant()<0,Te=Ic(T,N,B,z,U);ee.setMaterial(z,me);let Ee=B.index,Fe=1;if(z.wireframe===!0){if(Ee=J.getWireframeAttribute(B),Ee===void 0)return;Fe=2}let Be=B.drawRange,Re=B.attributes.position,Ze=Be.start*Fe,it=(Be.start+Be.count)*Fe;te!==null&&(Ze=Math.max(Ze,te.start*Fe),it=Math.min(it,(te.start+te.count)*Fe)),Ee!==null?(Ze=Math.max(Ze,0),it=Math.min(it,Ee.count)):Re!=null&&(Ze=Math.max(Ze,0),it=Math.min(it,Re.count));let rt=it-Ze;if(rt<0||rt===1/0)return;Xe.setup(U,z,Te,B,Ee);let ct,at=Ne;if(Ee!==null&&(ct=O.get(Ee),at=_e,at.setIndex(ct)),U.isMesh)z.wireframe===!0?(ee.setLineWidth(z.wireframeLinewidth*oe()),at.setMode(P.LINES)):at.setMode(P.TRIANGLES);else if(U.isLine){let Ae=z.linewidth;Ae===void 0&&(Ae=1),ee.setLineWidth(Ae*oe()),U.isLineSegments?at.setMode(P.LINES):U.isLineLoop?at.setMode(P.LINE_LOOP):at.setMode(P.LINE_STRIP)}else U.isPoints?at.setMode(P.POINTS):U.isSprite&&at.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)at.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))at.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ae=U._multiDrawStarts,Oi=U._multiDrawCounts,Fi=U._multiDrawCount,Vt=Ee?O.get(Ee).bytesPerElement:1,rr=fe.get(z).currentProgram.getUniforms();for(let Ut=0;Ut<Fi;Ut++)rr.setValue(P,"_gl_DrawID",Ut),at.render(Ae[Ut]/Vt,Oi[Ut])}else if(U.isInstancedMesh)at.renderInstances(Ze,rt,U.count);else if(B.isInstancedBufferGeometry){let Ae=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Oi=Math.min(B.instanceCount,Ae);at.renderInstances(Ze,rt,Oi)}else at.render(Ze,rt)};function vt(T,N,B){T.transparent===!0&&T.side===kt&&T.forceSinglePass===!1?(T.side=bt,T.needsUpdate=!0,da(T,N,B),T.side=gi,T.needsUpdate=!0,da(T,N,B),T.side=kt):da(T,N,B)}this.compile=function(T,N,B=null){B===null&&(B=T),m=ge.get(B),m.init(N),x.push(m),B.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),T!==B&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(m.pushLight(U),U.castShadow&&m.pushShadow(U))}),m.setupLights();let z=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let te=U.material;if(te)if(Array.isArray(te))for(let me=0;me<te.length;me++){let Te=te[me];vt(Te,B,U),z.add(Te)}else vt(te,B,U),z.add(te)}),x.pop(),m=null,z},this.compileAsync=function(T,N,B=null){let z=this.compile(T,N,B);return new Promise(U=>{function te(){if(z.forEach(function(me){fe.get(me).currentProgram.isReady()&&z.delete(me)}),z.size===0){U(T);return}setTimeout(te,10)}ae.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Ke=null;function ni(T){Ke&&Ke(T)}function Jt(){Ni.stop()}function wo(){Ni.start()}let Ni=new Ah;Ni.setAnimationLoop(ni),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){Ke=T,ie.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},ie.addEventListener("sessionstart",Jt),ie.addEventListener("sessionend",wo),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,N,E),m=ge.get(T,x.length),m.init(N),x.push(m),le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(le),be=this.localClippingEnabled,re=Oe.init(this.clippingPlanes,be),g=ue.get(T,f.length),g.init(),f.push(g),ie.enabled===!0&&ie.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&Sn(te,N,-1/0,_.sortObjects)}Sn(T,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(H,se),Z=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Z&&ve.addToRenderList(g,T),this.info.render.frame++,re===!0&&Oe.beginShadows();let B=m.state.shadowsArray;ne.render(B,T,N),re===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,U=g.transmissive;if(m.setupLights(),N.isArrayCamera){let te=N.cameras;if(U.length>0)for(let me=0,Te=te.length;me<Te;me++){let Ee=te[me];Ao(z,U,T,Ee)}Z&&ve.render(T);for(let me=0,Te=te.length;me<Te;me++){let Ee=te[me];Eo(g,T,Ee,Ee.viewport)}}else U.length>0&&Ao(z,U,T,N),Z&&ve.render(T),Eo(g,T,N);E!==null&&(Me.updateMultisampleRenderTarget(E),Me.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(_,T,N),Xe.resetDefaultState(),I=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],re===!0&&Oe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?g=f[f.length-1]:g=null};function Sn(T,N,B,z){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){z&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(le);let te=$.update(T),me=T.material;me.visible&&g.push(T,te,me,B,We.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let te=$.update(T),me=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),We.copy(te.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(le)),Array.isArray(me)){let Te=te.groups;for(let Ee=0,Fe=Te.length;Ee<Fe;Ee++){let Be=Te[Ee],Re=me[Be.materialIndex];Re&&Re.visible&&g.push(T,te,Re,B,We.z,Be)}}else me.visible&&g.push(T,te,me,B,We.z,null)}}let U=T.children;for(let te=0,me=U.length;te<me;te++)Sn(U[te],N,B,z)}function Eo(T,N,B,z){let U=T.opaque,te=T.transmissive,me=T.transparent;m.setupLightsView(B),re===!0&&Oe.setGlobalState(_.clippingPlanes,B),z&&ee.viewport(b.copy(z)),U.length>0&&ua(U,N,B),te.length>0&&ua(te,N,B),me.length>0&&ua(me,N,B),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Ao(T,N,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Ft(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?qt:vi,minFilter:Ji,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let U=m.state.transmissionRenderTarget[z.id],te=z.viewport||b;U.setSize(te.z,te.w);let me=_.getRenderTarget();_.setRenderTarget(U),_.getClearColor(k),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Z&&ve.render(B);let Te=_.toneMapping;_.toneMapping=Pi;let Ee=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),re===!0&&Oe.setGlobalState(_.clippingPlanes,z),ua(T,B,z),Me.updateMultisampleRenderTarget(U),Me.updateRenderTargetMipmap(U),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Be=0,Re=N.length;Be<Re;Be++){let Ze=N[Be],it=Ze.object,rt=Ze.geometry,ct=Ze.material,at=Ze.group;if(ct.side===kt&&it.layers.test(z.layers)){let Ae=ct.side;ct.side=bt,ct.needsUpdate=!0,Co(it,B,z,rt,ct,at),ct.side=Ae,ct.needsUpdate=!0,Fe=!0}}Fe===!0&&(Me.updateMultisampleRenderTarget(U),Me.updateRenderTargetMipmap(U))}_.setRenderTarget(me),_.setClearColor(k,G),Ee!==void 0&&(z.viewport=Ee),_.toneMapping=Te}function ua(T,N,B){let z=N.isScene===!0?N.overrideMaterial:null;for(let U=0,te=T.length;U<te;U++){let me=T[U],Te=me.object,Ee=me.geometry,Fe=z===null?me.material:z,Be=me.group;Te.layers.test(B.layers)&&Co(Te,N,B,Ee,Fe,Be)}}function Co(T,N,B,z,U,te){T.onBeforeRender(_,N,B,z,U,te),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(_,N,B,z,T,te),U.transparent===!0&&U.side===kt&&U.forceSinglePass===!1?(U.side=bt,U.needsUpdate=!0,_.renderBufferDirect(B,N,z,U,T,te),U.side=gi,U.needsUpdate=!0,_.renderBufferDirect(B,N,z,U,T,te),U.side=kt):_.renderBufferDirect(B,N,z,U,T,te),T.onAfterRender(_,N,B,z,U,te)}function da(T,N,B){N.isScene!==!0&&(N=Ue);let z=fe.get(T),U=m.state.lights,te=m.state.shadowsArray,me=U.state.version,Te=W.getParameters(T,U.state,te,N,B),Ee=W.getProgramCacheKey(Te),Fe=z.programs;z.environment=T.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(T.isMeshStandardMaterial?S:R).get(T.envMap||z.environment),z.envMapRotation=z.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",he),Fe=new Map,z.programs=Fe);let Be=Fe.get(Ee);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===me)return Po(T,Te),Be}else Te.uniforms=W.getUniforms(T),T.onBeforeCompile(Te,_),Be=W.acquireProgram(Te,Ee),Fe.set(Ee,Be),z.uniforms=Te.uniforms;let Re=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=Oe.uniform),Po(T,Te),z.needsLights=Uc(T),z.lightsStateVersion=me,z.needsLights&&(Re.ambientLightColor.value=U.state.ambient,Re.lightProbe.value=U.state.probe,Re.directionalLights.value=U.state.directional,Re.directionalLightShadows.value=U.state.directionalShadow,Re.spotLights.value=U.state.spot,Re.spotLightShadows.value=U.state.spotShadow,Re.rectAreaLights.value=U.state.rectArea,Re.ltc_1.value=U.state.rectAreaLTC1,Re.ltc_2.value=U.state.rectAreaLTC2,Re.pointLights.value=U.state.point,Re.pointLightShadows.value=U.state.pointShadow,Re.hemisphereLights.value=U.state.hemi,Re.directionalShadowMap.value=U.state.directionalShadowMap,Re.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Re.spotShadowMap.value=U.state.spotShadowMap,Re.spotLightMatrix.value=U.state.spotLightMatrix,Re.spotLightMap.value=U.state.spotLightMap,Re.pointShadowMap.value=U.state.pointShadowMap,Re.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Be,z.uniformsList=null,Be}function Ro(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=$a.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Po(T,N){let B=fe.get(T);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function Ic(T,N,B,z,U){N.isScene!==!0&&(N=Ue),Me.resetTextureUnits();let te=N.fog,me=z.isMeshStandardMaterial?N.environment:null,Te=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Nr,Ee=(z.isMeshStandardMaterial?S:R).get(z.envMap||me),Fe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Be=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!B.morphAttributes.position,Ze=!!B.morphAttributes.normal,it=!!B.morphAttributes.color,rt=Pi;z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(rt=_.toneMapping);let ct=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=ct!==void 0?ct.length:0,Ae=fe.get(z),Oi=m.state.lights;if(re===!0&&(be===!0||T!==y)){let Rt=T===y&&z.id===I;Oe.setState(z,T,Rt)}let Fi=!1;z.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Oi.state.version||Ae.outputColorSpace!==Te||U.isBatchedMesh&&Ae.batching===!1||!U.isBatchedMesh&&Ae.batching===!0||U.isBatchedMesh&&Ae.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ae.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ae.instancing===!1||!U.isInstancedMesh&&Ae.instancing===!0||U.isSkinnedMesh&&Ae.skinning===!1||!U.isSkinnedMesh&&Ae.skinning===!0||U.isInstancedMesh&&Ae.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ae.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ae.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ae.instancingMorph===!1&&U.morphTexture!==null||Ae.envMap!==Ee||z.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Oe.numPlanes||Ae.numIntersection!==Oe.numIntersection)||Ae.vertexAlphas!==Fe||Ae.vertexTangents!==Be||Ae.morphTargets!==Re||Ae.morphNormals!==Ze||Ae.morphColors!==it||Ae.toneMapping!==rt||Ae.morphTargetsCount!==at)&&(Fi=!0):(Fi=!0,Ae.__version=z.version);let Vt=Ae.currentProgram;Fi===!0&&(Vt=da(z,N,U));let rr=!1,Ut=!1,Vr=!1,tt=Vt.getUniforms(),Zt=Ae.uniforms;if(ee.useProgram(Vt.program)&&(rr=!0,Ut=!0,Vr=!0),z.id!==I&&(I=z.id,Ut=!0),rr||y!==T){ee.buffers.depth.getReversed()?(ye.copy(T.projectionMatrix),vu(ye),_u(ye),tt.setValue(P,"projectionMatrix",ye)):tt.setValue(P,"projectionMatrix",T.projectionMatrix),tt.setValue(P,"viewMatrix",T.matrixWorldInverse);let Rt=tt.map.cameraPosition;Rt!==void 0&&Rt.setValue(P,Pe.setFromMatrixPosition(T.matrixWorld)),Se.logarithmicDepthBuffer&&tt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&tt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Ut=!0,Vr=!0)}if(U.isSkinnedMesh){tt.setOptional(P,U,"bindMatrix"),tt.setOptional(P,U,"bindMatrixInverse");let Rt=U.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),tt.setValue(P,"boneTexture",Rt.boneTexture,Me))}U.isBatchedMesh&&(tt.setOptional(P,U,"batchingTexture"),tt.setValue(P,"batchingTexture",U._matricesTexture,Me),tt.setOptional(P,U,"batchingIdTexture"),tt.setValue(P,"batchingIdTexture",U._indirectTexture,Me),tt.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&tt.setValue(P,"batchingColorTexture",U._colorsTexture,Me));let Hr=B.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0)&&je.update(U,B,Vt),(Ut||Ae.receiveShadow!==U.receiveShadow)&&(Ae.receiveShadow=U.receiveShadow,tt.setValue(P,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Zt.envMap.value=Ee,Zt.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(Zt.envMapIntensity.value=N.environmentIntensity),Ut&&(tt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ae.needsLights&&Lc(Zt,Vr),te&&z.fog===!0&&Ce.refreshFogUniforms(Zt,te),Ce.refreshMaterialUniforms(Zt,z,Q,V,m.state.transmissionRenderTarget[T.id]),$a.upload(P,Ro(Ae),Zt,Me)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&($a.upload(P,Ro(Ae),Zt,Me),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&tt.setValue(P,"center",U.center),tt.setValue(P,"modelViewMatrix",U.modelViewMatrix),tt.setValue(P,"normalMatrix",U.normalMatrix),tt.setValue(P,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Rt=z.uniformsGroups;for(let Wr=0,Si=Rt.length;Wr<Si;Wr++){let Io=Rt[Wr];nt.update(Io,Vt),nt.bind(Io,Vt)}}return Vt}function Lc(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Uc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,N,B){fe.get(T.texture).__webglTexture=N,fe.get(T.depthTexture).__webglTexture=B;let z=fe.get(T);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let B=fe.get(T);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,B=0){E=T,C=N,w=B;let z=!0,U=null,te=!1,me=!1;if(T){let Te=fe.get(T);if(Te.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(Te.__webglFramebuffer===void 0)Me.setupRenderTarget(T);else if(Te.__hasExternalTextures)Me.rebindTextures(T,fe.get(T.texture).__webglTexture,fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&fe.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(me=!0);let Fe=fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?U=Fe[N][B]:U=Fe[N],te=!0):T.samples>0&&Me.useMultisampledRTT(T)===!1?U=fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?U=Fe[B]:U=Fe,b.copy(T.viewport),L.copy(T.scissor),F=T.scissorTest}else b.copy(de).multiplyScalar(Q).floor(),L.copy(Le).multiplyScalar(Q).floor(),F=ze;if(ee.bindFramebuffer(P.FRAMEBUFFER,U)&&z&&ee.drawBuffers(T,U),ee.viewport(b),ee.scissor(L),ee.setScissorTest(F),te){let Te=fe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,B)}else if(me){let Te=fe.get(T.texture),Ee=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,B||0,Ee)}I=-1},this.readRenderTargetPixels=function(T,N,B,z,U,te,me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Te=Te[me]),Te){ee.bindFramebuffer(P.FRAMEBUFFER,Te);try{let Ee=T.texture,Fe=Ee.format,Be=Ee.type;if(!Se.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-z&&B>=0&&B<=T.height-U&&P.readPixels(N,B,z,U,ke.convert(Fe),ke.convert(Be),te)}finally{let Ee=E!==null?fe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(T,N,B,z,U,te,me){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Te=Te[me]),Te){let Ee=T.texture,Fe=Ee.format,Be=Ee.type;if(!Se.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-z&&B>=0&&B<=T.height-U){ee.bindFramebuffer(P.FRAMEBUFFER,Te);let Re=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Re),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),P.readPixels(N,B,z,U,ke.convert(Fe),ke.convert(Be),0);let Ze=E!==null?fe.get(E).__webglFramebuffer:null;ee.bindFramebuffer(P.FRAMEBUFFER,Ze);let it=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gu(P,it,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Re),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Re),P.deleteSync(it),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,B=0){T.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let z=Math.pow(2,-B),U=Math.floor(T.image.width*z),te=Math.floor(T.image.height*z),me=N!==null?N.x:0,Te=N!==null?N.y:0;Me.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,me,Te,U,te),ee.unbindTexture()},this.copyTextureToTexture=function(T,N,B=null,z=null,U=0){T.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1],N=arguments[2],U=arguments[3]||0,B=null);let te,me,Te,Ee,Fe,Be,Re,Ze,it,rt=T.isCompressedTexture?T.mipmaps[U]:T.image;B!==null?(te=B.max.x-B.min.x,me=B.max.y-B.min.y,Te=B.isBox3?B.max.z-B.min.z:1,Ee=B.min.x,Fe=B.min.y,Be=B.isBox3?B.min.z:0):(te=rt.width,me=rt.height,Te=rt.depth||1,Ee=0,Fe=0,Be=0),z!==null?(Re=z.x,Ze=z.y,it=z.z):(Re=0,Ze=0,it=0);let ct=ke.convert(N.format),at=ke.convert(N.type),Ae;N.isData3DTexture?(Me.setTexture3D(N,0),Ae=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Me.setTexture2DArray(N,0),Ae=P.TEXTURE_2D_ARRAY):(Me.setTexture2D(N,0),Ae=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Oi=P.getParameter(P.UNPACK_ROW_LENGTH),Fi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Vt=P.getParameter(P.UNPACK_SKIP_PIXELS),rr=P.getParameter(P.UNPACK_SKIP_ROWS),Ut=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,rt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ee),P.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Be);let Vr=T.isDataArrayTexture||T.isData3DTexture,tt=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Zt=fe.get(T),Hr=fe.get(N),Rt=fe.get(Zt.__renderTarget),Wr=fe.get(Hr.__renderTarget);ee.bindFramebuffer(P.READ_FRAMEBUFFER,Rt.__webglFramebuffer),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Si=0;Si<Te;Si++)Vr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(T).__webglTexture,U,Be+Si),T.isDepthTexture?(tt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(N).__webglTexture,U,it+Si),P.blitFramebuffer(Ee,Fe,te,me,Re,Ze,te,me,P.DEPTH_BUFFER_BIT,P.NEAREST)):tt?P.copyTexSubImage3D(Ae,U,Re,Ze,it+Si,Ee,Fe,te,me):P.copyTexSubImage2D(Ae,U,Re,Ze,it+Si,Ee,Fe,te,me);ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else tt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ae,U,Re,Ze,it,te,me,Te,ct,at,rt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Ae,U,Re,Ze,it,te,me,Te,ct,rt.data):P.texSubImage3D(Ae,U,Re,Ze,it,te,me,Te,ct,at,rt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,U,Re,Ze,te,me,ct,at,rt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,U,Re,Ze,rt.width,rt.height,ct,rt.data):P.texSubImage2D(P.TEXTURE_2D,U,Re,Ze,te,me,ct,at,rt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Oi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,rr),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ut),U===0&&N.generateMipmaps&&P.generateMipmap(Ae),ee.unbindTexture()},this.copyTextureToTexture3D=function(T,N,B=null,z=null,U=0){return T.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,T=arguments[2],N=arguments[3],U=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,B,z,U)},this.initRenderTarget=function(T){fe.get(T).__webglFramebuffer===void 0&&Me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Me.setTextureCube(T,0):T.isData3DTexture?Me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Me.setTexture2DArray(T,0):Me.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){C=0,w=0,E=null,ee.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Nh=class Oh{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new we(t),this.near=i,this.far=r}clone(){return new Oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ho=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var rv=new A;var av=new A,nv=new A,sv=new A,ov=new Y,lv=new Y,hv=new Ve,cv=new A,uv=new A,dv=new A,pv=new Y,fv=new Y,mv=new Y;var gv=new A,vv=new A;var _v=new A,xv=new ht,yv=new ht,Mv=new A,Sv=new Ve,bv=new A,Tv=new _i,wv=new Ve,Ev=new ln;var co=class extends Gt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=wt,h=wt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Av=new Ve,Cv=new Ve;var Il=class extends Et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_r=new Ve,Ll=new Ve,Da=[],Ul=new ti,Cg=new Ve,Zr=new et,Kr=new _i,uo=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Ul.copy(e.boundingBox).applyMatrix4(_r),this.boundingBox.union(Ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_r),Kr.copy(e.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,_r),Ll.multiplyMatrices(i,_r),Zr.matrixWorld=Ll,Zr.raycast(e,Da);for(let n=0,s=Da.length;n<s;n++){let o=Da[n];o.instanceId=a,o.object=this,t.push(o)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(r*this.count),r,this.count,to,Qt));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;a[o]=s,a.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rg=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=e,s.count=t,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},Rv=new Ve,Pv=new we(1,1,1),Iv=new hn,Lv=new ti,Uv=new _i,Dv=new A,Nv=new A,Ov=new A,Fv=new Rg,Bv=new et;var zv=new A,kv=new A,Gv=new Ve,Vv=new ln,Hv=new _i,Wv=new A,Xv=new A;var jv=new A,qv=new A;var Pg=class extends $i{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dl=new Ve,js=new ln,Na=new _i,Oa=new A,Fh=class extends _t{constructor(e=new Qe,t=new Pg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Na.radius+=a,e.ray.intersectsSphere(Na)===!1)return;Dl.copy(r).invert(),js.copy(e.ray).applyMatrix4(Dl);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,p=u;d<p;d++){let v=l.getX(d);Oa.fromBufferAttribute(h,v),Nl(Oa,v,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,p=u;d<p;d++)Oa.fromBufferAttribute(h,d),Nl(Oa,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Nl(e,t,i,r,a,n,s){let o=js.distanceSqToPoint(e);if(o<i){let l=new A;js.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var Bh=class extends Gt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,u=(n-h)/c;return(r+u)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Y:new A);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,r=[],a=[],n=[],s=new A,o=new Ve;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new A)}a[0]=new A,n[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),u<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),n[d]=n[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(gt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(s,p))}n[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(gt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(d=-d);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},po=class extends ii{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Y){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*h-d*c+this.aX,l=u*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ig=class extends po{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function fo(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,u){let d=(s-n)/h-(o-n)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,p*=c,a(s,o,d,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var Fa=new A,Qn=new fo,es=new fo,ts=new fo,un=class extends ii{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(Fa.subVectors(r[0],r[1]).add(r[0]),l=Fa);let c=r[s%a],u=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Fa.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(c),d),v=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Qn.initNonuniformCatmullRom(l.x,c.x,u.x,h.x,p,v,g),es.initNonuniformCatmullRom(l.y,c.y,u.y,h.y,p,v,g),ts.initNonuniformCatmullRom(l.z,c.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Qn.initCatmullRom(l.x,c.x,u.x,h.x,this.tension),es.initCatmullRom(l.y,c.y,u.y,h.y,this.tension),ts.initCatmullRom(l.z,c.z,u.z,h.z,this.tension));return i.set(Qn.calc(o),es.calc(o),ts.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ol(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Lg(e,t){let i=1-e;return i*i*t}function Ug(e,t){return 2*(1-e)*e*t}function Dg(e,t){return e*e*t}function ea(e,t,i,r){return Lg(e,t)+Ug(e,i)+Dg(e,r)}function Ng(e,t){let i=1-e;return i*i*i*t}function Og(e,t){let i=1-e;return 3*i*i*e*t}function Fg(e,t){return 3*(1-e)*e*e*t}function Bg(e,t){return e*e*e*t}function ta(e,t,i,r,a){return Ng(e,t)+Og(e,i)+Fg(e,r)+Bg(e,a)}var zh=class extends ii{constructor(e=new Y,t=new Y,i=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Y){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(ta(e,r.x,a.x,n.x,s.x),ta(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zg=class extends ii{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(ta(e,r.x,a.x,n.x,s.x),ta(e,r.y,a.y,n.y,s.y),ta(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kh=class extends ii{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kg=class extends ii{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends ii{constructor(e=new Y,t=new Y,i=new Y){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Y){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ea(e,r.x,a.x,n.x),ea(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vh=class extends ii{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ea(e,r.x,a.x,n.x),ea(e,r.y,a.y,n.y),ea(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hh=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Y){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(Ol(s,o.x,l.x,h.x,c.x),Ol(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Y().fromArray(r))}return this}},an=Object.freeze({__proto__:null,ArcCurve:Ig,CatmullRomCurve3:un,CubicBezierCurve:zh,CubicBezierCurve3:zg,EllipseCurve:po,LineCurve:kh,LineCurve3:kg,QuadraticBezierCurve:Gh,QuadraticBezierCurve3:Vh,SplineCurve:Hh}),Gg=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new an[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new an[r.type]().fromJSON(r))}return this}},qs=class extends Gg{constructor(e){super(),this.type="Path",this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kh(this.currentPoint.clone(),new Y(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Gh(this.currentPoint.clone(),new Y(e,t),new Y(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new zh(this.currentPoint.clone(),new Y(e,t),new Y(i,r),new Y(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Hh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new po(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dn=class Wh extends Qe{constructor(t=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=gt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,u=new A,d=new Y,p=new A,v=new A,g=new A,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(v)}for(let x=0;x<=i;x++){let _=r+x*c*a,M=Math.sin(_),C=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*C,s.push(u.x,u.y,u.z),d.x=x/i,d.y=w/(t.length-1),o.push(d.x,d.y);let E=l[3*w+0]*M,I=l[3*w+1],y=l[3*w+0]*C;h.push(E,I,y)}}for(let x=0;x<i;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,C=M,w=M+t.length,E=M+t.length+1,I=M+1;n.push(C,w,I),n.push(E,I,w)}this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.points,t.segments,t.phiStart,t.phiLength)}},Vg=class Xh extends dn{constructor(t=1,i=1,r=4,a=8){let n=new qs;n.absarc(0,-i/2,t,Math.PI*1.5,0),n.absarc(0,i/2,t,0,Math.PI*.5),super(n.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:i,capSegments:r,radialSegments:a}}static fromJSON(t){return new Xh(t.radius,t.length,t.capSegments,t.radialSegments)}},mo=class jh extends Qe{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new A,c=new Y;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=i;u++,d+=3){let p=r+u/i*a;h.x=t*Math.cos(p),h.y=t*Math.sin(p),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[d]/t+1)/2,c.y=(s[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=i;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yi=class qh extends Qe{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],u=[],d=[],p=[],v=0,g=[],m=r/2,f=0;x(),s===!1&&(t>0&&_(!0),i>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2));function x(){let M=new A,C=new A,w=0,E=(i-t)/r;for(let I=0;I<=n;I++){let y=[],b=I/n,L=b*(i-t)+t;for(let F=0;F<=a;F++){let k=F/a,G=k*l+o,q=Math.sin(G),V=Math.cos(G);C.x=L*q,C.y=-b*r+m,C.z=L*V,u.push(C.x,C.y,C.z),M.set(q,E,V).normalize(),d.push(M.x,M.y,M.z),p.push(k,1-b),y.push(v++)}g.push(y)}for(let I=0;I<a;I++)for(let y=0;y<n;y++){let b=g[y][I],L=g[y+1][I],F=g[y+1][I+1],k=g[y][I+1];(t>0||y!==0)&&(c.push(b,L,k),w+=3),(i>0||y!==n-1)&&(c.push(L,F,k),w+=3)}h.addGroup(f,w,0),f+=w}function _(M){let C=v,w=new Y,E=new A,I=0,y=M===!0?t:i,b=M===!0?1:-1;for(let F=1;F<=a;F++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),v++;let L=v;for(let F=0;F<=a;F++){let k=F/a*l+o,G=Math.cos(k),q=Math.sin(k);E.x=y*q,E.y=m*b,E.z=y*G,u.push(E.x,E.y,E.z),d.push(0,b,0),w.x=G*.5+.5,w.y=q*.5*b+.5,p.push(w.x,w.y),v++}for(let F=0;F<a;F++){let k=C+F,G=L+F;M===!0?c.push(G,G+1,k):c.push(G+1,G,k),I+=3}h.addGroup(f,I,M===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qh(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yh=class Jh extends yi{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,t,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(t){return new Jh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class Zh extends Qe{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Ie(n,3)),this.setAttribute("normal",new Ie(n.slice(),3)),this.setAttribute("uv",new Ie(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new A,M=new A,C=new A;for(let w=0;w<i.length;w+=3)p(i[w+0],_),p(i[w+1],M),p(i[w+2],C),l(_,M,C,x)}function l(x,_,M,C){let w=C+1,E=[];for(let I=0;I<=w;I++){E[I]=[];let y=x.clone().lerp(M,I/w),b=_.clone().lerp(M,I/w),L=w-I;for(let F=0;F<=L;F++)F===0&&I===w?E[I][F]=y:E[I][F]=y.clone().lerp(b,F/L)}for(let I=0;I<w;I++)for(let y=0;y<2*(w-I)-1;y++){let b=Math.floor(y/2);y%2===0?(d(E[I][b+1]),d(E[I+1][b]),d(E[I][b])):(d(E[I][b+1]),d(E[I+1][b+1]),d(E[I+1][b]))}}function h(x){let _=new A;for(let M=0;M<n.length;M+=3)_.x=n[M+0],_.y=n[M+1],_.z=n[M+2],_.normalize().multiplyScalar(x),n[M+0]=_.x,n[M+1]=_.y,n[M+2]=_.z}function c(){let x=new A;for(let _=0;_<n.length;_+=3){x.x=n[_+0],x.y=n[_+1],x.z=n[_+2];let M=m(x)/2/Math.PI+.5,C=f(x)/Math.PI+.5;s.push(M,1-C)}v(),u()}function u(){for(let x=0;x<s.length;x+=6){let _=s[x+0],M=s[x+2],C=s[x+4],w=Math.max(_,M,C),E=Math.min(_,M,C);w>.9&&E<.1&&(_<.2&&(s[x+0]+=1),M<.2&&(s[x+2]+=1),C<.2&&(s[x+4]+=1))}}function d(x){n.push(x.x,x.y,x.z)}function p(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function v(){let x=new A,_=new A,M=new A,C=new A,w=new Y,E=new Y,I=new Y;for(let y=0,b=0;y<n.length;y+=9,b+=6){x.set(n[y+0],n[y+1],n[y+2]),_.set(n[y+3],n[y+4],n[y+5]),M.set(n[y+6],n[y+7],n[y+8]),w.set(s[b+0],s[b+1]),E.set(s[b+2],s[b+3]),I.set(s[b+4],s[b+5]),C.copy(x).add(_).add(M).divideScalar(3);let L=m(C);g(w,b+0,x,L),g(E,b+2,_,L),g(I,b+4,M,L)}}function g(x,_,M,C){C<0&&x.x===1&&(s[_]=x.x-1),M.x===0&&M.z===0&&(s[_]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zh(t.vertices,t.indices,t.radius,t.details)}},Hg=class Kh extends oa{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Kh(t.radius,t.detail)}},Ba=new A,za=new A,is=new A,ka=new xr,Wg=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ja*t),a=e.getIndex(),n=e.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],h=new Array(3),c={},u=[];for(let d=0;d<s;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:p,b:v,c:g}=ka;if(p.fromBufferAttribute(n,o[0]),v.fromBufferAttribute(n,o[1]),g.fromBufferAttribute(n,o[2]),ka.getNormal(is),h[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let m=0;m<3;m++){let f=(m+1)%3,x=h[m],_=h[f],M=ka[l[m]],C=ka[l[f]],w=`${x}_${_}`,E=`${_}_${x}`;E in c&&c[E]?(is.dot(c[E].normal)<=r&&(u.push(M.x,M.y,M.z),u.push(C.x,C.y,C.z)),c[E]=null):w in c||(c[w]={index0:o[m],index1:o[f],normal:is.clone()})}}for(let d in c)if(c[d]){let{index0:p,index1:v}=c[d];Ba.fromBufferAttribute(n,p),za.fromBufferAttribute(n,v),u.push(Ba.x,Ba.y,Ba.z),u.push(za.x,za.y,za.z)}this.setAttribute("position",new Ie(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qi=class extends qs{constructor(e){super(e),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new qs().fromJSON(r))}return this}},Xg={triangulate:function(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=$h(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h,c,u,d,p;if(r&&(n=Zg(e,t,n,i)),e.length>80*i){o=h=e[0],l=c=e[1];for(let v=i;v<a;v+=i)u=e[v],d=e[v+1],u<o&&(o=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);p=Math.max(h-o,c-l),p=p!==0?32767/p:0}return aa(n,s,i,o,l,p,0),s}};function $h(e,t,i,r,a){let n,s;if(a===o0(e,t,i,r)>0)for(n=t;n<i;n+=r)s=Fl(n,e[n],e[n+1],s);else for(n=i-r;n>=t;n-=r)s=Fl(n,e[n],e[n+1],s);return s&&pn(s,s.next)&&(sa(s),s=s.next),s}function Ki(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(pn(i,i.next)||st(i.prev,i,i.next)===0)){if(sa(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function aa(e,t,i,r,a,n,s){if(!e)return;!s&&n&&t0(e,r,a,n);let o=e,l,h;for(;e.prev!==e.next;){if(l=e.prev,h=e.next,n?qg(e,r,a,n):jg(e)){t.push(l.i/i|0),t.push(e.i/i|0),t.push(h.i/i|0),sa(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=Yg(Ki(e),t,i),aa(e,t,i,r,a,n,2)):s===2&&Jg(e,t,i,r,a,n):aa(Ki(e),t,i,r,a,n,1);break}}}function jg(e){let t=e.prev,i=e,r=e.next;if(st(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=a<n?a<s?a:s:n<s?n:s,u=o<l?o<h?o:h:l<h?l:h,d=a>n?a>s?a:s:n>s?n:s,p=o>l?o>h?o:h:l>h?l:h,v=r.next;for(;v!==t;){if(v.x>=c&&v.x<=d&&v.y>=u&&v.y<=p&&br(a,o,n,l,s,h,v.x,v.y)&&st(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qg(e,t,i,r){let a=e.prev,n=e,s=e.next;if(st(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,u=n.y,d=s.y,p=o<l?o<h?o:h:l<h?l:h,v=c<u?c<d?c:d:u<d?u:d,g=o>l?o>h?o:h:l>h?l:h,m=c>u?c>d?c:d:u>d?u:d,f=Ys(p,v,t,i,r),x=Ys(g,m,t,i,r),_=e.prevZ,M=e.nextZ;for(;_&&_.z>=f&&M&&M.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==a&&_!==s&&br(o,c,l,u,h,d,_.x,_.y)&&st(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=g&&M.y>=v&&M.y<=m&&M!==a&&M!==s&&br(o,c,l,u,h,d,M.x,M.y)&&st(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=m&&_!==a&&_!==s&&br(o,c,l,u,h,d,_.x,_.y)&&st(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=g&&M.y>=v&&M.y<=m&&M!==a&&M!==s&&br(o,c,l,u,h,d,M.x,M.y)&&st(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yg(e,t,i){let r=e;do{let a=r.prev,n=r.next.next;!pn(a,n)&&Qh(a,r,r.next,n)&&na(a,n)&&na(n,a)&&(t.push(a.i/i|0),t.push(r.i/i|0),t.push(n.i/i|0),sa(r),sa(r.next),r=e=n),r=r.next}while(r!==e);return Ki(r)}function Jg(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&a0(s,o)){let l=ec(s,o);s=Ki(s,s.next),l=Ki(l,l.next),aa(s,t,i,r,a,n,0),aa(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Zg(e,t,i,r){let a=[],n,s,o,l,h;for(n=0,s=t.length;n<s;n++)o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=$h(e,o,l,r,!1),h===h.next&&(h.steiner=!0),a.push(r0(h));for(a.sort(Kg),n=0;n<a.length;n++)i=$g(a[n],i);return i}function Kg(e,t){return e.x-t.x}function $g(e,t){let i=Qg(e,t);if(!i)return t;let r=ec(i,e);return Ki(r,r.next),Ki(i,i.next)}function Qg(e,t){let i=t,r=-1/0,a,n=e.x,s=e.y;do{if(s<=i.y&&s>=i.next.y&&i.next.y!==i.y){let d=i.x+(s-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=n&&d>r&&(r=d,a=i.x<i.next.x?i:i.next,d===n))return a}i=i.next}while(i!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0,u;i=a;do n>=i.x&&i.x>=l&&n!==i.x&&br(s<h?n:r,s,l,h,s<h?r:n,s,i.x,i.y)&&(u=Math.abs(s-i.y)/(n-i.x),na(i,e)&&(u<c||u===c&&(i.x>a.x||i.x===a.x&&e0(a,i)))&&(a=i,c=u)),i=i.next;while(i!==o);return a}function e0(e,t){return st(e.prev,e,t.prev)<0&&st(t.next,e,e.next)<0}function t0(e,t,i,r){let a=e;do a.z===0&&(a.z=Ys(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,i0(a)}function i0(e){let t,i,r,a,n,s,o,l,h=1;do{for(i=e,e=null,n=null,s=0;i;){for(s++,r=i,o=0,t=0;t<h&&(o++,r=r.nextZ,!!r);t++);for(l=h;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(a=i,i=i.nextZ,o--):(a=r,r=r.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;i=r}n.nextZ=null,h*=2}while(s>1);return e}function Ys(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function r0(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function br(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function a0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!n0(e,t)&&(na(e,t)&&na(t,e)&&s0(e,t)&&(st(e.prev,e,t.prev)||st(e,t.prev,t))||pn(e,t)&&st(e.prev,e,e.next)>0&&st(t.prev,t,t.next)>0)}function st(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function pn(e,t){return e.x===t.x&&e.y===t.y}function Qh(e,t,i,r){let a=Va(st(e,t,i)),n=Va(st(e,t,r)),s=Va(st(i,r,e)),o=Va(st(i,r,t));return!!(a!==n&&s!==o||a===0&&Ga(e,i,t)||n===0&&Ga(e,r,t)||s===0&&Ga(i,e,r)||o===0&&Ga(i,t,r))}function Ga(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Va(e){return e>0?1:e<0?-1:0}function n0(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Qh(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function na(e,t){return st(e.prev,e,e.next)<0?st(e,t,e.next)>=0&&st(e,e.prev,t)>=0:st(e,t,e.prev)<0||st(e,e.next,t)<0}function s0(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function ec(e,t){let i=new Js(e.i,e.x,e.y),r=new Js(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Fl(e,t,i,r){let a=new Js(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function sa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Js(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o0(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var Er=class tc{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return tc.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Bl(t),zl(r,t);let s=t.length;i.forEach(Bl);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,zl(r,i[l]);let o=Xg.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Bl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function zl(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var zr=class ic extends Qe{constructor(t=new Qi([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,u=i.depth!==void 0?i.depth:1,d=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,v=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:l0,_,M=!1,C,w,E,I;f&&(_=f.getSpacedPoints(c),M=!0,d=!1,C=f.computeFrenetFrames(c,!1),w=new A,E=new A,I=new A),d||(m=0,p=0,v=0,g=0);let y=o.extractPoints(h),b=y.shape,L=y.holes;if(!Er.isClockWise(b)){b=b.reverse();for(let Z=0,oe=L.length;Z<oe;Z++){let P=L[Z];Er.isClockWise(P)&&(L[Z]=P.reverse())}}let F=Er.triangulateShape(b,L),k=b;for(let Z=0,oe=L.length;Z<oe;Z++){let P=L[Z];b=b.concat(P)}function G(Z,oe,P){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(oe,P)}let q=b.length,V=F.length;function Q(Z,oe,P){let xe,ae,Se,ee=Z.x-oe.x,De=Z.y-oe.y,fe=P.x-Z.x,Me=P.y-Z.y,R=ee*ee+De*De,S=ee*Me-De*fe;if(Math.abs(S)>Number.EPSILON){let O=Math.sqrt(R),J=Math.sqrt(fe*fe+Me*Me),$=oe.x-De/O,W=oe.y+ee/O,Ce=P.x-Me/J,ue=P.y+fe/J,ge=((Ce-$)*Me-(ue-W)*fe)/(ee*Me-De*fe);xe=$+ee*ge-Z.x,ae=W+De*ge-Z.y;let Oe=xe*xe+ae*ae;if(Oe<=2)return new Y(xe,ae);Se=Math.sqrt(Oe/2)}else{let O=!1;ee>Number.EPSILON?fe>Number.EPSILON&&(O=!0):ee<-Number.EPSILON?fe<-Number.EPSILON&&(O=!0):Math.sign(De)===Math.sign(Me)&&(O=!0),O?(xe=-De,ae=ee,Se=Math.sqrt(R)):(xe=ee,ae=De,Se=Math.sqrt(R/2))}return new Y(xe/Se,ae/Se)}let H=[];for(let Z=0,oe=k.length,P=oe-1,xe=Z+1;Z<oe;Z++,P++,xe++)P===oe&&(P=0),xe===oe&&(xe=0),H[Z]=Q(k[Z],k[P],k[xe]);let se=[],de,Le=H.concat();for(let Z=0,oe=L.length;Z<oe;Z++){let P=L[Z];de=[];for(let xe=0,ae=P.length,Se=ae-1,ee=xe+1;xe<ae;xe++,Se++,ee++)Se===ae&&(Se=0),ee===ae&&(ee=0),de[xe]=Q(P[xe],P[Se],P[ee]);se.push(de),Le=Le.concat(de)}for(let Z=0;Z<m;Z++){let oe=Z/m,P=p*Math.cos(oe*Math.PI/2),xe=v*Math.sin(oe*Math.PI/2)+g;for(let ae=0,Se=k.length;ae<Se;ae++){let ee=G(k[ae],H[ae],xe);ye(ee.x,ee.y,-P)}for(let ae=0,Se=L.length;ae<Se;ae++){let ee=L[ae];de=se[ae];for(let De=0,fe=ee.length;De<fe;De++){let Me=G(ee[De],de[De],xe);ye(Me.x,Me.y,-P)}}}let ze=v+g;for(let Z=0;Z<q;Z++){let oe=d?G(b[Z],Le[Z],ze):b[Z];M?(E.copy(C.normals[0]).multiplyScalar(oe.x),w.copy(C.binormals[0]).multiplyScalar(oe.y),I.copy(_[0]).add(E).add(w),ye(I.x,I.y,I.z)):ye(oe.x,oe.y,0)}for(let Z=1;Z<=c;Z++)for(let oe=0;oe<q;oe++){let P=d?G(b[oe],Le[oe],ze):b[oe];M?(E.copy(C.normals[Z]).multiplyScalar(P.x),w.copy(C.binormals[Z]).multiplyScalar(P.y),I.copy(_[Z]).add(E).add(w),ye(I.x,I.y,I.z)):ye(P.x,P.y,u/c*Z)}for(let Z=m-1;Z>=0;Z--){let oe=Z/m,P=p*Math.cos(oe*Math.PI/2),xe=v*Math.sin(oe*Math.PI/2)+g;for(let ae=0,Se=k.length;ae<Se;ae++){let ee=G(k[ae],H[ae],xe);ye(ee.x,ee.y,u+P)}for(let ae=0,Se=L.length;ae<Se;ae++){let ee=L[ae];de=se[ae];for(let De=0,fe=ee.length;De<fe;De++){let Me=G(ee[De],de[De],xe);M?ye(Me.x,Me.y+_[c-1].y,_[c-1].x+P):ye(Me.x,Me.y,u+P)}}}X(),re();function X(){let Z=a.length/3;if(d){let oe=0,P=q*oe;for(let xe=0;xe<V;xe++){let ae=F[xe];le(ae[2]+P,ae[1]+P,ae[0]+P)}oe=c+m*2,P=q*oe;for(let xe=0;xe<V;xe++){let ae=F[xe];le(ae[0]+P,ae[1]+P,ae[2]+P)}}else{for(let oe=0;oe<V;oe++){let P=F[oe];le(P[2],P[1],P[0])}for(let oe=0;oe<V;oe++){let P=F[oe];le(P[0]+q*c,P[1]+q*c,P[2]+q*c)}}r.addGroup(Z,a.length/3-Z,0)}function re(){let Z=a.length/3,oe=0;be(k,oe),oe+=k.length;for(let P=0,xe=L.length;P<xe;P++){let ae=L[P];be(ae,oe),oe+=ae.length}r.addGroup(Z,a.length/3-Z,1)}function be(Z,oe){let P=Z.length;for(;--P>=0;){let xe=P,ae=P-1;ae<0&&(ae=Z.length-1);for(let Se=0,ee=c+m*2;Se<ee;Se++){let De=q*Se,fe=q*(Se+1),Me=oe+xe+De,R=oe+ae+De,S=oe+ae+fe,O=oe+xe+fe;Pe(Me,R,S,O)}}}function ye(Z,oe,P){l.push(Z),l.push(oe),l.push(P)}function le(Z,oe,P){We(Z),We(oe),We(P);let xe=a.length/3,ae=x.generateTopUV(r,a,xe-3,xe-2,xe-1);Ue(ae[0]),Ue(ae[1]),Ue(ae[2])}function Pe(Z,oe,P,xe){We(Z),We(oe),We(xe),We(oe),We(P),We(xe);let ae=a.length/3,Se=x.generateSideWallUV(r,a,ae-6,ae-3,ae-2,ae-1);Ue(Se[0]),Ue(Se[1]),Ue(Se[3]),Ue(Se[1]),Ue(Se[2]),Ue(Se[3])}function We(Z){a.push(l[Z*3+0]),a.push(l[Z*3+1]),a.push(l[Z*3+2])}function Ue(Z){n.push(Z.x),n.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return h0(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new an[a.type]().fromJSON(a)),new ic(r,t.options)}},l0={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Y(n,s),new Y(o,l),new Y(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],u=t[r*3+2],d=t[a*3],p=t[a*3+1],v=t[a*3+2],g=t[n*3],m=t[n*3+1],f=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Y(s,1-l),new Y(h,1-u),new Y(d,1-v),new Y(g,1-f)]:[new Y(o,1-l),new Y(c,1-u),new Y(p,1-v),new Y(m,1-f)]}};function h0(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var rc=class ac extends oa{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new ac(t.radius,t.detail)}},c0=class nc extends oa{constructor(t=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new nc(t.radius,t.detail)}},u0=class sc extends Qe{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],u=t,d=(i-t)/a,p=new A,v=new Y;for(let g=0;g<=a;g++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),v.x=(p.x/i+1)/2,v.y=(p.y/i+1)/2,c.push(v.x,v.y)}u+=d}for(let g=0;g<a;g++){let m=g*(r+1);for(let f=0;f<r;f++){let x=f+m,_=x,M=x+r+1,C=x+r+2,w=x+1;o.push(_,M,w),o.push(M,C,w)}}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},d0=class oc extends Qe{constructor(t=new Qi([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(n,3)),this.setAttribute("uv",new Ie(s,2));function h(c){let u=a.length/3,d=c.extractPoints(i),p=d.shape,v=d.holes;Er.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let x=v[m];Er.isClockWise(x)===!0&&(v[m]=x.reverse())}let g=Er.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let x=v[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,f=g.length;m<f;m++){let x=g[m],_=x[0]+u,M=x[1]+u,C=x[2]+u;r.push(_,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return p0(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new oc(r,t.curveSegments)}};function p0(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var kr=class lc extends Qe{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new A,d=new A,p=[],v=[],g=[],m=[];for(let f=0;f<=r;f++){let x=[],_=f/r,M=0;f===0&&s===0?M=.5/i:f===r&&l===Math.PI&&(M=-.5/i);for(let C=0;C<=i;C++){let w=C/i;u.x=-t*Math.cos(a+w*n)*Math.sin(s+_*o),u.y=t*Math.cos(s+_*o),u.z=t*Math.sin(a+w*n)*Math.sin(s+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(w+M,1-_),x.push(h++)}c.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let _=c[f][x+1],M=c[f][x],C=c[f+1][x],w=c[f+1][x+1];(f!==0||s>0)&&p.push(_,M,w),(f!==r-1||l<Math.PI)&&p.push(M,C,w)}this.setIndex(p),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},f0=class hc extends oa{constructor(t=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new hc(t.radius,t.detail)}},m0=class cc extends Qe{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n},r=Math.floor(r),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new A,u=new A,d=new A;for(let p=0;p<=r;p++)for(let v=0;v<=a;v++){let g=v/a*n,m=p/r*Math.PI*2;u.x=(t+i*Math.cos(m))*Math.cos(g),u.y=(t+i*Math.cos(m))*Math.sin(g),u.z=i*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(g),c.y=t*Math.sin(g),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(v/a),h.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=a;v++){let g=(a+1)*p+v-1,m=(a+1)*(p-1)+v-1,f=(a+1)*(p-1)+v,x=(a+1)*p+v;s.push(g,m,x),s.push(m,f,x)}this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},g0=class uc extends Qe{constructor(t=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],u=new A,d=new A,p=new A,v=new A,g=new A,m=new A,f=new A;for(let _=0;_<=r;++_){let M=_/r*n*Math.PI*2;x(M,n,s,t,p),x(M+.01,n,s,t,v),m.subVectors(v,p),f.addVectors(v,p),g.crossVectors(m,f),f.crossVectors(g,m),g.normalize(),f.normalize();for(let C=0;C<=a;++C){let w=C/a*Math.PI*2,E=-i*Math.cos(w),I=i*Math.sin(w);u.x=p.x+(E*f.x+I*g.x),u.y=p.y+(E*f.y+I*g.y),u.z=p.z+(E*f.z+I*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(_/r),c.push(C/a)}}for(let _=1;_<=r;_++)for(let M=1;M<=a;M++){let C=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),E=(a+1)*_+M,I=(a+1)*(_-1)+M;o.push(C,w,I),o.push(w,E,I)}this.setIndex(o),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(c,2));function x(_,M,C,w,E){let I=Math.cos(_),y=Math.sin(_),b=C/M*_,L=Math.cos(b);E.x=w*(2+L)*.5*I,E.y=w*(2+L)*y*.5,E.z=w*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uc(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},go=class dc extends Qe{constructor(t=new Vh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new A,l=new A,h=new Y,c=new A,u=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2));function g(){for(let _=0;_<i;_++)m(_);m(n===!1?i:0),x(),f()}function m(_){c=t.getPointAt(_/i,c);let M=s.normals[_],C=s.binormals[_];for(let w=0;w<=a;w++){let E=w/a*Math.PI*2,I=Math.sin(E),y=-Math.cos(E);l.x=y*M.x+I*C.x,l.y=y*M.y+I*C.y,l.z=y*M.z+I*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=i;_++)for(let M=1;M<=a;M++){let C=(a+1)*(_-1)+(M-1),w=(a+1)*_+(M-1),E=(a+1)*_+M,I=(a+1)*(_-1)+M;v.push(C,w,I),v.push(w,E,I)}}function x(){for(let _=0;_<=i;_++)for(let M=0;M<=a;M++)h.x=_/i,h.y=M/a,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new dc(new an[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},v0=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new A,a=new A;if(e.index!==null){let n=e.attributes.position,s=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],u=c.start,d=c.count;for(let p=u,v=u+d;p<v;p+=3)for(let g=0;g<3;g++){let m=s.getX(p+g),f=s.getX(p+(g+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,f),kl(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let n=e.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let h=3*s+l,c=3*s+(l+1)%3;r.fromBufferAttribute(n,h),a.fromBufferAttribute(n,c),kl(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function kl(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var Yv=Object.freeze({__proto__:null,BoxGeometry:xt,CapsuleGeometry:Vg,CircleGeometry:mo,ConeGeometry:Yh,CylinderGeometry:yi,DodecahedronGeometry:Hg,EdgesGeometry:Wg,ExtrudeGeometry:zr,IcosahedronGeometry:rc,LatheGeometry:dn,OctahedronGeometry:c0,PlaneGeometry:Li,PolyhedronGeometry:oa,RingGeometry:u0,ShapeGeometry:d0,SphereGeometry:kr,TetrahedronGeometry:f0,TorusGeometry:m0,TorusKnotGeometry:g0,TubeGeometry:go,WireframeGeometry:v0});var _0=class extends dt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Lt=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vo=class extends Lt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pc=class extends $i{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Ha(e,t,i){return!e||!i&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function x0(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var fn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},y0=class extends fn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:No,endingEnd:No}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Oo:a=e,s=2*t-i;break;case Fo:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Oo:n=e,o=2*i-t;break;case Fo:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,f=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let M=0;M!==s;++M)a[M]=m*n[h+M]+f*n[l+M]+x*n[o+M]+_*n[c+M];return a}},M0=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},S0=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new S0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new M0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new y0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Tn:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&x0(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tn,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[u+p]||v!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Vs;var la=class extends Mi{constructor(e,t,i){super(e,t,i)}};la.prototype.ValueTypeName="bool";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=Qa;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;var b0=class extends Mi{};b0.prototype.ValueTypeName="color";var T0=class extends Mi{};T0.prototype.ValueTypeName="number";var w0=class extends fn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)ei.slerpFlat(a,0,n,l-s,n,l,o);return a}},fc=class extends Mi{InterpolantFactoryMethodLinear(e){return new w0(this.times,this.values,this.getValueSize(),e)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Mi{constructor(e,t,i){super(e,t,i)}};ha.prototype.ValueTypeName="string";ha.prototype.ValueBufferType=Array;ha.prototype.DefaultInterpolation=Qa;ha.prototype.InterpolantFactoryMethodLinear=void 0;ha.prototype.InterpolantFactoryMethodSmooth=void 0;var E0=class extends Mi{};E0.prototype.ValueTypeName="vector";var A0=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],p=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},C0=new A0,R0=class{constructor(e){this.manager=e!==void 0?e:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};R0.DEFAULT_MATERIAL_NAME="__DEFAULT";var mc=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gc=class extends mc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rs=new Ve,Gl=new A,Vl=new A,P0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hn,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gl),Vl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vl),t.updateMatrixWorld(),rs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jv=new Ve,Zv=new A,Kv=new A;var I0=class extends P0{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vc=class extends mc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new I0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var $v=new Ve,Qv=new Ve,e_=new Ve;var L0=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Hl(){return performance.now()}var t_=new A,i_=new ei,r_=new A,a_=new A;var n_=new A,s_=new ei,o_=new A,l_=new A;var _o="\\[\\]\\.:\\/",U0=new RegExp("["+_o+"]","g"),xo="[^"+_o+"]",D0="[^"+_o.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",xo),O0=/(WCOD+)?/.source.replace("WCOD",D0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xo),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xo),z0=new RegExp("^"+N0+O0+F0+B0+"$"),k0=["material","materials","bones","map"],G0=class{constructor(e,t,i){let r=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class Mr{constructor(t,i,r){this.path=i,this.parsedPath=r||Mr.parseTrackName(i),this.node=Mr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Mr.Composite(t,i,r):new Mr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U0,"")}static parseTrackName(t){let i=z0.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);k0.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Mr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=G0;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);var c_=new Ve;var u_=new Y;var d_=new A,p_=new A;var f_=new A;var m_=new A,g_=new Ve,v_=new Ve;var __=new A,x_=new we,y_=new we;var M_=new A,S_=new A,b_=new A;var T_=new A,w_=new so;var E_=new ti;var A_=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Gr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V0=new oo(-1,1,1,-1,0,1),H0=class extends Qe{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},W0=new H0,yo=class{constructor(e){this._mesh=new et(W0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,V0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Mo=class extends Gr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ra.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Wl=class extends Gr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},X0=class extends Gr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},xc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Y);this._width=i.width,this._height=i.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mo(_c),this.copyPass.material.blending=fi,this.clock=new L0}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}Wl!==void 0&&(n instanceof Wl?i=!0:n instanceof X0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},yc=class extends Gr{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new we}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=r}},j0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},mn=class Zs extends Gr{constructor(t,i,r,a){super(),this.strength=i!==void 0?i:1,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new Y(t.x,t.y):new Y(256,256),this.clearColor=new we(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(n,s,{type:qt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Ft(n,s,{type:qt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Ft(n,s,{type:qt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),n=Math.round(n/2),s=Math.round(s/2)}let o=j0;this.highPassUniforms=ra.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Y(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=_c;this.copyUniforms=ra.clone(c.uniforms),this.blendMaterial=new dt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Ar,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new we,this.oldClearAlpha=1,this.basic=new xi,this.fsQuad=new yo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Y(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Zs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=s}getSeperableBlurMaterial(t){let i=[];for(let r=0;r<t;r++)i.push(.39894*Math.exp(-.5*r*r/(t*t))/t);return new dt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Y(.5,.5)},direction:{value:new Y(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new dt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};mn.BlurDirectionX=new Y(1,0);mn.BlurDirectionY=new Y(0,1);var q0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Mc=class extends Gr{constructor(){super();let e=q0;this.uniforms=ra.clone(e.uniforms),this.material=new _0({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===$e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nn&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function gn(e,t=!1){let i=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),n={},s={},o=e[0].morphTargetsRelative,l=new Qe,h=0;for(let c=0;c<e.length;++c){let u=e[c],d=0;if(i!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;n[p]===void 0&&(n[p]=[]),n[p].push(u.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(t){let p;if(i)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(i){let c=0,u=[];for(let d=0;d<e.length;++d){let p=e[d].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+c);c+=e[d].attributes.position.count}l.setIndex(u)}for(let c in n){let u=Xl(n[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<s[c].length;++g)p.push(s[c][g][d]);let v=Xl(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}return l}function Xl(e){let t,i,r,a=-1,n=0;for(let h=0;h<e.length;++h){let c=e[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=c.itemSize),i!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=c.count*i}let s=new t(n),o=new Et(s,i,r),l=0;for(let h=0;h<e.length;++h){let c=e[h];if(c.isInterleavedBufferAttribute){let u=l/i;for(let d=0,p=c.count;d<p;d++)for(let v=0;v<i;v++){let g=c.getComponent(d,v);o.setComponent(d+u,v,g)}}else s.set(c.array,l);l+=c.count*i}return a!==void 0&&(o.gpuType=a),o}var ai=Math.PI*2,Y0=(e,t,i,r,a)=>.5*(2*t+(-e+i)*a+(2*e-5*t+4*i-r)*a*a+(-e+3*t-3*i+r)*a*a*a);function Ui(e,{sub:t=6,seg:i=28,caps:r=!0}={}){let a=[];for(let p=0;p<e.length-1;p++)for(let v=0;v<t;v++){let g=v/t,m=f=>e[Math.max(0,Math.min(e.length-1,f))];a.push([0,1,2,3,4,5].map(f=>{let x=Y0(m(p-1)[f],m(p)[f],m(p+1)[f],m(p+2)[f],g);return f>2?Math.max(.004,x):x}))}a.push(e[e.length-1]);let n=[],s=[],o=[],l=e[0][0],h=e[e.length-1][0];for(let[p,v,g,m,f,x]of a)for(let _=0;_<=i;_++){let M=-Math.PI/2+_/i*ai,C=Math.cos(M),w=Math.sin(M),E=2/x;n.push(p,v+Math.sign(w)*Math.abs(w)**E*f,g+Math.sign(C)*Math.abs(C)**E*m),s.push((p-l)/(h-l),_/i)}let c=i+1;for(let p=0;p<a.length-1;p++)for(let v=0;v<i;v++){let g=p*c+v,m=g+c;h>l?o.push(g,g+1,m,m,g+1,m+1):o.push(g,m,g+1,m,m+1,g+1)}if(r)for(let[p,v]of[[0,h>l],[a.length-1,h<=l]]){let g=n.length/3;n.push(a[p][0],a[p][1],a[p][2]),s.push(p?1:0,.5);for(let m=0;m<i;m++){let f=p*c+m;v?o.push(g,f+1,f):o.push(g,f,f+1)}}let u=new Qe;u.setAttribute("position",new Ie(n,3)),u.setAttribute("uv",new Ie(s,2)),u.setIndex(o),u.computeVertexNormals();let d=u.attributes.normal;for(let p=0;p<a.length;p++){let v=p*c,g=v+i,m=new A(d.getX(v)+d.getX(g),d.getY(v)+d.getY(g),d.getZ(v)+d.getZ(g)).normalize();d.setXYZ(v,m.x,m.y,m.z),d.setXYZ(g,m.x,m.y,m.z)}return u}function er(e,t,i=24,r=.09){let a=[],n=[],o=[];for(let h=0;h<14;h++){let c=h/14*ai,u=.5-.5*Math.cos(c),d=Math.sin(c)*r*(1-u)*1.6;o.push([u,d-Math.sin(u*Math.PI)*.1])}for(let h=0;h<=i;h++){let c=-e+2*e*h/i,[u,d,p,v]=t(c,Math.abs(c)/e),g=Math.cos(v),m=Math.sin(v);for(let[f,x]of o){let _=-f*p,M=x*p;a.push(u+_*g+M*m,d-_*m+M*g,c)}}for(let h=0;h<i;h++)for(let c=0;c<14;c++){let u=h*14+c,d=h*14+(c+1)%14;n.push(u,u+14,d,d,u+14,d+14)}for(let h of[0,i])for(let c=1;c<13;c++){let u=h*14;h?n.push(u,u+c+1,u+c):n.push(u,u+c,u+c+1)}let l=new Qe;return l.setAttribute("position",new Ie(a,3)),l.setIndex(n),l.computeVertexNormals(),l}var ri=(e,t,i=.018)=>{let r=new Qi(e.map(n=>new Y(...n))),a=new zr(r,{depth:i,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:1,curveSegments:8});return a.translate(0,0,t-i/2),a},At=(e,t,i=.014,r=.45)=>{let a=new A(...e),n=new A(...t),s=n.clone().sub(a),o=new yi(i,i,s.length(),8);o.scale(1,1,1);let l=new Ve().makeRotationFromQuaternion(new ei().setFromUnitVectors(new A(0,1,0),s.normalize()));return l.setPosition(a.add(n).multiplyScalar(.5)),o.applyMatrix4(l),o},_n=(e,t,i,r,a,n)=>{let s=new xt(e,t,i);return s.translate(r,a,n),s},J0=e=>{let t=e.index?e.toNonIndexed():e;for(let i of Object.keys(t.attributes))i!=="position"&&i!=="normal"&&t.deleteAttribute(i);return t},ca=e=>gn(e.map(J0)),Yt=(e,t,i)=>{let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"),e,t);let a=new Bh(r);return a.colorSpace=It,a.anisotropy=8,a},Sc=e=>{let t=new we(e);return .3*t.r+.59*t.g+.11*t.b},bo='"Titillium Web",sans-serif';function Z0(e,t,i){let r=e.hex,a=Sc(r)>.32?"#0c0d10":"#ffffff",n="#121318",s="#f4f5f7";return Yt(1024,1024,(o,l,h)=>{o.fillStyle=r,o.fillRect(0,0,l,h);let c=v=>h*(1-v);if(t==="strak"){if(i==="pod")for(let v of[0,1])o.save(),v&&(o.translate(l,h),o.scale(-1,-1),o.translate(0,0)),o.fillStyle=n,o.beginPath(),o.moveTo(0,c(.17)),o.lineTo(l,c(.23)),o.lineTo(l,h),o.lineTo(0,h),o.fill(),o.fillStyle=s,o.beginPath(),o.moveTo(0,c(.175)),o.lineTo(l,c(.235)),o.lineTo(l,c(.245)),o.lineTo(0,c(.19)),o.fill(),o.restore();i==="body"&&(o.fillStyle=n,o.fillRect(0,c(.12),l,h),o.fillRect(0,0,l,c(.88)),o.fillStyle=s,o.fillRect(0,c(.135),l,h*.008),o.fillRect(0,c(.872),l,h*.008)),i==="spine"&&(o.fillStyle=n,o.fillRect(l*.72,0,l*.28,h),o.fillStyle=s,o.fillRect(l*.705,0,l*.012,h))}if(t==="duo"){let v=i==="body"?.6:i==="pod"?.42:0;o.fillStyle=n;for(let g of[0,1]){o.beginPath();let m=c(g?.5:0),f=c(g?1:.5);o.moveTo(l*(v+(g?0:.16)),m),o.lineTo(l*(v+(g?.16:0)),f),o.lineTo(l,f),o.lineTo(l,m),o.fill()}o.strokeStyle=r,o.lineWidth=10;for(let g=1;g<6;g++)for(let m of[0,1]){let f=c(m?.5:0),x=c(m?1:.5),_=v+g*.05;o.globalAlpha=1-g*.16,o.beginPath(),o.moveTo(l*(_+(m?0:.16)),f),o.lineTo(l*(_+(m?.16:0)),x),o.stroke()}o.globalAlpha=1}if(t==="retro")if(o.fillStyle=s,i==="body")o.fillRect(0,c(.56),l,h*.12),o.fillStyle=n,o.fillRect(0,c(.575),l,h*.008),o.fillRect(0,c(.433),l,h*.008);else for(let v of[.25,.75])o.fillStyle=s,o.fillRect(0,c(v+.055),l,h*.11),o.fillStyle=n,o.fillRect(0,c(v+.068),l,h*.007),o.fillRect(0,c(v-.061),l,h*.007);let u=(v,g,m,f,x,_,M="italic 900")=>{o.save(),o.translate(l*g,c(m)),_&&o.rotate(Math.PI),o.scale(1,i==="pod"?2:i==="spine"?1.9:1),o.font=`${M} ${f}px ${bo}`,o.textAlign="center",o.textBaseline="middle",o.fillStyle=x,o.fillText(v,0,0),o.restore()},d=!0,p=t==="retro"?n:t==="duo"?"#fff":a;i==="pod"&&(u(e.name.toUpperCase(),.5,t==="strak"?.285:.25,118,p,!1),u(e.name.toUpperCase(),.5,t==="strak"?.715:.75,118,p,!0)),i==="spine"&&(u(e.nr,.42,.25,210,p,!1),u(e.nr,.42,.75,210,p,!0)),i==="body"&&t!=="retro"&&u(e.nr,.17,.5,110,a,!1)})}function K0(e,t=512){return Yt(t,t,(i,r)=>{let a=r/2;i.clearRect(0,0,r,r),i.translate(a,a),i.fillStyle="#0d0d0f",i.beginPath(),i.arc(0,0,a,0,ai),i.fill(),i.strokeStyle="#1d1d21",i.lineWidth=2;for(let s=0;s<4;s++)i.beginPath(),i.arc(0,0,a*(.7+s*.085),0,ai),i.stroke();i.strokeStyle=e,i.lineWidth=r*.03;for(let s of[0,1])i.beginPath(),i.arc(0,0,a*.83,s*Math.PI+.62,s*Math.PI+Math.PI-.62),i.stroke();i.fillStyle=e,i.font=`900 ${r*.082}px ${bo}`,i.textAlign="center",i.textBaseline="middle";let n=(s,o)=>{let l=[...s].map(u=>i.measureText(u).width+r*.004),h=l.reduce((u,d)=>u+d),c=o-h/2/(a*.83);[...s].forEach((u,d)=>{c+=l[d]/2/(a*.83),i.save(),i.rotate(c),i.translate(0,-a*.83),i.fillText(u,0,0),i.restore(),c+=l[d]/2/(a*.83)})};n("OUD&NIEUW",Math.PI/2),n("2027",-Math.PI/2),i.fillStyle="#17181c",i.beginPath(),i.arc(0,0,a*.655,0,ai),i.fill(),i.strokeStyle="#3c3f47",i.lineWidth=r*.012,i.beginPath(),i.arc(0,0,a*.645,0,ai),i.stroke(),i.fillStyle="#2a2c33";for(let s=0;s<10;s++)i.save(),i.rotate(s/10*ai),i.beginPath(),i.moveTo(-r*.018,-a*.12),i.lineTo(-r*.034,-a*.6),i.lineTo(r*.034,-a*.6),i.lineTo(r*.018,-a*.12),i.fill(),i.restore();i.strokeStyle=e,i.lineWidth=r*.008,i.beginPath(),i.arc(0,0,a*.56,0,ai),i.stroke(),i.fillStyle="#7d828d",i.beginPath(),i.arc(0,0,a*.12,0,ai),i.fill(),i.fillStyle="#22242a",i.beginPath(),i.arc(0,0,a*.06,0,ai),i.fill()})}var So=null;function $0(){if(So)return So;let e=So={};e.body=Ui([[2.86,.17,0,.07,.035,2.6],[2.72,.2,0,.115,.055,2.6],[2.4,.255,0,.135,.075,2.8],[1.95,.34,0,.17,.105,3],[1.5,.405,0,.205,.145,3.2],[1,.43,0,.27,.195,3.4],[.55,.435,0,.335,.215,3.6],[.1,.42,0,.36,.225,3.6],[-.5,.4,0,.35,.23,3],[-1.1,.36,0,.25,.2,2.6],[-1.7,.32,0,.14,.15,2.4],[-2.15,.31,0,.07,.075,2.2]],{sub:7,seg:36}),e.spine=Ui([[-.12,.83,0,.085,.085,2.4],[-.2,.8,0,.115,.13,2.4],[-.45,.71,0,.145,.215,2.3],[-.85,.62,0,.135,.255,2.2],[-1.3,.53,0,.1,.23,2.1],[-1.75,.44,0,.06,.17,2],[-2.1,.37,0,.03,.09,2]],{sub:7,seg:30}),e.pod=[1,-1].map(l=>Ui([[.5,.47,l*.47,.13,.095,4],[.36,.455,l*.51,.17,.125,4],[.05,.42,l*.53,.2,.165,3.6],[-.4,.375,l*.505,.2,.175,3],[-.9,.32,l*.42,.165,.145,2.6],[-1.35,.265,l*.31,.11,.1,2.4],[-1.7,.235,l*.22,.05,.055,2.2]],{sub:6,seg:30})),e.inlet=ca([1,-1].map(l=>Ui([[.512,.47,l*.47,.105,.07,4],[.5,.47,l*.47,.105,.07,4]],{sub:1,seg:24})).concat([Ui([[-.108,.83,0,.06,.06,2.4],[-.12,.83,0,.06,.06,2.4]],{sub:1,seg:20})])),e.cock=Ui([[.62,.632,0,.09,.012,2.4],[.45,.645,0,.2,.018,2.6],[.15,.645,0,.235,.02,2.8],[-.1,.65,0,.2,.018,2.6]],{sub:5,seg:20});let t=(l=>{let h=new Qi;l.forEach((u,d)=>d?h.lineTo(...u):h.moveTo(...u)),[...l].reverse().forEach(u=>h.lineTo(u[0],-u[1]));let c=new zr(h,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.008,bevelSegments:2});return c.rotateX(-Math.PI/2),c.translate(0,.055,0),c})([[1.05,0],[1.02,.34],[.72,.56],[.5,.7],[-.2,.73],[-1,.71],[-1.2,.56],[-1.35,.42],[-2,.42]]),i=[];for(let l of[1,-1]){for(let h=0;h<4;h++)i.push(ri([[.98-h*.1,.07],[.9-h*.1,.36-h*.03],[.8-h*.1,.34-h*.03],[.84-h*.1,.07]],l*(.42+h*.07),.012));i.push(ri([[.45,.08],[.4,.15],[-.95,.13],[-1.05,.08]],l*.72,.012))}let r=[];for(let l of[-.36,-.22,-.08,.08,.22,.36])r.push(ri([[-1.75,.07],[-2.2,.08],[-2.25,.24],[-1.95,.16]],l,.01));r.push(er(.42,(l,h)=>[-1.8,.1,.48,-.42],10,.03));let a=[];for(let l of[1,-1])a.push(At([1.75+.18,.47,l*.18],[1.75+.02,.5,l*.68],.013),At([1.75-.28,.5,l*.21],[1.75-.02,.5,l*.68],.013),At([1.75+.16,.3,l*.17],[1.75+.02,.22,l*.68],.013),At([1.75-.3,.29,l*.22],[1.75-.02,.22,l*.68],.013),At([1.75+.05,.26,l*.66],[1.75-.12,.52,l*.2],.011),At([1.75+.12,.36,l*.17],[1.75+.1,.34,l*.68],.01),At([-1.65+.3,.42,l*.16],[-1.65+.02,.5,l*.6],.015),At([-1.65-.2,.42,l*.1],[-1.65-.02,.5,l*.6],.015),At([-1.65+.28,.24,l*.2],[-1.65+.02,.2,l*.6],.015),At([-1.65-.2,.22,l*.1],[-1.65-.02,.2,l*.6],.015),At([-1.65,.36,l*.08],[-1.65,.36,l*.62],.026));let n=[[-2.02,.9],[-2.46,.94],[-2.48,.52],[-2.4,.34],[-2.22,.34],[-2.12,.55],[-2,.7]];e.carbon=ca([t,...i,...r,...a,ri([[-1.95,.36],[-2.12,.82],[-2.26,.84],[-2.2,.36]],.055,.012),ri([[-1.95,.36],[-2.12,.82],[-2.26,.84],[-2.2,.36]],-.055,.012),er(.34,()=>[-2.15,.44,.16,.3],10),...[1,-1].flatMap(l=>[At([.52,.62,l*.26],[.5,.66,l*.5],.009),_n(.1,.02,.02,.36,.62,l*.3)]),er(.9,(l,h)=>[2.88-.36*h**1.6,.105+.012*h,.27,.1],40),At([-2.02,.4,0],[-2.25,.4,0],.05),ri([[2.62,.1],[2.62,.2],[2.42,.23],[2.42,.12]],.09,.012),ri([[2.62,.1],[2.62,.2],[2.42,.23],[2.42,.12]],-.09,.012)]),e.paint=ca([er(.89,(l,h)=>[2.66-.36*h**1.6,.15+.035*h,.2,.28+.1*h],40),er(.88,(l,h)=>[2.5-.33*h**1.6,.205+.05*h,.17,.45+.12*h],40),...[1,-1].map(l=>ri([[2.58,.06],[2.56,.22],[2.2,.31],[2.02,.3],[2.02,.06]],l*.915,.016)),...[1,-1].map(l=>ri(n,l*.525,.016)),er(.52,()=>[-2.08,.84,.3,.14],16),...[1,-1].map(l=>Ui([[.55,.68,l*.52,.055,.035,3],[.5,.68,l*.52,.07,.042,3],[.43,.68,l*.52,.066,.04,3]],{sub:3,seg:14}))]),e.flap=er(.515,()=>[0,0,.2,.55],16);let s=new un([[-.22,.75,.3],[.05,.86,.295],[.32,.9,.24],[.5,.9,.12],[.555,.9,0],[.5,.9,-.12],[.32,.9,-.24],[.05,.86,-.295],[-.22,.75,-.3]].map(l=>new A(...l)));e.halo=ca([new go(s,48,.028,10),At([.56,.89,0],[.74,.62,0],.024),At([.6,.84,0],[.82,.6,0],.018)]),e.helm=new kr(.138,28,20),e.helm.scale(1.12,1.04,.95),e.visor=new kr(.1415,28,12,-.95+Math.PI/2+Math.PI/2,1.9,1.18,.55),e.visor.scale(1.12,1.04,.95),e.shoulder=Ui([[.12,.62,0,.2,.05,2.6],[0,.65,0,.22,.075,2.6],[-.12,.66,0,.18,.06,2.6]],{sub:4,seg:18}),e.cam=ca([_n(.16,.045,.05,-.28,.955,0),_n(.03,.06,.02,-.28,.93,0)]),e.light=_n(.02,.11,.055,-2.275,.4,0);let o=l=>{let h=l/2,c=[[.225,-h*.9],[.3,-h],[.335,-h*.97],[.352,-h*.86],[.36,-h*.6],[.361,0],[.36,h*.6],[.352,h*.86],[.335,h*.97],[.3,h],[.225,h*.9]].map(d=>new Y(...d)),u=new dn(c,48);return u.rotateX(Math.PI/2),u};return e.tyF=o(.28),e.tyR=o(.375),e.side=new mo(.335,48),e.wd=[1,-1].map(l=>ri([[1.98,.62],[1.72,.69],[1.5,.62],[1.72,.655]],l*.8,.16)),e}function bc(e,t={}){let i=$0(),r=t.look||"echt",a=t.livery||"strak",n=new St,s=g=>r==="arcade"?new pc({gradientMap:Q0(),...g}):r==="maquette"?new Lt({roughness:.55,...g}):new vo({metalness:.25,roughness:.34,clearcoat:1,clearcoatRoughness:.06,...g}),o=s({color:e.hex}),l=r==="maquette"?o:r==="arcade"?s({color:"#2b2f3d"}):new Lt({color:"#17181b",metalness:.45,roughness:.42}),h=(g,m,f=n,x=!0)=>{let _=new et(g,m);return _.castShadow=x,_.receiveShadow=!0,f.add(_),_},c=g=>r==="maquette"?o:s({map:Z0(e,a,g)}),u=c("pod");if(h(i.body,c("body")),h(i.spine,c("spine")),h(i.pod[0],u),h(i.pod[1],u),h(i.paint,a==="duo"&&r!=="maquette"?s({color:"#15161b"}):o),h(i.flap,o).position.set(-2.25,.9,0),h(i.carbon,l),h(i.halo,r==="maquette"||a==="strak"?o:l),r!=="maquette"){h(i.inlet,new xi({color:"#050506"}),n,!1),h(i.cock,new Lt({color:"#08080a",roughness:.9}),n,!1),h(i.shoulder,l);let g=new St;g.position.set(.1,.79,0),n.add(g);let m=h(i.helm,s({map:ev(e)}),g);h(i.visor,new vo({color:"#0b0d14",metalness:.9,roughness:.12,clearcoat:1}),g),n.userData.helm=g,h(i.cam,new Lt({color:e.i%2?"#ffd400":"#101114"}));let f=h(i.light,new xi({color:"#ff1a0a"}),n,!1);f.material.color.multiplyScalar(4),n.userData.light=f}let p=r==="maquette"?new Lt({color:"#26262a",roughness:.8}):r==="arcade"?s({color:"#1b1c24"}):new Lt({color:"#131315",roughness:.86}),v=new Lt({map:K0(e.hex),roughness:.7,transparent:!0});n.userData.wheels=[];for(let[g,m,f,x]of[[1.75,.81,.28,i.tyF],[1.75,-.81,.28,i.tyF],[-1.65,.7625,.375,i.tyR],[-1.65,-.7625,.375,i.tyR]]){let _=new St,M=new St;_.position.set(g,.36,m),_.add(M),n.add(_),h(x,p,M);for(let C of[1,-1]){let w=h(i.side,v,M,!1);w.position.z=C*(f/2+.003),C<0&&(w.rotation.y=Math.PI)}r==="arcade"&&(_.scale.set(1.22,1.22,1.2),_.position.y=.44),n.userData.wheels.push({steer:_,roll:M,front:g>0})}return n}var tr,Q0=()=>tr||(tr=new co(new Uint8Array([120,120,120,255,200,200,200,255,255,255,255,255]),3,1),tr.minFilter=tr.magFilter=wt,tr.needsUpdate=!0,tr);var ev=e=>Yt(512,256,(t,i,r)=>{t.fillStyle=e.hex,t.fillRect(0,0,i,r),t.fillStyle="#fff",t.fillRect(0,r*.16,i,r*.05),t.fillStyle="#111318",t.fillRect(0,r*.72,i,r*.28),t.fillStyle="#fff",t.fillRect(0,r*.68,i,r*.025),t.font=`italic 900 ${r*.26}px ${bo}`,t.textAlign="center",t.fillStyle=Sc(e.hex)>.32?"#111":"#fff",t.fillText(e.nr,i*.25,r*.5),t.fillText(e.nr,i*.75,r*.5)});var Cx=Math.PI*2;var tv=e=>()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};var Tc={dag:{top:"#1f63c4",mid:"#7fb6ec",hor:"#dcebf5",sun:[.45,.62,.35],sc:"#fff3dc",si:3.3,hemi:["#d3e6ff","#99a07c",1.35],fog:[700,3600],exp:1,bloom:.12,star:0,cloud:.75},avond:{top:"#2d4d86",mid:"#e09a63",hor:"#ffd9a0",sun:[-.8,.24,.45],sc:"#ffc27a",si:4,hemi:["#c3cfe8","#8a8260",1.75],fog:[260,2100],exp:1.02,bloom:.25,star:0,cloud:.8},schemer:{top:"#141a45",mid:"#5b4a8c",hor:"#ffac78",sun:[-.7,.2,-.55],sc:"#ffd0ac",si:1.7,hemi:["#c9cdf0","#9a928c",2.2],fog:[420,2800],exp:1.12,bloom:.5,star:.5,cloud:.4,kunst:1},nacht:{top:"#04050f",mid:"#141433",hor:"#4a2c5c",sun:[.3,.85,.35],sc:"#fff1da",si:2.6,hemi:["#a9acee","#6a5a86",2.2],fog:[420,2600],exp:1.15,bloom:.6,star:1,cloud:.15,kunst:1}};function wc(e,t){let i=new A(...e.sun).normalize(),r=new dt({side:bt,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{a:{value:new we(e.top)},b:{value:new we(e.mid)},c:{value:new we(e.hor)},s:{value:i},sc:{value:new we(e.sc)},st:{value:e.star},cl:{value:e.cloud},nt:{value:e.star>.9?1:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 a,b,c,s,sc;uniform float st,cl,nt;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float v=0.,w=.5;for(int i=0;i<5;i++){v+=w*n(p);p=p*2.03+7.;w*=.5;}return v;}
  void main(){vec3 q=normalize(d);float y=max(q.y,0.);vec3 k=mix(c,b,smoothstep(0.,.2,y));k=mix(k,a,smoothstep(.12,.75,y));float sd=max(dot(q,s),0.);
   if(nt<.5){k+=sc*(pow(sd,900.)*8.+pow(sd,60.)*.5+pow(sd,6.)*.18);}
   if(cl>0.&&q.y>.015){vec2 p=q.xz/(q.y+.13)*1.35;float f=fb(p+3.),e=fb(p*1.0+s.xz*.18+3.);float m=smoothstep(.5,.78,f)*cl*smoothstep(.015,.16,q.y);vec3 col=mix(mix(b,a,.35)*.85+.12,sc*1.05,clamp(.62+(f-e)*3.5,0.,1.));k=mix(k,col,m);}
   if(st>0.){vec2 p=vec2(atan(q.z,q.x)*180.,q.y*260.);float r=h(floor(p));vec2 g=fract(p)-.5;k+=st*step(.9965,r)*smoothstep(.4,.0,length(g))*smoothstep(.08,.4,q.y)*1.2;}
   gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}),a=new et(new kr(1,48,24),r);return a.frustumCulled=!1,a.renderOrder=-10,a}var Ec=[["OUD & NIEUW 2027","#e10600","#fff"],["GRAND PRIX MONTFOORT","#fff","#111"],["PITSTOP? PROOST!","#ffd800","#111"],["12 UUR VUURWERK","#141a55","#fff"],["OLIEBOLLEN RACING","#0a7a3c","#fff"],["LAATSTE RONDE","#111","#ffd800"]];function Ac(e,t=!0){let i=new St,r=40,a=16,n=tv(5),s=Yt(1024,256,(v,g,m)=>{v.fillStyle="#3a3d46",v.fillRect(0,0,g,m);for(let f=0;f<a;f++){v.fillStyle=f%2?"#4a4e59":"#40444e",v.fillRect(0,f*m/a,g,m/a);for(let x=0;x<118;x++){if(n()<.12)continue;let _=e&&n()<.72;v.fillStyle=_?["#ff7a00","#ff8f1f","#f26500"][Math.floor(n()*3)]:["#e8e8ea","#c0392b","#2c5fb3","#f2c230","#333844","#8fa3b8","#e87f9a","#3f8f58"][Math.floor(n()*8)];let M=(x+.5+n()*.3)*g/118,C=(f+.5)*m/a;v.fillRect(M-2.6,C-1,5.4,8),v.fillStyle=["#e9b996","#c98e66","#8a5a3c","#f0cbb0"][Math.floor(n()*4)],v.beginPath(),v.arc(M,C-3.4,2.7,0,7),v.fill()}}}),o=(v,g)=>new Lt({color:v,roughness:g||.8}),l=(v,g,m)=>{let f=new et(v,g);return m&&f.position.set(...m),f.castShadow=f.receiveShadow=!0,i.add(f),f},h=13,c=8,u=Math.atan2(c,h),d=l(new Li(r,Math.hypot(h,c)),new Lt({map:s,roughness:.95}),[0,2.2+c/2,h/2]);d.rotation.set(-Math.PI/2+u+Math.PI,0,Math.PI),d.material.side=kt,l(new xt(r,2.2,.3),o("#e9ebef"),[0,1.1,0]);let p=0;for(let v=-4;v<=4;v++){let g=l(new Li(2.1,1.25),o(e?v%2?"#ff7a00":"#ffffff":["#e10600","#ffffff","#141a55"][(v+6)%3]),[v*4.8+1.1,c+9.1,1]);g.material.side=kt,l(new yi(.05,.05,3,6),o("#dfe2e8"),[v*4.8,c+8.2,1])}l(new xt(r,c+2.2,.3),o("#8b909c"),[0,(c+2.2)/2,h+.1]);for(let v of[-1,1]){let g=new Qi([[0,0],[h,0],[h,c+2.2],[0,2.2]].map(f=>new Y(...f))),m=new zr(g,{depth:.3,bevelEnabled:!1});m.rotateY(-Math.PI/2),l(m,o("#a7abb5"),[v*r/2+(v<0?.3:0),0,0])}if(t){let v=l(new xt(r+2,.35,h+4),o("#f2f3f6",.5),[0,c+6.6,h/2]);v.rotation.x=.1;for(let g=-10;g<=10;g++){let m=l(new xt(.12,.16,h+4),o("#cfd3dc",.5),[g*2,c+6.86,h/2]);m.rotation.x=.1}for(let g=-3;g<=3;g++)l(new yi(.16,.2,c+7.2,8),o("#c9ccd4",.5),[g*6.4,(c+7.2)/2,h-.4])}return i}var Cc=e=>{e.updateMatrixWorld(!0);let t=new Map;e.traverse(a=>{if(a.isMesh){let n=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let o of Object.keys(n.attributes))["position","normal","uv"].includes(o)||n.deleteAttribute(o);n.applyMatrix4(a.matrixWorld);let s=a.material.uuid;(t.get(s)||t.set(s,{m:a.material,g:[]}).get(s)).g.push(n)}});let i=[],r=new Map;for(let a of t.values()){if(!a.m.map&&!a.m.emissiveMap){let n=a.m.color.getHexString()+a.m.roughness,s=r.get(n);if(s){s.g.push(...a.g);continue}r.set(n,a)}i.push(a)}return i.map(a=>({m:a.m,g:gn(a.g)}))};var xn=class{constructor(t,i=2600){this.n=i,this.i=0;let r=a=>{let n=new Qe,s={position:3,kl:4,sz:1};for(let h in s)n.setAttribute(h,new Et(new Float32Array(i*s[h]),s[h]).setUsage(ch));let o=new dt({transparent:!0,depthWrite:!1,blending:a?Ar:Ri,uniforms:{h:{value:1080}},vertexShader:"attribute vec4 kl;attribute float sz;varying vec4 c;uniform float h;void main(){c=kl;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h*projectionMatrix[1][1]*.5/max(-p.z,.1),h*.6);}",fragmentShader:`varying vec4 c;void main(){vec2 q=gl_PointCoord-.5;float d=length(q)*2.;float a=${a?"pow(max(0.,1.-d),1.6)":"smoothstep(1.,.15,d)*.8"};if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb,a*c.a);}`}),l=new Fh(n,o);return l.frustumCulled=!1,l.renderOrder=a?6:5,t.add(l),{o:l,p:Array.from({length:i},()=>null),i:0}};this.A=r(!1),this.B=r(!0)}spawn(t,i,r,a,n,s,o,{k:l="#fff",a:h=.5,s:c=1,s2:u=c,l:d=1,g:p=0,d:v=0}={}){let g=t?this.B:this.A,m=(this.cc||={})[l]||=new we(l);g.p[g.i]={x:i,y:r,z:a,vx:n,vy:s,vz:o,r:m.r,gr:m.g,b:m.b,a:h,s:c,s2:u,l:d,t:0,g:p,d:v},g.i=(g.i+1)%this.n}update(t,i){for(let r of[this.A,this.B]){let{position:a,kl:n,sz:s}=r.o.geometry.attributes,o=0;for(let l=0;l<this.n;l++){let h=r.p[l];if(!h)continue;if(h.t+=t,h.t>=h.l){r.p[l]=null;continue}let c=h.t/h.l,u=Math.exp(-h.d*t);h.vx*=u,h.vy=h.vy*u-h.g*t,h.vz*=u,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.y<.03&&h.g&&(h.y=.03,h.vy*=-.35),a.setXYZ(o,h.x,h.y,h.z),n.setXYZW(o,h.r,h.gr,h.b,h.a*(1-c)*Math.min(1,c*8+.25)),s.setX(o,h.s+(h.s2-h.s)*c),o++}r.o.geometry.setDrawRange(0,o),r.o.visible=o>0,r.o.material.uniforms.h.value=i,o&&(a.needsUpdate=n.needsUpdate=s.needsUpdate=!0)}}clear(){for(let t of[this.A,this.B])t.p.fill(null)}burst(t,i,r,a,n=130,s=26){for(let o=0;o<n;o++){let l=Math.random()*2-1,h=Math.random()*6.283,c=Math.sqrt(1-l*l),u=s*(.75+Math.random()*.35);this.spawn(!0,t,i,r,c*Math.cos(h)*u,l*u,c*Math.sin(h)*u,{k:a,a:1,s:2.6,s2:.8,l:1.5+Math.random()*1.1,g:7,d:1.3})}this.spawn(!0,t,i,r,0,0,0,{k:a,a:.8,s:70,s2:90,l:.35})}};var Rc={uniforms:{tDiffuse:{value:null},snel:{value:0},nat:{value:0},t:{value:0},vig:{value:.35},kor:{value:.03},tint:{value:new A(1,1,1)},con:{value:1},sat:{value:1},wip:{value:-1},asp:{value:16/9}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float snel,nat,t,vig,kor,con,sat,asp;uniform vec3 tint;varying vec2 u;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){vec2 q=u,c=q-vec2(.5,.52);float r=length(c*vec2(asp/1.6,1.));
   if(nat>.01){for(int k=0;k<2;k++){vec2 s=vec2(asp*(7.+float(k)*5.),7.+float(k)*5.);vec2 g=q*s;g.y+=float(k)*.3+floor(t*.12+h(vec2(floor(g.x),float(k)))*3.)*.37;vec2 i=floor(g),f=fract(g)-.5;float z=h(i+float(k)*17.);if(z<.22*nat){vec2 o=(vec2(h(i+3.),h(i+7.))-.5)*.5;float d=length(f-o),R=.1+.16*h(i+11.);if(d<R)q+=(f-o)*.10*(1.-d/R)*-1.;}}}
   vec3 k=texture2D(tDiffuse,q).rgb;
   if(snel>.01){float w=snel*.05*smoothstep(.22,.9,r);for(int i=1;i<7;i++)k+=texture2D(tDiffuse,q-c*w*float(i)).rgb;k/=7.;}
   float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,sat);k=(k-.5)*con+.5;k*=tint;k*=1.-vig*smoothstep(.45,1.15,r);k+=(h(q*vec2(1913.,1071.)+t)-.5)*kor;gl_FragColor=vec4(k,1.);}`};var Mn=(e,t,i)=>Math.max(t,Math.min(i,e)),Bt=(e,t,i)=>(i=Mn((i-e)/(t-e),0,1),i*i*(3-2*i)),ir=(e,t,i)=>e+(t-e)*i,Je=(e,t)=>e+Math.random()*(t-e),Ct=(...e)=>new A(...e),Di=96,yn=3.1,Pc=(e,t)=>{let i=.75+t%97/97*.8;return 1.4-1.02*Mn(Math.pow(Mn(e,0,1),i)+.018*Math.sin(e*37+t)*(1-e),0,1)},To=class{constructor(t,i=1){this.q=i;let r=this.r=new Dh({canvas:t,antialias:!1,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Ks,r.toneMapping=nn;let a=this.M=Tc.schemer,n=this.S=new ho;n.fog=new Nh(a.hor,220,900),this.cam=new Ot(36,16/9,.2,5e3);let s=wc(a);n.add(s);let o=new ho;o.add(s.clone()),n.environment=new rn(r).fromScene(o,0,.1,10).texture,n.environmentIntensity=1.4,n.add(new gc(...a.hemi));let l=this.zon=new vc("#ffd9b8",2.6);l.position.set(-40,46,30),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:180}),l.shadow.bias=-4e-4,l.shadow.normalBias=.04,n.add(l,l.target),this.co=new xc(r,new Ft(16,9,{type:qt,samples:i>=1?4:0})),this.co.addPass(new yc(n,this.cam)),this.bl=new mn(new Y(480,270),.42,.55,.95),this.co.addPass(this.bl),this.co.addPass(new Mc),this.sl=new Mo(Rc),this.co.addPass(this.sl),this.sl.uniforms.vig.value=.38,this.sl.uniforms.kor.value=.03,this.sl.uniforms.sat.value=1.12,this.sl.uniforms.con.value=1.06,this.fx=new xn(n),this.bouw(),this.C=[],this.weg=0,this.t=0}bouw(){let t=this.g=new St;this.S.add(t);let i=C=>new Lt({roughness:.85,...C}),r=(C,w,E)=>(C.wrapS=C.wrapT=Ir,C.repeat.set(w,E),C),a=(C,w,E,I,y)=>{let b=new Li(C,Math.abs(E-w));b.rotateX(-Math.PI/2);let L=new et(b,y);return L.position.set(0,I,(w+E)/2),L.receiveShadow=!0,t.add(L),L},n=yn*2.5+1.2,s=Di*14;this.B=n,a(s,-700,-n-8.9,-.06,i({color:"#4a5a3a"})),a(s,n+8.9,700,-.06,i({color:"#4a5a3a"}));let o=()=>i({map:r(Yt(256,256,(C,w,E)=>{for(let I=0;I<4;I++)C.fillStyle=I%2?"#51545c":"#2b5f9e",C.fillRect(I*64,0,64,E)}),s/24,1)});a(s,-n-9,-n,-.02,o()),a(s,n,n+9,-.02,o()),a(s,-n,n,0,i({roughness:.6,metalness:.1,map:r(Yt(1024,512,(C,w,E)=>{C.fillStyle="#3a3c43",C.fillRect(0,0,w,E);for(let I=0;I<26e3;I++){let y=Math.random()*255;C.fillStyle=`rgba(${y},${y},${y},.09)`,C.fillRect(Math.random()*w,Math.random()*E,3,1)}for(let I=0;I<5;I++){let y=E*(.5+(I-2)*yn/(2*n));for(let b of[-.8,.8])C.fillStyle="rgba(8,8,10,.3)",C.fillRect(0,y+b*E/(2*n)-9,w,18)}for(let I=0;I<4;I++){let y=E*(.5+(I-1.5)*yn/(2*n));C.fillStyle="#f0f0f2";for(let b=0;b<4;b++)C.fillRect(b*256,y-2,110,4)}C.fillRect(0,5,w,6),C.fillRect(0,E-11,w,6)}),s/32,1)}));let l=()=>i({map:r(Yt(128,16,C=>{C.fillStyle="#e10600",C.fillRect(0,0,64,16),C.fillStyle="#fff",C.fillRect(64,0,64,16)}),s/4,1)});a(s,-n-1,-n,.03,l()),a(s,n,n+1,.03,l());let h=Yt(2048,64,(C,w,E)=>Ec.forEach((I,y)=>{C.fillStyle=I[1],C.fillRect(y*w/6,0,w/6,E),C.fillStyle=I[2],C.font='900 34px "Titillium Web",sans-serif',C.textAlign="center",C.textBaseline="middle",C.fillText(I[0],(y+.5)*w/6,E/2+3,w/6-26)})),c=new St,u=(C,w)=>{let E=new et(new xt(Di,1.2,.2),[i({color:"#333"}),i({color:"#333"}),i({color:"#ddd"}),i({color:"#333"}),i({map:h}),i({map:h})]);return E.position.set(0,.6,C),E},d=(C,w)=>{let E=C,I=12;for(let y=0;y<I;y++){let b=E.clone();b.position.x+=(y-I/2)*Di,c.add(b)}};d(u(-n-9)),d(u(n+9));let p=Cc(Ac(!0,!0));for(let C of p){let w=new uo(C.g,C.m,48),E=new _t,I=0;for(let y=-6;y<6;y++)for(let[b,L,F]of[[0,-n-12,Math.PI],[48,-n-12,Math.PI],[0,n+12,0],[48,n+12,0]])E.position.set(y*Di+b,0,L),E.rotation.y=F,E.updateMatrix(),w.setMatrixAt(I++,E.matrix);w.frustumCulled=!1,w.receiveShadow=!1,c.add(w)}let v=new St,g=i({color:"#5d626e",metalness:.5});for(let C of[-1,1]){let w=new et(new yi(.14,.24,15,8),g);w.position.set(24,7.5,C*(n+10.4));let E=new et(new xt(2.6,.5,.4),new xi({color:new we("#fff2d8").multiplyScalar(5)}));E.position.set(24,15,C*(n+9.9)),v.add(w,E)}d(v);let m=Yt(2048,160,(C,w,E)=>{C.fillStyle="#e10600",C.fillRect(0,0,w,E),C.fillStyle="#fff",C.font='italic 900 112px "Titillium Web",sans-serif',C.textAlign="center",C.textBaseline="middle",C.fillText("OUD & NIEUW 2027",w/2,E/2+8)}),f=new St,x=new et(new xt(1.2,2,(n+9)*2),[i({map:m,emissive:"#fff",emissiveMap:m,emissiveIntensity:.7}),i({map:m,emissive:"#fff",emissiveMap:m,emissiveIntensity:.7}),g,g,g,g]);x.position.set(0,8.6,0),f.add(x);for(let C of[-1,1]){let w=new et(new xt(1,8.6,1),g);w.position.set(0,4.3,C*(n+8.4)),f.add(w)}this.boog=f,t.add(f),this.grp=c,t.add(c),this.scherf=[];let _=new xt(.32,.05,.16),M=i({color:"#0c0c0e"});for(let C=0;C<70;C++){let w=new et(_,M);w.visible=!1,w.castShadow=!0,this.S.add(w),this.scherf.push({m:w,v:Ct(),r:Ct(),t:9})}}spelers(t){this.C.forEach(i=>this.S.remove(i.o)),this.C=t.map((i,r)=>{let a=bc({name:i.n,hex:i.hex,nr:String(r+1),i:r},{livery:"strak",look:"echt"});return this.S.add(a),{id:i.id,o:a,i:r,z:(r-2)*yn,x:0,zz:0,staat:"rijdt",t:0,rol:0,heel:[1,1,1,1]}})}begin({zaad:t}){this.zaad=t,this.v=0,this.C.forEach(i=>{i.staat="rijdt",i.t=0,i.x=0,i.zz=0,i.draai=0,i.val=0,i.heel=[1,1,1,1],i.o.visible=!0,i.o.userData.wheels.forEach(r=>r.steer.visible=!0)}),this.shot=0,this.st=0,this.scherf.forEach(i=>{i.m.visible=!1})}naarBox(t){let i=this.C.find(r=>r.id===t);i&&i.staat==="rijdt"&&(i.staat="box",i.t=0,i.x0=i.x)}klap(t){let i=this.C.find(a=>a.id===t);if(!i||i.staat==="klap")return;i.staat="klap",i.t=0,i.x0=i.x,i.dr=Math.random()<.5?-1:1;let r=[i.i%2?0:1,2+i.i%2];i.o.updateMatrixWorld();for(let a of r){let n=i.o.userData.wheels[a].steer;n.visible=!1,i.heel[a]=0;let s=n.getWorldPosition(Ct());this.fx.spawn(!0,s.x,s.y+.2,s.z,0,0,0,{k:"#ffb347",a:.9,s:5,s2:9,l:.22});for(let l=0;l<34;l++)this.fx.spawn(!0,s.x,s.y+.2,s.z,Je(-16,6),Je(1,9),Je(-8,8),{k:l%2?"#ffb347":"#fff0c0",a:1,s:.22,s2:.05,l:Je(.3,.9),g:12});for(let l=0;l<26;l++)this.fx.spawn(!1,s.x,s.y+.2,s.z,Je(-9,3),Je(1,6),Je(-5,5),{k:l%3?"#d9dade":"#5a5c64",a:.7,s:.8,s2:5,l:Je(.9,2.2),d:1.6});let o=0;for(let l of this.scherf)l.t>4&&o++<7&&(l.t=0,l.m.visible=!0,l.m.position.copy(s),l.v.set(Je(-16,4),Je(4,11),Je(-7,7)),l.r.set(Je(-14,14),Je(-14,14),Je(-14,14)))}}size(t,i){let r=this.q;this.r.setPixelRatio(1),this.r.setSize(Math.round(t*r),Math.round(i*r),!1),this.co.setSize(Math.round(t*r),Math.round(i*r)),this.ph=i*r,this.sl.uniforms.asp.value=t/i}teken(t,i,r){t=Math.min(t,.05),this.t+=t;let a=i>0,n=a?78:0;this.v+=(n-this.v)*(1-Math.exp(-t*(a?.8:3))),this.weg+=this.v*t,this.grp.position.x=-(this.weg%Di);let s=Di*8;this.boog.position.x=((-this.weg+30)%s+s)%s-Di*2,this.g.children.forEach(u=>{if(u.isMesh&&u.material.map){let d=Di*14;u.material.map.offset.x=this.weg/d*u.material.map.repeat.x%1}});let o=a?Pc(r,this.zaad||1):1.32,l=Bt(2500,9e3,i),h=Bt(.55,1,r),c=this.fx;for(let u of this.C){u.t+=t;let d=u.o,p=u.i*1.7+(this.zaad||0)%50,v=l*(3.6*Math.sin(this.t*.33+p)+2.4*Math.sin(this.t*.61+p*2.3)+1.1*Math.sin(this.t*1.13+p*3.1)),g=u.z+l*.22*Math.sin(this.t*.9+p),m=this.v;if(u.staat==="box"){let _=Bt(.2,3,u.t);v=ir(v,v-1,_)-42*Math.pow(Bt(0,5,u.t),1.4),g=ir(g,this.B+4.5,Bt(1.4,3.6,u.t)),u.t>5.5&&(d.visible=!1)}if(u.staat==="klap"&&(v=(u.x0||0)-30*Math.pow(Bt(0,3.8,u.t),1.5)*2,g+=u.dr*2.2*Bt(.1,2.2,u.t),u.draai=u.dr*(.5*Math.sin(u.t*5)*Math.exp(-u.t*.7)+.5*Bt(.4,3,u.t)),m*=1-Bt(0,3.8,u.t)*.8,u.t<4&&Math.random()<t*50)){let _=d.position;for(let M=0;M<3;M++)c.spawn(!0,_.x-1.4,.06,_.z+Je(-.7,.7),-Je(12,45),Je(1,6),Je(-4,4),{k:M?"#ffa63d":"#fff0c0",a:1,s:.17,s2:.05,l:Je(.3,.8),g:12});c.spawn(!1,_.x-1.6,.4,_.z,-Je(6,18),Je(.6,2.4),Je(-1,1),{k:"#c9cad0",a:.5,s:1.2,s2:7,l:Je(1,2.2),d:1})}u.x=v;let f=u.heel.filter(_=>!_).length,x=.09*Bt(1.1,.5,o)+(f?.12:0);if(d.position.set(v,-x+(m>5?.008*Math.sin(this.t*51+p*9)+h*.02*Math.sin(this.t*38+p):0),g),d.rotation.set(f?.03*u.dr:h*.012*Math.sin(this.t*29+p),(u.draai||0)+(u.staat==="box"?-.12*Math.sin(Mn((u.t-1.4)/2.2,0,1)*Math.PI):0),f?-.02:0),u.rol+=m*t/(.36*o),d.userData.wheels.forEach(_=>{_.roll.rotation.z=-u.rol,_.steer.scale.set(o,o,ir(1.12,.8,Bt(1.32,.5,o))),_.steer.position.y=.36*o+x}),u.staat==="rijdt"&&a&&(Math.random()<t*(3+h*48)&&c.spawn(!1,v-1.7,.25,g+(Math.random()<.5?-.76:.76),-Je(16,30),Je(.4,1.6),Je(-.6,.6),{k:"#d6d7dc",a:.08+.34*h,s:.7,s2:3.5+2*h,l:Je(.5,1.2),d:.8}),Math.random()<t*22*Bt(.35,1,r)))for(let _=0;_<4;_++)c.spawn(!0,v-1.9,.05,g+Je(-.4,.4),-Je(18,50),Je(.6,5),Je(-3,3),{k:_%2?"#ffd27a":"#ffa63d",a:1,s:.15,s2:.04,l:Je(.25,.7),g:12})}for(let u of this.scherf)u.m.visible&&(u.t+=t,u.v.y-=16*t,u.m.position.addScaledVector(u.v,t),u.m.position.x-=this.v*.35*t,u.m.position.y<.03&&(u.m.position.y=.03,u.v.y*=-.35,u.v.multiplyScalar(.8)),u.m.rotation.x+=u.r.x*t,u.m.rotation.y+=u.r.y*t,u.t>3.5&&(u.m.visible=!1));this.regie(t,a,i,r),c.update(t,this.ph||1080),this.sl.uniforms.t.value=this.t%60,this.sl.uniforms.snel.value=this.snel||0,this.co.render(t)}regie(t,i,r,a){this.st-=t;let n=this.C.filter(p=>p.staat==="rijdt"),s=this.C.some(p=>p.staat==="klap");if(!i)this.shot="grid";else if(s)this.shot="voor";else if(this.shot==="grid"||this.st<=0||this.auto&&!n.includes(this.auto)&&this.shot==="wiel"){let p=["voor","zij","voor","wiel","heli","achter","voor"];this.sn=((this.sn??-1)+1)%p.length,this.shot=p[this.sn],this.st=this.shot==="voor"?8:this.shot==="wiel"?4.5:6,this.auto=n[Math.floor(Math.random()*n.length)]||this.C[0],this.kt=0}this.kt=(this.kt||0)+t;let o=this.kt,l=this.cam,h,c,u=36;if(this.snel=0,this.shot==="grid"){let p=Bt(-7500,-300,r);h=Ct(ir(17,12,p),ir(1.4,4.2,p),ir(11,5,p)),c=Ct(0,.4,ir(1.5,0,p)),u=46}else if(this.shot==="voor")h=Ct(15.5-o*.1,4.3,6.4),c=Ct(-.2,-.5,-.1),u=43,this.snel=.12;else if(this.shot==="zij")h=Ct(-3+o*.9,1.5,16.5),c=Ct(-.4,.7,0),u=42,this.snel=.1;else if(this.shot==="wiel"){let p=this.auto.o.position;h=Ct(p.x-3.6+o*.3,.62,p.z+1.55),c=Ct(p.x-1.4,.3,p.z+.7),u=46,this.snel=.35}else this.shot==="heli"?(h=Ct(-13,17,9),c=Ct(1.5,0,0),u=40):(h=Ct(-13,3.3,0),c=Ct(5,.8,0),u=52,this.snel=.4);l.position.copy(h);let d=i?.012+.03*(s?1:0):0;l.position.y+=d*Math.sin(this.t*43),l.position.z+=d*Math.sin(this.t*37),l.fov=u,l.aspect=16/9,l.updateProjectionMatrix(),l.lookAt(c)}};window.Klap3D=To;window.klapMaat=Pc;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
;
/* ---------- basis ---------- */
const COLORS=[['rood','Rood','#e8112d'],['oranje','Oranje','#ff7a00'],['geel','Geel','#ffd800'],['limoen','Limoen','#a8e000'],['groen','Groen','#0a9b3c'],['turquoise','Turquoise','#00c2a8'],['lichtblauw','Lichtblauw','#4cc3ff'],['blauw','Blauw','#1464f4'],['marine','Marineblauw','#25348c'],['paars','Paars','#7a2be2'],['magenta','Magenta','#e0119d'],['roze','Roze','#ff9ec7'],['bruin','Bruin','#8f5426'],['grijs','Grijs','#8d949e'],['wit','Wit','#ffffff']];
const hex=id=>(COLORS.find(c=>c[0]===id)||COLORS[13])[2];
const licht=id=>['geel','limoen','turquoise','lichtblauw','roze','wit','oranje'].includes(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(een|de|het|n)\s+/,'').replace(/[^a-z0-9]/g,'');
const schud=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PL0=[['kai','Kai','blauw'],['ian','Ian','groen'],['jort','Jort','oranje'],['dennis','Dennis','paars'],['cas','Cas','geel']];
const SPEL={klap:'Klapband',dummy:'In-Stink-Antwoorden',imp:'Imposter in de paddock',quiz:'Pubquiz'};
const komma=(ms,d=2)=>(ms/1000).toFixed(d).replace('.',',');
const mmss=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const parse=v=>{try{return typeof v==='string'?JSON.parse(v):null}catch{return null}};

/* ---------- verbinding ----------
   Beide varianten kennen: on(pad,fn) set(pad,waarde) push(pad,waarde) weg(pad) now() status(fn) aanwezig(pad) */
function memNet(vertraging=0){const t={},subs=[];
  const lees=p=>{const kids=Object.keys(t).filter(k=>k.startsWith(p+'/'));if(kids.length){const o={};kids.forEach(k=>o[k.slice(p.length+1)]=t[k]);return o}return t[p]??null};
  const meld=p=>subs.forEach(s=>{if(s.p===p||p.startsWith(s.p+'/'))setTimeout(()=>s.f(lees(s.p)),vertraging)});
  return {on(p,f){const s={p,f};subs.push(s);setTimeout(()=>f(lees(p)),0);return()=>subs.splice(subs.indexOf(s),1)},
    async set(p,v){if(v==null)delete t[p];else t[p]=v;meld(p)},async push(p,v){return this.set(p+'/'+Date.now()+uid(),v)},async weg(p){return this.set(p,null)},
    now:()=>Date.now(),status(f){f('online')},aanwezig(p){this.set(p,true)},t}}
function fbNet(url,kamer){
  const db=firebase.initializeApp({databaseURL:url},'a'+uid()).database(),ref=p=>db.ref(kamer+'/'+p),TS=firebase.database.ServerValue.TIMESTAMP;
  let off=0,klok=false,st='zoeken';const ss=new Set(),aan=new Set(),mij='t/'+uid();
  const zet=s=>{st=s;ss.forEach(f=>f(s))};
  /* eigen klok gelijkzetten: halve reistijd eraf, beste van zes metingen. Firebase zelf corrigeert dat niet. */
  async function sync(){let best=1e9,o=off;try{for(let i=0;i<6;i++){const a=Date.now();await ref(mij).set(TS);const b=Date.now(),v=(await ref(mij).get()).val();if(v&&b-a<best){best=b-a;o=v-(a+b)/2}}off=o;klok=true;ref(mij).remove()}catch(e){if(/permission/i.test(e?.code+' '+e?.message))return zet('dicht'),false}return true}
  db.ref('.info/connected').on('value',s=>{if(s.val()){aan.forEach(p=>{const r=ref(p);r.onDisconnect().remove();r.set(true)});sync().then(ok=>ok&&zet('online'))}else zet(klok?'weg':'zoeken')});
  setInterval(()=>st==='online'&&sync(),120000);
  /* telefoon wordt wakker: verbinding meteen vernieuwen */
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){db.goOffline();db.goOnline()}});
  return {on(p,f){const r=ref(p),h=s=>f(s.val());r.on('value',h);return()=>r.off('value',h)},set:(p,v)=>ref(p).set(v),push:(p,v)=>ref(p).push(v),weg:p=>ref(p).remove(),
    now:()=>Date.now()+off,status(f){ss.add(f);f(st)},aanwezig(p){aan.add(p);if(st==='online'){const r=ref(p);r.onDisconnect().remove();r.set(true)}}}}

/* ---------- spelleider: draait op het tv-scherm en is als enige de baas over de stand ---------- */
function Motor(net,inhoud){
  const ik=uid();let actief=false,s=null,x=null,klaar=0,inn={};const pids=()=>s.pl.map(p=>p.id);
  const nieuw=()=>({g:'lobby',ph:'lobby',k:uid(),pl:PL0.map(([id,n,c])=>({id,n,c}))});
  const sync=()=>{net.set('s',JSON.stringify(s));net.set('x',JSON.stringify(x))};
  const fase=(ph,extra={},duur)=>{Object.assign(s,{ph,k:uid(),in:[],tot:duur?net.now()+duur:0},extra);sync()};
  /* gelijke punten: de beslisser van het spel (s.tb_), daarna gedeelde plek */
  const TB={klap:t=>[t[0]===1?'1 racewinst':t[0]+' racewinsten','totale marge '+komma(-t[1],1)+' s'],dummy:t=>['liet '+t[0]+' keer iemand intrappen'],imp:t=>[t[0]+' keer goed gestemd']};
  const plekken=(tot,ids=pids())=>{const tv=id=>(s.tb_&&s.tb_[id])||[0,0],df=(a,b)=>{const x=tv(a.id),y=tv(b.id);return x[0]!==y[0]?0:x[1]!==y[1]?1:2},cmp=(a,b)=>{if(a.p!==b.p)return b.p-a.p;const i=df(a,b);return i>1?0:tv(b.id)[i]-tv(a.id)[i]};
    const l=ids.map(id=>({id,p:tot[id]||0})).sort(cmp);l.forEach(r=>{r.pl=1+l.filter(q=>cmp(q,r)<0).length;const z=l.filter(q=>q!==r&&q.p===r.p);if(z.length&&TB[s.g]){const t=TB[s.g](tv(r.id)),d=Math.max(...z.map(q=>df(q,r)));r.b=t.slice(0,Math.min(t.length,d>1?1:d+1)).join(', ')}});return l};
  const optel=(p)=>{for(const id in p)s.tot_[id]=(s.tot_[id]||0)+p[id]};
  const basis=g=>{const pl=s.pl;s={g,pl,n:0,tot_:{},tb_:{},tot:0};x={}};
  const tb=(id,i,d)=>{(s.tb_[id]=s.tb_[id]||[0,0])[i]+=d};

  const S={
    klap:{
      start(o){basis('klap');s.o={sec:o.sec||90,geheim:!!o.geheim};fase('uitleg')},
      heat(o){if(o){s.o={sec:o.sec||s.o.sec,geheim:!!o.geheim}}s.n++;const T=s.o.sec*1000*(s.o.geheim?.7+Math.random()*.6:1);x={T:Math.round(T),box:{}};fase('rij',{t0:net.now()+7500,zaad:Math.floor(Math.random()*1e6),doel:s.o.geheim?0:s.o.sec,te:null,res:null,geef:{}})},
      in(pid,v){if(s.ph==='rij'&&typeof v.box==='number'&&!(pid in x.box)){const t=v.box-s.t0;if(t<0)return;x.box[pid]=t;if(t<=x.T){s.in.push(pid)}sync()}
        if(s.ph==='uitslag'&&Array.isArray(v.to)){const r=s.res.find(q=>q.id===pid);if(r&&r.geef&&v.to.length<=r.geef.n){s.geef[pid]=v.to.filter(i=>pids().includes(i)&&i!==pid);sync()}}},
      tik(t){if(s.ph==='rij'){const e=t-s.t0;if(e>=x.T&&!s.te){s.te=pids().filter(p=>!s.in.includes(p));s.T=x.T;s.klapt=t;sync()}
          if(s.te&&t>s.klapt+4200)this.uitslag();
          else if(!s.te&&!s.snel&&s.in.length===pids().length&&e<x.T-4000){s.snel=t;s.T=x.T;sync()}
          if(s.snel&&!s.te&&t>s.snel+3500){s.te=[];s.klapt=t;sync()}}},
      uitslag(){const l=pids().map(id=>({id,t:x.box[id]??null})).map(r=>({...r,ok:r.t!=null&&r.t<=x.T})).sort((a,b)=>(b.ok-a.ok)||(b.t||0)-(a.t||0));
        const p={};l.forEach((r,i)=>{r.pl=r.ok?1+l.filter(q=>q.ok&&q.t>r.t).length:0;r.d=r.t==null?null:x.T-r.t;r.p=r.ok?6-r.pl:0;p[r.id]=r.p;tb(r.id,0,r.ok&&r.pl===1?1:0);tb(r.id,1,-Math.round(r.ok?r.d:x.T));if(r.ok&&r.pl<4)r.geef=[{n:1,w:s.n===3?'zware shot':'middel shot'},{n:2,w:'lichte shots'},{n:1,w:'lichte shot'}][r.pl-1]});
        optel(p);s.snel=0;fase('uitslag',{res:l,T:x.T,geef:{}})},
      verder(o){if(s.ph==='uitleg'||s.ph==='uitslag')this.heat(o)}},
    dummy:BLUF.motor({get s(){return s},get x(){return x},set x(v){x=v},basis:g=>basis(g),fase:(...a)=>fase(...a),sync:()=>sync(),optel:p=>optel(p),pids:()=>pids(),net,inhoud}),
    imp:ImpSpel({get s(){return s},get x(){return x},set x(v){x=v},net,inhoud,fase,basis,optel,pids,sync,eind:(l,e)=>fase('eind',{lijst:l,...e})}),
    quiz:typeof QuizSpel==='function'?QuizSpel({net,inhoud,s:()=>s,x:()=>x,fase,optel,pids,sync,basis,plekken}):{
      start(o){basis('quiz');s.max=Math.min(o.max||99,inhoud.quiz.length);fase('uitleg')},
      vraag(){const q=inhoud.quiz[s.n];s.n++;x={q,a:{}};fase('vraag',{q:q.q,opts:q.options,sec:q.seconds||20,dub:q.points===2,t0:net.now()+3500,goed:null,win:null},3500+(q.seconds||20)*1000+700)},
      in(pid,v){if(s.ph==='vraag'&&Number.isInteger(v.o)&&typeof v.t==='number'&&!s.in.includes(pid)){const d=v.t-s.t0;if(d<0||d>s.sec*1000+300)return;x.a[pid]={o:v.o,d};s.in.push(pid);sync();if(s.in.length===pids().length)this.goed()}},
      goed(){const g=s.opts.indexOf(x.q.a),p={};for(const [i,a] of Object.entries(x.a))p[i]=a.o===g?Math.round((1000-(s.opts.length===2?200:500)*Math.min(1,a.d/(s.sec*1000)))*(x.q.points===2?2:1)):0;optel(p);fase('goed',{goed:g,ant:Object.fromEntries(Object.entries(x.a).map(([i,a])=>[i,a.o])),win:p})},
      tik(t){if(s.ph==='vraag'&&t>s.tot)this.goed()},
      verder(){if(s.ph==='uitleg')this.vraag();else if(s.ph==='vraag')this.goed();else if(s.ph==='goed')s.n>=s.max?eind():this.vraag()}}};
  const eind=()=>S[s.g]&&S[s.g].eind?S[s.g].eind():fase('eind',{lijst:plekken(s.tot_),t0:net.now()});
  function doe(c){
    if(c.a==='start'&&S[c.g]){S[c.g].start(c.o||{});if(c.o&&c.o.kort){s.kort=1;sync()}}
    else if(c.a==='verder'&&S[s.g]){if(s.ph==='eind')return naarLobby();if(c.k&&c.k!==s.k)return;S[s.g].verder(c.o)}
    else if(c.a==='eind'&&S[s.g]&&s.ph!=='eind')S[s.g].einde?S[s.g].einde():eind();
    else if(c.a==='lobby')naarLobby();
    else if(c.a==='kleur'){const p=s.pl.find(q=>q.id===c.p);if(!p||!COLORS.some(q=>q[0]===c.c)||s.pl.some(q=>q.id!==c.p&&q.c===c.c))return;p.c=c.c;sync()}}
  const naarLobby=()=>{const pl=s.pl;s={...nieuw(),pl};x={};sync()};
  net.on('eng',v=>{const was=actief;actief=v===ik;if(was&&!actief)api.over?.()});
  net.set('eng',ik);
  const geladen=()=>{if(++klaar<2)return;if(!s)s=nieuw();x=x||{};sync();api.klaar=true;api.op?.()};
  let l1,l2;l1=net.on('s',v=>{if(klaar<2&&!l1?.d){s=parse(v);if(l1)l1.d=1;geladen()}});l2=net.on('x',v=>{if(klaar<2&&!l2?.d){x=parse(v);if(l2)l2.d=1;geladen()}});
  const gezien=new Set();
  net.on('cmd',v=>{if(!v||!actief||klaar<2)return;for(const k of Object.keys(v).sort()){if(gezien.has(k))continue;gezien.add(k);const c=parse(v[k]);net.weg('cmd/'+k);if(c&&net.now()-(c.t||0)<15000)doe(c)}});
  net.on('in',v=>{inn=v||{};verwerk()});
  function verwerk(){if(!actief||klaar<2||!S[s.g])return;for(const pid of pids()){const v=parse(inn[pid]);if(v&&v.k===s.k&&v.id!==gezien['i'+pid]){gezien['i'+pid]=v.id;S[s.g].in(pid,v.v||{})}}}
  const iv=setInterval(()=>{if(actief&&klaar>=2&&S[s.g]?.tik)S[s.g].tik(net.now())},60);
  const api={stop(){clearInterval(iv)},doe,get s(){return s},get x(){return x}};return api}

/* =====================================================================
   Imposter in de paddock, eigen module
   Hangt met korte haken aan core.js (Motor) en views.js (TV, Telefoon, Baas).
   Zie team/imposter/OVERDRACHT.md voor de haken.
   Openbare stand s: rid cat vol rnd b hints hr max shot | onthul: rev top gepakt imp tl t0 | gok: opts gok | uit: win waarom w raadt
   Geheim x: w imp st opts gehad stat
   ===================================================================== */
const IMP={hint:20000,stem:60000,gok:20000,
  schoon:t=>String(t??'').replace(/\s+/g,' ').trim().slice(0,22),
  cats:inh=>inh.imp?.cats?.length?inh.imp.cats:Object.entries((inh.woorden||[]).reduce((o,[c,w])=>((o[c]=o[c]||[]).push(w),o),{})).map(([c,w])=>({c,w})),
  uitslag:(gepakt,raadt)=>!gepakt?'Ontsnapt':raadt==='goed'?'Gepakt, maar het woord geraden':'Gepakt'};

/* ---------- geluid: de geluidsman kan window.ImpGeluid vullen, anders deze piepjes ---------- */
const IMP_SND={
  pas(){Snd.t(1100,.06,'square',.06)},beurt(){Snd.t(660,.12,'triangle',.18);Snd.t(880,.18,'triangle',.18,.11)},hint(){Snd.t(520,.07,'square',.1);Snd.t(1040,.16,'triangle',.2,.06)},
  tijdop(){Snd.t(220,.22,'square',.12);Snd.t(220,.3,'square',.12,.28)},tel(){Snd.t(440,.1,'square',.08)},stemin(){Snd.t(900,.05,'square',.06)},
  stemval(){Snd.t(180,.18,'triangle',.3,0,90);Snd.t(1200,.04,'square',.05)},onderzoek(){for(let i=0;i<22;i++)Snd.t(150+i*3,.07,'triangle',.1+i*.008,i*.1)},
  gepakt(){Snd.fan()},onschuldig(){Snd.t(200,.5,'sawtooth',.16,0,110)},ontsnapt(){Snd.t(300,.9,'sawtooth',.2,0,70);Snd.t(600,.5,'triangle',.12,.1,150)},
  gokkies(){Snd.t(700,.08,'square',.1)},gokgoed(){Snd.goed();Snd.t(1320,.4,'triangle',.2,.3)},gokfout(){Snd.t(160,.6,'sawtooth',.2,0,80)},uit(){Snd.t(784,.12,'triangle',.15);Snd.t(1047,.3,'triangle',.15,.12)}};
const ImpS=n=>{try{((window.ImpGeluid&&window.ImpGeluid[n])||IMP_SND[n]||(()=>{}))()}catch{}};

/* ---------- spelleider ---------- */
function ImpSpel(h){const {net,inhoud,fase,basis,optel,pids,sync}=h,C=IMP.cats(inhoud);
  /* wie nog niet geweest is maakt zes keer zoveel kans, niemand wordt drie keer de imposter */
  const kiesImp=()=>{const x=h.x,l=pids(),g=l.map(p=>{const n=x.gehad[p]||0;return n<=0?6:n===1?1:0}),t=g.reduce((a,b)=>a+b,0);if(!t)return l[Math.floor(Math.random()*l.length)];let r=Math.random()*t;for(let i=0;i<l.length;i++){r-=g[i];if(r<0)return l[i]}return l[l.length-1]};
  const st0=()=>({goed:0,ont:0,ver:0,raad:0});
  const G={
    start(o={}){basis('imp');const s=h.s;h.x={rij:schud(C.map((_,i)=>i)),ci:0,gehad:{},oud:[],stat:{}};s.max=o.max||5;s.hr=o.hr===1?1:2;s.shot=!!o.shot;fase('uitleg')},
    ronde(){const s=h.s,x=h.x,c=C[x.rij[x.ci++%x.rij.length]];s.n++;
      let vrij=c.w.filter(w=>!x.oud.includes(w));if(!vrij.length)vrij=c.w;const eerst=vrij.filter(w=>inhoud.imp?.eerst?.includes(w));if(eerst.length)vrij=eerst;
      x.w=vrij[Math.floor(Math.random()*vrij.length)];x.oud.push(x.w);x.imp=kiesImp();x.gehad[x.imp]=(x.gehad[x.imp]||0)+1;x.st={};x.gepakt=null;
      x.opts=schud([x.w,...schud(c.w.filter(w=>w!==x.w)).slice(0,7)]);
      /* de imposter begint nooit: die heeft dan nog niets gehoord */
      const vol=schud(pids());if(vol[0]===x.imp&&vol.length>1){const j=1+Math.floor(Math.random()*(vol.length-1));[vol[0],vol[j]]=[vol[j],vol[0]]}
      const rid=uid();fase('kaart',{rid,cat:c.c,vol,rnd:1,b:0,hints:{},rev:null,top:null,gepakt:null,imp:null,tl:null,opts:null,gok:null,win:null,waarom:null,w:null,raadt:null,t0:0});
      pids().forEach(p=>net.set('priv/'+p,JSON.stringify({r:rid,k:s.k,imp:p===x.imp,w:p===x.imp?null:x.w,cat:c.c})))},
    opnieuw(){const s=h.s,x=h.x;if(!['kaart','hint','stem'].includes(s.ph))return;s.n--;x.gehad[x.imp]--;this.ronde()},
    in(pid,v){const s=h.s,x=h.x;
      if(s.ph==='kaart'&&v.gezien&&!s.in.includes(pid)){s.in.push(pid);sync();if(s.in.length===pids().length)this.hint()}
      else if(s.ph==='hint'&&typeof v.hint==='string'&&s.vol[s.b]===pid){const t=IMP.schoon(v.hint);
        if(t&&pid!==x.imp&&norm(t).includes(norm(x.w))){net.set('msg/'+pid,JSON.stringify({k:s.k,m:'woord',n:uid()}));return}
        this.beurt(t)}
      else if(s.ph==='stem'&&pids().includes(v.o)&&v.o!==pid){x.st[pid]=v.o;if(!s.in.includes(pid))s.in.push(pid);sync();if(s.in.length===pids().length)this.onthul()}
      else if(s.ph==='gok'&&pid===x.imp&&Number.isInteger(v.gok)&&!s.gok)this.gokKlaar(v.gok)},
    hint(){fase('hint',{rnd:1,b:0},IMP.hint)},
    beurt(t=''){const s=h.s,p=s.vol[s.b];(s.hints[p]=s.hints[p]||[])[s.rnd-1]=t;let b=s.b+1,r=s.rnd;if(b>=s.vol.length){b=0;r++}if(r>s.hr)return fase('stem',{},IMP.stem);fase('hint',{rnd:r,b},IMP.hint)},
    onthul(){const s=h.s,x=h.x,n={};Object.values(x.st).forEach(o=>n[o]=(n[o]||0)+1);const m=Math.max(0,...Object.values(n)),tops=Object.keys(n).filter(o=>n[o]===m),top=tops.length===1?tops[0]:null;x.gepakt=top===x.imp;
      /* stemmen op de hoofdverdachte komen als laatste, dat is spannender */
      const rev=s.vol.filter(p=>x.st[p]).map(p=>[p,x.st[p]]).sort((a,b)=>(a[1]===top)-(b[1]===top)),v0=1600,dv=1500,oo=v0+rev.length*dv+500,stp=oo+3200,im=x.gepakt?null:stp+(top?3200:400);
      fase('onthul',{rev,top,tops,gepakt:x.gepakt,imp:x.imp,t0:net.now(),tl:{v0,dv,oo,stp,im,eind:(im??stp)+4200}})},
    gok(){const x=h.x;fase('gok',{opts:x.opts,gok:null},IMP.gok)},
    gokKlaar(i){const s=h.s,x=h.x;s.gok={i,goed:x.opts[i]===x.w,juist:x.opts.indexOf(x.w),t:net.now()};s.tot=0;sync()},
    uit(){const s=h.s,x=h.x,gp=!!x.gepakt,goed=!!(s.gok&&s.gok.goed),p={},wr={};
      pids().forEach(i=>{const st=x.stat[i]=x.stat[i]||st0();wr[i]=[];p[i]=0;
        if(i===x.imp){if(!gp){p[i]=3;wr[i].push(['Ontsnapt',3]);st.ont++}else if(goed){p[i]=2;wr[i].push(['Woord geraden',2]);st.raad++}else wr[i].push(['Gepakt',0])}
        else{if(gp){const t=goed?1:2;p[i]+=t;wr[i].push(['Imposter gepakt',t])}if(x.st[i]===x.imp){p[i]+=1;wr[i].push(['Goed gestemd',1]);st.goed++}st.ver+=Object.values(x.st).filter(o=>o===i).length}});
      optel(p);fase('uit',{win:p,waarom:wr,w:x.w,imp:x.imp,gepakt:gp,raadt:gp?(goed?'goed':'fout'):null,t0:net.now()})},
    /* gelijke punten: eerst vaakst de imposter aangewezen, dan vaakst ontsnapt, dan minst vaak onterecht verdacht */
    einde(){const s=h.s,x=h.x,l=pids().map(id=>({id,p:s.tot_[id]||0,...(x.stat?.[id]||st0())})).sort((a,b)=>b.p-a.p||b.goed-a.goed||b.ont-a.ont||a.ver-b.ver),key=r=>[r.p,r.goed,r.ont,r.ver].join();
      l.forEach((r,i)=>{r.pl=i&&key(l[i-1])===key(r)?l[i-1].pl:i+1;r.tb=l.some(q=>q!==r&&q.p===r.p)});
      const top=(f,min=1)=>{const m=Math.max(...l.map(f));const w=l.filter(r=>f(r)===m);return m>=min&&w.length===1?[w[0].id,m]:null},prijs=[];
      let a=top(r=>r.goed);if(a)prijs.push({t:'Scherpste neus',id:a[0],sub:`${a[1]} keer de imposter aangewezen`});a=top(r=>r.ont+r.raad);if(a)prijs.push({t:'Beste leugenaar',id:a[0],sub:a[1]===1?'als imposter weggekomen':`${a[1]} keer als imposter weggekomen`});a=top(r=>r.ver,2);if(a)prijs.push({t:'Hoofdverdachte',id:a[0],sub:`${a[1]} stemmen gekregen en toch onschuldig`});
      h.eind(l,{prijs})},
    tik(t){const s=h.s;if(s.ph==='stem'&&t>s.tot)this.onthul();
      else if(s.ph==='onthul'&&t>s.t0+s.tl.eind)h.x.gepakt?this.gok():this.uit();
      else if(s.ph==='gok'){if(!s.gok&&t>s.tot)this.gokKlaar(-1);else if(s.gok&&t>s.gok.t+5200)this.uit()}},
    verder(o){const s=h.s;if(o&&o.opnieuw)return this.opnieuw();
      if(s.ph==='uitleg'){if(o&&o.hr){s.hr=o.hr===1?1:2;return sync()}if(o&&'shot' in o){s.shot=!!o.shot;return sync()}this.ronde()}
      else if(s.ph==='kaart')this.hint();else if(s.ph==='hint')this.beurt('');else if(s.ph==='stem')this.onthul();
      else if(s.ph==='onthul')h.x.gepakt?this.gok():this.uit();else if(s.ph==='gok')s.gok?this.uit():this.gokKlaar(-1);
      else if(s.ph==='uit')s.n>=s.max?this.einde():this.ronde()}};
  return G}

/* ---------- tv ---------- */
function ImpTV(h){const {st,$,$$,kop,net}=h;let stap=-1,mijl=[],pr=-1,op='';
  const N=id=>esc(naam(h.s,id)),K=id=>hex(P(h.s,id).c);
  const top=i=>{const s=h.s;return `<div class="ip-top"><div class="ip-cat"><small>Categorie</small><b>${esc(s.cat)}</b></div><ol class="ip-stap">${['Pas','Hints','Stemmen','Onthulling'].map((t,j)=>`<li class="${j<i?'was':j===i?'nu':''}">${t}</li>`).join('')}</ol></div>`};
  const hd=()=>kop('Imposter in de paddock',`Ronde ${h.s.n} van ${h.s.max}`);
  const chip=(t,nieuw)=>t==null?'<span class="h leeg"></span>':t===''?`<span class="h stil${nieuw?' nieuw':''}">hardop gezegd</span>`:`<span class="h${t.length>12?' lang':''}${nieuw?' nieuw':''}">${esc(t)}</span>`;
  /* het hintbord: rijen in spreekvolgorde */
  const bord=(nu,nieuw)=>{const s=h.s;return `<div class="ip-bord hr${s.hr}"><div class="ip-bk"><span></span>${s.hr>1?'<span>Hintronde 1</span><span>Hintronde 2</span>':'<span>Hint</span>'}</div>${s.vol.map((id,i)=>{const p=P(s,id),hh=s.hints[id]||[];
    return `<div class="ip-rij ${id===nu?'nu':''}" style="--k:${hex(p.c)}"><i>${i+1}</i>${band(p)}<b>${esc(p.n)}</b>${Array.from({length:s.hr},(_,r)=>chip(hh[r],nieuw&&nieuw[0]===id&&nieuw[1]===r)).join('')}</div>`}).join('')}</div>`};
  const vorige=()=>{const s=h.s;let b=s.b-1,r=s.rnd;if(s.ph==='stem'){b=s.vol.length-1;r=s.hr}else if(b<0){b=s.vol.length-1;r--}return r<1?null:[s.vol[b],r-1]};
  const V={
    uitleg(){const s=h.s,pt=[['Imposter gepakt','2 punten voor de rest'],['Raadt hij daarna het woord','2 voor de imposter, de rest nog 1'],['Imposter ontsnapt','3 punten voor de imposter'],['Zelf de imposter aangewezen','Altijd 1 punt erbij']];
      return kop('Volgende spel',`${s.max} rondes`)+`<div class="vlak ip ip-uitleg"><h1>Imposter in de paddock</h1><p class="ip-sub">Eén van jullie hoort niet bij het team. Wie?</p>
      <div class="ip-3">${[['1','Geheim woord','Iedereen krijgt hetzelfde woord op zijn telefoon. De imposter ziet alleen de categorie.','<div class="ip-mini"><span>Frikandel</span><span>Frikandel</span><span class="x">???</span><span>Frikandel</span><span>Frikandel</span></div>'],
        ['2',`${s.hr>1?'Twee rondjes hints':'Eén rondje hints'}`,'Om de beurt één woord als hint. Te duidelijk en de imposter weet het ook. Te vaag en jij lijkt zelf verdacht.','<div class="ip-mini b"><span>Vet</span><span>Saus</span><span class="x">Eh, lekker</span></div>'],
        ['3','Stemmen','Iedereen wijst op zijn telefoon de imposter aan. De meeste stemmen is gepakt. Bij gelijke stand ontsnapt hij.','<div class="ip-mini s"><i></i><i></i><i></i><i class="x"></i><i></i></div>']].map((c,i)=>`<section style="animation-delay:${.3+i*.45}s"><i>${c[0]}</i><h2>${c[1]}</h2><p>${c[2]}</p>${c[3]}</section>`).join('')}</div>
      <aside class="ip-pt0"><b>Punten</b>${pt.map(r=>`<div><span>${r[0]}</span><em>${r[1]}</em></div>`).join('')}<small>Gepakt? Dan mag de imposter nog één keer het woord raden uit acht mogelijkheden. Je eindplaats in dit spel levert 10, 8, 6, 5 of 4 WK-punten op.</small></aside></div>`},
    kaart(){const s=h.s;return hd()+`<div class="vlak ip ip-kaart">${top(0)}<h1>Bekijk je pas op je telefoon</h1><p class="ip-sub">Houd je scherm voor jezelf. Eén van jullie is de imposter.</p><div class="ip-passen">${s.pl.map((p,i)=>`<div class="ip-pas" data-ip="${p.id}" style="--k:${hex(p.c)};animation-delay:${i*.12}s"><div class="vel"><small>Paddock pass</small>${band(p)}<b>${esc(p.n)}</b><em></em></div></div>`).join('')}</div></div>`},
    hint(){const s=h.s,p=P(s,s.vol[s.b]);return kop('Imposter in de paddock',`Ronde ${s.n} van ${s.max}`)+`<div class="vlak ip ip-hint">${top(1)}<div class="ip-2">${bord(p.id,vorige())}
      <div class="ip-spot" style="--k:${hex(p.c)}"><small>Aan de beurt${s.hr>1?`, hintronde ${s.rnd}`:''}</small>${band(p)}<h1>${esc(p.n)}</h1><p>Zeg één woord als hint</p><div class="ip-klok"><i></i></div></div></div></div>`},
    stem(){const s=h.s;return hd()+`<div class="vlak ip ip-stem">${top(2)}<div class="ip-2">${bord(null,vorige())}
      <div class="ip-spot vr"><small>Overleg hardop, stem op je telefoon</small><h1>Wie is de imposter?</h1><div class="ip-tel"></div><div class="ip-wie5">${s.pl.map(p=>`<div data-sp="${p.id}">${band(p)}</div>`).join('')}</div><p class="ip-n"></p><div class="ip-klok"><i></i></div></div></div></div>`},
    onthul(){const s=h.s;return hd()+`<div class="vlak ip ip-ont">${top(3)}<h1 class="ip-kr">De stemmen zijn binnen</h1><p class="ip-ks">&nbsp;</p><div class="ip-verd">${s.vol.map(id=>{const p=P(s,id);return `<div class="ip-v" data-v="${id}" style="--k:${hex(p.c)}"><div class="stapel"></div><div class="kop2">${band(p)}<div class="lint"></div></div><b>${esc(p.n)}</b><u>0</u></div>`}).join('')}</div></div>`},
    gok(){const s=h.s,p=P(s,s.imp);return hd()+`<div class="vlak ip ip-gok">${top(3)}<div class="ip-2 om"><div class="ip-spot gp" style="--k:${hex(p.c)}"><small>Gepakt</small>${band(p)}<h1>${esc(p.n)}</h1><p class="ip-gt">Laatste kans: raad het geheime woord op je telefoon</p><div class="ip-tel"></div><div class="ip-klok"><i></i></div></div>
      <div class="ip-opt">${s.opts.map((o,i)=>`<div data-g="${i}" style="animation-delay:${.15+i*.09}s">${esc(o)}</div>`).join('')}</div></div></div>`},
    uit(){const s=h.s,p=P(s,s.imp),u=IMP.uitslag(s.gepakt,s.raadt);
      return hd()+`<div class="vlak ip ip-uit"><div class="ip-u1"><div class="ip-woord"><small>Het geheime woord</small><b class="${s.w.length>13?'lang':''}">${esc(s.w)}</b><em>${esc(s.cat)}</em></div>
      <div class="ip-dader ${s.gepakt?(s.raadt==='goed'?'half':'gp'):'ont'}" style="--k:${hex(p.c)}">${band(p)}<div><small>De imposter</small><b>${esc(p.n)}</b><em>${u}</em></div></div></div>
      <div class="ip-pt">${s.pl.map((q,i)=>`<div class="${q.id===s.imp?'im':''}" style="--k:${hex(q.c)};animation-delay:${.5+i*.18}s">${band(q)}<b>${esc(q.n)}</b><div class="wr">${(s.waarom[q.id]||[]).filter(w=>w[1]).map(w=>`<span>${w[0]} <u>+${w[1]}</u></span>`).join('')||'<span class="nul">Geen punten</span>'}</div><strong>+${s.win[q.id]||0}</strong><small>totaal ${s.tot_[q.id]||0}</small></div>`).join('')}</div>
      ${s.shot?`<p class="ip-shot">${s.gepakt&&s.raadt!=='goed'?`<b>${esc(p.n)}</b> is gepakt en neemt een lichte shot`:`<b>${esc(p.n)}</b> komt ermee weg en deelt een lichte shot uit`}</p>`:''}</div>`},
    eind(){const s=h.s;return kop('Imposter in de paddock','Einduitslag')+`<div class="vlak ip ip-eind"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="--k:${hex(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}${r.tb?`<small>${r.goed} keer goed gestemd${r.ont?', '+r.ont+' keer ontsnapt':''}</small>`:''}</b><span>${r.p}<small>${r.p===1?'punt':'punten'} in dit spel</small></span></div>`}).join('')}</div>
      <div class="ip-prijs">${(s.prijs||[]).map((a,i)=>{const p=P(s,a.id);return `<div style="--k:${hex(p.c)};animation-delay:${4+i*.5}s">${band(p)}<div><small>${a.t}</small><b>${esc(p.n)}</b><em>${a.sub}</em></div></div>`}).join('')}</div>
      ${typeof shotZin==='function'?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`}};
  /* tijdlijn van de onthulling: elke stap is opnieuw op te bouwen na verversen */
  const bouw=()=>{const s=h.s,tl=s.tl,kr=(t,sub='')=>{const a=$('.ip-kr'),b=$('.ip-ks');if(a){a.innerHTML=t;a.classList.remove('pof');void a.offsetWidth;a.classList.add('pof')}if(b)b.innerHTML=sub||'&nbsp;'},col=id=>$(`[data-v="${id}"]`);
    mijl=s.rev.map(([van,op],j)=>({t:tl.v0+j*tl.dv,f(vers){const c=col(op);if(!c)return;c.querySelector('.stapel').insertAdjacentHTML('beforeend',`<div class="mini" style="--k:${K(van)}">${band(P(s,van))}</div>`);c.querySelector('u').textContent=c.querySelectorAll('.mini').length;c.classList.add('raak');setTimeout(()=>c.classList.remove('raak'),500);kr(`${N(van)} stemt op <span style="color:${K(op)}">${N(op)}</span>`);vers&&ImpS('stemval')}}));
    mijl.push({t:tl.oo,f(vers){if(s.top){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.top));const c=col(s.top);c.classList.add('oo');c.querySelector('.lint').textContent='Onder onderzoek';kr(`Meeste stemmen: ${N(s.top)}`,'Is dit de imposter?');vers&&ImpS('onderzoek')}else{kr('Geen meerderheid',(s.tops||[]).length?`De stemmen staken tussen ${en(s.tops.map(N))}. De imposter ontsnapt.`:'Niemand heeft gestemd. De imposter ontsnapt.');vers&&ImpS('onschuldig')}}});
    mijl.push({t:tl.stp,f(vers){if(!s.top)return;const c=col(s.top);c.classList.remove('oo');if(s.gepakt){c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr('Gepakt!',`${N(s.imp)} is de imposter`);st.insertAdjacentHTML('beforeend','<div class="ip-flits"></div>');vers&&ImpS('gepakt')}else{c.classList.add('ons');c.querySelector('.lint').textContent='Onschuldig';kr('Mis!',`${N(s.top)} hoort gewoon bij het team`);vers&&ImpS('onschuldig')}}});
    if(tl.im!=null)mijl.push({t:tl.im,f(vers){$$('.ip-v').forEach(c=>c.classList.toggle('dof',c.dataset.v!==s.imp));const c=col(s.imp);c.classList.remove('dof');c.classList.add('imp');c.querySelector('.lint').textContent='Imposter';kr(`${N(s.imp)} is de imposter`,'En komt ermee weg');st.insertAdjacentHTML('beforeend','<div class="ip-flits r"></div>');vers&&ImpS('ontsnapt')}})};
  const klok=(n,duur)=>{const s=h.s,r=Math.max(0,s.tot-n),b=$('.ip-klok i');if(b)b.style.transform=`scaleX(${s.tot?Math.min(1,r/duur):0})`;return s.tot?Math.ceil(r/1000):0};
  return {V,
    teken(){stap=-1;pr=-1;op='';mijl=[];const s=h.s;if(s.ph==='onthul')bouw();if(s.ph==='hint')ImpS('beurt');if(s.ph==='uit')ImpS('uit');if(s.ph==='hint'||s.ph==='stem'){const v=vorige();if(v&&(s.hints[v[0]]||[])[v[1]])ImpS('hint')}this.bij()},
    bij(){const s=h.s;
      $$('[data-ip]').forEach(o=>{const n=s.in.includes(o.dataset.ip);if(n&&!o.classList.contains('ja'))ImpS('pas');o.classList.toggle('ja',n);o.querySelector('em').textContent=n?'Bekeken':'Nog niet bekeken'});
      $$('[data-sp]').forEach(o=>{const n=s.in.includes(o.dataset.sp);if(n&&!o.classList.contains('ja'))ImpS('stemin');o.classList.toggle('ja',n)});const q=$('.ip-n');if(q)q.textContent=`${s.in.length} van ${s.pl.length} hebben gestemd`;
      if(s.ph==='gok'&&s.gok&&op!==s.k){op=s.k;const o=$(`[data-g="${s.gok.i}"]`);o?.classList.add('kies');const t=$('.ip-gt');if(t)t.textContent=s.gok.i<0?'Te laat!':`${naam(s,s.imp)} kiest ${s.opts[s.gok.i]}`;ImpS('gokkies')}},
    lus(n){const s=h.s;
      if(s.ph==='hint'){const c=klok(n,IMP.hint);if(s.tot&&n>s.tot&&op!==s.k){op=s.k;$('.ip-spot')?.classList.add('op');const p=$('.ip-spot p');if(p)p.textContent='Tijd! Zeg je hint';ImpS('tijdop')}}
      if(s.ph==='stem'||(s.ph==='gok'&&!s.gok)){const c=klok(n,s.ph==='stem'?IMP.stem:IMP.gok),x=$('.ip-tel');if(x&&c!==pr){x.textContent=c;if(c<=5&&c>0&&pr>0)ImpS('tel');pr=c}}
      if(s.ph==='gok'&&s.gok){const e=n-s.gok.t,x=$('.ip-tel');if(x)x.textContent='';if(e>2200&&stap<1){stap=1;const vers=e<3600,t=$('.ip-gt');$$('[data-g]').forEach(o=>{const i=+o.dataset.g;o.classList.toggle('juist',i===s.gok.juist);o.classList.toggle('mis',i===s.gok.i&&!s.gok.goed);o.classList.toggle('dof',i!==s.gok.juist&&i!==s.gok.i)});
          if(t)t.textContent=s.gok.goed?'Goed geraden!':`Fout! Het woord was ${s.opts[s.gok.juist]}`;$('.ip-spot')?.classList.add(s.gok.goed?'goed':'fout');vers&&ImpS(s.gok.goed?'gokgoed':'gokfout')}}
      if(s.ph==='onthul'&&mijl.length){const e=n-s.t0;let i=-1;while(i+1<mijl.length&&e>=mijl[i+1].t)i++;for(let j=stap+1;j<=i;j++)mijl[j].f(j===i&&e-mijl[j].t<1500);if(i>stap)stap=i}}}}

/* ---------- telefoon ---------- */
function ImpTel(h){const {root,net}=h;let dicht=0,open=0;
  const geh=k=>{try{return JSON.parse(sessionStorage.getItem('imp:'+k))}catch{return null}},onth=(k,v)=>{try{sessionStorage.setItem('imp:'+k,JSON.stringify(v))}catch{}};
  const priv=()=>{const s=h.s,p=h.priv;return p&&(p.r?p.r===s.rid:true)?p:null};
  /* de pas ziet er voor iedereen hetzelfde uit: zelfde kleur, zelfde opbouw, alleen de tekst verschilt */
  const pas=(klein)=>`<button class="ip-pk${klein?' klein':''}" data-impk><span class="voor"><i></i><b>${klein?'Houd ingedrukt om je pas te zien':'Houd ingedrukt'}</b>${klein?'':'<small>Laat niemand meekijken</small>'}</span><span class="achter"></span></button>`;
  const lijst=()=>{const s=h.s;return `<div class="ip-hl">${s.vol.map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).map(t=>t===''?'<i>hardop</i>':`<b>${esc(t)}</b>`);return `<div class="${s.ph==='hint'&&s.vol[s.b]===id?'nu':''}" style="--k:${hex(p.c)}">${band(p)}<span>${esc(p.n)}</span><em>${hh.join('')||'<i>nog geen hint</i>'}</em></div>`}).join('')}</div>`};
  const V={
    kaart(){const s=h.s,w=h.wie;if(!priv())return h.wacht('Je pas komt eraan');const al=s.in.includes(w),gez=geh(s.rid+'z');return `<h2>Jouw paddock pass</h2><p>Categorie: <b style="color:#fff">${esc(s.cat)}</b></p>${pas()}<button class="hfd" data-imp="gezien" ${al||!gez?'disabled':''}>${al?'Wachten op de rest':'Ik heb gekeken'}</button>`},
    hint(){const s=h.s,w=h.wie,nu=s.vol[s.b]===w,m=h.msg;return nu?`<div class="ip-jij"><small>${s.hr>1?`Hintronde ${s.rnd}`:'Hints'}</small><b>Jij bent aan de beurt</b></div><p>Zeg één woord hardop en typ het hier, dan komt het op de tv.</p>${m&&m.k===s.k&&m.m==='woord'?'<p class="ip-fout">Dat is het geheime woord zelf. Kies een hint.</p>':''}<input class="ip-in" maxlength="22" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Jouw hint" aria-label="Jouw hint"><button class="hfd" data-imp="hint">Verstuur mijn hint</button><button class="kn ip-stil" data-imp="stil">Ik heb hem alleen hardop gezegd</button>${pas(1)}`
      :`<h2>${esc(naam(s,s.vol[s.b]))} geeft een hint</h2>${lijst()}${pas(1)}`},
    stem(){const s=h.s,w=h.wie,mijn=(h.lok[s.k]||geh(s.k)||{}).o;return `<div class="tijd"><i></i></div><h2>Wie is de imposter?</h2>${s.vol.filter(id=>id!==w).map(id=>{const p=P(s,id),hh=(s.hints[id]||[]).filter(Boolean);return `<button class="kn ip-sk ${mijn===id?'aan':''}" data-imp="stem" data-wie="${id}" style="--k:${hex(p.c)}">${band(p)}<span>${esc(p.n)}<small>${hh.length?esc(hh.join(' · ')):'alleen hardop'}</small></span></button>`}).join('')}<p>${mijn?'Je stem staat. Wisselen kan tot iedereen heeft gestemd.':'Tik op een naam.'}</p>${pas(1)}`},
    onthul(){return h.wacht('Kijk op de tv','De stemmen worden geteld')},
    gok(){const s=h.s,w=h.wie;if(s.imp!==w)return h.wacht(`${naam(s,s.imp)} raadt het woord`,'Niets verklappen');if(s.gok)return h.wacht(s.gok.i<0?'Te laat':'Je gok is binnen','Kijk op de tv');const k=geh(s.k+'g');
      return `<div class="tijd"><i></i></div><h2>Gepakt. Raad het woord</h2><p>Goed geraden levert je nog 2 punten op.</p><div class="ip-g8">${s.opts.map((o,i)=>`<button data-imp="kies" data-i="${i}" class="${k===i?'aan':''}">${esc(o)}</button>`).join('')}</div><button class="hfd" data-imp="gok" ${k==null?'disabled':''}>${k==null?'Kies een woord':'Dit is mijn gok'}</button>`},
    uit(){const s=h.s,w=h.wie,n=s.win[w]||0,ik=s.imp===w;return `<div class="mid">${band(h.mij())}<h2>${n?`+${n} ${n===1?'punt':'punten'}`:'Geen punten'}</h2><p>${(s.waarom[w]||[]).map((x,i)=>esc(i?x[0].toLowerCase():x[0])).join(' en ')}</p><p>Het woord was <b style="color:#fff">${esc(s.w)}</b>. ${ik?'Jij was de imposter.':`${esc(naam(s,s.imp))} was de imposter.`}</p>${s.shot&&ik?`<p class="ip-fout">${s.gepakt&&s.raadt!=='goed'?'Neem een lichte shot':'Deel een lichte shot uit'}</p>`:''}</div>`}};
  const sluit=()=>{clearTimeout(dicht);root.querySelectorAll('[data-impk].open').forEach(c=>c.classList.remove('open'))};
  root.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-impk]'),p=priv(),s=h.s;if(!c||!p||!s)return;e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}clearTimeout(dicht);open=Date.now();
    c.querySelector('.achter').innerHTML=p.imp?`<small>Jij bent</small><b>De imposter</b><em>Categorie: ${esc(p.cat)}</em>`:`<small>Het geheime woord</small><b>${esc(p.w)}</b><em>Categorie: ${esc(p.cat)}</em>`;c.classList.add('open');
    if(s.ph==='kaart'){onth(s.rid+'z',1);const z=root.querySelector('[data-imp=gezien]');if(z&&!s.in.includes(h.wie))z.disabled=false}});
  /* loslaten sluit de pas. Een korte tik laat hem twee tellen open, voor telefoons waar vasthouden niet lekker werkt */
  ['pointerup','pointercancel','lostpointercapture'].forEach(x=>root.addEventListener(x,()=>{if(!root.querySelector('[data-impk].open'))return;const d=Date.now()-open;clearTimeout(dicht);if(d<350)dicht=setTimeout(sluit,2200);else sluit()}));
  document.addEventListener('visibilitychange',sluit);
  root.addEventListener('click',e=>{const b=e.target.closest('[data-imp]'),s=h.s;if(!b||b.disabled||!s)return;const a=b.dataset.imp;
    if(a==='gezien'){b.disabled=true;b.textContent='Wachten op de rest';h.stuur({gezien:1})}
    else if(a==='hint'||a==='stil'){const t=a==='hint'?IMP.schoon(root.querySelector('.ip-in')?.value):'';if(a==='hint'&&!t){root.querySelector('.ip-in')?.focus();return}root.querySelectorAll('[data-imp=hint],[data-imp=stil]').forEach(x=>x.disabled=true);h.stuur({hint:t})}
    else if(a==='stem'){onth(s.k,{o:b.dataset.wie});h.stuur({o:b.dataset.wie});h.teken()}
    else if(a==='kies'){onth(s.k+'g',+b.dataset.i);h.teken()}
    else if(a==='gok'){const i=geh(s.k+'g');if(i==null)return;b.disabled=true;h.stuur({gok:i})}});
  root.addEventListener('keydown',e=>{if(e.target.classList?.contains('ip-in')&&e.key==='Enter'){e.preventDefault();root.querySelector('[data-imp=hint]')?.click()}});
  return {V}}

/* ---------- bediening van Ivo ---------- */
function ImpBaas(s,{v,net}){const N=id=>esc(naam(s,id)),niet=()=>s.pl.filter(p=>!s.in.includes(p.id)).map(p=>esc(p.n)),k2=(t,o)=>`<button class="kn" data-a="verder" data-o='${o}'>${t}</button>`,over=k2('Deze ronde opnieuw, met een nieuw woord','{"opnieuw":1}');
  switch(s.ph){
    case 'uitleg':return `<h3>Hoeveel rondjes hints per ronde?</h3><div class="chips">${[1,2].map(n=>`<button data-a="verder" data-o='{"hr":${n}}' class="${s.hr===n?'aan':''}">${n===1?'1 rondje':'2 rondjes'}</button>`).join('')}</div><p>${s.max} rondes van ongeveer ${s.hr>1?'vier en een halve':'drie'} minuut.</p>${v('Begin ronde 1','{"begin":1}')}`;
    case 'kaart':return `<p>${s.in.length} van ${s.pl.length} hebben hun pas bekeken.${niet().length&&s.in.length?` Nog niet: ${en(niet())}.`:''}</p>${v('Begin met de hints')}${over}`;
    case 'hint':return `<p><b>${N(s.vol[s.b])}</b> is aan de beurt${s.hr>1?`, hintronde ${s.rnd} van ${s.hr}`:''}. Het gaat vanzelf verder als hij zijn hint verstuurt.</p>${v('Volgende speler')}${over}`;
    case 'stem':return `<p>${s.in.length} van ${s.pl.length} hebben gestemd.${niet().length&&s.in.length?` Nog niet: ${en(niet())}.`:''}</p>${v('Sluit het stemmen')}${over}`;
    case 'onthul':return `<p>De onthulling loopt op tv en gaat vanzelf verder.</p>${k2('Sla de onthulling over','{}')}`;
    case 'gok':return s.gok?'<p>De gok staat op tv.</p>'+k2('Meteen naar de punten','{}'):`<p><b>${N(s.imp)}</b> raadt het woord op zijn telefoon.</p>${k2('Niet langer wachten','{}')}`;
    case 'uit':return `<p>Het woord was <b>${esc(s.w)}</b>. ${N(s.imp)} was de imposter: ${IMP.uitslag(s.gepakt,s.raadt).toLowerCase()}.</p>${s.shot?`<p><b>${s.gepakt&&s.raadt!=='goed'?`${N(s.imp)} neemt een lichte shot`:`${N(s.imp)} deelt een lichte shot uit`}</b></p>`:''}${v(s.n>=s.max?'Toon de einduitslag':`Start ronde ${s.n+1}`)}`}
  return ''}

/* ---------- nagebootste medespelers, alleen voor de proefversie en de tests ---------- */
function ImpBots(net,wieNiet,H={}){let s=null,x=null,k='';const r=(a,b)=>a+Math.random()*(b-a),kies=l=>l[Math.floor(Math.random()*l.length)];
  const zend=(p,v,ms)=>{const kk=s.k;setTimeout(()=>{if(s.k===kk&&wieNiet()!==p)net.set('in/'+p,JSON.stringify({k:kk,id:uid(),v:typeof v==='function'?v():v}))},ms)};
  net.on('x',v=>{x=parse(v)});
  net.on('s',v=>{const n=parse(v);if(!n)return;const nk=n.k!==k;s=n;if(!nk||s.g!=='imp')return;k=n.k;
    s.pl.forEach(p=>{const me=p.id;
      if(s.ph==='kaart')zend(me,{gezien:1},r(1500,4500));
      else if(s.ph==='hint'&&s.vol[s.b]===me)zend(me,()=>{const al=Object.values(s.hints).flat().map(norm),echt=x&&x.imp!==me&&H.w?.[x.w],alg=H.c?.[s.cat]||[],l=[...(echt||[]),...alg].filter(t=>!al.includes(norm(t)));return {hint:x&&x.imp===me?kies(alg.filter(t=>!al.includes(norm(t))))||'':(echt?l[0]:kies(l))||''}},r(2600,4800));
      else if(s.ph==='stem')zend(me,()=>{const l=s.pl.filter(q=>q.id!==me).map(q=>q.id);return {o:x&&x.imp!==me&&Math.random()<.6?x.imp:kies(l)}},r(5000,11000));
      else if(s.ph==='gok'&&x&&x.imp===me)zend(me,()=>({gok:Math.random()<.5?s.opts.indexOf(x.w):Math.floor(Math.random()*s.opts.length)}),r(4000,7000))})})}

/* ---------- tekeningen en teksten ---------- */
let bandN=0;
const band=p=>{const c=p.hex||hex(p.c),n='b'+(++bandN);return `<svg class="band" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${n}a" d="M21 100a79 79 0 0 1 158 0"/><path id="${n}b" d="M12 100a88 88 0 0 0 176 0"/><clipPath id="${n}c"><circle cx="100" cy="100" r="61"/></clipPath></defs><circle cx="100" cy="100" r="99" fill="#111114"/><circle cx="100" cy="100" r="93" fill="none" stroke="#26262c" stroke-width="3"/>
<path d="M173.3 61A83 83 0 0 1 141.5 171.900M58.500 171.900A83 83 0 0 1 26.700 61" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><text fill="${c}" font-size="19" font-weight="900" letter-spacing="1.5"><textPath href="#${n}a" startOffset="50%" text-anchor="middle">OUD &amp; NIEUW</textPath></text><text fill="${c}" font-size="19" font-weight="900" letter-spacing="3"><textPath href="#${n}b" startOffset="50%" text-anchor="middle">2027</textPath></text>
<circle cx="100" cy="100" r="66" fill="#c9ced6"/><g clip-path="url(#${n}c)"><circle cx="100" cy="100" r="62" fill="#4b5262"/><path d="M56 128C48 72 80 52 106 54C137 56 150 84 146 112L142 133Q118 144 80 141Z" fill="${c}"/><path d="M97 85Q127 81 146 94L147 115Q123 121 100 115Q91 100 97 85Z" fill="#14161c"/><path d="M104 91Q123 88 138 96L137 101Q121 94 104 98Z" fill="#fff7"/></g></svg>`};
const VORM=[['#d31a22','<path d="M20 4L37 35H3Z"/>'],['#1464d8','<path d="M20 2L38 20L20 38L2 20Z"/>'],['#a87400','<circle cx="20" cy="20" r="17"/>'],['#17803a','<path d="M4 4H36V36H4Z"/>']];
const vorm=i=>`<svg class="vorm" viewBox="0 0 40 40" fill="#fff">${VORM[i][1]}</svg>`;
const REGELS={
  klap:s=>[['Vijf auto\'s op een recht stuk, met banden die steeds kleiner worden','Druk op BOX BOX op je telefoon voordat de band klapt','Wie het dichtst voor de klap binnenkomt, wint de race','Te laat is verloren, en dus zelf een lichte shot','De klok op tv verdwijnt na tien seconden'],['<b>Shots uitdelen</b>','P1: 1 middel, in race 3 een zware','P2: 2 lichte, mag ook allebei aan één persoon','P3: 1 lichte','<b>Punten per race</b>','5, 4, 3, 2 en 1. Te laat is 0']],
  dummy:s=>[['Je krijgt een rare vraag over iets dat echt gebeurd is','Typ op je telefoon een nepantwoord dat echt lijkt','Alle antwoorden komen door elkaar op tv, het echte ook','Kies wat volgens jou waar is'],['<b>Punten</b>','2 als je het echte antwoord kiest','1 voor iedereen die in jouw antwoord trapt']],
  imp:s=>[['Iedereen krijgt hetzelfde geheime woord, behalve de imposter','Geef om de beurt één hint, twee rondes lang','Te duidelijk? Dan weet de imposter het woord ook','Stem daarna op je telefoon wie de imposter is'],['<b>Imposter gepakt</b>','De rest krijgt 2 punten. Raadt de imposter het woord, dan is het 2 voor de imposter en 1 voor de rest','<b>Imposter ontsnapt</b>','3 punten voor de imposter, 1 voor wie goed stemde']],
  quiz:s=>[['De vraag staat op tv, je antwoord geef je op je telefoon','Snel en goed levert de meeste punten op','Fout of te laat is nul punten','Elke vijfde vraag telt dubbel'],['<b>Punten</b>','500 tot 1000 per goed antwoord, hoe sneller hoe meer']]};
const SHOT={dummy:[['1 middel shot','1 lichte shot'],'1 middel shot of 1 strafpunt'],quiz:[['1 zware shot','1 middel shot','1 lichte shot'],'1 middel shot of 1 strafpunt']};SHOT.imp=SHOT.dummy;
/* wie deelt uit na de einduitslag: [{ids,t}]. Gedeelde plek: allebei. De laatste kiest alleen als hij zelf niets uitdeelt. */
const shots=s=>{const R=SHOT[s.g];if(!R||!s.lijst)return [];const [g,k]=R,uit=[],bij=n=>s.lijst.filter(r=>r.pl===n).map(r=>r.id);
  const m=Math.max(...s.lijst.map(r=>r.pl));g.forEach((w,i)=>{const ids=i+1<m||m<2?bij(i+1):[];if(ids.length)uit.push({ids,t:(ids.length>1?'geven elk ':'geeft ')+w})});
  if(m>1){const ids=bij(m);uit.push({ids,t:(ids.length>1?'kiezen elk: ':'kiest: ')+k})}return uit};
const shotZin=(s,b=x=>x)=>shots(s).map(r=>b(esc(en(r.ids.map(i=>naam(s,i)))))+' '+r.t+'.').join(' ');
const PUNT=[5,4,3,2,1];
const naam=(s,id)=>s.pl.find(p=>p.id===id)?.n||'?',P=(s,id)=>s.pl.find(p=>p.id===id);
const en=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' en '+l[l.length-1];


/* ---------- geluid ---------- */
const Snd={c:null,start(){try{this.c=this.c||new (window.AudioContext||window.webkitAudioContext)();this.c.resume()}catch{}},
  t(f,d=.2,ty='square',v=.12,w=0,f2){const c=this.c;if(!c)return;const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+w;o.type=ty;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(c.destination);o.start(s);o.stop(s+d+.02)},
  ruis(d,v,f){const c=this.c;if(!c)return;const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2;const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(c.destination);s.start()},
  goed(){this.t(660,.14,'triangle',.25);this.t(990,.3,'triangle',.25,.13)},klap(){this.ruis(1.4,1.1,900);this.t(110,.7,'sawtooth',.3,0,38)},fan(){[523,659,784,1047].forEach((f,i)=>this.t(f,i===3?.8:.18,'triangle',.25,i*.17))},tik(){this.t(900,.05,'square',.05)},
  motor(aan,p=0){const c=this.c;if(!c)return;if(aan&&!this.m){const o=[1,1.5,.5].map(h=>{const x=c.createOscillator();x.type='sawtooth';x.frequency.value=180*h;x.h=h;return x}),f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=1100;g.gain.value=.05;o.forEach(x=>{x.connect(f);x.start()});f.connect(g).connect(c.destination);this.m={o,g}}
    if(this.m&&aan)this.m.o.forEach(x=>x.frequency.setTargetAtTime((170+p*150+18*Math.sin(c.currentTime*3))*x.h,c.currentTime,.1));if(!aan&&this.m){const m=this.m;this.m=null;m.g.gain.setTargetAtTime(0,c.currentTime,.25);m.o.forEach(x=>x.stop(c.currentTime+1.5))}}};

/* ---------- tv-scherm ---------- */
function TV(el,net,{inhoud,url='',qr='',q=1,motor}={}){
  el.innerHTML='<div class="tvw"><div class="st"></div></div>';const w=el.firstChild,st=w.firstChild,M=motor||Motor(net,inhoud);let s=null,k='',aan={},d3=null,cv=null,klapte='',lamp=-1,pr=-1,raf,laatst=0,stop=false;
  const $=x=>st.querySelector(x),$$=x=>[...st.querySelectorAll(x)];
  const past=()=>{const f=Math.min(w.clientWidth/1920,w.clientHeight/1080)||.01;st.style.transform=`translate(${(w.clientWidth-1920*f)/2}px,${(w.clientHeight-1080*f)/2}px) scale(${f})`};new ResizeObserver(past).observe(w);past();
  const kop=(t,sub='')=>`<header class="kop"><b>${esc(t)}</b>${sub?`<span>${esc(sub)}</span>`:''}<i></i></header>`;
  const voet=(tel=true)=>`<div class="voet">${s.pl.map(p=>`<div class="p" data-p="${p.id}">${band(p)}<span>${esc(p.n)}</span></div>`).join('')}${tel?'<div class="tel"></div>':''}</div>${tel?'<div class="balk"></div>':''}`;
  const tussen=(win,extra)=>`<div class="voet">${[...s.pl].map(p=>`<div class="p ja">${band(p)}<span>${esc(p.n)}<br><em>${win?.[p.id]?'+'+win[p.id]:'0'}</em>${extra?'':` <small>totaal ${s.tot_[p.id]||0}</small>`}</span></div>`).join('')}</div>`;
  const IT=ImpTV({get s(){return s},st,$,$$,kop,net});
  const QT=typeof QuizTV==='function'&&QuizTV({st,$,$$,net,inhoud,kop,get s(){return s}}),qz=()=>QT&&s.g==='quiz';
  const BT=BLUF.tv({el:st,get s(){return s},net,kop});
  const V={
    lobby:()=>kop('Grand Prix van Oud & Nieuw','Coureurs melden zich')+`<div class="vlak lob" style="height:988px"><div><h1>Welkom bij de laatste race van 2026</h1><p class="on">Scan de code met je telefoon. Kies je naam en dezelfde kleur als op het scorebord.</p></div><div class="qr">${qr}${esc(url.replace(/^https?:\/\//,''))}</div><div class="rij5">${s.pl.map(p=>`<div data-on="${p.id}">${band(p)}${esc(p.n)}<small></small></div>`).join('')}</div></div>`,
    uitleg:()=>{if(s.g==='dummy'&&!s.kort)return BT.uitleg(s);if(s.g==='imp'&&!s.kort)return IT.V.uitleg();const [r,z]=REGELS[s.g](s);if(s.kort)return kop('Volgende spel')+`<div class="vlak midden"><h1 style="font-size:150px">${SPEL[s.g]}</h1><p>Pak je telefoon erbij. We beginnen zo.</p></div>`;return kop('Volgende spel')+`<div class="vlak uitleg"><h1>${SPEL[s.g]}</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.35}s">${esc(x)}</li>`).join('')}</ol><aside>${z.map(x=>`<div>${x}</div>`).join('')}</aside></div>`},
    rij:()=>kop('Klapband',`Race ${s.n}`)+`<div class="lampen">${'<i></i>'.repeat(5)}</div><div class="klok"></div><div class="hud">${s.pl.map(p=>`<div class="hk" data-h="${p.id}" style="--k:${hex(p.c)}"><div class="bw">${band(p)}</div><div>${esc(p.n)}<small>rijdt door</small></div></div>`).join('')}</div>`,
    uitslag:()=>kop('Klapband',`Uitslag race ${s.n}`)+`<div class="uitsl"><div class="tab">${s.res.map((r,i)=>{const p=P(s,r.id);return `<div class="${r.ok?'':'mis'}" style="--k:${hex(p.c)};animation-delay:${(s.res.length-i)*.35}s"><i>${r.ok?r.pl:'✕'}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.ok?komma(r.d)+'<small>seconden voor de klap</small>':r.t==null?'geklapt<small>niet gedrukt</small>':komma(-r.d)+'<small>seconden te laat</small>'}</span><u>+${r.p}</u></div>`}).join('')}</div><div class="zij"><h2>De band klapte na ${komma(s.T,1)} seconden</h2><div class="gf"></div></div></div>`,
    typ:()=>BT.typ(s),
    kies:()=>BT.kies(s),
    onthul:()=>s.g==='dummy'?BT.onthul(s)
      :IT.V.onthul(),
    kaart:()=>IT.V.kaart(),hint:()=>IT.V.hint(),stem:()=>IT.V.stem(),gok:()=>IT.V.gok(),uit:()=>IT.V.uit(),
    vraag:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts" style="visibility:hidden">${s.opts.map((o,i)=>`<div data-i="${i}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span></div>`).join('')}</div>${voet()}</div>`,
    goed:()=>kop('Pubquiz',`Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}`)+`<div class="vlak vraag"><h2>${esc(s.q)}</h2><div class="opts">${s.opts.map((o,i)=>`<div class="${i===s.goed?'goed':'dof'}" style="--q:${VORM[i][0]}">${vorm(i)}<span>${esc(o)}</span><div class="wie">${s.pl.filter(p=>s.ant[p.id]===i).map(band).join('')}</div></div>`).join('')}</div>${tussen(s.win)}</div>`,
    eind:()=>s.g==='dummy'?BT.eind(s):s.g==='imp'?IT.V.eind():kop(SPEL[s.g],'Einduitslag')+`<div class="vlak"><div class="tab pod">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div style="--k:${hex(p.c)};animation-delay:${(s.lijst.length-i)*.7}s"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>${s.g==='klap'?'racepunten':s.g==='quiz'?'quizpunten':r.p===1?'punt in dit spel':'punten in dit spel'}${r.b?', '+esc(r.b):''}</small></span></div>`}).join('')}</div>${SHOT[s.g]?`<p class="shots" style="animation:in .6s ${(s.lijst.length+1.4)*.7}s both">${shotZin(s,x=>'<b>'+x+'</b>')}</p>`:''}</div>`};
  const vullen=()=>{const o=$('.gf');if(!o)return;const mis=s.res.filter(r=>!r.ok).map(r=>naam(s,r.id));o.className='gf zij';o.innerHTML=s.res.filter(r=>r.geef).map(r=>{const t=s.geef[r.id];return `<p><b>${esc(naam(s,r.id))}</b> ${t?.length?(u=>u.length>1?`geeft <b>${esc(en(u.map(i=>naam(s,i))))}</b> elk ${esc('1 '+r.geef.w.replace(/shots$/,'shot'))}`:`geeft ${esc(t.length+' '+(t.length>1?r.geef.w:r.geef.w.replace(/shots$/,'shot')))} aan <b>${esc(naam(s,u[0]))}</b>`)([...new Set(t)]):`mag ${r.geef.n} ${r.geef.w} uitdelen`}</p>`}).join('')+(mis.length?`<p class="drink"><b>${esc(en(mis))}</b> ${mis.length>1?'waren':'was'} te laat en ${mis.length>1?'nemen allemaal':'neemt'} een lichte shot</p>`:'')};
  const bij=()=>{if(s.g==='dummy')BT.bij();if(qz())return QT.bij();$$('.voet [data-p]').forEach(o=>{const n=s.in.includes(o.dataset.p);if(n&&!o.classList.contains('ja'))Snd.tik();o.classList.toggle('ja',n)});
    $$('[data-on]').forEach(o=>{const a=!!aan[o.dataset.on];o.className=a?'aan':'uit';o.querySelector('small').textContent=a?'verbonden':'nog niet verbonden'});
    if(s.ph==='uitslag')vullen();
    if(s.ph==='rij'){s.pl.forEach(p=>{const o=$(`[data-h="${p.id}"]`);if(!o)return;const b=s.in.includes(p.id),x=s.te?.includes(p.id);if(b&&!o.classList.contains('box')){o.classList.add('box');o.querySelector('small').textContent='in de pits';Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14);d3?.naarBox(p.id)}
        if(x&&!o.classList.contains('knal')){o.classList.add('knal');o.querySelector('small').textContent='band geklapt';d3?.klap(p.id)}});
      if(s.te&&klapte!==s.k){klapte=s.k;Snd.motor(false);Snd.klap();const g=document.createElement('div');g.className='groot';g.textContent=s.te.length?'KLAP!':'Iedereen op tijd';if(!s.te.length)g.style.fontSize='170px';st.append(g)}}
    if(s.g==='imp')IT.bij()};
  const teken=()=>{lamp=-1;pr=-1;Snd.motor(false);const kl=s.g==='klap'&&s.ph==='rij';if(cv&&!kl)cv.remove();[...st.children].forEach(c=>c!==cv&&c.remove());
    if(kl){if(!d3&&d3!==false&&window.Klap3D){try{cv=document.createElement('canvas');cv.className='d3';d3=new Klap3D(cv,q);d3.size(1920,1080)}catch(e){d3=false;cv=null}}
      if(d3){st.prepend(cv);d3.spelers(s.pl.map(p=>({...p,hex:hex(p.c)})));d3.begin(s)}}
    st.insertAdjacentHTML('beforeend',qz()?QT.html():(V[s.ph]||V.lobby)());if(s.g==='imp')IT.teken();bij();if(!qz()){if(s.ph==='eind'&&s.g!=='dummy')setTimeout(()=>Snd.fan(),s.lijst.length*700);if(s.ph==='uitslag'||s.ph==='goed')Snd.goed()}stap=-1};
  let stap=-1;
  const lus=t=>{if(stop)return;raf=requestAnimationFrame(lus);const dt=(t-laatst)/1000||.016;laatst=t;if(!s)return;const n=net.now();
    if(qz())return QT.lus(n,dt);
    if(s.ph==='rij'){let e=n-s.t0;const T=M.x?.T||s.T||(s.doel||90)*1000;let p=Math.max(0,e/T);if(s.snel){const u=Math.min(1,(n-s.snel)/3500),b=(s.snel-s.t0)/T;p=b+(1-b)*u;e=p*T}if(s.te)p=1;
      const l=Math.max(0,Math.min(5,Math.floor((e+6000)/1000)));if(e<0&&l!==lamp){lamp=l;$$('.lampen i').forEach((o,i)=>o.classList.toggle('aan',i<l));if(l)Snd.t(392,.25)}if(e>=0&&lamp!==9){lamp=9;$$('.lampen i').forEach(o=>o.classList.remove('aan'));$('.lampen').style.opacity=0;Snd.t(784,.8)}
      const m=klapMaat2(p,s.zaad)/1.4;$$('.hk .band').forEach(o=>o.style.transform=`scale(${m})`);
      const k=$('.klok');if(k)k.innerHTML=(s.snel||s.te)?`${komma(Math.min(e,T),1)}<small>iedereen binnen</small>`.replace(s.te&&s.te.length?/iedereen binnen/:/^$/,'band geklapt'):e<0?`${s.doel?mmss(s.doel):'?'}<small>${s.doel?'dan klapt de band':'geheim moment'}</small>`:e<10000?`${komma(e,1)}<small>${s.doel?'klapt op '+mmss(s.doel):'geheim moment'}</small>`:`${s.doel?mmss(s.doel):'?'}<small>klok uit, voel het zelf</small>`;
      if(e>0&&!s.te)Snd.motor(true,p);if(d3)d3.teken(dt,s.te?1e5:e,p)}
    if(s.tot){const r=Math.max(0,s.tot-n),q=s.ph==='vraag'?s.sec*1000:s.ph==='typ'||s.ph==='stem'?75000:45000,x=$('.tel'),b=$('.balk');const v=s.ph==='vraag'?Math.max(0,s.t0+q-n):r;if(b)b.style.transform=`scaleX(${Math.min(1,v/q)})`;const c=Math.ceil(v/1000);if(x&&c!==pr){x.textContent=Math.min(c,q/1000);if(c<=5&&c>0&&pr>0)Snd.t(440,.12);pr=c}}
    if(s.ph==='vraag'){const o=$('.opts');if(o&&n>=s.t0&&o.style.visibility){o.style.visibility='';Snd.t(880,.2)}}
    if(s.g==='dummy')BT.lus(n);
    if(s.g==='imp')IT.lus(n)};
  net.on('s',v=>{const n=parse(v);if(!n)return;const oud=s;s=n;if(n.k!==k||(oud&&JSON.stringify(oud.pl)!==JSON.stringify(n.pl))){k=n.k;teken()}else bij()});
  net.on('aan',v=>{aan=v||{};s&&bij()});raf=requestAnimationFrame(lus);
  M.over=()=>{stop=true;Snd.motor(false);el.innerHTML='<div class="tel1"><div class="tm"><div class="mid"><h2>Het tv-scherm is op een ander apparaat geopend</h2><p>Ververs deze pagina om het hierheen terug te halen.</p></div></div></div>'};
  return {M,get d3(){return d3}}}
const klapMaat2=(p,z)=>window.klapMaat?window.klapMaat(p,z||1):1.32-.8*p;

/* ---------- telefoon ---------- */
function Telefoon(el,net,{pid=null,vast=false}={}){
  let s=null,k='',priv=null,msg=null,wie=pid,aan={},st='online',lok={},gekozen=[],timer;const ls={get(){try{return vast?null:localStorage.getItem('gp:wie')}catch{return null}},set(v){try{!vast&&(v?localStorage.setItem('gp:wie',v):localStorage.removeItem('gp:wie'))}catch{}}};
  if(!wie)wie=ls.get();const inst=uid();
  el.innerHTML='<div class="tel1"><div class="th"></div><div class="tm"></div><div class="weg" hidden>Verbinding kwijt, even geduld</div></div>';const root=el.firstChild,th=root.querySelector('.th'),tm=root.querySelector('.tm'),$=x=>root.querySelector(x);
  const stuur=v=>{lok[s.k]=v;net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v}));tril()};
  const tril=()=>{try{navigator.vibrate?.(40)}catch{}};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o}));
  const mij=()=>P(s,wie),kleur=()=>{const p=mij();root.style.setProperty('--k',hex(p.c));root.style.setProperty('--kt',licht(p.c)?'#111':'#fff')};
  const kies=id=>{wie=id;ls.set(id);net.aanwezig('aan/'+id);privaat();teken()};
  let l1,l2;const privaat=()=>{l1?.();l2?.();l1=net.on('priv/'+wie,v=>{priv=parse(v);if(s?.ph==='kaart')teken()});l2=net.on('msg/'+wie,v=>{msg=parse(v);if(s&&msg?.k===s.k)teken()})};
  const QF=typeof QuizTel==='function'&&QuizTel({root,tm,net,stuur:v=>stuur(v),get lok(){return lok},get wie(){return wie}});
  const wacht=(t,sub='')=>`<div class="mid">${band(mij())}<h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`;
  const IP=ImpTel({get s(){return s},get wie(){return wie},get priv(){return priv},get msg(){return msg},get lok(){return lok},stuur:x=>stuur(x),net,root,mij:()=>mij(),wacht:(a,b)=>wacht(a,b),teken:()=>teken()});
  const BL=BLUF.tel({el:root,get s(){return s},get wie(){return wie},get msg(){return msg},net,herteken:()=>teken()});
  const V={
    lobby:()=>`<h2>Welkom, ${esc(mij().n)}</h2><p>Kies dezelfde kleur als op het scorebord. Grijs gemaakte kleuren zijn al bezet.</p><div class="kl">${COLORS.map(c=>`<button data-c="${c[0]}" aria-label="${c[1]}" style="background:${c[2]}" class="${mij().c===c[0]?'aan':''}" ${s.pl.some(p=>p.id!==wie&&p.c===c[0])?'disabled':''}></button>`).join('')}</div><p>Laat deze pagina openstaan. Het eerste spel verschijnt hier vanzelf.</p>${vast?'':'<button class="kn" data-a="wissel">Ik ben iemand anders</button>'}`,
    uitleg:()=>s.g==='dummy'&&!s.kort?BL.uitleg():wacht(SPEL[s.g],s.kort?'We beginnen zo':'Kijk op de tv voor de spelregels'),
    rij:()=>{if(lok[s.k]?.box)return s.te?wacht(s.te.includes(wie)?'Te laat, je band is geklapt':'Op tijd binnen','Kijk op de tv voor de uitslag'):wacht('Je staat in de pits','Wachten tot de band klapt');if(s.te)return wacht('Te laat, je band is geklapt','Kijk op de tv');
      return net.now()<s.t0?`<div class="mid"><h2>${s.doel?`De band klapt na ${mmss(s.doel)}`:'De band klapt op een geheim moment'}</h2><div class="tl">${'<i></i>'.repeat(5)}</div><p>De knop verschijnt als de lampen uitgaan</p></div>`:'<button class="boxb" data-box>BOX<br>BOX<small>Druk vlak voordat de band klapt.<br>Je kunt maar één keer drukken.</small></button>'},
    uitslag:()=>{const r=s.res.find(q=>q.id===wie);if(!r?.geef)return wacht(r?.ok?`Je bent ${r.pl}e`:'Te laat, neem een lichte shot',r?.ok&&r.d!=null?`${komma(r.d)} seconden voor de klap`:'');if(s.geef[wie]){const u=[...new Set(s.geef[wie])];return wacht('Uitgedeeld',(u.length<s.geef[wie].length?'Allebei aan ':'Aan ')+en(u.map(i=>naam(s,i))))}
      const n=r.geef.n,tel=id=>gekozen.filter(x=>x===id).length;
      return `<h2>Je bent ${r.pl}e. Deel ${n} ${r.geef.w} uit</h2>${n>1?'<p>Tik op wie er een krijgt. Tik twee keer op dezelfde naam en die krijgt ze allebei.</p>':''}${s.pl.filter(p=>p.id!==wie).map(p=>`<button class="kn ${tel(p.id)?'aan':''}" data-g="${p.id}" style="--k:${hex(p.c)}">${band(p)}${esc(p.n)}${tel(p.id)?`<small>${tel(p.id)>1?tel(p.id)+' shots':'1 shot'}</small>`:''}</button>`).join('')}<button class="hfd" data-a="geef" ${gekozen.length===n?'':'disabled'}>${gekozen.length===n?'Uitdelen':n>1?`Nog ${n-gekozen.length} kiezen`:'Kies iemand'}</button>`},
    typ:()=>BL.typ(),
    kies:()=>BL.kies(),
    onthul:()=>s.g==='dummy'?BL.onthul():s.g==='imp'?IP.V.onthul():wacht('Kijk op de tv'),
    kaart:()=>IP.V.kaart(),hint:()=>IP.V.hint(),stem:()=>IP.V.stem(),gok:()=>IP.V.gok(),uit:()=>IP.V.uit(),
    vraag:()=>{const al=lok[s.k]?.o,open=net.now()>=s.t0;return `<div class="tijd"><i></i></div>${open?`<div class="q4">${s.opts.map((o,i)=>`<button data-q="${i}" style="--q:${VORM[i][0]}" class="${al===i?'aan':''}" ${al!=null?'disabled':''}>${vorm(i)}${esc(o)}</button>`).join('')}</div>${al!=null?'<p>Je antwoord staat vast.</p>':''}`:`<div class="mid"><h2>${esc(s.q)}</h2><p>De antwoorden komen eraan</p></div>`}`},
    goed:()=>{const g=s.ant[wie]===s.goed;return wacht(s.ant[wie]==null?'Geen antwoord':g?`Goed, ${s.win[wie]} punten`:'Helaas, fout',g?'':'Het was '+s.opts[s.goed])},
    eind:()=>{if(s.g==='dummy')return BL.eind();const r=s.lijst.find(q=>q.id===wie),w=(s.t0||0)+(s.lijst.length+1.4)*700-net.now();if(w>0){clearTimeout(timer);timer=setTimeout(teken,w+50);return wacht('Einduitslag','Kijk op de tv')}const m=shots(s).filter(q=>q.ids.includes(wie)).map(q=>'Jij '+q.t.replace(/^geven elk|^geeft/,'geeft').replace(/^kiezen elk:|^kiest:/,'kiest:')+'.').join(' ');return wacht(`Je bent ${r.pl}e`,(m?m+' ':'')+'De stand zie je straks in de race op tv')}};
  let txt='';const lok_txt=()=>txt;
  const teken=()=>{if(!s)return;clearTimeout(timer);const p=wie&&P(s,wie);if(!p){root.style.removeProperty('--k');root.style.removeProperty('--kt');th.innerHTML='Grand Prix Oud & Nieuw';tm.innerHTML=`<h2>Wie ben jij?</h2>${s.pl.map(q=>`<button class="kn" data-w="${q.id}" style="--k:${hex(q.c)}">${band(q)}${esc(q.n)}${aan[q.id]?'<small>al verbonden</small>':''}</button>`).join('')}`;return}
    kleur();th.innerHTML=`${band(p)}${esc(p.n)}<span>${s.g==='lobby'?'':SPEL[s.g]}</span>`;if(QF&&s.g==='quiz')return QF.teken(s);const oud=tm.querySelector('textarea')?.value;tm.innerHTML=(V[s.ph]||V.uitleg)();const ta=tm.querySelector('textarea');if(ta&&oud&&s.g!=='dummy')ta.value=oud;
    if(s.t0&&(s.ph==='rij'||s.ph==='vraag')){const r=s.t0-net.now();if(r>0)timer=setTimeout(teken,r+5)}};
  root.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-box]');if(b&&!lok[s.k]){const t=net.now();stuur({box:t});teken();return}
    const q=e.target.closest('[data-q]');if(q&&!q.disabled&&lok[s.k]==null){stuur({o:+q.dataset.q,t:net.now()});teken();return}
    const c=e.target.closest('[data-kaart]');if(c&&priv){e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}c.classList.add('open');c.classList.toggle('im',priv.imp);c.innerHTML=priv.imp?`<b>Jij bent de imposter</b><small>Categorie: ${esc(priv.cat)}</small>`:`<small>Het woord is</small><b>${esc(priv.w)}</b>`;
      if(s.ph==='kaart'){lok[s.k+'z']=1;const z=$('[data-a=gezien]');if(z&&!s.in.includes(wie))z.disabled=false}}});
  const dicht=()=>{const c=$('[data-kaart].open');if(c){c.className='kaart';c.textContent=s.ph==='kaart'?'Ingedrukt houden':'Ingedrukt houden voor je woord'}};['pointerup','pointercancel','lostpointercapture'].forEach(x=>root.addEventListener(x,dicht));root.addEventListener('contextmenu',e=>e.preventDefault());
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if(d.w){if(aan[d.w]&&!b.dataset.z){b.dataset.z=1;b.querySelector('small').textContent='tik nog eens om over te nemen';return}kies(d.w)}
    else if(d.c)cmd('kleur',{p:wie,c:d.c});
    else if(d.o){stuur({o:d.o});if(s.ph==='stem')teken();else b.classList.add('aan')}
    else if(d.g){const n=s.res.find(q=>q.id===wie).geef.n;const c=gekozen.filter(x=>x===d.g).length;gekozen=n===1?(c?[]:[d.g]):c>=n?[]:[...gekozen,d.g].slice(-n);teken()}
    else if(d.a==='geef')stuur({to:gekozen});else if(d.a==='gezien')stuur({gezien:1});else if(d.a==='klaar'){b.disabled=true;stuur({klaar:1})}
    else if(d.a==='typ'){const t=$('textarea').value.trim();if(t){txt=t;stuur({txt:t})}}
    else if(d.a==='wissel'){wie=null;ls.set(null);teken()}});
  root.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA'&&e.key==='Enter'){e.preventDefault();($('[data-a=typ]')||$('[data-b=stuur]'))?.click()}});
  net.on('s',v=>{const n=parse(v);if(!n)return;const o=s;s=n;if(n.k!==k){k=n.k;gekozen=[];if(s.ph==='typ')txt='';teken()}else if(!(s.ph==='vraag'||s.ph==='typ'&&o.in.includes(wie)===n.in.includes(wie)||s.ph==='hint'||s.g==='imp'&&(s.ph==='kaart'||s.ph==='stem')||s.ph==='rij'&&!n.te&&!lok[k]))teken()});
  net.on('aan',v=>{aan=v||{};if(s&&!(wie&&P(s,wie)))teken()});net.status(v=>{st=v;$('.weg').hidden=v!=='weg'});if(wie){net.aanwezig('aan/'+wie);privaat()}
  /* nog niet bevestigd antwoord blijft doorgestuurd worden */
  setInterval(()=>{if(s&&lok[s.k]&&!s.in.includes(wie)&&!(s.ph==='kies'||s.ph==='typ'||s.ph==='hint'||s.ph==='uitslag'))net.set('in/'+wie,JSON.stringify({k:s.k,id:uid(),v:lok[s.k]}))},1500);
  setInterval(()=>{if(!s)return;const n=net.now();if(s.ph==='rij'&&n<s.t0){const l=Math.floor((n-s.t0+6000)/1000);root.querySelectorAll('.tl i').forEach((o,i)=>o.classList.toggle('aan',i<l))}
    const b=root.querySelector('.tijd i');if(b){const q=s.g==='imp'?IMP[s.ph]||60000:s.ph==='vraag'?s.sec*1000:s.ph==='kies'?45000:75000,r=s.ph==='vraag'?s.t0+q-n:s.tot-n;b.style.transform=`scaleX(${Math.max(0,Math.min(1,r/q))})`}},90);
  return {wissel(id){wie=id;lok={};txt='';net.aanwezig('aan/'+id);privaat();teken()},get wie(){return wie}}}

/* ---------- wedstrijdleider ---------- */
function Baas(el,net,{aantal=20}={}){let s=null,aan={},eng=null,sec=90,geh=true,tw=0,zeker=null,uit=(()=>{try{return localStorage.getItem('gp:uitleg')!=='nee'}catch{return true}})(),opt={dummy:6,imp:5,quiz:aantal};
  const cmd=(a,o={})=>net.push('cmd',JSON.stringify({a,t:net.now(),...o})),chip=(a,v,t,x)=>`<button data-a="${a}" data-v="${v}" class="${x?'aan':''}">${t}</button>`;
  const tijd=()=>`<div class="chips">${[90,60,45,30].map(v=>chip('sec',v,'rond '+mmss(v),sec===v)).join('')}</div>${geh?`<p>De band klapt ergens tussen ${mmss(sec*.7)} en ${mmss(sec*1.3)}.</p>`:''}`;
  const hoofd=()=>{const v=(t,o)=>`<button class="hfd" data-a="verder" ${o?`data-o='${o}'`:''}>${t}</button>`;
    if(s.g==='lobby')return '';if(s.g==='dummy')return BLUF.baas(s,{v,net,later:ms=>{clearTimeout(tw);tw=setTimeout(teken,ms)}});
    if(s.g==='quiz'&&typeof QuizBaas==='function'){const q=QuizBaas(s,{v,net,straks:ms=>{clearTimeout(tw);tw=setTimeout(teken,ms)}});if(q!=null)return q}if(s.g==='imp'&&s.ph!=='eind')return ImpBaas(s,{v,net});const inn=`<p>${s.in.length} van 5 binnen</p>`;
    switch(s.ph){case 'uitleg':return (s.g==='klap'?'<h2>Hoe lang rijden ze?</h2>'+tijd():'')+v(s.g==='klap'?'Start de race':'Begin');
      case 'rij':return `<p>De race loopt. Je hoeft niets te doen.</p>${inn}`;
      case 'uitslag':return '<h2>Nog een race?</h2>'+tijd()+v('Volgende race')+'<button class="kn" data-a="eind">Klaar, toon de einduitslag</button>';
      case 'typ':return inn+v('Niet langer wachten');case 'kies':return inn+v('Toon de antwoorden');case 'kaart':return inn+v('Begin met de hints');
      case 'hint':return `<p>${esc(naam(s,s.vol[s.b]))} is aan de beurt</p><p>Deze ronde loopt <b class="rt"></b>. Streef naar hooguit 3 minuten.</p>`+v('Volgende speler');case 'stem':return inn+v('Sluit het stemmen');
      case 'onthul':if(net.now()<s.t0+(s.g==='imp'?5300:0)){clearTimeout(tw);tw=setTimeout(teken,s.t0+5400-net.now());return '<p>De onthulling loopt op tv.</p>'}return s.g==='imp'&&s.gepakt&&!s.raadt?`<h2>Raadt ${esc(naam(s,s.imp))} het woord?</h2>${v('Goed geraden','{"goed":true}')}${v('Fout geraden','{"goed":false}')}`:v(s.n>=s.max?'Toon de einduitslag':s.g==='imp'?'Volgende ronde':'Volgende vraag');
      case 'vraag':return inn+v('Toon het antwoord');case 'goed':return v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag');
      case 'eind':return `<h2>Vul deze uitslag in bij je scorebord</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(s,r.id))}</b></li>`).join('')}</ol>${SHOT[s.g]?`<p>${shotZin(s)}</p>`:''}`+v('Terug naar het beginscherm')}return ''};
  const teken=()=>{if(!s){el.innerHTML='<div class="baas"><section><h2>Wachten op het tv-scherm</h2><p>Open eerst het tv-scherm op je laptop.</p></section></div>';return}
    el.innerHTML=`<div class="baas"><section><h2>${s.g==='lobby'?'Kies een spel':SPEL[s.g]}</h2><div class="st0">${s.pl.map(p=>`<span class="${aan[p.id]?'aan':''}"><i></i>${esc(p.n)}</span>`).join('')}</div>${hoofd()}${s.g==='lobby'?`<p>Spelregels op tv vóór het spel</p><div class="chips">${chip('uit',1,'Tonen',uit)}${chip('uit',0,'Overslaan',!uit)}</div>`+Object.keys(SPEL).map(g=>`<button class="kn" data-a="start" data-v="${g}">${SPEL[g]}</button>`+(g==='klap'?'':`<div class="chips">${(g==='quiz'?[10,aantal]:g==='imp'?[3,4,5]:[6,8,12]).map(n=>chip('opt',g+':'+n,n+(g==='imp'?' rondes':' vragen'),opt[g]===n)).join('')}</div>`)).join(''):''}</section>
    ${s.g!=='lobby'?`<section><div class="chips">${zeker==='stop'?'<button data-a="lobby" class="rust">Ja, stop dit spel</button><button data-a="nee">Nee</button>':`${s.ph!=='eind'&&s.n>0?'<button data-a="eind">Einduitslag nu</button>':''}<button data-a="stop" class="rust">Spel stoppen</button>`}</div></section>`:''}</div>`};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.a==='sec'){sec=+d.v;teken()}else if(d.a==='uit'){uit=d.v==='1';try{localStorage.setItem('gp:uitleg',uit?'ja':'nee')}catch{}teken()}else if(d.a==='geh'){geh=!geh;teken()}else if(d.a==='opt'){const [g,n]=d.v.split(':');opt[g]=+n;teken()}else if(d.a==='stop'){zeker='stop';teken()}else if(d.a==='nee'){zeker=null;teken()}
    else if(d.a==='start'){cmd('start',{g:d.v,o:{max:opt[d.v],sec,geheim:geh,kort:!uit}})}else if(d.a==='verder'){b.disabled=true;cmd('verder',{k:s.k,o:d.o?JSON.parse(d.o):{sec,geheim:geh}})}else{zeker=null;cmd(d.a)}});
  net.on('s',v=>{const o=s;s=parse(v);if(o&&s&&o.k!==s.k)zeker=null;teken()});net.on('aan',v=>{aan=v||{};teken()});teken();
  setInterval(()=>{const o=el.querySelector('.rt');if(o&&s&&s.r0)o.textContent=mmss(Math.max(0,Math.round((net.now()-s.r0)/1000)))},500)}

/* =====================================================================
   BLUFSPEL (naam: In-Stink-Antwoorden): spelmotor, tv, telefoon en bediening in één bestand.
   Laden na core.js en views.js. Gebruikt daaruit: esc uid norm schud hex band naam P en Snd SPEL.
   In dit bestand staan geen vragen of antwoorden: die komen uit inhoud.dummy en zitten alleen in het tv-bestand.
   De naam van het spel staat op één plek: SPEL.dummy in core.js.
   ===================================================================== */
const BLUF=(()=>{
/* ---------- instellingen ---------- */
const TYP=75000,KIES=45000;          // bedenktijd in ms
const UITLOOP=1300;                  // na de klok: ruimte waarin een half getypt antwoord nog binnenkomt
const ADEM=1000;                     // iedereen binnen: nog heel even het volle rijtje laten zien
const MAXL=40,AANTAL=6;              // lengte van een antwoord, aantal kaarten op tv
const HULP_NA=25000;                 // dan verschijnt de knop voor een voorzet
const SPOT=1100,PER=650,SPAN=1500,HOUD_N=3000,HOUD_E=5600;  // onthulling per kaart: uitlichten, per stemmer, spanning, nagenieten
const STIL0=900,STIL1=1300,STIL2=700;                       // de antwoorden waar niemand in trapte
const RIJ=1150,EXTRA=1100,PRIJS=1300,SHOTS=1600;            // einduitslag
const WOORD={nep:'STINKT',echt:'ECHT'};                      // de stempels
const SHOT={1:{n:1,w:'middel shot'},2:{n:1,w:'lichte shot'},laatste:'middel shot'};
const LET='ABCDEFGH';

/* ---------- geluid: tijdelijke klanken. De geluidsman kan ze vervangen via window.GPGeluid.dummy[naam],
   of meeluisteren met het event 'gp:cue' (detail: {spel:'dummy', cue:naam}) ---------- */
const KLANK={
  in:()=>Snd.tik(),tik:()=>Snd.t(440,.12),kaart:()=>Snd.t(520,.07,'triangle',.1),
  spot:()=>Snd.t(150,.55,'sawtooth',.07,0,460),stem:()=>Snd.t(880,.09,'triangle',.18),
  nep:()=>{Snd.ruis(.35,.9,520);Snd.t(170,.5,'sawtooth',.25,0,70)},echt:()=>Snd.fan(),
  stil:()=>Snd.t(260,.25,'triangle',.14,0,200),punt:()=>Snd.t(1320,.08,'triangle',.14),
  banner:()=>[392,523,659].forEach((f,i)=>Snd.t(f,.2,'square',.1,i*.09)),stand:()=>Snd.goed(),
  rij:()=>Snd.t(300,.18,'triangle',.2),winnaar:()=>Snd.fan(),prijs:()=>Snd.t(660,.25,'triangle',.2),shot:()=>{Snd.t(1250,.1,'square',.12);Snd.t(1250,.1,'square',.12,.14)}};
const cue=(n,extra)=>{try{window.dispatchEvent(new CustomEvent('gp:cue',{detail:{spel:'dummy',cue:n,...extra}}))}catch{}
  try{const g=window.GPGeluid?.dummy?.[n];g?g(extra):KLANK[n]?.()}catch{}};

/* ---------- gedeeld ---------- */
const woorden=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
const net_=t=>String(t).replace(/\s+/g,' ').trim().replace(/[.!?,;:]+$/,'').trim().slice(0,MAXL);
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>i);for(let j=1;j<=b.length;j++){let v=d[0];d[0]=j;for(let i=1;i<=a.length;i++){const t=d[i];d[i]=Math.min(d[i]+1,d[i-1]+1,v+(a[i-1]===b[j-1]?0:1));v=t}}return d[a.length]};
/* is dit (bijna) het echte antwoord? Dan mag de speler het niet als nepantwoord insturen. */
const isEcht=(t,q)=>{const n=norm(t);if(!n)return false;if([q.a,...(q.ook||[])].some(a=>norm(a)===n))return true;
  const w=woorden(t);if((q.kern||[]).some(k=>k.every(x=>w.includes(woorden(x).join('')))))return true;
  const a=norm(q.a);return a.length>=8&&lev(n,a)<=(a.length>=12?2:1)};
const zin=(q,vul='',kl='')=>{const [a,b]=String(q).split('___');return b==null?esc(a):`${esc(a)}<span class="bgat ${vul?'vol ':''}${kl}">${vul?esc(vul):'<u>?</u>'}</span>${esc(b)}`};
const stempelT=(b,o)=>b.t+SPOT+o.op.length*PER+SPAN;
const rangT=s=>RIJ*(s.lijst.length-1)+EXTRA;                 // moment waarop de winnaar verschijnt
const plek=n=>n+'e';
const pt=n=>n===1?'1 punt':n+' punten';

/* =====================================================================
   SPELMOTOR (draait alleen op het tv-scherm)
   c = {get s, get x, set x, basis, fase, sync, optel, pids, net, inhoud}
   ===================================================================== */
function motor(c){
  const qid=q=>q.id||String(c.inhoud.dummy.indexOf(q));
  const weg=()=>{try{return JSON.parse(localStorage.getItem('gp:blufweg')||'[]')}catch{return[]}};
  const zetWeg=l=>{try{localStorage.setItem('gp:blufweg',JSON.stringify(l))}catch{}};
  const msg=(pid,o)=>c.net.set('msg/'+pid,JSON.stringify({k:c.s.k,n:uid(),...o}));
  const allen=()=>c.s.in.length===c.pids().length;
  const M={
    /* kiest de volgende ongebruikte vragen, in de volgorde van de lijst; een topvraag gaat naar het slot */
    start(o){c.basis('dummy');const pool=c.inhoud.dummy,max=Math.min(o.max||6,pool.length);let w=weg(),vrij=pool.filter(q=>!w.includes(qid(q)));
      if(vrij.length<max){zetWeg([]);vrij=pool}
      let rij=vrij.slice(0,max);const top=rij.filter(q=>q.top).pop();if(top)rij=[...rij.filter(q=>q!==top),top];
      c.x={rij:rij.map(q=>pool.indexOf(q)),stat:{}};c.s.max=max;c.fase('uitleg')},
    vraag(){const s=c.s,x=c.x,q=c.inhoud.dummy[x.rij[s.n]];s.n++;x.q=q;x.txt={};x.hulp={};x.st={};x.op=null;x.dan=0;x.skip=0;
      const w=weg();if(!w.includes(qid(q))){w.push(qid(q));zetWeg(w)}
      c.fase('typ',{q:q.q,soort:q.soort||'',dub:s.max>1&&s.n===s.max,opts:null,ons:null,win:null,weetje:null,duur:TYP},TYP)},
    in(pid,v){const s=c.s,x=c.x;
      if(s.ph==='typ'){
        if(v.hulp){if(x.hulp[pid]==null){const vrij=(x.q.nep||[]).map((t,i)=>i).filter(i=>!Object.values(x.hulp).includes(i)&&!Object.values(x.txt).some(t=>norm(t)===norm(x.q.nep[i])));if(vrij.length)x.hulp[pid]=schud(vrij)[0]}
          msg(pid,{m:'hulp',t:x.hulp[pid]!=null?x.q.nep[x.hulp[pid]]:''});c.sync();return}
        if(typeof v.txt!=='string')return;const t=net_(v.txt);if(!t)return;
        if(isEcht(t,x.q)){msg(pid,{m:'echt',t});return}
        x.txt[pid]=t;if(!s.in.includes(pid))s.in.push(pid);msg(pid,{m:'ok',t});if(allen()&&!x.dan)x.dan=c.net.now()+ADEM;c.sync()}
      else if(s.ph==='kies'){const o=x.op.find(o=>o.id===v.o);if(!o||o.van.includes(pid))return;x.st[pid]=o.id;if(!s.in.includes(pid))s.in.push(pid);if(allen()&&!x.dan)x.dan=c.net.now()+ADEM;c.sync()}
      else if(s.ph==='eind'){const t=s.taak?.[pid];
        if(t&&Array.isArray(v.to)&&!s.geef[pid]){const to=v.to.filter(i=>c.pids().includes(i)&&i!==pid).slice(0,t.n);if(to.length){s.geef[pid]=to;c.sync()}}
        if(s.kiezer?.includes(pid)&&(v.keus==='shot'||v.keus==='punt')&&!s.keus[pid]){s.keus[pid]=v.keus;c.sync()}}},
    /* alle antwoorden door elkaar: het echte, die van de spelers (dubbele samengevoegd) en zo nodig nepantwoorden van het huis */
    kies(){const s=c.s,x=c.x,q=x.q;x.dan=0;const op=[{id:uid(),t:net_(q.a),echt:true,van:[]}];
      for(const [p,t] of Object.entries(x.txt)){const z=op.find(o=>!o.echt&&norm(o.t)===norm(t));z?z.van.push(p):op.push({id:uid(),t,van:[p]})}
      const gegeven=Object.values(x.hulp||{}),huis=schud((q.nep||[]).map((t,i)=>i)).sort((a,b)=>gegeven.includes(a)-gegeven.includes(b));
      for(const i of huis){if(op.length>=AANTAL)break;if(!op.some(o=>norm(o.t)===norm(q.nep[i])))op.push({id:uid(),t:q.nep[i],van:[],huis:true})}
      x.op=schud(op);x.st={};c.fase('kies',{opts:x.op.map((o,i)=>({id:o.id,t:o.t,l:LET[i]})),duur:KIES},KIES);
      for(const o of x.op)for(const p of o.van)msg(p,{m:'eigen',o:o.id,t:o.t})},
    /* punten tellen en het draaiboek voor de onthulling maken; tv en telefoons spelen het af op dezelfde klok */
    onthul(){const s=c.s,x=c.x,f=s.dub?2:1,ids=c.pids(),p={},st=x.stat=x.stat||{};x.dan=0;ids.forEach(i=>{p[i]=0;st[i]=st[i]||{fop:0,erin:0,goed:0}});
      const vz=ids.filter(i=>x.hulp[i]!=null&&x.txt[i]&&norm(x.txt[i])===norm(x.q.nep[x.hulp[i]]));
      const l=x.op.map((o,i)=>({id:o.id,t:o.t,l:LET[i],echt:!!o.echt,huis:!!o.huis,van:o.van,vz:o.van.filter(i=>vz.includes(i)),op:ids.filter(i=>x.st[i]===o.id)}));
      l.forEach(o=>{if(o.echt)o.op.forEach(i=>{p[i]+=2*f;st[i].goed++});else{o.van.filter(i=>!o.vz.includes(i)).forEach(i=>{p[i]+=o.op.length*f;st[i].fop+=o.op.length});o.op.forEach(i=>st[i].erin++)}});c.optel(p);
      const stil=l.filter(o=>!o.echt&&!o.op.length&&o.van.length),nep=schud(l.filter(o=>!o.echt&&o.op.length)).sort((a,b)=>a.op.length-b.op.length),ons=[];let t=0;
      if(stil.length){const d=STIL0+stil.length*STIL1+STIL2;ons.push({soort:'stil',ids:stil.map(o=>o.id),t,d});t+=d}
      for(const o of [...nep,l.find(o=>o.echt)]){const d=SPOT+o.op.length*PER+SPAN+(o.echt?HOUD_E:HOUD_N);ons.push({soort:o.echt?'echt':'nep',id:o.id,t,d});t+=d}
      c.fase('onthul',{opts:l,ons,einde:t,win:p,weetje:x.q.weetje||'',t0:c.net.now()+1500})},
    /* einduitslag: bij gelijke punten wint wie de meeste mensen fopte, daarna wie het vaakst het echte antwoord had */
    eind(){const s=c.s,x=c.x,st=x.stat||{};const l=c.pids().map(id=>({id,p:s.tot_[id]||0,fop:0,erin:0,goed:0,...st[id]})).sort((a,b)=>b.p-a.p||b.fop-a.fop||b.goed-a.goed);
      const gelijk=(a,b)=>a.p===b.p&&a.fop===b.fop&&a.goed===b.goed;l.forEach((r,i)=>r.pl=i&&gelijk(r,l[i-1])?l[i-1].pl:i+1);
      const gespeeld=l.some(r=>r.p>0),laatste=Math.max(...l.map(r=>r.pl)),taak={};
      if(gespeeld)l.forEach(r=>{if(SHOT[r.pl])taak[r.id]={...SHOT[r.pl]}});
      const top=k=>{const m=Math.max(...l.map(r=>r[k]));return m>0?{n:m,wie:l.filter(r=>r[k]===m).map(r=>r.id)}:null};
      const gg=top('erin');
      c.fase('eind',{lijst:l,taak,neem:gespeeld&&gg?gg.wie:[],kiezer:gespeeld&&laatste>2?l.filter(r=>r.pl===laatste).map(r=>r.id):[],geef:{},keus:{},
        prijs:{bluffer:top('fop'),goedgelovig:top('erin'),neus:top('goed')},t0:c.net.now()+900})},
    tik(t){const s=c.s,x=c.x;
      if(s.ph==='typ'&&((x.dan&&t>x.dan)||t>s.tot+UITLOOP))M.kies();
      else if(s.ph==='kies'&&((x.dan&&t>x.dan)||t>s.tot+400))M.onthul()},
    verder(){const s=c.s,x=c.x,n=c.net.now();
      if(s.ph==='uitleg')M.vraag();else if(s.ph==='typ')M.kies();else if(s.ph==='kies')M.onthul();
      else if(s.ph==='onthul'){if(n<s.t0+s.einde){s.t0=n-s.einde;x.skip=n;c.sync()}else if(!x.skip||n-x.skip>1200)s.n>=s.max?M.eind():M.vraag()}}};
  return M}

/* =====================================================================
   TV-SCHERM
   c = {el, get s, net, kop}
   ===================================================================== */
function tv(c){
  const $=q=>c.el.querySelector(q),$$=q=>[...c.el.querySelectorAll(q)];
  let sig={},eerste=true,sec=-1;
  const reset=()=>{sig={};eerste=true;sec=-1};
  const zet=(k,v,f)=>{if(sig[k]!==v){const oud=sig[k];sig[k]=v;f(oud)}};
  const kopje=s=>c.kop(SPEL.dummy,`Vraag ${s.n} van ${s.max}`)+(s.dub?'<div class="bdub">Laatste vraag: dubbele punten</div>':'');
  const rij=(s,w)=>`<div class="brij">${s.pl.map(p=>`<div class="bp" data-p="${p.id}" style="--k:${hex(p.c)}">${band(p)}<b>${esc(p.n)}</b><small>${w}</small></div>`).join('')}</div>`;
  const maat=t=>t.length<=14?'g':t.length<=26?'m':'k';
  const kaart=(o,i,nw)=>`<div class="bk${nw?' nw':''}" data-o="${o.id}"${nw?` style="animation-delay:${.25+i*.32}s"`:''}><i>${o.l}</i><div class="bkt"><span class="${maat(o.t)}">${esc(o.t)}</span><small></small></div><div class="bwie"></div><em></em></div>`;
  const V={
    uitleg:s=>{reset();return c.kop('Volgende spel')+`<div class="vlak bl uit"><div class="bu-l"><h1>${esc(SPEL.dummy)}</h1><p class="bu-sub">Volg je instinct: één antwoord is echt, de rest stinkt. En die stinkers verzinnen jullie zelf.</p>
      <ol><li><b>1</b><div><strong>Lieg</strong>Op tv staat een waargebeurd feit met een gat erin. Verzin op je telefoon een nepantwoord dat echt klinkt.</div></li>
      <li><b>2</b><div><strong>Kies</strong>Alle antwoorden komen op tv en het echte zit ertussen. Kies het echte.</div></li>
      <li><b>3</b><div><strong>Scoor</strong>2 punten als je het echte kiest. 1 punt voor iedereen die in jouw stinkantwoord trapt.</div></li></ol></div>
      <div class="bu-r"><div class="bu-vb"><small>Voorbeeld</small><p>Een struisvogel heeft ogen die groter zijn dan zijn <span class="bu-gat"><i>poten</i><i>eieren</i><i>hersenen</i></span></p><div class="bu-st"><em>${WOORD.nep}</em><em>${WOORD.nep}</em><em class="e">${WOORD.echt}</em></div></div>
      <div class="bu-x"><div><b>Laatste vraag</b>Telt dubbel</div><div><b>Shots na afloop</b>Nummer 1 deelt een middel shot uit, nummer 2 een lichte. De laatste kiest: een middel shot of 1 strafpunt. Wie er het vaakst in trapte, neemt zelf een lichte.</div><div class="wk">Je eindplaats levert 5, 4, 3, 2 of 1 WK-punten op.</div></div></div></div>`},
    typ:s=>{reset();return kopje(s)+`<div class="vlak bl typ"><div class="bboven">${s.soort?`<span class="bsoort">Gezocht: ${esc(s.soort)}</span>`:''}</div><h2 class="bzin"><span>${zin(s.q)}</span></h2><div class="bmid"><p class="bdoe">Verzin op je telefoon een stinkantwoord: nep, maar het moet echt klinken.</p><p class="bwacht"></p></div><div class="bonder">${rij(s,'typt')}<div class="bklok"><b></b></div></div></div><div class="bbalk"></div>`},
    kies:s=>{reset();return kopje(s)+`<div class="vlak bl kies"><h2 class="bzin bz2">${zin(s.q)}</h2><div class="bkaarten">${s.opts.map((o,i)=>kaart(o,i,true)).join('')}</div><div class="bonder">${rij(s,'kiest')}<div class="bklok"><b></b></div></div><p class="bwacht onder"></p></div><div class="bbalk"></div>`},
    onthul:s=>{reset();return kopje(s)+`<div class="vlak bl onth"><h2 class="bzin bz2">${zin(s.q)}</h2><div class="bkaarten">${s.opts.map((o,i)=>kaart(o,i,false)).join('')}</div><div class="bweet"></div><div class="bonder">${rij(s,'')}</div><div class="bbanner"></div></div>`},
    eind:s=>{reset();return c.kop(SPEL.dummy,'Einduitslag')+`<div class="vlak bl eind"><div class="btab">${s.lijst.map((r,i)=>{const p=P(s,r.id);return `<div class="br${r.pl===1?' een':''}" data-r="${i}" style="--k:${hex(p.c)}"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.fop} gefopt<br>${r.goed} keer goed</span><u>${r.p}<small>${r.p===1?'punt':'punten'}</small></u></div>`}).join('')}</div><div class="bzij"><div class="bprijs"></div><div class="bshots"></div></div><p class="bnoot">Bij gelijke punten wint wie de meeste mensen fopte. Je eindplaats levert WK-punten op: de stand zie je straks in de race.</p></div>`}};

  const wacht=()=>{const s=c.s,o=$('.bwacht');if(!o)return;const mis=s.pl.filter(p=>!s.in.includes(p.id)),r=s.tot-c.net.now();
    const t=!mis.length?'Iedereen is binnen':s.in.length&&(mis.length<=2||r<20000)?`Wachten op ${en(mis.map(p=>p.n))}`:r<20000?'Nog niemand binnen':'';if(o.textContent!==t)o.textContent=t};
  const shots=()=>{const s=c.s,o=$('.bshots');if(!o)return;const regels=[];
    for(const r of s.lijst){const t=s.taak[r.id];if(!t)continue;const g=s.geef[r.id];regels.push(g?`<p class="ja"><b>${esc(naam(s,r.id))}</b> geeft een ${t.w} aan <b>${esc(en(g.map(i=>naam(s,i))))}</b></p>`:`<p><b>${esc(naam(s,r.id))}</b> mag ${t.n} ${t.w} uitdelen</p>`)}
    for(const id of s.kiezer){const k=s.keus[id];regels.push(k?`<p class="ja rood"><b>${esc(naam(s,id))}</b> ${k==='shot'?`neemt een ${SHOT.laatste}`:'pakt 1 strafpunt'}</p>`:`<p class="rood"><b>${esc(naam(s,id))}</b> is laatste en kiest: een ${SHOT.laatste} of 1 strafpunt</p>`)}
    if(s.neem?.length)regels.push(`<p class="ja"><b>${esc(en(s.neem.map(i=>naam(s,i))))}</b> ${s.neem.length>1?'trapten':'trapte'} er het vaakst in en ${s.neem.length>1?'nemen elk':'neemt'} 1 lichte shot</p>`);
    const h=regels.length?'<h3>Shots</h3>'+regels.join(''):'';zet('shots',h,oud=>{o.innerHTML=h;if(oud!=null&&oud!==''&&!eerste)cue('shot')})};
  const prijzen=s=>{const r=(t,k,z)=>k&&k.wie.length<=2?`<div><small>${t}</small><b>${esc(en(k.wie.map(i=>naam(s,i))))}</b><span>${z(k.n,k.wie.length>1)}</span></div>`:'';
    return r('Beste bluffer',s.prijs.bluffer,(n,m)=>`${m?'fopten':'fopte'} ${n} keer iemand`)+r('Goedgelovigste',s.prijs.goedgelovig,(n,m)=>`${m?'trapten':'trapte'} er ${n} keer in`)+r('Beste neus',s.prijs.neus,(n,m)=>`${m?'kozen':'koos'} ${n} keer het echte antwoord`)};

  /* de onthulling is een vaste film: uit de verstreken tijd volgt precies wat er te zien is. Zo klopt het beeld ook na verversen. */
  const film=e=>{const s=c.s,O=id=>s.opts.find(o=>o.id===id),f=s.dub?2:1,st={},win={};let nu='',vul='',vk='',banner='',weet=false;
    s.opts.forEach(o=>st[o.id]={f:'w',n:0,z:0,s:0});
    for(const b of s.ons){const l=e-b.t;if(l<0)break;
      if(b.soort==='stil'){b.ids.forEach((id,j)=>{st[id]={f:l<b.d?'n':'a',n:0,z:l>=STIL0+j*STIL1?1:0,s:1}});if(l<b.d)nu='stil';continue}
      const o=O(b.id),x=st[b.id],ts=SPOT+o.op.length*PER+SPAN;x.f=l<b.d?'n':'a';x.n=l<SPOT?0:Math.min(o.op.length,Math.floor((l-SPOT)/PER)+1);x.z=l>=ts?1:0;
      if(l<b.d){nu=b.id;vul=o.t;vk=x.z?(o.echt?'goed':'fout'):''}
      if(x.z){if(o.echt){o.op.forEach(i=>win[i]=(win[i]||0)+2*f);weet=true;if(l<b.d)banner=!o.op.length?'Niemand zag het':o.op.length===s.pl.length?'Iedereen zag het':''}
        else{o.van.filter(i=>!(o.vz||[]).includes(i)).forEach(i=>win[i]=(win[i]||0)+o.op.length*f);if(l<b.d&&o.van.length&&o.op.length>=3&&o.op.length===s.pl.length-o.van.length)banner='Hele grid gefopt'}}}
    const klaar=e>=s.einde;if(klaar){s.opts.forEach(o=>{if(st[o.id].f==='w')st[o.id]={f:'a',n:0,z:1,s:1}});vul=s.opts.find(o=>o.echt).t;vk='goed';nu='';banner=''}
    return {st,win,nu,vul,vk,banner,weet,klaar}};
  const onthul=e=>{const s=c.s;if(e<0||!$('.bkaarten'))return;const F=film(e);
    zet('focus',F.nu?'1':'0',()=>$('.bkaarten').classList.toggle('focus',!!F.nu));
    zet('gat',F.vul+'|'+F.vk,()=>{const g=$('.bgat');if(g){g.className='bgat '+(F.vul?'vol ':'')+F.vk;g.innerHTML=F.vul?esc(F.vul):'<u>?</u>'}});
    for(const o of s.opts){const x=F.st[o.id];zet(o.id,JSON.stringify(x),oud=>{const el=$(`[data-o="${o.id}"]`);if(!el)return;const was=oud?JSON.parse(oud):{f:'w',n:0,z:0};
      el.className='bk'+({w:'',n:' nu',a:' af'}[x.f])+(x.z?(o.echt?' goed':x.s?' stil':' fout'):'');
      const w=el.querySelector('.bwie');for(let j=w.children.length;j<x.n;j++){const p=P(s,o.op[j]);w.insertAdjacentHTML('beforeend',`<div>${band(p)}<b>${esc(p.n)}</b></div>`);if(!eerste)cue('stem')}
      if(x.z&&!was.z){el.querySelector('small').textContent=o.echt?(o.op.length?'Het echte antwoord':'Het echte antwoord, en niemand koos het'):(o.van.length?`Stinkantwoord van ${en(o.van.map(i=>naam(s,i)))}`:'Stinkantwoord van de wedstrijdleiding')+(x.s&&o.van.length?'. Niemand trapte erin':'')+(!o.echt&&o.vz?.length&&!x.s?'. Voorzet van het huis, dus geen punten':'');
        el.querySelector('em').textContent=x.s?'':o.echt?WOORD.echt:WOORD.nep;
        if(!eerste){cue(x.s?'stil':o.echt?'echt':'nep');if(!x.s){const g=document.createElement('div');g.className='bflits '+(o.echt?'e':'n');g.textContent=(o.echt?WOORD.echt:WOORD.nep)+'!';$('.bl').append(g);setTimeout(()=>g.remove(),1200)}}}
      if(x.f==='n'&&was.f==='w'&&!x.s&&!eerste)cue('spot')})}
    zet('win',JSON.stringify(F.win)+F.klaar,oud=>{const was=oud?JSON.parse(oud.replace(/(true|false)$/,'')):{};let meer=false;
      $$('.bp').forEach(el=>{const id=el.dataset.p,n=F.win[id]||0;if(n>(was[id]||0)){meer=true;el.classList.remove('plop');void el.offsetWidth;el.classList.add('plop')}
        el.classList.toggle('ja',n>0||F.klaar);el.querySelector('small').innerHTML=F.klaar?`<em>+${n}</em> totaal ${s.tot_[id]||0}`:n?`<em>+${n}</em>`:''});if(meer&&!eerste)cue('punt')});
    zet('weet',F.weet?'1':'0',()=>{const w=$('.bweet');w.textContent=F.weet?s.weetje:'';w.classList.toggle('aan',F.weet&&!!s.weetje)});
    zet('banner',F.banner,()=>{const b=$('.bbanner');b.textContent=F.banner;b.classList.toggle('aan',!!F.banner);if(F.banner&&!eerste)cue('banner')});
    zet('klaar',F.klaar?'1':'0',()=>{if(F.klaar&&!eerste)cue('stand')});eerste=false};
  const eind=e=>{const s=c.s,N=s.lijst.length;if(!$('.btab'))return;
    s.lijst.forEach((r,i)=>{const t=i?RIJ*(N-1-i):rangT(s);zet('r'+i,e>=t?'1':'0',()=>{if(e>=t){$(`[data-r="${i}"]`)?.classList.add('aan');if(!eerste)cue(i?'rij':'winnaar')}})});
    zet('prijs',e>=rangT(s)+PRIJS?'1':'0',()=>{if(e>=rangT(s)+PRIJS){const o=$('.bprijs');o.innerHTML=prijzen(s);o.classList.add('aan');if(!eerste)cue('prijs')}});
    zet('toon',e>=rangT(s)+PRIJS+SHOTS?'1':'0',()=>{if(e>=rangT(s)+PRIJS+SHOTS){$('.bshots').classList.add('aan');$('.bnoot').classList.add('aan');shots()}});eerste=false};
  return {...V,
    bij(){const s=c.s;if(!s)return;
      if(s.ph==='typ'||s.ph==='kies'){$$('.bp').forEach(o=>{const ja=s.in.includes(o.dataset.p);if(ja&&!o.classList.contains('ja'))cue('in');o.classList.toggle('ja',ja);o.querySelector('small').textContent=ja?(s.ph==='typ'?'binnen':'gekozen'):(s.ph==='typ'?'typt':'kiest')});wacht()}
      if(s.ph==='eind'&&sig.toon==='1')shots()},
    lus(n){const s=c.s;if(!s||s.g!=='dummy')return;
      if(s.ph==='typ'||s.ph==='kies'){const r=Math.max(0,s.tot-n),k=Math.ceil(r/1000),b=$('.bbalk'),o=$('.bklok');if(b)b.style.transform=`scaleX(${Math.min(1,r/(s.duur||TYP))})`;
        if(o&&k!==sec){o.firstChild.textContent=k;o.classList.toggle('rood',k<=10);if(k<=5&&k>0&&sec>0)cue('tik');sec=k;wacht()}}
      else if(s.ph==='onthul')onthul(n-s.t0);else if(s.ph==='eind')eind(n-s.t0)}}}

/* =====================================================================
   TELEFOON
   c = {el, get s, get wie, get msg, net, herteken}
   ===================================================================== */
function tel(c){
  const mem={};
  const L=()=>{const s=c.s,w=c.wie,key=w+'|'+s.k;if(!mem[key]){let v=null;try{v=JSON.parse(localStorage.getItem('gp:bluf:'+w))}catch{}mem[key]=v&&v.k===s.k?v:{k:s.k}}return mem[key]};
  const bewaar=()=>{try{localStorage.setItem('gp:bluf:'+c.wie,JSON.stringify(L()))}catch{}};
  const tril=ms=>{try{navigator.vibrate?.(ms||40)}catch{}};
  const zend=v=>{c.net.set('in/'+c.wie,JSON.stringify({k:c.s.k,id:uid(),v}));tril()};
  const scherm=(t,sub='')=>`<div class="mid">${band(P(c.s,c.wie))}<h2>${esc(t)}</h2>${sub?`<p>${sub}</p>`:''}</div>`;
  const O=id=>c.s.opts.find(o=>o.id===id);
  /* wat deze speler van de onthulling te zien krijgt, in dezelfde volgorde en op hetzelfde moment als op tv */
  const feed=()=>{const s=c.s,me=c.wie,e=c.net.now()-s.t0,f=s.dub?2:1,l=[];
    for(const b of s.ons){
      if(b.soort==='stil'){b.ids.forEach((id,j)=>{const o=O(id);if(o.van.includes(me)&&e>=b.t+STIL0+j*STIL1)l.push({k:'grijs',h:'Niemand trapte erin',t:`Jouw stinkantwoord "${o.t}" fopte deze keer niemand.`})});continue}
      const o=O(b.id);if(e<stempelT(b,o))continue;
      if(o.echt)l.push(o.op.includes(me)?{k:'groen',h:`Goed gezien, +${2*f}`,t:`"${o.t}" was het echte antwoord.`}:{k:'',h:'Het echte antwoord',t:o.t});
      else{if(o.van.includes(me))l.push({k:'groen',h:`Jouw stinkantwoord werkte, +${o.op.length*f}`,t:`${en(o.op.map(i=>naam(s,i)))} ${o.op.length>1?'trapten':'trapte'} erin.`});
        if(o.op.includes(me))l.push({k:'rood',h:'Erin getrapt',t:`"${o.t}" was een stinkantwoord van ${o.van.length?en(o.van.map(i=>naam(s,i))):'de wedstrijdleiding'}.`})}}
    if(e>=s.einde)l.push({k:'wit',h:`Deze vraag: ${pt(s.win[me]||0)}`,t:`In dit spel heb je er nu ${s.tot_[me]||0}.`});return l};
  const eindKlaar=()=>c.net.now()-c.s.t0>=rangT(c.s)+600;
  const V={
    uitleg:()=>`<div class="mid">${band(P(c.s,c.wie))}<h2>${esc(SPEL.dummy)}</h2><p>Kijk naar de tv voor de uitleg.</p></div><div class="bt-f"><b>1. Lieg</b><span>Verzin een nepantwoord dat echt klinkt.</span></div><div class="bt-f"><b>2. Kies</b><span>Zoek het echte antwoord tussen alle stinkantwoorden.</span></div><div class="bt-f"><b>3. Scoor</b><span>2 punten voor het echte, 1 punt per persoon die in jouw stinkantwoord trapt.</span></div>`,
    typ:()=>{const s=c.s,me=c.wie,l=L(),m=c.msg&&c.msg.k===s.k?c.msg:null,binnen=s.in.includes(me);
      if(m&&m.n!==l.mn){l.mn=m.n;if(m.m==='hulp'&&m.t){l.concept=m.t}if(m.m==='hulp')l.hulp=m.t?1:2;if(m.m==='ok'){l.txt=l.goed=m.t;l.wacht=0}if(m.m==='echt'){l.echt=m.t;l.wacht=0;l.pas=binnen?1:0;l.txt=l.goed||'';l.concept=''}bewaar()}
      if((binnen||l.wacht)&&!l.pas)return `<div class="bt-kop">${binnen?'Je stinkantwoord is binnen':'Versturen'}</div><div class="bt-mijn">${esc(l.txt||'')}</div><p class="bt-wacht"></p><button class="kn" data-b="pas">Toch iets anders invullen</button>`;
      return `<div class="btijd"><i></i></div>${s.soort?`<p class="bt-soort">Gezocht: ${esc(s.soort)}</p>`:''}<h2 class="bt-zin">${zin(s.q)}</h2>
        ${l.echt?`<p class="bt-let">"${esc(l.echt)}" lijkt te veel op het echte antwoord. Verzin iets anders, en kies straks het echte.</p>`:''}
        <textarea maxlength="${MAXL}" rows="2" placeholder="Jouw nepantwoord" autocapitalize="sentences" autocomplete="off" enterkeyhint="send">${esc(l.concept||'')}</textarea>
        <button class="hfd" data-b="stuur">Versturen</button>
        <button class="kn bt-hulp" data-b="hulp" ${l.hulp||c.net.now()<s.tot-(s.duur||TYP)+HULP_NA?'hidden':''}>Geen inspiratie? Vraag een voorzet</button>${l.hulp===2?'<p>De voorzetten zijn op. Verzin er zelf een.</p>':l.hulp?'<p>Dit is een voorzet. Pas hem aan, want met een ongewijzigde voorzet scoor je geen punten.</p>':''}`},
    kies:()=>{const s=c.s,l=L(),m=c.msg&&c.msg.k===s.k&&c.msg.m==='eigen'?c.msg:null;if(m&&l.eigen!==m.o){l.eigen=m.o;bewaar()}
      return `<div class="btijd"><i></i></div><h2>Welk antwoord is echt?</h2><p class="bt-zin">${zin(s.q)}</p>${s.opts.map(o=>`<button class="kn bt-o${l.o===o.id?' aan':''}" data-bo="${o.id}" ${o.id===l.eigen?'disabled':''}><i>${o.l}</i><span>${esc(o.t)}</span>${o.id===l.eigen?'<small>van jou</small>':''}</button>`).join('')}<p class="bt-wacht">${l.o?'Je kunt nog wisselen tot iedereen heeft gekozen.':''}</p>`},
    onthul:()=>{const l=feed();return l.length?l.map(x=>`<div class="bt-f ${x.k}"><b>${esc(x.h)}</b><span>${esc(x.t)}</span></div>`).join(''):scherm('Kijk naar de tv','Wie trapte waarin?')},
    eind:()=>{const s=c.s,me=c.wie,r=s.lijst.find(q=>q.id===me),l=L();if(!r||!eindKlaar())return scherm('Einduitslag','Kijk naar de tv.');
      const t=s.taak[me];
      if(t&&!s.geef[me]){const g=l.g||[];return `<h2>Je bent ${plek(r.pl)}. Deel ${t.n} ${t.w} uit</h2>${s.pl.filter(p=>p.id!==me).map(p=>`<button class="kn${g.includes(p.id)?' aan':''}" data-bg="${p.id}" style="--k:${hex(p.c)}">${band(p)}${esc(p.n)}</button>`).join('')}<button class="hfd" data-b="geef" ${g.length?'':'disabled'}>Uitdelen</button>`}
      if(s.kiezer.includes(me)&&!s.keus[me])return `<h2>Je bent laatste. Wat wordt het?</h2><button class="hfd" data-b="shot">Ik neem een ${SHOT.laatste}</button><button class="kn" data-b="punt">Liever 1 strafpunt</button>`;
      const extra=s.geef[me]?`Uitgedeeld aan ${esc(en(s.geef[me].map(i=>naam(s,i))))}. `:s.keus[me]?(s.keus[me]==='shot'?'Proost. ':'1 strafpunt genoteerd. '):'';
      return scherm(`Je bent ${plek(r.pl)}`,`${extra}Je fopte ${r.fop} keer iemand en trapte er zelf ${r.erin} keer in.${s.neem?.includes(me)?'<br><b>Niemand trapte er vaker in: neem 1 lichte shot.</b>':''}<br>De stand zie je straks in de race op tv.`)}};
  c.el.addEventListener('click',e=>{const s=c.s,b=e.target.closest('button');if(!s||s.g!=='dummy'||!b||b.disabled)return;const d=b.dataset,l=L();
    if(d.b==='stuur'){const ta=c.el.querySelector('textarea'),t=net_(ta?ta.value:'');if(!t)return;l.concept=t;l.txt=t;l.wacht=c.net.now();l.pas=0;l.echt='';bewaar();zend({txt:t});c.herteken()}
    else if(d.b==='hulp'){b.disabled=true;b.textContent='Voorzet komt eraan';zend({hulp:1})}
    else if(d.b==='pas'){l.pas=1;l.wacht=0;l.concept=l.txt||'';bewaar();c.herteken();c.el.querySelector('textarea')?.focus()}
    else if(d.bo){l.o=d.bo;l.ot=c.net.now();bewaar();zend({o:d.bo});c.herteken()}
    else if(d.bg){const n=s.taak[c.wie]?.n||1;l.g=(l.g||[]).includes(d.bg)?l.g.filter(x=>x!==d.bg):[...(l.g||[]),d.bg].slice(-n);c.herteken()}
    else if(d.b==='geef'&&l.g?.length){b.disabled=true;zend({to:l.g})}
    else if(d.b==='shot'||d.b==='punt'){b.disabled=true;zend({keus:d.b})}});
  c.el.addEventListener('input',e=>{const s=c.s;if(s&&s.g==='dummy'&&e.target.tagName==='TEXTAREA'){L().concept=e.target.value;bewaar()}});
  setInterval(()=>{const s=c.s,me=c.wie;if(!s||s.g!=='dummy'||!me||!P(s,me))return;const n=c.net.now(),l=L(),b=c.el.querySelector('.btijd i');
    if(b&&s.tot)b.style.transform=`scaleX(${Math.max(0,Math.min(1,(s.tot-n)/(s.duur||TYP)))})`;
    if(s.ph==='typ'||s.ph==='kies'){const w=c.el.querySelector('.bt-wacht'),binnen=s.in.includes(me);
      if(w&&s.ph==='typ'){const mis=s.pl.filter(p=>!s.in.includes(p.id)&&p.id!==me).map(p=>p.n),t=!binnen?'':mis.length?`Wachten op ${en(mis)}`:'Iedereen is binnen';if(w.textContent!==t)w.textContent=t}
      if(s.ph==='typ'){const h=c.el.querySelector('.bt-hulp'),ta=c.el.querySelector('textarea');if(h&&h.hidden&&!l.hulp&&n>s.tot-(s.duur||TYP)+HULP_NA)h.hidden=false;
        if(!binnen&&l.wacht&&n-l.wacht>2500){l.wacht=n;zend({txt:l.txt})}
        if(!binnen&&!l.wacht&&!l.auto&&ta&&n>=s.tot-300){const t=net_(ta.value);l.auto=1;if(t){l.txt=t;l.wacht=n;l.pas=0;bewaar();zend({txt:t});c.herteken()}}}
      else if(l.o&&!binnen&&n-(l.ot||0)>2500){l.ot=n;zend({o:l.o})}}
    if(s.ph==='onthul'){const k=feed().length;if(k!==(l.trap||0)){const meer=k>(l.trap||0);l.trap=k;c.herteken();if(meer)tril(120)}}
    if(s.ph==='eind'){const k=eindKlaar()?1:0;if(k!==(l.trap||0)){l.trap=k;c.herteken();tril(120)}}},250);
  return V}

/* =====================================================================
   BEDIENING (telefoon van de quizmaster)
   h = {v(tekst), net, later(ms)}
   ===================================================================== */
function baas(s,h){
  const mis=s.pl.filter(p=>!s.in.includes(p.id)).map(p=>p.n),inn=`<p>${s.in.length} van ${s.pl.length} binnen${mis.length&&s.in.length?'. Nog niet: '+esc(en(mis)):''}</p>`;
  switch(s.ph){
    case 'uitleg':return `<p class="bb-zeg">Zeg erbij: op tv komt een waargebeurd feit met een gat erin. Verzin op je telefoon een nepantwoord dat echt klinkt. Daarna kiest iedereen het echte antwoord. Twee punten als je goed kiest, één punt voor iedereen die in jouw stinkantwoord trapt. De laatste vraag telt dubbel.</p>`+h.v('Start vraag 1');
    case 'typ':return `<p>Vraag ${s.n} van ${s.max}${s.dub?', telt dubbel':''}. Lees de zin op tv hardop voor.</p>${inn}`+h.v('Niet langer wachten');
    case 'kies':return `<p>Lees de antwoorden op tv één voor één voor.</p>${inn}`+h.v('Sluit het stemmen');
    case 'onthul':{const r=s.t0+s.einde-h.net.now();if(r>0){h.later(r+200);return '<p>De onthulling loopt op tv. Je hoeft niets te doen.</p><button class="kn" data-a="verder">Onthulling overslaan</button>'}
      return h.v(s.n>=s.max?'Toon de einduitslag':'Volgende vraag')}
    case 'eind':{const open=[...Object.keys(s.taak).filter(i=>!s.geef[i]),...s.kiezer.filter(i=>!s.keus[i])].map(i=>naam(s,i)),straf=s.kiezer.filter(i=>s.keus[i]==='punt').map(i=>naam(s,i));
      return `<h2>Vul deze uitslag in bij je scorebord</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(naam(s,r.id))}</b></li>`).join('')}</ol>${s.neem?.length?`<p><b>${esc(en(s.neem.map(i=>naam(s,i))))}</b> ${s.neem.length>1?'nemen elk':'neemt'} 1 lichte shot: het vaakst erin getrapt.</p>`:''}${straf.length?`<p class="bb-let"><b>${esc(en(straf))}</b> koos 1 strafpunt. Trek dat af op het scorebord.</p>`:''}${open.length?`<p>Moet nog kiezen op de telefoon: ${esc(en(open))}</p>`:(Object.keys(s.taak).length?'<p>Alle shots zijn uitgedeeld.</p>':'')}`+h.v('Terug naar het beginscherm')}}
  return ''}

return {motor,tv,tel,baas,isEcht,TYP,KIES}})();

/* ---------- Pubquiz ----------
   Eigen module van de pubquiz. Hoort achter core.js en views.js en gebruikt daaruit:
   esc, hex, uid, komma, en, band, VORM, vorm, Snd.
   Vier delen: QuizSpel (spelleider), QuizTV (tv), QuizTel (telefoon) en QuizBaas (bediening).
   Geluid: elk moment roept qzSnd('naam') aan. Zet window.QuizGeluid={naam(){...}} om een moment zelf te vullen. */
const QZ={BLOK:5,KAART:1700,KAARTDUB:2900,BLOKKAART:4200,
  ONT:{keus:900,goed:2800,punt:4000,stand:5300},          /* onthulling: ms na s.t0 */
  POD:{eerst:1400,stap:2300,win:3400,shots:3600},         /* podium: ms na s.t0 */
  STAND:1500,
  NAMEN:['Nieuws van 2026','Formule 1','Oud & nieuw en drank','Waar of niet waar'],
  GEEF:[{n:1,w:'zware shot',x:'wodka of een atje bier'},{n:1,w:'middel shot',x:''},{n:1,w:'lichte shot',x:''}]};
const qzLees=q=>Math.max(3200,Math.min(7000,2200+String(q.q).length*45))+(q.img||q.svg?1300:0);
const qzLaag=n=>n===2?800:500;                             /* bij twee antwoorden telt snelheid minder, anders loont gokken */
const qzVorm=(i,n)=>n===2?[1,0][i]:i;                     /* waar = blauwe ruit, niet waar = rode driehoek */
const qzPod=L=>{const t={},P=QZ.POD;let u=P.eerst;for(let i=L-1;i>=2;i--){t[i]=u;u+=P.stap}
  if(L>=2){t.duel=u;u+=P.win;t[0]=t[1]=u}else t[0]=u;t.win=u;t.shots=u+P.shots;return t};
const qzSec=ms=>(ms/1000).toFixed(ms<10000?2:1).replace('.',',');
const QZS={
  klaar(){Snd.t(700,.08,'triangle',.12)},
  blok(){[392,523,659].forEach((f,i)=>Snd.t(f,.5,'sawtooth',.07,i*.16));Snd.t(131,1.2,'sawtooth',.1)},
  kaart(){Snd.t(196,.35,'sawtooth',.09);Snd.t(392,.5,'triangle',.14,.08)},
  dubbel(){[523,659,784,1047,1319].forEach((f,i)=>Snd.t(f,.16,'square',.07,.25+i*.09))},
  lees(){Snd.t(330,.12,'triangle',.1)},
  open(){Snd.t(880,.18,'triangle',.2);Snd.t(1320,.25,'triangle',.14,.09)},
  tik(c){Snd.t(c<=3?660:440,.11,'square',.09)},
  binnen(){Snd.t(900,.05,'square',.06);Snd.t(1350,.07,'square',.05,.05)},
  dicht(){Snd.t(220,.5,'sawtooth',.14,0,110)},
  keus(){Snd.t(520,.07,'triangle',.1)},
  goed(){Snd.t(660,.14,'triangle',.25);Snd.t(990,.16,'triangle',.25,.13);Snd.t(1320,.4,'triangle',.22,.27)},
  punt(){Snd.t(1200,.06,'square',.06);Snd.t(1600,.1,'square',.06,.07)},
  stand(){Snd.ruis(.35,.12,2400)},
  roffel(d=3){for(let i=0;i<d*14;i++)Snd.t(150+(i%2)*14,.06,'triangle',.07+.1*i/(d*14),i/14)},
  pod(){Snd.t(392,.3,'triangle',.2);Snd.t(523,.5,'triangle',.2,.14)},
  win(){Snd.fan();[1047,1319,1568].forEach((f,i)=>Snd.t(f,1.2,'triangle',.12,.75+i*.03))},
  shot(){Snd.t(784,.1,'triangle',.16);Snd.t(1175,.2,'triangle',.16,.1)}};
const qzSnd=(n,...a)=>{try{const g=window.QuizGeluid;if(g&&typeof g[n]==='function')return g[n](...a);QZS[n]&&QZS[n](...a)}catch{}};
const qzHist=(h,max,dubs=[])=>`<div class="qz-hist">${[...Array(max)].map((_,i)=>`<i class="${({s:'s',g:'g',f:'f',n:'n',x:'x'})[(h||'')[i]]||''}${i%QZ.BLOK===0&&i?' gat':''}${dubs.includes(i+1)?' dub':''}"></i>`).join('')}</div>`;

/* ================= spelleider ================= */
function QuizSpel(c){
  const S=()=>c.s(),X=()=>c.x(),Q=()=>c.inhoud.quiz,nu=()=>c.net.now();
  const beter=(a,b)=>a.p!==b.p?a.p>b.p:a.g!==b.g?a.g>b.g:a.t<b.t;
  const lijst=()=>{const s=S(),x=X(),l=c.pids().map(id=>({id,p:s.tot_[id]||0,g:x.goed[id]||0,t:Math.round(x.tijd[id]||0)}));
    l.sort((a,b)=>beter(a,b)?-1:beter(b,a)?1:0);l.forEach(r=>r.pl=1+l.filter(q=>beter(q,r)).length);return l};
  const foto=()=>{const s=S(),x=X();return JSON.stringify({tot_:s.tot_,hist:s.hist,goed:x.goed,tijd:x.tijd,reeks:x.reeks,best:x.best,snelst:x.snelst})};
  const terug=f=>{const s=S(),x=X(),o=JSON.parse(f);s.tot_=o.tot_;s.hist=o.hist;Object.assign(x,{goed:o.goed,tijd:o.tijd,reeks:o.reeks,best:o.best,snelst:o.snelst})};
  const zwartNu=()=>{const s=S();return !!s.zwart&&s.b===s.nb-1};
  return {
    start(o){c.basis('quiz');const s=S(),x=X(),max=Math.min(o.max||99,Q().length),nb=Math.ceil(max/QZ.BLOK);
      Object.assign(s,{max,nb,zwart:o.zwart!==false&&nb>1,hist:{},
        twee:[...Array(nb)].map((_,i)=>i).filter(i=>Q()[i*QZ.BLOK].options.length===2),
        dubs:Q().slice(0,max).map((q,i)=>q.points===2?i+1:0).filter(Boolean),
        blokken:[...Array(nb)].map((_,i)=>({naam:Q()[i*QZ.BLOK].blok||(max===20&&QZ.NAMEN[i])||'',van:i*QZ.BLOK+1,tot:Math.min(max,(i+1)*QZ.BLOK),sec:Q()[i*QZ.BLOK].seconds||20}))});
      Object.assign(x,{goed:{},tijd:{},reeks:{},best:{},snelst:null,b0:null,vol:null});c.fase('uitleg')},
    vraag(){const s=S(),x=X(),q=Q()[s.n];s.n++;const b=Math.floor((s.n-1)/QZ.BLOK),eerste=(s.n-1)%QZ.BLOK===0,dub=q.points===2,sec=q.seconds||20;
      if(eerste||!x.b0){x.b0=lijst();x.vol=x.b0.map(r=>r.id)}
      const zw=!!s.zwart&&b===s.nb-1,pre=(eerste?QZ.BLOKKAART:0)+(dub?QZ.KAARTDUB:QZ.KAART),t=nu(),t0=t+pre+qzLees(q);
      x.q={a:q.a,points:q.points,weetje:q.weetje||''};x.a={};x.voor=x.na=null;
      c.fase('vraag',{q:q.q,opts:q.options,sec,dub,b,eerste,pic:!!(q.img||q.svg),fx:q.fx||'',ta:t,tq:t+pre,t0,vol:zw?x.vol:lijst().map(r=>r.id),
        goed:null,win:null,ant:null,tijd:null,snel:null,st:null,weetje:null,vervalt:false,slot:false},t0-t+sec*1000+700)},
    in(pid,v){const s=S(),x=X();
      if(s.ph==='uitleg'&&v.klaar&&!s.in.includes(pid)){s.in.push(pid);c.sync()}
      else if(s.ph==='vraag'&&Number.isInteger(v.o)&&v.o>=0&&v.o<s.opts.length&&typeof v.t==='number'&&!s.in.includes(pid)){
        let d=v.t-s.t0;if(d<0&&d>-500)d=0;if(d<0||d>s.sec*1000+300||v.t>nu()+1500)return;
        x.a[pid]={o:v.o,d:Math.min(d,s.sec*1000)};s.in.push(pid);c.sync();if(s.in.length===c.pids().length)this.goed()}
      else if(s.ph==='eind'&&s.rol&&s.rol[pid]&&!s.in.includes(pid)){const r=s.rol[pid];
        if(r.w&&Array.isArray(v.to)&&v.to.length===1&&v.to[0]!==pid&&c.pids().includes(v.to[0])){s.geef[pid]=v.to[0];s.in.push(pid);c.sync()}
        else if(r.kies&&(v.keus==='shot'||v.keus==='punt')){s.keus[pid]=v.keus;s.in.push(pid);c.sync()}}},
    goed(){const s=S(),x=X(),g=s.opts.indexOf(x.q.a),keer=x.q.points===2?2:1,laag=qzLaag(s.opts.length),p={},tijd={},allen=s.in.length===c.pids().length;let snel=null;
      x.voor=foto();const voor=lijst();
      for(const id of c.pids()){const a=x.a[id],ok=!!a&&a.o===g;p[id]=ok?Math.round((1000-(1000-laag)*Math.min(1,a.d/(s.sec*1000)))*keer):0;if(a)tijd[id]=Math.round(a.d);
        if(ok){x.goed[id]=(x.goed[id]||0)+1;x.tijd[id]=(x.tijd[id]||0)+a.d;x.reeks[id]=(x.reeks[id]||0)+1;x.best[id]=Math.max(x.best[id]||0,x.reeks[id]);
          if(!snel||a.d<x.a[snel].d)snel=id;if(!x.snelst||a.d<x.snelst.d)x.snelst={id,d:Math.round(a.d),n:s.n}}
        else x.reeks[id]=0}
      for(const id of c.pids()){const a=x.a[id];s.hist[id]=(s.hist[id]||'').padEnd(s.n-1,'n').slice(0,s.n-1)+(id===snel?'s':p[id]?'g':a?'f':'n')}
      c.optel(p);const na=lijst();na.forEach(r=>r.was=voor.find(q=>q.id===r.id).pl);
      const pub={goed:g,ant:Object.fromEntries(Object.entries(x.a).map(([i,a])=>[i,a.o])),win:p,tijd,snel,reeks:{...x.reeks},st:zwartNu()?null:na,weetje:x.q.weetje,vervalt:false};
      x.na=JSON.stringify({f:foto(),pub});c.fase('goed',{...pub,allen,t0:nu()+250})},
    vervalt(ja){const s=S(),x=X();if(!x.voor||!x.na||!!s.vervalt===ja)return;
      if(ja){terug(x.voor);for(const id of c.pids())s.hist[id]=(s.hist[id]||'').padEnd(s.n-1,'n').slice(0,s.n-1)+'x';
        const l=lijst();l.forEach(r=>r.was=r.pl);Object.assign(s,{win:Object.fromEntries(c.pids().map(i=>[i,0])),snel:null,reeks:{...x.reeks},st:zwartNu()?null:l,vervalt:true})}
      else{const o=JSON.parse(x.na);terug(o.f);Object.assign(s,o.pub)}
      c.sync()},
    stand(){const s=S(),x=X(),l=lijst();l.forEach(r=>{const i=(x.b0||[]).findIndex(q=>q.id===r.id),v=i<0?null:x.b0[i];r.van=i<0?l.indexOf(r):i;r.was=v?v.pl:r.pl;r.bp=r.p-(v?v.p:0)});
      c.fase('stand',{st:l,t0:nu()+300,slot:!!s.zwart&&s.b===s.nb-2})},
    eind(){const s=S(),x=X();if(!x.goed)Object.assign(x,{goed:{},tijd:{},reeks:{},best:{}});const l=lijst(),rol={},laatst=Math.max(...l.map(r=>r.pl));
      l.forEach(r=>{if(r.p>0&&r.pl<=3)rol[r.id]={...QZ.GEEF[r.pl-1]};else if(r.pl===laatst&&r.pl>3)rol[r.id]={kies:true}});
      const top=(o,min=1)=>{const e=Object.entries(o||{}).sort((a,b)=>b[1]-a[1])[0];return e&&e[1]>=min?{id:e[0],v:e[1]}:null};
      c.fase('eind',{lijst:l,t0:nu()+400,rol,geef:{},keus:{},stats:{goed:top(x.goed),reeks:top(x.best,2),snelst:x.snelst||null,n:s.n}})},
    tik(t){const s=S();if(s.ph==='vraag'&&t>s.tot)this.goed()},
    verder(o){const s=S();
      if(s.ph==='uitleg'){if(o&&'zwart' in o){s.zwart=!!o.zwart&&s.nb>1;return c.sync()}this.vraag()}
      else if(s.ph==='vraag')this.goed();
      else if(s.ph==='goed'){if(o&&'vervalt' in o)return this.vervalt(!!o.vervalt);
        if(s.n>=s.max)this.eind();else if(s.n%QZ.BLOK===0)this.stand();else this.vraag()}
      else if(s.ph==='stand')this.vraag()}}}

/* ================= tv ================= */
function QuizTV(c){
  const {st,$,$$,net,kop}=c,S=()=>c.s,Q=()=>(c.inhoud&&c.inhoud.quiz&&c.inhoud.quiz[S().n-1])||{},sp=id=>S().pl.find(p=>p.id===id);
  let stap='',tel=-1,led=-1,klaar=0,was=[],sk='';
  const zet=v=>{if(v===stap)return false;stap=v;const r=$('.qz');if(r)r.dataset.stap=v;return true};
  const prog=()=>{const s=S();return `<div class="qz-prog">${[...Array(s.max)].map((_,i)=>`<i class="${i+1<s.n?'was':i+1===s.n?'nu':''}${i%QZ.BLOK===0&&i?' gat':''}${s.dubs.includes(i+1)?' dub':''}"></i>`).join('')}</div>`};
  const voet=()=>{const s=S();return `<div class="qz-voet">${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}" style="--k:${hex(p.c)}"><div class="qz-b">${band(p)}<i></i></div><div><b>${esc(p.n)}</b><em></em><small></small></div></div>`).join('')}<div class="qz-klok"><div class="qz-led">${'<i></i>'.repeat(10)}</div><b></b></div></div>`};
  const dubTekst=s=>s.dubs.length&&s.blokken.every(b=>s.dubs.filter(d=>d>=b.van&&d<=b.tot).join()===String(b.tot))?'De laatste vraag van elke sector telt dubbel':s.dubs.length?'Bij DUBBELE PUNTEN telt de vraag twee keer':'';
  const H={
    uitleg(){const s=S();if(s.kort)return kop('Volgende spel')+`<div class="vlak qz-uit kort"><h1>Pubquiz</h1><ol><li>Pak je telefoon erbij. We beginnen zo.</li></ol><aside></aside><div class="qz-klaar"><span>Tik op je telefoon als je er klaar voor bent</span>${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}">${band(p)}<b>${esc(p.n)}</b></div>`).join('')}</div></div>`;const wk=typeof PUNT!=='undefined'?PUNT:[10,8,6,5,4],r=['De vraag staat op tv, je antwoord geef je op je telefoon','Je eerste tik telt, je kunt niet meer wisselen','Goed is 500 tot 1000 quizpunten: hoe sneller, hoe meer','Fout of te laat is nul',dubTekst(s),s.zwart?'In de laatste sector gaat de stand op zwart':'',`Je eindplaats levert ${wk.slice(0,-1).join(', ')} of ${wk[wk.length-1]} WK-punten op`].filter(Boolean);
      return kop('Volgende spel')+`<div class="vlak qz-uit"><h1>Pubquiz</h1><ol>${r.map((x,i)=>`<li style="animation-delay:${.3+i*.3}s">${esc(x)}</li>`).join('')}</ol>
      <aside>${s.blokken.map((b,i)=>`<div style="animation-delay:${.6+i*.25}s"><i>${i+1}</i><span>${esc(b.naam||'Sector '+(i+1))}<small>${b.tot-b.van+1} vragen, ${b.sec} seconden per vraag${s.twee&&s.twee.includes(i)?', snelheid telt minder':''}</small></span></div>`).join('')}
      <p><b>Shots na afloop</b>1e geeft 1 zware, 2e 1 middel, 3e 1 lichte. De laatste kiest: middel shot of 1 strafpunt.</p></aside>
      <div class="qz-klaar"><span>Tik op je telefoon als je er klaar voor bent</span>${s.pl.map(p=>`<div class="qz-p" data-p="${p.id}">${band(p)}<b>${esc(p.n)}</b></div>`).join('')}</div></div>`},
    vraag(){const s=S(),q=Q(),n=s.opts.length,b=s.blokken[s.b]||{},pic=s.pic&&(q.img||q.svg);
      return kop('Pubquiz',`Sector ${s.b+1}${b.naam?': '+b.naam:''}`)+`<div class="vlak qz${pic?' pic':''}${n===2?' n2':''}${s.ph==='goed'?' ont':''}" data-stap="">${prog()}
      <div class="qz-bk"><small>Sector ${s.b+1} van ${s.nb}</small><h1>${esc(b.naam||'Sector '+(s.b+1))}</h1><p>${b.tot-b.van+1} vragen · ${b.sec} seconden per vraag${s.dubs.includes(b.tot)?' · de laatste telt dubbel':''}${s.zwart&&s.b===s.nb-1?' · de stand is op zwart':''}</p></div>
      <div class="qz-vk${s.dub?' dub':''}"><small>Vraag</small><b>${s.n}</b>${s.dub?'<em>Dubbele punten</em>':`<span>van ${s.max}</span>`}</div>
      <div class="qz-hoofd"><div class="qz-nr">Vraag ${s.n} van ${s.max}${s.dub?'<em>Dubbele punten</em>':''}</div><h2>${esc(s.q)}</h2></div>
      ${pic?`<figure class="qz-fig ${esc(s.fx)}">${q.svg||`<img src="${esc(q.img)}" alt="" style="transform-origin:${esc(q.fxp||'50% 50%')}">`}</figure>`:''}
      <div class="qz-opts">${s.opts.map((o,i)=>`<div class="qz-o" data-i="${i}" style="--q:${VORM[qzVorm(i,n)][0]};--d:${i}">${vorm(qzVorm(i,n))}<span>${esc(o)}</span><div class="qz-wie"></div></div>`).join('')}</div>
      <div class="qz-weetje"></div>${voet()}</div>`},
    stand(){const s=S(),b=s.blokken[s.b]||{},vlg=s.blokken[s.b+1];
      return kop('Pubquiz',`Tussenstand na sector ${s.b+1}`)+`<div class="vlak qz-st"><h1>Tussenstand</h1><p class="qz-sub">na sector ${s.b+1}${b.naam?': '+esc(b.naam):''}</p>
      <div class="qz-toren" style="height:${s.st.length*124}px">${s.st.map((r,i)=>{const p=sp(r.id);return `<div class="qz-rij" data-p="${r.id}" data-van="${r.van}" data-naar="${i}" style="--k:${hex(p.c)};--y:${r.van}"><i>${r.was}</i>${band(p)}<b>${esc(p.n)}</b>${qzHist(s.hist[r.id],s.n,s.dubs)}<u>+${r.bp}<small>deze sector</small></u><strong>${r.p-r.bp}</strong><em></em></div>`}).join('')}</div>
      <p class="qz-slot">${s.slot?`<b>Laatste sector${vlg&&vlg.naam?': '+esc(vlg.naam):''}.</b> Vanaf nu gaat de stand op zwart.`:vlg?`Hierna: sector ${s.b+2}${vlg.naam?', '+esc(vlg.naam):''}`:''}</p></div>`},
    eind(){const s=S(),L=s.lijst,pod=[1,0,2].filter(i=>L[i]),R=Object.keys(s.rol||{}),St=s.stats||{};
      const blok=i=>{const r=L[i],p=sp(r.id);return `<div class="qz-trap t${i}" data-e="${i}" style="--k:${hex(p.c)}">${band(p)}<b>${esc(p.n)}</b><span>${r.p}<small>quizpunten</small></span><div><i>${r.pl}</i></div></div>`};
      const rij=i=>{const r=L[i],p=sp(r.id);return `<div class="qz-rest" data-e="${i}" style="--k:${hex(p.c)}"><i>${r.pl}</i>${band(p)}<b>${esc(p.n)}</b><span>${r.p}</span></div>`};
      const stat=[St.goed&&`<div><small>Meeste goed</small><b>${esc(sp(St.goed.id).n)}</b>${St.goed.v} van ${St.n}</div>`,St.snelst&&`<div><small>Snelste antwoord</small><b>${esc(sp(St.snelst.id).n)}</b>${qzSec(St.snelst.d)} s</div>`,St.reeks&&`<div><small>Langste reeks</small><b>${esc(sp(St.reeks.id).n)}</b>${St.reeks.v} op rij</div>`].filter(Boolean).join('');
      return kop('Pubquiz','Einduitslag')+`<div class="vlak qz-eind"><div class="qz-podium">${pod.map(blok).join('')}<div class="qz-duel">${L.length>1?`${band(sp(L[0].id))}<b>Wie wint de pubquiz?</b>${band(sp(L[1].id))}`:''}</div></div>
      <div class="qz-zij">${L.slice(3).map((_,i)=>rij(i+3)).join('')}<div class="qz-stat">${stat}</div>
      <div class="qz-shots">${R.length?'<h2>Shots</h2>':''}${L.filter(r=>s.rol[r.id]).map(r=>`<p data-r="${r.id}"></p>`).join('')}<small>De stand zie je zo in de race</small></div></div></div>`}};
  H.goed=H.vraag;
  /* voet van het vraagscherm: wie is binnen, punten en plekken */
  const vulVoet=()=>{const s=S(),t=s.ph==='goed'?net.now()-s.t0:-1,pt=t>=QZ.ONT.punt,stn=t>=QZ.ONT.stand&&s.st,vlg=stn?s.st.map(r=>r.id):s.vol||s.pl.map(p=>p.id);
    s.pl.forEach(p=>{const o=$(`.qz-voet [data-p="${p.id}"]`);if(!o)return;const em=o.querySelector('em'),sm=o.querySelector('small'),pk=o.querySelector('.qz-b i');o.style.setProperty('--x',Math.max(0,vlg.indexOf(p.id)));
      if(s.ph==='vraag'){const j=s.in.includes(p.id);o.classList.toggle('ja',j);em.textContent=j?'binnen':''}
      else{const w=(s.win&&s.win[p.id])||0,geen=!s.ant||s.ant[p.id]==null,r=stn&&s.st.find(q=>q.id===p.id);o.classList.add('ja');
        o.classList.toggle('plus',pt&&w>0);o.classList.toggle('nul',pt&&!w);o.classList.toggle('snel',pt&&s.snel===p.id);
        em.textContent=pt?(s.vervalt?'telt niet':w?'+'+w:geen?'te laat':'fout'):geen?'te laat':'binnen';pk.textContent=r?r.pl:'';
        sm.innerHTML=r?`${r.p}${r.was>r.pl?` <u class="op">▲${r.was-r.pl}</u>`:r.was<r.pl?` <u class="neer">▼${r.pl-r.was}</u>`:''}`:pt&&s.tijd&&s.tijd[p.id]!=null&&w?qzSec(s.tijd[p.id])+' s':''}})};
  const vulShots=()=>{const s=S();if(!s.rol)return;for(const id in s.rol){const o=$(`.qz-shots [data-r="${id}"]`);if(!o)continue;const r=s.rol[id],n=esc(sp(id).n),pl=s.lijst.find(q=>q.id===id).pl,g=s.geef[id],k=s.keus[id];let h;
      if(r.w)h=g?`<b>${n}</b> geeft 1 ${r.w} aan <b>${esc(sp(g).n)}</b>`:`<b>${n}</b> (${pl}e) deelt 1 ${r.w} uit${r.x?`<small>${r.x}</small>`:''}`;
      else h=k?`<b>${n}</b> neemt ${k==='punt'?'1 strafpunt':'de middel shot'}`:`<b>${n}</b> (laatste) kiest: middel shot of 1 strafpunt`;
      const kl=(g||k)?'ja':'';if(o.innerHTML!==h){o.innerHTML=h;if(kl&&o.className!==kl&&net.now()-s.t0>qzPod(s.lijst.length).shots)qzSnd('shot')}o.className=kl+(k==='punt'?' punt':'')}};
  return {
    html(){stap='';tel=-1;led=-1;klaar=0;was=[];const s=S();sk=s.k;return (H[s.ph]||H.uitleg)()},
    bij(){const s=S();
      if(s.ph==='uitleg'){$$('.qz-klaar [data-p]').forEach(o=>o.classList.toggle('ja',s.in.includes(o.dataset.p)));if(s.in.length>klaar)qzSnd('klaar');klaar=s.in.length;
        const z=$('.qz-uit ol');if(z){const li=[...z.children].find(x=>/op zwart/.test(x.textContent));if(li)li.hidden=!s.zwart}}
      if(s.ph==='vraag'){if(s.in.length>was.length&&stap==='open')qzSnd('binnen');was=[...s.in];vulVoet()}
      if(s.ph==='goed'){vulVoet();const r=$('.qz');if(r){r.classList.toggle('vervalt',!!s.vervalt);const w=$('.qz-weetje');if(w&&r.classList.contains('s4'))w.textContent=s.vervalt?'Deze vraag telt niet mee':s.weetje||''}}
      if(s.ph==='eind')vulShots()},
    lus(n){const s=S(),r=$('.qz');
      if(s.ph==='vraag'&&r){const einde=s.t0+s.sec*1000,v=n<s.tq-(s.dub?QZ.KAARTDUB:QZ.KAART)?'blok':n<s.tq?'kaart':n<s.t0?'lees':n<einde?'open':'dicht';
        if(zet(v)){if(v==='blok')qzSnd('blok');if(v==='kaart'){qzSnd('kaart');if(s.dub)qzSnd('dubbel')}if(v==='lees')qzSnd('lees');if(v==='open')qzSnd('open');if(v==='dicht')qzSnd('dicht');vulVoet()}
        const rest=v==='open'?einde-n:v==='dicht'?0:s.sec*1000,cc=Math.ceil(rest/1000),ll=Math.ceil(10*rest/(s.sec*1000)),kb=$('.qz-klok b');
        if(cc!==tel&&kb){tel=cc;kb.textContent=cc;const k=$('.qz-klok');k.classList.toggle('krap',v==='open'&&cc<=5);if(v==='open'&&cc<=5&&cc>0){qzSnd('tik',cc);kb.style.animation='none';kb.offsetWidth;kb.style.animation=''}}
        if(ll!==led){led=ll;$$('.qz-led i').forEach((o,i)=>o.classList.toggle('uit',i>=ll))}
        const f=v==='open'?Math.min(1,Math.max(0,(n-s.t0)/(s.sec*1000))):v==='dicht'?1:0,fig=$('.qz-fig');
        if(fig){if(s.fx==='zoom'){const im=fig.querySelector('img,svg'),z=Q().zoom||7;if(im)im.style.transform=`scale(${(1+(z-1)*Math.pow(1-f,1.7)).toFixed(3)})`}
          if(s.fx==='teken')fig.querySelectorAll('.teken').forEach(p=>p.style.strokeDashoffset=Math.max(0,1-f/.8).toFixed(4))}}
      if(s.ph==='goed'&&r){const t=n-s.t0,O=QZ.ONT,nu=t>=O.stand?4:t>=O.punt?3:t>=O.goed?2:t>=O.keus?1:0,had=+(r.dataset.s||-1);
        if(nu>had){r.dataset.s=nu;if(had<0){r.dataset.stap='dicht';const kb=$('.qz-klok b');if(kb)kb.textContent='0';$$('.qz-led i').forEach(o=>o.classList.add('uit'));
            const b=document.createElement('div');b.className='qz-tijd';b.textContent=s.allen?'Iedereen is binnen':'Tijd!';r.append(b);const fig=$('.qz-fig');if(fig){fig.classList.add('klaar');const im=fig.querySelector('img,svg');if(im&&s.fx==='zoom')im.style.transform='scale(1)';fig.querySelectorAll('.teken').forEach(p=>p.style.strokeDashoffset=0)}}
          for(let i=Math.max(1,had+1);i<=nu;i++){r.classList.add('s'+i);const vers=i===nu&&t<[0,O.keus,O.goed,O.punt,O.stand][i]+600;
            if(i===1){s.pl.forEach(p=>{const a=s.ant[p.id];if(a==null)return;const w=$(`.qz-o[data-i="${a}"] .qz-wie`);if(w){const d=document.createElement('div');d.dataset.p=p.id;d.style.animationDelay=(vers?w.parentNode.parentNode.querySelectorAll('.qz-wie>div').length*.13:0)+'s';d.innerHTML=band(p);w.append(d)}});vers&&qzSnd('keus')}
            if(i===2){$$('.qz-o').forEach(o=>o.classList.add(+o.dataset.i===s.goed?'goed':'mis'));vers&&qzSnd('goed')}
            if(i===3){if(s.snel){const d=$(`.qz-wie [data-p="${s.snel}"]`);d&&d.classList.add('snel')}vers&&qzSnd('punt')}
            if(i===4){const w=$('.qz-weetje');if(w)w.textContent=s.vervalt?'Deze vraag telt niet mee':s.weetje||'';vers&&s.st&&qzSnd('stand')}}
          vulVoet()}}
      if(s.ph==='stand'){const o=$('.qz-st');if(o&&!o.classList.contains('na')&&n-s.t0>=QZ.STAND){o.classList.add('na');const top=s.st[0]?s.st[0].p:0;if(n-s.t0<QZ.STAND+600)qzSnd('stand');
          $$('.qz-rij').forEach(e=>{const r=s.st.find(q=>q.id===e.dataset.p);e.style.setProperty('--y',e.dataset.naar);e.querySelector('i').textContent=r.pl;e.querySelector('strong').textContent=r.p;e.querySelector('em').textContent=r.pl===1?'leider':'-'+(top-r.p);e.classList.toggle('op',s.b>0&&r.was>r.pl);e.classList.toggle('neer',s.b>0&&r.was<r.pl)})}}
      if(s.ph==='eind'){const o=$('.qz-eind');if(!o)return;const t=n-(s.t0||0),T=qzPod(s.lijst.length),vers=u=>t<u+600;
        $$('.qz-eind [data-e]').forEach(e=>{const i=+e.dataset.e;if(t>=T[i]&&!e.classList.contains('op')){e.classList.add('op');if(i>1&&vers(T[i]))qzSnd('pod')}});
        if(T.duel!=null&&t>=T.duel&&!o.classList.contains('e-duel')){o.classList.add('e-duel');if(vers(T.duel))qzSnd('roffel',QZ.POD.win/1000)}
        if(t>=T.win&&!o.classList.contains('e-win')){o.classList.add('e-win');if(vers(T.win)){qzSnd('win');const k=document.createElement('div');k.className='qz-conf';const kl=s.pl.map(p=>hex(p.c));
            k.innerHTML=[...Array(70)].map((_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${kl[i%kl.length]};animation-delay:${(Math.random()*1.6).toFixed(2)}s;animation-duration:${(2.6+Math.random()*2.2).toFixed(2)}s;--r:${Math.round(Math.random()*720-360)}deg"></i>`).join('');o.append(k);setTimeout(()=>k.remove(),7000)}}
        if(t>=T.shots&&!o.classList.contains('e-shots')){o.classList.add('e-shots');vulShots()}}}}}

/* ================= telefoon ================= */
function QuizTel(c){
  const {root,tm,net}=c;let s=null,sleutel='',wek=0,doel=null;
  const wie=()=>c.wie,ik=()=>s.pl.find(p=>p.id===wie()),nm=id=>(s.pl.find(p=>p.id===id)||{}).n||'?';
  const zet=(key,html)=>{if(key===sleutel&&tm.querySelector('.qzt'))return;sleutel=key;tm.innerHTML=`<div class="qzt">${html}</div>`};
  const strip=(tot=99)=>qzHist(((s.hist&&s.hist[wie()])||'').slice(0,tot),s.max,s.dubs||[]);
  const tegel=(i,extra='')=>{const n=s.opts.length;return `<div class="qzt-keus" style="--q:${VORM[qzVorm(i,n)][0]}">${vorm(qzVorm(i,n))}<span>${esc(s.opts[i])}</span></div>${extra}`};
  const nr=()=>`<div class="qzt-nr">Vraag ${s.n} van ${s.max}${s.dub?'<em>Dubbele punten</em>':''}</div>`;
  const F={
    uitleg(){const j=s.in.includes(wie())||!!c.lok[s.k];zet('u'+s.k+j,`<div class="mid">${band(ik())}<h2>Pubquiz</h2><p>${j?'Je staat klaar. Kijk op de tv voor de uitleg.':'Straks tik je hier op het goede antwoord. Je eerste tik telt.'}</p></div>${j?'':'<button class="hfd" data-qk>Ik ben er klaar voor</button>'}`)},
    vraag(n,na){const mijn=c.lok[s.k],al=(mijn&&mijn.o!=null)||s.in.includes(wie()),einde=s.t0+s.sec*1000;
      if(n<s.t0){na(s.t0);return zet(s.k+'lees',nr()+`<div class="mid"><h2>${esc(s.q)}</h2><p>De antwoorden komen eraan</p></div>`+strip())}
      if(al)return zet(s.k+'al'+s.in.length,nr()+`<div class="mid">${mijn&&mijn.o!=null?tegel(mijn.o):''}<h2>Antwoord binnen</h2><p>${mijn&&mijn.t?'Na '+qzSec(Math.max(0,mijn.t-s.t0))+' seconden. ':''}${s.in.length} van ${s.pl.length} binnen.</p></div>`+strip());
      if(n>=einde+300)return zet(s.k+'laat',nr()+`<div class="mid"><h2>Te laat</h2><p>De tijd is om.</p></div>`+strip());
      na(einde+300);zet(s.k+'open',nr()+`<p class="qzt-vr">${esc(s.q)}</p><div class="qzt-tijd"><i style="animation-duration:${Math.max(0,einde-n)}ms;--van:${Math.max(0,Math.min(1,(einde-n)/(s.sec*1000))).toFixed(3)}"></i></div><div class="qzt-q n${s.opts.length}">${s.opts.map((o,i)=>`<button data-qa="${i}" style="--q:${VORM[qzVorm(i,s.opts.length)][0]}">${vorm(qzVorm(i,s.opts.length))}<span>${esc(o)}</span></button>`).join('')}</div>`)},
    goed(n,na){const a=s.ant?s.ant[wie()]:null,tG=s.t0+QZ.ONT.goed+250,tS=s.t0+QZ.ONT.stand+300;
      if(n<tG){na(tG);return zet(s.k+'sp',nr()+`<div class="mid">${a!=null?tegel(a):''}<h2>${a!=null?'Spannend':'Geen antwoord'}</h2><p>Kijk op de tv</p></div>`+strip(s.n-1))}
      const ok=a===s.goed,w=s.win[wie()]||0,r=s.st&&s.st.find(q=>q.id===wie()),laat=n>=tS;if(!laat)na(tS);let pos='';
      if(laat&&r){const top=s.st[0],voor=s.st[s.st.indexOf(r)-1];pos=`<p class="qzt-pos">Je staat <b>${r.pl}e</b>${r.pl===1?(s.st[1]?`, ${r.p-s.st[1].p} punten voor op ${esc(nm(s.st[1].id))}`:''):voor?`, ${voor.p-r.p} punten achter ${esc(nm(voor.id))}`:''}</p>`}
      else if(laat&&!s.st&&s.zwart)pos='<p class="qzt-pos">De stand is op zwart</p>';
      const soort=s.vervalt?'geen':a==null?'geen':ok?'goed':'fout';
      zet(s.k+'r'+soort+w+laat+s.snel,`<div class="qzt-res ${soort}">${s.vervalt?'<h2>Telt niet mee</h2><p>Deze vraag is vervallen.</p>':a==null?`<h2>Geen antwoord</h2><p>Het was: ${esc(s.opts[s.goed])}</p>`:ok?`<h2>Goed</h2><strong>+${w}</strong>${s.snel===wie()?'<em>Snelste antwoord</em>':''}<p>${s.tijd&&s.tijd[wie()]!=null?qzSec(s.tijd[wie()])+' seconden':''}${(s.reeks&&s.reeks[wie()]>1)?' · '+s.reeks[wie()]+' op rij':''}</p>`:`<h2>Fout</h2><p>Het was: ${esc(s.opts[s.goed])}</p>`}${pos}</div>`+strip())},
    stand(n,na){const t=s.t0+QZ.STAND+1400,r=s.st.find(q=>q.id===wie());if(n<t||!r){na(t);return zet(s.k+'w',`<div class="mid">${band(ik())}<h2>Tussenstand</h2><p>Kijk op de tv</p></div>`+strip())}
      zet(s.k+'s',`<div class="mid">${band(ik())}<h2>Je staat ${r.pl}e</h2><p>${r.p} quizpunten, waarvan ${r.bp} in deze sector</p>${s.slot?'<p>Vanaf nu gaat de stand op zwart.</p>':''}</div>`+strip())},
    eind(n,na){const L=s.lijst,i=L.findIndex(q=>q.id===wie()),T=qzPod(L.length),t0=s.t0||0,tI=t0+(T[i]||0)+900,tR=t0+T.shots+300,r=L[i],rol=s.rol&&s.rol[wie()];
      if(!r||n<tI){na(tI);return zet(s.k+'w',`<div class="mid">${band(ik())}<h2>Einduitslag</h2><p>Kijk op de tv</p></div>`+strip())}
      const kopje=`<h2>Je bent ${r.pl}e in de pubquiz</h2><p>${r.p} quizpunten. De stand in het WK zie je straks in de race op tv.</p>`;
      if(!rol||n<tR){if(rol)na(tR);return zet(s.k+'e',`<div class="mid">${band(ik())}${kopje}</div>`+strip())}
      if(rol.w){const g=s.geef[wie()]||(c.lok[s.k]&&c.lok[s.k].to&&c.lok[s.k].to[0]);if(g)return zet(s.k+'g'+g,`<div class="mid">${band(ik())}<h2>Uitgedeeld</h2><p>1 ${rol.w} voor ${esc(nm(g))}</p></div>`);
        return zet(s.k+'k'+doel,`${kopje}<h2>Deel 1 ${rol.w} uit</h2>${rol.x?`<p>${rol.x}</p>`:''}${s.pl.filter(p=>p.id!==wie()).map(p=>`<button class="kn ${doel===p.id?'aan':''}" data-qg="${p.id}" style="--k:${hex(p.c)}">${band(p)}${esc(p.n)}</button>`).join('')}<button class="hfd" data-qz="geef" ${doel?'':'disabled'}>Uitdelen</button>`)}
      const k=s.keus[wie()]||(c.lok[s.k]&&c.lok[s.k].keus);if(k)return zet(s.k+'c'+k,`<div class="mid">${band(ik())}<h2>${k==='punt'?'1 strafpunt':'Proost'}</h2><p>${k==='punt'?'Ivo trekt 1 punt van je af.':'Neem een middel shot.'}</p></div>`);
      zet(s.k+'c',`${kopje}<h2>Jij bent laatste. Kies:</h2><button class="hfd" data-qz="shot">Ik neem een middel shot</button><button class="kn" data-qz="punt">Ik neem 1 strafpunt</button>`)}};
  const teken=ns=>{if(ns)s=ns;clearTimeout(wek);if(!s||s.g!=='quiz'||!wie()||!ik())return;const n=net.now(),na=t=>{if(t>n)wek=setTimeout(()=>teken(),Math.min(t-n+20,6e5))};(F[s.ph]||F.uitleg)(n,na)};
  root.addEventListener('pointerdown',e=>{if(!s||s.g!=='quiz'||s.ph!=='vraag')return;const b=e.target.closest('[data-qa]');if(!b||c.lok[s.k]!=null||s.in.includes(wie()))return;
    const t=net.now();if(t<s.t0-500||t>s.t0+s.sec*1000+300)return;c.stuur({o:+b.dataset.qa,t});teken()});
  root.addEventListener('click',e=>{if(!s||s.g!=='quiz')return;const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if('qk' in d){c.stuur({klaar:1});teken()}
    else if(d.qg){doel=doel===d.qg?null:d.qg;teken()}
    else if(d.qz==='geef'&&doel){c.stuur({to:[doel]});teken()}
    else if(d.qz==='shot'||d.qz==='punt'){c.stuur({keus:d.qz});teken()}});
  net.on('s',v=>{let n;try{n=typeof v==='string'?JSON.parse(v):null}catch{}if(!n)return;if(!s||n.k!==s.k)doel=null;s=n;if(s.g==='quiz')teken();else clearTimeout(wek)});
  return {teken}}

/* ================= bediening ================= */
function QuizBaas(s,h){const n=h.net.now(),nm=id=>(s.pl.find(p=>p.id===id)||{}).n||'?',mist=()=>s.pl.filter(p=>!s.in.includes(p.id)).map(p=>p.n),
    binnen=w=>`<p>${s.in.length} van ${s.pl.length} ${w}${s.in.length<s.pl.length?'. Nog niet: '+esc(en(mist())):''}</p>`,chip=(o,t,aan)=>`<button data-a="verder" data-o='${o}' class="${aan?'aan':''}">${t}</button>`;
  switch(s.ph){
    case 'uitleg':return binnen('klaar')+`<div class="chips">${chip('{"zwart":true}','Laatste sector: stand op zwart',s.zwart)}${chip('{"zwart":false}','Stand blijft zichtbaar',!s.zwart)}</div>`+h.v('Start de quiz');
    case 'vraag':return `<p><b>Vraag ${s.n} van ${s.max}${s.dub?', dubbele punten':''}</b></p><p>${esc(s.q)}</p>`+binnen('binnen')+h.v(n<s.t0?'Sla het wachten over':'Niet langer wachten');
    case 'goed':{const klaar=s.t0+QZ.ONT.stand+400;if(n<klaar){h.straks(klaar-n+30);return '<p>De onthulling loopt op tv.</p>'}
      return `<p><b>Antwoord: ${esc(s.opts[s.goed])}</b></p>${s.weetje?`<p>${esc(s.weetje)}</p>`:''}<p>Goed: ${esc(en(s.pl.filter(p=>s.ant[p.id]===s.goed).map(p=>p.n))||'niemand')}</p>`+h.v(s.n>=s.max?'Toon de einduitslag':s.n%QZ.BLOK===0?'Toon de tussenstand':'Volgende vraag')+`<div class="chips">${s.vervalt?chip('{"vervalt":false}','Vraag toch laten tellen'):chip('{"vervalt":true}','Vraag laten vervallen')}</div>`}
    case 'stand':{const klaar=s.t0+QZ.STAND+1200;if(n<klaar){h.straks(klaar-n+30);return '<p>De tussenstand loopt op tv.</p>'}return h.v(`Start sector ${s.b+2}`)}
    case 'eind':{const T=qzPod(s.lijst.length),klaar=(s.t0||0)+T.win+600;if(n<klaar)h.straks(klaar-n+30);const R=Object.keys(s.rol||{}),open=R.filter(i=>!s.geef[i]&&!s.keus[i]).map(nm),punt=R.filter(i=>s.keus[i]==='punt').map(nm);
      return `<h2>Vul deze uitslag in bij je scorebord</h2><ol>${s.lijst.map(r=>`<li><b>${r.pl}. ${esc(nm(r.id))}</b></li>`).join('')}</ol>${punt.length?`<p><b>${esc(en(punt))} koos 1 strafpunt.</b> Trek dat af in het scorebord.</p>`:''}${R.length?`<p>${open.length?'Nog bezig met de shots: '+esc(en(open)):'Alle shots zijn uitgedeeld.'}</p>`:''}`+h.v('Terug naar het beginscherm')}}
  return null}

;Object.assign(window,{fbNet,memNet,Motor,TV,Telefoon,Baas,Snd,qrcode,PL0,SPEL,COLORS});})();