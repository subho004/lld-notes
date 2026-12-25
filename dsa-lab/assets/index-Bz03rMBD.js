var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&se(ee,t.startTime-e)}}}var te=!1,x=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function se(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,se(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function ne(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:(e=Se&&e[Se]||e[`@@iterator`],typeof e==`function`?e:null)}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case he:return t=e.displayName||null,t===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,w=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Oe=[],ke=-1;function Ae(e){return{current:e}}function je(e){0>ke||(e.current=Oe[ke],Oe[ke]=null,ke--)}function E(e,t){ke++,Oe[ke]=e.current,e.current=t}var Me=Ae(null),Ne=Ae(null),Pe=Ae(null),Fe=Ae(null);function Ie(e,t){switch(E(Pe,t),E(Ne,e),E(Me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}je(Me),E(Me,e)}function Le(){je(Me),je(Ne),je(Pe)}function Re(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,E(Fe,e)),t=Me.current;var n=dp(t,e.type);t!==n&&(E(Ne,e),E(Me,n))}function ze(e){Ne.current===e&&(je(Me),je(Ne)),Fe.current===e&&(je(Fe),sh._currentValue=De)}var Be,Ve;function He(e){if(Be===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Be=t&&t[1]||``,Ve=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Be+e+Ve}var Ue=!1;function We(e,t){if(!e||Ue)return``;Ue=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ue=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?He(n):``}function Ge(e,t){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He(`Lazy`);case 13:return e.child!==t&&t!==null?He(`Suspense Fallback`):He(`Suspense`);case 19:return He(`SuspenseList`);case 0:case 15:return We(e.type,!1);case 11:return We(e.type.render,!1);case 1:return We(e.type,!0);case 31:return He(`Activity`);case 30:return He(`ViewTransition`);default:return``}}function Ke(e){try{var t=``,n=null;do t+=Ge(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var qe=Object.prototype.hasOwnProperty,Je=t.unstable_scheduleCallback,Ye=t.unstable_cancelCallback,Xe=t.unstable_shouldYield,Ze=t.unstable_requestPaint,Qe=t.unstable_now,$e=t.unstable_getCurrentPriorityLevel,et=t.unstable_ImmediatePriority,tt=t.unstable_UserBlockingPriority,nt=t.unstable_NormalPriority,rt=t.unstable_LowPriority,it=t.unstable_IdlePriority,at=t.log,ot=t.unstable_setDisableYieldValue,st=null,ct=null;function lt(e){if(typeof at==`function`&&ot(e),ct&&typeof ct.setStrictMode==`function`)try{ct.setStrictMode(st,e)}catch{}}var ut=Math.clz32?Math.clz32:pt,dt=Math.log,ft=Math.LN2;function pt(e){return e>>>=0,e===0?32:31-(dt(e)/ft|0)|0}var mt=256,ht=262144,gt=4194304;function _t(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function vt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=_t(n))):i=_t(o):i=_t(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=_t(n))):i=_t(o)):i=_t(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function yt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ut(n),i=1<<r;t|=e[r],n&=~i}return t}function xt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function St(){var e=gt;return gt<<=1,!(gt&62914560)&&(gt=4194304),e}function Ct(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ut(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Et(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Et(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ut(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ut(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ot(e,t){var n=t&-t;return n=n&42?1:kt(n),(n&(e.suspendedLanes|t))===0?n:0}function kt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function At(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function jt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Mt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Nt=Math.random().toString(36).slice(2),Pt=`__reactFiber$`+Nt,Ft=`__reactProps$`+Nt,It=`__reactContainer$`+Nt,Lt=`__reactEvents$`+Nt,Rt=`__reactListeners$`+Nt,zt=`__reactHandles$`+Nt,Bt=`__reactResources$`+Nt,D=`__reactMarker$`+Nt,O=`__reactLoad$`+Nt;function k(e){delete e[Pt],delete e[Ft],delete e[Rt],delete e[zt]}function A(e){var t;if(t=e[Pt])return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Pt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function j(e){if(e=e[Pt]||e[It]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Vt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Ht(e){var t=e[Bt];return t||=e[Bt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ut(e){e[D]=!0}function M(e){e[O]=void 0}var Wt=new Set,Gt={};function Kt(e,t){N(e,t),N(e+`Capture`,t)}function N(e,t){for(Gt[e]=t,e=0;e<t.length;e++)Wt.add(t[e])}var qt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Jt={},Yt={};function P(e){return qe.call(Yt,e)?!0:qe.call(Jt,e)?!1:qt.test(e)?Yt[e]=!0:(Jt[e]=!0,!1)}var F=!1;function Xt(){var e=F;return F=!1,e}function Zt(e,t,n){if(P(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function I(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function L(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Qt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function $t(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function en(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function tn(e){if(!e._valueTracker){var t=$t(e)?`checked`:`value`;e._valueTracker=en(e,t,``+e[t])}}function nn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=$t(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var rn=/[\n"\\]/g;function an(e){return e.replace(rn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function on(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Qt(t)):e.value!==``+Qt(t)&&(e.value=``+Qt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):cn(e,Qt(n)):o===`number`&&e.value==t?cn(e,Qt(e.value)):cn(e,Qt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Qt(s):e.removeAttribute(`name`)}function sn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){tn(e);return}n=n==null?``:``+Qt(n),t=t==null?n:``+Qt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),tn(e)}function cn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function ln(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Qt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function un(e,t,n){t!=null&&(t=``+Qt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Qt(n)}function dn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Ee(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=Qt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),tn(e)}function fn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var pn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function mn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||pn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function hn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,F=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(mn(e,i,r),F=!0)}else for(var a in t)t.hasOwnProperty(a)&&mn(e,a,t[a])}function gn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var _n=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),vn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yn(e){return vn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function bn(){}var xn=null;function Sn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cn=null,wn=null;function Tn(e){var t=j(e);if(t&&(e=t.stateNode)){var n=e[Ft]||null;switch(e=t.stateNode,t.type){case`input`:if(on(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+an(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Ft]||null;if(!i)throw Error(s(90));on(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&nn(r)}break;case`textarea`:un(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&ln(e,!!n.multiple,t,!1)}}}var En=!1;function Dn(e,t,n){if(En)return e(t,n);En=!0;try{return e(t)}finally{if(En=!1,(Cn!==null||wn!==null)&&(zd(),Cn&&(t=Cn,e=wn,wn=Cn=null,Tn(t),e)))for(t=0;t<e.length;t++)Tn(e[t])}}function On(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ft]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var kn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,An=!1;if(kn)try{var jn={};Object.defineProperty(jn,"passive",{get:function(){An=!0}}),window.addEventListener(`test`,jn,jn),window.removeEventListener(`test`,jn,jn)}catch{An=!1}var Mn=null,Nn=null,Pn=null;function Fn(){if(Pn)return Pn;var e,t=Nn,n=t.length,r,i=`value`in Mn?Mn.value:Mn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Pn=i.slice(e,1<r?1-r:void 0)}function In(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ln(){return!0}function Rn(){return!1}function zn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Ln:Rn,this.isPropagationStopped=Rn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Ln)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Ln)},persist:function(){},isPersistent:Ln}),t}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vn=zn(Bn),Hn=C({},Bn,{view:0,detail:0}),Un=zn(Hn),Wn,Gn,Kn,qn=C({},Hn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ir,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Kn&&(Kn&&e.type===`mousemove`?(Wn=e.screenX-Kn.screenX,Gn=e.screenY-Kn.screenY):Gn=Wn=0,Kn=e),Wn)},movementY:function(e){return`movementY`in e?e.movementY:Gn}}),Jn=zn(qn),Yn=zn(C({},qn,{dataTransfer:0})),Xn=zn(C({},Hn,{relatedTarget:0})),Zn=zn(C({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0})),Qn=zn(C({},Bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),$n=zn(C({},Bn,{data:0})),er={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},tr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},nr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function rr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=nr[e])?!!t[e]:!1}function ir(){return rr}var ar=zn(C({},Hn,{key:function(e){if(e.key){var t=er[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=In(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?tr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ir,charCode:function(e){return e.type===`keypress`?In(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?In(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),or=zn(C({},qn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),sr=zn(C({},Bn,{submitter:0})),cr=zn(C({},Hn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ir})),lr=zn(C({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),ur=zn(C({},qn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),dr=zn(C({},Bn,{newState:0,oldState:0,source:0})),fr=[9,13,27,32],pr=kn&&`CompositionEvent`in window,mr=null;kn&&`documentMode`in document&&(mr=document.documentMode);var hr=kn&&`TextEvent`in window&&!mr,gr=kn&&(!pr||mr&&8<mr&&11>=mr),_r=` `,vr=!1;function yr(e,t){switch(e){case`keyup`:return fr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function br(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var xr=!1;function Sr(e,t){switch(e){case`compositionend`:return br(t);case`keypress`:return t.which===32?(vr=!0,_r):null;case`textInput`:return e=t.data,e===_r&&vr?null:e;default:return null}}function Cr(e,t){if(xr)return e===`compositionend`||!pr&&yr(e,t)?(e=Fn(),Pn=Nn=Mn=null,xr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return gr&&t.locale!==`ko`?null:t.data;default:return null}}var wr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!wr[e.type]:t===`textarea`}function Er(e,t,n,r){Cn?wn?wn.push(r):wn=[r]:Cn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Vn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Dr=null,Or=null;function kr(e){Vf(e,0)}function Ar(e){if(nn(Vt(e)))return e}function jr(e,t){if(e===`change`)return t}var Mr=!1;if(kn){var Nr;if(kn){var Pr=`oninput`in document;if(!Pr){var Fr=document.createElement(`div`);Fr.setAttribute(`oninput`,`return;`),Pr=typeof Fr.oninput==`function`}Nr=Pr}else Nr=!1;Mr=Nr&&(!document.documentMode||9<document.documentMode)}function Ir(){Dr&&(Dr.detachEvent(`onpropertychange`,Lr),Or=Dr=null)}function Lr(e){if(e.propertyName===`value`&&Ar(Or)){var t=[];Er(t,Or,e,Sn(e)),Dn(kr,t)}}function Rr(e,t,n){e===`focusin`?(Ir(),Dr=t,Or=n,Dr.attachEvent(`onpropertychange`,Lr)):e===`focusout`&&Ir()}function zr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ar(Or)}function Br(e,t){if(e===`click`)return Ar(t)}function Vr(e,t){if(e===`input`||e===`change`)return Ar(t)}function Hr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Ur=typeof Object.is==`function`?Object.is:Hr;function Wr(e,t){if(Ur(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!qe.call(t,i)||!Ur(e[i],t[i]))return!1}return!0}function Gr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Kr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qr(e,t){var n=Kr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kr(n)}}function Jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function Xr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Zr=kn&&`documentMode`in document&&11>=document.documentMode,Qr=null,$r=null,ei=null,ti=!1;function ni(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ti||Qr==null||Qr!==Gr(r)||(r=Qr,`selectionStart`in r&&Xr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ei&&Wr(ei,r)||(ei=r,r=Jf($r,`onSelect`),0<r.length&&(t=new Vn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Qr)))}function ri(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ii={animationend:ri(`Animation`,`AnimationEnd`),animationiteration:ri(`Animation`,`AnimationIteration`),animationstart:ri(`Animation`,`AnimationStart`),transitionrun:ri(`Transition`,`TransitionRun`),transitionstart:ri(`Transition`,`TransitionStart`),transitioncancel:ri(`Transition`,`TransitionCancel`),transitionend:ri(`Transition`,`TransitionEnd`)},ai={},oi={};kn&&(oi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ii.animationend.animation,delete ii.animationiteration.animation,delete ii.animationstart.animation),`TransitionEvent`in window||delete ii.transitionend.transition);function si(e){if(ai[e])return ai[e];if(!ii[e])return e;var t=ii[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oi)return ai[e]=t[n];return e}var ci=si(`animationend`),li=si(`animationiteration`),ui=si(`animationstart`),di=si(`transitionrun`),fi=si(`transitionstart`),pi=si(`transitioncancel`),mi=si(`transitionend`),hi=new Map,gi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gi.push(`scrollEnd`);function _i(e,t){hi.set(e,t),Kt(t,[e])}var vi=0;function yi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=vi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xi(e,t){return e=bi(e),t=bi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Si=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ci=[],wi=0,Ti=0;function Ei(){for(var e=wi,t=Ti=wi=0;t<e;){var n=Ci[t];Ci[t++]=null;var r=Ci[t];Ci[t++]=null;var i=Ci[t];Ci[t++]=null;var a=Ci[t];if(Ci[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ai(n,i,a)}}function Di(e,t,n,r){Ci[wi++]=e,Ci[wi++]=t,Ci[wi++]=n,Ci[wi++]=r,Ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Oi(e,t,n,r){return Di(e,t,n,r),ji(e)}function ki(e,t){return Di(e,null,null,t),ji(e)}function Ai(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ut(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ji(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Mi={};function Ni(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(e,t,n,r){return new Ni(e,t,n,r)}function Fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ii(e,t){var n=e.alternate;return n===null?(n=Pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Li(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ri(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Fi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=Pi(31,n,t,i),e.elementType=_e,e.lanes=a,e;case se:return zi(n.children,i,a,t);case ce:o=8,i|=24;break;case le:return e=Pi(12,n,t,i|2),e.elementType=le,e.lanes=a,e;case pe:return e=Pi(13,n,t,i),e.elementType=pe,e.lanes=a,e;case me:return e=Pi(19,n,t,i),e.elementType=me,e.lanes=a,e;case ve:case be:return e=i|32,e=Pi(30,n,t,e),e.elementType=be,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:o=10;break e;case ue:o=9;break e;case fe:o=11;break e;case he:o=14;break e;case ge:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Pi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function zi(e,t,n,r){return e=Pi(7,e,r,t),e.lanes=n,e}function Bi(e,t,n){return e=Pi(6,e,null,t),e.lanes=n,e}function Vi(e){var t=Pi(18,null,null,0);return t.stateNode=e,t}function Hi(e,t,n){return t=Pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ui=new WeakMap;function Wi(e,t){if(typeof e==`object`&&e){var n=Ui.get(e);return n===void 0?(t={value:e,source:t,stack:Ke(t)},Ui.set(e,t),t):n}return{value:e,source:t,stack:Ke(t)}}var Gi=[],Ki=0,qi=null,Ji=0,Yi=[],Xi=0,R=null,z=1,Zi=``;function Qi(e,t){Gi[Ki++]=Ji,Gi[Ki++]=qi,qi=e,Ji=t}function $i(e,t,n){Yi[Xi++]=z,Yi[Xi++]=Zi,Yi[Xi++]=R,R=e;var r=z;e=Zi;var i=32-ut(r)-1;r&=~(1<<i),n+=1;var a=32-ut(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,z=1<<32-ut(t)+i|n<<i|r,Zi=a+e}else z=1<<a|n<<i|r,Zi=e}function ea(e){e.return!==null&&(Qi(e,1),$i(e,1,0))}function ta(e){for(;e===qi;)qi=Gi[--Ki],Gi[Ki]=null,Ji=Gi[--Ki],Gi[Ki]=null;for(;e===R;)R=Yi[--Xi],Yi[Xi]=null,Zi=Yi[--Xi],Yi[Xi]=null,z=Yi[--Xi],Yi[Xi]=null}function na(e,t){Yi[Xi++]=z,Yi[Xi++]=Zi,Yi[Xi++]=R,z=t.id,Zi=t.overflow,R=e}var ra=null,B=null,V=!1,ia=null,aa=!1,oa=Error(s(519));function sa(e){throw pa(Wi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),oa}function ca(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Pt]=e,t[Ft]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),sn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=bn),t=!0):t=!1,t||sa(e,!0)}function la(e){for(ra=e.return;ra;)switch(ra.tag){case 5:case 31:case 13:aa=!1;return;case 27:case 3:aa=!0;return;default:ra=ra.return}}function ua(e){if(e!==ra)return!1;if(!V)return la(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&B&&sa(e),la(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));B=dm(e)}else t===27?(t=B,Sp(e.type)?(e=um,um=null,B=e):B=t):B=ra?lm(e.stateNode.nextSibling):null;return!0}function da(){B=ra=null,V=!1}function fa(){var e=ia;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),ia=null),e}function pa(e){ia===null?ia=[e]:ia.push(e)}var ma=Ae(null),ha=null,ga=null;function _a(e,t,n){E(ma,t._currentValue),t._currentValue=n}function va(e){e._currentValue=ma.current,je(ma)}function ya(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ba(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),ya(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ya(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ya(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function xa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Ur(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Fe.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&ba(t,e,n,r),t.flags|=262144,e!==null}function Sa(e){for(e=e.firstContext;e!==null;){if(!Ur(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ca(e){ha=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wa(e){return Ea(ha,e)}function Ta(e,t){return ha===null&&Ca(e),Ea(e,t)}function Ea(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ga===null){if(e===null)throw Error(s(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return n}var Da=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Oa=t.unstable_scheduleCallback,ka=t.unstable_NormalPriority,Aa={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ja(){return{controller:new Da,data:new Map,refCount:0}}function Ma(e){e.refCount--,e.refCount===0&&Oa(ka,function(){e.controller.abort()})}function Na(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Pa=null;function Fa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ia=null,La=0,Ra=0,za=null;function Ba(e,t){if(Ia===null){var n=Ia=[];La=0,Ra=Pf(),za={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return La++,t.then(Va,Va),t}function Va(){if(--La===0&&(Pa=null,Ia!==null)){za!==null&&(za.status=`fulfilled`);var e=Ia;Ia=null,Ra=0,za=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ha(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ua=w.S;w.S=function(e,t){if(hd=Qe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ba(e,t),Pa!==null)for(var n=bf;n!==null;)Na(n,Pa),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Na(r,n),r=r.next;if(Ra!==0){r=Pa,r===null&&(r=Pa=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ua!==null&&Ua(e,t)};var Wa=Ae(null);function Ga(){var e=Wa.current;return e===null?q.pooledCache:e}function Ka(e,t){t===null?E(Wa,Wa.current):E(Wa,t.pool)}function qa(){var e=Ga();return e===null?null:{parent:Aa._currentValue,pool:e}}var Ja=Error(s(460)),Ya=Error(s(474)),Xa=Error(s(542)),Za={then:function(){}};function Qa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function $a(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(bn,bn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(bn,bn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,no(e),e}throw to=t,Ja}}function eo(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(to=e,Ja):e}}var to=null;function H(){if(to===null)throw Error(s(459));var e=to;return to=null,e}function no(e){if(e===Ja||e===Xa)throw Error(s(483))}var ro=null,io=0;function ao(e){var t=io;return io+=1,ro===null&&(ro=[]),$a(ro,e,t)}function oo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function so(e,t){throw t.$$typeof===ie?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function co(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ii(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Bi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===se?(e=d(e,t,n.props.children,r,n.key),oo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===ge&&eo(a)===t.type)?(t=i(t,n.props),oo(t,n),t.return=e,t):(t=Ri(n.type,n.key,n.props,null,e.mode,r),oo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Hi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=zi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=Ri(t.type,t.key,t.props,null,e.mode,n),oo(n,t),n.return=e,n;case oe:return t=Hi(t,e.mode,n),t.return=e,t;case ge:return t=eo(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=zi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,ao(t),n);if(t.$$typeof===de)return f(e,Ta(e,t),n);so(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case ge:return n=eo(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,ao(n),r);if(n.$$typeof===de)return p(e,t,Ta(e,n),r);so(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=eo(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,ao(r),i);if(r.$$typeof===de)return m(e,t,n,Ta(t,r),i);so(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Qi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return V&&Qi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Qi(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),V&&Qi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return V&&Qi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),V&&Qi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===se&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ae:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===se){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),oo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&eo(l)===r.type){n(e,r.sibling),c=i(r,a.props),oo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===se?(c=zi(a.props.children,e.mode,c,a.key),oo(c,a),c.return=e,e=c):(c=Ri(a.type,a.key,a.props,null,e.mode,c),oo(c,a),c.return=e,e=c)}return o(e);case oe:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Hi(a,e.mode,c),c.return=e,e=c}return o(e);case ge:return a=eo(a),_(e,r,a,c)}if(Ee(a))return h(e,r,a,c);if(Ce(a)){if(l=Ce(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,ao(a),c);if(a.$$typeof===de)return _(e,r,Ta(e,a),c);so(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Bi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{io=0;var i=_(e,t,n,r);return ro=null,i}catch(t){if(t===Ja||t===Xa)throw t;var a=Pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lo=co(!0),uo=co(!1),fo=!1;function po(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ho(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function go(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ji(e),Ai(e,null,n),t}return Di(e,r,t,n),ji(e)}function _o(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}function vo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var yo=!1;function bo(){if(yo){var e=za;if(e!==null)throw e}}function xo(e,t,n,r){yo=!1;var i=e.updateQueue;fo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Ra&&(yo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:fo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function So(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Co(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)So(n[e],t)}var wo=Ae(null),To=Ae(0);function Eo(e,t){e=id,E(To,e),E(wo,t),id=e|t.baseLanes}function Do(){E(To,id),E(wo,wo.current)}function Oo(){id=To.current,je(wo),je(To)}var ko=Ae(null),Ao=null;function jo(e){var t=e.alternate;E(Io,Io.current&1),E(ko,e),Ao===null&&(t===null||wo.current!==null||t.memoizedState!==null)&&(Ao=e)}function Mo(e){E(Io,Io.current),E(ko,e),Ao===null&&(Ao=e)}function No(e){e.tag===22?(E(Io,Io.current),E(ko,e),Ao===null&&(Ao=e)):Po()}function Po(){E(Io,Io.current),E(ko,ko.current)}function Fo(e){je(ko),Ao===e&&(Ao=null),je(Io)}var Io=Ae(0);function Lo(e,t){E(ko,ko.current),E(Io,t)}function Ro(e){je(Io),je(ko),Ao===e&&(Ao=null)}function zo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bo=0,U=null,W=null,Vo=null,Ho=!1,Uo=!1,Wo=!1,Go=0,Ko=0,qo=null,Jo=0;function Yo(){throw Error(s(321))}function Xo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ur(e[n],t[n]))return!1;return!0}function Zo(e,t,n,r,i,a){return Bo=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?mc:hc,Wo=!1,a=n(r,i),Wo=!1,Uo&&(a=$o(t,n,r,i)),Qo(e),a}function Qo(e){w.H=pc;var t=W!==null&&W.next!==null;if(Bo=0,Vo=W=U=null,Ho=!1,Ko=0,qo=null,t)throw Error(s(300));e===null||Mc||(e=e.dependencies,e!==null&&Sa(e)&&(Mc=!0))}function $o(e,t,n,r){U=e;var i=0;do{if(Uo&&(qo=null),Ko=0,Uo=!1,25<=i)throw Error(s(301));if(i+=1,Vo=W=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}w.H=gc,a=t(n,r)}while(Uo);return a}function es(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?ss(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function ts(){var e=Go!==0;return Go=0,e}function ns(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function rs(e){if(Ho){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ho=!1}Bo=0,Vo=W=U=null,Uo=!1,Ko=Go=0,qo=null}function is(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e,Vo}function as(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=Vo===null?U.memoizedState:Vo.next;if(t!==null)Vo=t,W=e;else{if(e===null)throw U.alternate===null?Error(s(467)):Error(s(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},Vo===null?U.memoizedState=Vo=e:Vo=Vo.next=e}return Vo}function os(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ss(e){var t=Ko;return Ko+=1,qo===null&&(qo=[]),e=$a(qo,e,t),t=U,(Vo===null?t.memoizedState:Vo.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?mc:hc),e}function cs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ss(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return wa(e)}throw Error(s(438,String(e)))}function ls(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=os(),U.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function us(e,t){return typeof t==`function`?t(e):t}function ds(e){return fs(as(),W,e)}function fs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Bo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ra&&(d=!0);else if((Bo&p)===p){u=u.next,p===Ra&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,U.lanes|=p,od|=p;f=u.action,Wo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,U.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Ur(a,e.memoizedState)&&(Mc=!0,d&&(n=za,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ps(e){var t=as(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Ur(a,t.memoizedState)||(Mc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ms(e,t,n){var r=U,i=as(),a=V;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Ur((W||i).memoizedState,n);if(o&&(i.memoizedState=n,Mc=!0),i=i.queue,zs(_s.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Vo!==null&&!!(Vo.memoizedState.tag&1),Ps(e?9:8,{destroy:void 0},gs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,q===null)throw Error(s(349));a||Bo&127||hs(r,t,n)}return n}function hs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=U.updateQueue,t===null?(t=os(),U.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gs(e,t,n,r){t.value=n,t.getSnapshot=r,vs(t)&&ys(e)}function _s(e,t,n){return n(function(){vs(t)&&ys(e)})}function vs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ur(e,n)}catch{return!0}}function ys(e){var t=ki(e,2);t!==null&&Pd(t,e,2)}function bs(e){var t=is();if(typeof e==`function`){var n=e;if(e=n(),Wo){lt(!0);try{n()}finally{lt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:e},t}function xs(e,t,n,r){return e.baseState=n,fs(e,W,typeof r==`function`?r:us)}function Ss(e,t,n,r,i){if(uc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};w.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Cs(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Cs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),ws(e,t,s)}catch(n){Es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),ws(e,t,a)}catch(n){Es(e,t,n)}}function ws(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ts(e,t,n)},function(n){return Es(e,t,n)}):Ts(e,t,n)}function Ts(e,t,n){t.status=`fulfilled`,t.value=n,Ds(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Cs(e,n)))}function Es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Ds(t),t=t.next;while(t!==r)}e.action=null}function Ds(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Os(e,t){return t}function ks(e,t){if(V){var n=q.formState;if(n!==null){e:{var r=U;if(V){if(B){t:{for(var i=B,a=aa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){B=lm(i.nextSibling),r=i.data===`F!`;break e}}sa(r)}r=!1}r&&(t=n[0])}}return n=is(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:t},n.queue=r,n=sc.bind(null,U,r),r.dispatch=n,r=bs(!1),a=lc.bind(null,U,!1,r.queue),r=is(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ss.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function As(e){return js(as(),W,e)}function js(e,t,n){if(t=fs(e,t,Os)[0],e=ds(us)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ss(t)}catch(e){throw e===Ja?Xa:e}else r=t;t=as();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,Ps(9,{destroy:void 0},Ms.bind(null,i,n),null)),[r,a,e]}function Ms(e,t){e.action=t}function Ns(e){var t=as(),n=W;if(n!==null)return js(t,n,e);as(),t=t.memoizedState,n=as();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ps(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=U.updateQueue,t===null&&(t=os(),U.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Fs(){return as().memoizedState}function Is(e,t,n,r){var i=is();U.flags|=e,i.memoizedState=Ps(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ls(e,t,n,r){var i=as();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&Xo(r,W.memoizedState.deps)?i.memoizedState=Ps(t,a,n,r):(U.flags|=e,i.memoizedState=Ps(1|t,a,n,r))}function Rs(e,t){Is(8390656,8,e,t)}function zs(e,t){Ls(2048,8,e,t)}function Bs(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=os(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vs(e){var t=as().memoizedState;return Bs({ref:t,nextImpl:e}),function(){if(K&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Hs(e,t){return Ls(4,2,e,t)}function Us(e,t){return Ls(4,4,e,t)}function Ws(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Gs(e,t,n){n=n==null?null:n.concat([e]),Ls(4,4,Ws.bind(null,t,e),n)}function Ks(){}function qs(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Xo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Js(e,t){var n=as();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Xo(t,r[1]))return r[0];if(r=e(),Wo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r}function Ys(e,t,n){return n===void 0||Bo&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),U.lanes|=e,od|=e,n)}function Xs(e,t,n,r){return Ur(n,t)?n:wo.current===null?!(Bo&106)||Bo&0x40000000&&!(Y&261930)?(Mc=!0,e.memoizedState=n):(e=Md(),U.lanes|=e,od|=e,t):(e=Ys(e,n,r),Ur(e,t)||(Mc=!0),e)}function Zs(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,lc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cc(e,t,Ha(c,r),jd(e)):cc(e,t,r,jd(e))}catch(n){cc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Qs(){}function $s(e,t,n,r){if(e.tag!==5)throw Error(s(476));Zs(e,ec(e).queue,t,De,n===null?Qs:function(){return tc(e),n(r)})}function ec(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:De},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:us,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tc(e){var t=ec(e);t.next===null&&(t=e.alternate.memoizedState),cc(e,t.next.queue,{},jd())}function nc(){return wa(sh)}function rc(){return as().memoizedState}function ic(){return as().memoizedState}function ac(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=ho(n);var r=go(t,e,n);r!==null&&(Pd(r,t,n),_o(r,t,n)),t={cache:ja()},e.payload=t;return}t=t.return}}function oc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uc(e)?dc(t,n):(n=Oi(e,t,n,r),n!==null&&(Pd(n,e,r),fc(n,t,r)))}function sc(e,t,n){cc(e,t,n,jd())}function cc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(e))dc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Ur(s,o))return Di(e,t,i,0),q===null&&Ei(),!1}catch{}if(n=Oi(e,t,i,r),n!==null)return Pd(n,e,r),fc(n,t,r),!0}return!1}function lc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(e)){if(t)throw Error(s(479))}else t=Oi(e,n,r,2),t!==null&&Pd(t,e,2)}function uc(e){var t=e.alternate;return e===U||t!==null&&t===U}function dc(e,t){Uo=Ho=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}var pc={readContext:wa,use:cs,useCallback:Yo,useContext:Yo,useEffect:Yo,useImperativeHandle:Yo,useLayoutEffect:Yo,useInsertionEffect:Yo,useMemo:Yo,useReducer:Yo,useRef:Yo,useState:Yo,useDebugValue:Yo,useDeferredValue:Yo,useTransition:Yo,useSyncExternalStore:Yo,useId:Yo,useHostTransitionStatus:Yo,useFormState:Yo,useActionState:Yo,useOptimistic:Yo,useMemoCache:Yo,useCacheRefresh:Yo,useEffectEvent:Yo},mc={readContext:wa,use:cs,useCallback:function(e,t){return is().memoizedState=[e,t===void 0?null:t],e},useContext:wa,useEffect:Rs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Is(4194308,4,Ws.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Is(4194308,4,e,t)},useInsertionEffect:function(e,t){Is(4,2,e,t)},useMemo:function(e,t){var n=is();t=t===void 0?null:t;var r=e();if(Wo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=is();if(n!==void 0){var i=n(t);if(Wo){lt(!0);try{n(t)}finally{lt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=oc.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=is();return e={current:e},t.memoizedState=e},useState:function(e){e=bs(e);var t=e.queue,n=sc.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ks,useDeferredValue:function(e,t){return Ys(is(),e,t)},useTransition:function(){var e=bs(!1);return e=Zs.bind(null,U,e.queue,!0,!1),is().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,i=is();if(V){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),q===null)throw Error(s(349));Y&127||hs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Rs(_s.bind(null,r,a,e),[e]),r.flags|=2048,Ps(9,{destroy:void 0},gs.bind(null,r,a,n,t),null),n},useId:function(){var e=is(),t=q.identifierPrefix;if(V){var n=Zi,r=z;n=(r&~(1<<32-ut(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Go++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Jo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:nc,useFormState:ks,useActionState:ks,useOptimistic:function(e){var t=is();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lc.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:ls,useCacheRefresh:function(){return is().memoizedState=ac.bind(null,U)},useEffectEvent:function(e){var t=is(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},hc={readContext:wa,use:cs,useCallback:qs,useContext:wa,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ds,useRef:Fs,useState:function(){return ds(us)},useDebugValue:Ks,useDeferredValue:function(e,t){return Xs(as(),W.memoizedState,e,t)},useTransition:function(){var e=ds(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:As,useActionState:As,useOptimistic:function(e,t){return xs(as(),W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs},gc={readContext:wa,use:cs,useCallback:qs,useContext:wa,useEffect:zs,useImperativeHandle:Gs,useInsertionEffect:Hs,useLayoutEffect:Us,useMemo:Js,useReducer:ps,useRef:Fs,useState:function(){return ps(us)},useDebugValue:Ks,useDeferredValue:function(e,t){var n=as();return W===null?Ys(n,e,t):Xs(n,W.memoizedState,e,t)},useTransition:function(){var e=ps(us)[0],t=as().memoizedState;return[typeof e==`boolean`?e:ss(e),t]},useSyncExternalStore:ms,useId:rc,useHostTransitionStatus:nc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){var n=as();return W===null?(n.baseState=e,[e,n.queue.dispatch]):xs(n,W,e,t)},useMemoCache:ls,useCacheRefresh:ic,useEffectEvent:Vs};function _c(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=ho(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=go(e,i,r),t!==null&&(Pd(t,e,r),_o(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=ho(n);r.tag=2,t!=null&&(r.callback=t),t=go(e,r,n),t!==null&&(Pd(t,e,n),_o(t,e,n))}};function yc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Wr(n,r)||!Wr(i,a):!0}function bc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&vc.enqueueReplaceState(t,t.state,null)}function xc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Sc(e){Si(e)}function Cc(e){console.error(e)}function wc(e){Si(e)}function Tc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ec(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Dc(e,t,n){return n=ho(n),n.tag=3,n.payload={element:null},n.callback=function(){Tc(e,t)},n}function Oc(e){return e=ho(e),e.tag=3,e}function kc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ec(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Ac(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&xa(t,n,i,!0),n=ko.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ao===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===Za?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(V)return t=ko.current,t===null?(r!==oa&&(t=Error(s(423),{cause:r}),pa(Wi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Wi(r,n),i=Dc(e.stateNode,r,i),vo(e,i),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==oa&&(e=Error(s(422),{cause:r}),pa(Wi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Wi(a,n),dd===null?dd=[a]:dd.push(a),ad!==4&&(ad=2),t===null)return!0;r=Wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Dc(n.stateNode,r,e),vo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(vd===null||!vd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Oc(i),kc(i,e,n,r),vo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var jc=Error(s(461)),Mc=!1;function Nc(e,t,n,r){t.child=e===null?uo(t,null,n,r):lo(t,e.child,n,r)}function Pc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ca(t),r=Zo(e,t,n,o,a,i),s=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(V&&s&&ea(t),t.flags|=1,Nc(e,t,r,i),t.child)}function Fc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Fi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Ic(e,t,a,r,i)):(e=Ri(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ll(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Wr:n,n(o,r)&&e.ref===t.ref)return cl(e,t,i)}return t.flags|=1,e=Ii(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ic(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Wr(a,r)&&e.ref===t.ref){if(Mc=!1,t.pendingProps=r=a,ll(e,i))e.flags&131072&&(Mc=!0);else return t.lanes=e.lanes,cl(e,t,i)}}return Wc(e,t,n,r,i)}function Lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return zc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ka(t,a===null?null:a.cachePool),a===null?Do():Eo(t,a),No(t);else return r=t.lanes=536870912,zc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ka(t,null),Do(),Po()):(Ka(t,a.cachePool),Eo(t,a),Po(),t.memoizedState=null);return Nc(e,t,i,n),t.child}function Rc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function zc(e,t,n,r,i){var a=Ga();return a=a===null?null:{parent:Aa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ka(t,null),Do(),No(t),e!==null&&xa(e,t,r,!0),t.childLanes=i,null}function Bc(e,t){return t=$c({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Vc(e,t,n){return lo(t,e.child,null,n),e=Bc(t,t.pendingProps),e.flags|=2,Fo(t),t.memoizedState=null,e}function Hc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=Bc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Rc(null,e);if(Mo(t),(e=B)?(e=am(e,aa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:R===null?null:{id:z,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=536870912,null}return Bc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Mo(t),i){if(t.flags&256)t.flags&=-257,t=Vc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Mc||xa(e,t,n,!1),i=(n&e.childLanes)!==0,Mc||i){if(wo.current===null){if(r=q,r!==null&&(o=Ot(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,ki(e,o),Pd(r,e,o),jc;Kd()}t=Vc(e,t,n)}else e=a.treeContext,B=lm(o.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=Bc(t,r),t.flags|=0x8001000;return t}return e=Ii(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Uc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wc(e,t,n,r,i){return Ca(t),n=Zo(e,t,n,r,void 0,i),r=ts(),e!==null&&!Mc?(ns(e,t,i),cl(e,t,i)):(V&&r&&ea(t),t.flags|=1,Nc(e,t,n,i),t.child)}function Gc(e,t,n,r,i,a){return Ca(t),t.updateQueue=null,n=$o(t,r,n,i),Qo(e),r=ts(),e!==null&&!Mc?(ns(e,t,a),cl(e,t,a)):(V&&r&&ea(t),t.flags|=1,Nc(e,t,n,a),t.child)}function Kc(e,t,n,r,i){if(Ca(t),t.stateNode===null){var a=Mi,o=n.contextType;typeof o==`object`&&o&&(a=wa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=vc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},po(t),o=n.contextType,a.context=typeof o==`object`&&o?wa(o):Mi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(_c(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&vc.enqueueReplaceState(a,a.state,null),xo(t,r,a,i),bo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=xc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Mi,typeof u==`object`&&u&&(o=wa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&bc(t,a,r,o),fo=!1;var f=t.memoizedState;a.state=f,xo(t,r,a,i),bo(),l=t.memoizedState,s||f!==l||fo?(typeof d==`function`&&(_c(t,n,d,r),l=t.memoizedState),(c=fo||yc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,mo(e,t),o=t.memoizedProps,u=xc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Mi,typeof l==`object`&&l&&(c=wa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&bc(t,a,r,c),fo=!1,f=t.memoizedState,a.state=f,xo(t,r,a,i),bo();var p=t.memoizedState;o!==d||f!==p||fo||e!==null&&e.dependencies!==null&&Sa(e.dependencies)?(typeof s==`function`&&(_c(t,n,s,r),p=t.memoizedState),(u=fo||yc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Sa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Uc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lo(t,e.child,null,i),t.child=lo(t,null,n,i)):Nc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=cl(e,t,i),e}function qc(e,t,n,r){return da(),t.flags|=256,Nc(e,t,n,r),t.child}var Jc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:qa()}}function Xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function Zc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Io.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(i?jo(t):Po(),(e=B)?(e=am(e,aa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:R===null?null:{id:z,overflow:Zi},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,ra=t,B=null)):e=null,e===null)throw sa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Po(),i=t.mode,a=$c({mode:`hidden`,children:a},i),r=zi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Yc(n),r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(null,r)):(jo(t),Qc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return tl(e,t,a,o,r,c,s,n)}return i?(Po(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ii(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=zi(i,a,n,null),i.flags|=2):i=Ii(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Rc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Yc(n):(a=i.cachePool,a===null?a=qa():(s=Aa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Xc(e,o,n),t.memoizedState=Jc,Rc(e.child,r)):(jo(t),n=e.child,e=n.sibling,n=Ii(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Qc(e,t){return t=$c({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function $c(e,t){return e=Pi(22,e,null,t),e.lanes=0,e}function el(e,t,n){return lo(t,e.child,null,n),e=Qc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tl(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(jo(t),t.flags&=-257,el(e,t,c)):t.memoizedState===null?(Po(),a=i.fallback,o=t.mode,i=$c({mode:`visible`,children:i.children},o),a=zi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,lo(t,e.child,null,c),i=t.child,i.memoizedState=Yc(c),i.childLanes=Xc(e,r,c),t.memoizedState=Jc,Rc(null,i)):(Po(),t.child=e.child,t.flags|=128,null);if(jo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,pa({value:i,source:null,stack:null})),el(e,t,c)}if(Mc||xa(e,t,c,!1),r=(c&e.childLanes)!==0,Mc||r){if(wo.current!==null)return el(e,t,c);if(r=q,r!==null&&(i=Ot(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,ki(e,i),Pd(r,e,i),jc;return om(a)||Kd(),el(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,B=lm(a.nextSibling),ra=t,V=!0,ia=null,aa=!1,e!==null&&na(t,e),t=Qc(t,i.children),t.flags|=0x8001000,t)}function nl(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ya(e.return,t,n)}function rl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&zo(n)===null&&(t=e),e=e.sibling}return t}function il(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function al(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ol(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Io.current;if(t.flags&128)return Lo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Lo(t,o),i===`backwards`&&e!==null?(al(e),Nc(e,t,r,n),al(e)):Nc(e,t,r,n),r=V?Ji:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&nl(e,n,t);else if(e.tag===19)nl(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,al(t)),il(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&zo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}il(t,!0,n,null,a,r);break;case`together`:il(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=rl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),il(t,!1,i,n,a,r)}return t.child}function sl(e,t,n){var r=t.pendingProps;return _a(t,t.type,r.value),Nc(e,t,r.children,n),t.child}function cl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(xa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Ii(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ii(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ll(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Sa(e)))}function ul(e,t,n){switch(t.tag){case 3:Ie(t,t.stateNode.containerInfo),_a(t,Aa,e.memoizedState.cache),da();break;case 27:case 5:Re(t);break;case 4:Ie(t,t.stateNode.containerInfo);break;case 10:_a(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return jo(t),t.flags|=128,null;r=xa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Zc(e,t,n):(jo(t),e=cl(e,t,n),e===null?null:e.sibling)}jo(t);break;case 19:if(t.flags&128)return ol(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(xa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ol(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Lo(t,Io.current),r)break;return null;case 22:return t.lanes=0,Lc(e,t,n,t.pendingProps);case 24:_a(t,Aa,e.memoizedState.cache)}return cl(e,t,n)}function dl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Mc=!0;else{if(!ll(e,n)&&!(t.flags&128))return Mc=!1,ul(e,t,n);Mc=!!(e.flags&131072)}}else Mc=!1,V&&t.flags&1048576&&$i(t,Ji,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=eo(t.elementType),t.type=e,typeof e==`function`)Fi(e)?(r=xc(e,r),t.tag=1,t=Kc(null,t,e,r,n)):(t.tag=0,t=Wc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===fe){t.tag=11,t=Pc(null,t,e,r,n);break e}if(i===he){t.tag=14,t=Fc(null,t,e,r,n);break e}if(i===de){t.tag=10,t.type=e,t=sl(null,t,n);break e}}throw t=Te(e)||e,Error(s(306,t,``))}}return t;case 0:return Wc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=xc(r,t.pendingProps),Kc(e,t,r,i,n);case 3:e:{if(Ie(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,mo(e,t),xo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,_a(t,Aa,r),r!==a.cache&&ba(t,[Aa],n,!0),bo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=qc(e,t,r,n);break e}if(r!==i){i=Wi(Error(s(424)),t),pa(i),t=qc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,B=lm(e.firstChild),ra=t,V=!0,ia=null,aa=!0,n=uo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(da(),r===i){t=cl(e,t,n);break e}Nc(e,t,r,n)}t=t.child}return t;case 26:return Uc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(t.stateNode=fp(t.type,t.pendingProps,Pe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Re(t),e===null&&V&&(r=t.stateNode=hm(t.type,t.pendingProps,Pe.current),ra=t,aa=!0,i=B,Sp(t.type)?(um=i,B=lm(r.firstChild)):B=i),Nc(e,t,t.pendingProps.children,n),Uc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((i=r=B)&&(r=rm(r,t.type,t.pendingProps,aa),r===null?i=!1:(t.stateNode=r,ra=t,B=lm(r.firstChild),aa=!1,i=!0)),i||sa(t)),Re(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=Zo(e,t,es,null,null,n),sh._currentValue=i),Uc(e,t),Nc(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=B)&&(n=im(n,t.pendingProps,aa),n===null?e=!1:(t.stateNode=n,ra=t,B=null,e=!0)),e||sa(t)),null;case 13:return Zc(e,t,n);case 4:return Ie(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lo(t,null,r,n):Nc(e,t,r,n),t.child;case 11:return Pc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Uc(e,t),Nc(e,t,r,n),t.child;case 8:case 12:return Nc(e,t,t.pendingProps.children,n),t.child;case 10:return sl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ca(t),i=wa(i),r=r(i),t.flags|=1,Nc(e,t,r,n),t.child;case 14:return Fc(e,t,t.type,t.pendingProps,n);case 15:return Ic(e,t,t.type,t.pendingProps,n);case 19:return ol(e,t,n);case 31:return Hc(e,t,n);case 22:return Lc(e,t,n,t.pendingProps);case 24:return Ca(t),r=wa(Aa),e===null?(i=Ga(),i===null&&(i=q,a=ja(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},po(t),_a(t,Aa,i)):((e.lanes&n)!==0&&(mo(e,t),xo(t,null,null,n),bo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,_a(t,Aa,r),r!==i.cache&&ba(t,[Aa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),_a(t,Aa,r))),Nc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:V&&ea(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Uc(e,t),Nc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function fl(e){e.flags|=4}function pl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw to=Za,Ya}}else e.flags&=-16777217}function ml(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw to=Za,Ya}}function hl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:St(),e.lanes|=t,ud|=t)}function gl(e,t){if(!V)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function _l(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function vl(e,t,n){var r=t.pendingProps;switch(ta(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return _l(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),va(Aa),Le(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ua(t)?fl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,fa())),_l(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(fl(t),a===null?(_l(t),pl(t,i,null,r,n)):(_l(t),ml(t,a))):a?a===e.memoizedState?(_l(t),t.flags&=-16777217):(fl(t),_l(t),ml(t,a)):(e=e.memoizedProps,e!==r&&fl(t),_l(t),pl(t,i,e,r,n)),null;case 27:if(ze(t),n=Pe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return _l(t),t.subtreeFlags&=-33554433,null}e=Me.current,ua(t)?ca(t,e):(e=hm(i,r,n),t.stateNode=e,fl(t))}return _l(t),t.subtreeFlags&=-33554433,null;case 5:if(ze(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return _l(t),t.subtreeFlags&=-33554433,null}if(a=Me.current,ua(t))ca(t,a);else{var o=lp(Pe.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Pt]=t,a[Ft]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&fl(t)}}return _l(t),t.subtreeFlags&=-33554433,pl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&fl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Pe.current,ua(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=ra,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Pt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||sa(t,!0)}else e=lp(e).createTextNode(r),e[Pt]=t,t.stateNode=e}return _l(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ua(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Pt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),e=!1}else n=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Fo(t),t):(Fo(t),null);if(t.flags&128)throw Error(s(558))}return _l(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ua(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Pt]=t}else da(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;_l(t),i=!1}else i=fa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Fo(t),t):(Fo(t),null)}return Fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),hl(t,t.updateQueue),_l(t),null);case 4:return Le(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,_l(t),null;case 10:return va(t.type),_l(t),null;case 19:if(Ro(t),r=t.memoizedState,r===null)return _l(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)gl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=zo(e),a!==null){for(t.flags|=128,gl(r,!1),e=a.updateQueue,t.updateQueue=e,hl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Li(n,e),n=n.sibling;return Lo(t,Io.current&1|2),V&&Qi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Qe()>gd&&(t.flags|=128,i=!0,gl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=zo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,hl(t,e),gl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!V)return _l(t),null}else 2*Qe()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,i=!0,gl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Qe(),e.sibling=null,a=Io.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||V?Lo(t,a):(n=a,E(ko,t),E(Io,n),Ao===null&&(Ao=t)),V&&Qi(t,r.treeForkCount),e}return _l(t),null;case 22:case 23:return Fo(t),Oo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(_l(t),t.subtreeFlags&6&&(t.flags|=8192)):_l(t),n=t.updateQueue,n!==null&&hl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&je(Wa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),va(Aa),_l(t),null;case 25:return null;case 30:return t.flags|=33554432,_l(t),null}throw Error(s(156,t.tag))}function yl(e,t){switch(ta(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return va(Aa),Le(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ze(t),null;case 31:if(t.memoizedState!==null){if(Fo(t),t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));da()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ro(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Le(),null;case 10:return va(t.type),null;case 22:case 23:return Fo(t),Oo(),e!==null&&je(Wa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return va(Aa),null;default:return null}}function bl(e,t){switch(ta(t),t.tag){case 3:va(Aa),Le();break;case 26:case 27:case 5:ze(t);break;case 4:Le();break;case 31:t.memoizedState!==null&&Fo(t);break;case 13:Fo(t);break;case 19:Ro(t);break;case 10:va(t.type);break;case 22:case 23:Fo(t),Oo(),e!==null&&je(Wa);break;case 24:va(Aa)}}function xl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Sl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Cl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Co(t,n)}catch(t){Z(e,e.return,t)}}}function wl(e,t,n){n.props=xc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Tl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function El(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Dl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Ol(e){for(var t=e.return;t!==null&&(jl(t)&&em(e.stateNode,t.stateNode),!Al(t));)t=t.return}function kl(e){for(var t=e.return;t!==null&&(jl(t)&&tm(e.stateNode,t.stateNode),!Al(t));)t=t.return}function Al(e){return e.tag===5||e.tag===3||e.tag===27}function jl(e){return e&&e.tag===7&&e.stateNode!==null}function Ml(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Nl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ft]=t}catch(t){Z(e,e.return,t)}}function Pl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Fl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Pl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bn)),Dl(e,r),F=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Il(e,t,n,r),e=e.sibling;e!==null;)Il(e,t,n,r),e=e.sibling}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Dl(e,r),F=!0;else if(i!==4&&(i===27&&(Dl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Pt]=e,t[Ft]=n}catch(t){Z(e,e.return,t)}}var zl=!1,Bl=null;function Vl(e){(e.tag===30||e.subtreeFlags&33554432)&&(zl=!0)}var Hl=null;function Ul(){var e=Hl;return Hl=null,e}var Wl=0;function Gl(e,t,n,r,i){return Wl=0,Kl(e.child,t,n,r,i)}function Kl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);zl=!0,Tp(o,Wl===0?t:t+`_`+Wl,n),Wl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Kl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ql(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ql(e.child,t),e=e.sibling}function Jl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Jl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=xi(t.default,t.share),t!==`none`&&(Gl(e,n,t,null,!1)||ql(e.child,!1))}e=e.sibling}}function Yl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yi(r,n),a=xi(r.default,n.paired?r.share:r.enter);a===`none`?Jl(e):Gl(e,i,a,null,!1)?(Jl(e),n.paired||t||Nd(e,r.onEnter)):ql(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yl(e,t),e=e.sibling;else Jl(e)}function Xl(e){if(Bl!==null&&Bl.size!==0){var t=Bl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xi(n.default,n.share);if(a!==`none`&&(Gl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):ql(e.child,!1)),t.delete(r),t.size===0)break}}}Xl(e)}e=e.sibling}}}function Zl(e){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode),r=Bl===null?void 0:Bl.get(n),i=xi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Gl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Bl.delete(n),Nd(e,t.onShare)):ql(e.child,!1)),Bl!==null&&Xl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e),e=e.sibling;else Bl!==null&&Xl(e)}function Ql(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode);t=xi(t.default,t.update),e.flags&=-5,t!==`none`&&Gl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ql(e);e=e.sibling}}function $l(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ql(e.child,!1))}$l(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,ql(e.child,!1),$l(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else $l(e)}function tu(e){for(e=e.child;e!==null;)e.tag===30?ql(e.child,!1):e.subtreeFlags&33554432&&tu(e),e=e.sibling}function nu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Wl<a.length){var l=a[Wl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Wl===0?n:n+`_`+Wl,i),s&&e.flags&4||(Hl===null&&(Hl=[]),Hl.push(c,Wl===0?r:r+`_`+Wl,t.memoizedProps)),Wl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ru(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yi(n,r),a=xi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Wl=0,i=nu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ru(e,t);e=e.sibling}}var iu=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=Yr(e),Xr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Zl(r[a]);if(e.alternate===null&&e.flags&2)n&&Vl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zl(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Vl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&Ql(e),mu(n))}}Bl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=xc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=xi(i.default,i.update),i!==`none`&&Gl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&xl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=xc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Cl(n),r&512&&Tl(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Co(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Rl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Ml(n),r&512&&Tl(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||iu,!r){var a=t!==null&&t.memoizedState!==null||G;t=iu,i=G,iu=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),iu=t,G=i}break;case 30:Fu(e,n),r&512&&Tl(n,n.return);break;case 7:r&512&&Tl(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,F=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break e;case 22:n.memoizedState===null&&vu(n,r);break e;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&k(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(ct&&typeof ct.onCommitFiberUnmount==`function`)try{ct.onCommitFiberUnmount(st,n)}catch{}switch(n.tag){case 26:G||El(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||El(n,t),kl(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||El(n,t),kl(n);case 6:if(n.tag===6&&kl(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Sl(2,n,t),G||Sl(4,n,t),Su(e,t,n);break;case 1:G||(El(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&wl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:El(n,t),Su(e,t,n);break;case 7:G||El(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(s(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break e}break;case 5:bu=l.stateNode,xu=!1;break e;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(bu===null)throw Error(s(160));Cu(o,c,a),bu=null,xu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Ou(t,e,n),ju(e),i&4&&(Sl(3,e,e.return),xl(3,e),Sl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&64&&iu&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ku,Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iu)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[D]||r[Pt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Pt]=e,Ut(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Pt]=e,Ut(r),t=r}e.stateNode=t}}else iu||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Nl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):i.count--,n===null?iu||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),i&512&&(G||r===null||El(r,r.return)),r!==null&&i&4&&Nl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=au,au=!1,Ou(t,e,n),au=a,ju(e),i&512&&(G||r===null||El(r,r.return)),e.flags&32){t=e.stateNode;try{fn(t,``),F=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Nl(e,t,r===null?t:r.memoizedProps)),i&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,F=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(F=!1,Wm=null,a=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=a,ju(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),F=!1;break;case 4:i=au,au=iu,r=Xt(),a=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=a,F&&uu&&(du=!0),F=r,au=i;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Qe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=iu,l=G,u=au;iu=c||a,au=u||a,G=l||o,Ou(t,e,n),G=l,au=u,iu=c,ju(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||iu||G||(t=o||G,n=iu,r=G,iu=a||iu,G=t,Iu(e,2),iu=n,G=r),!a&&au||gu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:i&512&&(G||r===null||El(r,r.return)),i=Xt(),a=uu,o=(n&335544064)===n,c=e.memoizedProps,uu=o&&xi(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),o&&r!==null&&F&&(e.flags|=4),uu=a,F=i;break;case 21:break;case 7:i&512&&(G||r===null||El(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Pl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(jl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Al(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Ll(e,Fl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(fn(l,``),n.flags&=-33),Ll(e,Fl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Il(e,Fl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else ru(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Yl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Ul(),Nu(t,e),!lu&&!du){if(e=Hl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Hl=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Yl(e,!1));break;case 30:r=lu,i=Ul(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yi(a,o),o=yi(n.memoizedProps,o);var s=xi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Wl=0,t=nu(e,n,t,o,s,a,!0),Wl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Hl=i):i!==null&&(i.push.apply(i,Hl),Hl=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Sl(4,n,n.return),Iu(n,r);break;case 1:El(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&wl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:El(n,n.return),n.tag!==5&&n.tag!==27||kl(n),Iu(n,r);break;case 6:kl(n);break;case 26:El(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:El(n,n.return),Iu(n,r);break;case 7:El(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),xl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)So(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Cl(a),Tl(a,a.return);break;case 27:n&2&&Rl(a);case 5:a.tag!==5&&a.tag!==27||Ol(a),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 6:Ol(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iu||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Ml(a),Tl(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),Tl(a,a.return);break;case 30:Lu(i,a,n),Tl(a,a.return);break;case 7:Tl(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ma(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ma(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&tu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&xl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ma(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&eu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&eu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(ql(a.child,!0),ql(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),xl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Bl===null&&(Bl=new Map),Bl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Sl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Sl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Sl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ma(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break}if(i!==null){i.return=a,cu=i;break}cu=a}}}var Qu={getCacheForType:function(e){var t=wa(Aa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return wa(Aa).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:w.T===null?jt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||V){var e=ht;ht<<=1,!(ht&3932160)&&(ht=262144),ld=e}else ld=536870912}return e=ko.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(yi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),wt(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||yt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=a,sd|=a,i=4;break e}a=fd,fd=i,a!==null&&(fd===null?fd=a:fd.push.apply(fd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=md+300-Qe(),10<i)){if(Rd(r,t,ld,!td),vt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,a,`Throttled`,-0,0),i);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bn},Bl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Qe():(a&4194048)===a?hd-Qe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Ur(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=bt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ut(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Et(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,ga=ha=null,rs(e),ro=null,io=0,e=J;for(;e!==null;)bl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Ii(e.current,null),Y=t,X=0,ed=null,td=!1,nd=yt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=bt(e,t),Ei(),n}function Hd(e,t){U=null,w.H=pc,t===Ja||t===Xa?(t=H(),X=3):t===Ya?(t=H(),X=4):X=t===jc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Tc(e,Wi(t,e.current)))}function Ud(){var e=ko.current;return e===null?!0:(Y&4194048)===Y?Ao===null:(Y&62914560)===Y||Y&536870912?e===Ao:!1}function Wd(){var e=w.H;return w.H=pc,e===null?pc:e}function Gd(){var e=w.A;return w.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&ko.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:ko.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ga=ha=null,K=r,w.H=i,w.A=a,J===null&&(q=null,Y=0,Ei()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),i=Gd();q!==e||Y!==t?(_d=null,gd=Qe()+500,Vd(e,t)):nd=yt(e,t);e:do try{if(X!==0&&J!==null){t=J;var a=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,a,1);break;case 2:case 9:if(Qa(a)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},a.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Qa(a)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,a,7));break;case 5:var o=null;switch(J.tag){case 26:o=J.memoizedState;case 5:case 27:var c=J;if(o?Ym(o):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,a,5);break;case 6:X=0,ed=null,$d(e,t,a,6);break;case 8:Bd(),ad=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ga=ha=null,w.H=r,w.A=i,K=n,J===null?(q=null,Y=0,Ei(),ad):0}function Xd(){for(;J!==null&&!Xe();)Zd(J)}function Zd(e){var t=dl(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:rs(t);var r=t;r===ra&&(V?(la(r),r.tag===5&&r.stateNode!=null&&(B=r.stateNode)):(la(r),V=!0));default:bl(n,t),t=J=Li(t,id),t=dl(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){ga=ha=null,rs(t),ro=null,io=0;var i=t.return;try{if(Ac(e,i,t,n,Y)){ad=1,Tc(e,Wi(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Tc(e,Wi(n,e.current)),J=null;return}t.flags&32768?(V||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=ko.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=vl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=yl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ti,Tt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Fa(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(nt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),zl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,T.p=i,w.T=r}}yd=1,zl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=Yr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Jr(s.ownerDocument.documentElement,s)){if(c!==null&&Xr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=qr(s,h),v=qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,T.p=i,w.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,T.p=r,w.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Ze();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),At(r),n=n.stateNode,ct&&typeof ct.onCommitFiberRoot==`function`)try{ct.onCommitFiberRoot(st,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ma(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=At(Sd),r=w.T,i=T.p;try{T.p=32>n?32:n,w.T=null,n=wd,wd=null;var a=bd,o=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(s(331));var c=K;if(K|=4,Yu(a.current),Vu(a,a.current,o,n),K=c,Df(0,!1),ct&&typeof ct.onPostCommitFiberRoot==`function`)try{ct.onPostCommitFiberRoot(st,a)}catch{}return!0}finally{T.p=i,w.T=r,uf(e,t)}}function pf(e,t,n){t=Wi(n,t),t=Dc(e.stateNode,t,2),e=go(e,t,2),e!==null&&(wt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=Wi(n,e),n=Oc(2),r=go(t,n,2),r!==null&&(kc(n,r,t,e),wt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Qe()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=St()),e=ki(e,t),e!==null&&(wt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Je(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ut(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=vt(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||yt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Qe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ut(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=xt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=vt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ye(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||yt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ye(r),At(n)){case 2:case 8:n=tt;break;case 32:n=nt;break;case 268435456:n=it;break;default:n=nt}return r=jf.bind(null,e),n=Je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ye(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=vt(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Qe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?Je(et,Of):kf()})}function Pf(){if(Tf===0){var e=Ra;e===0&&(e=mt,mt<<=1,!(mt&261888)&&(mt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:yn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ft]||null).action),o=r.submitter;o&&(t=(t=o[Ft]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Vn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);$s(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),$s(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<gi.length;Lf++){var Rf=gi[Lf];_i(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}_i(ci,`onAnimationEnd`),_i(li,`onAnimationIteration`),_i(ui,`onAnimationStart`),_i(`dblclick`,`onDoubleClick`),_i(`focusin`,`onFocus`),_i(`focusout`,`onBlur`),_i(di,`onTransitionRun`),_i(fi,`onTransitionStart`),_i(pi,`onTransitionCancel`),_i(mi,`onTransitionEnd`),N(`onMouseEnter`,[`mouseout`,`mouseover`]),N(`onMouseLeave`,[`mouseout`,`mouseover`]),N(`onPointerEnter`,[`pointerout`,`pointerover`]),N(`onPointerLeave`,[`pointerout`,`pointerover`]),Kt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Kt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Kt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Kt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Kt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Lt];n===void 0&&(n=t[Lt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Wt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!An||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=A(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}Dn(function(){var r=a,i=Sn(n),o=[];e:{var s=hi.get(e);if(s!==void 0){var c=Vn,u=e;switch(e){case`keypress`:if(In(n)===0)break e;case`keydown`:case`keyup`:c=ar;break;case`focusin`:u=`focus`,c=Xn;break;case`focusout`:u=`blur`,c=Xn;break;case`beforeblur`:case`afterblur`:c=Xn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Jn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Yn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=cr;break;case ci:case li:case ui:c=Zn;break;case mi:c=lr;break;case`scroll`:case`scrollend`:c=Un;break;case`wheel`:c=ur;break;case`copy`:case`cut`:case`paste`:c=Qn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=or;break;case`submit`:c=sr;break;case`toggle`:case`beforetoggle`:c=dr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=On(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==xn&&(u=n.relatedTarget||n.fromElement)&&(A(u)||u[It]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?A(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Jn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=or,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Vt(s),h=c==null?u:Vt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,A(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?re(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Vt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=jr;else if(Tr(s)){if(Mr)_=Vr;else{_=zr;var v=Rr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&gn(r.elementType)&&(_=jr):_=Br;if(_&&=_(e,r)){Er(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Vt(r):window,e){case`focusin`:(Tr(v)||v.contentEditable===`true`)&&(Qr=v,$r=r,ei=null);break;case`focusout`:ei=$r=Qr=null;break;case`mousedown`:ti=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ti=!1,ni(o,n,i);break;case`selectionchange`:if(Zr)break;case`keydown`:case`keyup`:ni(o,n,i)}var y;if(pr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else xr?yr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(gr&&n.locale!==`ko`&&(xr||b!==`onCompositionStart`?b===`onCompositionEnd`&&xr&&(y=Fn()):(Mn=i,Nn=`value`in Mn?Mn.value:Mn.textContent,xr=!0)),v=Jf(r,b),0<v.length&&(b=new $n(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=br(n),y!==null&&(b.data=y)))),(y=hr?Sr(e,n):Cr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new $n(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=On(e,n),i!=null&&r.unshift(qf(e,i,a)),i=On(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=On(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=On(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&fn(e,``+r);else return;break;case`className`:I(e,`class`,r);break;case`tabIndex`:I(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:I(e,n,r);break;case`style`:hn(e,r,a);return;case`data`:if(t!==`object`){I(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=bn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=yn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Zt(e,`popover`,r);break;case`xlinkActuate`:L(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:L(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:L(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:L(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:L(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:L(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:L(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:L(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:L(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Zt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=_n.get(n)||n,Zt(e,n,r);else return}F=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:hn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)fn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=bn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Gt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Ft]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}F=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Zt(e,n,r)}return}F=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}sn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&ln(e,!!r,n,!0):ln(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}dn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(gn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(F=!0),a=m;break;case`name`:m!==f&&(F=!0),i=m;break;case`checked`:m!==f&&(F=!0),u=m;break;case`defaultChecked`:m!==f&&(F=!0),d=m;break;case`value`:m!==f&&(F=!0),o=m;break;case`defaultValue`:m!==f&&(F=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}on(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(F=!0),p=a;break;case`defaultValue`:a!==l&&(F=!0),c=a;break;case`multiple`:a!==l&&(F=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?ln(e,!!n,n?[]:``,!1):ln(e,!!n,t,!0)):ln(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(F=!0),p=i;break;case`defaultValue`:i!==a&&(F=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}un(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(F=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(gn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Pt]=r,n[Ft]=t,np(n,e,t),Ut(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[D]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=A(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),k(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[D])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===bn&&(e.onclick=null),k(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);k(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=j(e);t!==null&&t.tag===5&&t.type===`form`?tc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=an(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Ut(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+an(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+an(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+an(n.imageSizes)+`"]`)):i+=`[href="`+an(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[O]=!0,o.onload=o.onerror=function(){M(o)}),Ut(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+an(r)+`"][href="`+an(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Ut(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ht(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Ut(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ht(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ut(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ht(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ut(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Pe.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ht(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Ht(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ht(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+an(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[O]){r.loading=1;return}}else t=e.createElement(`link`),t[O]=!0,t.onload=t.onerror=M.bind(null,t),np(t,`link`,n),Ut(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+an(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+an(n.href)+`"]`);if(r)return t.instance=r,Ut(r),r;var i=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ut(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Ut(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Ut(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Ut(i),i):(r=n,(i=vm.get(a))&&(r=C({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Ut(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[D]||a[Pt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ut(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Ut(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:de,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ct(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.hiddenUpdates=Ct(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Pi(3,null,null,t),e.current=a,a.stateNode=e,t=ja(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},po(a),e}function uh(e){return e?(e=Mi,e):Mi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=ho(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=go(e,r,t),n!==null&&(Pd(n,e,t),_o(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ki(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=kt(t);var n=ki(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=j(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=_t(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ut(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Qe()+500,Df(0,!1))}}break;case 31:case 13:s=ki(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Sn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=A(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch($e()){case et:return 2;case tt:return 8;case nt:case rt:return 32;case it:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=j(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=A(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xn=r,n.target.dispatchEvent(r),xn=null}else return t=j(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=j(n);a!==null&&(e.splice(t,3),t-=3,$s(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ft]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ft]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[It]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=jt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{st=Jh.inject(qh),ct=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Sc,a=Cc,o=wc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[It]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function u(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:l(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var d=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},f=e=>{let t=d(e);return t.charAt(0).toUpperCase()+t.slice(1)},p=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function h(e){return e!=null}function g(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??m.width,a=e.size??e.height??m.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?p(...c):p(`lucide`,...s,...c),u=t.strokeWidth??m[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??m.width)/Number(t.size??t.width??m.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(m).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&h(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&h(t.width)&&{[r(`width`)]:t.width},...`height`in t&&h(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function _(e,t={}){return g(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var v=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},y=n(),b=(0,y.createContext)({}),ee=()=>(0,y.useContext)(b),te=(0,y.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:m=24,strokeWidth:h=2,absoluteStrokeWidth:g=!1,nonScalingStroke:b=!1,color:te=`currentColor`,className:x=``}=ee()??{},ne=v(d),[S,re,C=[]]=_(u,{color:e??te,width:n??t??m,height:r??t??m,strokeWidth:i??h,absoluteStrokeWidth:a??g,nonScalingStroke:o??b,className:p(x,s),hasA11yProp:ne,attributes:d});return(0,y.createElement)(S,{ref:f,...re},[...C.map(([e,t])=>(0,y.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function x(e,t=[],n=[]){let r=typeof e==`string`?u(e,t,n):e,i=(0,y.forwardRef)(({className:e,...t},n)=>(0,y.createElement)(te,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=f(r.name)),i}var ne={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};ne.node;var S=x(ne),re={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};re.node;var C=x(re),ie={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};ie.node;var ae=x(ie),oe={name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]};oe.node;var se=x(oe),ce={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};ce.node;var le=x(ce),ue={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};ue.node;var de=x(ue),fe={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};fe.node;var pe=x(fe),me={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};me.node;var he=x(me),ge={name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]};ge.node;var _e=x(ge),ve={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};ve.node;var ye=x(ve),be={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};be.node;var xe=x(be),Se={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]};Se.node;var Ce=x(Se),we={name:`compass`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,key:`9ktpf1`}]]};we.node;var Te=x(we),Ee={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};Ee.node;var w=x(Ee),T={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};T.node;var De=x(T),Oe={name:`dumbbell`,size:24,node:[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`,key:`9m4mmf`}],[`path`,{d:`m2.5 21.5 1.4-1.4`,key:`17g3f0`}],[`path`,{d:`m20.1 3.9 1.4-1.4`,key:`1qn309`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`,key:`1t2c92`}],[`path`,{d:`m9.6 14.4 4.8-4.8`,key:`6umqxw`}]]};Oe.node;var ke=x(Oe),Ae={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]};Ae.node;var je=x(Ae),E={name:`file`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}]]};E.node;var Me=x(E),Ne={name:`folder-open`,size:24,node:[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,key:`usdka0`}]]};Ne.node;var Pe=x(Ne),Fe={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]};Fe.node;var Ie=x(Fe),Le={name:`graduation-cap`,size:24,node:[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]};Le.node;var Re=x(Le),ze={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};ze.node;var Be=x(ze),Ve={name:`keyboard`,size:24,node:[[`path`,{d:`M10 8h.01`,key:`1r9ogq`}],[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M14 8h.01`,key:`1primd`}],[`path`,{d:`M16 12h.01`,key:`1l6xoz`}],[`path`,{d:`M18 8h.01`,key:`emo2bl`}],[`path`,{d:`M6 8h.01`,key:`x9i8wu`}],[`path`,{d:`M7 16h10`,key:`wp8him`}],[`path`,{d:`M8 12h.01`,key:`czm47f`}],[`rect`,{width:`20`,height:`16`,x:`2`,y:`4`,rx:`2`,key:`18n3k1`}]]};Ve.node;var He=x(Ve),Ue={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};Ue.node;var We=x(Ue),Ge={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};Ge.node;var Ke=x(Ge),qe={name:`list-checks`,size:24,node:[[`path`,{d:`M13 5h8`,key:`a7qcls`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`m3 17 2 2 4-4`,key:`1jhpwq`}],[`path`,{d:`m3 7 2 2 4-4`,key:`1obspn`}]]};qe.node;var Je=x(qe),Ye={name:`list-ordered`,size:24,node:[[`path`,{d:`M11 5h10`,key:`1cz7ny`}],[`path`,{d:`M11 12h10`,key:`1438ji`}],[`path`,{d:`M11 19h10`,key:`11t30w`}],[`path`,{d:`M4 4h1v5`,key:`10yrso`}],[`path`,{d:`M4 9h2`,key:`r1h2o0`}],[`path`,{d:`M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`,key:`xtkcd5`}]]};Ye.node;var Xe=x(Ye),Ze={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Ze.node;var Qe=x(Ze),$e={name:`messages-square`,size:24,node:[[`path`,{d:`M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`,key:`1n2ejm`}],[`path`,{d:`M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1`,key:`1qfcsi`}]]};$e.node;var et=x($e),tt={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};tt.node;var nt=x(tt),rt={name:`pause`,size:24,node:[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`kaeet6`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`,key:`1wsw3u`}]]};rt.node;var it=x(rt),at={name:`play`,size:24,node:[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`,key:`10ikf1`}]]};at.node;var ot=x(at),st={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]};st.node;var ct=x(st),lt={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};lt.node;var ut=x(lt),dt={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};dt.node;var ft=x(dt),pt={name:`shuffle`,size:24,node:[[`path`,{d:`m18 14 4 4-4 4`,key:`10pe0f`}],[`path`,{d:`m18 2 4 4-4 4`,key:`pucp1d`}],[`path`,{d:`M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22`,key:`1ailkh`}],[`path`,{d:`M2 6h1.972a4 4 0 0 1 3.6 2.2`,key:`km57vx`}],[`path`,{d:`M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45`,key:`os18l9`}]]};pt.node;var mt=x(pt),ht={name:`signal-high`,size:24,node:[[`path`,{d:`M2 20h.01`,key:`4haj6o`}],[`path`,{d:`M7 20v-4`,key:`j294jx`}],[`path`,{d:`M12 20v-8`,key:`i3yub9`}],[`path`,{d:`M17 20V8`,key:`1tkaf5`}]]};ht.node;var gt=x(ht),_t={name:`skip-back`,size:24,node:[[`path`,{d:`M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`,key:`15892j`}],[`path`,{d:`M3 20V4`,key:`1ptbpl`}]]};_t.node;var vt=x(_t),yt={name:`skip-forward`,size:24,node:[[`path`,{d:`M21 4v16`,key:`7j8fe9`}],[`path`,{d:`M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`,key:`zs4d6`}]]};yt.node;var bt=x(yt),xt={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};xt.node;var St=x(xt),Ct={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};Ct.node;var wt=x(Ct),Tt={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};Tt.node;var Et=x(Tt),Dt={name:`target`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`circle`,{cx:`12`,cy:`12`,r:`6`,key:`1vlfrh`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]};Dt.node;var Ot=x(Dt),kt={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};kt.node;var At=x(kt),jt={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};jt.node;var Mt=x(jt),Nt={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Nt.node;var Pt=x(Nt),Ft=c(),It=e=>e.length*7.5+20,Lt=e=>{let t=e.map(e=>e.panel).filter(e=>!!e);return t.length?t.some(e=>e.curves)?{w:290,h:214}:{w:Math.max(...t.map(e=>Math.max(e.title.length*7.6+48,...e.lines.map(e=>e.length*7.25+30)))),h:Math.max(...t.map(e=>e.lines.length))*19+46}:null},Rt=e=>e.flatMap(e=>[...e.items.map(e=>({x0:e.x-e.w/2,x1:e.x+e.w/2,y0:e.y-e.w*.29,y1:e.y+e.h+e.w*.29})),...e.pills.map(e=>({x0:e.x-It(e.t)/2,x1:e.x+It(e.t)/2,y0:e.y-12,y1:e.y+13})),...e.notes.map(e=>({x0:e.x-e.t.length*3.6,x1:e.x+e.t.length*3.6,y0:e.y-10,y1:e.y+4}))]),zt=(e,t,n)=>{let r=Rt(e),i=Lt(e);if(!r.length)return{s:1,tx:t/2,ty:n/2,px:i?(t-i.w)/2:0,py:i?(n-i.h)/2:0};let a=r.reduce((e,t)=>({x0:Math.min(e.x0,t.x0),y0:Math.min(e.y0,t.y0),x1:Math.max(e.x1,t.x1),y1:Math.max(e.y1,t.y1)})),o=(e,t,n,r,i=1)=>{let o=Math.min(1.3,(n-28)/(a.x1-a.x0),(r-28)/(a.y1-a.y0))*i;return{s:o,tx:e+n/2-o*(a.x0+a.x1)/2,ty:t+r/2-o*(a.y0+a.y1)/2}};if(!i)return{...o(0,0,t,n),px:0,py:0};let s=t-i.w-6,c=n-i.h-6,l={...o(0,0,t-i.w-12,n),px:s,py:c},u={...o(0,0,t,n-i.h-12),px:s,py:c},d=l.s>=u.s?l:u;for(let e of[1,.92,.84,.76]){let a=o(0,0,t,n,e);if(a.s<=d.s)break;let l=[[s,4],[s,c],[4,c],[4,4]].find(([e,t])=>!r.some(n=>n.x0*a.s+a.tx<e+i.w+8&&n.x1*a.s+a.tx>e-8&&n.y0*a.s+a.ty<t+i.h+8&&n.y1*a.s+a.ty>t-8));if(l){d={...a,px:l[0],py:l[1]};break}}return d},Bt=e=>{let t={items:[],edges:[],pills:[],notes:[],zones:[],hud:[]};for(let n of e)t.items.push(...n.items??[]),t.edges.push(...n.edges??[]),t.pills.push(...n.pills??[]),t.notes.push(...n.notes??[]),t.zones.push(...n.zones??[]),t.hud.push(...n.hud??[]),n.panel&&(t.panel=n.panel);return t},D=(...e)=>[Bt(e)],O=e=>{let t=[];return e((...e)=>t.push(Bt(e))),t},k=(e,t,n)=>{let r=n=>n?.map(n=>({...n,x:n.x+e,y:n.y+t})),i=([n,r])=>[n+e,r+t];return{...n,items:r(n.items),pills:r(n.pills),notes:r(n.notes),edges:n.edges?.map(e=>({...e,a:i(e.a),b:i(e.b)})),zones:n.zones?.map(e=>({...e,pts:e.pts.map(i)}))}},A=(...e)=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([String(e[n]),e[n+1]]);return{hud:t}},j=(e,t,n)=>({panel:{title:e,lines:t.replace(/^\n|\n\s*$/g,``).split(`
`),hl:n===void 0?[]:[n].flat()}}),Vt=(e,t)=>({panel:{title:e,lines:[],curves:t}}),Ht=(e,t,n,r,i=`pill-${n}`)=>({pills:[{id:i,x:e,y:t,t:n,c:r}]}),Ut=(e,t,n)=>{let r=n;for(let n in e)e[n].includes(t)&&(r=n);return r},M=(e,t)=>Array.from({length:Math.max(0,t-e)},(t,n)=>e+n),Wt=50,Gt=29,Kt=(e,t,n)=>{let r=new Map;return e.map((e,i)=>{if(!n)return`${t}${i}`;let a=r.get(e)??0;return r.set(e,a+1),`${t}=${e}#${a}`})},N=(e,t={})=>{let{base:n=`b`,id:r=`a`,idx:i=!0,ptr:a={}}=t,o=Kt(e,r,t.track),s=e.map((e,r)=>{let i=t.bars?10+Math.max(0,Number(e))*t.bars:12,a=e===null||e===``;return{id:o[r],x:r*Wt,y:r*Gt+12-i,w:t.bars?72:84,h:i,c:a?`w`:Ut(t.c,r,n),t:a?``:String(e),flat:!0}}),c=i?e.map((e,t)=>({id:`${r}n${t}`,x:t*Wt-35,y:t*Gt+36,t:String(t)})):[],l={},u=Object.entries(a).map(([e,t])=>{let n=It(e),a=(l[t]??(i?46:34))+n/2;return l[t]=a+n/2+6,{id:`${r}p${e}`,x:t*Wt-a,y:t*Gt+12+a*.58,t:e,c:`y`}}),d=[];if(t.win){let[e,n,i]=t.win,a=(e,t)=>[e*Wt+t*Wt,e*Gt-t*Gt+12];d.push({id:`${r}win`,t:i,pts:[a(e-.64,.68),a(n+.64,.68),a(n+.64,-.68),a(e-.64,-.68)],c:`g`})}return t.name&&c.push({id:`${r}name`,x:-20,y:-40,t:t.name}),{items:s,notes:c,pills:u,zones:d}},qt=(e,t={})=>{let n=t.id??`m`,r=(e,t)=>[(t-e)*36,(t+e)*20.8],i=[],a=[];return e.forEach((e,a)=>e.forEach((e,o)=>{let[s,c]=r(a,o),l=e===null||e===``;i.push({id:`${n}${a},${o}`,x:s,y:c,w:62,h:8,flat:!0,t:l?``:String(e),c:t.c?.(a,o,e)??(l?`w`:`b`)})})),t.rh?.forEach((e,t)=>{let[i,o]=r(t,-1.05);a.push({id:`${n}r${t}`,x:i,y:o+5,t:String(e??``)})}),t.ch?.forEach((e,t)=>{let[i,o]=r(-1.05,t);a.push({id:`${n}c${t}`,x:i,y:o+5,t:String(e??``)})}),{items:i,notes:a}},Jt=(e,t={})=>{let n=t.id??`l`,r=Kt(e,n,t.track),i=e=>t.pos?.[e]??[e*98,e*56],a=t.next??e.map((t,n)=>n<e.length-1?n+1:null),o=e.map((e,n)=>({id:r[n],x:i(n)[0],y:i(n)[1],w:66,h:32,c:Ut(t.c,n,t.base??`b`),t:String(e)})),s=[];a.forEach((e,r)=>{if(e==null)return;let a=i(r),o=i(e),c=!t.pos&&e!==r+1,l=(e,n,i,a)=>({id:i,a:[e[0],e[1]+16],b:[n[0],n[1]+16],arrow:!0,trim:40,bend:a,c:t.hot?.includes(r)?`o`:void 0,flow:t.hot?.includes(r)});s.push(l(a,o,`${n}e${r}-${e}`,c?e<r?-46*Math.min(3,r-e):-46*(e-r):t.double?10:void 0)),t.double&&s.push(l(o,a,`${n}b${r}-${e}`,10))});let c={};return{items:o,edges:s,pills:Object.entries(t.ptr??{}).filter(([,t])=>t>=0&&t<e.length).map(([e,t])=>{let r=(c[t]=(c[t]??0)+1)-1;return{id:`${n}p${e}`,x:i(t)[0]-46,y:i(t)[1]+60+r*26,t:e,c:`y`}})}},Yt=(e,t={})=>{let n=t.id??`s`;return{items:e.map((e,r)=>({id:`${n}${r}`,x:0,y:-r*54,w:92,h:12,flat:!0,z:r+1,c:Ut(t.c,r,t.base??`v`),t:String(e??``)})),zones:[{id:`${n}z`,pts:[[0,-26],[64,11],[0,48],[-64,11]]}],pills:t.name?[{id:`${n}name`,x:0,y:70,t:t.name}]:[]}},P=(e,t={})=>{let n=t.id??`t`,r=t.gap??58,i=[],a=t=>{t>=e.length||e[t]===null||(a(2*t+1),i.push(t),a(2*t+2))};a(0);let o=Kt(e,n,t.track),s=new Map(i.map((e,t)=>[e,[t*r,Math.floor(Math.log2(e+1))*84]])),c=[],l=[],u=[];for(let[r,[i,a]]of s){if(c.push({id:o[r],x:i,y:a,w:60,h:28,c:Ut(t.c,r,t.base??`b`),t:String(e[r])}),r){let[e,o]=s.get(r-1>>1),c=t.hot?.includes(r);l.push({id:`${n}e${r}`,a:[e,o+14],b:[i,a+14],c:c?`o`:void 0,flow:c,trim:30})}t.tag?.[r]!==void 0&&u.push({id:`${n}g${r}`,x:i,y:a+60,t:t.tag[r],c:`y`})}return{items:c,edges:l,pills:u}},F=(e,t,n={})=>{let r=n.id??`g`,i=e=>{let t=n.base??`b`;for(let r in n.c)n.c[r].includes(e)&&(t=r);return t};return{items:Object.entries(e).map(([e,[t,n]])=>({id:r+e,x:t,y:n,w:66,h:32,c:i(e),t:e})),edges:t.map(t=>{let[,i,a,o,s]=t.match(/^(\w+)([->])(\w+)(?::(.+))?$/),c=`${i}${a}${o}`,l;for(let e in n.ec)n.ec[e].some(e=>e===c||a===`-`&&e===`${o}-${i}`)&&(l=e);let[u,d]=[e[i],e[o]];return{id:`${r}${c}`,a:[u[0],u[1]+16],b:[d[0],d[1]+16],arrow:a===`>`,t:s,c:l,flow:!!l&&l!==`x`&&!n.still,trim:40,dash:l===`x`||n.dash?.includes(c)}}),pills:Object.entries(n.tag??{}).map(([t,n])=>({id:`${r}t${t}`,x:e[t][0],y:e[t][1]-34,t:String(n),c:`y`}))}},Xt=(e,t,n,r,i=`b`,a=104,o=54)=>({items:[{id:e,x:t,y:n,w:a,h:o,c:i,t:r}]}),Zt=(e,t,n,r={})=>({edges:[{id:e,a:t,b:n,arrow:!0,trim:56,...r}]}),I=(e,t,n,r,i)=>({title:e,short:t,kind:n,body:r.trim().split(`
`).map(e=>e.trim()).filter(Boolean).join(`
`),frames:i}),L=(e,t,n,r,i,a,o)=>({slug:e,title:t,sub:n,min:r,level:i,learn:a,steps:o}),Qt=Vt(`How work grows`,[{name:`n²`,c:`r`,f:e=>3.2*e*e},{name:`n log n`,c:`o`,f:e=>.95*e*(.35+.65*Math.log2(1+e))},{name:`n`,c:`b`,f:e=>.55*e},{name:`log n`,c:`g`,f:e=>.16*Math.log2(1+9*e)/1.6}]),$t=[`Ada`,`Bo`,`Cy`,`Dee`,`Eli`,`Fay`,`Gus`,`Hal`],en=L(`big-o`,`Big-O: Counting Work`,`Why one program finishes instantly and another never does.`,10,`Beginner`,[`Count steps instead of seconds`,`Tell O(1), O(log n), O(n) and O(n²) apart`,`Drop constants and small terms`,`Read the cost of nested loops`],[I(`Your search is fine, until it isn’t`,`The problem`,`Problem`,`
    You look for one name in a contact list by checking each entry. With 8 contacts it feels instant.
    With 8 million contacts the same code makes a million times more checks. The code never changed. The **input size** did.
    ! Speed is not one number. What matters is how the work grows as the input grows.`,O(e=>$t.forEach((t,n)=>e(N($t,{c:{x:M(0,n),[n===7?`g`:`o`]:[n]},ptr:{i:n}}),A(`Contacts`,8,`Checks`,n+1),j(`Linear search`,`for name in contacts:
  if name == "Hal":
    return found`,n===7?2:1))))),I(`Count steps, not seconds`,`Count steps`,`Idea`,`
    Seconds depend on the laptop, the language and what else is running. Steps do not.
    Let **n** be the number of items. Linear search takes at most \`n\` checks, so we say it runs in **O(n)** time, or **linear time**.
    ? Big-O usually describes the worst case: the name is last, or missing.`,O(e=>[2,4,8].forEach(t=>e(N(M(1,t+1),{c:{o:M(0,t)}}),A(`n`,t,`Worst-case checks`,t))))),I(`Constant time: one hop`,`O(1)`,`Technique`,`
    Asking an array for item 5 takes one step, whether it holds ten items or ten billion. The computer calculates where item 5 lives and goes straight there.
    That is **constant time**, written \`O(1)\`. It does not mean fast. It means the cost does not grow.`,O(e=>[5,2,7].forEach(t=>e(N($t,{c:{g:[t]},ptr:{[`[${t}]`]:t}}),A(`n`,8,`Steps`,1),j(`Direct access`,`contacts[${t}]  → ${$t[t]}`,0))))),I(`Nested loops multiply`,`O(n²)`,`Pitfall`,"\n    To find duplicates you might compare every item with every other item. Each of `n` items triggers `n` comparisons.\n    That is **quadratic time**, `O(n²)`. Double the input and the work goes up four times.\n    !! 1,000 items means about a million steps. 100,000 items means ten billion.",O(e=>{let t=[4,8,1,6,9];for(let n=0;n<5;n++)for(let r=0;r<5;r++)n!==r&&(n<2||r===4||n===4&&r===3)&&e(N(t,{c:{o:[r],y:[n]},ptr:{i:n,j:r}}),A(`n`,5,`-Pairs so far`,n*5+r+1),j(`All pairs`,`for i in range(n):
  for j in range(n):
    compare(a[i], a[j])`,2))})),I(`Halving is a superpower`,`O(log n)`,`Insight`,`
    If each step throws away half of what is left, very few steps are needed. 8 items take 3 halvings. A billion items take about 30.
    That is **logarithmic time**, \`O(log n)\`.
    ! A logarithm answers one question: how many times can I halve this before reaching one?`,O(e=>[8,4,2,1].forEach((t,n)=>e(N(M(1,9),{c:{x:M(t,8),g:t===1?[0]:[]}}),A(`Items left`,t,`+Halvings`,n))))),I(`Keep only what matters`,`Simplify`,`Technique`,"\n    Say your code takes `3n² + 5n + 20` steps. When `n` is large, the `n²` part dwarfs the rest, so we write `O(n²)`.\n    Drop the constants. Drop the smaller terms. Steps that run one after another add; steps inside a loop multiply.\n    ? Constants still matter in practice. Big-O tells you the shape of the curve, not its exact height.",D(N([300,50,20],{bars:.45,idx:!1,c:{r:[0],x:[1,2]}}),j(`3n² + 5n + 20 at n = 10`,`3n²  = 300
5n   =  50
20   =  20
→ O(n²)`,3))),I(`The growth chart`,`Recap`,`Recap`,`
    Almost every algorithm you meet lands on one of these curves.
    - **O(1)** stays flat as the input grows.
    - **O(log n)** halves the problem each step.
    - **O(n)** touches each item once.
    - **O(n log n)** is what good sorting costs.
    - **O(n²)** compares everything with everything.`,D(N([1,3,8,24,64],{bars:2.3,idx:!1,c:{g:[0,1],b:[2],o:[3],r:[4]}}),Qt,A(`Input`,`n = 8`)))]),tn=L(`arrays`,`Arrays & Memory`,`The simplest structure, and the one everything else is built on.`,9,`Beginner`,[`Why indexing is instant`,`Why inserting in the middle is slow`,`How dynamic arrays grow`,`What amortized cost means`],[I(`Memory is a street of numbered houses`,`Memory`,`Idea`,`
    Your computer’s memory is one long row of slots, each with an address. An **array** reserves neighbouring slots, one after another.
    Because the slots are side by side and equal in size, knowing where the first one lives tells you where all of them live.`,D(N([12,7,31,5,18,9],{c:{b:M(0,6)},name:`address 1000`}),A(`Slot size`,`4 bytes`,`Length`,6))),I(`Indexing is arithmetic`,`Index`,`Technique`,`
    To read \`a[4]\` there is nothing to search. Multiply the index by the slot size, add the start address, and jump there.
    ! Array access is O(1) because finding an address is one multiplication and one addition.`,O(e=>[0,4,2].forEach(t=>e(N([12,7,31,5,18,9],{c:{g:[t]},ptr:{here:t}}),A(`+Steps`,1),j(`Address of a[i]`,`start + i × size\n1000 + ${t} × 4\n= ${1e3+t*4}`,2))))),I(`Inserting makes everyone move`,`Insert`,`Problem`,`
    Neighbours have no gaps between them. To put a value at index 1, every later value must shift one slot right first.
    In the worst case you insert at the front and move all \`n\` items. Deleting has the same problem in reverse.
    ~ Insert at the end: O(1)
    ~ Insert at the front: O(n)`,O(e=>{let t=[12,7,31,5,null];e(N(t),A(`Moves`,0));for(let n=4,r=1;n>1;n--,r++)t[n]=t[n-1],t[n-1]=null,e(N(t,{c:{o:[n]}}),A(`-Moves`,r));t[1]=99,e(N(t,{c:{g:[1]}}),A(`-Moves`,3))})),I(`When the array is full`,`Full`,`Problem`,"\n    The slot after your array may already belong to something else, so an array cannot simply stretch.\n    A **dynamic array** (Python’s `list`, Java’s `ArrayList`, C++’s `vector`) solves this by reserving a bigger block elsewhere and copying everything across.",O(e=>{let t=[3,8,2,6];for(let n=0;n<=4;n++)e(k(0,0,N(t,{c:{x:M(0,n)}})),k(170,-100,N(M(0,8).map(e=>e<n?t[e]:null),{id:`n`,c:{g:M(0,n)}})),A(`Old size`,4,`New size`,8,`Copied`,n))})),I(`Doubling pays for itself`,`Doubling`,`Insight`,`
    Copying is expensive, so how often does it happen? If the size doubles every time, the copies cost 1 + 2 + 4 + 8…, which always adds up to less than twice the final size.
    Spread over all the appends, each one costs a constant amount on average. That is **amortized O(1)**.
    ? Growing by one slot each time would copy everything on every append: O(n²) overall.`,O(e=>M(1,10).forEach(t=>{let n=M(1,t+1).map(e=>e>1&&Number.isInteger(Math.log2(e-1))?e:1);e(N(n,{bars:11,c:{r:M(0,t).filter(e=>n[e]>1)}}),A(`Appends`,t,`Total writes`,n.reduce((e,t)=>e+t,0),`+Average`,(n.reduce((e,t)=>e+t,0)/t).toFixed(1)))}))),I(`When to reach for an array`,`Recap`,`Recap`,`
    Arrays are the default choice. Leave them only when you have a reason.
    - Reading or writing by index is **O(1)**.
    - Appending is **amortized O(1)**.
    - Inserting or deleting in the middle is **O(n)**.
    - Neighbouring slots also load together into the CPU cache, which makes scans very fast.`,D(N([12,7,31,5,18,9],{c:{g:[5],r:[0]},ptr:{slow:0,fast:5}}),j(`Cost sheet`,`read a[i]      O(1)
append         O(1)*
insert middle  O(n)
search         O(n)
* amortized`,0)))]),nn=`def fact(n):
  if n == 1: return 1
  return n * fact(n - 1)`,rn=[en,tn,L(`recursion`,`Recursion`,`A function that solves a problem by asking a smaller copy of itself.`,11,`Beginner`,[`Spot the base case and the recursive case`,`Follow the call stack down and back up`,`See why repeated calls explode`,`Know what recursion costs in memory`],[I(`A problem inside a problem`,`The idea`,`Idea`,`
    What is 4 × 3 × 2 × 1? It is 4 times the answer to 3 × 2 × 1. And that is 3 times the answer to 2 × 1.
    Each question contains a smaller version of itself. **Recursion** writes that down directly: the function calls itself on the smaller piece.`,D(Xt(`f4`,0,0,`fact(4)`,`o`),Xt(`f3`,150,87,`fact(3)`),Xt(`f2`,300,174,`fact(2)`),Zt(`e1`,[0,27],[150,114],{c:`o`,flow:!0,trim:64}),Zt(`e2`,[150,114],[300,201],{trim:64}),j(`Factorial`,nn))),I(`Two parts, always`,`Two cases`,`Technique`,`
    The **base case** is small enough to answer immediately. Here, \`fact(1)\` is 1.
    The **recursive case** does a little work and hands a smaller problem onward.
    !! Forget the base case, or fail to shrink the problem, and the calls never stop. You get a stack overflow.`,O(e=>{e(Xt(`a`,0,0,`n > 1
recurse`,`o`,130,62),Xt(`b`,210,121,`n = 1
stop`,`w`,130,62),Zt(`e`,[0,31],[210,152],{trim:80,flow:!0,c:`o`}),j(`Factorial`,nn,2)),e(Xt(`a`,0,0,`n > 1
recurse`,`b`,130,62),Xt(`b`,210,121,`n = 1
stop`,`g`,130,62),Zt(`e`,[0,31],[210,152],{trim:80}),j(`Factorial`,nn,1))})),I(`Calls pile up on the stack`,`Call stack`,`Technique`,`
    Each call pauses and waits for the one it made. The computer keeps the paused calls on the **call stack**, newest on top.
    When the base case answers, the stack unwinds. Each call finishes its multiplication and passes the result down.`,O(e=>{let t=[4,3,2,1];t.forEach((n,r)=>e(Yt(t.slice(0,r+1).map(e=>`f(${e})`),{c:{o:[r]},name:`call stack`}),A(`Depth`,r+1,`Result`,`…`),j(`Factorial`,nn,r===3?1:2)));let n=1;for(let r=3;r>=0;r--)n*=t[r],e(Yt(t.slice(0,r+1).map(e=>`f(${e})`),{c:{g:[r]},name:`call stack`}),A(`Depth`,r+1,`+Returns`,n),j(`Factorial`,nn,r===3?1:2))})),I(`Trust the smaller call`,`Trust it`,`Insight`,`
    Do not trace every level in your head. Assume \`fact(n - 1)\` already works, then ask: what do I do with its answer?
    ! This is the **leap of faith**. If the base case is right and each step is right, the whole thing is right.
    It is the same reasoning as a proof by induction.`,D(Xt(`me`,0,0,`you
n × ?`,`o`,120,60),Xt(`it`,230,133,`fact(n-1)
it works`,`g`,130,64),Zt(`a`,[0,30],[230,165],{trim:76,bend:22}),Zt(`b`,[230,165],[0,30],{trim:76,bend:22,c:`g`,flow:!0}),Ht(220,30,`just trust the answer`,`g`))),I(`Two calls each: the explosion`,`Explosion`,`Pitfall`,"\n    Fibonacci calls itself twice: `fib(n-1) + fib(n-2)`. Drawn out, the calls form a tree that nearly doubles at every level.\n    Look at the highlighted nodes. `fib(2)` is computed again and again. For `fib(50)` that means tens of billions of calls.\n    ? Storing answers the first time fixes this. That is the start of dynamic programming, in module 8.",O(e=>{let t=[5,4,3,3,2,2,1,2,1];M(1,10).forEach(n=>e(P(t.map((e,t)=>t<n?e:null),{c:{r:M(0,n).filter(e=>t[e]===2),o:M(0,n).filter(e=>t[e]===3)}}),A(`-Calls`,n,`Asked for`,`fib(5)`)))})),I(`Recursion in one page`,`Recap`,`Recap`,`
    Use recursion when the data or the problem is nested: trees, folders, combinations, divide and conquer.
    - The **base case** stops it.
    - The **recursive case** must move closer to the base case.
    - Every waiting call uses memory, so depth \`d\` costs \`O(d)\` space.
    - Several calls per step can grow **exponentially**.`,D(Yt([`f(4)`,`f(3)`,`f(2)`,`f(1)`],{c:{g:[3]},name:`O(depth) memory`}),j(`Checklist`,`1. smallest input?
2. answer it directly
3. shrink the problem
4. combine the answers`)))])],an=[1,3,4,6,8,11,15],on=`L, R = 0, n - 1
while L < R:
  s = a[L] + a[R]
  if s == target: done
  if s < target: L += 1
  else: R -= 1`,sn=L(`two-pointers`,`Two Pointers`,`Walk in from both ends and skip almost all of the work.`,10,`Beginner`,[`Replace a nested loop with one pass`,`Explain why skipping pairs is safe`,`Use a slow and a fast writer pointer`,`Recognise the pattern in new problems`],[I(`Find two numbers that add to 14`,`Pair sum`,`Problem`,`
    The array is sorted. Which two values add up to 14?
    Checking every pair works, but 7 items already make 21 pairs, and the count grows as \`O(n²)\`. We have not used the fact that the array is sorted.`,O(e=>{let t=0;for(let[n,r]of[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[1,3]])e(N(an,{c:{o:[n,r]},ptr:{i:n,j:r}}),A(`Target`,14,`Sum`,an[n]+an[r],`-Pairs tried`,++t))})),I(`Start at both ends`,`Both ends`,`Technique`,"\n    Put `L` on the smallest value and `R` on the largest. Compare their sum with the target.\n    Too big? Only moving `R` left can make it smaller. Too small? Only moving `L` right can make it bigger.\n    ! Sorted order turns every comparison into a direction.",O(e=>{let t=0,n=6,r=0;for(;t<n;){let i=an[t]+an[n],a=M(0,7).filter(e=>e<t||e>n),o=i===14;if(e(N(an,{c:{x:a,[o?`g`:`o`]:[t,n]},ptr:{L:t,R:n}}),A(`Target`,14,o?`+Sum`:`Sum`,i,`Steps`,++r),j(`Two pointers`,on,o?3:i<14?4:5)),o)break;i<14?t++:n--}})),I(`Why skipping is safe`,`Why it works`,`Insight`,`
    Take 1 + 15 = 16, which is over 14. Pairing 15 with anything else gives an even larger sum, since 1 is the smallest value left.
    So 15 can never be in the answer, and one comparison rules out six pairs. Each step removes one item, so the whole search is \`O(n)\`.
    ? Being able to say why the skipped pairs cannot matter is the real skill here.`,D(N(an,{c:{r:[6],o:[0]},ptr:{L:0,R:6}}),j(`15 is ruled out`,`1 + 15 = 16  too big
3 + 15 = 18  bigger
4 + 15 = 19  bigger
… nothing can work`,0))),I(`Same direction: reader and writer`,`Read + write`,`Technique`,"\n    Pointers can also move the same way. To remove duplicates in place, **read** scans ahead and **write** marks where the next unique value goes.\n    Everything before `write` is clean. No second array is needed, so extra memory is `O(1)`.",O(e=>{let t=[2,2,5,5,5,8,9],n=1;e(N(t,{c:{g:[0]},ptr:{write:1,read:1}}),A(`Unique`,1));for(let r=1;r<7;r++){let i=t[r]!==t[n-1];i&&(t[n++]=t[r]),e(N(t,{c:{o:[r],g:M(0,n)},ptr:{write:Math.min(n,6),read:r}}),A(`+Unique`,n),j(`Remove duplicates`,`for read in 1..n-1:
  if a[read] != a[write-1]:
    a[write] = a[read]
    write += 1`,i?[2,3]:1))}})),I(`Case: the widest container`,`Container`,`Case`,`
    Walls of different heights stand in a row. Which two hold the most water? Capacity is the distance between them times the shorter wall.
    Start wide, then always move the **shorter** wall inward. Keeping it could never help: the width shrinks and the short wall still limits the height.`,O(e=>{let t=[1,8,6,2,5,4,8,3,7],n=0,r=8,i=0;for(;n<r;){let a=(r-n)*Math.min(t[n],t[r]);i=Math.max(i,a),e(N(t,{bars:11,c:{x:M(0,9).filter(e=>e<n||e>r),o:[n,r]},ptr:{L:n,R:r}}),A(`Water now`,a,`+Best`,i)),t[n]<t[r]?n++:r--}})),I(`When to think two pointers`,`Recap`,`Recap`,`
    Look for a sorted array, pairs, palindromes, or editing an array in place.
    - **Opposite ends** suit pairs in sorted data.
    - **Same direction** suits filtering in place.
    - Each pointer only moves one way, so the total is \`O(n)\`.
    - Always be able to say why the skipped options cannot win.`,D(N(an,{c:{g:[1,5],x:[0,6]},ptr:{L:1,R:5}}),A(`Brute force`,`21 pairs`,`+Two pointers`,`3 steps`)))]),cn=[2,1,5,1,3,2,6],ln=L(`sliding-window`,`Sliding Window`,`Keep a running answer over a moving stretch of the array.`,11,`Intermediate`,[`Reuse work between neighbouring windows`,`Grow and shrink a window on a condition`,`Track window contents with a set or map`,`Explain why the total work is O(n)`],[I(`Best three days in a row`,`The problem`,`Problem`,`
    You have daily sales and want the best total for any 3 days in a row.
    Adding up each group of 3 from scratch repeats most of the work. Neighbouring groups share two of their three days.`,O(e=>M(0,5).forEach(t=>e(N(cn,{c:{o:M(t,t+3)},win:[t,t+2,`sum 3`]}),A(`Window sum`,cn[t]+cn[t+1]+cn[t+2],`-Additions`,(t+1)*3))))),I(`Add one, drop one`,`Slide`,`Technique`,`
    Slide the **window** one step. One value enters on the right and one leaves on the left. Update the sum with just those two.
    ! The new window is the old window plus one value, minus another. Never recompute what you already know.`,O(e=>{let t=8,n=8;e(N(cn,{c:{b:M(0,7),o:[0,1,2]},win:[0,2]}),A(`Sum`,8,`+Best`,8));for(let r=3;r<7;r++)t+=cn[r]-cn[r-3],n=Math.max(n,t),e(N(cn,{c:{o:[r-2,r-1],g:[r],r:[r-3]},win:[r-2,r]}),A(`Sum`,t,`+Best`,n),j(`Slide by one`,`sum += a[r]      # +${cn[r]}\nsum -= a[r - 3]  # -${cn[r-3]}\nbest = max(best, sum)`))})),I(`Windows that stretch`,`Variable size`,`Technique`,`
    Now find the **shortest** run whose sum is at least 7. The size is no longer fixed.
    Push the right edge out until the sum is big enough. Then pull the left edge in for as long as it stays big enough.
    + Grow on the right to become valid
    x Shrink on the left to become short`,O(e=>{let t=0,n=0,r=1/0,i=`for R in range(n):
  sum += a[R]
  while sum >= 7:
    best = min(best, R-L+1)
    sum -= a[L]; L += 1`;for(let a=0;a<7;a++)for(n+=cn[a],e(N(cn,{c:{o:M(t,a+1)},win:[t,a],ptr:{L:t,R:a}}),A(`Sum`,n,`Best length`,r===1/0?`–`:r),j(`Shortest run ≥ 7`,i,1));n>=7;)r=Math.min(r,a-t+1),e(N(cn,{c:{g:M(t,a+1)},win:[t,a],ptr:{L:t,R:a}}),A(`+Sum`,n,`+Best length`,r),j(`Shortest run ≥ 7`,i,[3,4])),n-=cn[t++]})),I(`Two loops, still linear`,`Still O(n)`,`Insight`,'\n    There is a loop inside a loop, so is it `O(n²)`? No. Count the pointer moves instead of the loops.\n    `R` moves right at most `n` times. `L` also only moves right, at most `n` times. That is `2n` moves in total, so the cost is `O(n)`.\n    !! Shrinking on "sum too big" needs non-negative numbers. With negatives, adding a value can lower the sum and the logic breaks.',D(N(cn,{c:{o:M(2,5)},win:[2,4],ptr:{L:2,R:4}}),j(`Count the moves`,`R: 0 → n    n moves
L: 0 → n    n moves
total      2n moves
→ O(n)`,3))),I(`Case: longest run without repeats`,`No repeats`,`Case`,`
    In \`abcabdc\`, what is the longest stretch with no repeated letter?
    Remember the last place you saw each letter. When a repeat arrives, jump the left edge just past its earlier copy.`,O(e=>{let t=`abcabdc`.split(``),n={},r=0,i=0;t.forEach((a,o)=>{let s=n[a]!==void 0&&n[a]>=r,c=n[a];s&&(r=c+1),n[a]=o,i=Math.max(i,o-r+1),e(N(t,{c:{x:M(0,r),o:M(r,o),[s?`y`:`g`]:[o],...s?{r:[c]}:{}},win:[r,o],ptr:{L:r,R:o}}),A(`Window`,t.slice(r,o+1).join(``),`+Longest`,i))})})),I(`The window checklist`,`Recap`,`Recap`,`
    Words like **subarray**, **substring**, **in a row** and **at most k** all hint at a window.
    - **Fixed size**: add one, drop one.
    - **Variable size**: grow until valid, shrink while valid.
    - Keep a small summary: a sum, a count, or a map.
    - Both edges only move forward, so it is \`O(n)\`.`,D(N(cn,{c:{g:[5,6]},win:[5,6,`shortest`]}),A(`+Answer`,`length 2`,`Cost`,`O(n)`)))]),un=[3,1,4,1,5,9],dn=[0,3,4,8,9,14,23],fn=(e,t,n=7)=>({...pn(N(un,{c:e,name:`values`}),k(-130,165,N(dn.map((e,t)=>t<n?e:null),{id:`p`,c:t,base:`v`,name:`prefix`})))}),pn=(e,t)=>({items:[...e.items,...t.items],notes:[...e.notes,...t.notes],pills:[...e.pills??[],...t.pills??[]]}),mn=L(`prefix-sums`,`Prefix Sums`,`Do the adding once, then answer any range question instantly.`,9,`Beginner`,[`Build a running total`,`Answer range sums in O(1)`,`Pair prefixes with a hash map`,`Trade memory for speed deliberately`],[I(`A thousand questions about one array`,`The problem`,`Problem`,"\n    What did we sell from day 2 to day 4? From day 1 to day 5? Each question adds up a slice, which costs up to `n` steps.\n    With `q` questions you pay `O(n × q)`, and you keep adding the same numbers again.",O(e=>[[2,4],[1,5],[0,4]].forEach(([t,n],r)=>e(N(un,{c:{o:M(t,n+1)},win:[t,n]}),A(`Range`,`${t}–${n}`,`Sum`,dn[n+1]-dn[t],`-Additions`,[3,8,13][r]))))),I(`Write down the running total`,`Build`,`Technique`,`
    Walk the array once and store the total so far at each position. This is the **prefix sum** array.
    It starts with an extra 0, meaning the sum of nothing. That zero removes a special case later.`,O(e=>{e(fn({},{g:[0]},1),A(`Built`,`1 / 7`)),M(0,6).forEach(t=>e(fn({o:[t]},{g:[t+1]},t+2),A(`Built`,`${t+2} / 7`),j(`Build`,`p[${t+1}] = p[${t}] + a[${t}]\n     = ${dn[t]} + ${un[t]} = ${dn[t+1]}`,1)))})),I(`Any range is one subtraction`,`Query`,`Solution`,`
    The sum from 2 to 4 is everything up to 4, minus everything before 2.
    ! \`sum(L..R) = p[R+1] - p[L]\`. Two lookups and one subtraction, however long the range is.`,O(e=>[[2,4],[1,5],[0,4]].forEach(([t,n])=>e(fn({o:M(t,n+1)},{g:[n+1],r:[t]}),A(`Range`,`${t}–${n}`,`+Steps`,1),j(`Range sum`,`p[${n+1}] - p[${t}]\n= ${dn[n+1]} - ${dn[t]}\n= ${dn[n+1]-dn[t]}`,2))))),I(`Case: how many runs add up to k?`,`Count runs`,`Case`,"\n    Count the subarrays whose sum is exactly 5. A run ending here sums to `k` when some earlier prefix equals `current - k`.\n    So keep a **hash map** of the prefixes seen so far and look that value up. One pass is enough, and it works with negative numbers too.",O(e=>{let t=new Map([[0,1]]),n=0;M(1,7).forEach(r=>{let i=dn[r]-5,a=t.get(i)??0,o=dn.indexOf(i);n+=a,e(fn(a?{g:M(o,r)}:{o:[r-1]},a?{g:[r],y:[o]}:{o:[r]},r+1),A(`Need prefix`,i,`+Runs found`,n),j(`Runs that sum to 5`,`need = total - 5
count += seen[need]
seen[total] += 1`,+!!a)),t.set(dn[r],1)})})),I(`Precompute once, answer many`,`Recap`,`Recap`,`
    The array must not change between questions. If it does, look up Fenwick or segment trees.
    - Building costs \`O(n)\` time and memory.
    - Each query costs \`O(1)\`.
    - Prefix plus a **hash map** counts runs with a given sum.
    - The idea extends to **2D grids** and to products, XOR and counts.`,D(fn({o:[2,3,4]},{g:[5],r:[2]}),A(`1000 queries`,`O(n + q)`),j(`Remember`,`sum(L..R)
= p[R+1] - p[L]`,1)))]),hn=e=>[...e].reduce((e,t)=>e+t.charCodeAt(0)-96,0)%6,gn=(e,t,n=`o`)=>{let r=M(0,6).map(()=>[]);e.forEach(e=>r[hn(e)].push(e));let i=N(M(0,6).map(()=>``),{id:`bk`,c:{}}),a=[...i.items],o=[];for(let e=0;e<6;e++)for(let i=0;i<r[e].length;i++){let s=e*50+(i+1)*92,c=e*29-(i+1)*53;a.push({id:`k`+r[e][i],x:s,y:c,w:74,h:16,flat:!0,t:r[e][i],c:r[e][i]===t?n:`v`}),o.push({id:`c${e}${i}`,a:[s-92,c+60],b:[s,c+8],trim:30})}return{items:a,edges:o,notes:i.notes}},_n=[`fig`,`lime`,`plum`,`pear`,`kiwi`],vn=L(`hash-tables`,`Hash Tables`,`Find anything by name in one step, at any size.`,12,`Beginner`,[`Turn a key into an array index`,`Handle two keys landing together`,`Keep lookups fast with the load factor`,`Use maps and sets to remove a loop`],[I(`Look up a price by name`,`The problem`,`Problem`,'\n    An array is instant if you know the index. But you have a name, `"plum"`, not a number.\n    Scanning for it costs `O(n)`. We want the speed of an index with the convenience of a name.',O(e=>M(0,3).forEach(t=>e(N(_n,{c:{x:M(0,t),[t===2?`g`:`o`]:[t]},ptr:{i:t}}),A(`Looking for`,`plum`,`-Checks`,t+1))))),I(`Turn the key into a number`,`Hash function`,`Idea`,`
    A **hash function** scrambles a key into a number. Take the remainder after dividing by the table size and you have a slot.
    The same key always gives the same slot. That is the whole trick: to find it later, do the same sum again.`,O(e=>_n.slice(0,3).forEach(t=>e(Xt(`key`,0,0,t,`o`),Xt(`fn`,200,115,`hash % 6`,`v`,120,58),Xt(`slot`,400,230,`slot ${hn(t)}`,`g`),Zt(`a`,[0,27],[200,144],{c:`o`,flow:!0,trim:68}),Zt(`b`,[200,144],[400,257],{c:`g`,flow:!0,trim:68}),A(`Key`,t,`Slot`,hn(t)))))),I(`Store and fetch in one hop`,`Put & get`,`Technique`,`
    To store, hash the key and drop the pair in that **bucket**. To fetch, hash the key and look in that bucket.
    ! Nothing is searched. The key itself tells you where to look, so both operations are O(1) on average.`,O(e=>M(1,4).forEach(t=>e(gn(_n.slice(0,t),_n[t-1]),A(`Stored`,t,`+Steps each`,1),j(`Put`,`slot = hash("${_n[t-1]}") % 6\n     = ${hn(_n[t-1])}\ntable[slot].add(pair)`,2))))),I(`Two keys, one bucket`,`Collisions`,`Problem`,`
    There are more possible keys than slots, so two will eventually share one. That is a **collision**, and it is normal.
    **Chaining** keeps a short list in each bucket. You compare the actual keys in that list to find the right one.
    ? The alternative, **open addressing**, puts the second key in the next free slot instead.`,O(e=>{let t=[..._n,`date`,`mango`];M(3,8).forEach(n=>e(gn(t.slice(0,n),t[n-1]),A(`Stored`,n,`Slot`,hn(t[n-1]),`-Longest chain`,Math.max(...M(0,6).map(e=>t.slice(0,n).filter(t=>hn(t)===e).length)))))})),I(`Stay roomy`,`Load factor`,`Insight`,`
    Chains grow as the table fills. The **load factor** is items divided by slots.
    Once it passes a limit, often around 0.75, the table doubles and every key is placed again. Like a growing array, that cost averages out to \`O(1)\` per insert.
    !! If every key lands in one bucket, lookups fall back to O(n). Good hash functions make that very unlikely.`,O(e=>[2,4,5].forEach(t=>e(gn(_n.slice(0,t)),A(`Items`,t,`Slots`,6,t>4?`-Load`:`+Load`,(t/6).toFixed(2)),j(`Load factor`,`items / slots
if load > 0.75:
  double and re-hash`,t>4?[1,2]:0))))),I(`Case: two sum, unsorted`,`Two sum`,`Case`,`
    Find two numbers that add to 10 in an unsorted array. For each value, the partner you need is \`10 - value\`.
    Keep the values you have passed in a map and ask whether the partner is there. One pass replaces the nested loop.`,O(e=>{let t=[8,5,1,9,4,2];for(let n=0;n<4;n++){let r=t.slice(0,n).indexOf(10-t[n]);if(e(N(t,{c:{v:M(0,n),o:r<0?[n]:[],g:r<0?[]:[n,r]},ptr:{i:n}}),A(`Need`,10-t[n],r<0?`Seen it?`:`+Seen it?`,r<0?`no`:`yes`),j(`Two sum`,`if 10 - x in seen: done
seen[x] = i`,+(r<0))),r>=0)break}})),I(`The most useful structure`,`Recap`,`Recap`,`
    Whenever you catch yourself asking "have I seen this before?", use a hash map or set.
    - A **hash function** turns a key into a slot.
    - Collisions share a bucket; **chaining** sorts them out.
    - Keep the **load factor** low and operations stay \`O(1)\` on average.
    - Most hash tables do not keep keys in sorted order. For that, use a tree.`,D(gn(_n),A(`Get`,`O(1) avg`,`Put`,`O(1) avg`,`Sorted?`,`no`)))]),yn=[-2,3,-1,4,-8,2,5,-3],bn=[sn,ln,mn,vn,L(`kadane`,`Maximum Subarray`,`Decide at each step: carry on, or start fresh.`,8,`Intermediate`,[`State the maximum subarray problem`,`Use the "best ending here" trick`,`Handle an array of only negatives`,`See the link to dynamic programming`],[I(`The best streak`,`The problem`,`Problem`,`
    These are daily profits and losses. Which consecutive run of days has the highest total?
    There are about \`n²/2\` possible runs. Taking every positive day is not allowed, because the run must be unbroken.`,O(e=>[[1,3],[5,6],[1,6]].forEach(([t,n])=>e(N(yn,{c:{r:yn.map((e,t)=>e<0?t:-1),o:M(t,n+1)},win:[t,n]}),A(`Run`,`${t}–${n}`,`Total`,yn.slice(t,n+1).reduce((e,t)=>e+t)))))),I(`Best run ending right here`,`Ending here`,`Idea`,`
    Ask a smaller question: what is the best run that **ends at this day**?
    There are only two options. Extend the best run that ended yesterday, or start a new one today.
    ! If yesterday’s best total is negative, it can only drag you down. Drop it.`,D(Xt(`a`,0,0,`carry on
cur + x`,`o`,130,62),Xt(`b`,0,170,`restart
x`,`v`,130,62),Xt(`m`,240,110,`max`,`g`),Zt(`x`,[0,31],[240,137],{trim:70,c:`o`,flow:!0}),Zt(`y`,[0,201],[240,137],{trim:70,c:`v`,flow:!0}))),I(`One pass`,`Kadane`,`Solution`,`
    Sweep left to right, keeping the best total ending here and the best total seen anywhere. This is **Kadane’s algorithm**.
    Watch day 4: the loss wipes out the running total, so day 5 starts fresh.`,O(e=>{let t=0,n=-1/0,r=0;yn.forEach((i,a)=>{a===0||t<0?(t=i,r=a):t+=i,n=Math.max(n,t),e(N(yn,{c:{x:M(0,r),o:M(r,a+1)},win:[r,a],ptr:{i:a}}),A(`Ending here`,t,`+Best`,n),j(`Kadane`,`cur = max(x, cur + x)
best = max(best, cur)`,t===n?[0,1]:0))})})),I(`Only losses`,`All negative`,`Pitfall`,`
    If every number is negative, the answer is the least bad one.
    !! Starting \`best\` at 0 gives the wrong answer here, because 0 is not the total of any run. Start with the first element instead.`,O(e=>{let t=[-4,-2,-7,-3],n=0,r=-1/0;t.forEach((i,a)=>{n=a?Math.max(i,n+i):i,r=Math.max(r,n),e(N(t,{c:{r:M(0,4),o:[a],g:a>=1?[1]:[]},ptr:{i:a}}),A(`Ending here`,n,`+Best`,r))})})),I(`A tiny dynamic program`,`Recap`,`Recap`,`
    You just solved a big problem by answering a small one at every position. That is **dynamic programming**.
    - Define the answer **ending here**.
    - Build each answer from the previous one.
    - One pass: \`O(n)\` time, \`O(1)\` memory.
    - Start from the first element, not from zero.`,D(N(yn,{c:{g:[5,6]},win:[5,6,`best run`]}),A(`+Best total`,7,`Cost`,`O(n)`)))])],xn=[2,5,8,12,16,23,38,45,56],Sn=`while lo <= hi:
  mid = lo + (hi - lo) // 2
  if a[mid] == x: return mid
  if a[mid] < x: lo = mid + 1
  else: hi = mid - 1
return -1`,Cn=(e,t)=>O(n=>{let r=0,i=e.length-1,a=0;for(;r<=i;){let o=r+i>>1,s=M(0,e.length).filter(e=>e<r||e>i),c=e[o]===t;if(n(N(e,{c:{x:s,[c?`g`:`o`]:[o]},ptr:{lo:r,hi:i,mid:o}}),A(`Looking for`,t,`Left`,i-r+1,`+Checks`,++a),j(`Binary search`,Sn,c?2:e[o]<t?3:4)),c)return;e[o]<t?r=o+1:i=o-1}n(N(e,{c:{x:M(0,e.length)}}),A(`Looking for`,t,`Left`,0,`Checks`,a),j(`Binary search`,Sn,5))}),wn=L(`binary-search`,`Binary Search`,`Throw away half of the possibilities with every question.`,12,`Beginner`,[`Search sorted data in O(log n)`,`Keep the lo/hi boundaries correct`,`Find the first match, not just any match`,`Search over answers instead of arrays`],[I(`Open the book in the middle`,`The idea`,`Idea`,`
    To find a word in a dictionary you do not start at page one. You open the middle, see which side the word is on, and ignore the other half.
    **Binary search** does exactly that with a sorted array.
    ! One comparison with the middle item rules out half of everything that is left.`,Cn(xn,23)),I(`Three markers`,`lo, hi, mid`,`Technique`,"\n    `lo` and `hi` fence in the part that could still hold the answer. `mid` is the item we test.\n    If the middle is too small, the answer must be to its right, so `lo` jumps to `mid + 1`. If it is too big, `hi` drops to `mid - 1`.\n    ? In languages with fixed-size integers, `lo + (hi - lo) / 2` avoids overflow.",Cn(xn,5)),I(`When it is not there`,`Missing`,`Case`,"\n    Search for 40. The fence closes in until `lo` passes `hi`. No candidates remain, so the value is not in the array.\n    When it stops, `lo` is exactly where 40 would need to be inserted to keep the order.\n    !! Write `mid + 1` and `mid - 1`. Reusing `mid` itself can leave the fence the same size, and the loop never ends.",Cn(xn,40)),I(`Find the first match`,`First match`,`Technique`,`
    With duplicates, plain binary search returns any one of them. To get the **first**, do not stop when you find a match.
    Record it, then keep searching on the left. The cost is still \`O(log n)\`. This is often called **lower bound**.`,O(e=>{let t=[1,3,7,7,7,7,9,12],n=0,r=7,i=-1;for(;n<=r;){let a=n+r>>1,o=t[a]>=7,s=n,c=r;o?(t[a]===7&&(i=a),r=a-1):n=a+1,e(N(t,{c:{x:M(0,8).filter(e=>e<s||e>c),o:[a],g:i>=0?[i]:[]},ptr:{lo:s,hi:c,mid:a}}),A(`Looking for`,7,`+First so far`,i<0?`–`:i),j(`Lower bound`,`if a[mid] >= x:
  ans = mid; hi = mid - 1
else:
  lo = mid + 1`,o?1:3))}e(N(t,{c:{x:M(0,8),g:[i]},ptr:{first:i}}),A(`Looking for`,7,`+First so far`,i),j(`Lower bound`,`if a[mid] >= x:
  ans = mid; hi = mid - 1
else:
  lo = mid + 1`))})),I(`Search the answer itself`,`On answers`,`Insight`,`
    Ship packages of 3, 2, 4, 5 and 1 tonnes in at most 3 days, in order. What is the smallest truck that works?
    If a 6-tonne truck works, so does every bigger one. The options go **no, no, no, yes, yes, yes**, and that is sorted.
    ! You can binary search anything where "no" flips to "yes" exactly once.`,O(e=>{let t=M(3,12),n=e=>{let t=1,n=0;for(let r of[3,2,4,5,1]){if(r>e)return 99;n+r>e&&(t++,n=0),n+=r}return t},r=0,i=8;for(;r<i;){let a=r+i>>1,o=n(t[a])<=3;e(N(t,{c:{x:M(0,9).filter(e=>e<r||e>i),[o?`g`:`r`]:[a]},ptr:{lo:r,hi:i,mid:a}}),A(`Truck`,`${t[a]} t`,`Days`,n(t[a])>9?`too small`:n(t[a]),o?`+Works?`:`-Works?`,o?`yes`:`no`)),o?i=a:r=a+1}e(N(t,{c:{r:M(0,r),g:M(r,9)},ptr:{answer:r}}),A(`Truck`,`${t[r]} t`,`Days`,n(t[r]),`+Works?`,`yes`))})),I(`Halve with care`,`Recap`,`Recap`,`
    The idea takes a minute to learn. Getting the edges right takes practice.
    - The data, or the yes/no answers, must be **sorted**.
    - \`lo\` and \`hi\` always fence in every remaining candidate.
    - Each step must shrink the fence.
    - A billion items take about **30 checks**.`,D(N(xn,{c:{x:M(0,9),g:[5]},ptr:{found:5}}),A(`Linear`,`O(n)`,`+Binary`,`O(log n)`)))]),Tn=[5,2,8,1,6,3],En=(e,t,n)=>{[e[t],e[n]]=[e[n],e[t]]},Dn=L(`simple-sorts`,`Simple Sorts`,`Three easy ways to sort, and why they slow down.`,11,`Beginner`,[`Trace bubble, selection and insertion sort`,`Count comparisons and swaps`,`See why nearly sorted data is easy`,`Know what makes a sort stable`],[I(`Put these in order`,`The problem`,`Problem`,`
    Sorted data unlocks binary search, two pointers and easy duplicate checks. So how does a computer sort?
    It can only compare two values at a time. It never sees the whole picture the way you do.`,D(N(Tn,{bars:13}),A(`Items`,6,`Possible orders`,720))),I(`Bubble sort: swap neighbours`,`Bubble`,`Technique`,`
    Walk along the row. When two neighbours are in the wrong order, swap them. After one pass, the largest value has reached the end.
    **Bubble sort** repeats this until nothing moves. It is easy to explain and rarely used.`,O(e=>{let t=[...Tn],n=0,r=0;for(let i=5;i>0;i--){let a=!1;for(let o=0;o<i;o++){n++;let s=t[o]>t[o+1];(i>=4||s)&&e(N(t,{track:!0,bars:13,c:{g:M(i+1,6),o:[o,o+1]}}),A(`Comparisons`,n,`Swaps`,r)),s&&(En(t,o,o+1),r++,a=!0,e(N(t,{track:!0,bars:13,c:{g:M(i+1,6),y:[o,o+1]}}),A(`Comparisons`,n,`Swaps`,r)))}if(!a)break}e(N(t,{track:!0,bars:13,c:{g:M(0,6)}}),A(`Comparisons`,n,`Swaps`,r))})),I(`Selection sort: pick the smallest`,`Selection`,`Technique`,"\n    Find the smallest value and swap it to the front. Then find the smallest of the rest, and so on.\n    **Selection sort** makes at most `n - 1` swaps, which helps when moving data is expensive. It always makes about `n²/2` comparisons, even on sorted input.",O(e=>{let t=[...Tn],n=0,r=0;for(let i=0;i<5;i++){let a=i;for(let e=i+1;e<6;e++)n++,t[e]<t[a]&&(a=e);e(N(t,{track:!0,bars:13,c:{g:M(0,i),o:M(i,6),y:[a]},ptr:{min:a}}),A(`Comparisons`,n,`Swaps`,r)),a!==i&&(En(t,i,a),r++,e(N(t,{track:!0,bars:13,c:{g:M(0,i+1)}}),A(`Comparisons`,n,`Swaps`,r)))}e(N(t,{track:!0,bars:13,c:{g:M(0,6)}}),A(`Comparisons`,n,`Swaps`,r))})),I(`Insertion sort: like a hand of cards`,`Insertion`,`Technique`,`
    Keep the left side sorted. Take the next value and slide it left until it fits.
    **Insertion sort** is how most people arrange playing cards. If the data is nearly sorted, each value barely moves and the whole thing is close to \`O(n)\`.`,O(e=>{let t=[...Tn],n=0;e(N(t,{track:!0,bars:13,c:{g:[0]}}),A(`Moves`,0));for(let r=1;r<6;r++){let i=r;for(e(N(t,{track:!0,bars:13,c:{g:M(0,r),o:[r]}}),A(`Moves`,n));i&&t[i-1]>t[i];)En(t,i,i-1),i--,n++,e(N(t,{track:!0,bars:13,c:{g:M(0,r+1),o:[i]}}),A(`Moves`,n))}e(N(t,{track:!0,bars:13,c:{g:M(0,6)}}),A(`Moves`,n))})),I(`Stable or not`,`Stability`,`Insight`,`
    Sort people by age. If Ana and Bo are both 30 and Ana came first, does she still come first?
    A **stable sort** keeps the original order of equal items. Insertion and bubble sort are stable. Selection sort is not, because its long swaps can jump over equals.
    ? Stability lets you sort by name, then by age, and keep names ordered within each age.`,O(e=>{e(N([`Cy 41`,`Ana 30`,`Bo 30`,`Di 25`],{track:!0,c:{y:[1,2]}}),A(`Order`,`original`)),e(N([`Di 25`,`Ana 30`,`Bo 30`,`Cy 41`],{track:!0,c:{y:[1,2]}}),A(`+Order`,`by age, stable`))})),I(`All quadratic, not all useless`,`Recap`,`Recap`,`
    Each of these can cost \`O(n²)\`. For a million items that is hopeless. For twenty it is perfect.
    - **Bubble**: swaps neighbours; mostly for teaching.
    - **Selection**: fewest swaps.
    - **Insertion**: great for small or nearly sorted data.
    - Library sorts switch to insertion sort for tiny pieces.`,D(N([1,2,3,5,6,8],{bars:13,c:{g:M(0,6)}}),j(`Worst case`,`bubble     O(n²)
selection  O(n²)
insertion  O(n²)
next up    O(n log n)`,3)))]),On=(e,t,n,r={},i={})=>[N(e,{id:`A`,c:r,idx:!1,name:`left`}),k(290,-10,N(t,{id:`B`,c:i,idx:!1,name:`right`})),k(0,170,N(n,{id:`C`,base:`g`,idx:!1,name:`merged`}))],kn=O(e=>{let t=[2,5,8],n=[1,6,9],r=[],i=0,a=0,o=()=>M(0,6).map(e=>r[e]??null);e(...On(t,n,o()),A(`Comparisons`,0));let s=0;for(;i<3||a<3;){let c=a>=3||i<3&&t[i]<=n[a];i<3&&a<3&&s++,r.push(c?t[i++]:n[a++]),e(...On(t,n,o(),{x:M(0,i),o:i<3?[i]:[]},{x:M(0,a),o:a<3?[a]:[]}),A(`Comparisons`,s,`+Merged`,r.length),j(`Merge`,`take the smaller front
move that pointer on
repeat until both empty`,0))}}),An=[`5 2 8 1`,`5 2`,`8 1`,`5`,`2`,`8`,`1`],jn=L(`merge-sort`,`Merge Sort`,`Split until it is trivial, then combine in order.`,11,`Intermediate`,[`Merge two sorted lists in linear time`,`Split a problem with divide and conquer`,`Count the levels to get O(n log n)`,`Know what the extra memory buys`],[I(`Two sorted piles`,`Two piles`,`Idea`,`
    Sorting one messy pile is hard. Combining two piles that are already sorted is easy: look at the two front cards, take the smaller one, repeat.
    ! Each comparison places one item for good, so merging costs O(n).`,kn),I(`Split until there is nothing to sort`,`Split`,`Technique`,`
    Where do sorted piles come from? Cut the array in half, then cut the halves in half, until each piece has one item.
    A single item is always sorted. This is **divide and conquer**.`,O(e=>[1,3,7].forEach((t,n)=>e(P(An.map((e,n)=>n<t?e:null),{gap:72,c:{o:M(t===1?0:(t-1)/2,t)}}),A(`Level`,n,`Pieces`,2**n))))),I(`Combine on the way up`,`Combine`,`Solution`,`
    Now merge pairs of pieces back together. Every merge takes two sorted runs and makes one longer sorted run.
    When the last merge finishes, the whole array is in order.`,O(e=>{let t=[...An];e(P(t,{gap:72,c:{g:[3,4,5,6]}}),A(`Sorted runs`,4)),t[1]=`2 5`,e(P(t,{gap:72,c:{x:[3,4],g:[1,5,6]},hot:[3,4]}),A(`Sorted runs`,3)),t[2]=`1 8`,e(P(t,{gap:72,c:{x:[3,4,5,6],g:[1,2]},hot:[5,6]}),A(`Sorted runs`,2)),t[0]=`1 2 5 8`,e(P(t,{gap:72,c:{x:M(1,7),g:[0]},hot:[1,2]}),A(`+Sorted runs`,1))})),I(`Why n log n`,`Cost`,`Insight`,"\n    Every level of the tree handles all `n` items once, so each level costs `n`. Halving gives about `log n` levels.\n    Multiply them: **O(n log n)**. For a million items, that is about 20 million steps rather than a trillion.",D(P([`n`,`n/2`,`n/2`,`n/4`,`n/4`,`n/4`,`n/4`],{gap:72,c:{o:[0],v:[1,2],b:[3,4,5,6]}}),j(`Work per level`,`level 0: 1 × n   = n
level 1: 2 × n/2 = n
level 2: 4 × n/4 = n
log n levels → n log n`,3))),I(`The price is memory`,`Memory`,`Pitfall`,"\n    Merging in an array needs somewhere to put the result, so merge sort uses `O(n)` extra memory.\n    In return it never has a bad day: best, average and worst case are all `O(n log n)`, and it is **stable**.\n    ? For data too big for memory, **external sorting** sorts chunks on disk and merges them the same way.",kn.slice(-1)),I(`Split, solve, combine`,`Recap`,`Recap`,"\n    Divide and conquer shows up far beyond sorting.\n    - Split in half until each piece is trivial.\n    - **Merge** two sorted runs in `O(n)`.\n    - `log n` levels times `n` work gives `O(n log n)`, always.\n    - It suits linked lists, huge files and stable sorting.",D(P([`1 2 5 8`,`2 5`,`1 8`,`5`,`2`,`8`,`1`],{gap:72,c:{g:[0]}}),j(`Merge sort`,`def sort(a):
  if len(a) <= 1: return a
  l = sort(left half)
  r = sort(right half)
  return merge(l, r)`,4)))]),Mn=[7,2,9,4,1,8,5],Nn=O(e=>{let t=[...Mn],n=t[6],r=0,i=(i,a)=>e(N(t,{track:!0,bars:11,c:{g:M(0,r),r:M(r,Math.min(i,6)),v:[6],o:i<6?[i]:[]},ptr:{i:r,...i<6?{j:i}:{}}}),A(`Pivot`,n,`Smaller found`,r),j(`Partition`,`pivot = a[hi]
for j in lo..hi-1:
  if a[j] < pivot:
    swap a[i], a[j]; i += 1
swap a[i], a[hi]`,a));i(0,0);for(let e=0;e<6;e++)i(e,2),t[e]<n&&(En(t,r,e),r++,i(e+1>5?6:e+1,3));En(t,r,6),e(N(t,{track:!0,bars:11,c:{g:M(0,r),r:M(r+1,7),v:[r]},ptr:{pivot:r}}),A(`Pivot`,n,`+Final place`,r),j(`Partition`,`pivot = a[hi]
for j in lo..hi-1:
  if a[j] < pivot:
    swap a[i], a[j]; i += 1
swap a[i], a[hi]`,4))}),Pn=L(`quick-sort`,`Quick Sort`,`Pick one value and put everyone on the correct side of it.`,12,`Intermediate`,[`Partition an array in place`,`Place one pivot for good each round`,`Avoid the O(n²) worst case`,`Choose between quick and merge sort`],[I(`Smaller left, bigger right`,`The idea`,`Idea`,`
    Choose one value, the **pivot**. Move everything smaller to its left and everything larger to its right.
    The sides are still messy, but the pivot is now exactly where it belongs and never moves again.`,O(e=>{e(N(Mn,{track:!0,bars:11,c:{v:[6]}}),A(`Pivot`,5)),e(N([2,4,1,5,9,8,7],{track:!0,bars:11,c:{g:[0,1,2],v:[3],r:[4,5,6]},ptr:{pivot:3}}),A(`Pivot`,5,`+Settled`,1))})),I(`Partition in one sweep`,`Partition`,`Technique`,'\n    Let `j` scan the array. Whenever it meets a value smaller than the pivot, swap that value into the "small" zone, whose edge is `i`.\n    At the end, the pivot swaps into position `i`. One pass, no second array.',Nn),I(`Repeat on each side`,`Recurse`,`Solution`,`
    Do the same to the left part and the right part. Every round settles at least one more value.
    There is nothing to merge afterwards. Once the parts are sorted, the whole array is sorted.`,O(e=>{let t=[...Mn],n=[],r=(i,a)=>{if(i>a)return;if(i===a){n.push(i);return}let o=i;e(N(t,{track:!0,bars:11,c:{o:M(i,a+1),v:[a],g:n},win:[i,a]}),A(`Working on`,`${i}–${a}`,`+Settled`,n.length));for(let e=i;e<a;e++)t[e]<t[a]&&En(t,o++,e);En(t,o,a),n.push(o),e(N(t,{track:!0,bars:11,c:{g:n},win:[i,a]}),A(`Working on`,`${i}–${a}`,`+Settled`,n.length)),r(i,o-1),r(o+1,a)};r(0,6),e(N(t,{track:!0,bars:11,c:{g:M(0,7)}}),A(`Working on`,`done`,`+Settled`,7))})),I(`The unlucky pivot`,`Worst case`,`Pitfall`,"\n    If the pivot is always the largest or smallest value, one side is empty and the other has everything else. You get `n` levels instead of `log n`, which is **O(n²)**.\n    !! Taking the last item as pivot on an already sorted array triggers exactly this.",O(e=>M(0,5).forEach(t=>e(N([1,2,3,4,5,6],{bars:13,c:{g:M(6-t,6),o:M(0,5-t),v:[5-t]},ptr:{pivot:5-t}}),A(`Level`,t+1,`-Comparisons`,M(0,t+1).reduce((e,t)=>e+5-t,0)))))),I(`Pick at random`,`Random pivot`,`Solution`,`
    Choose the pivot **at random**, or take the median of three samples. No fixed input can now trigger the worst case every time, and the expected cost is \`O(n log n)\`.
    ~ Last item as pivot: sorted input is a disaster
    ~ Random pivot: a disaster becomes extremely unlikely
    ? Arrays with many equal values do better with **three-way partitioning**: smaller, equal, larger.`,D(P([4,2,6,1,3,5,7],{c:{v:[0],o:[1,2]}}),A(`+Levels`,`~log n`,`Cost`,`O(n log n)`))),I(`Quick or merge?`,`Recap`,`Recap`,"\n    Quick sort is often the fastest in practice because it works in place on neighbouring memory.\n    - **Partition** settles the pivot in one `O(n)` sweep.\n    - Average `O(n log n)`, worst `O(n²)`.\n    - Random pivots make the worst case very rare.\n    - Pick merge sort when you need **stability** or a guarantee.",D(N([1,2,4,5,7,8,9],{bars:11,c:{g:M(0,7)}}),j(`Compare`,`         quick     merge
avg      n log n   n log n
worst    n²        n log n
memory   log n     n
stable   no        yes`)))]),Fn=[2,0,3,2,1,3,2],In=[wn,Dn,jn,Pn,L(`counting-sort`,`Counting Sort`,`Sort without comparing anything.`,8,`Intermediate`,[`Tally values instead of comparing them`,`Know the limit for comparison sorts`,`Spot when the value range is small`,`Extend the idea to radix sort`],[I(`Sorting star ratings`,`The problem`,`Problem`,`
    You have a million ratings, each from 0 to 3. Merge sort would compare them about 20 million times.
    But there are only four possible values. Do we need to compare them at all?`,D(N(Fn),A(`Items`,7,`Possible values`,4))),I(`Just count them`,`Count`,`Technique`,`
    Make one counter per possible value. Walk the data once and bump the matching counter.
    The value itself is the index, so there is nothing to search and nothing to compare.`,O(e=>{let t=[0,0,0,0];Fn.forEach((n,r)=>{t[n]++,e(N(Fn,{c:{x:M(0,r),o:[r]}}),k(180,-70,N([...t],{id:`c`,base:`v`,c:{g:[n]},name:`counts`})),A(`Read`,r+1))})})),I(`Read the counters back`,`Write back`,`Solution`,`
    One 0, one 1, three 2s, two 3s. Write each value out as many times as it was counted.
    ! The total is O(n + k), where k is the number of possible values. No comparison sort can match that when k is small.`,O(e=>{let t=[0,1,2,2,2,3,3];M(1,8).forEach(n=>e(N(t.map((e,t)=>t<n?e:null),{c:{g:M(0,n)}}),k(180,-70,N([1,1,3,2],{id:`c`,base:`v`,c:{o:[t[n-1]]},name:`counts`})),A(`+Written`,n)))})),I(`The speed limit it avoids`,`The limit`,`Insight`,"\n    Any sort that only compares pairs needs on the order of `n log n` comparisons in the worst case. There are `n!` possible orders, and each yes/no answer can at best halve them.\n    Counting sort dodges this **comparison lower bound** because it uses the values as addresses.",D(P([`a<b?`,`b<c?`,`a<c?`,`abc`,`…`,`…`,`cba`],{gap:66,c:{o:[0,1,2],g:[3,6],w:[4,5]}}),A(`Orders of 3`,6,`Questions needed`,3))),I(`Big ranges, digit by digit`,`Radix`,`Technique`,`
    Phone numbers have billions of possible values, so one counter each is out of the question.
    **Radix sort** runs a stable counting sort on the last digit, then the next, and so on. Each pass needs just ten counters.`,O(e=>{[[`unsorted`,[52,31,12,43,21]],[`by ones`,[31,21,52,12,43]],[`by tens`,[12,21,31,43,52]]].forEach(([t,n],r)=>e(N(n,{track:!0,bars:1.5,c:{g:r===2?M(0,5):[]}}),A(`Pass`,r,`Sorted`,t)))})),I(`Use the values`,`Recap`,`Recap`,"\n    If your keys are small whole numbers, you can beat `n log n`.\n    - **Counting sort** runs in `O(n + k)`.\n    - If `k` is huge, it wastes time and memory.\n    - **Radix sort** handles larger numbers a digit at a time.\n    - Comparison sorts cannot beat `n log n` in the worst case.",D(N([0,1,2,2,2,3,3],{c:{g:M(0,7)}}),A(`Comparisons`,0,`+Cost`,`O(n + k)`)))])],Ln=`prev, cur = null, head
while cur:
  nxt = cur.next
  cur.next = prev
  prev, cur = cur, nxt
return prev`,Rn=L(`linked-lists`,`Linked Lists`,`Values scattered in memory, held together by arrows.`,11,`Beginner`,[`Follow nodes by their next pointer`,`Insert and delete without shifting`,`Reverse a list in place`,`Choose between a list and an array`],[I(`A treasure hunt`,`The idea`,`Idea`,`
    In a treasure hunt, each clue tells you where the next one is. A **linked list** works the same way: each **node** holds a value and a pointer to the next node.
    The nodes can sit anywhere in memory. You only need to remember the first one, the **head**.`,D(Jt([4,9,2,7],{ptr:{head:0}}),A(`Nodes`,4))),I(`No jumping ahead`,`Traverse`,`Problem`,`
    To reach the fourth node you must walk through the first three. There is no address to calculate, so access by position is \`O(n)\`.
    This is the price of not being stored side by side.`,O(e=>M(0,4).forEach(t=>e(Jt([4,9,2,7],{c:{x:M(0,t),o:[t]},hot:t?[t-1]:[],ptr:{cur:t}}),A(`Want`,`node 3`,`-Hops`,t),j(`Walk`,`cur = head
while cur:
  cur = cur.next`,2))))),I(`Insert by re-pointing`,`Insert`,`Technique`,`
    Here lists win. To insert a node, change two pointers. Nothing shifts, however long the list is.
    !! Order matters. Point the new node at the rest of the list first, or you lose everything after it.`,O(e=>{let t=[[0,0],[98,56],[294,168],[270,40]],n=[4,9,2,6];e(Jt(n,{pos:t,next:[1,2,null,null],c:{g:[3]}}),A(`Pointers changed`,0),j(`Insert 6 after 9`,`new.next = cur.next
cur.next = new`)),e(Jt(n,{pos:t,next:[1,2,null,2],c:{g:[3]},hot:[3]}),A(`Pointers changed`,1),j(`Insert 6 after 9`,`new.next = cur.next
cur.next = new`,0)),e(Jt(n,{pos:t,next:[1,3,null,2],c:{g:[3]},hot:[1,3]}),A(`+Pointers changed`,2),j(`Insert 6 after 9`,`new.next = cur.next
cur.next = new`,1))})),I(`Reverse every arrow`,`Reverse`,`Case`,`
    Reversing a list is a classic interview question. Walk along and flip each arrow to point backwards.
    The catch: once you flip an arrow, you have lost the way forward. So save the next node first. Three pointers are enough.`,O(e=>{let t=[1,2,3,null];e(Jt([1,2,3,4],{next:[...t],ptr:{cur:0}}),A(`Flipped`,0),j(`Reverse`,Ln,0));for(let n=0;n<4;n++)t[n]=n?n-1:null,e(Jt([1,2,3,4],{next:[...t],c:{g:M(0,n+1),o:n<3?[n+1]:[]},hot:n?[n]:[],ptr:{prev:n,cur:n+1}}),A(`+Flipped`,n+1),j(`Reverse`,Ln,n<3?[3,4]:5))})),I(`Pointers both ways`,`Doubly linked`,`Technique`,"\n    Deleting a node means fixing the one before it. In a one-way list, you have to walk from the head to find that.\n    A **doubly linked list** stores `prev` as well as `next`. If you already hold a node, you can remove it in `O(1)`.\n    ? A dummy node at each end, called a **sentinel**, removes the special cases for empty lists and edges.",D(Jt([`head`,4,9,7,`tail`],{double:!0,c:{w:[0,4]}}),A(`Delete known node`,`O(1)`))),I(`List or array?`,`Recap`,`Recap`,`
    Arrays are the default. Lists win when you insert and delete at places you already hold a pointer to.
    - Access by position is **O(n)**.
    - Insert or delete at a known node is **O(1)**.
    - Save \`next\` before changing a pointer.
    - Scattered nodes are slower to scan than an array.`,D(Jt([4,9,2,7],{c:{g:[0]},ptr:{head:0}}),j(`Compare`,`              array  list
read i-th     O(1)   O(n)
push front    O(n)   O(1)
delete known  O(n)   O(1)*
* doubly linked`)))]),zn=[[0,0],[100,58],[200,116],[330,70],[430,128],[390,220],[260,220]],Bn=[1,2,3,4,5,6,2],Vn=L(`fast-slow`,`Fast & Slow Pointers`,`Send two walkers at different speeds and learn from where they meet.`,9,`Intermediate`,[`Find the middle in one pass`,`Detect a loop without extra memory`,`Locate where the loop begins`,`Explain why the walkers must meet`],[I(`Where is the middle?`,`Middle`,`Problem`,`
    You cannot ask a linked list for its length. Counting first and then walking halfway takes two passes.
    Instead, send a **slow** walker one step at a time and a **fast** one two steps at a time. When fast reaches the end, slow is in the middle.`,O(e=>{for(let t=0;t*2<5;t++)e(Jt([3,8,1,6,4],{c:{[t===2?`g`:`o`]:[t],v:t===0?[]:[t*2]},ptr:{slow:t,fast:t*2}}),A(`Slow`,t,`Fast`,t*2))})),I(`A list that never ends`,`A loop`,`Problem`,"\n    If some node points back to an earlier one, following `next` goes round forever.\n    You could remember every node you visit in a set. That works, but uses `O(n)` memory. Can we detect the **cycle** with just two pointers?",O(e=>[0,1,2,3,4,5,6,2,3].forEach((t,n)=>e(Jt(M(0,7),{pos:zn,next:Bn,c:{o:[t]},ptr:{cur:t}}),A(`Steps`,n,`-Ends?`,`never`))))),I(`On a loop, fast catches slow`,`Floyd`,`Solution`,`
    Run both walkers. If the list ends, fast falls off the end. If there is a loop, both get stuck in it and fast laps slow.
    This is **Floyd’s cycle detection**, also called the tortoise and the hare.`,O(e=>{let t=0,n=0,r=0;do e(Jt(M(0,7),{pos:zn,next:Bn,c:{o:[t],v:[n]},ptr:{slow:t,fast:n}}),A(`Steps`,r++)),t=Bn[t],n=Bn[Bn[n]];while(t!==n);e(Jt(M(0,7),{pos:zn,next:Bn,c:{g:[t]},ptr:{slow:t,fast:n}}),A(`Steps`,r,`+Loop?`,`yes`))})),I(`Why they cannot miss`,`Why`,`Insight`,"\n    Once both are in the loop, think only about the gap between them. Each turn, fast closes the gap by exactly one.\n    ! A gap that shrinks by one each turn must reach zero. Fast can never jump over slow.\n    So they meet within one lap, and the whole thing takes `O(n)` time and `O(1)` memory.",O(e=>[4,3,2,1,0].forEach(t=>e(N(M(0,5),{c:{o:M(0,t),g:t?[]:[0]},idx:!1}),A(`Gap`,t))))),I(`Find where the loop starts`,`Loop start`,`Technique`,`
    After they meet, put one pointer back at the head. Move **both** one step at a time. They meet again at the first node of the loop.
    When they first met, fast had walked twice as far as slow, so the extra distance is a whole number of laps. That makes the head and the meeting point equally far from the entrance, give or take full laps.`,O(e=>{let t=0,n=0;do t=Bn[t],n=Bn[Bn[n]];while(t!==n);let r=0;for(;r!==t;)e(Jt(M(0,7),{pos:zn,next:Bn,c:{o:[r],v:[t]},ptr:{p:r,slow:t}}),A(`Speed`,`1 and 1`)),r=Bn[r],t=Bn[t];e(Jt(M(0,7),{pos:zn,next:Bn,c:{g:[r]},ptr:{start:r}}),A(`Speed`,`1 and 1`,`+Loop starts at`,r))})),I(`Two speeds, many uses`,`Recap`,`Recap`,`
    Reach for this with linked lists, or any process where each state leads to exactly one next state.
    - Fast at the end means slow is in the **middle**.
    - If they meet, there is a **cycle**.
    - Restart from the head to find its **entrance**.
    - Check both \`fast\` and \`fast.next\` before moving two steps.`,D(Jt(M(0,7),{pos:zn,next:Bn,c:{g:[2]}}),j(`Cycle check`,`while fast and fast.next:
  slow = slow.next
  fast = fast.next.next
  if slow == fast: loop!`,3)))]),Hn=`{[()]}`.split(``),Un=`{[(])}`.split(``),Wn=e=>O(t=>{let n=[],r={")":`(`,"]":`[`,"}":`{`};for(let i=0;i<e.length;i++){let a=r[e[i]],o=a&&n[n.length-1]!==a;if(a?o||n.pop():n.push(e[i]),t(N(e,{c:{x:M(0,i),[o?`r`:a?`g`:`o`]:[i]},ptr:{i}}),k(330,60,Yt(n,{name:`stack`,c:o?{r:[n.length-1]}:{}})),A(`Read`,e[i],`Waiting`,n.length,o?`-Result`:`Result`,o?`mismatch`:i===e.length-1?`balanced`:`…`)),o)return}}),Gn=L(`stacks`,`Stacks`,`Last in, first out: the structure behind undo and function calls.`,8,`Beginner`,[`Push, pop and peek in O(1)`,`Match brackets with a stack`,`Evaluate an expression`,`Recognise last-in, first-out problems`],[I(`A pile of plates`,`The idea`,`Idea`,"\n    You add plates to the top and take plates from the top. The last one in is the first one out, or **LIFO**.\n    A **stack** allows only three things: `push` onto the top, `pop` off the top, and `peek` at the top. Each is `O(1)`.",O(e=>[[[`A`],`push A`],[[`A`,`B`],`push B`],[[`A`,`B`,`C`],`push C`],[[`A`,`B`],`pop → C`],[[`A`,`B`,`D`],`push D`],[[`A`,`B`],`pop → D`]].forEach(([t,n])=>e(Yt(t,{c:{o:[t.length-1]},name:`stack`}),A(`Operation`,n,`Size`,t.length))))),I(`Do these brackets match?`,`Brackets`,`Case`,`
    Your editor checks this constantly. Every closing bracket must match the **most recent** one still open.
    "Most recent" is the clue. Push each opening bracket. On a closing one, pop and check that they pair up.`,Wn(Hn)),I(`Catch the mistake`,`Mismatch`,`Pitfall`,"\n    `{[(])}` has the right number of each bracket, so counting says it is fine. The stack says otherwise: `]` arrives while `(` is on top.\n    !! Two more ways to fail: closing when the stack is empty, and finishing with brackets still on it.",Wn(Un)),I(`Case: calculate 2 (3 + 4)`,`Evaluate`,`Case`,`
    Written as \`2 3 4 + ×\`, an expression needs no brackets. This is **postfix notation**.
    Push the numbers. When you meet an operator, pop two values, combine them, and push the result.`,O(e=>{let t=[`2`,`3`,`4`,`+`,`×`],n=[];t.forEach((r,i)=>{let a=isNaN(+r);if(a){let e=n.pop(),t=n.pop();n.push(r===`+`?t+e:t*e)}else n.push(+r);e(N(t,{c:{x:M(0,i),o:[i]},ptr:{i}}),k(310,60,Yt(n,{c:{[a?`g`:`v`]:[n.length-1]},name:`stack`})),A(`Token`,r,i===4?`+Top`:`Top`,n[n.length-1]))})})),I(`You already use one`,`Call stack`,`Insight`,`
    Undo history, the browser’s back button and function calls are all stacks.
    Recursion uses the **call stack** for free. If it goes too deep, you can rewrite it as a loop with your own stack.`,D(Yt([`main()`,`draw()`,`icon()`],{c:{o:[2]},name:`call stack`}),k(240,0,Yt([`type`,`bold`,`paste`],{id:`u`,c:{o:[2]},name:`undo`})))),I(`Think "most recent"`,`Recap`,`Recap`,"\n    If the newest unfinished thing must be handled first, use a stack.\n    - `push`, `pop` and `peek` are all **O(1)**.\n    - **LIFO**: last in, first out.\n    - Classic uses: brackets, undo, parsing, depth-first search.\n    - Always check for an **empty stack** before popping.",D(Yt([`{`,`[`,`(`],{c:{o:[2]},name:`newest on top`}),j(`Balanced?`,`for c in text:
  if opens(c): push(c)
  elif pop() != pair(c):
    return False
return stack is empty`)))]),Kn=[5,3,2,6,4,8],qn=[Rn,Vn,Gn,L(`monotonic-stack`,`Monotonic Stack`,`Answer "when is the next bigger one?" in a single pass.`,11,`Advanced`,[`Solve next greater element in O(n)`,`Keep a stack in sorted order`,`Explain why each item is pushed once`,`Apply it to histograms`],[I(`How long until a warmer day?`,`The problem`,`Problem`,`
    For each day, how many days until the temperature is higher?
    Scanning ahead from every day can cost \`O(n²)\`. During a long cold spell, you walk over the same days again and again.`,O(e=>[0,1,2].forEach(t=>M(t+1,4).forEach(n=>e(N(Kn,{bars:13,c:{y:[t],[Kn[n]>Kn[t]?`g`:`o`]:[n]},ptr:{i:t,j:n}}),A(`Day`,t,`Looking at`,n,Kn[n]>Kn[t]?`+Warmer?`:`Warmer?`,Kn[n]>Kn[t]?`yes`:`no`)))))),I(`Keep a waiting list`,`Waiting list`,`Idea`,`
    Walk through the days once. Days that have not yet met a warmer day wait on a stack.
    When a warm day arrives, it answers every cooler day waiting on top. Pop them all, then add the new day.
    ! The waiting temperatures never increase from bottom to top, so the easiest to beat is always on top. That ordering makes it a **monotonic stack**.`,O(e=>{let t=[],n=Kn.map(()=>0),r=`while stack and a[top] < a[i]:
  j = pop(); ans[j] = i - j
push(i)`;Kn.forEach((i,a)=>{for(;t.length&&Kn[t[t.length-1]]<i;){let i=t.pop();n[i]=a-i,e(N(Kn,{bars:13,c:{v:t,o:[a],g:[i]},ptr:{i:a}}),A(`Waiting`,t.length,`+Answered`,`day ${i}: ${a-i}`),j(`Next warmer day`,r,1))}t.push(a),e(N(Kn,{bars:13,c:{v:t,o:[a]},ptr:{i:a}}),A(`Waiting`,t.length,`Answered`,`${n.filter(Boolean).length} of 6`),j(`Next warmer day`,r,2))})})),I(`Pushed once, popped once`,`Why O(n)`,`Insight`,`
    There is a loop inside a loop again. Count per item instead: every day is pushed exactly once and popped at most once.
    That is at most \`2n\` stack operations, so the total is **O(n)**.
    ? Days still on the stack at the end never meet a warmer day. Their answer is 0.`,D(N([3,2,1,2,1,0],{c:{g:M(0,5),x:[5]},name:`days to wait`}),A(`Pushes`,6,`Pops`,5))),I(`Case: biggest rectangle in a skyline`,`Histogram`,`Case`,`
    Find the largest rectangle that fits under these bars. For each bar, it can stretch until it hits a **shorter** bar on either side.
    That is "next smaller element" in both directions, so one increasing stack finds it in a single pass.`,O(e=>{let t=[2,1,5,6,2,3],n=[],r=0;for(let i=0;i<=6;i++){let a=i<6?t[i]:0;for(;n.length&&t[n[n.length-1]]>=a;){let a=n.pop(),o=n.length?n[n.length-1]+1:0,s=t[a]*(i-o);r=Math.max(r,s),e(N(t,{bars:14,c:{o:M(o,i),g:s===r?M(o,i):[]},win:[o,i-1]}),A(`Height`,t[a],`Width`,i-o,`Area`,s,`+Best`,r))}n.push(i)}})),I(`Next greater, next smaller`,`Recap`,`Recap`,`
    The words to listen for are "next", "previous", "greater" and "smaller".
    - Waiting items sit on a stack kept in order.
    - A new item pops everything it **answers**.
    - Decreasing stack for next greater; increasing for next smaller.
    - Store indexes, not values, so you can measure distance.`,D(N(Kn,{bars:13,c:{v:[5],g:M(0,5)}}),A(`Brute force`,`O(n²)`,`+Monotonic`,`O(n)`)))]),L(`queues`,`Queues & Deques`,`First come, first served, and how to do it without shifting.`,9,`Beginner`,[`Enqueue and dequeue in O(1)`,`Reuse space with a circular buffer`,`Add and remove at both ends`,`Solve sliding window maximum`],[I(`A line at the counter`,`The idea`,`Idea`,"\n    People join at the back and are served from the front. The first one in is the first one out, or **FIFO**.\n    A **queue** has two main operations: `enqueue` at the back and `dequeue` at the front.",O(e=>[[`A`],[`A`,`B`],[`A`,`B`,`C`],[`B`,`C`],[`B`,`C`,`D`],[`C`,`D`]].forEach((t,n)=>e(N(t,{track:!0,idx:!1,c:{o:[n===3||n===5?0:t.length-1]},ptr:{front:0}}),A(`Operation`,[`+ A`,`+ B`,`+ C`,`serve A`,`+ D`,`serve B`][n],`Length`,t.length))))),I(`Arrays hate losing the front`,`The catch`,`Problem`,"\n    If you remove index 0 from an array, everyone else shuffles forward. That costs `O(n)` per customer.\n    !! In Python, `list.pop(0)` does exactly this. Use `collections.deque` instead.",O(e=>{let t=[`A`,`B`,`C`,`D`,`E`];e(N(t,{c:{r:[0]}}),A(`Moves`,0)),t[0]=null;for(let n=0;n<4;n++)t[n]=t[n+1],t[n+1]=null,e(N(t,{c:{o:[n]}}),A(`-Moves`,n+1))})),I(`Bend the array into a circle`,`Ring buffer`,`Solution`,`
    Leave everyone in place and move the **front marker** instead. When the back marker runs off the end, wrap round to the empty slots at the start.
    This is a **circular buffer**. The remainder operator does the wrapping, and both operations are \`O(1)\`.`,O(e=>{let t=[null,null,null,null,null],n=0,r=0,i=i=>{i?t[(n+r++)%5]=i:(t[n]=null,n=(n+1)%5,r--),e(N([...t],{c:{o:i?[(n+r-1)%5]:[]},ptr:{front:n,back:(n+r)%5}}),A(`Operation`,i?`add ${i}`:`serve`,`Length`,r),j(`Wrap around`,`back = (front + size) % 5
front = (front + 1) % 5`,+!i))};[`A`,`B`,`C`,`D`].forEach(i),i(),i(),i(`E`),i(`F`)})),I(`Both ends open`,`Deque`,`Technique`,`
    A **deque** (say "deck") lets you add and remove at the front and the back, all in \`O(1)\`.
    It can act as a stack or a queue. Most languages have one built in.`,D(N([`A`,`B`,`C`,`D`],{c:{o:[0,3]},ptr:{front:0,back:3},idx:!1}),A(`Push/pop front`,`O(1)`,`Push/pop back`,`O(1)`))),I(`Case: maximum in every window`,`Window max`,`Case`,`
    Find the largest value in every group of 3. Keep a deque of **candidates**, largest first.
    A new value removes smaller ones from the back, since they can never win again. Values that leave the window drop off the front. The front is always the maximum.`,O(e=>{let t=[1,3,2,0,5,3,6],n=[];t.forEach((r,i)=>{for(;n.length&&t[n[n.length-1]]<=r;)n.pop();n.push(i),n[0]<=i-3&&n.shift(),e(N(t,{c:{x:M(0,Math.max(0,i-2)),v:n,g:i>=2?[n[0]]:[]},win:[Math.max(0,i-2),i]}),A(`Candidates`,n.map(e=>t[e]).join(` `),i>=2?`+Max`:`Max`,i>=2?t[n[0]]:`…`))})})),I(`Fair by design`,`Recap`,`Recap`,`
    Queues are for handling things in arrival order: print jobs, messages, and breadth-first search.
    - **FIFO**: first in, first out.
    - A **circular buffer** avoids shifting.
    - A **deque** opens both ends.
    - A queue ordered by importance instead of arrival is a priority queue, coming up in trees.`,D(Xt(`in`,-190,-110,`arrivals`,`b`),Zt(`a`,[-190,-83],[0,12],{flow:!0,c:`o`,trim:58}),N([`A`,`B`,`C`],{idx:!1}),Xt(`out`,290,168,`served`,`g`),Zt(`b`,[100,70],[290,195],{flow:!0,c:`g`,trim:58}),Ht(0,-60,`first in, first out`)))])],Jn=[4,2,6,1,3,5,7],Yn=e=>2*e+1,Xn=e=>2*e+2,Zn=e=>{let t=[],n=r=>{r>6||(e===`pre`&&t.push(r),n(Yn(r)),e===`in`&&t.push(r),n(Xn(r)),e===`post`&&t.push(r))};n(0);let r={pre:`visit(node)
go(node.left)
go(node.right)`,in:`go(node.left)
visit(node)
go(node.right)`,post:`go(node.left)
go(node.right)
visit(node)`}[e];return O(n=>t.forEach((i,a)=>n(P(Jn,{c:{g:t.slice(0,a),o:[i]}}),A(`Visited`,t.slice(0,a+1).map(e=>Jn[e]).join(` `)),j(`${e}order`,r,{pre:0,in:1,post:2}[e]))))},Qn=L(`tree-traversals`,`Trees & Traversals`,`Data that branches, and the three ways to walk through it.`,11,`Beginner`,[`Name the parts of a tree`,`Walk a tree in pre, in and postorder`,`Compute height with recursion`,`Pick the right order for the job`],[I(`Folders inside folders`,`The idea`,`Idea`,`
    Folders, family trees and web pages all branch. A list cannot show that, so we use a **tree**.
    The top node is the **root**. Each node has children, and a node with none is a **leaf**. In a **binary tree**, every node has at most two children: left and right.`,D(P(Jn,{c:{o:[0],g:[3,4,5,6]},tag:{3:`leaf`,6:`leaf`}}),Ht(174,-38,`root`,`y`),A(`Nodes`,7,`Height`,2))),I(`Node first: preorder`,`Preorder`,`Technique`,`
    A tree has no single "next" item, so we must choose an order. In **preorder** you visit the node, then its left side, then its right side.
    Parents always come before children. That makes it good for copying a tree or printing a folder outline.`,Zn(`pre`)),I(`Node in the middle: inorder`,`Inorder`,`Technique`,`
    In **inorder** you finish the left side, visit the node, then do the right side.
    Look at the output: 1 2 3 4 5 6 7. On a binary search tree, inorder always gives sorted order.`,Zn(`in`)),I(`Node last: postorder`,`Postorder`,`Technique`,`
    In **postorder** both children are finished before their parent.
    Use it when a parent needs its children’s answers first, such as adding up folder sizes or deleting a tree safely.`,Zn(`post`)),I(`Case: how tall is this tree?`,`Height`,`Case`,`
    A leaf has height 0. Any other node is one more than its taller child. That sentence is already the program.
    ! Most tree problems follow this shape: ask both children, combine their answers, return one value.`,O(e=>{let t=[8,3,9,1,5,null,null,null,null,4],n=[[3,0],[9,0],[4,1],[1,2],[2,0],[0,3]];n.forEach((r,i)=>e(P(t,{c:{g:n.slice(0,i).map(e=>e[0]),o:[n[i][0]]},tag:Object.fromEntries(n.slice(0,i+1).map(([e,t])=>[e,`h=${t}`]))}),A(`Node`,t[n[i][0]],`+Height`,n[i][1]),j(`Height`,`def h(node):
  if not node: return -1
  return 1 + max(h(left),
                 h(right))`,2)))})),I(`Three orders, one idea`,`Recap`,`Recap`,`
    The names say when the node itself is visited, compared with its children.
    - **Preorder**: before. Copying and outlines.
    - **Inorder**: between. Sorted output from a search tree.
    - **Postorder**: after. Sizes, heights, deletion.
    - Each takes \`O(n)\` time and memory equal to the tree’s height.`,D(P(Jn),j(`Same tree`,`pre   4 2 1 3 6 5 7
in    1 2 3 4 5 6 7
post  1 3 2 5 7 6 4`)))]),$n=L(`level-order`,`Level-Order Traversal`,`Read a tree row by row with the help of a queue.`,8,`Beginner`,[`Use a queue to visit by depth`,`Separate one level from the next`,`Build a right-side view`,`Compare breadth with depth`],[I(`Read it like a page`,`The problem`,`Problem`,`
    You want the nodes top to bottom, left to right. Recursion dives down one branch first, so it gives the wrong order.
    After the root, we need both its children, then all the grandchildren. Something has to remember who comes next.`,O(e=>[[0],[1,2],[3,4,5,6]].forEach((t,n)=>e(P(Jn,{c:{g:M(0,t[0]),o:t}}),A(`Level`,n,`Nodes`,t.length))))),I(`A queue remembers the order`,`Queue`,`Solution`,`
    Take a node from the front of the queue, visit it, and add its children to the back.
    Children wait behind everyone already in line, so a whole level finishes before the next one starts. This is **breadth-first traversal**.`,((e=7)=>O(t=>{let n=[0],r=[];for(t(P(Jn,{c:{v:n}}),A(`Queue`,Jn[0],`Output`,`–`));n.length&&r.length<e;){let e=n.shift();for(let t of[Yn(e),Xn(e)])t<7&&n.push(t);t(P(Jn,{c:{g:r,v:n,o:[e]},hot:[Yn(e),Xn(e)]}),A(`Queue`,n.map(e=>Jn[e]).join(` `)||`empty`,`Output`,[...r,e].map(e=>Jn[e]).join(` `)),j(`Level order`,`node = queue.pop_front()
visit(node)
queue.add(node.left)
queue.add(node.right)`,Yn(e)<7?[2,3]:1)),r.push(e)}}))()),I(`Where does a level end?`,`Split levels`,`Technique`,`
    At the start of each round, the queue holds exactly one full level. Note its length, then process that many nodes.
    ! Freezing the queue’s size is the small trick behind almost every level-order question.`,O(e=>[[0],[1,2],[3,4,5,6]].forEach((t,n)=>e(P(Jn,{c:{x:M(0,t[0]),v:t}}),A(`Queue size`,t.length,`Level`,n),j(`One level at a time`,`size = len(queue)
repeat size times:
  take one, add children`,0))))),I(`Case: the view from the right`,`Right view`,`Case`,`
    If you stand to the right of the tree, which nodes can you see? The last node of each level.
    Run level order and keep the final node of every round. The same loop gives averages per level, widest level and zigzag order.`,O(e=>{let t=[1,2,3,null,5,null,4,null,null,8];[[0],[1,2],[4,6],[9]].forEach((n,r,i)=>e(P(t,{c:{g:i.slice(0,r+1).map(e=>e[e.length-1])}}),A(`+Seen`,i.slice(0,r+1).map(e=>t[e[e.length-1]]).join(` `))))})),I(`Wide or deep?`,`Recap`,`Recap`,`
    Both visit every node once. They differ in what they must remember.
    - Breadth-first uses a **queue** and holds one level at a time.
    - Depth-first uses a **stack** or recursion and holds one path.
    - Breadth-first finds the **nearest** answer first.
    - The same method works on graphs, if you also track visited nodes.`,D(P(Jn,{c:{v:[3,4,5,6]}}),j(`Memory`,`breadth: widest level
depth:   tallest path`)))]),er=[8,3,12,1,6,10,15],tr=(e,t)=>{let n=[],r=0;for(;r<e.length&&e[r]!==null&&(n.push(r),e[r]!==t);)r=t<e[r]?Yn(r):Xn(r);return n},nr=L(`bst`,`Binary Search Trees`,`Binary search that welcomes new data.`,11,`Beginner`,[`State the search tree rule`,`Search and insert along one path`,`Delete a node in three cases`,`See how a tree can go lopsided`],[I(`Sorted, but easy to change`,`The problem`,`Problem`,`
    A sorted array is quick to search but slow to insert into. A linked list is quick to insert into but slow to search.
    A **binary search tree** aims for both, using one rule: everything on the left is smaller, everything on the right is larger.`,O(e=>{e(P(er,{c:{o:[0]}}),A(`Rule`,`left < node < right`)),e(P(er,{c:{o:[0],g:[1,3,4]}}),A(`Left of 8`,`all smaller`)),e(P(er,{c:{o:[0],v:[2,5,6]}}),A(`Right of 8`,`all larger`))})),I(`Search by going left or right`,`Search`,`Technique`,`
    Looking for 10? It is larger than 8, so go right. Smaller than 12, so go left. Found.
    Each comparison discards a whole subtree. The cost is the **height** of the tree, not the number of nodes.`,O(e=>{let t=tr(er,10);t.forEach((n,r)=>e(P(er,{c:{x:r?[1,3,4,...r>1?[6]:[]]:[],y:t.slice(0,r),[r===t.length-1?`g`:`o`]:[n]},hot:t.slice(1,r+1)}),A(`Looking for`,10,`Comparisons`,r+1)))})),I(`Insert where you fall off`,`Insert`,`Technique`,`
    To insert 5, search for it. The search ends at an empty spot, and that is exactly where 5 belongs.
    Nothing shifts. You just attach one new leaf.`,O(e=>{let t=tr(er,5),n=[...er,null,null,null,null,null];t.forEach((r,i)=>e(P(n,{c:{o:[r],y:t.slice(0,i)},hot:t.slice(1,i+1)}),A(`Inserting`,5,`Comparisons`,i+1))),n[9]=5,e(P(n,{c:{g:[9]},hot:[9]}),A(`+Inserted`,5,`Comparisons`,t.length))})),I(`Deleting has three cases`,`Delete`,`Case`,`
    A leaf: remove it. One child: lift the child into its place. Two children: harder.
    Replace the value with its **inorder successor**, the smallest value on the right side, then delete that node instead. Everything left is still smaller and everything right still larger.`,O(e=>{e(P(er,{c:{r:[0]},track:!0}),A(`Delete`,8,`Children`,2)),e(P(er,{c:{r:[0],o:[5]},hot:[2,5],track:!0}),A(`Successor`,10)),e(P([10,3,12,1,6,null,15],{c:{g:[0]},track:!0}),A(`+Deleted`,8))})),I(`Insert in order, get a list`,`Lopsided`,`Pitfall`,`
    Insert 1, 2, 3, 4 in that order. Every value goes right, and the tree becomes a chain.
    !! Height is now n - 1, so search is O(n). Sorted input, which is common in real life, is the worst case.`,O(e=>{let t=Array(15).fill(null);[0,2,6,14].forEach((n,r)=>{t[n]=r+1,e(P([...t],{c:{r:[n]},gap:80}),A(`Nodes`,r+1,`-Height`,r))})})),I(`Good when bushy`,`Recap`,`Recap`,`
    A search tree keeps data sorted while it changes. It can answer "what is the next larger value?", which a hash table cannot.
    - Rule: **left < node < right**, for whole subtrees.
    - Search, insert and delete cost the **height**.
    - Bushy tree: \`O(log n)\`. Chain: \`O(n)\`.
    - **Inorder** traversal gives sorted output.`,D(P(er,{c:{g:M(0,7)}}),A(`Balanced`,`O(log n)`,`-Lopsided`,`O(n)`)))]),rr=[30,20,40,10,25,null,null,5],ir=L(`balanced-trees`,`Balanced Trees`,`Small rotations that keep a search tree short.`,10,`Advanced`,[`Measure balance at a node`,`Rotate without breaking the order`,`Fix a zigzag with two rotations`,`Compare AVL, red-black and B-trees`],[I(`Keep the tree short`,`The problem`,`Problem`,`
    A search tree is only as fast as it is short. Seven nodes can have height 2 or height 6, depending on insertion order.
    We cannot control the order. But we can fix the shape as we go.`,O(e=>{e(P([1,null,2,null,null,null,3],{c:{r:[0,2,6]},gap:80}),A(`-Height`,2,`Nodes`,3)),e(P([2,1,3],{c:{g:[0,1,2]},gap:80}),A(`+Height`,1,`Nodes`,3))})),I(`Measure the lean`,`Balance factor`,`Technique`,`
    At each node, subtract the height of the right side from the height of the left. That is the **balance factor**.
    An **AVL tree** allows only -1, 0 and 1. Here node 30 has a left side of height 2 and a right side of height 0, so it leans too far.`,D(P(rr,{c:{r:[0],o:[1,3,7]},tag:{0:`+2`,1:`+1`,3:`+1`,2:`0`,4:`0`,7:`0`}}),A(`-Node 30`,`+2`,`Allowed`,`-1 to 1`))),I(`One rotation`,`Rotate`,`Solution`,`
    Pull 20 up and let 30 drop down to its right. Node 25 sits between them in value, so it moves across to become 30’s left child.
    ! A **rotation** changes the shape but not the sorted order. It moves a fixed number of pointers, so it costs O(1).
    ~ 20 becomes the root
    ~ 25 moves from 20 to 30`,O(e=>{e(P(rr,{c:{r:[0],o:[1],y:[4]},track:!0}),A(`Height`,3)),e(P([20,10,30,5,null,25,40],{c:{o:[0],g:[2],y:[5]},track:!0}),A(`+Height`,2))})),I(`The zigzag needs two`,`Zigzag`,`Technique`,`
    If the heavy side bends the other way, such as 30 → 10 → 20, a single rotation just mirrors the problem.
    Rotate the child first to straighten the line, then rotate the top. This is a **double rotation**.`,O(e=>{e(P([30,10,null,null,20],{c:{r:[0,1,4]},track:!0,gap:80}),A(`Shape`,`zigzag`)),e(P([30,20,null,10],{c:{o:[0,1,3]},track:!0,gap:80}),A(`Shape`,`straight`)),e(P([20,10,30],{c:{g:[0,1,2]},track:!0,gap:80}),A(`+Shape`,`balanced`))})),I(`What libraries really use`,`In practice`,`Insight`,"\n    **Red-black trees** colour nodes and follow looser rules. They are a bit taller than AVL trees but usually rotate less on updates. They power Java’s `TreeMap` and typical C++ `std::map` implementations.\n    **B-trees** put many keys in each node, so they are very flat. Databases use them because each node fits one disk page.",D(ar(),A(`Keys per node`,`many`,`+Height`,`tiny`))),I(`Short on purpose`,`Recap`,`Recap`,`
    You will rarely write one of these yourself. You should know why your sorted map is fast.
    - Balance keeps height at **O(log n)**.
    - A **rotation** is \`O(1)\` and keeps the order.
    - **AVL** is stricter, **red-black** is looser.
    - **B-trees** are flat and suit disks.`,D(P([20,10,30,5,15,25,40],{c:{g:M(0,7)}}),A(`Search`,`O(log n)`,`Insert`,`O(log n)`,`Delete`,`O(log n)`)))]);function ar(){let e=(e,t,n,r,i)=>({id:e,x:t,y:n,w:118,h:40,t:r,c:i}),t=[[-190,`3 · 8`],[0,`21 · 30`],[190,`52 · 77`]];return{items:[e(`r`,0,0,`17 · 42`,`v`),...t.map(([t,n],r)=>e(`k`+r,t,140,n,`b`))],edges:t.map(([e],t)=>({id:`be`+t,a:[0,20],b:[e,160],trim:40}))}}var or=[2,5,4,9,7,8],sr=(e,t={})=>[P(e,{track:!0,...t}),k(-30,310,N(e,{id:`ha`,track:!0,c:t?.c}))],cr=L(`heaps`,`Heaps & Priority Queues`,`Always know the smallest item, without sorting everything.`,12,`Intermediate`,[`State the heap rule`,`Store a tree inside an array`,`Sift up to insert, sift down to remove`,`Find the top k of a huge stream`],[I(`Who is most urgent?`,`The problem`,`Problem`,`
    An emergency room treats the most urgent patient first, and new patients keep arriving.
    Sorting the whole list after each arrival is wasteful. You only ever need to know who is **next**.`,O(e=>{e(N([5,9,2,8],{bars:12,c:{o:[2]},ptr:{next:2}}),A(`Most urgent`,2)),e(N([5,9,2,8,1],{bars:12,c:{o:[4]},ptr:{next:4}}),A(`Most urgent`,1))})),I(`Parents beat children`,`Heap rule`,`Idea`,`
    In a **min-heap**, every parent is smaller than or equal to its children. So the smallest item is always at the top.
    That is the only rule. Left and right are in no particular order, which is much less work than full sorting.`,D(P(or,{c:{g:[0]}}),A(`+Minimum`,2,`Peek`,`O(1)`))),I(`A tree with no pointers`,`In an array`,`Insight`,"\n    A heap fills each level left to right with no gaps, so we can store it in a plain array, level by level.\n    The children of index `i` are at `2i + 1` and `2i + 2`. The parent is at `(i - 1) / 2`, rounded down.\n    ! The tree is only a way of reading the array.",O(e=>[0,1,2].forEach(t=>e(...sr(or,{c:{o:[t],y:[Yn(t),Xn(t)].filter(e=>e<6)}}),A(`i`,t,`Children`,[Yn(t),Xn(t)].filter(e=>e<6).join(`, `)))))),I(`Insert: sift up`,`Sift up`,`Technique`,`
    Put the new item in the next free spot at the bottom. If it is smaller than its parent, swap them. Repeat.
    It climbs at most the height of the tree, so inserting is \`O(log n)\`.`,O(e=>{let t=[...or,1],n=6,r=0;for(e(...sr([...t],{c:{o:[n]}}),A(`Inserting`,1,`Swaps`,0));n;){let i=n-1>>1;if(t[i]<=t[n])break;[t[i],t[n]]=[t[n],t[i]],n=i,e(...sr([...t],{c:{[n?`o`:`g`]:[n]}}),A(`Inserting`,1,`Swaps`,++r))}})),I(`Remove the minimum: sift down`,`Sift down`,`Technique`,`
    Take the top item. Move the **last** item into the gap, so there are no holes. Then swap it with its smaller child until it settles.
    !! Always swap with the smaller child. Swapping with the larger one would break the rule on the other side.`,O(e=>{let t=[...or],n=0;for(e(...sr(t,{c:{g:[0],o:[5]}}),A(`Removing`,2)),t=[t[5],...t.slice(1,5)],e(...sr([...t],{c:{o:[0]}}),A(`+Removed`,2));;){let r=n;for(let e of[Yn(n),Xn(n)])e<t.length&&t[e]<t[r]&&(r=e);if(r===n)break;[t[r],t[n]]=[t[n],t[r]],n=r,e(...sr([...t],{c:{o:[n]}}),A(`+Removed`,2))}})),I(`Case: the top 3 of a billion`,`Top k`,`Case`,`
    To keep the 3 largest values of a stream, hold a **min-heap of size 3**. Its top is the weakest of your current best.
    If a new value beats the top, replace it. Otherwise ignore it. Memory stays tiny, and the cost is \`O(n log k)\`.`,O(e=>{let t=[4,9,1,7,3,8],n=[];t.forEach((r,i)=>{let a=n.length<3||r>n[0];a&&(n.length===3&&n.shift(),n.push(r),n.sort((e,t)=>e-t)),e(N(t,{c:{x:M(0,i),[a?`g`:`r`]:[i]},ptr:{i}}),k(230,-90,P([...n],{base:`v`,gap:66})),A(`Value`,r,`Weakest kept`,n[0],a?`+Keep?`:`-Keep?`,a?`yes`:`no`))})})),I(`Next in line`,`Recap`,`Recap`,"\n    A **priority queue** is the job. A heap is the usual way to do it.\n    - Peek at the top: `O(1)`.\n    - Insert and remove: `O(log n)`.\n    - Build from `n` items: `O(n)`.\n    - Think heap for **top k**, merging sorted lists, scheduling and Dijkstra.",D(...sr(or,{c:{g:[0]}})))]),lr={root:[0,0],c:[-110,90],d:[130,90],a:[-110,180],o:[130,180],r:[-190,270],t:[-50,270],g:[130,270],d2:[-190,360]},ur=[`root>c`,`root>d`,`c>a`,`a>r`,`a>t`,`d>o`,`o>g`,`r>d2`],dr=(e={},t)=>{let n=e=>!t||t.includes(e),r=F(Object.fromEntries(Object.entries(lr).filter(([e])=>n(e))),ur.filter(e=>e.split(`>`).every(n)),{still:!1,...e});return{...r,items:r.items.map(e=>({...e,t:e.t===`root`?`•`:e.t===`d2`?`d`:e.t}))}},fr=[Qn,$n,nr,ir,cr,L(`tries`,`Tries`,`Store words letter by letter, and share their beginnings.`,9,`Intermediate`,[`Share prefixes between words`,`Look up in time that ignores n`,`Mark where words end`,`Build autocomplete`],[I(`Suggestions as you type`,`The problem`,`Problem`,`
    You type "ca" and want every word that starts with it, instantly.
    A hash set can tell you whether "cat" exists, but not what starts with "ca". For that it would have to scan every word.`,O(e=>{let t=[`dog`,`cat`,`car`,`card`];t.forEach((n,r)=>e(N(t,{c:{o:[r],g:M(0,r).filter(e=>t[e].startsWith(`ca`))}}),A(`Prefix`,`ca`,`-Words checked`,r+1)))})),I(`One letter per step`,`The trie`,`Idea`,`
    In a **trie** (say "try"), each edge leads to the next letter. A word is a path from the root.
    Words that start the same share the same nodes. "car", "card" and "cat" all reuse \`c → a\`.`,O(e=>{let t=[[`root`,`c`,`a`,`t`],[`r`],[`d2`],[`d`,`o`,`g`]],n=[`cat`,`car`,`card`,`dog`],r=[];t.forEach((t,i)=>{r=[...r,...t],e(dr({c:{g:t}},r),A(`Added`,n[i],`Nodes`,r.length))})})),I(`Is it a word or just a start?`,`End marks`,`Pitfall`,`
    "ca" is a path in the trie, but it is not a word we stored. Each node needs a flag: **a word ends here**.
    !! Without the flag, you could not tell "car" from the first three letters of "card".`,D(dr({c:{g:[`r`,`t`,`d2`,`g`]},tag:{}}),Ht(-265,290,`car`,`g`),Ht(22,290,`cat`,`g`),Ht(-265,380,`card`,`g`),Ht(205,290,`dog`,`g`))),I(`Lookup ignores the dictionary size`,`Lookup`,`Insight`,`
    To find "card", follow four letters. It does not matter whether the trie holds ten words or ten million.
    ! The cost is the length of the word, not the number of words.`,O(e=>{let t=[`root`,`c`,`a`,`r`,`d2`];t.forEach((n,r)=>e(dr({c:{y:t.slice(0,r),[r===4?`g`:`o`]:[n]},ec:{o:M(0,r).map(e=>`${t[e]}>${t[e+1]}`)}}),A(`Looking for`,`card`,`Letters read`,r)))})),I(`Case: autocomplete`,`Autocomplete`,`Case`,`
    Walk to the node for "ca". Every word in the subtree below it starts with "ca". Collect them with a depth-first walk.
    ? Real search boxes also store the most popular completions on each node, so they can skip the walk.`,O(e=>{e(dr({c:{o:[`c`,`a`]},ec:{o:[`root>c`,`c>a`]}}),A(`Typed`,`ca`)),e(dr({c:{o:[`c`,`a`],g:[`r`,`t`,`d2`]},ec:{g:[`a>r`,`a>t`,`r>d2`]}}),A(`Typed`,`ca`,`+Suggestions`,`car card cat`))})),I(`Prefixes are its thing`,`Recap`,`Recap`,`
    If the question is about how words **begin**, think of a trie.
    - Insert and search cost \`O(length of word)\`.
    - Shared prefixes are stored **once**.
    - Flag the nodes where words **end**.
    - Nodes can use a lot of memory; a hash set is simpler for exact matches.`,D(dr({c:{g:[`r`,`t`,`d2`,`g`]}}),A(`Words`,4,`Letters`,13,`+Letter nodes`,8)))])],pr={A:[0,90],B:[140,0],C:[140,180],D:[290,30],E:[290,190],F:[430,110]},mr=[`A-B`,`A-C`,`B-D`,`C-E`,`D-E`,`D-F`,`E-F`],hr=(e,t=mr)=>t.map(e=>e.split(`:`)[0].split(`-`)).filter(t=>t.includes(e)).map(([t,n])=>t===e?n:t),gr=Object.keys(pr),_r=L(`graph-basics`,`Graphs`,`Things and the connections between them.`,9,`Beginner`,[`Name nodes, edges, direction and weight`,`Store a graph as lists or a matrix`,`Pick the right form for the job`,`Spot graphs hiding in other problems`],[I(`Maps, friends and links`,`The idea`,`Idea`,`
    Cities joined by roads. People joined by friendships. Pages joined by links. All of these are a **graph**: a set of nodes joined by **edges**.
    A tree is a graph too, just a tidy one with no loops. Graphs in general can loop, and can have parts that do not connect.`,D(F(pr,mr),A(`Nodes`,6,`Edges`,7))),I(`Direction and weight`,`Kinds`,`Technique`,`
    In a **directed graph**, edges are one-way, like following someone online. In a **weighted graph**, each edge has a cost, such as minutes or money.
    The number of edges at a node is its **degree**.`,O(e=>{e(F(pr,mr),A(`Kind`,`undirected`)),e(F(pr,mr.map(e=>e.replace(`-`,`>`))),A(`Kind`,`directed`)),e(F(pr,mr.map((e,t)=>`${e}:${[4,2,5,3,1,6,2][t]}`)),A(`Kind`,`weighted`))})),I(`Write down your neighbours`,`Adjacency list`,`Technique`,`
    An **adjacency list** stores, for each node, the nodes it connects to. It is usually a map from node to list.
    Memory is \`O(V + E)\`: one entry per node, plus the edges. Real graphs have few edges per node, so this is the usual choice.`,O(e=>gr.slice(0,4).forEach((t,n)=>e(F(pr,mr,{c:{o:[t],y:hr(t)},ec:{o:hr(t).map(e=>`${t}-${e}`)}}),A(`Node`,t,`Degree`,hr(t).length),j(`Adjacency list`,gr.map(e=>`${e}: ${hr(e).join(`, `)}`).join(`
`),n))))),I(`Or draw a table`,`Matrix`,`Technique`,`
    An **adjacency matrix** is a grid with a 1 wherever two nodes are joined. Asking "are A and D joined?" is a single lookup.
    It always takes \`V²\` cells, even when most are 0. For a million users, that is a trillion cells.`,D(qt(gr.map(e=>gr.map(t=>+!!hr(e).includes(t))),{c:(e,t,n)=>n?`g`:`w`,rh:gr,ch:gr}),A(`Cells`,36,`Used`,14))),I(`Graphs in disguise`,`In disguise`,`Insight`,`
    A maze is a graph: cells are nodes, open sides are edges. So is a word puzzle where you change one letter at a time. So is a puzzle game, with one node per board position.
    ! Ask two questions. What is a node? When are two nodes joined? Then a standard graph algorithm may solve it.`,O(e=>{let t={cat:[0,0],cot:[130,75],cog:[260,150],dog:[390,75],dot:[260,0]},n=[`cat-cot`,`cot-cog`,`cog-dog`,`cot-dot`,`dot-dog`];e(F(t,n),A(`Joined if`,`one letter differs`)),e(F(t,n,{c:{g:[`cat`,`cot`,`cog`,`dog`]},ec:{g:[`cat-cot`,`cot-cog`,`cog-dog`]}}),A(`+Changes`,3))})),I(`Nodes and edges`,`Recap`,`Recap`,"\n    We write `V` for the number of nodes (vertices) and `E` for the number of edges.\n    - Edges can be **directed** and **weighted**.\n    - **Adjacency list**: compact, fast to loop over neighbours.\n    - **Adjacency matrix**: instant edge checks, `V²` memory.\n    - Many puzzles are graphs once you name the nodes.",D(F(pr,mr),j(`Compare`,`              list     matrix
memory        V + E    V²
are joined?   degree   1
neighbours    degree   V`)))]),vr=e=>O(t=>{let n={A:0},r={},i=[`A`],a=[],o=()=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t]));for(t(F(pr,mr,{c:{v:i},tag:o()}),A(`Queue`,`A`,`Visited`,0));i.length;){let e=i.shift(),s=hr(e).filter(e=>n[e]===void 0);s.forEach(t=>{n[t]=n[e]+1,r[t]=e,i.push(t)}),a.push(e),t(F(pr,mr,{c:{g:a,v:i,o:[e]},ec:{o:s.map(t=>`${e}-${t}`)},tag:o()}),A(`Queue`,i.join(` `)||`empty`,`Visited`,a.length),j(`BFS`,`n = queue.pop_front()
for m in neighbours(n):
  if m not seen:
    seen.add(m)
    queue.add(m)`,s.length?[3,4]:2))}if(e){let n=[e];for(;r[n[0]];)n.unshift(r[n[0]]);t(F(pr,mr,{c:{g:n},ec:{g:n.slice(1).map((e,t)=>`${n[t]}-${e}`)},tag:o()}),A(`+Shortest path`,n.join(`→`),`Hops`,n.length-1))}}),yr=[`S.#..`,`..#..`,`.....`,`##.#.`,`....G`].map(e=>e.split(``)),br=L(`bfs`,`Breadth-First Search`,`Spread out like a ripple and reach the nearest things first.`,11,`Intermediate`,[`Explore a graph ring by ring`,`Avoid visiting a node twice`,`Find shortest paths by hop count`,`Search a grid`],[I(`Friends of friends`,`The problem`,`Problem`,`
    How many introductions link you (A) to F? You want the **fewest**.
    Following one chain of friends as far as it goes may find F by a long route. Better to check all direct friends first, then their friends, and so on.`,O(e=>[[`A`],[`B`,`C`],[`D`,`E`],[`F`]].forEach((t,n,r)=>e(F(pr,mr,{c:{g:r.slice(0,n).flat(),o:t}}),A(`Hops away`,n,`People`,t.length))))),I(`A queue and a "seen" set`,`Algorithm`,`Technique`,`
    **Breadth-first search** takes the oldest node from a queue and adds its unseen neighbours to the back.
    The numbers show hops from A. They come out in order: all the 1s, then all the 2s, then the 3.`,vr()),I(`Mark when you add`,`Seen set`,`Pitfall`,`
    Graphs have loops, so you must remember where you have been. Otherwise A sends you to B, and B sends you straight back to A.
    !! Mark a node as seen when you **add** it to the queue, not when you take it out. Otherwise the same node can be queued several times.`,D(F(pr,mr,{c:{g:[`A`,`B`,`C`],r:[`E`],o:[`D`]},ec:{r:[`C-E`,`D-E`]}}),A(`-E is queued by`,`C and D`),j(`Right order`,`if m not in seen:
  seen.add(m)
  queue.add(m)`,1))),I(`Walk the path backwards`,`The path`,`Solution`,`
    For each node, remember who discovered it. From F, follow those notes back to A and reverse them.
    ! The first time BFS reaches a node is by a path with the fewest edges. That holds only when every edge costs the same.`,vr(`F`).slice(-2)),I(`Case: escape the maze`,`Maze`,`Case`,`
    On a grid, each open cell is a node with up to four neighbours. There is no need to build a graph; just compute the neighbours.
    The numbers are steps from S. When the ripple touches G, you have the shortest way out.`,O(e=>{let t=new Map([[`0,0`,0]]),n=[[0,0]];for(let r=0;n.length&&r<9;r++){e(qt(yr.map((e,n)=>e.map((e,r)=>e===`#`?``:e===`S`||e===`G`?e:t.has(`${n},${r}`)?t.get(`${n},${r}`):null)),{c:(e,r)=>yr[e][r]===`#`?`x`:n.some(([t,n])=>t===e&&n===r)?`o`:yr[e][r]===`G`?`y`:t.has(`${e},${r}`)?`g`:`w`}),A(`Steps`,r,`Cells reached`,t.size));let i=[];for(let[e,a]of n)for(let[n,o]of[[e+1,a],[e,a+1],[e-1,a],[e,a-1]])yr[n]?.[o]&&yr[n][o]!==`#`&&!t.has(`${n},${o}`)&&(t.set(`${n},${o}`,r+1),i.push([n,o]));n=i}})),I(`Nearest first`,`Recap`,`Recap`,`
    Use it whenever you need the fewest steps and all steps cost the same.
    - A **queue** gives ring-by-ring order.
    - Mark nodes **seen** as you add them.
    - Store each node’s **parent** to rebuild the path.
    - Every node and edge is handled once or twice: \`O(V + E)\`.`,vr(`F`).slice(-1))]),xr=[`11000`,`11010`,`00010`,`10000`,`11001`].map(e=>e.split(``).map(Number)),Sr=L(`dfs`,`Depth-First Search`,`Follow one path to its end, then back up and try another.`,10,`Intermediate`,[`Explore with recursion or a stack`,`Count connected groups`,`Detect a cycle in a directed graph`,`Choose between DFS and BFS`],[I(`Keep one hand on the wall`,`The idea`,`Idea`,`
    In a maze, you might follow one corridor until it ends, return to the last junction, and try the next one.
    **Depth-first search** does this on any graph. It goes as deep as it can before **backtracking**.`,O(e=>{let t=[],n=[],r=i=>{t.push(i),n.push(i),e(F(pr,mr,{c:{g:t.filter(e=>!n.includes(e)),v:n,o:[i]},ec:{o:n.slice(1).map((e,t)=>`${n[t]}-${e}`)}}),A(`Path`,n.join(`→`),`Visited`,t.length));for(let e of hr(i))t.includes(e)||r(e);n.pop(),n.length&&e(F(pr,mr,{c:{g:t.filter(e=>!n.includes(e)),v:n},ec:{v:n.slice(1).map((e,t)=>`${n[t]}-${e}`)}}),A(`Path`,n.join(`→`),`Visited`,t.length))};r(`A`)})),I(`Five lines of recursion`,`The code`,`Technique`,`
    Mark the node, then call yourself on each unseen neighbour. The call stack remembers the way back.
    ? On very deep graphs recursion can overflow. Use your own stack and a loop instead.`,D(F(pr,mr,{c:{v:[`A`,`B`,`D`],o:[`E`]},ec:{o:[`A-B`,`B-D`,`D-E`]}}),k(-130,140,Yt([`A`,`B`,`D`,`E`],{c:{o:[3]},name:`call stack`})),j(`DFS`,`def dfs(n):
  seen.add(n)
  for m in neighbours(n):
    if m not in seen:
      dfs(m)`,4))),I(`Case: count the islands`,`Islands`,`Case`,`
    1 is land, 0 is water. How many islands are there?
    Scan the grid. When you hit unvisited land, count one island and use DFS to visit all the land connected to it. That is a **flood fill**. Each group is a **connected component**.`,O(e=>{let t=xr.map(e=>e.map(()=>0)),n=0,r=[`g`,`v`,`y`,`o`],i=()=>e(qt(xr.map(e=>e.map(e=>e||``)),{c:(e,n)=>t[e][n]?r[t[e][n]-1]:xr[e][n]?`b`:`w`}),A(`+Islands`,n)),a=(e,r)=>{xr[e]?.[r]&&!t[e][r]&&(t[e][r]=n,a(e+1,r),a(e,r+1),a(e-1,r),a(e,r-1))};i();for(let e=0;e<5;e++)for(let r=0;r<5;r++)xr[e][r]&&!t[e][r]&&(n++,a(e,r),i())})),I(`Going in circles`,`Cycles`,`Technique`,`
    In a directed graph, how do you detect a loop? Give each node one of three states: new, **in progress**, or finished.
    If you meet a node that is still in progress, you have walked back into your own path. That is a cycle.
    !! Meeting a **finished** node is fine. Two routes to one place is not a loop.`,O(e=>{let t={A:[0,0],B:[130,75],C:[260,150],D:[130,225]},n=[`A>B`,`B>C`,`C>D`,`D>B`];[`A`,`B`,`C`,`D`].forEach((r,i,a)=>e(F(t,n,{c:{v:a.slice(0,i+1),o:[a[i]]},ec:{o:n.slice(0,i)}}),A(`In progress`,a.slice(0,i+1).join(` `)))),e(F(t,n,{c:{v:[`A`],r:[`B`,`C`,`D`]},ec:{r:[`B>C`,`C>D`,`D>B`]}}),A(`-Cycle`,`B→C→D→B`))})),I(`Deep or wide?`,`Recap`,`Recap`,`
    Both cost \`O(V + E)\`. Choose by what the question asks.
    - **DFS**: does a path exist, count groups, find cycles, order tasks.
    - **BFS**: fewest steps, nearest match.
    - DFS remembers one **path**; BFS remembers a whole **ring**.
    - Both need a seen set on any graph with loops.`,D(F(pr,mr,{c:{v:[`A`,`B`,`D`,`E`,`F`]},ec:{o:[`A-B`,`B-D`,`D-E`,`E-F`]}}),A(`DFS to F`,`4 edges`,`BFS to F`,`3 edges`)))]),Cr={math:[0,0],code:[0,170],stats:[150,30],dsa:[150,170],ml:[310,70],job:[440,150]},wr=[`math>stats`,`math>dsa`,`code>dsa`,`stats>ml`,`dsa>ml`,`ml>job`],Tr=L(`topological-sort`,`Topological Sort`,`Line up tasks so nothing starts before it is ready.`,9,`Intermediate`,[`Model dependencies as a directed graph`,`Count what each task is waiting for`,`Run Kahn’s algorithm`,`Detect an impossible plan`],[I(`Which course first?`,`The problem`,`Problem`,`
    You need maths before statistics, and statistics before machine learning. In what order should you take everything?
    Draw an arrow from each course to the ones that need it. A valid order never goes against an arrow. That is a **topological order**.`,D(F(Cr,wr),A(`Courses`,6,`Rules`,6))),I(`Count what each one waits for`,`In-degree`,`Idea`,`
    The number of arrows pointing **into** a node is its **in-degree**. Here it means how many courses must come first.
    ! Anything with in-degree 0 is ready right now.`,D(F(Cr,wr,{c:{g:[`math`,`code`]},tag:{math:0,code:0,stats:1,dsa:2,ml:2,job:1}}),A(`+Ready`,`math, code`))),I(`Take one, unlock others`,`Kahn`,`Solution`,`
    Take any ready course. Cross out its outgoing arrows, which lowers the in-degree of its neighbours. Any that reach 0 become ready.
    This is **Kahn’s algorithm**. It handles every node and edge once: \`O(V + E)\`.`,O(e=>{let t=Object.fromEntries(Object.keys(Cr).map(e=>[e,wr.filter(t=>t.endsWith(`>`+e)).length])),n=Object.keys(Cr).filter(e=>!t[e]),r=[];for(;n.length;){let i=n.shift();r.push(i);let a=wr.filter(e=>e.startsWith(i+`>`));a.forEach(e=>{let r=e.split(`>`)[1];--t[r]||n.push(r)}),e(F(Cr,wr,{c:{x:r,v:n,o:[i]},ec:{x:wr.filter(e=>r.includes(e.split(`>`)[0])),o:a},tag:Object.fromEntries(Object.entries(t).filter(([e])=>!r.includes(e)))}),A(`+Order`,r.join(` `),`Ready`,n.join(` `)||`–`))}})),I(`When the plan is impossible`,`Cycle`,`Pitfall`,`
    If A needs B, B needs C, and C needs A, nobody can start. No node has in-degree 0, and the algorithm stops early.
    !! If the output has fewer nodes than the graph, there is a **cycle**. This check is how build tools report circular dependencies.`,D(F({A:[0,0],B:[170,0],C:[85,130]},[`B>A`,`C>B`,`A>C`],{c:{r:[`A`,`B`,`C`]},ec:{r:[`B>A`,`C>B`,`A>C`]},tag:{A:1,B:1}}),A(`-Ready`,`nothing`,`Output`,`0 of 3`))),I(`Anything with prerequisites`,`Recap`,`Recap`,`
    Package installs, build systems and spreadsheet formulas all rely on this.
    - Works only on a **directed graph with no cycles**, called a DAG.
    - Start from **in-degree 0** and peel nodes off.
    - There can be several valid orders.
    - DFS works too: reverse the order in which nodes **finish**.`,D(N([`math`,`code`,`stats`,`dsa`,`ml`,`job`],{c:{g:M(0,6)}}),A(`+Valid order`,`6 of 6`)))]),Er={A:[0,90],B:[150,0],C:[150,190],D:[310,20],E:[310,200],F:[450,110]},Dr=[`A-B:4`,`A-C:1`,`B-C:2`,`B-D:5`,`C-E:8`,`D-E:2`,`D-F:6`,`E-F:3`],Or=(e,t)=>+Dr.find(n=>n.startsWith(`${e}-${t}`)||n.startsWith(`${t}-${e}`)).split(`:`)[1],kr=O(e=>{let t=Object.fromEntries(Object.keys(Er).map(e=>[e,e===`A`?0:1/0])),n={},r=[],i=()=>Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t===1/0?`∞`:t]));for(e(F(Er,Dr,{c:{v:[`A`]},tag:i()}),A(`Settled`,0));r.length<6;){let a=Object.keys(t).filter(e=>!r.includes(e)).sort((e,n)=>t[e]-t[n])[0],o=[];r.push(a);for(let e of hr(a,Dr))!r.includes(e)&&t[a]+Or(a,e)<t[e]&&(t[e]=t[a]+Or(a,e),n[e]=a,o.push(e));e(F(Er,Dr,{c:{g:r,v:Object.keys(t).filter(e=>!r.includes(e)&&t[e]<1/0),o:[a]},ec:{o:o.map(e=>`${a}-${e}`)},tag:i()}),A(`Settled`,r.length,`Took`,a,`Improved`,o.join(` `)||`–`),j(`Dijkstra`,`n = closest unsettled
for m, w in edges(n):
  if dist[n] + w < dist[m]:
    dist[m] = dist[n] + w`,o.length?[2,3]:0))}let a=[`F`];for(;n[a[0]];)a.unshift(n[a[0]]);e(F(Er,Dr,{c:{g:a},ec:{g:a.slice(1).map((e,t)=>`${a[t]}-${e}`)},tag:i()}),A(`+Best route`,a.join(`→`),`Cost`,t.F),j(`Dijkstra`,`follow parents back from F`))}),Ar=L(`dijkstra`,`Dijkstra’s Algorithm`,`The cheapest route when every road has a different cost.`,12,`Advanced`,[`See why BFS fails with weights`,`Relax an edge to improve a distance`,`Settle the closest node first`,`Know why negative edges break it`],[I(`Fewest roads is not fastest`,`The problem`,`Problem`,`
    The numbers are minutes. Going straight from A to B takes 4. Going through C takes 1 + 2 = 3.
    BFS counts edges, so it prefers the slower direct road. We need to compare total **cost**.`,O(e=>{e(F(Er,Dr,{c:{r:[`A`,`B`]},ec:{r:[`A-B`]}}),A(`Roads`,1,`-Minutes`,4)),e(F(Er,Dr,{c:{g:[`A`,`C`,`B`]},ec:{g:[`A-C`,`B-C`]}}),A(`Roads`,2,`+Minutes`,3))})),I(`Improve your estimates`,`Relax`,`Idea`,`
    Give every node a best-known distance: 0 for the start, infinity for the rest.
    Then look at an edge and ask: is it cheaper to reach this neighbour through me? If so, lower its number. This is called **relaxing** an edge.`,O(e=>{e(F(Er,Dr,{c:{o:[`C`],g:[`A`],v:[`B`]},tag:{A:0,B:4,C:1}}),A(`B costs`,4)),e(F(Er,Dr,{c:{o:[`C`],g:[`A`,`B`]},ec:{o:[`B-C`]},tag:{A:0,B:3,C:1}}),A(`+B costs`,3),j(`Relax C–B`,`dist[C] + 2 < dist[B]
1 + 2 < 4   yes
dist[B] = 3`,2))})),I(`Always settle the closest`,`Algorithm`,`Solution`,`
    Pick the unsettled node with the smallest distance. That distance is final. Relax its edges, then repeat.
    **Dijkstra’s algorithm** uses a priority queue to find the closest node quickly. With a binary heap it costs \`O((V + E) log V)\`.`,kr),I(`Why the closest is final`,`Why it works`,`Insight`,`
    Say B is the closest unsettled node, at 3. Could a detour reach it for less? Any detour must first leave through some other unsettled node, and all of those already cost at least 3.
    ! With no negative costs, a path can only get longer. So the closest one cannot be beaten.`,[kr[3]]),I(`Negative roads`,`Negative edges`,`Pitfall`,"\n    If an edge can **lower** the total, such as a refund, a detour could beat a node you already settled.\n    !! Dijkstra gives wrong answers with negative edges. Use **Bellman–Ford**, which relaxes every edge `V - 1` times: `O(V × E)`.",D(F({A:[0,60],B:[180,0],C:[180,140]},[`A>B:2`,`A>C:5`,`C>B:-4`],{c:{r:[`B`]},ec:{r:[`A>C`,`C>B`]},tag:{A:0,B:2}}),A(`-Dijkstra says`,2,`+Really`,1))),I(`Map apps start here`,`Recap`,`Recap`,`
    It is BFS with a priority queue instead of a plain queue.
    - **Relax** edges to lower estimates.
    - Settle the **closest** node first, using a heap.
    - Works only with **non-negative** costs.
    - **A*** adds a guess of the remaining distance to explore fewer nodes.`,kr.slice(-1))]),jr={1:[0,0],2:[120,0],3:[240,0],4:[360,0],5:[480,0]},Mr=L(`union-find`,`Union-Find`,`Keep track of groups while they keep merging.`,9,`Advanced`,[`Represent each group by a root`,`Merge two groups in one step`,`Flatten paths as you go`,`Detect a redundant connection`],[I(`Are these two connected yet?`,`The problem`,`Problem`,`
    Computers are being cabled together one by one. After each cable you ask: can 1 reach 3?
    Running a search after every cable would be \`O(V + E)\` each time. We do not need the route, only whether they are in the **same group**.`,O(e=>[[],[`1-2`],[`1-2`,`3-4`],[`1-2`,`3-4`,`2-3`]].forEach(t=>e(F(jr,t,{c:t.length===3?{g:[`1`,`2`,`3`,`4`]}:{},ec:{g:t},still:!0}),A(`Cables`,t.length,`Groups`,5-t.length,t.length===3?`+1 reaches 3?`:`1 reaches 3?`,t.length===3?`yes`:`no`))))),I(`Every group has a leader`,`Leaders`,`Idea`,`
    Each item points to a parent. Follow the parents up and you reach the group’s **root**, its leader.
    Two items are in the same group when they have the same root. That is the **find** operation.`,D(F({1:[80,0],2:[0,120],4:[160,120],3:[340,0],5:[340,120]},[`2>1`,`4>1`,`5>3`],{c:{y:[`1`,`3`]}}),A(`Groups`,2),j(`Find`,`while parent[x] != x:
  x = parent[x]
return x`))),I(`Merge by pointing one root at another`,`Union`,`Technique`,`
    To join two groups, find both roots and make one point to the other. One change merges everything.
    Attach the **smaller** tree under the larger one, so trees stay short. This is **union by size**.`,O(e=>{let t={1:[80,0],2:[0,120],4:[160,120],3:[290,120],5:[290,240]};e(F({...t,3:[340,0],5:[340,120]},[`2>1`,`4>1`,`5>3`],{c:{y:[`1`,`3`]}}),A(`Groups`,2,`Join`,`4 and 5`)),e(F(t,[`2>1`,`4>1`,`5>3`,`3>1`],{c:{g:[`1`],o:[`3`]},ec:{o:[`3>1`]}}),A(`+Groups`,1,`Pointers changed`,1))})),I(`Flatten the path`,`Compression`,`Insight`,`
    After walking up a long chain to find the root, point everyone you passed straight at it. The next search is one hop.
    This is **path compression**. Together with union by size, each operation takes almost constant time, even for enormous inputs.`,O(e=>{e(F({1:[0,0],2:[80,100],3:[160,200],4:[240,300]},[`2>1`,`3>2`,`4>3`],{c:{o:[`4`],y:[`1`]},ec:{o:[`2>1`,`3>2`,`4>3`]}}),A(`Find`,4,`-Hops`,3)),e(F({1:[120,0],2:[0,130],3:[120,130],4:[240,130]},[`2>1`,`3>1`,`4>1`],{c:{y:[`1`],g:[`2`,`3`,`4`]}}),A(`Find`,4,`+Hops`,1))})),I(`Case: the cable you do not need`,`Extra edge`,`Case`,`
    If both ends of a new cable already have the same root, they were connected before. The cable adds a loop and can be removed.
    That gives you **cycle detection** in an undirected graph, one edge at a time.`,O(e=>{let t={1:[0,0],2:[170,0],3:[170,140],4:[0,140]},n=[`1-2`,`2-3`,`3-4`,`1-4`];n.forEach((r,i)=>e(F(t,n.slice(0,i+1),{c:i===3?{r:[`1`,`4`]}:{g:r.split(`-`)},ec:{[i===3?`r`:`g`]:[r]}}),A(`Cable`,r,i===3?`-Same root?`:`Same root?`,i===3?`yes, skip`:`no, join`)))})),I(`Groups that only grow`,`Recap`,`Recap`,`
    Also called a **disjoint set**. It merges groups but cannot easily split them.
    - **Find** follows parents to the root.
    - **Union** links one root to another.
    - Size plus **path compression** makes both nearly \`O(1)\`.
    - Use it for connectivity, grouping and spanning trees.`,D(F({1:[120,0],2:[0,130],3:[120,130],4:[240,130]},[`2>1`,`3>1`,`4>1`],{c:{g:[`1`]}}),j(`Union-find`,`def find(x):
  if p[x] != x:
    p[x] = find(p[x])
  return p[x]`,2)))]),Nr=O(e=>{let t=Object.fromEntries(Object.keys(Er).map(e=>[e,e])),n=e=>t[e]===e?e:n(t[e]),r=[],i=[],a=0;for(let o of[...Dr].sort((e,t)=>+e.split(`:`)[1]-t.split(`:`)[1])){if(r.length===5)break;let[s,c]=o.split(`:`),[l,u]=s.split(`-`),d=n(l)!==n(u);d?(t[n(l)]=n(u),r.push(s),a+=+c):i.push(s),e(F(Er,Dr,{c:{g:r.flatMap(e=>e.split(`-`))},ec:{g:r,x:i,[d?`o`:`r`]:[s]},still:!0}),A(`Edge`,`${s} (${c})`,d?`+Decision`:`-Decision`,d?`take`:`skip: loop`,`Cost`,a))}e(F(Er,Dr,{c:{g:Object.keys(Er)},ec:{g:r,x:Dr.map(e=>e.split(`:`)[0]).filter(e=>!r.includes(e))},still:!0}),A(`Edges`,r.length,`+Total cost`,a))}),Pr=O(e=>{let t=[`A`],n=[],r=0;for(e(F(Er,Dr,{c:{g:t}}),A(`Connected`,1,`Cost`,0));t.length<6;){let[i,a]=Dr.map(e=>e.split(`:`)).filter(([e])=>e.split(`-`).filter(e=>t.includes(e)).length===1).sort((e,t)=>+e[1]-t[1])[0];t.push(i.split(`-`).find(e=>!t.includes(e))),n.push(i),r+=+a,e(F(Er,Dr,{c:{g:t,o:[t[t.length-1]]},ec:{g:n,o:[i]},still:!0}),A(`Connected`,t.length,`Added`,`${i} (${a})`,`+Cost`,r))}}),Fr=[_r,br,Sr,Tr,Ar,Mr,L(`spanning-trees`,`Minimum Spanning Tree`,`Connect everything using the least possible cable.`,9,`Advanced`,[`Define a spanning tree`,`Run Kruskal with union-find`,`Run Prim with a heap`,`Know how it differs from shortest paths`],[I(`Wire up six towns`,`The problem`,`Problem`,`
    Each number is the cost of laying a cable. Every town must be reachable, and you want the smallest total bill.
    Any loop wastes money, since you could drop one of its cables. So the answer is a tree that touches every node: a **minimum spanning tree**.`,D(F(Er,Dr),A(`Towns`,6,`All cables`,31,`Needed`,`5 edges`))),I(`Cheapest first: Kruskal`,`Kruskal`,`Solution`,`
    Sort the edges from cheapest to most expensive. Take each one unless it would form a loop.
    **Union-find** answers the loop question almost instantly, so sorting dominates: \`O(E log E)\`.`,Nr),I(`Grow from one town: Prim`,`Prim`,`Solution`,`
    Start anywhere. Repeatedly add the cheapest edge that connects a new town to the group you have.
    A **heap** keeps the candidate edges in order. The code looks a lot like Dijkstra’s, but the heap compares single edges, not total distances.`,Pr),I(`Why greedy is right here`,`Why it works`,`Insight`,`
    Split the towns into any two groups. Some cable must cross between them, and the cheapest one that crosses is always safe to take.
    ! This is the **cut property**. If a solution used a pricier crossing, you could swap in the cheaper one and pay less.`,D(F(Er,Dr,{c:{g:[`A`,`B`,`C`],v:[`D`,`E`,`F`]},ec:{o:[`B-D`],r:[`C-E`]}}),A(`+Cheapest crossing`,5,`Other crossing`,8))),I(`Cheap network, not fast routes`,`Recap`,`Recap`,`
    A spanning tree minimises the **total**. It does not promise the shortest route between any two towns.
    - Always has exactly \`V - 1\` edges.
    - **Kruskal**: sort edges, skip loops.
    - **Prim**: grow one group using a heap.
    - Both are greedy, and the **cut property** proves them right.`,Nr.slice(-1))])],Ir=[`{}`,`a`,`{}`,`ab`,`a`,`b`,`{}`],Lr=L(`subsets`,`Subsets & Permutations`,`Generate every possibility without missing or repeating any.`,10,`Intermediate`,[`Model choices as a decision tree`,`Choose, explore, un-choose`,`Count how many results to expect`,`Cut branches that cannot work`],[I(`Every possible pizza`,`The problem`,`Problem`,`
    With toppings a, b and c, how many different pizzas can you make? Each topping is either on or off, so 2 × 2 × 2 = 8.
    You cannot write one nested loop per topping when the number of toppings can vary. We need something that adapts.`,D(N([`–`,`a`,`b`,`c`,`ab`,`ac`,`bc`,`abc`],{c:{v:M(0,8)},idx:!1}),A(`Toppings`,3,`Pizzas`,8))),I(`One question per level`,`Decision tree`,`Idea`,`
    Take the toppings one at a time and ask: include it, or leave it out? Each question splits the path in two.
    This is a **decision tree**. Every leaf is one complete set of choices, and every set appears exactly once.`,O(e=>[1,3,7].forEach((t,n)=>e(P(Ir.map((e,n)=>n<t?e:null),{gap:72,c:{[n===2?`g`:`o`]:M(t===1?0:(t-1)/2,t)}}),A(`Decided`,[`nothing`,`a`,`a and b`][n],`Paths`,2**n))))),I(`Choose, explore, un-choose`,`Backtrack`,`Technique`,`
    Walk the tree depth-first with one shared list. Add an item, explore everything that follows, then remove it and explore the other branch.
    ! Undoing your last move before trying the next one is **backtracking**. One list serves every path.`,O(e=>{let t=`def go(i):
  if i == n: save(path); return
  path.add(a[i])
  go(i + 1)
  path.remove()
  go(i + 1)`,n=[],r=[`a`,`b`],i=(a,o,s)=>{let c=o===2;e(P(Ir,{gap:72,c:{g:[...n],o:[a]}}),A(`Path`,s.join(` `)||`empty`,`+Saved`,n.filter(e=>e>2).length+ +!!c),j(`Subsets`,t,c?1:2)),n.push(a),c||(i(2*a+1,o+1,[...s,r[o]]),e(P(Ir,{gap:72,c:{g:[...n],y:[a]}}),A(`Path`,s.join(` `)||`empty`,`+Saved`,n.filter(e=>e>2).length),j(`Subsets`,t,4)),i(2*a+2,o+1,s))};i(0,0,[])})),I(`When order matters`,`Permutations`,`Technique`,'\n    For race results, "a then b" is different from "b then a". Now each level asks: who comes next, out of those not used yet?\n    A **permutation** of `n` items has `n` first choices, then `n - 1`, and so on. That is `n!` results: 6 for three items, 3.6 million for ten.',O(e=>[`a b c`,`a c b`,`b a c`,`b c a`,`c a b`,`c b a`].forEach((t,n)=>e(N(t.split(` `),{track:!0,c:{o:[0,1,2]},idx:!1}),A(`+Found`,`${n+1} of 6`))))),I(`Stop early: pruning`,`Pruning`,`Insight`,`
    Find subsets of 5, 4 and 3 that total 7. Once a path reaches 9, no positive number can bring it back down, so skip everything below it.
    **Pruning** does not change the worst case, but it can turn minutes into milliseconds.`,O(e=>{let t=[0,5,0,9,5,4,0,null,null,8,5,7,4,3,0];e(P(t,{gap:46,c:{r:[3]}}),A(`Target`,7,`-Over`,`5 + 4 = 9`)),e(P(t,{gap:46,c:{r:[3,9],g:[2,5,11],x:[4,10]},hot:[2,5,11]}),A(`Target`,7,`+Found`,`4 + 3`))})),I(`Search with an undo button`,`Recap`,`Recap`,`
    Any time a problem says "all possible", sketch the decision tree first.
    - **Choose, explore, un-choose.**
    - Subsets: \`2ⁿ\` results. Permutations: \`n!\`.
    - **Copy** the path when you save it, because it keeps changing.
    - **Prune** as soon as a path cannot succeed.`,D(P(Ir,{gap:72,c:{g:[3,4,5,6]}}),A(`n = 10`,`1,024 subsets`,`n = 20`,`1,048,576`)))]),Rr=O(e=>{let t=[],n=0,r=0,i=(e,n)=>t.findIndex((t,r)=>t===n||Math.abs(t-n)===e-r),a=(i,a,o,s)=>e(qt(M(0,4).map(e=>M(0,4).map(n=>t[e]===n||e===i&&n===a?`Q`:null)),{c:(e,n)=>e===i&&n===a?o>=0?`r`:`g`:t[e]===n?e===o?`r`:`v`:i<0||(e+n)%2?`w`:void 0,rh:M(0,4),ch:M(0,4)}),A(`Tries`,n,`Backtracks`,r,o>=0?`-Square`:`+Square`,s)),o=e=>{if(e===4)return a(-1,-1,-1,`solved`),!0;for(let s=0;s<4;s++){n++;let c=i(e,s);if(a(e,s,c,c<0?`safe`:`attacked`),c<0){if(t.push(s),o(e+1))return!0;t.pop(),r++}}return!1};o(0)}).map(e=>({...e,items:e.items.map(e=>({...e,c:e.t===``?`w`:e.c}))})),zr=L(`n-queens`,`N-Queens`,`The classic puzzle where every move limits the next.`,10,`Advanced`,[`Place pieces one row at a time`,`Backtrack when stuck`,`Check conflicts in O(1)`,`Reuse the template for Sudoku`],[I(`Four queens, no fighting`,`The puzzle`,`Problem`,`
    Place 4 queens on a 4 × 4 board so that none attacks another. A queen attacks along her row, her column and both diagonals.
    There are 1,820 ways to pick 4 squares out of 16. For a normal 8 × 8 board there are over 4 billion.`,D(qt(M(0,4).map(e=>M(0,4).map(t=>e===1&&t===1?`Q`:null)),{c:(e,t)=>e===1&&t===1?`v`:e===1||t===1||e===t||e+t===2?`r`:`w`}),A(`Squares attacked`,11,`Safe squares`,4))),I(`One queen per row`,`By row`,`Insight`,`
    Two queens can never share a row, so every row holds exactly one. Instead of choosing squares, choose a **column for each row**.
    That leaves 4 × 4 × 4 × 4 = 256 combinations, before any other check.
    ! Pick a representation in which bad answers cannot even be written down.`,O(e=>M(0,4).forEach(t=>e(qt(M(0,4).map(e=>M(0,4).map(n=>e===0&&n===t?`Q`:null)),{c:(e,n)=>e===0?n===t?`v`:`y`:`w`,rh:M(0,4),ch:M(0,4)}),A(`Row`,0,`Column`,t))))),I(`Try, fail, step back`,`Backtrack`,`Solution`,`
    Place a queen in the first safe column, then move to the next row. If a row has no safe square, the mistake was earlier.
    Go back one row, move that queen along, and continue. The computer is patient enough to try everything that still has a chance.`,Rr),I(`Check conflicts instantly`,`Fast checks`,`Technique`,"\n    Comparing with every earlier queen works, but there is a neater way. On one diagonal, `row - col` is the same for every square. On the other, `row + col` is the same.\n    Keep three **sets**: used columns, used differences and used sums. Each check is then three lookups.",O(e=>{e(qt(M(0,4).map(e=>M(0,4).map(t=>e-t)),{c:(e,t)=>e===t?`g`:`b`}),A(`row − col`,`same on ↘ diagonal`)),e(qt(M(0,4).map(e=>M(0,4).map(t=>e+t)),{c:(e,t)=>e+t===3?`o`:`b`}),A(`row + col`,`same on ↙ diagonal`))})),I(`One template, many puzzles`,`Recap`,`Recap`,`
    Sudoku, crosswords and timetables all use the same skeleton.
    - Pick the next **empty slot**.
    - Try each option that breaks **no rule**.
    - Recurse. If it fails, **undo** and try the next.
    - Good representation and early checks matter more than clever code.`,[{...Rr[Rr.length-1],panel:j(`Template`,`def solve(slot):
  if done: return True
  for option in options:
    if safe(option):
      place(option)
      if solve(slot+1): return True
      undo(option)
  return False`).panel}])]),Br=[[`A`,0,6],[`B`,1,3],[`C`,2,5],[`D`,3,7],[`E`,5,8],[`F`,7,9]],Vr=(e,t=Br)=>qt(t.map(([e,t,n])=>M(0,9).map(r=>r===t?e:r>t&&r<n?` `:null)),{c:(n,r)=>r>=t[n][1]&&r<t[n][2]?e(n):`w`,ch:M(0,9),id:`iv`}),Hr=[...Br].sort((e,t)=>e[2]-t[2]),Ur=[Lr,zr,L(`greedy`,`Greedy & Intervals`,`Take the best-looking option now, and know when that is safe.`,11,`Intermediate`,[`Define a greedy choice`,`Schedule the most meetings`,`Merge overlapping ranges`,`Find a counterexample when greedy fails`],[I(`One room, six meetings`,`The problem`,`Problem`,`
    Each row is a meeting request, drawn along the hours it needs. Only one meeting can use the room at a time. How many can you fit?
    Trying every combination means \`2ⁿ\` sets. A **greedy algorithm** instead makes one choice at a time and never goes back.`,D(Vr(()=>`b`),A(`Requests`,6,`Room`,1))),I(`Plausible rules that fail`,`Bad rules`,`Pitfall`,`
    Earliest start first? Meeting A starts first but blocks the room for hours, so you fit just 2.
    Shortest first? A short meeting can sit across the boundary between two longer ones and knock both out.
    !! Greedy rules often sound right. Try to break a rule with a small example before trusting it.`,O(e=>{e(Vr(e=>e===0?`o`:`b`),A(`Rule`,`earliest start`,`Picked`,`A`)),e(Vr(e=>e===0||e===5?`g`:`r`),A(`Rule`,`earliest start`,`-Meetings`,2))})),I(`Earliest finish wins`,`Earliest end`,`Solution`,`
    Sort by **finishing time**. Take the first meeting, skip everything that overlaps it, take the next one that fits, and so on.
    Here that gives B, D and F: three meetings. Sorting dominates the cost, at \`O(n log n)\`.`,O(e=>{let t=0,n=[],r=[];Hr.forEach(([i,a,o],s)=>{let c=a>=t;c?(n.push(s),t=o):r.push(s),e(Vr(e=>n.includes(e)?`g`:r.includes(e)?`x`:`b`,Hr),A(`Meeting`,i,c?`+Fits?`:`-Fits?`,c?`yes`:`no`,`Room free at`,t),j(`Interval scheduling`,`sort by end time
for m in meetings:
  if m.start >= free_at:
    take m; free_at = m.end`,c?3:2))})})),I(`Why finishing early is safe`,`Why it works`,`Insight`,`
    Take any best schedule. Swap its first meeting for the one that finishes earliest of all. It still fits, because it ends no later, and the count is unchanged.
    ! So some best schedule starts with the greedy choice. Repeat the argument for the rest. This is an **exchange argument**.`,D(Vr(e=>Hr[e][0]===`B`?`g`:Hr[e][0]===`C`?`o`:`x`,Hr),A(`Swap`,`C → B`,`+Still fits`,`yes`))),I(`Case: merge overlaps`,`Merge`,`Case`,`
    A calendar shows busy blocks that overlap. Combine them into clean ranges.
    Sort by **start** this time. If the next block starts before the current one ends, stretch the current one. Otherwise begin a new block.`,O(e=>{let t=[[`1`,0,3],[`2`,2,5],[`3`,6,8],[`4`,7,9]];e(Vr(()=>`b`,t),A(`Blocks`,4)),e(Vr(e=>e<2?`o`:`b`,t),A(`Overlap`,`2 < 3`)),e(Vr(()=>`g`,[[`1`,0,5],[`3`,6,8],[`4`,7,9]]),A(`Blocks`,3)),e(Vr(()=>`g`,[[`1`,0,5],[`3`,6,9]]),A(`+Blocks`,2))})),I(`When greedy lies`,`Counterexample`,`Pitfall`,`
    Make 6 with coins of 1, 3 and 4, using as few as possible. Greedy grabs the 4 and then needs 1 + 1: three coins. But 3 + 3 uses two.
    Taking the biggest coin ruins a better combination. When early choices affect later ones like this, you need **dynamic programming**.`,O(e=>{e(N([4,1,1],{bars:14,c:{r:[0,1,2]},idx:!1}),A(`Greedy`,`4 + 1 + 1`,`-Coins`,3)),e(N([3,3],{bars:14,c:{g:[0,1]},idx:!1}),A(`Best`,`3 + 3`,`+Coins`,2))})),I(`Simple, fast, and needs proof`,`Recap`,`Recap`,`
    Greedy code is short. The thinking goes into showing that it is correct.
    - Choose the best option now and **never undo** it.
    - Most meetings: sort by **end**. Merging: sort by **start**.
    - Justify it with an **exchange argument**.
    - If a small counterexample breaks it, try dynamic programming.`,D(Vr(e=>[`B`,`D`,`F`].includes(Hr[e][0])?`g`:`x`,Hr),A(`+Meetings`,3,`Cost`,`O(n log n)`)))])],Wr=[1,1,2,3,5,8,13],Gr=L(`memoization`,`Dynamic Programming`,`Solve each small problem once, and write the answer down.`,12,`Intermediate`,[`Spot repeated subproblems`,`Add a memo to plain recursion`,`Turn it into a bottom-up table`,`Shrink the memory you use`],[I(`How many ways up the stairs?`,`The problem`,`Problem`,`
    You can climb 1 or 2 steps at a time. How many different ways lead to step 6?
    Think about your **last move**. You arrived from step 5 or from step 4. So the ways to 6 are the ways to 5 plus the ways to 4.`,D(N(M(0,7),{bars:16,c:{g:[6],o:[4,5]},ptr:{"+2":4,"+1":5}}),A(`Goal`,`step 6`),j(`Last move`,`ways(6) = ways(5) + ways(4)`,0))),I(`The same question, again and again`,`Repeats`,`Pitfall`,`
    Written as recursion, it is short and painfully slow. \`ways(3)\` is worked out repeatedly, and so is everything below it.
    These are **overlapping subproblems**. The number of calls grows exponentially, although there are only 7 different questions.`,D(P([5,4,3,3,2,2,1,2,1],{c:{r:[2,3],o:[4,5,7]}}),A(`-w(3) solved`,`2 times`,`w(2) solved`,`3 times`))),I(`Write it down`,`Memoize`,`Solution`,`
    Before computing, check your notes. After computing, add to them. That is **memoization**: recursion plus a lookup table.
    ! Each distinct question is answered once, so exponential time becomes O(n).`,O(e=>{M(0,7).forEach(t=>e(N(Wr.map((e,n)=>n<=t?e:null),{c:{v:M(0,t),g:[t],o:t>1?[t-1,t-2]:[]},name:`memo`}),A(`Solved`,`${t+1} of 7`),j(`Top-down`,`def ways(n):
  if n <= 1: return 1
  if n in memo: return memo[n]
  memo[n] = ways(n-1) + ways(n-2)
  return memo[n]`,t<2?1:3)))})),I(`Fill the table from the bottom`,`Bottom-up`,`Technique`,`
    You already know the small answers come first, so skip the recursion. Start at step 0 and fill in the table with a loop.
    This is **tabulation**, or bottom-up. It gives the same answers with no call stack to overflow.`,O(e=>M(2,7).forEach(t=>e(N(Wr.map((e,n)=>n<=t?e:null),{c:{v:M(0,t),o:[t-1,t-2],g:[t]},name:`ways`}),A(`Step`,t,`+Ways`,Wr[t]),j(`Bottom-up`,`w[0] = w[1] = 1
for i in 2..n:
  w[i] = w[i-1] + w[i-2]`,2))))),I(`You only need the last two`,`Less memory`,`Insight`,`
    Each answer uses only the two before it. Older entries are never read again, so keep two variables instead of a whole table.
    ~ Memory goes from O(n) to O(1)`,O(e=>M(2,7).forEach(t=>e(N(Wr.map((e,n)=>n<=t?e:null),{c:{x:M(0,t-2),o:[t-2,t-1],g:[t]},ptr:{a:t-2,b:t-1}}),A(`a`,Wr[t-2],`b`,Wr[t-1],`+Next`,Wr[t]))))),I(`The four questions`,`Recap`,`Recap`,`
    **Dynamic programming** is careful recursion that never repeats itself. Ask the same things every time.
    - What is a **state**? Here, the step you stand on.
    - How does it depend on **smaller states**?
    - What are the **base cases**?
    - In what **order** should you fill it in?`,D(N(Wr,{c:{g:[6]}}),j(`Stairs`,`state: ways to reach i
rule:  w[i-1] + w[i-2]
base:  w[0] = w[1] = 1
order: 2, 3, … n`)))]),{d:Kr,from:qr}=(()=>{let e=[0],t=[0];for(let n=1;n<=6;n++){let r=[1,3,4].filter(e=>e<=n).map(t=>[e[n-t]+1,t]);r.sort((e,t)=>e[0]-t[0]),e.push(r[0][0]),t.push(r[0][1])}return{d:e,from:t}})(),Jr=L(`coin-change`,`Coin Change`,`The smallest number of coins, for any set of coins.`,9,`Intermediate`,[`Define the state as an amount`,`Try every last coin`,`Rebuild which coins were used`,`Handle amounts that are impossible`],[I(`Make 6 from 1, 3 and 4`,`The problem`,`Problem`,`
    You have as many of each coin as you like. What is the fewest you need for 6?
    Grabbing the largest coin first gives 4 + 1 + 1. That is three coins, and it is not the best answer.`,D(N([4,1,1],{bars:14,idx:!1,c:{r:[0,1,2]}}),A(`Amount`,6,`-Greedy`,`3 coins`))),I(`What was the last coin?`,`Last coin`,`Idea`,`
    Some coin went down last: a 1, a 3 or a 4. Before it, you had made 5, 3 or 2.
    If you knew the best answer for those amounts, you would pick the smallest and add one.
    ! Best answers are built from best answers to smaller amounts. This is called **optimal substructure**.`,D(F({6:[180,0],5:[0,130],3:[180,130],2:[360,130]},[`5>6:+1`,`3>6:+3`,`2>6:+4`],{c:{o:[`6`]}}),j(`Rule`,`best(6) = 1 + min(
  best(5), best(3), best(2))`,[0,1]))),I(`Fill in every amount`,`The table`,`Solution`,"\n    Start with `best[0] = 0`. For each amount, try every coin that fits and keep the smallest result.\n    The cost is `O(amount × coins)`. The highlighted cells are the ones each coin looks back to.",O(e=>M(1,7).forEach(t=>{let n=[1,3,4].filter(e=>e<=t).map(e=>t-e);e(N(Kr.map((e,n)=>n<=t?e:null),{c:{v:M(0,t),o:n,g:[t]},name:`fewest coins`}),A(`Amount`,t,`+Coins`,Kr[t]),j(`best[${t}]`,n.map(e=>`coin ${t-e}: 1 + best[${e}] = ${1+Kr[e]}`).join(`
`),n.indexOf(t-qr[t])))}))),I(`Which coins were they?`,`Trace back`,`Technique`,`
    The table tells you how many, not which. Also store the **last coin** used for each amount.
    Then walk back from 6: last coin 3, leaving 3. Last coin 3, leaving 0. Done.`,O(e=>{let t=6,n=[];for(;t;)e(N(qr,{c:{o:[t],v:M(0,t)},ptr:{at:t},name:`last coin`}),A(`Amount left`,t,`Coins`,n.join(` + `)||`–`)),n.push(qr[t]),t-=qr[t];e(N(qr,{c:{g:[0,3,6]},ptr:{at:0},name:`last coin`}),A(`Amount left`,0,`+Coins`,n.join(` + `)))})),I(`Amounts you cannot make`,`Impossible`,`Pitfall`,`
    With only 3s and 5s, you cannot make 4 or 7. Start every cell at **infinity**, meaning "not possible yet", and only 0 at zero.
    !! Check for infinity at the end and report it clearly. In some languages, adding 1 to the largest integer overflows to a negative number.`,D(N([0,`∞`,`∞`,1,`∞`,1,2,`∞`,2],{c:{r:[1,2,4,7],g:[0,3,5,6,8]},name:`coins 3 and 5`}),A(`-Impossible`,`1 2 4 7`))),I(`Try every last step`,`Recap`,`Recap`,`
    "Fewest", "most" and "how many ways" questions with reusable pieces often look like this.
    - State: the **amount** still to make.
    - Rule: 1 + the best over every **last coin**.
    - Store choices if you need the actual **solution**.
    - Use infinity for **impossible** states.`,D(N(Kr,{c:{g:[6]},name:`fewest coins`}),j(`Coin change`,`best = [0] + [inf] * amount
for a in 1..amount:
  for c in coins:
    if c <= a:
      best[a] = min(best[a],
                1 + best[a-c])`)))]),Yr=[[`map`,1,1],[`tent`,3,4],[`stove`,4,5],[`rope`,2,3]],Xr=[M(0,7).map(()=>0)];Yr.forEach(([,e,t],n)=>Xr.push(M(0,7).map(r=>Math.max(Xr[n][r],r>=e?Xr[n][r-e]+t:0))));var Zr=[`none`,...Yr.map(([e,t,n])=>`${e} ${t}kg/${n}`)],Qr=(e,t,n)=>qt(Xr.map((n,r)=>n.map((n,i)=>r<e||r===e&&i<=t?n:null)),{c:(e,t,r)=>n(e,t)??(r===null?`w`:`b`),rh:Zr.map(e=>e.split(` `)[0]),ch:M(0,7)}),$r=L(`knapsack`,`The Knapsack Problem`,`Pack the most value when you cannot take everything.`,11,`Advanced`,[`Build a two-dimensional state`,`Decide: take it or leave it`,`Read the chosen items from the table`,`Compress the table to one row`],[I(`A 6 kg backpack`,`The problem`,`Problem`,"\n    Each item has a weight and a value, and you can take each at most once. What is the most value that fits in 6 kg?\n    With `n` items there are `2ⁿ` possible bags. Taking the most valuable or the lightest first can miss the best combination.",D(N(Yr.map(e=>e[2]),{bars:16,idx:!1,c:{b:M(0,4)}}),A(`Limit`,`6 kg`),j(`Items`,`item   weight  value
`+Yr.map(([e,t,n])=>`${e.padEnd(7)}${t} kg    ${n}`).join(`
`)))),I(`Take it or leave it`,`Two choices`,`Idea`,`
    Look at the items one by one. For each, leave it and keep the same space, or take it and lose some space.
    So a question needs two facts: **which items** we have considered and **how much space** is left. That makes a two-dimensional table.`,D(F({now:[170,0],leave:[0,140],take:[340,140]},[`now>leave`,`now>take`],{c:{o:[`now`],v:[`leave`],g:[`take`]},ec:{v:[`now>leave`],g:[`now>take`]}}),j(`Rule`,`leave: best[i-1][c]
take:  best[i-1][c-w] + v
keep the larger`))),I(`Fill the table`,`The table`,`Solution`,`
    Rows add one item at a time. Columns are the capacity from 0 to 6. Every cell looks only at the row above: straight up, or up and back by the item’s weight.
    The last cell holds the answer. The cost is \`O(n × capacity)\`.`,O(e=>M(1,5).forEach(t=>M(0,7).filter(e=>t>2||e===6||e===3).forEach(n=>{let[r,i,a]=Yr[t-1],o=n>=i,s=o?Xr[t-1][n-i]+a:0,c=s>Xr[t-1][n];e(Qr(t,n,(e,r)=>e===t&&r===n?`g`:e===t-1&&(r===n||o&&r===n-i)?`o`:void 0),A(`Item`,`${r} ${i} kg`,`Capacity`,n,`+Best`,Xr[t][n]),j(`This cell`,`leave: ${Xr[t-1][n]}\ntake:  ${o?`${Xr[t-1][n-i]} + ${a} = ${s}`:`too heavy`}`,+!!c))})))),I(`What is in the bag?`,`Trace back`,`Technique`,`
    Start at the final cell. If it equals the cell above, the item was **left out**. If not, it was **taken**, so move back by its weight.
    Follow the trail to the top and you have the packing list.`,O(e=>{let t=6,n=[],r=[];for(let i=4;i>0;i--){r.push(`${i},${t}`);let a=Xr[i][t]!==Xr[i-1][t];a&&n.push(Yr[i-1][0]),e(Qr(9,9,(e,t)=>r.includes(`${e},${t}`)?e===i?a?`g`:`x`:`y`:void 0),A(`Item`,Yr[i-1][0],a?`+Taken?`:`Taken?`,a?`yes`:`no`,`Bag`,n.join(` `)||`–`)),a&&(t-=Yr[i-1][1])}})),I(`One row is enough`,`One row`,`Insight`,`
    Each row uses only the one above, so you can overwrite a single row.
    !! Go through the capacities from **high to low**. Going upwards would let an item build on a cell that already includes it, so you would take it twice.`,O(e=>{let t=[...Xr[3]];e(N([...t],{name:`before rope (2 kg, value 3)`}),A(`Direction`,`6 → 2`));for(let n=6;n>=2;n--){let r=t[n];t[n]=Xr[4][n],e(N([...t],{c:{g:[n],o:[n-2]},ptr:{c:n}}),A(`Capacity`,n,`Was`,r,`+Now`,t[n]))}})),I(`Limited budget, best mix`,`Recap`,`Recap`,`
    Budgets, ad slots and splitting an array into equal halves are all knapsacks.
    - State: items considered and **capacity left**.
    - Rule: the better of **take** and **leave**.
    - One row works if you go **high to low**.
    - The cost depends on the capacity’s value, so huge capacities are slow. This is called **pseudo-polynomial** time.`,D(Qr(9,9,(e,t)=>e===4&&t===6?`g`:void 0),A(`+Best value`,Xr[4][6],`Cells`,35)))]),ei=`CODE`.split(``),ti=`COVER`.split(``),ni=[M(0,6).map(()=>0)];ei.forEach((e,t)=>{let n=[0];ti.forEach((r,i)=>n.push(e===r?ni[t][i]+1:Math.max(ni[t][i+1],n[i]))),ni.push(n)});var ri=(e,t,n)=>qt(ni.map((n,r)=>n.map((n,i)=>r<e||r===e&&i<=t?n:null)),{c:(e,t,r)=>n(e,t)??(r===null?`w`:`b`),rh:[`–`,...ei],ch:[`–`,...ti]}),ii=[Gr,Jr,$r,L(`lcs`,`Comparing Sequences`,`The idea behind diff tools and spell checkers.`,11,`Advanced`,[`Define a subsequence`,`Compare prefixes in a grid`,`Recover the shared letters`,`Extend the grid to edit distance`],[I(`What do two versions share?`,`The problem`,`Problem`,`
    Compare CODE with COVER. Which letters appear in both, in the same order? You may skip letters, but not rearrange them.
    That is the **longest common subsequence**. Version control tools use the same idea on lines of text to show what changed.`,O(e=>{e(qt([ei.concat(``),ti],{id:`w`,c:(e,t,n)=>n?`b`:`w`}),A(`Words`,`CODE, COVER`)),e(qt([ei.concat(``),ti],{id:`w`,c:(e,t,n)=>n?[0,1,3].includes(t)?`g`:`b`:`w`}),A(`+Shared`,`C O E`,`Length`,3))})),I(`Compare the beginnings`,`Prefixes`,`Idea`,"\n    Let cell (i, j) be the answer for the first `i` letters of one word and the first `j` of the other.\n    If the two last letters **match**, extend the answer for both words without them. If not, drop one letter or the other and keep the better result.",D(ri(2,2,(e,t)=>e===2&&t===2?`g`:e===1&&t===1?`o`:void 0),j(`Rule`,`if x[i] == y[j]:
  diagonal + 1
else:
  max(up, left)`,[0,1]))),I(`Fill the grid`,`The grid`,`Solution`,`
    Row 0 and column 0 are zeros, because an empty word shares nothing. Then fill row by row.
    Every cell needs just three neighbours, so the cost is \`O(m × n)\`.`,O(e=>M(1,5).forEach(t=>M(1,6).filter(e=>t===1||t===4||e>=4||ei[t-1]===ti[e-1]).forEach(n=>{let r=ei[t-1]===ti[n-1];e(ri(t,n,(e,i)=>e===t&&i===n?r?`g`:`y`:(r?e===t-1&&i===n-1:e===t-1&&i===n||e===t&&i===n-1)?`o`:void 0),A(`Compare`,`${ei[t-1]} / ${ti[n-1]}`,r?`+Match?`:`Match?`,r?`yes`:`no`,`Length`,ni[t][n]))})))),I(`Follow the trail back`,`Trace back`,`Technique`,`
    Start at the bottom corner. On a match, record the letter and step **diagonally**. Otherwise step towards the larger neighbour.
    Read the recorded letters in reverse to get the shared sequence.`,O(e=>{let t=4,n=5,r=[],i=[],a=[];for(;t&&n;){i.push(`${t},${n}`);let o=ei[t-1]===ti[n-1];o&&(r.unshift(ei[t-1]),a.push(`${t},${n}`)),e(ri(9,9,(e,t)=>a.includes(`${e},${t}`)?`g`:i.includes(`${e},${t}`)?`o`:void 0),A(`At`,`${ei[t-1]} / ${ti[n-1]}`,`+Shared`,r.join(` `)||`–`)),o?(t--,n--):ni[t-1][n]>=ni[t][n-1]?t--:n--}})),I(`Case: did you mean…?`,`Edit distance`,`Case`,`
    How many single-letter edits turn CAT into CART? The same grid works with a different rule.
    A match is free. Otherwise it costs 1 plus the cheapest of **replace** (diagonal), **delete** (up) and **insert** (left). This is **edit distance**, and spell checkers use it to rank suggestions.`,D(qt([[0,1,2,3,4],[1,0,1,2,3],[2,1,0,1,2],[3,2,1,1,1]],{rh:[`–`,`C`,`A`,`T`],ch:[`–`,`C`,`A`,`R`,`T`],c:(e,t)=>[`0,0`,`1,1`,`2,2`,`3,4`].includes(`${e},${t}`)?`g`:e===2&&t===3?`o`:void 0}),A(`+Edits`,1,`Change`,`insert R`))),I(`Two words, one grid`,`Recap`,`Recap`,`
    When a problem compares two sequences, draw a grid with one along each side.
    - A cell answers the question for two **prefixes**.
    - It looks at the **diagonal**, up and left.
    - **Trace back** to recover the actual answer.
    - Same shape: diff tools, DNA matching, edit distance.`,D(ri(9,9,(e,t)=>[`1,1`,`2,2`,`4,4`].includes(`${e},${t}`)?`g`:void 0),A(`Length`,3,`Cost`,`O(m × n)`)))])],ai=(e,t,n,r)=>[Jt([`head`,...e,`tail`],{double:!0,track:!0,c:{w:[0,e.length+1],g:t?[e.indexOf(t)+1]:[]}}),k(250,-90,N([...e].sort(),{id:`mp`,track:!0,idx:!1,base:`v`,c:t?{o:[[...e].sort().indexOf(t)]}:{},name:`hash map`})),A(...n,...r?[`-Evicted`,r]:[])],oi=[L(`lru-cache`,`Build an LRU Cache`,`Combine two simple structures into one that does everything in O(1).`,12,`Advanced`,[`Turn requirements into operations`,`See why one structure is not enough`,`Pair a hash map with a linked list`,`Evict the least recently used item`],[I(`A shelf with three places`,`The problem`,`Problem`,"\n    Build a cache that holds at most 3 items. When it is full, throw out the one that has gone unused for longest. This is a **least recently used** (LRU) cache.\n    Both `get` and `put` must be `O(1)`. Browsers and databases use caches like this.",O(e=>[[`A`],[`B`,`A`],[`C`,`B`,`A`],[`D`,`C`,`B`]].forEach((t,n)=>e(N(t,{track:!0,idx:!1,c:{g:[0]},ptr:{newest:0,oldest:t.length-1}}),A(`Put`,`ABCD`[n],`Size`,`${t.length} / 3`,...n===3?[`-Evicted`,`A`]:[]))))),I(`Each structure alone falls short`,`One is not enough`,`Pitfall`,`
    A hash map finds any key instantly, but has no idea which was used last. A linked list keeps the order, but finding a key means walking through it.
    Look at the table. Each one’s weakness is the other’s strength.`,D(Xt(`m`,0,0,`hash
map`,`v`,120,60),Xt(`l`,190,110,`linked
list`,`b`,120,60),j(`Who can do what`,`              map    list
find key      O(1)   O(n)
know oldest   O(n)   O(1)
move to front  –     O(1)*
* given the node`))),I(`Let them help each other`,`Combine`,`Idea`,`
    Keep the items in a **doubly linked list**, newest at the front. Keep a **hash map** from each key to its node in that list.
    ! The map jumps straight to the node. The list moves or removes that node without walking.`,D(...ai([`C`,`B`,`A`],null,[`Size`,`3 / 3`]))),I(`Get: find, then move to front`,`Get`,`Technique`,`
    \`get(A)\`: the map gives you A’s node. Unlink it, which changes two neighbours, and insert it right after the head.
    A was the oldest item. Now it is the newest, and B is next in line to leave.`,O(e=>{e(...ai([`C`,`B`,`A`],`A`,[`Get`,`A`,`Oldest`,`A`])),e(...ai([`A`,`C`,`B`],`A`,[`Get`,`A`,`Oldest`,`B`]))})),I(`Put: add, and maybe evict`,`Put`,`Technique`,`
    \`put(D)\` on a full cache: remove the node just before the tail, delete its key from the map, then add D at the front.
    !! Each node must store its **key** as well as its value. Without it, you could not find the map entry to delete.`,O(e=>{e(...ai([`A`,`C`,`B`],`B`,[`Put`,`D`,`Size`,`3 / 3`])),e(...ai([`A`,`C`],null,[`Put`,`D`,`Size`,`2 / 3`],`B`)),e(...ai([`D`,`A`,`C`],`D`,[`Put`,`D`,`Size`,`3 / 3`],`B`))})),I(`Compose what you know`,`Recap`,`Recap`,"\n    Hard design questions are often two easy structures working together.\n    - List the **operations** and the speed each one needs.\n    - Find which structure is good at each.\n    - **Hash map + linked list** gives `O(1)` get, put and evict.\n    - In practice, Python’s `OrderedDict` and Java’s `LinkedHashMap` can do this for you.",D(...ai([`D`,`A`,`C`],null,[`Get`,`O(1)`,`Put`,`O(1)`,`Memory`,`O(capacity)`])))]),L(`choose-a-pattern`,`Choosing the Right Pattern`,`A calm routine for a problem you have never seen.`,12,`Intermediate`,[`Work out the cost you can afford`,`Match clue words to patterns`,`Start from brute force and remove waste`,`Test the edges before you finish`],[I(`A blank page`,`The problem`,`Problem`,`
    You read a new problem and nothing comes to mind. That is normal. What helps is a **routine**, not a flash of genius.
    Understand it, estimate the cost you can afford, try the obvious way, find the waste, then remove it.`,O(e=>{let t=[`read`,`budget`,`brute`,`waste`,`fix`];t.forEach((n,r)=>e(N(t,{c:{g:M(0,r),o:[r]}}),A(`Stage`,`${r+1} of 5`)))})),I(`The input size is a hint`,`Budget`,`Insight`,"\n    A rough rule: simple code in a fast language does around a hundred million basic steps per second.\n    So if `n` is 100,000, then `n²` is ten billion, which is too slow. You need `O(n log n)` or better. If `n` is 20, trying all subsets is fine.",D(N([20,500,`10⁴`,`10⁶`,`10⁹`],{c:{r:[0],o:[1],y:[2],b:[3],g:[4]},idx:!1}),j(`Affordable cost`,`n ≤ 20      O(2ⁿ)
n ≤ 500     O(n³)
n ≤ 10⁴     O(n²)
n ≤ 10⁶     O(n log n)
n ≤ 10⁹+    O(log n), O(1)`))),I(`Listen for clue words`,`Clues`,`Technique`,`
    Problem statements give themselves away. These are first guesses to test, not guarantees.
    - "Sorted" suggests **binary search** or **two pointers**.
    - "Longest run", "substring": **sliding window**.
    - "Seen before", "count": **hash map**.
    - "Top k", "closest": **heap**.
    - "Fewest steps": **BFS**.
    - "All combinations": **backtracking**.
    - "Fewest", "how many ways": **dynamic programming**.`,D(P([`input?`,`array`,`linked`,`sorted`,`runs`,`tree`,`graph`],{gap:74,c:{o:[0],v:[1,2]},tag:{3:`2 ptrs`,4:`window`,5:`DFS`,6:`BFS`}}))),I(`Start slow, then find the waste`,`Remove waste`,`Technique`,`
    Write the brute force first. It is correct, and it shows you what is being repeated.
    Searching for the same thing repeatedly? Add a **hash map**. Re-adding the same numbers? Use a **prefix sum** or a window. Solving the same subproblem? Use a **memo**.
    ! Most clever algorithms are brute force with one repeated job removed.`,O(e=>{let t=[`search`,`sum`,`solve`,`sort`],n=[`map`,`prefix`,`memo`,`heap`];t.forEach((t,r)=>e(Xt(`a`,0,0,`repeated\n${t}`,`r`,130,64),Xt(`b`,230,133,n[r],`g`,130,64),Zt(`e`,[0,32],[230,165],{c:`g`,flow:!0,trim:80})))})),I(`Case: meeting rooms`,`Worked example`,`Case`,'\n    "Given meeting times, how many rooms are needed at the busiest moment?" With `n` up to 100,000, we need about `O(n log n)`.\n    Brute force checks every pair for overlaps. The waste is re-checking meetings that have already ended. So sort by start time and keep a **heap** of end times. If the earliest end is at or before the next start, reuse that room.',O(e=>{let t=[[0,6],[1,4],[4,7],[5,8],[6,9]],n=[],r=0;t.forEach(([i,a],o)=>{let s=n.length>0&&n[0]<=i;s&&n.shift(),n.push(a),n.sort((e,t)=>e-t),r=Math.max(r,n.length),e(N(t.map(e=>e.join(`–`)),{c:{x:M(0,o),o:[o]},ptr:{next:o}}),k(230,-90,P([...n],{base:`v`,gap:66,id:`hp`})),A(`Meeting`,`${i}–${a}`,`Reuse room?`,s?`yes`:`no`,`+Rooms`,r))})})),I(`Try to break it`,`Edge cases`,`Pitfall`,`
    Before you call it finished, walk through a small example by hand, then try the awkward inputs.
    !! Empty input, one item, all equal, already sorted, reversed, negatives, and the largest size allowed.
    Finally, state the time and memory cost out loud. If you cannot explain it, look again.`,O(e=>{[[`empty`,[null]],[`one item`,[7]],[`all equal`,[4,4,4,4]],[`sorted`,[1,2,3,4]],[`reversed`,[4,3,2,1]],[`negative`,[-3,-1,-7,-2]]].forEach(([t,n])=>e(N(n,{c:{o:M(0,4)}}),A(`Test`,t)))})),I(`You have the map now`,`Recap`,`Recap`,`
    Forty lessons come down to a handful of ideas, used again and again.
    - **Budget**: let the input size rule things out.
    - **Brute force** first, then name the repeated work.
    - Pick the structure that makes that work **cheap**.
    - Test the **edges** and state the cost.
    ? Come back a few days later and solve the same problems from memory. That is when it sticks.`,D(F({problem:[0,100],arrays:[180,0],trees:[180,100],graphs:[180,200],solution:[370,100]},[`problem>arrays`,`problem>trees`,`problem>graphs`,`arrays>solution`,`trees>solution`,`graphs>solution`],{c:{o:[`problem`],v:[`arrays`,`trees`,`graphs`],g:[`solution`]},ec:{g:[`problem>trees`,`trees>solution`]}}),Ht(370,64,`well done`,`g`)))])],si=[{title:`Foundations`,color:`#d5a860`,lessons:rn},{title:`Arrays & Hashing`,color:`#5fae57`,lessons:bn},{title:`Search & Sorting`,color:`#7c63d0`,lessons:In},{title:`Lists & Stacks`,color:`#e8834d`,lessons:qn},{title:`Trees & Heaps`,color:`#2f86ce`,lessons:fr},{title:`Graphs`,color:`#2a9d8f`,lessons:Fr},{title:`Search & Greedy`,color:`#d9577a`,lessons:Ur},{title:`Dynamic Programming`,color:`#8c9a3c`,lessons:ii},{title:`Whole Problems`,color:`#64728a`,lessons:oi}],ci=si.flatMap((e,t)=>e.lessons.map((n,r)=>({lesson:n,module:e,mi:t,li:r}))),li=e=>String(e+1).padStart(2,`0`),ui=(e,t=1)=>`#/${e}/${t}`,di=()=>{let[,e,t,n]=location.hash.split(`/`),r=e===`practice`||e===`cheatsheets`?e:`learn`;if(r!==`learn`)return{page:r,at:0,step:0,sub:t??``,focus:parseInt(n)||0};let i=Math.max(0,ci.findIndex(t=>t.lesson.slug===e)),a=ci[i].lesson.steps.length;return{page:r,at:i,step:Math.min(a,Math.max(1,parseInt(t)||1))-1,sub:``,focus:0}};function fi(){let[e,t]=(0,y.useState)(di);return(0,y.useEffect)(()=>{let e=()=>t(di());return addEventListener(`hashchange`,e),()=>removeEventListener(`hashchange`,e)},[]),e}function pi(e,t){let[n,r]=(0,y.useState)(()=>{try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}});return(0,y.useEffect)(()=>{try{localStorage.setItem(e,JSON.stringify(n))}catch{}},[e,n]),[n,r]}var mi={1:[`Two Sum`,`two-sum`,`E`],2:[`Add Two Numbers`,`add-two-numbers`,`M`],3:[`Longest Substring Without Repeating Characters`,`longest-substring-without-repeating-characters`,`M`],4:[`Median of Two Sorted Arrays`,`median-of-two-sorted-arrays`,`H`],5:[`Longest Palindromic Substring`,`longest-palindromic-substring`,`M`],7:[`Reverse Integer`,`reverse-integer`,`M`],9:[`Palindrome Number`,`palindrome-number`,`E`],10:[`Regular Expression Matching`,`regular-expression-matching`,`H`],11:[`Container With Most Water`,`container-with-most-water`,`M`],15:[`3Sum`,`3sum`,`M`],17:[`Letter Combinations of a Phone Number`,`letter-combinations-of-a-phone-number`,`M`],18:[`4Sum`,`4sum`,`M`],19:[`Remove Nth Node From End of List`,`remove-nth-node-from-end-of-list`,`M`],20:[`Valid Parentheses`,`valid-parentheses`,`E`],21:[`Merge Two Sorted Lists`,`merge-two-sorted-lists`,`E`],22:[`Generate Parentheses`,`generate-parentheses`,`M`],23:[`Merge k Sorted Lists`,`merge-k-sorted-lists`,`H`],24:[`Swap Nodes in Pairs`,`swap-nodes-in-pairs`,`M`],25:[`Reverse Nodes in k-Group`,`reverse-nodes-in-k-group`,`H`],28:[`Find the Index of the First Occurrence in a String`,`find-the-index-of-the-first-occurrence-in-a-string`,`E`],33:[`Search in Rotated Sorted Array`,`search-in-rotated-sorted-array`,`M`],34:[`Find First and Last Position of Element in Sorted Array`,`find-first-and-last-position-of-element-in-sorted-array`,`M`],35:[`Search Insert Position`,`search-insert-position`,`E`],36:[`Valid Sudoku`,`valid-sudoku`,`M`],37:[`Sudoku Solver`,`sudoku-solver`,`H`],39:[`Combination Sum`,`combination-sum`,`M`],40:[`Combination Sum II`,`combination-sum-ii`,`M`],41:[`First Missing Positive`,`first-missing-positive`,`H`],42:[`Trapping Rain Water`,`trapping-rain-water`,`H`],43:[`Multiply Strings`,`multiply-strings`,`M`],44:[`Wildcard Matching`,`wildcard-matching`,`H`],45:[`Jump Game II`,`jump-game-ii`,`M`],46:[`Permutations`,`permutations`,`M`],48:[`Rotate Image`,`rotate-image`,`M`],49:[`Group Anagrams`,`group-anagrams`,`M`],50:[`Pow(x, n)`,`powx-n`,`M`],51:[`N-Queens`,`n-queens`,`H`],53:[`Maximum Subarray`,`maximum-subarray`,`M`],54:[`Spiral Matrix`,`spiral-matrix`,`M`],55:[`Jump Game`,`jump-game`,`M`],56:[`Merge Intervals`,`merge-intervals`,`M`],57:[`Insert Interval`,`insert-interval`,`M`],62:[`Unique Paths`,`unique-paths`,`M`],63:[`Unique Paths II`,`unique-paths-ii`,`M`],64:[`Minimum Path Sum`,`minimum-path-sum`,`M`],66:[`Plus One`,`plus-one`,`E`],69:[`Sqrt(x)`,`sqrtx`,`E`],70:[`Climbing Stairs`,`climbing-stairs`,`E`],71:[`Simplify Path`,`simplify-path`,`M`],72:[`Edit Distance`,`edit-distance`,`M`],73:[`Set Matrix Zeroes`,`set-matrix-zeroes`,`M`],74:[`Search a 2D Matrix`,`search-a-2d-matrix`,`M`],75:[`Sort Colors`,`sort-colors`,`M`],76:[`Minimum Window Substring`,`minimum-window-substring`,`H`],78:[`Subsets`,`subsets`,`M`],79:[`Word Search`,`word-search`,`M`],84:[`Largest Rectangle in Histogram`,`largest-rectangle-in-histogram`,`H`],90:[`Subsets II`,`subsets-ii`,`M`],91:[`Decode Ways`,`decode-ways`,`M`],92:[`Reverse Linked List II`,`reverse-linked-list-ii`,`M`],96:[`Unique Binary Search Trees`,`unique-binary-search-trees`,`M`],97:[`Interleaving String`,`interleaving-string`,`M`],98:[`Validate Binary Search Tree`,`validate-binary-search-tree`,`M`],99:[`Recover Binary Search Tree`,`recover-binary-search-tree`,`M`],100:[`Same Tree`,`same-tree`,`E`],102:[`Binary Tree Level Order Traversal`,`binary-tree-level-order-traversal`,`M`],103:[`Binary Tree Zigzag Level Order Traversal`,`binary-tree-zigzag-level-order-traversal`,`M`],104:[`Maximum Depth of Binary Tree`,`maximum-depth-of-binary-tree`,`E`],105:[`Construct Binary Tree from Preorder and Inorder Traversal`,`construct-binary-tree-from-preorder-and-inorder-traversal`,`M`],108:[`Convert Sorted Array to Binary Search Tree`,`convert-sorted-array-to-binary-search-tree`,`E`],111:[`Minimum Depth of Binary Tree`,`minimum-depth-of-binary-tree`,`E`],112:[`Path Sum`,`path-sum`,`E`],115:[`Distinct Subsequences`,`distinct-subsequences`,`H`],116:[`Populating Next Right Pointers in Each Node`,`populating-next-right-pointers-in-each-node`,`M`],120:[`Triangle`,`triangle`,`M`],121:[`Best Time to Buy and Sell Stock`,`best-time-to-buy-and-sell-stock`,`E`],122:[`Best Time to Buy and Sell Stock II`,`best-time-to-buy-and-sell-stock-ii`,`M`],123:[`Best Time to Buy and Sell Stock III`,`best-time-to-buy-and-sell-stock-iii`,`H`],124:[`Binary Tree Maximum Path Sum`,`binary-tree-maximum-path-sum`,`H`],125:[`Valid Palindrome`,`valid-palindrome`,`E`],127:[`Word Ladder`,`word-ladder`,`H`],128:[`Longest Consecutive Sequence`,`longest-consecutive-sequence`,`M`],130:[`Surrounded Regions`,`surrounded-regions`,`M`],131:[`Palindrome Partitioning`,`palindrome-partitioning`,`M`],132:[`Palindrome Partitioning II`,`palindrome-partitioning-ii`,`H`],133:[`Clone Graph`,`clone-graph`,`M`],134:[`Gas Station`,`gas-station`,`M`],135:[`Candy`,`candy`,`H`],136:[`Single Number`,`single-number`,`E`],137:[`Single Number II`,`single-number-ii`,`M`],138:[`Copy List with Random Pointer`,`copy-list-with-random-pointer`,`M`],139:[`Word Break`,`word-break`,`M`],141:[`Linked List Cycle`,`linked-list-cycle`,`E`],142:[`Linked List Cycle II`,`linked-list-cycle-ii`,`M`],143:[`Reorder List`,`reorder-list`,`M`],146:[`LRU Cache`,`lru-cache`,`M`],148:[`Sort List`,`sort-list`,`M`],149:[`Max Points on a Line`,`max-points-on-a-line`,`H`],150:[`Evaluate Reverse Polish Notation`,`evaluate-reverse-polish-notation`,`M`],152:[`Maximum Product Subarray`,`maximum-product-subarray`,`M`],153:[`Find Minimum in Rotated Sorted Array`,`find-minimum-in-rotated-sorted-array`,`M`],155:[`Min Stack`,`min-stack`,`M`],162:[`Find Peak Element`,`find-peak-element`,`M`],167:[`Two Sum II - Input Array Is Sorted`,`two-sum-ii-input-array-is-sorted`,`M`],172:[`Factorial Trailing Zeroes`,`factorial-trailing-zeroes`,`M`],173:[`Binary Search Tree Iterator`,`binary-search-tree-iterator`,`M`],174:[`Dungeon Game`,`dungeon-game`,`H`],187:[`Repeated DNA Sequences`,`repeated-dna-sequences`,`M`],188:[`Best Time to Buy and Sell Stock IV`,`best-time-to-buy-and-sell-stock-iv`,`H`],190:[`Reverse Bits`,`reverse-bits`,`E`],191:[`Number of 1 Bits`,`number-of-1-bits`,`E`],198:[`House Robber`,`house-robber`,`M`],199:[`Binary Tree Right Side View`,`binary-tree-right-side-view`,`M`],200:[`Number of Islands`,`number-of-islands`,`M`],201:[`Bitwise AND of Numbers Range`,`bitwise-and-of-numbers-range`,`M`],202:[`Happy Number`,`happy-number`,`E`],204:[`Count Primes`,`count-primes`,`M`],206:[`Reverse Linked List`,`reverse-linked-list`,`E`],207:[`Course Schedule`,`course-schedule`,`M`],208:[`Implement Trie (Prefix Tree)`,`implement-trie-prefix-tree`,`M`],209:[`Minimum Size Subarray Sum`,`minimum-size-subarray-sum`,`M`],210:[`Course Schedule II`,`course-schedule-ii`,`M`],211:[`Design Add and Search Words Data Structure`,`design-add-and-search-words-data-structure`,`M`],212:[`Word Search II`,`word-search-ii`,`H`],213:[`House Robber II`,`house-robber-ii`,`M`],214:[`Shortest Palindrome`,`shortest-palindrome`,`H`],215:[`Kth Largest Element in an Array`,`kth-largest-element-in-an-array`,`M`],217:[`Contains Duplicate`,`contains-duplicate`,`E`],218:[`The Skyline Problem`,`the-skyline-problem`,`H`],221:[`Maximal Square`,`maximal-square`,`M`],224:[`Basic Calculator`,`basic-calculator`,`H`],226:[`Invert Binary Tree`,`invert-binary-tree`,`E`],227:[`Basic Calculator II`,`basic-calculator-ii`,`M`],230:[`Kth Smallest Element in a BST`,`kth-smallest-element-in-a-bst`,`M`],231:[`Power of Two`,`power-of-two`,`E`],232:[`Implement Queue using Stacks`,`implement-queue-using-stacks`,`E`],234:[`Palindrome Linked List`,`palindrome-linked-list`,`E`],235:[`Lowest Common Ancestor of a Binary Search Tree`,`lowest-common-ancestor-of-a-binary-search-tree`,`M`],236:[`Lowest Common Ancestor of a Binary Tree`,`lowest-common-ancestor-of-a-binary-tree`,`M`],238:[`Product of Array Except Self`,`product-of-array-except-self`,`M`],239:[`Sliding Window Maximum`,`sliding-window-maximum`,`H`],240:[`Search a 2D Matrix II`,`search-a-2d-matrix-ii`,`M`],242:[`Valid Anagram`,`valid-anagram`,`E`],260:[`Single Number III`,`single-number-iii`,`M`],264:[`Ugly Number II`,`ugly-number-ii`,`M`],268:[`Missing Number`,`missing-number`,`E`],279:[`Perfect Squares`,`perfect-squares`,`M`],283:[`Move Zeroes`,`move-zeroes`,`E`],287:[`Find the Duplicate Number`,`find-the-duplicate-number`,`M`],289:[`Game of Life`,`game-of-life`,`M`],295:[`Find Median from Data Stream`,`find-median-from-data-stream`,`H`],297:[`Serialize and Deserialize Binary Tree`,`serialize-and-deserialize-binary-tree`,`H`],300:[`Longest Increasing Subsequence`,`longest-increasing-subsequence`,`M`],303:[`Range Sum Query - Immutable`,`range-sum-query-immutable`,`E`],304:[`Range Sum Query 2D - Immutable`,`range-sum-query-2d-immutable`,`M`],307:[`Range Sum Query - Mutable`,`range-sum-query-mutable`,`M`],309:[`Best Time to Buy and Sell Stock with Cooldown`,`best-time-to-buy-and-sell-stock-with-cooldown`,`M`],310:[`Minimum Height Trees`,`minimum-height-trees`,`M`],312:[`Burst Balloons`,`burst-balloons`,`H`],315:[`Count of Smaller Numbers After Self`,`count-of-smaller-numbers-after-self`,`H`],322:[`Coin Change`,`coin-change`,`M`],327:[`Count of Range Sum`,`count-of-range-sum`,`H`],329:[`Longest Increasing Path in a Matrix`,`longest-increasing-path-in-a-matrix`,`H`],337:[`House Robber III`,`house-robber-iii`,`M`],338:[`Counting Bits`,`counting-bits`,`E`],347:[`Top K Frequent Elements`,`top-k-frequent-elements`,`M`],354:[`Russian Doll Envelopes`,`russian-doll-envelopes`,`H`],355:[`Design Twitter`,`design-twitter`,`M`],368:[`Largest Divisible Subset`,`largest-divisible-subset`,`M`],371:[`Sum of Two Integers`,`sum-of-two-integers`,`M`],373:[`Find K Pairs with Smallest Sums`,`find-k-pairs-with-smallest-sums`,`M`],376:[`Wiggle Subsequence`,`wiggle-subsequence`,`M`],377:[`Combination Sum IV`,`combination-sum-iv`,`M`],378:[`Kth Smallest Element in a Sorted Matrix`,`kth-smallest-element-in-a-sorted-matrix`,`M`],380:[`Insert Delete GetRandom O(1)`,`insert-delete-getrandom-o1`,`M`],392:[`Is Subsequence`,`is-subsequence`,`E`],394:[`Decode String`,`decode-string`,`M`],402:[`Remove K Digits`,`remove-k-digits`,`M`],410:[`Split Array Largest Sum`,`split-array-largest-sum`,`H`],416:[`Partition Equal Subset Sum`,`partition-equal-subset-sum`,`M`],417:[`Pacific Atlantic Water Flow`,`pacific-atlantic-water-flow`,`M`],421:[`Maximum XOR of Two Numbers in an Array`,`maximum-xor-of-two-numbers-in-an-array`,`M`],424:[`Longest Repeating Character Replacement`,`longest-repeating-character-replacement`,`M`],435:[`Non-overlapping Intervals`,`non-overlapping-intervals`,`M`],437:[`Path Sum III`,`path-sum-iii`,`M`],442:[`Find All Duplicates in an Array`,`find-all-duplicates-in-an-array`,`M`],448:[`Find All Numbers Disappeared in an Array`,`find-all-numbers-disappeared-in-an-array`,`E`],450:[`Delete Node in a BST`,`delete-node-in-a-bst`,`M`],452:[`Minimum Number of Arrows to Burst Balloons`,`minimum-number-of-arrows-to-burst-balloons`,`M`],454:[`4Sum II`,`4sum-ii`,`M`],455:[`Assign Cookies`,`assign-cookies`,`E`],459:[`Repeated Substring Pattern`,`repeated-substring-pattern`,`E`],460:[`LFU Cache`,`lfu-cache`,`H`],464:[`Can I Win`,`can-i-win`,`M`],474:[`Ones and Zeroes`,`ones-and-zeroes`,`M`],480:[`Sliding Window Median`,`sliding-window-median`,`H`],486:[`Predict the Winner`,`predict-the-winner`,`M`],493:[`Reverse Pairs`,`reverse-pairs`,`H`],494:[`Target Sum`,`target-sum`,`M`],496:[`Next Greater Element I`,`next-greater-element-i`,`E`],498:[`Diagonal Traverse`,`diagonal-traverse`,`M`],502:[`IPO`,`ipo`,`H`],503:[`Next Greater Element II`,`next-greater-element-ii`,`M`],516:[`Longest Palindromic Subsequence`,`longest-palindromic-subsequence`,`M`],518:[`Coin Change II`,`coin-change-ii`,`M`],525:[`Contiguous Array`,`contiguous-array`,`M`],526:[`Beautiful Arrangement`,`beautiful-arrangement`,`M`],528:[`Random Pick with Weight`,`random-pick-with-weight`,`M`],530:[`Minimum Absolute Difference in BST`,`minimum-absolute-difference-in-bst`,`E`],542:[`01 Matrix`,`01-matrix`,`M`],543:[`Diameter of Binary Tree`,`diameter-of-binary-tree`,`E`],547:[`Number of Provinces`,`number-of-provinces`,`M`],560:[`Subarray Sum Equals K`,`subarray-sum-equals-k`,`M`],567:[`Permutation in String`,`permutation-in-string`,`M`],583:[`Delete Operation for Two Strings`,`delete-operation-for-two-strings`,`M`],621:[`Task Scheduler`,`task-scheduler`,`M`],622:[`Design Circular Queue`,`design-circular-queue`,`M`],632:[`Smallest Range Covering Elements from K Lists`,`smallest-range-covering-elements-from-k-lists`,`H`],637:[`Average of Levels in Binary Tree`,`average-of-levels-in-binary-tree`,`E`],643:[`Maximum Average Subarray I`,`maximum-average-subarray-i`,`E`],645:[`Set Mismatch`,`set-mismatch`,`E`],646:[`Maximum Length of Pair Chain`,`maximum-length-of-pair-chain`,`M`],647:[`Palindromic Substrings`,`palindromic-substrings`,`M`],648:[`Replace Words`,`replace-words`,`M`],662:[`Maximum Width of Binary Tree`,`maximum-width-of-binary-tree`,`M`],673:[`Number of Longest Increasing Subsequence`,`number-of-longest-increasing-subsequence`,`M`],678:[`Valid Parenthesis String`,`valid-parenthesis-string`,`M`],684:[`Redundant Connection`,`redundant-connection`,`M`],686:[`Repeated String Match`,`repeated-string-match`,`M`],695:[`Max Area of Island`,`max-area-of-island`,`M`],698:[`Partition to K Equal Sum Subsets`,`partition-to-k-equal-sum-subsets`,`M`],700:[`Search in a Binary Search Tree`,`search-in-a-binary-search-tree`,`E`],703:[`Kth Largest Element in a Stream`,`kth-largest-element-in-a-stream`,`E`],704:[`Binary Search`,`binary-search`,`E`],705:[`Design HashSet`,`design-hashset`,`E`],714:[`Best Time to Buy and Sell Stock with Transaction Fee`,`best-time-to-buy-and-sell-stock-with-transaction-fee`,`M`],719:[`Find K-th Smallest Pair Distance`,`find-k-th-smallest-pair-distance`,`H`],721:[`Accounts Merge`,`accounts-merge`,`M`],724:[`Find Pivot Index`,`find-pivot-index`,`E`],729:[`My Calendar I`,`my-calendar-i`,`M`],731:[`My Calendar II`,`my-calendar-ii`,`M`],732:[`My Calendar III`,`my-calendar-iii`,`H`],733:[`Flood Fill`,`flood-fill`,`E`],735:[`Asteroid Collision`,`asteroid-collision`,`M`],739:[`Daily Temperatures`,`daily-temperatures`,`M`],740:[`Delete and Earn`,`delete-and-earn`,`M`],743:[`Network Delay Time`,`network-delay-time`,`M`],746:[`Min Cost Climbing Stairs`,`min-cost-climbing-stairs`,`E`],752:[`Open the Lock`,`open-the-lock`,`M`],763:[`Partition Labels`,`partition-labels`,`M`],767:[`Reorganize String`,`reorganize-string`,`M`],778:[`Swim in Rising Water`,`swim-in-rising-water`,`H`],785:[`Is Graph Bipartite?`,`is-graph-bipartite`,`M`],786:[`K-th Smallest Prime Fraction`,`k-th-smallest-prime-fraction`,`M`],787:[`Cheapest Flights Within K Stops`,`cheapest-flights-within-k-stops`,`M`],796:[`Rotate String`,`rotate-string`,`E`],802:[`Find Eventual Safe States`,`find-eventual-safe-states`,`M`],815:[`Bus Routes`,`bus-routes`,`H`],827:[`Making A Large Island`,`making-a-large-island`,`H`],834:[`Sum of Distances in Tree`,`sum-of-distances-in-tree`,`H`],846:[`Hand of Straights`,`hand-of-straights`,`M`],847:[`Shortest Path Visiting All Nodes`,`shortest-path-visiting-all-nodes`,`H`],860:[`Lemonade Change`,`lemonade-change`,`E`],863:[`All Nodes Distance K in Binary Tree`,`all-nodes-distance-k-in-binary-tree`,`M`],867:[`Transpose Matrix`,`transpose-matrix`,`E`],875:[`Koko Eating Bananas`,`koko-eating-bananas`,`M`],876:[`Middle of the Linked List`,`middle-of-the-linked-list`,`E`],877:[`Stone Game`,`stone-game`,`M`],879:[`Profitable Schemes`,`profitable-schemes`,`H`],895:[`Maximum Frequency Stack`,`maximum-frequency-stack`,`H`],901:[`Online Stock Span`,`online-stock-span`,`M`],904:[`Fruit Into Baskets`,`fruit-into-baskets`,`M`],907:[`Sum of Subarray Minimums`,`sum-of-subarray-minimums`,`M`],909:[`Snakes and Ladders`,`snakes-and-ladders`,`M`],918:[`Maximum Sum Circular Subarray`,`maximum-sum-circular-subarray`,`M`],931:[`Minimum Falling Path Sum`,`minimum-falling-path-sum`,`M`],935:[`Knight Dialer`,`knight-dialer`,`M`],943:[`Find the Shortest Superstring`,`find-the-shortest-superstring`,`H`],968:[`Binary Tree Cameras`,`binary-tree-cameras`,`H`],973:[`K Closest Points to Origin`,`k-closest-points-to-origin`,`M`],974:[`Subarray Sums Divisible by K`,`subarray-sums-divisible-by-k`,`M`],978:[`Longest Turbulent Subarray`,`longest-turbulent-subarray`,`M`],981:[`Time Based Key-Value Store`,`time-based-key-value-store`,`M`],986:[`Interval List Intersections`,`interval-list-intersections`,`M`],990:[`Satisfiability of Equality Equations`,`satisfiability-of-equality-equations`,`M`],992:[`Subarrays with K Different Integers`,`subarrays-with-k-different-integers`,`H`],994:[`Rotting Oranges`,`rotting-oranges`,`M`],1011:[`Capacity To Ship Packages Within D Days`,`capacity-to-ship-packages-within-d-days`,`M`],1014:[`Best Sightseeing Pair`,`best-sightseeing-pair`,`M`],1027:[`Longest Arithmetic Subsequence`,`longest-arithmetic-subsequence`,`M`],1029:[`Two City Scheduling`,`two-city-scheduling`,`M`],1039:[`Minimum Score Triangulation of Polygon`,`minimum-score-triangulation-of-polygon`,`M`],1044:[`Longest Duplicate Substring`,`longest-duplicate-substring`,`H`],1046:[`Last Stone Weight`,`last-stone-weight`,`E`],1047:[`Remove All Adjacent Duplicates In String`,`remove-all-adjacent-duplicates-in-string`,`E`],1048:[`Longest String Chain`,`longest-string-chain`,`M`],1049:[`Last Stone Weight II`,`last-stone-weight-ii`,`M`],1091:[`Shortest Path in Binary Matrix`,`shortest-path-in-binary-matrix`,`M`],1094:[`Car Pooling`,`car-pooling`,`M`],1109:[`Corporate Flight Bookings`,`corporate-flight-bookings`,`M`],1125:[`Smallest Sufficient Team`,`smallest-sufficient-team`,`H`],1143:[`Longest Common Subsequence`,`longest-common-subsequence`,`M`],1202:[`Smallest String With Swaps`,`smallest-string-with-swaps`,`M`],1235:[`Maximum Profit in Job Scheduling`,`maximum-profit-in-job-scheduling`,`H`],1268:[`Search Suggestions System`,`search-suggestions-system`,`M`],1293:[`Shortest Path in a Grid with Obstacles Elimination`,`shortest-path-in-a-grid-with-obstacles-elimination`,`H`],1319:[`Number of Operations to Make Network Connected`,`number-of-operations-to-make-network-connected`,`M`],1334:[`Find the City With the Smallest Number of Neighbors at a Threshold Distance`,`find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance`,`M`],1368:[`Minimum Cost to Make at Least One Valid Path in a Grid`,`minimum-cost-to-make-at-least-one-valid-path-in-a-grid`,`H`],1372:[`Longest ZigZag Path in a Binary Tree`,`longest-zigzag-path-in-a-binary-tree`,`M`],1392:[`Longest Happy Prefix`,`longest-happy-prefix`,`H`],1462:[`Course Schedule IV`,`course-schedule-iv`,`M`],1463:[`Cherry Pickup II`,`cherry-pickup-ii`,`H`],1472:[`Design Browser History`,`design-browser-history`,`M`],1482:[`Minimum Number of Days to Make m Bouquets`,`minimum-number-of-days-to-make-m-bouquets`,`M`],1514:[`Path with Maximum Probability`,`path-with-maximum-probability`,`M`],1547:[`Minimum Cost to Cut a Stick`,`minimum-cost-to-cut-a-stick`,`H`],1552:[`Magnetic Force Between Two Balls`,`magnetic-force-between-two-balls`,`M`],1584:[`Min Cost to Connect All Points`,`min-cost-to-connect-all-points`,`M`],1631:[`Path With Minimum Effort`,`path-with-minimum-effort`,`M`],1671:[`Minimum Number of Removals to Make Mountain Array`,`minimum-number-of-removals-to-make-mountain-array`,`H`],1697:[`Checking Existence of Edge Length Limited Paths`,`checking-existence-of-edge-length-limited-paths`,`H`],1834:[`Single-Threaded CPU`,`single-threaded-cpu`,`M`],1882:[`Process Tasks Using Servers`,`process-tasks-using-servers`,`M`],1926:[`Nearest Exit from Entrance in Maze`,`nearest-exit-from-entrance-in-maze`,`M`],1942:[`The Number of the Smallest Unoccupied Chair`,`the-number-of-the-smallest-unoccupied-chair`,`M`],1971:[`Find if Path Exists in Graph`,`find-if-path-exists-in-graph`,`E`],1976:[`Number of Ways to Arrive at Destination`,`number-of-ways-to-arrive-at-destination`,`M`],1986:[`Minimum Number of Work Sessions to Finish the Tasks`,`minimum-number-of-work-sessions-to-finish-the-tasks`,`M`],2050:[`Parallel Courses III`,`parallel-courses-iii`,`H`],2115:[`Find All Possible Recipes from Given Supplies`,`find-all-possible-recipes-from-given-supplies`,`M`],2140:[`Solving Questions With Brainpower`,`solving-questions-with-brainpower`,`M`],2246:[`Longest Path With Different Adjacent Characters`,`longest-path-with-different-adjacent-characters`,`H`],2290:[`Minimum Obstacle Removal to Reach Corner`,`minimum-obstacle-removal-to-reach-corner`,`H`],2321:[`Maximum Score Of Spliced Array`,`maximum-score-of-spliced-array`,`H`],2402:[`Meeting Rooms III`,`meeting-rooms-iii`,`H`],2483:[`Minimum Penalty for a Shop`,`minimum-penalty-for-a-shop`,`M`]},hi=2913,gi={Backtracking:88,"Binary Indexed Tree":33,"Binary Search":265,"Binary Search Tree":29,"Binary Tree":130,"Bit Manipulation":220,Bitmask:47,"Breadth-First Search":197,Counting:149,"Data Stream":13,"Depth-First Search":253,Design:94,"Dynamic Programming":530,Graph:141,Greedy:377,"Hash Table":611,"Heap (Priority Queue)":169,"Line Sweep":6,"Linked List":66,Math:528,Matrix:221,Memoization:41,"Monotonic Queue":18,"Monotonic Stack":54,"Number Theory":73,"Prefix Sum":186,Quickselect:7,"Rolling Hash":25,"Segment Tree":57,"Shortest Path":29,"Sliding Window":133,Stack:140,String:699,"String Matching":33,"Topological Sort":28,Trie:45,"Two Pointers":182,"Union Find":74},_i=O(e=>{let t=[3,4,-1,1],n=()=>M(0,t.length).filter(e=>t[e]===e+1),r=`v = a[i]
if 1 <= v <= n:
  swap v to index v-1
else: move on`,i=(i,a)=>e(N(t,{track:!0,c:{g:n(),...i<t.length&&t[i]!==i+1?{o:[i]}:{}},ptr:i<t.length?{i}:{}}),j(`Swap home`,r,a),A(`Home`,`${n().length}/${t.length}`));for(let e=0;e<t.length;e++)for(i(e,0);t[e]>=1&&t[e]<=t.length&&t[t[e]-1]!==t[e];){let n=t[e]-1;[t[e],t[n]]=[t[n],t[e]],i(e,2)}let a=t.findIndex((e,t)=>e!==t+1);e(N(t,{track:!0,c:{g:n(),r:[a]},ptr:{wrong:a}}),j(`Swap home`,r),A(`+First missing`,a+1))}),vi=O(e=>{let t=new Set,n=M(0,4).map(e=>M(0,4).map(t=>e*4+t+1)),r=0,i=3,a=0,o=3,s=(s,c)=>{s.length&&(e(qt(n,{c:(e,n)=>s.some(([t,r])=>t===e&&r===n)?`o`:t.has(`${e},${n}`)?`g`:void 0}),A(`Walk`,c,`Read`,t.size+s.length),j(`Walls`,`top    = ${r}\nbottom = ${i}\nleft   = ${a}\nright  = ${o}`)),s.forEach(([e,n])=>t.add(`${e},${n}`)))};for(;r<=i&&a<=o;)s(M(a,o+1).map(e=>[r,e]),`top row`),r++,s(M(r,i+1).map(e=>[e,o]),`right side`),o--,r<=i&&(s(M(a,o+1).reverse().map(e=>[i,e]),`bottom row`),i--),a<=o&&(s(M(r,i+1).reverse().map(e=>[e,a]),`left side`),a++)}),yi=O(e=>{let t=[],n=[],r=(r,i=!1)=>{let a=t.length>n.length?t[0]:t.length?(t[0]+n[0])/2:`–`;e(k(0,0,P([...t],{id:`lo`,base:`v`,gap:62,track:!0,c:i?{g:[0]}:{}})),k(290,0,P([...n],{id:`hi`,base:`b`,gap:62,track:!0,c:i&&t.length===n.length?{g:[0]}:{}})),{notes:[{id:`nl`,x:40,y:-44,t:`low half, biggest on top`},{id:`nh`,x:330,y:-44,t:`high half, smallest on top`}]},A(`New number`,r,...i?[`+Median`,a]:[]))};for(let e of[5,2,8,1,9,6])t.push(e),t.sort((e,t)=>t-e),r(e),n.push(t.shift()),n.sort((e,t)=>e-t),n.length>t.length&&(t.push(n.shift()),t.sort((e,t)=>t-e)),r(e,!0)}),bi=O(e=>{let t=[[1,4,7],[2,5,8],[3,6,9]],n=[0,0,0],r=[];for(let i=0;i<7;i++){let i=M(0,3).filter(e=>n[e]<3).sort((e,r)=>t[e][n[e]]-t[r][n[r]])[0];e(qt(t,{rh:[`A`,`B`,`C`],c:(e,t)=>t<n[e]?`x`:t>n[e]?`b`:e===i?`o`:`v`}),j(`Heap holds the fronts`,M(0,3).filter(e=>n[e]<3).map(e=>`${`ABC`[e]}: ${t[e][n[e]]}${e===i?`  <- smallest`:``}`).join(`
`)),A(`Take`,t[i][n[i]],`+Merged`,r.join(` `)||`–`)),r.push(t[i][n[i]]),n[i]++}}),xi=O(e=>{let t=0,n=e=>e.toString(2).padStart(4,`0`).split(``);for(let r of[4,1,2,1,2]){let i=t;t^=r,e(qt([n(i),n(r),n(t)],{rh:[`so far`,`${r}`,`XOR`],ch:[`8`,`4`,`2`,`1`],c:(e,t,n)=>e===1&&n===`1`?`o`:e===2?n===`1`?`g`:`w`:n===`1`?`v`:`w`}),A(`Number`,r,`XOR so far`,t),j(`Pairs cancel`,`same bits      -> 0
different bits -> 1
x ^ x = 0`))}e(qt([n(t)],{rh:[`left`],ch:[`8`,`4`,`2`,`1`],c:(e,t,n)=>n===`1`?`g`:`w`}),A(`+Single number`,t),j(`Pairs cancel`,`4 ^ 1 ^ 2 ^ 1 ^ 2
= 4 ^ (1^1) ^ (2^2)
= 4`,2))}),Si=O(e=>{let t=new Set([1]),n=new Set,r=M(0,5).map(e=>M(0,5).map(t=>e*5+t+1)),i=(i,a)=>e(qt(r,{c:(e,r,o)=>a.includes(+o)?`r`:o===i?`o`:n.has(+o)?`g`:t.has(+o)?`x`:`b`}),A(i?`Prime`:`+Primes`,i||n.size,`Crossed out`,t.size-1),j(`Sieve`,`for p up to sqrt(n):
  if p not crossed:
    cross p*p, p*p+p, ...`,i?2:void 0));i(0,[]);for(let e=2;e*e<=25;e++){if(t.has(e))continue;n.add(e);let r=M(0,25).map(t=>e*e+t*e).filter(e=>e<=25&&!t.has(e));r.forEach(e=>t.add(e)),i(e,r)}M(2,26).forEach(e=>!t.has(e)&&n.add(e)),i(0,[])}).slice(1),Ci=O(e=>{let t=[[1,3,1],[1,5,1],[4,2,1]],n=t.map(e=>e.map(()=>null));for(let r=0;r<3;r++)for(let i=0;i<3;i++){let a=[r?n[r-1][i]:1/0,i?n[r][i-1]:1/0],o=r||i?Math.min(...a):0;n[r][i]=t[r][i]+o,e(k(0,0,qt(t,{id:`c`,ch:[``,`cost`,``],c:(e,t)=>e===r&&t===i?`o`:void 0})),k(285,0,qt(n,{id:`d`,ch:[``,`best total`,``],c:(e,t,n)=>e===r&&t===i?`o`:e===r-1&&t===i||e===r&&t===i-1?`y`:n===null?void 0:`g`})),A(`Cell cost`,t[r][i],`+ cheaper side`,o,`+Total`,n[r][i]))}}),wi=O(e=>{let t=[4,5,2,6,3,7],n=[];t.forEach((r,i)=>{let a=n.findIndex(e=>e>=r),o=a<0;o&&(a=n.length),n[a]=r,e(N(t,{c:{x:M(0,i),o:[i]},ptr:{x:i},name:`numbers`}),k(240,-70,N([...n,...Array(4-n.length).fill(null)],{id:`k`,base:`v`,c:{[o?`g`:`y`]:[a]},name:`tails`,idx:!1})),A(`x`,r,`Action`,o?`extend`:`replace`,`+Length`,n.length))})}),Ti=O(e=>{let t=[1,3,2,8,4,9],n=0,r=-t[0],i=(i,a,o)=>e(F({cash:[0,0],hold:[220,0]},[`cash>hold`,`hold>cash`].slice(0,a.includes(`hold>cash`)?2:1).filter(e=>!a.length||a.includes(e)),{base:`v`,c:{g:o},ec:{o:a},tag:{cash:`best ${n}`,hold:`best ${r}`}}),k(-10,120,N(t,{id:`p`,c:{x:M(0,i),o:[i]},idx:!1})),A(`Price`,t[i],`Fee`,2,`+Cash`,n),j(`Each day`,`cash = max(cash, hold+p-fee)
hold = max(hold, cash-p)`,a.map(e=>e===`hold>cash`?0:1)));i(0,[`cash>hold`],[`hold`]),t.slice(1).forEach((e,t)=>{let a=Math.max(n,r+e-2),o=Math.max(r,n-e),s=[...a>n?[`hold>cash`]:[],...o>r?[`cash>hold`]:[]];n=a,r=o,i(t+1,s,s.map(e=>e.split(`>`)[1]))})}),Ei=O(e=>{let t=[1,3,1,5,1],n=t.length,r=M(0,n).map(e=>M(0,n).map(t=>t-e===1?0:null));for(let i=2;i<n;i++)for(let a=0;a+i<n;a++){let n=a+i,o=0,s=a+1;for(let e=a+1;e<n;e++){let i=r[a][e]+t[a]*t[e]*t[n]+r[e][n];i>o&&(o=i,s=e)}r[a][n]=o,e(qt(r,{rh:t,ch:t,c:(e,t,r)=>e===a&&t===n?`o`:e===a&&t===s||e===s&&t===n?`y`:r===null?void 0:`g`}),A(`Range`,`${a}–${n}`,`Burst last`,t[s],`+Coins`,o),j(`Best split`,`left   ${r[a][s]}\nburst  ${t[a]} x ${t[s]} x ${t[n]} = ${t[a]*t[s]*t[n]}\nright  ${r[s][n]}`))}}),Di=O(e=>{let t=[3,4,5,1,3,null,1],n={},r={},i=a=>{if(a>=t.length||t[a]===null)return[0,0];let o=i(2*a+1),s=i(2*a+2),c=[Math.max(...o)+Math.max(...s),t[a]+o[0]+s[0]];return r[a]=c,n[a]=`${c[0]} | ${c[1]}`,e(P(t,{gap:78,tag:{...n},c:{g:Object.keys(r).map(Number),o:[a]},hot:[2*a+1,2*a+2]}),A(`Skip`,c[0],`Take`,c[1]),j(`Each node returns`,`skip = best of each child
take = value + both skips`)),c},a=i(0);e(P(t,{gap:78,tag:n,base:`g`}),A(`+Best`,Math.max(...a)),j(`At the root`,`max(${a[0]}, ${a[1]}) = ${Math.max(...a)}`))}),Oi=O(e=>{let t=[[9,2,7],[6,4,3],[5,8,1]],n=Array(8).fill(1/0),r=e=>e.toString(2).padStart(3,`0`);n[0]=0;for(let i=0;i<7;i++){let a=[...r(i)].filter(e=>e===`1`).length,o=M(0,3).filter(e=>!(i>>e&1));o.forEach(e=>{n[i|1<<e]=Math.min(n[i|1<<e],n[i]+t[a][e])}),e(N(n.map(e=>e===1/0?null:e),{c:{g:M(0,i),o:[i],y:o.map(e=>i|1<<e)},name:`cheapest for each mask`}),A(`Mask`,r(i),`Next worker`,a,`Jobs free`,o.join(` `)),j(`Cost table`,t.map((e,t)=>`worker ${t}:  ${e.join(`  `)}`).join(`
`),a))}e(N(n,{c:{g:[7],x:M(0,7)},name:`cheapest for each mask`}),A(`Mask`,`111`,`+Lowest cost`,n[7]),j(`Cost table`,t.map((e,t)=>`worker ${t}:  ${e.join(`  `)}`).join(`
`)))}),ki=O(e=>{let t=`ababac`,n=`abac`,r=[0,0,1,0],i=0,a=(i,a,o,s)=>e(N([...t],{c:o===`g`?{g:M(i-a,i+1)}:{g:M(i-a,i),r:[i]},ptr:{i},name:`text`}),k(220,-80,N([...n],{id:`w`,base:`v`,c:o===`g`?{g:M(0,a+1)}:{g:M(0,a),r:[a]},ptr:{k:a},name:`word`,idx:!1})),A(`Matched`,o===`g`?a+1:a,`Step`,s),j(`Prefix table`,`word  ${[...n].join(` `)}\nfall  ${r.join(` `)}`));for(let e=0;e<6;e++){for(;i&&t[e]!==n[i];)a(e,i,`r`,`fall back to ${r[i-1]}`),i=r[i-1];t[e]===n[i]&&(a(e,i,`g`,i===3?`found!`:`match`),i++)}}),Ai=O(e=>{let t=[3,1,4,1,5,9,2,6],n=Array(9).fill(0);t.forEach((e,t)=>{for(let r=t+1;r<=8;r+=r&-r)n[r]+=e});let r=[],i=0,a=(t,a)=>e(N(n.slice(1),{c:{g:r.map(e=>e-1),o:t?[t-1]:[]},name:`tree blocks 1 to 8`,idx:!1}),A(`Question`,a,`+Sum`,i),j(`Block i covers`,M(1,9).map(e=>`${e}: items ${e-(e&-e)+1}–${e}`).join(`
`),[...r,t].filter(Boolean).map(e=>e-1)));a(0,`first 7 items`);for(let e=7;e;e-=e&-e)i+=n[e],a(e,`first 7 items`),r.push(e);a(0,`first 7 items`)}),ji=[[`hashing`,`Hash Map & Counting`,{line:`Remember what you have seen, so you never search for it twice.`,use:5,level:`Beginner`,time:`O(n)`,space:`O(n)`,tags:[`Hash Table`,`Counting`],lessons:[`hash-tables`],demo:`hash-tables/6`,idea:`
      A nested loop often exists for one reason: for each item, look for another item that matches it. A **hash map** answers "have I seen this?" in constant time on average, so the inner loop disappears.
      The skill is choosing the **key**. The key is whatever two matching items have in common: the value itself, the number still missing to reach a target, a sorted word, or a count of letters.
      ! Ask "what would I want to look up at this point?" That is your key. What you want back is your value.`,when:[`"Find a pair", "find a duplicate", "have we seen this before"`,`Counting how often things appear`,`Grouping items that are equivalent in some way`,`The brute force has an inner loop that only searches`],not:[`The data is sorted and you must use O(1) memory: use two pointers`,`You need the nearest or next larger key: a hash map has no order, use a sorted structure`,`Values are 1 to n and memory must be constant: use index as hash`],think:[`For the current item, what exactly am I searching for?`,`Can I write that as a key I can compute right now?`,`Do I need only yes or no (a set), a count, or a position?`,`Should I check before or after storing the current item?`],example:{ask:`Return the positions of two numbers that add up to a target.`,brute:`Try every pair: O(n²).`,waste:`For each number x, you scan the array again just to find target − x.`,fix:`Walk once. Before storing x, ask the map for target − x. If it is there, you are done. O(n) time, O(n) memory.`},variants:[[`Frequency count`,`Map each value to how many times it appears, then read the counts.`],[`Canonical key`,`Turn equivalent items into the same key, such as a word with its letters sorted.`],[`Last position`,`Store the latest index of each value to measure distances.`],[`Set as a path finder`,`Put everything in a set, then only start counting from items that begin a run.`]],traps:[`Storing the current item before checking, so it pairs with itself.`,`Using a list as a key in Python: turn it into a tuple or string.`,`Saying "O(1) always". It is constant on average; the worst case is slower.`,`Comparing boxed Integers with == in Java. Use equals().`],problems:`
      *1 | For each number, which exact value would complete the pair? | Map value to index. Check for target − x before storing x. O(n).
      *217 | You only need to know whether a value was seen. | Add to a set; stop when an item is already there. O(n).
      242 | Two anagrams have identical letter counts. | Count letters up for one word and down for the other; every count must end at 0. O(n).
      *49 | What can you compute from a word that is the same for all its anagrams? | Use the sorted word, or its 26 letter counts, as the key of a map of lists.
      36 | What three things does each cell belong to? | Keep one set per row, column and box. A repeat in any of them is invalid.
      454 | Split four arrays into two pairs. | Count all sums of A + B in a map, then add up the counts of −(c + d). O(n²).
      *128 | When is a number the start of a run? | Put all in a set. Only count upwards from x when x − 1 is missing, so each number is visited about twice. O(n).`}],[`two-pointers`,`Two Pointers`,{line:`Move two positions through the data so each step rules something out for good.`,use:5,level:`Beginner`,time:`O(n)`,space:`O(1)`,tags:[`Two Pointers`],lessons:[`two-pointers`],demo:`two-pointers/2`,idea:`
      Checking every pair is \`O(n²)\`. With two pointers, each comparison lets you throw away a whole group of pairs at once.
      There are two shapes. **Opposite ends** start at both sides and close in, which usually needs sorted data. **Same direction** has a fast reader and a slow writer, and is how you filter an array in place.
      ! Before moving a pointer, be able to say why everything you skip cannot be the answer. That sentence is the proof.`,when:[`A sorted array and a question about pairs or triples`,`Palindromes, or comparing from both ends`,`Change an array in place with O(1) extra memory`,`Two sorted lists to merge or compare`],not:[`The array is unsorted and you must return original positions: use a hash map`,`You want the best continuous block: use a sliding window`,`Moving a pointer does not clearly rule anything out`],think:[`Is it sorted, or may I sort it?`,`Where should the pointers start: both ends, or both at the front?`,`If the current pair is too small, which pointer can fix that?`,`What do I skip by moving it, and why is that safe?`],example:{ask:`Lines of different heights stand in a row. Pick two that hold the most water.`,brute:`Try every pair of lines: O(n²).`,waste:`After measuring the widest pair, you still try narrower pairs that use the same short line. They can never hold more.`,fix:`Start at both ends and always move the shorter line inwards. Its best container has already been measured. O(n).`},variants:[[`Opposite ends`,`Pair sum, container, palindrome check.`],[`Fix one, close in on two`,`Triples: loop over the first number, then two-pointer the rest. O(n²).`],[`Read and write`,`Remove or move items in place, keeping order.`],[`Three-way partition`,`Three pointers split the array into low, middle and high in one pass.`]],traps:[`Forgetting to sort first, or sorting when you needed original indexes.`,`Not skipping equal values in 3Sum, which repeats answers.`,`Using left <= right when the two must be different items.`,`Overflow when adding two large ints in Java or C++.`],problems:`
      *125 | Compare from both ends. What should you skip? | Move past anything that is not a letter or digit, compare lowercase, then close in.
      283 | Think of a reader and a writer. | Swap each non-zero to the write position. Everything behind the writer stays in order.
      *167 | If the sum is too small, which side must move? | Move left up when small, right down when big. O(n), O(1) memory.
      *15 | Fix the smallest number. What problem is left? | Sort, loop over the first number, two-pointer the rest, and skip equal values. O(n²).
      *11 | Which line limits the water? | Always move the shorter line. O(n).
      75 | There are only three values. | Keep three regions with low, mid, high. Swap 0s to the front and 2s to the back in one pass.
      18 | It is 3Sum with one more loop. | Fix two numbers, two-pointer the rest, skip duplicates, and use 64-bit sums. O(n³).
      *42 | The water above a bar depends on the lower of its two tallest sides. | Track leftMax and rightMax. Settle whichever side is lower, since its limit is known. O(n), O(1).`}],[`sliding-window`,`Sliding Window`,{line:`Keep one moving block up to date, rather than recalculating every block.`,use:5,level:`Beginner`,time:`O(n)`,space:`O(1) to O(k)`,tags:[`Sliding Window`],lessons:[`sliding-window`],demo:`sliding-window/3`,idea:`
      Neighbouring blocks of an array share almost everything. When the block moves by one, only one item enters and one leaves, so update the total rather than rebuilding it.
      For a **variable window**, grow the right edge one step at a time. When the window breaks the rule, move the left edge until it is valid again. Each edge only moves forward, so the total work is \`O(n)\`.
      ! This works when growing the window can only make it worse and shrinking can only make it better (or the reverse). If that is not true, the window does not know which way to move.`,when:[`"Longest", "shortest" or "number of" substrings or subarrays with a rule`,`A fixed block size k`,`The rule is about distinct items, counts, or a sum of positive numbers`],not:[`Sums with negative numbers: use prefix sums with a map`,`Subsequences, where you may skip items: usually dynamic programming`,`The maximum inside each window: add a monotonic deque`],think:[`Is the block continuous? If not, stop here.`,`What small summary tells me whether the window is valid?`,`How does the summary change when an item enters or leaves?`,`Am I looking for the longest (record after shrinking) or the shortest (record while shrinking)?`],example:{ask:`Find the longest part of a string with no repeated letter.`,brute:`Check every substring: O(n²) blocks, with a scan for each.`,waste:`If "abca" already has a repeat, every longer block from the same start has it too.`,fix:`Keep letter counts for the window. Add the right letter; while it appears twice, remove from the left. Record the length. O(n).`},variants:[[`Fixed size`,`Add the new item, drop the item k places back.`],[`Longest valid`,`Shrink while invalid, then record.`],[`Shortest valid`,`Record while valid, then shrink.`],[`Exactly k`,`Count windows with at most k, minus windows with at most k − 1.`]],traps:["Using `if` where `while` is needed to shrink.",`Window length is right − left + 1, not right − left.`,`Trying it on sums with negative numbers.`,`Leaving zero counts in the map, so its size is wrong.`],problems:`
      643 | The window size is fixed. | Slide: add the new item, subtract the one leaving. O(n).
      *3 | When the new letter repeats, which edge must move? | Shrink from the left until the letter is unique, then record. O(n).
      *424 | A window is fixable when its length minus its most common letter is at most k. | Track the highest count seen; shrink when length − count > k.
      567 | A permutation has a fixed length and fixed letter counts. | Slide a window the size of s1 and compare 26 counts.
      209 | All numbers are positive, so a bigger window has a bigger sum. | Grow until the sum reaches the target, then shrink while it still does. O(n).
      904 | Two baskets means at most two distinct values. | Keep counts; shrink while there are more than two kinds.
      *76 | Track how many required letters are satisfied. | Grow until everything is covered, then shrink while it stays covered, recording the shortest. O(n + m).
      992 | "Exactly k" is hard to slide. "At most k" is easy. | atMost(k) − atMost(k − 1). O(n).`}],[`prefix-sum`,`Prefix Sum & Difference`,{line:`Store running totals, so any range is one subtraction.`,use:4,level:`Beginner`,time:`O(n)`,space:`O(n)`,tags:[`Prefix Sum`],lessons:[`prefix-sums`],demo:`prefix-sums/4`,idea:"\n      The sum of items `l` to `r` is the total up to `r` minus the total before `l`. Build the running totals once and every range question becomes a single subtraction.\n      The bigger trick is joining it with a **hash map**. A block sums to `k` exactly when two running totals differ by `k`. So at each position, ask how many earlier totals equal `prefix − k`.\n      A **difference array** is the reverse: to add a value to a whole range, mark only its start and end, then take running totals at the finish.\n      ! If a question is about the sum of a continuous block, rewrite it as a question about two prefix sums.",when:[`Many range-sum questions on data that does not change`,`Count subarrays with a given sum, including negatives`,`Equal numbers of two things, or divisible sums`,`Many "add to this whole range" updates`],not:[`The data changes between questions: use a Fenwick or segment tree`,`All values are positive and you want the shortest block: a window uses less memory`],think:[`Can I write the condition as prefix[r] − prefix[l] = something?`,`What do I need to know about earlier prefixes: a count, the first position, or a remainder?`,`What is the prefix before any item? Put it in the map first.`],example:{ask:`Count the subarrays that add up to k. Numbers may be negative.`,brute:`Try each start and extend: O(n²).`,waste:`You add up the same numbers for every start.`,fix:`Keep a running total and a map of how often each earlier total appeared. Add count[total − k] at each step. O(n).`},variants:[[`With a map`,`Count or find blocks with an exact sum.`],[`Remainders`,`Two prefixes with the same remainder enclose a divisible block.`],[`Turn 0 into −1`,`Equal 0s and 1s becomes a sum of zero.`],[`2D prefix`,`Rectangle sums from four corners.`],[`Products`,`Combine the product from the left with the product from the right.`]],traps:[`Forgetting the empty prefix: the map starts with {0: 1}.`,`Off by one between prefix[r] and prefix[r + 1]. Pick one meaning and write it down.`,`Negative remainders in Java and C++: use ((x % k) + k) % k.`],problems:`
      303 | Answer a range question without looping. | Build prefix totals once; each query is one subtraction.
      724 | The right side is the total minus the left side minus the item. | Walk with a left sum and compare. O(n), O(1).
      *238 | What do you need from the left, and what from the right? | Multiply a left product pass by a right product pass. No division.
      *560 | Which earlier prefix would make a block of sum k end here? | Map of prefix counts, seeded with {0: 1}. O(n).
      525 | Count 0 as −1. | Find the farthest two equal prefix sums by storing each one's first position.
      974 | When do two prefixes enclose a multiple of k? | Count prefixes by remainder; equal remainders pair up.
      304 | Think of the area from the top-left corner. | 2D prefix: whole minus top minus left plus the corner removed twice.
      1109 | Each booking changes a whole range. | Difference array: add at the start, subtract after the end, then take running totals.
      2483 | For each closing hour, what is the cost before and after it? | Combine a prefix count of N with a suffix count of Y.`}],[`kadane`,`Running Best (Kadane)`,{line:`Carry the best answer that ends right here, and keep the best ever seen.`,use:4,level:`Beginner`,time:`O(n)`,space:`O(1)`,tags:[],lessons:[`kadane`],demo:`kadane/3`,idea:`
      To find the best block, do not ask where it starts. Ask: what is the best block that **ends here**? There are only two choices: extend the best block that ended one step earlier, or start fresh with this item.
      The answer overall is the best of all those "ends here" values.
      ! A negative running total can only hurt whatever comes next. Drop it.
      This is dynamic programming with a single variable, and the same idea covers "best buy before today" and "best so far".`,when:[`The best sum or product of a continuous block`,`The best difference where one item comes before another`,`One pass with O(1) memory is expected`],not:[`The block must have an exact sum: use prefix sums with a map`,`You may skip items freely: that is linear dynamic programming`,`Block length limits: use a window or a deque`],think:[`If I must include this item, what is the best result ending here?`,`What one or two numbers from the previous step do I need?`,`Could a bad value become good later, as a negative does in a product?`],example:{ask:`Find the largest sum of any continuous block.`,brute:`Try every start and end: O(n²).`,waste:`A block that begins with a negative total is always beaten by one that drops it.`,fix:`here = max(x, here + x), best = max(best, here). One pass.`},variants:[[`Best trade`,`Track the cheapest price so far.`],[`Products`,`Track the highest and the lowest, since a negative swaps them.`],[`Circular`,`The best block wraps around when total − (smallest block) is larger.`],[`2D`,`Fix two rows, add up the columns between them, then run Kadane.`]],traps:[`Starting best at 0, which is wrong when every number is negative.`,`In the circular version, taking the whole array as the "smallest block" when all are negative.`],problems:`
      *121 | If you sell today, when should you have bought? | Keep the lowest price so far and the best difference. O(n).
      *53 | Should this item join the previous block or start alone? | here = max(x, here + x). O(n).
      *152 | A very negative product is one negative number away from great. | Track both the max and the min ending here.
      918 | If the best block wraps, what does it leave out? | Answer is max(best, total − smallest), unless everything is negative.
      1014 | Split the score into a left part and a right part. | Keep the best value[i] + i so far and add value[j] − j.
      2321 | Swapping a range is gaining the sum of differences. | Kadane on b − a and on a − b, added to the original totals.`}],[`cyclic-sort`,`Index as a Hash`,{line:`When values are 1 to n, the array itself can be your hash table.`,use:2,level:`Intermediate`,time:`O(n)`,space:`O(1)`,tags:[],lessons:[`arrays`],demo:_i,idea:"\n      If an array of length `n` holds numbers from 1 to `n`, every value has a natural home: value `v` belongs at index `v − 1`.\n      **Cyclic sort** swaps each value home. Afterwards, any index holding the wrong value points straight at a missing or repeated number.\n      **Sign marking** does the same without moving anything: to record that `v` exists, make the number at index `v − 1` negative.\n      ! Each swap puts at least one value in its final place, so there are fewer than `n` swaps even though the loops are nested.",when:[`Values are limited to 1…n or 0…n`,`"Missing", "duplicate" or "first missing" number`,`O(n) time and O(1) extra memory are both required`],not:[`Values can be anything: use a set`,`You may not change the array: use fast and slow pointers, XOR or a sum`],think:[`Is the range of values tied to the length?`,`Where does value v belong?`,`Am I allowed to change the input?`,`After placing everything, what does a wrong index tell me?`],example:{ask:`Find the smallest positive number missing from an unsorted array, in O(n) time and O(1) memory.`,brute:`Check 1, 2, 3… by scanning each time: O(n²). A set is O(n) but uses memory.`,waste:`The answer must be between 1 and n + 1, so most values do not matter.`,fix:`Swap each value in 1…n to index v − 1. The first index with the wrong value gives the answer.`},variants:[[`Swap home`,`Rearranges the array fully.`],[`Sign marking`,`Keeps positions; take absolute values when reading.`],[`Follow the links`,`Treat values as "next" pointers and find the cycle.`]],traps:[`Looping forever on duplicates: compare with the value at the home index, not with i.`,`Forgetting abs() after marking signs.`,`Off by one between 0…n and 1…n.`],problems:`
      *268 | What should the total have been? | Expected sum minus actual, or XOR everything. O(1) memory.
      *448 | Use the sign at each index as a tick mark. | Mark index |v| − 1 negative; indexes that stay positive are missing.
      645 | One home is claimed twice and one is empty. | Swap each value home, then read off the wrong index.
      442 | What does it mean if a mark is already there? | Sign marking: an already negative home means v is a repeat.
      *41 | The answer lies between 1 and n + 1. | Swap values home, ignoring anything out of range. O(n), O(1).`}],[`intervals`,`Intervals & Sweep Line`,{line:`Sort the ranges, then compare each one only with the last.`,use:4,level:`Intermediate`,time:`O(n log n)`,space:`O(n)`,tags:[`Line Sweep`],lessons:[`greedy`],demo:`greedy/5`,idea:`
      Ranges in random order could overlap with anything. Once they are **sorted by start**, a new range can only overlap the block you are currently building. One pass is enough.
      Two ranges overlap when each starts before the other ends: \`a.start < b.end and b.start < a.end\`.
      For "how many at once", think of a **sweep line**. Turn each range into two events, +1 at its start and −1 at its end. Sort the events and keep a running count.
      ! Sort by start to merge. Sort by end to choose the most that fit.`,when:[`Meetings, bookings, time ranges, line segments`,`"Merge", "insert", "overlap", "minimum rooms"`,`The busiest moment or the peak number`],not:[`Ranges arrive one by one with queries between: use a sorted map or a segment tree`,`Ranges have a value to maximise: sort, then use DP with binary search`],think:[`Do touching ranges count as overlapping?`,`Should I sort by start or by end?`,`What do I need to remember from earlier ranges: just the latest end, or all active ends?`],example:{ask:`Merge all overlapping ranges.`,brute:`Compare every pair and repeat until nothing changes: O(n²) or worse.`,waste:`You compare ranges that are nowhere near each other.`,fix:`Sort by start. If the next range starts before the last one ends, extend it; otherwise begin a new one. O(n log n).`},variants:[[`Merge`,`Sort by start, extend the last block.`],[`Choose the most`,`Sort by end, keep whatever fits.`],[`Peak count`,`Sweep events, or a min-heap of end times.`],[`Two sorted lists`,`Two pointers; move the one that ends first.`]],traps:[`When merging, use max(end, newEnd): the new range may sit inside the old one.`,`Getting ties wrong in a sweep: if touching is allowed, process −1 before +1.`,`Sorting by start when choosing the most: one long early range ruins it.`],problems:`
      *56 | After sorting by start, what can the next range overlap? | Extend the last block or start a new one. O(n log n).
      *57 | Split the ranges into before, overlapping and after. | Copy those before, merge those that overlap, copy the rest. O(n).
      *435 | Removing the fewest means keeping the most. | Sort by end and keep whatever fits; the answer is n − kept.
      452 | One arrow should burst as many as possible. | Sort by end; shoot at the end, skip all that contain it.
      986 | Both lists are already sorted. | Two pointers: overlap is max of starts to min of ends; move the one ending first.
      1094 | Passengers get on and off at points on a line. | Difference array or sweep; the running count must stay within capacity.
      729 | Would the new booking overlap its neighbours? | Keep bookings sorted and check only the one before and the one after.
      2402 | You need free rooms and the earliest finishing room. | Sort by start, with one heap of free rooms and one heap of (end, room).`}],[`matrix`,`Matrix Walking`,{line:`Treat rows, columns and diagonals as simple index rules.`,use:3,level:`Beginner`,time:`O(rows × cols)`,space:`O(1)`,tags:[`Matrix`],lessons:[`arrays`],demo:vi,idea:`
      These problems test careful indexing more than clever algorithms. The trick is to find a rule that keeps the indexes simple.
      For **spirals**, keep four walls (top, bottom, left, right) and move a wall inwards after walking along it. For **rotation**, combine two easy moves: swap across the diagonal, then reverse each row.
      Cells on the same "\\" diagonal share \`r − c\`. Cells on the same "/" diagonal share \`r + c\`.
      ! When you need to mark rows and columns without extra memory, use the first row and first column as your notes.`,when:[`Rotate, spiral, transpose or zero out a grid`,`Work in place on a grid`,`A grid that is sorted by rows or columns`],not:[`Regions or connected cells: use DFS or BFS`,`Fewest steps through a grid: use BFS`,`Best path moving only right and down: use grid DP`],think:[`Can I break it into layers, or into two simple moves?`,`What stays constant along this line of cells?`,`If I overwrite a cell now, will I need its old value later?`],example:{ask:`Rotate an n × n picture by 90 degrees, in place.`,brute:`Copy to a new grid where new[c][n − 1 − r] = old[r][c]. This takes O(n²) memory.`,waste:`The second grid is only there to avoid overwriting.`,fix:`Transpose by swapping across the diagonal, then reverse every row. Both moves are in place.`},variants:[[`Four walls`,`Spiral reading and spiral filling.`],[`Transpose and reverse`,`All rotations and flips.`],[`Staircase search`,`Start at the top-right: too big goes left, too small goes down.`],[`State in spare bits`,`Store the old and new value in one cell.`]],traps:[`In a spiral, reading a single leftover row or column twice. Check the walls again.`,`Transposing the whole grid, which swaps everything back. Only do c > r.`,`Assuming the grid is square.`],problems:`
      867 | Cell (r, c) goes to (c, r). | Build a cols × rows grid.
      *54 | Keep four walls and move them in. | Walk top, right, bottom, left; check that walls have not crossed before the last two.
      *48 | Find two simple flips that make a rotation. | Transpose, then reverse each row.
      *73 | Where can you keep notes for free? | Use the first row and column as markers, with a flag for each of them.
      240 | Start where one direction is smaller and the other is bigger. | From the top-right, go left if too big, down if too small. O(m + n).
      289 | Every cell must update at the same moment. | Store the next state in the second bit, then shift all cells.
      498 | Cells on one diagonal share r + c. | Group by r + c and reverse every other group.`}]],Mi=[[`binary-search`,`Binary Search`,{line:`One question throws away half of what is left.`,use:5,level:`Beginner`,time:`O(log n)`,space:`O(1)`,tags:[`Binary Search`],lessons:[`binary-search`],demo:`binary-search/4`,idea:'\n      Binary search is not really about sorted arrays. It needs a yes/no question whose answers look like `no no no yes yes yes`. You are finding the **first yes**.\n      Sorted data gives you such a question for free: "is this value at least the target?" But so do rotated arrays, peaks and many other shapes.\n      Pick one template and always use it. With `lo < hi`, `hi = mid` and `lo = mid + 1`, the two ends meet exactly on the first yes.\n      ! Every loop must make the range smaller. If `lo = mid` is possible with two items left, you can loop forever.',when:[`The data is sorted, or sorted and then rotated`,`O(log n) is asked for`,`Find the first, last or nearest position`,`Any property that flips once from false to true`],not:[`Unsorted data with no flip: sort it first or use a hash map`,`A linked list: you cannot jump to the middle cheaply`],think:[`What yes/no question flips exactly once?`,`Do I want the first yes or the last no?`,`Can the answer be past the end of the array?`,`With two items left, does each branch shrink the range?`],example:{ask:`Find the first and last position of a value in a sorted array with repeats.`,brute:`Scan the whole array: O(n). Finding one match and walking outwards is also O(n) if all are equal.`,waste:`The walk ignores that the array is sorted.`,fix:`Run lower_bound(x) for the first position, and lower_bound(x + 1) − 1 for the last. O(log n).`},variants:[[`First yes`,`The general template. Use it by default.`],[`Exact match`,`lo <= hi, return when equal.`],[`Rotated array`,`One half is always sorted; check whether the target is inside it.`],[`Peak`,`Compare with the neighbour and walk uphill.`],[`Cut two arrays`,`Binary search how many items to take from the shorter one.`]],traps:[`(lo + hi) can overflow in Java and C++: use lo + (hi − lo) / 2.`,`Mixing the two templates: lo <= hi goes with mid ± 1 on both sides.`,`Not checking that the returned index is in range and really matches.`],problems:`
      *704 | Compare with the middle and drop a half. | The basic template. O(log n).
      35 | You want the first value that is at least the target. | lower_bound, which may be the end of the array.
      *34 | Run two searches, not one. | lower_bound(x), then lower_bound(x + 1) − 1.
      74 | The rows joined together form one sorted array. | Search 0…m·n − 1 and turn mid into (mid / n, mid % n).
      *153 | Compare the middle with the last item. | If nums[mid] > nums[hi] the minimum is to the right; otherwise it is mid or left.
      *33 | At least one half is sorted. | Check whether the target lies inside the sorted half; keep or drop it.
      162 | Uphill always leads to a peak. | If nums[mid] < nums[mid + 1] go right; otherwise go left.
      981 | Times are added in increasing order. | Map each key to a list, then search for the last time that is not later.
      *4 | Choose how many items the left half takes from each array. | Search the cut in the shorter array until both left maxima are below both right minima. O(log min(m, n)).`}],[`binary-search-answer`,`Binary Search on the Answer`,{line:`Guess the answer, check whether it works, then halve the range of guesses.`,use:4,level:`Intermediate`,time:`O(n log range)`,space:`O(1)`,tags:[],lessons:[`binary-search`],demo:`binary-search/5`,idea:'\n      Some answers are hard to build but easy to **check**. "What is the smallest speed that finishes in time?" is hard. "Does speed 7 finish in time?" is one simple loop.\n      If a speed works, every faster speed works too. That is the `no no yes yes` shape, so binary search the speed itself, not the array.\n      ! The whole problem becomes writing one function: `works(guess)`.',when:[`"Minimise the maximum" or "maximise the minimum"`,`"Smallest capacity, speed or time so that…"`,`The answer is a number in a known range, and checking one value is easy`],not:[`Working guesses are not all on one side`,`The check itself is as hard as the problem`],think:[`What number am I being asked for?`,`If a value works, does everything above it (or below it) also work?`,`What is the smallest and largest possible answer?`,`How do I check one value in O(n)? Usually by being greedy.`],example:{ask:`Split an array into k continuous parts so that the largest part sum is as small as possible.`,brute:`Try every way to place the cuts: exponential.`,waste:`You try cuts without knowing what limit you are aiming for.`,fix:`Guess a limit. Fill each part until the next item would break it, and count the parts. Too many parts means the limit is too small. O(n log sum).`},variants:[[`Smallest that works`,`Speeds, capacities, days.`],[`Largest that works`,`Spacing items far apart; round mid up.`],[`Count below`,`Find the k-th value by counting how many are at most mid.`]],traps:[`Bad bounds: the low end for capacity must be the largest single item.`,`With "largest that works", use mid = lo + (hi − lo + 1) / 2, or it loops forever.`,`Overflow in the check. Use 64-bit totals.`],problems:`
      69 | Which numbers have a square that is not too big? | Largest m with m·m <= x, in 64-bit.
      *875 | Can she finish at speed s? | Search 1…max pile; hours are the rounded-up divisions.
      *1011 | Given a capacity, how many days do you need? | Search from the heaviest item to the total, loading greedily.
      1482 | On day d, which flowers are ready? | Search the day; count runs of k flowers that have bloomed.
      1552 | If balls are at least d apart, how many fit? | Largest d that fits m balls, placing each as early as possible.
      378 | Count how many values are at most x. | Search the value range; count with a staircase walk. O(n log range).
      *410 | Guess the largest allowed sum. | Same check as shipping packages, with k parts.
      719 | Guess a distance and count the pairs within it. | Sort; a window counts pairs in O(n).`}]],Ni=[[`fast-slow`,`Fast & Slow Pointers`,{line:`Two runners at different speeds reveal loops and middles without extra memory.`,use:3,level:`Beginner`,time:`O(n)`,space:`O(1)`,tags:[],lessons:[`fast-slow`],demo:`fast-slow/3`,idea:`
      Move one pointer one step at a time and another two steps. When the fast one reaches the end, the slow one is at the **middle**.
      If there is a **loop**, the fast one never reaches the end. Inside the loop the gap closes by one each step, so they must meet.
      To find where the loop starts, send one pointer back to the head and move both one step at a time. They meet at the entrance.
      ! Anything with a single "next" is a linked list in disguise: a number that maps to another number, or an array whose values are indexes.`,when:[`Does a linked list have a cycle, and where?`,`Find the middle or the k-th node from the end in one pass`,`A repeated process that may fall into a loop`],not:[`You may use memory: a set is simpler`,`The nodes have several neighbours: use graph cycle detection`],think:[`Does every item have exactly one next?`,`Do I need to know whether there is a loop, or where it starts?`,`For an even length, which of the two middles do I want?`],example:{ask:`An array of n + 1 numbers from 1 to n has one repeated value. Find it without changing the array or using extra memory.`,brute:`Compare every pair: O(n²).`,waste:`It ignores that every value is also a valid index.`,fix:`Treat nums[i] as the next pointer from i. Two indexes holding the same value lead to the same node, which is the entrance of a loop. Find it with fast and slow.`},variants:[[`Middle`,`Stop when fast runs out.`],[`Cycle and its start`,`Meet, reset one to the head, walk together.`],[`Gap of k`,`Start one pointer k steps ahead to find the k-th from the end.`],[`Numbers as a list`,`Happy number, duplicate number.`]],traps:[`Check fast and fast.next before moving two steps.`,`Comparing values rather than nodes.`,`Removing the head: use a dummy node in front.`],problems:`
      *141 | What happens to two runners on a circular track? | If fast meets slow, there is a loop. O(1) memory.
      *876 | When fast has gone twice as far… | Return slow when fast runs out.
      202 | The sequence of sums either reaches 1 or repeats. | Run fast and slow on the digit-square function.
      234 | You cannot walk backwards, but you can change the list. | Find the middle, reverse the second half, then compare.
      *19 | Keep a gap of n between two pointers. | Dummy node; move the first n + 1 ahead, then move both.
      *142 | After they meet, where is the entrance? | Reset one to the head; step both by one until they meet.
      *287 | Each value points to an index. | Floyd's cycle detection on i → nums[i]; the entrance is the repeat.`}],[`list-reversal`,`Linked List Rewiring`,{line:`Change the arrows in place, one careful step at a time.`,use:4,level:`Beginner`,time:`O(n)`,space:`O(1)`,tags:[`Linked List`],lessons:[`linked-lists`],demo:`linked-lists/4`,idea:"\n      Reversing a list is four small moves: save the next node, point the current one back, step `prev` forward, step `head` forward. Most harder list problems are this plus finding the right place to start and stop.\n      A **dummy node** in front of the head removes nearly every special case, because the first real node now has something before it.\n      ! Draw three nodes and the arrows before writing code. You lose the rest of the list the moment you overwrite `next` without saving it.",when:[`Reverse a whole list, part of it, or groups`,`Reorder, swap or merge nodes without extra memory`,`A list problem that says "in place"`],not:[`You need random access: copy the values to an array`,`Only values matter and memory is free: an array is quicker to write`],think:[`Might the head change? Then add a dummy node.`,`Which nodes sit just before and just after the part I am changing?`,`Which pointer must I save before I overwrite it?`,`Is this three simple steps: split, reverse, merge?`],example:{ask:`Reorder 1→2→3→4→5 into 1→5→2→4→3.`,brute:`For each front node, walk to the end to fetch the last one: O(n²).`,waste:`You walk the same nodes again to reach the end.`,fix:`Find the middle, reverse the second half, then weave the two halves together. Three easy O(n) steps.`},variants:[[`Whole list`,`prev, current, next.`],[`Between two positions`,`Pull nodes to the front of the section one at a time.`],[`Groups of k`,`Check that k nodes exist, reverse them, reconnect.`],[`Split, reverse, merge`,`Palindromes and reordering.`]],traps:[`Losing the rest of the list: save next first.`,`Not ending the new tail with null, which makes a loop.`,`Returning the old head rather than dummy.next.`],problems:`
      *206 | Save, flip, step, step. | Iterate with prev and current. O(1) memory.
      *21 | Always attach the smaller front node. | Dummy node and tail pointer. O(m + n).
      2 | Add digit by digit, as you do on paper. | Walk both lists with a carry, and do not forget the last carry.
      24 | Work on pairs, holding the node before them. | Dummy node; rewire prev → b → a → rest.
      *92 | Find the node just before the section. | Move each next node to the front of the section.
      *143 | Split it into three known problems. | Middle, reverse the second half, weave.
      138 | How do you find the copy of a node? | Map old node to new node, or weave copies between the originals for O(1) memory.
      148 | Which sort suits a list? | Merge sort: split at the middle, sort both, merge. O(n log n).
      *25 | Make sure k nodes remain before reversing. | Reverse each full group and join it to the previous group's tail.`}],[`stack`,`Stack: Matching & Parsing`,{line:`The most recent unfinished thing is the first one you finish.`,use:4,level:`Beginner`,time:`O(n)`,space:`O(n)`,tags:[`Stack`],lessons:[`stacks`],demo:`stacks/2`,idea:`
      Use a stack whenever the newest open item must close first: brackets, nested expressions, folders, undo.
      When you enter something nested, **push** what you were doing. When it closes, **pop** and combine the result with what was waiting.
      ! Ask "when I reach this character, which earlier thing does it belong to?" If the answer is always the latest unfinished one, it is a stack.`,when:[`Nested or matching pairs`,`Evaluate or decode an expression`,`Cancel neighbours, undo, or go back`],not:[`You match the oldest first: that is a queue`,`You look for the next larger or smaller value: use a monotonic stack`],think:[`What do I push: the item, its index, or the state so far?`,`What event makes me pop?`,`What is left on the stack at the end, and is that valid?`],example:{ask:`Decode "3[a2[c]]" into "accaccacc".`,brute:`Find an innermost bracket, expand it, and rescan the string each time.`,waste:`You re-read the outer text for every inner bracket.`,fix:`At "[", push the text so far and the number. At "]", pop them and append the repeated inner text. One pass over the input, plus the output size.`},variants:[[`Matching`,`Push openers, pop on closers.`],[`Saved state`,`Push (text so far, count) when going deeper.`],[`Evaluate`,`Push numbers; × and ÷ act on the top at once.`],[`Extra info per level`,`Store the minimum so far next to each value.`]],traps:[`Popping an empty stack.`,`Forgetting to check that the stack is empty at the end.`,`Swapping operands: the first pop is the right-hand side.`,`Numbers with more than one digit.`],problems:`
      *20 | What must a closing bracket match? | Push openers; each closer must match the top. The stack ends empty.
      1047 | Compare with the last letter you kept. | Pop if equal to the top; otherwise push.
      *155 | What was the minimum when each item was pushed? | Store (value, minimum so far) pairs.
      *150 | Operators use the two latest numbers. | Push numbers; pop two, apply, push. Mind the order.
      71 | ".." undoes the last folder. | Split by "/", push names, pop on "..".
      *394 | What must you remember when a bracket opens? | Push the text so far and the repeat count; combine on "]".
      735 | Only a right-mover followed by a left-mover can collide. | While the top moves right and is smaller, pop it; handle equal sizes.
      227 | × and ÷ bind to the number just before. | Push signed numbers; apply × and ÷ to the top; sum at the end.
      224 | A bracket starts a new small calculation. | Push the result and sign at "("; combine at ")".`}],[`monotonic-stack`,`Monotonic Stack & Deque`,{line:`Keep a waiting list in sorted order, so each item meets its answer once.`,use:4,level:`Intermediate`,time:`O(n)`,space:`O(n)`,tags:[`Monotonic Stack`,`Monotonic Queue`],lessons:[`monotonic-stack`,`queues`],demo:`monotonic-stack/2`,idea:`
      "For every item, find the next bigger one" looks like a nested loop. Instead, keep a stack of items still **waiting** for an answer. When a bigger value arrives, it is the answer for everything smaller on top, so pop them all.
      The stack stays sorted by itself, and each item is pushed once and popped at most once. The total is \`O(n)\`.
      A **monotonic deque** adds one move: drop items from the front when they leave the window. The front is always the window's maximum.
      ! If an older item is also worse, it can never be useful again. Throw it away.`,when:[`Next or previous greater or smaller element`,`Largest rectangle, trapped water, stock spans`,`The max or min of every window of size k`,`Remove digits or letters to get the smallest result`],not:[`You need the k-th largest, not the largest: use a heap`,`You need any larger value, not the nearest: a running max is enough`],think:[`What is each item waiting for?`,`Which items does the new value make useless?`,`Should the stack increase or decrease?`,`Do I need values, or indexes to measure distance?`],example:{ask:`Find the largest rectangle in a bar chart.`,brute:`For each bar, walk left and right until a shorter bar: O(n²).`,waste:`The walks cross the same bars again and again.`,fix:`Keep a stack of rising bars. A shorter bar ends every taller one: pop it, and its width runs from the new top to the current position. O(n).`},variants:[[`Next greater`,`Keep a decreasing stack and pop when a bigger value arrives.`],[`Next smaller`,`Keep an increasing stack.`],[`Circular`,`Walk the array twice with i % n.`],[`Both sides`,`On a pop, the new top is the left limit and the current index is the right limit.`],[`Window max`,`A deque of indexes with decreasing values.`]],traps:[`Mishandling equal values: when counting both sides, use < on one and <= on the other.`,`Items left on the stack at the end have no answer. Set a default.`,`Storing values when you need distances.`],problems:`
      *496 | Solve for the big array first, then look up. | Monotonic stack into a map of value → next greater.
      *739 | Which days are still waiting for warmth? | Stack of indexes; pop when a warmer day comes and record the distance.
      503 | Walk the circle twice. | Loop to 2n with i % n; only push in the first round.
      901 | Absorb all the smaller days at once. | Store (price, span) and add up the spans you pop.
      402 | A bigger digit in front of a smaller one should go. | Pop bigger digits while k > 0; strip leading zeros.
      907 | In how many subarrays is this the minimum? | Distance to the smaller on the left × distance to the smaller on the right.
      *84 | What ends a bar's rectangle? | Increasing stack; on a pop the width lies between the new top and i.
      *239 | Which items can never be the maximum again? | Decreasing deque of indexes; the front is the max. O(n).`}]],Pi=[[`tree-dfs`,`Tree DFS`,{line:`Trust the recursion: solve both children, then combine.`,use:5,level:`Beginner`,time:`O(n)`,space:`O(height)`,tags:[`Binary Tree`,`Depth-First Search`],lessons:[`tree-traversals`,`recursion`],demo:`tree-traversals/5`,idea:`
      Almost every tree problem is: "if my children gave me their answers, how would I build mine?" Write that single step and the base case for an empty node. Recursion does the rest.
      Information moves in two directions. **Down** through parameters, such as the path sum so far. **Up** through return values, such as the height.
      ! In harder problems, what you **return** to the parent is different from what you **record** as the answer. A path can bend at a node, but the parent can only continue one straight side.`,when:[`Depth, balance, paths, sums or subtrees`,`Compare two trees`,`Build a tree from traversals`,`Common ancestors`],not:[`Level-by-level questions: use BFS`,`The nearest leaf: BFS can stop early`,`Very deep trees that could overflow the stack: use your own stack`],think:[`What is the answer for an empty node?`,`What do I need from each child?`,`Does anything have to come from above?`,`Is what I return the same as what I am asked for?`],example:{ask:`Find the longest path between any two nodes.`,brute:`For every node, compute the heights of both sides: O(n²).`,waste:`The height of each subtree is worked out again for every ancestor.`,fix:`Compute height once, from the bottom up. At each node record left + right, and return 1 + max(left, right). O(n).`},variants:[[`Top-down`,`Pass information down: path sums, allowed ranges.`],[`Bottom-up`,`Return information up: height, balance, sums.`],[`Return one, record another`,`Diameter, maximum path sum.`],[`Build`,`The root splits the traversal into left and right.`]],traps:[`A leaf has no children at all. A node with one child is not a leaf.`,`Calling height() inside another recursion gives O(n²).`,`In path sums, ignore negative sides with max(0, side).`],problems:`
      *104 | If you knew the depth of both children… | 1 + max(left, right).
      *226 | Swap, then let the children do the same. | Swap left and right at every node.
      100 | Two trees match when the roots match and both sides match. | Recurse on both trees together.
      *543 | Where does the longest path bend? | Return height; record left + right.
      112 | Pass down what is left to find. | Subtract the value; check for zero at a leaf.
      *236 | What does it mean if the two nodes are found on different sides? | Return the node if found; if both sides return something, this is the ancestor.
      105 | Preorder gives the root; inorder gives the split. | Map inorder positions and build recursively. O(n).
      437 | It is "subarray sum equals k" along a path. | Prefix sums in a map while walking down; undo on the way back.
      *124 | The parent can only use one side. | Return value + max(0, better side); record value + both sides.
      297 | Write down the empty children too. | Preorder with a marker for null; read it back in the same order.`}],[`tree-bfs`,`Tree BFS (Level Order)`,{line:`Visit a tree floor by floor with a queue.`,use:4,level:`Beginner`,time:`O(n)`,space:`O(width)`,tags:[`Breadth-First Search`],lessons:[`level-order`],demo:`level-order/2`,idea:`
      Put the root in a **queue**. Repeatedly take from the front and add the children to the back. Nodes come out in order of depth.
      The one trick to learn: at the start of each round, the queue holds exactly one full level. Read its size first, process that many nodes, and you have separated the levels.
      ! The first time BFS reaches a leaf, that is the shallowest leaf. DFS would have to look everywhere.`,when:[`"Level", "row", "depth", "layer"`,`The view from the side, or the widest level`,`The minimum depth`,`Connect neighbours on the same level`],not:[`Path sums and heights: DFS is shorter`,`Very wide trees when memory is tight`],think:[`Do I need to know where each level ends?`,`What do I want from a level: all of it, the last, the sum, or the maximum?`,`Can I stop early?`],example:{ask:`List what you see when looking at a tree from the right.`,brute:`Collect all levels, then take the last item of each.`,waste:`It stores every level when you need one value from each.`,fix:`Run BFS and keep only the last node of each round. O(n) time.`},variants:[[`Level lists`,`Freeze the queue size for every round.`],[`Zigzag`,`Reverse every other level.`],[`Numbered positions`,`Give children 2i and 2i + 1 to measure width.`],[`Many starts`,`Put several nodes in the queue at the start.`]],traps:[`Reading the queue size inside the loop while it changes.`,`Adding null children.`,`Using a list with pop(0) in Python, which is O(n). Use deque.`],problems:`
      111 | The first leaf you meet is the closest. | BFS, and stop at the first leaf.
      637 | One number for each round. | Level loop with a sum and a count.
      *102 | How do you know where a level ends? | Read the queue size before each round.
      *199 | Which node of a level is visible? | Keep the last node of each round.
      103 | The walk is the same; only the output order changes. | Reverse every other level.
      116 | The level above is already linked. | Use the next pointers of the finished level to link its children. O(1) memory.
      *662 | Empty gaps count, so number the positions. | Children get 2i and 2i + 1; width is last − first + 1. Subtract the first index to avoid overflow.
      863 | Distances go up as well as down. | Record parents, then BFS outward from the target as in a graph.`}],[`bst`,`Binary Search Trees`,{line:`Left is smaller, right is bigger, and inorder is sorted.`,use:4,level:`Beginner`,time:`O(height)`,space:`O(height)`,tags:[`Binary Search Tree`],lessons:[`bst`,`balanced-trees`],demo:`bst/2`,idea:`
      A binary search tree gives you two gifts. First, at any node you know which **side** the target is on, so you walk a single path. Second, an **inorder** walk visits the values in sorted order.
      Most BST problems use one of those. If you find yourself exploring both sides, check whether the order can rule one out.
      ! A node must respect all of its ancestors, not just its parent. Pass the allowed range down.`,when:[`The problem says BST`,`The k-th smallest, the closest, or the next value`,`Range questions on changing sorted data`],not:[`A plain binary tree: there is no order to use`,`You only need exact lookups: a hash map is faster`],think:[`Can I decide between left and right here?`,`Would a sorted list make this easy? Then use inorder.`,`What range of values is allowed at this node?`],example:{ask:`Check whether a tree is a valid BST.`,brute:`For each node, check that its whole left side is smaller and its right side bigger: O(n²).`,waste:`Every value is compared with each ancestor separately.`,fix:`Pass down one range (low, high). Going left lowers the top; going right raises the bottom. O(n).`},variants:[[`Walk one path`,`Search, insert, closest value, ancestor.`],[`Inorder`,`K-th smallest, smallest gap, repair two swapped nodes.`],[`Build balanced`,`The middle of a sorted array becomes the root.`],[`Delete`,`Replace the node with the smallest value on its right.`]],traps:[`Checking only parent and child.`,`Using int limits when values can equal them. Use 64-bit or null.`,`Claiming O(log n) for a lopsided tree: it can be O(n).`],problems:`
      700 | Which side could it be on? | Walk down one path. O(height).
      108 | What root keeps both sides equal? | Take the middle item and recurse.
      530 | The closest pair are neighbours in sorted order. | Inorder walk, comparing with the previous value.
      *98 | Each node has a range it must fit. | Pass (low, high) down.
      *235 | Where do the two values split? | If both are smaller go left; both bigger go right; otherwise stop.
      *230 | Inorder gives sorted order. | Walk inorder with a stack and stop at the k-th.
      *450 | What can replace a node with two children? | Copy the smallest value on the right, then delete that one.
      99 | Two values are out of order in a sorted list. | Walk inorder, note the two places where the order drops, and swap them.`}],[`top-k`,`Top K (Heap)`,{line:`Keep only the best k so far, with the weakest one ready to be replaced.`,use:5,level:`Intermediate`,time:`O(n log k)`,space:`O(k)`,tags:[`Heap (Priority Queue)`,`Quickselect`],lessons:[`heaps`],demo:`heaps/6`,idea:`
      You do not need to sort everything to find the top ten. Keep a heap of size \`k\`. When a new item arrives, push it; if the heap is too big, pop the weakest.
      It feels backwards: for the k **largest**, use a **min**-heap. The smallest of your best k is the one that should leave first, so it must be on top.
      ! A heap is also the tool for "repeatedly take the best one, then put something back".`,when:[`"k largest", "k closest", "k most frequent"`,`Repeatedly take the smallest or largest`,`Data arrives as a stream and you want the best so far`,`Schedule by priority`],not:[`k is close to n: just sort`,`You need one answer from fixed data: quickselect is O(n) on average`,`Counts are small numbers: use buckets`],think:[`What makes one item better than another? That is the key.`,`Which item should leave when there are k + 1?`,`Does the process put items back? Then simulate it with a heap.`],example:{ask:`Return the k most frequent numbers.`,brute:`Count, then sort all the counts: O(n log n).`,waste:`It puts everything in order when you only need the top k.`,fix:`Keep a heap of size k on the counts: O(n log k). Or use the count as an array index (buckets): O(n).`},variants:[[`Size-k heap`,`Works on streams.`],[`Simulation`,`Pop the best, change it, push it back.`],[`Greedy with a heap`,`Take all you can afford, then pick the best.`],[`Quickselect`,`Partition around a pivot and keep one side.`],[`Buckets`,`Index by frequency.`]],traps:[`Using a max-heap of all n items: it works, but takes O(n) memory.`,`Python only has a min-heap (older versions): push negatives for a max-heap.`,`Subtracting in a Java comparator can overflow. Use Integer.compare.`],problems:`
      *703 | Keep only the k best. | Min-heap of size k; the top is the answer.
      1046 | Take the two heaviest, put back the rest. | Max-heap simulation.
      *215 | Do you need the rest to be sorted? | Min-heap of size k, or quickselect.
      *347 | A count can be at most n. | Count, then use buckets by frequency. O(n).
      973 | Compare squared distances; skip the square root. | Max-heap of size k on x² + y².
      *621 | The most frequent task decides the length. | Heap with a cooldown queue, or the formula (max − 1)(n + 1) + ties, and never less than the number of tasks.
      767 | Always place the letter with the most left. | Pop the top letter, append it, and hold it back for one turn.
      1834 | At each moment, choose the shortest available task. | Sort by arrival; heap of (duration, index).
      *502 | Of all the projects you can afford, which is best? | Sort by capital, push the affordable profits to a max-heap, take the top k times.`}],[`two-heaps`,`Two Heaps`,{line:`Split the data into a low half and a high half, and the middle is always on top.`,use:2,level:`Advanced`,time:`O(log n) per add`,space:`O(n)`,tags:[`Data Stream`],lessons:[`heaps`],demo:yi,idea:`
      To know the **median** at any time, you only need the biggest of the small half and the smallest of the big half.
      So keep a **max-heap** for the low half and a **min-heap** for the high half. After each insert, rebalance so the sizes differ by at most one. The median sits on one top, or between the two.
      ! Push every new number through both heaps (into low, move the top to high, then balance). This keeps the order right without any special cases.`,when:[`Running median`,`The median of a sliding window`,`Choose from one group while another waits`],not:[`Data does not change: sort once or use quickselect`,`Values have a small range: count them`],think:[`Do I need the middle, not the extremes?`,`What must stay true: every low item <= every high item, and the sizes are close?`,`Do items leave as well as arrive? Then delete lazily.`],example:{ask:`Numbers arrive one at a time. Report the median after each.`,brute:`Insert into a sorted list: O(n) for each number.`,waste:`It keeps everything in order when only the middle matters.`,fix:`Two heaps of equal size: O(log n) to add, O(1) to read the median.`},variants:[[`Running median`,`Add only.`],[`Sliding median`,`Mark old items as removed and pop them when they reach the top.`],[`Available and busy`,`One heap of free resources, another of finish times.`]],traps:[`Pushing straight into one heap breaks the order between halves.`,`Integer division when averaging two middles.`,`Overflow when adding the two tops.`],problems:`
      1942 | Which chairs are free, and who leaves next? | One heap of free chairs, one of (leave time, chair).
      1882 | Servers are either free or busy. | Heap of (weight, index) for free and (time, weight, index) for busy.
      *295 | You only need the two middle numbers. | Max-heap below, min-heap above, balanced.
      480 | The same, but old numbers leave. | Two heaps with lazy deletion and a balance counter. O(n log n).`}],[`k-way-merge`,`K-way Merge`,{line:`Compare only the front of each sorted list.`,use:3,level:`Intermediate`,time:`O(n log k)`,space:`O(k)`,tags:[],lessons:[`merge-sort`,`heaps`],demo:bi,idea:'\n      With `k` sorted lists, the next smallest item overall must be at the **front** of one of them. Put the k fronts in a heap, pop the smallest, and refill from the list it came from.\n      The heap never holds more than k items, so merging `n` items costs `O(n log k)`.\n      ! Many problems hide sorted lists: rows of a matrix, multiples of a number, or sums of pairs. If you can say "the next candidate after this one", you can k-way merge.',when:[`Merge several sorted lists or files`,`The k-th smallest across sorted rows`,`Generate values in order from several sources`],not:[`Only two lists: two pointers are enough`,`The lists are not sorted`],think:[`What are the sorted lists here? They may be hidden.`,`After I take an item, which one replaces it?`,`What must I store with each value to find its successor?`],example:{ask:`Find the k pairs with the smallest sums from two sorted arrays.`,brute:`Make all m × n pairs and sort them.`,waste:`Most pairs are far too large to matter.`,fix:`Each item of the first array starts a sorted list of sums with the second. Merge those lists and stop after k pops. O(k log k).`},variants:[[`Merge everything`,`Pop until empty.`],[`Stop at k`,`The k-th smallest.`],[`Smallest range`,`Also track the largest front.`],[`Divide and conquer`,`Merge lists in pairs. Same cost, no heap.`]],traps:[`Pushing every item at the start, which wastes memory.`,`Ties in Python tuples compare the next field. Add an index so nodes are never compared.`,`Generating the same candidate twice.`],problems:`
      264 | Every ugly number is an earlier one times 2, 3 or 5. | Merge three lists with three pointers, and move all that tie.
      *373 | Row i is nums1[i] plus each item of nums2. | Heap starts with the first pair of each row; push the next in the row.
      *23 | Which node can be next? | Heap of k front nodes, or merge the lists in pairs. O(n log k).
      632 | A range must touch every list. | Heap of fronts with the current max; move the smallest forward.
      786 | Each denominator gives a sorted list of fractions. | K-way merge over fractions, popping k times.`}],[`trie`,`Trie (Prefix Tree)`,{line:`Words that start the same share the same path.`,use:3,level:`Intermediate`,time:`O(word length)`,space:`O(total letters)`,tags:[`Trie`],lessons:[`tries`],demo:`tries/4`,idea:`
      A hash set tells you whether a whole word exists. It cannot tell you whether any word **starts with** "app" without checking them all. A trie can, because each node stands for a prefix.
      Each step down reads one letter. A flag marks nodes where a word ends, so "car" and "card" can live on the same path.
      ! The real power is stopping early. In a word search, if no word continues with the next letter, the whole branch is dead.`,when:[`Prefix search or autocomplete`,`Search for many words at once`,`Wildcards inside words`,`Maximum XOR, using a trie of bits`],not:[`Only exact lookups: a hash set is simpler`,`One pattern in one text: use KMP`],think:[`Do many words share beginnings?`,`What do I store at a node: an end flag, a count, or the word?`,`Can a failed prefix let me stop a search?`],example:{ask:`Find all the dictionary words hidden in a grid of letters.`,brute:`Search the grid once for each word.`,waste:`"oath" and "oats" repeat the same first steps.`,fix:`Put all words in a trie and walk the grid and trie together. Stop as soon as the trie has no such letter.`},variants:[[`Array of 26`,`Fast, for lowercase letters only.`],[`Map of children`,`Any alphabet, less memory.`],[`Store the word at its end`,`No need to rebuild it.`],[`Bit trie`,`Numbers as 31-step paths; take the opposite bit for XOR.`]],traps:[`Mixing up "prefix exists" and "word exists".`,`Not removing found words, which reports them twice.`,`Memory: 26 pointers for each node adds up.`],problems:`
      *208 | What does a node need to know? | Children and an end flag.
      *211 | A dot can be any child. | DFS over all the children at a dot.
      648 | You want the shortest root. | Walk each word and stop at the first end flag.
      1268 | After each letter you are at one node. | Keep the first three sorted words at each node, or sort and binary search.
      421 | To maximise XOR, want the opposite bit. | Insert numbers as bits and greedily take the opposite branch. O(31n).
      *212 | Walk the grid and the trie at the same time. | Backtrack with a trie node; stop when there is no child, and remove found words.`}]],Fi=[[`components`,`Flood Fill & Components`,{line:`Start anywhere, visit everything connected, and count how often you had to start.`,use:5,level:`Beginner`,time:`O(V + E)`,space:`O(V)`,tags:[`Depth-First Search`,`Graph`],lessons:[`dfs`,`graph-basics`],demo:`dfs/3`,idea:`
      A grid is a graph: each cell is a node, joined to its neighbours. A **flood fill** starts at one cell and spreads to everything it can reach, marking cells so they are never visited twice.
      To count groups, loop over every cell. Each time you find one that is not marked, that is a new group: count it and flood it.
      ! Sometimes it is easier to flood from the answer's opposite. To find regions that are closed in, flood from the **border** and see what was never reached.`,when:[`Count islands, regions, provinces or groups`,`"Connected", "surrounded", "reachable"`,`Copy a graph, or check whether a path exists`],not:[`Fewest steps: use BFS`,`Connections are added over time: use union-find`],think:[`What are the nodes and what are the edges?`,`How do I mark a node as visited: change the grid, or keep a set?`,`Should I start from each cell, or from the border?`,`What should each flood return: nothing, a size, or a flag?`],example:{ask:`From which cells can water flow to both oceans?`,brute:`Flood from every cell and check both: O((mn)²).`,waste:`The same downhill paths are followed from each start.`,fix:`Reverse it. Flood uphill from each ocean, and answer with the cells reached by both. O(mn).`},variants:[[`Count`,`Number of floods started.`],[`Measure`,`Return the size of each flood.`],[`From the border`,`Find what is closed in.`],[`Clone`,`Map each old node to its copy as you go.`],[`Two colours`,`Give neighbours opposite colours; a clash means not bipartite.`]],traps:[`Marking after the recursive calls, which loops forever.`,`Recursion depth on big grids in Python: use a stack or a queue.`,`Forgetting groups that are not connected to your start.`],problems:`
      733 | Spread to neighbours of the same colour. | DFS; stop at once if the new colour equals the old.
      *200 | How many times must you start a flood? | Loop over all cells; sink each island you find.
      695 | Let each flood return its size. | 1 + the four neighbours.
      547 | Each city is a node, and the matrix says who is linked. | Count the DFS starts.
      *133 | You will meet the same node again. | Map original → copy; save the copy before visiting neighbours.
      *130 | Which regions are safe? | Mark from the border; flip everything that was not reached.
      *417 | Go from the oceans uphill. | Two floods, and take the cells in both.
      785 | Neighbours must be on opposite sides. | Colour with 0 and 1; a clash means no.
      827 | Give every island a number and a size. | Label islands, then try each 0 and add up its distinct neighbours.`}],[`shortest-steps`,`BFS: Fewest Steps`,{line:`Spread out in rings; the first time you arrive is the shortest way.`,use:5,level:`Intermediate`,time:`O(V + E)`,space:`O(V)`,tags:[`Breadth-First Search`,`Shortest Path`],lessons:[`bfs`],demo:`bfs/5`,idea:`
      When every move costs the same, BFS visits everything one step away, then everything two steps away, and so on. So the first time it reaches a node is by a shortest path.
      The nodes do not have to be places. They can be **states**: a word, the position of a lock, or a cell plus how many walls you may still break.
      If there are many starting points, put them **all** in the queue at the start. They spread together, and each cell gets the distance to its nearest start.
      ! Mark a node when you add it to the queue, not when you take it out. Otherwise the same node is added many times.`,when:[`"Fewest moves", "shortest", "minimum number of changes"`,`Every move has the same cost`,`Something spreads from several places at once`,`A puzzle with states and moves`],not:[`Moves have different costs: use Dijkstra`,`You need every path: use backtracking`,`You only need to know whether it is reachable: DFS is fine`],think:[`What fully describes a state?`,`What are the moves from one state?`,`How many states are there? Can I afford that?`,`Is there one start or many?`],example:{ask:`Rotten oranges spoil their neighbours every minute. How long until all are rotten?`,brute:`Each minute, scan the whole grid for rotten oranges: O((mn)²).`,waste:`Most of the grid does not change in a given minute.`,fix:`Put all the rotten oranges in the queue first. Each BFS round is one minute. O(mn).`},variants:[[`Single start`,`Mazes, knights.`],[`Many starts`,`Distance to the nearest 0, rotting, fires.`],[`State BFS`,`Cell plus keys held or walls left.`],[`From both ends`,`Meet in the middle to search far less.`],[`0-1 BFS`,`Costs are 0 or 1: use a deque and push 0-cost moves to the front.`]],traps:[`Marking visited when popping.`,`Counting steps wrongly: are you counting nodes or moves?`,`Leaving part of the state out of the visited set.`],problems:`
      *994 | All rotten oranges spread at the same time. | Many-start BFS; check whether any fresh ones remain.
      *542 | Start from the zeros, not the ones. | Many-start BFS from all the 0s.
      1091 | Eight directions, equal cost. | BFS from the corner, counting cells.
      *752 | Each lock setting is a node with eight neighbours. | BFS over 10,000 states, avoiding the dead ends.
      909 | Turn square numbers into rows and columns carefully. | BFS on squares; a ladder or snake moves you at once.
      1926 | The first exit you reach is the nearest. | BFS from the entrance, and do not count the entrance as an exit.
      *127 | Two words are joined if one letter differs. | BFS by trying 26 letters at each position, or through patterns such as h*t.
      1293 | Reaching a cell with more removals left is a different state. | BFS on (row, column, removals left).
      815 | Count buses, not stops. | BFS on routes: from a route, board any route that shares a stop.`}],[`topological-sort`,`Topological Sort`,{line:`Do whatever has nothing left to wait for.`,use:4,level:`Intermediate`,time:`O(V + E)`,space:`O(V + E)`,tags:[`Topological Sort`],lessons:[`topological-sort`],demo:`topological-sort/3`,idea:`
      When some tasks must come before others, draw an arrow from each task to those that depend on it. Count how many things each task is **waiting for**.
      Anything with a count of zero can be done now. Finish it, lower the count of everything after it, and repeat.
      ! If you run out of ready tasks before finishing them all, the rest are waiting on each other. That is a **cycle**, and no order exists.`,when:[`Prerequisites, build order, dependencies`,`Is there a cycle in a directed graph?`,`Process nodes only after everything before them, as in the longest path in a DAG`],not:[`Edges have no direction: use union-find or DFS for cycles`,`There is no "before" relationship`],think:[`For each pair, which one comes first? Get the arrow right.`,`Do I need the order, or only whether one exists?`,`Can several run at once? Then each BFS round is one time step.`,`Can I carry a value along the order, such as the longest time?`],example:{ask:`Given course prerequisites, can you finish them all?`,brute:`Scan for any course whose needs are met, take it, and scan again: O(V · E).`,waste:`You recheck courses for which nothing has changed.`,fix:`Keep a count for each course. When one is finished, lower only its followers, and queue those that reach zero. O(V + E).`},variants:[[`Kahn`,`In-degree counts with a queue.`],[`DFS`,`Finishing order reversed, with three colours to catch cycles.`],[`Peel the leaves`,`Remove degree-1 nodes round by round to find the centre of a tree.`],[`DP on a DAG`,`Process in order and pass the best value along.`]],traps:[`Reading [a, b] backwards. Check with the example.`,`Adding the same edge twice, which makes the counts wrong.`,`Forgetting nodes with no edges at all.`],problems:`
      *207 | Can you always find a course with no needs left? | Kahn; finished == total means yes.
      *210 | Same, and record the order. | Return the order, or an empty list if there is a cycle.
      802 | Reverse the arrows: start from the dead ends. | Topological sort on the reversed graph; whatever finishes is safe.
      *310 | Peel the tree like an onion. | Remove leaves in rounds until one or two nodes remain.
      1462 | Carry the set of earlier courses along. | Topological order with a set or bitmask of ancestors for each node.
      2115 | A recipe is ready when its ingredients are. | Kahn, starting from the supplies.
      *329 | Moves only go up, so there are no cycles. | DFS with memo, or peel cells by in-degree.
      2050 | When can a course start at the earliest? | finish[v] = time[v] + max finish of its needs.`}],[`union-find`,`Union-Find`,{line:`Merge groups and ask whether two things are in the same one, almost instantly.`,use:4,level:`Intermediate`,time:`about O(1) per step`,space:`O(n)`,tags:[`Union Find`],lessons:[`union-find`,`spanning-trees`],demo:`union-find/3`,idea:`
      Give each group a **leader**. To check whether two items are together, follow the links up and compare leaders. To join two groups, point one leader at the other.
      Two small tweaks keep it fast: attach the **smaller** group to the bigger one, and **shorten** the path each time you walk it. Together they make each operation nearly constant.
      ! If you try to join two items that already share a leader, you have just found a cycle.`,when:[`Connections arrive over time and you ask who is connected`,`Find the extra edge that makes a cycle`,`Merge accounts, equal variables or neighbouring cells`,`Minimum spanning tree (Kruskal)`],not:[`You need the path itself, or its length: use BFS`,`Connections are removed: process them in reverse, or use something else`,`Directed edges`],think:[`What are the items, and what makes two belong together?`,`What do I need about each group: its count, size or smallest item?`,`Do I need to turn names or cells into numbers first?`],example:{ask:`Emails that share an account belong to one person. Merge the accounts.`,brute:`Compare every pair of accounts and merge until nothing changes.`,waste:`Each merge forces you to compare everything again.`,fix:`Map each email to the first account that used it. Union the accounts that share an email, then collect emails by leader.`},variants:[[`Count groups`,`Start at n and subtract one for each real merge.`],[`Group size`,`Keep the size at the leader.`],[`Grid cells`,`Number a cell as row × cols + col.`],[`Kruskal`,`Sort edges and take each one that joins two groups.`],[`Offline`,`Sort the queries by limit and add edges as you go.`]],traps:[`Comparing parents rather than leaders: call find on both.`,`Merging without size and path shortening, which can be slow.`,`Lowering the group count when nothing was merged.`],problems:`
      1971 | Are the two in the same group at the end? | Union all edges and compare leaders.
      *684 | Which edge joins two nodes that are already connected? | The first union that fails.
      1319 | You need groups − 1 cables, and spare ones exist if there are enough. | If edges < n − 1 it is impossible; otherwise groups − 1.
      *721 | An email links accounts. | Union accounts through shared emails, then group and sort.
      990 | Handle the equals first. | Union all ==, then check that no != pair shares a leader.
      *1584 | Connect everything for the lowest cost. | Minimum spanning tree: Kruskal with union-find, or Prim.
      1202 | Swaps inside a group allow any order. | Sort the letters within each group and place them back.
      1697 | Sort the questions by their limit. | Add edges below the limit, then compare leaders.
      778 | What is the lowest water level that joins the corners? | Add cells by height until start and end connect.`}],[`weighted-paths`,`Weighted Shortest Paths`,{line:`Always finish the closest unfinished node next.`,use:3,level:`Advanced`,time:`O(E log V)`,space:`O(V + E)`,tags:[`Shortest Path`],lessons:[`dijkstra`,`spanning-trees`],demo:`dijkstra/3`,idea:`
      When edges have different costs, fewer steps is not always cheaper. **Dijkstra** keeps the best known cost to each node and always expands the cheapest one, using a heap.
      Once a node comes out of the heap with its best cost, that cost is final, because every other route is already longer. This needs all weights to be zero or more.
      With a limit on the number of edges, or with negative weights, use **Bellman-Ford**: relax every edge, over and over. For all pairs on a small graph, use **Floyd-Warshall**.
      ! "Cost" does not have to be a sum. It can be the worst step on the path, or a probability, as long as going further never makes it better.`,when:[`Edges have different costs`,`The cheapest, fastest or most likely route`,`Minimise the hardest step on the way`],not:[`All edges cost the same: BFS is simpler and faster`,`Negative edges: use Bellman-Ford`,`You want to connect everything, not find a route: use a spanning tree`],think:[`Are the weights different? Could they be negative?`,`What is the cost of a path: a sum, a maximum, or a product?`,`Does the state need more than the node, such as stops left?`],example:{ask:`Cross a grid while making the biggest single climb as small as possible.`,brute:`Try every path: exponential.`,waste:`You keep extending paths that are already worse than a known one.`,fix:`Run Dijkstra where a path costs its largest climb. The first time you pop the goal, you are done. O(mn log mn).`},variants:[[`Dijkstra`,`Non-negative weights, one start.`],[`Minimax path`,`The cost is the largest step.`],[`Bellman-Ford`,`Limited edges, or negative weights.`],[`Floyd-Warshall`,`All pairs, up to about 400 nodes. O(V³).`],[`0-1 BFS`,`Costs are only 0 or 1.`]],traps:[`Using Dijkstra with negative edges.`,`Not skipping old heap entries, which slows it down.`,`Marking a node as done when it is pushed. It is final only when popped.`,`In Bellman-Ford with a limit, copy the old row first.`],problems:`
      *743 | The last node to hear the signal decides. | Dijkstra from k; the answer is the largest distance.
      *1631 | The cost of a path is its biggest jump. | Dijkstra with max instead of plus.
      1514 | Multiply, and look for the largest. | Dijkstra with a max-heap on probability.
      *787 | There is a limit on the number of flights. | Bellman-Ford for k + 1 rounds, copying the costs each round.
      1334 | You need distances between all pairs. | Floyd-Warshall, then count those within the threshold.
      1976 | Count the ways as you find distances. | Dijkstra; on a tie add the ways, on an improvement replace them.
      1368 | Following the arrow is free; changing it costs 1. | 0-1 BFS with a deque.
      2290 | Empty cells cost 0 and walls cost 1. | 0-1 BFS or Dijkstra.`}]],Ii=[[`backtracking`,`Backtracking`,{line:`Try a choice, go deeper, take it back, try the next.`,use:5,level:`Intermediate`,time:`exponential`,space:`O(depth)`,tags:[`Backtracking`],lessons:[`subsets`,`n-queens`],demo:`subsets/3`,idea:`
      When you must list **all** possibilities, picture a tree of choices and walk it with DFS. Backtracking is three lines: choose, explore, undo.
      What changes from problem to problem is small. For **subsets**, only look forward from the current index. For **permutations**, any unused item may come next. If items may be reused, stay on the same index.
      **Pruning** is what makes it usable: stop as soon as the partial answer can no longer become valid.
      ! Decide three things before coding: what is one choice, when is an answer complete, and what makes a branch hopeless?`,when:[`"All combinations, permutations, subsets or ways"`,`Place items under rules: queens, sudoku`,`n is small, about 20 or less`,`Find a path in a grid without reusing cells`],not:[`You only need how many, or the best one: try dynamic programming`,`n is large`],think:[`What decision do I make at each level?`,`Does order matter? If not, only look forward.`,`Are there duplicate items? Sort, then skip equal neighbours at the same level.`,`What can I check early to stop?`],example:{ask:`List every combination that adds up to a target, reusing numbers freely.`,brute:`Generate every possible list and keep those with the right sum.`,waste:`Lists already over the target keep growing, and 2+3 and 3+2 are both made.`,fix:`Sort, only use numbers from the current index onward, and stop the loop when a number is bigger than what is left.`},variants:[[`Subsets`,`Save at every node.`],[`Combinations`,`Save at a given size or sum.`],[`Permutations`,`Track which items are used.`],[`With duplicates`,`Sort; skip when i > start and nums[i] == nums[i − 1].`],[`On a board`,`Mark the cell, try the neighbours, unmark.`]],traps:[`Saving the path itself rather than a copy.`,`Forgetting to undo a choice.`,`Skipping duplicates across levels instead of within one level.`,`Not stating the cost: subsets are O(n · 2ⁿ), permutations O(n · n!).`],problems:`
      *78 | Every node of the tree is an answer. | Save the path, then loop forward from start.
      *46 | Any unused number can come next. | Used flags; save at full length. O(n · n!).
      *39 | May you use the same number again? | Recurse with i, not i + 1; stop when the number exceeds what is left.
      90 | Equal numbers make equal branches. | Sort, and skip equal values at the same level.
      40 | Each number once, with duplicates in the input. | Sort, recurse with i + 1, skip equal values at the same level.
      *22 | When may you add "(" or ")"? | "(" while some are left; ")" while fewer closed than open.
      17 | One digit for each level. | Loop over the letters of the current digit.
      *79 | You may not step on a cell twice. | DFS; mark the cell, try four directions, unmark.
      131 | Where is the first cut? | Try each palindrome prefix and recurse on the rest.
      *51 | One queen for each row. | Sets for columns, r − c and r + c.
      37 | Fill the next empty cell with whatever is allowed. | Sets for rows, columns and boxes; return true at the first success.`}],[`greedy`,`Greedy`,{line:`Take the best-looking step now, when you can prove it never hurts later.`,use:4,level:`Intermediate`,time:`O(n) or O(n log n)`,space:`O(1)`,tags:[`Greedy`],lessons:[`greedy`],demo:`greedy/3`,idea:`
      A greedy solution makes one choice at a time and never looks back. It is short and fast. The hard part is knowing when it is **correct**.
      The usual proof is an **exchange**: take any best answer, swap its first choice for the greedy one, and show the result is no worse. If you can, greedy is safe.
      Most greedy solutions begin by sorting. Finding what to sort by is often the whole problem.
      ! Try to break your rule with a tiny example. Thirty seconds of looking for a counterexample saves half an hour of wrong code.`,when:[`One clear "best next" choice that never blocks a better one`,`Intervals, schedules, reach, giving things out`,`The DP works, but is too slow and only one state matters`],not:[`A small counterexample breaks it. Coins {1, 3, 4} for 6: greedy gives 3 coins, the best is 2`,`The value of a choice depends on later choices: use DP`],think:[`What is the obvious rule? Can I break it with three or four items?`,`What should I sort by?`,`What single number must I remember, such as the farthest reach?`,`Can I explain why swapping to the greedy choice is never worse?`],example:{ask:`Each number is the longest jump you can make. What is the fewest jumps to the end?`,brute:`Try every jump from each position: exponential, or O(n²) with DP.`,waste:`You compare jumps one by one when only the farthest reach matters.`,fix:`Treat it as rounds. Everything reachable in this round is one range. Find the farthest point from that range; that is the end of the next round. O(n).`},variants:[[`Sort, then scan`,`By end, ratio or difference.`],[`Farthest reach`,`Jump games, covering a line.`],[`Two passes`,`Satisfy the left neighbour, then the right.`],[`Running tank`,`If you fail here, no start before this works.`],[`With a heap`,`Take now, regret later by removing the worst.`]],traps:[`Trusting a rule because it passes the sample.`,`Sorting by the wrong key.`,`Saying "greedy" in an interview without a reason it is right.`],problems:`
      455 | Who should get the smallest cookie that works? | Sort both; give each child the smallest cookie that is big enough.
      860 | Which change is more useful to keep? | For 20, give 10 + 5 before 5 + 5 + 5.
      *55 | How far can you get so far? | Track the farthest reach; fail if i goes past it.
      *45 | Think in rounds. | When i reaches the end of the round, add a jump and extend to the farthest.
      *134 | If the tank is empty at i, can any earlier start work? | Restart at i + 1; it is possible if the total gas covers the total cost.
      763 | A part must reach the last place of each of its letters. | Extend the end to the last index of each letter; cut when i == end.
      846 | What must the smallest card be? | The start of a group. Count the cards and build from the smallest.
      1029 | Compare how much more city A costs than city B. | Sort by a − b; send the first half to A.
      678 | A star could be three things. | Track the lowest and highest possible number of open brackets.
      *135 | Look left, then look right. | Two passes, taking the larger need.`}],[`bits`,`Bit Manipulation`,{line:`Use single bits as tiny switches, sets and sums.`,use:3,level:`Intermediate`,time:`O(n) or O(bits)`,space:`O(1)`,tags:[`Bit Manipulation`],lessons:[],demo:xi,idea:"\n      **XOR** is the star. A number XOR itself is 0, XOR 0 changes nothing, and order does not matter. So if everything appears twice except one, XOR them all and the pairs vanish.\n      Learn four moves: read bit i with `x >> i & 1`, set it with `x | 1 << i`, flip it with `x ^ 1 << i`, and drop the lowest 1 with `x & (x − 1)`.\n      An integer is also a **set**: bit i says whether item i is in it. With 20 items, every subset is a number below about a million.\n      ! When a problem bans extra memory and talks about pairs, powers of two or missing numbers, think of bits.",when:[`Everything appears twice except one`,`Powers of two, counting 1s, adding without +`,`Small sets (n up to about 20) stored as a mask`],not:[`Plain arithmetic is clearer and allowed`,`Sets larger than 64 items: use a real set`],think:[`Do pairs cancel with XOR?`,`Can I look at each bit position separately?`,`Is there a link between x and x >> 1, or x & (x − 1)?`],example:{ask:`Every number appears twice except one. Find it with O(1) memory.`,brute:`Count with a map: O(n) memory.`,waste:`You store whole numbers when you only care that pairs cancel.`,fix:`XOR all of them. Pairs become 0 and the single number is left. O(n), O(1).`},variants:[[`XOR all`,`Single number, missing number.`],[`Count by position`,`Others appear three times: take each bit count mod 3.`],[`Split by a bit`,`Two single numbers: separate them by a bit where they differ.`],[`Mask as a set`,`Subsets and bitmask DP.`]],traps:[`Operator order: in C++ and Java, & is weaker than ==. Use brackets.`,`Shifting negative numbers: use >>> in Java.`,`Python integers never overflow. Mask with 0xFFFFFFFF.`,`1 << 31 overflows a 32-bit int.`],problems:`
      *136 | What does x XOR x give? | XOR everything.
      *191 | How do you remove one 1-bit? | x &= x − 1 until it is 0; count the steps.
      *338 | Compare x with x / 2. | bits[x] = bits[x >> 1] + (x & 1). O(n).
      231 | A power of two has a single 1. | x > 0 and x & (x − 1) == 0.
      190 | Move bits across one at a time. | Shift the result left and add the lowest bit, 32 times.
      *371 | XOR adds without carrying. What finds the carry? | Repeat a ^ b and (a & b) << 1 until there is no carry.
      137 | Look at one bit position at a time. | Count the 1s in each position mod 3.
      260 | XOR gives a ^ b. Where do they differ? | Split the numbers by the lowest differing bit; XOR each group.
      201 | Which leading bits stay the same? | Shift both right until equal, then shift back.`}],[`maths`,`Maths & Number Tricks`,{line:`A little number theory replaces a lot of looping.`,use:2,level:`Intermediate`,time:`varies`,space:`O(1)`,tags:[`Math`,`Number Theory`],lessons:[],demo:Si,idea:"\n      You need a short list here, not a maths degree. **GCD** by repeated remainders. **Fast power** by squaring. A **sieve** for all the primes below n. And working **digit by digit** with `% 10` and `/ 10`.\n      Fast power shows the main idea: `x¹⁶` takes four squarings, not sixteen multiplications. Halving the problem each time gives `O(log n)`.\n      ! If n can be a billion, a loop up to n is too slow. Look for halving, a square root limit, or a formula.",when:[`Primes, divisors, powers, digits, remainders`,`n is huge (10⁹ or more)`,`"Return the answer modulo 10⁹ + 7"`,`Count arrangements`],not:[`Simulation is small enough: just do it`],think:[`Does the answer repeat after some point?`,`Can I stop at the square root?`,`Can I halve the problem?`,`Where can it overflow?`],example:{ask:`Count the primes below n, for n up to 5 million.`,brute:`Test each number for divisors up to its square root: O(n√n).`,waste:`You rediscover that multiples of 2 are not prime, over and over.`,fix:`Sieve: cross out the multiples of each prime, starting from its square. O(n log log n).`},variants:[[`Euclid`,`gcd(a, b) = gcd(b, a % b); lcm = a / gcd × b.`],[`Fast power`,`Square and halve, with mod.`],[`Sieve`,`All primes at once.`],[`Digits`,`Reverse, palindrome, carry.`],[`Random`,`Weighted picks by prefix sums; shuffles by swapping.`]],traps:[`Overflow before the mod: use 64-bit.`,`Negating the smallest int overflows.`,`1 is not a prime.`,`Comparing decimals with ==. Compare slopes as reduced fractions.`],problems:`
      9 | You only need to reverse half of the digits. | Build the reversed half until it is at least the rest.
      66 | When does a carry stop? | Go from the end; a 9 becomes 0 and carries on.
      *204 | Cross out, do not test. | Sieve from i² upwards.
      *50 | x¹⁰ is (x⁵)². | Fast power; use 64-bit for a negative exponent.
      7 | Check before you multiply by 10. | Pop and push digits, testing for overflow first.
      172 | What makes a trailing zero? | Count the factors of 5: n/5 + n/25 + …
      43 | Multiply as on paper. | Digit i × digit j lands in positions i + j and i + j + 1.
      *528 | Turn weights into lengths on a line. | Prefix sums, a random point, and binary search.
      149 | Points on one line through p share a slope. | For each p, count reduced slopes (dy, dx) in a map. O(n²).`}]],Li=[[`dp-linear`,`DP on a Line`,{line:`The answer up to here depends on a few answers just before it.`,use:5,level:`Intermediate`,time:`O(n)`,space:`O(n) or O(1)`,tags:[`Dynamic Programming`,`Memoization`],lessons:[`memoization`],demo:`memoization/4`,idea:'\n      **Dynamic programming** is recursion that remembers. If the same question keeps coming up, store its answer.\n      Use the same five steps each time. **1.** Say in words what `dp[i]` means. **2.** List the choices for the last step. **3.** Write `dp[i]` using smaller answers. **4.** Fill in the base cases. **5.** Choose an order so that what you need is ready.\n      ! Step 1 is the hard one. If you cannot finish the sentence "dp[i] is the best … for the first i items", do not write code yet.',when:[`"How many ways", "best", "is it possible" along a sequence`,`Take it or skip it, with a rule about neighbours`,`A brute-force recursion repeats the same inputs`],not:[`You must list every solution: use backtracking`,`A simple greedy rule is provably right`,`Subproblems never repeat: that is plain divide and conquer`],think:[`What was the last decision?`,`What is the least I must know to continue? Those are the state.`,`Can I write it as a recursion first, then cache it?`,`Do I only look back one or two steps? Then keep two variables.`],example:{ask:`Rob houses in a row for the most money, but never two neighbours.`,brute:`Try every valid set of houses: about 1.6ⁿ.`,waste:`The best result from house 5 onward is worked out again for each way of reaching it.`,fix:`best[i] = max(skip: best[i−1], take: best[i−2] + money[i]). Only the last two matter, so O(1) memory.`},variants:[[`Count ways`,`Add the choices together.`],[`Best value`,`Take the max or min.`],[`Circle`,`Solve twice: without the first, and without the last.`],[`Look back at all j < i`,`O(n²): word break, jumps.`]],traps:[`An unclear meaning for dp[i].`,`Wrong base case: there is usually one way to do nothing.`,`Looking at dp[−1] or dp[−2].`,`Using 0 as "not computed" when 0 is a real answer.`],problems:`
      *70 | What was the last step: one or two? | ways[i] = ways[i−1] + ways[i−2].
      746 | What did it cost to reach the previous two steps? | dp[i] = cost[i] + min(dp[i−1], dp[i−2]).
      *198 | Take it or skip it. | max(best[i−1], best[i−2] + x).
      213 | The first and last cannot both be used. | Solve without the first and without the last; take the larger.
      *91 | Is the last letter made of one digit or two? | Add dp[i−1] if the digit is not 0, and dp[i−2] if the pair is 10 to 26.
      740 | Taking x rules out x − 1 and x + 1. | Add up points by value; it becomes House Robber.
      *139 | Where does the last word begin? | dp[i] is true if some dp[j] is true and s[j..i] is a word.
      2140 | Solving this question skips the next few. | Go from the end: max(dp[i+1], points + dp[i + 1 + skip]).
      *1235 | If I take this job, what is the last job that fits before it? | Sort by end; DP with binary search. O(n log n).`}],[`dp-grid`,`DP on a Grid`,{line:`Each cell is built from the cells you could have come from.`,use:4,level:`Intermediate`,time:`O(rows × cols)`,space:`O(cols)`,tags:[`Matrix`],lessons:[`memoization`],demo:Ci,idea:`
      If you can only move right and down, the best way to reach a cell ends with a step from **above** or from the **left**. So its answer needs just those two.
      Fill the grid row by row and everything you need is ready. Since a row only uses the row above, one row of memory is enough.
      ! The direction of movement is what makes this work. If you could move in all four directions, cells would depend on each other in circles, and you would need BFS or Dijkstra.`,when:[`Count paths, or find the cheapest path, moving only right and down`,`The largest square or rectangle pattern in a grid`,`Triangles and falling paths`],not:[`Four-direction movement: use BFS or Dijkstra`,`Connected regions: use flood fill`],think:[`Which cells could come directly before this one?`,`What does the first row and first column look like?`,`Is the state just (row, col), or do I carry something more?`,`Is it easier from the end backwards?`],example:{ask:`Find the largest square made of 1s.`,brute:`For every cell, grow a square and check it: O(mn · min(m, n)²).`,waste:`Overlapping squares are checked cell by cell again.`,fix:`Let dp be the side of the biggest square ending at this corner: 1 + min(above, left, diagonal). O(mn).`},variants:[[`Count paths`,`Add above and left.`],[`Cheapest path`,`Take the min of above and left.`],[`Squares`,`1 + min of three neighbours.`],[`From the end`,`When you need to know what you must still have.`],[`Two walkers`,`Move both at once with a shared step count.`]],traps:[`First row and column: only one way to arrive.`,`Overwriting the diagonal value in the one-row version. Save it first.`,`Obstacles in the first row block everything after them.`],problems:`
      *62 | How could you have entered this cell? | above + left.
      63 | A blocked cell has no paths. | Same, with 0 at obstacles.
      *64 | Choose the cheaper way in. | cell + min(above, left).
      120 | Start from the bottom row. | dp[c] = value + min(dp[c], dp[c+1]), moving up.
      *221 | What limits the square ending here? | 1 + min(above, left, diagonal); the answer is side².
      931 | Three cells above can lead here. | value + min of the three above.
      *174 | Work backwards from the princess. | need = max(1, min(right, down) − cell).
      1463 | Move both robots down together. | dp over (row, col1, col2), with 9 moves.`}],[`dp-knapsack`,`Knapsack & Coins`,{line:`Choose items to hit a total, one item at a time.`,use:4,level:`Intermediate`,time:`O(n × target)`,space:`O(target)`,tags:[],lessons:[`coin-change`,`knapsack`],demo:`knapsack/5`,idea:`
      You have items and a limit. For each item the choice is the same: take it or leave it. The state is how much **capacity** is left.
      The only difference between the two main types is the direction of one loop. If each item can be used **once**, go through the capacities **downwards**, so you never reuse the item you just added. If items **repeat**, go **upwards**.
      ! The order of the loops matters when counting. Items on the outside counts combinations; amounts on the outside counts ordered arrangements.`,when:[`Choose a subset to reach an exact total or fit a limit`,`Fewest coins, number of ways to make change`,`Split a set into two equal halves`,`The target is small enough to be an array size`],not:[`The target is huge: the table is too big`,`You can take fractions of items: greedy works`,`n is at most 20 and the numbers are huge: use bitmasks or meet in the middle`],think:[`What is the "weight", and what is the limit?`,`Can each item be used once, or many times?`,`Am I after yes/no, a count, or the best value?`,`Does order matter in the count?`],example:{ask:`Can an array be split into two parts with equal sums?`,brute:`Try all 2ⁿ splits.`,waste:`Many different subsets reach the same sum, and only the sum matters.`,fix:`Ask whether some subset reaches total / 2. Keep an array of reachable sums and update it downwards for each number. O(n × total).`},variants:[[`0/1`,`Each item once; loop down.`],[`Unbounded`,`Items repeat; loop up.`],[`Count ways`,`Add, starting from dp[0] = 1.`],[`Signs`,`Plus and minus signs become one subset sum.`],[`Two limits`,`A 2D capacity, such as zeros and ones.`]],traps:[`Wrong loop direction, which reuses an item.`,`Using the largest int as infinity and adding 1 to it.`,`Forgetting that an odd total cannot be halved.`],problems:`
      *322 | If this is the last coin, what remains? | dp[a] = min(dp[a − coin] + 1).
      *416 | Which sum are you really looking for? | Subset sum to total / 2; loop down.
      *518 | 1 + 2 and 2 + 1 are the same. | Coins on the outside, amounts on the inside.
      377 | Here the order does matter. | Amounts on the outside, numbers on the inside.
      279 | The "coins" are 1, 4, 9, 16… | Fewest coins to make n.
      *494 | Let P be the numbers with a plus. What is P's sum? | Count subsets with sum (total + target) / 2.
      474 | There are two limits at once. | 0/1 knapsack over (zeros, ones), both loops down.
      1049 | Split the stones into two piles as equal as possible. | Best subset sum up to total / 2; answer total − 2 × best.
      879 | Cap the profit at the target. | dp[members][min(profit, target)], counting ways.`}],[`dp-strings`,`DP on Two Strings`,{line:`Compare prefixes: if the last letters match, use them; if not, drop one.`,use:4,level:`Intermediate`,time:`O(n × m)`,space:`O(n × m) or O(m)`,tags:[`String`],lessons:[`lcs`],demo:`lcs/3`,idea:"\n      Nearly every problem about two strings uses the same table: `dp[i][j]` is the answer for the first `i` letters of one and the first `j` of the other.\n      Look only at the **last letters**. If they match, use both and look at `dp[i−1][j−1]`. If not, try dropping the last letter of one or the other.\n      Edit distance is the same table with three choices: insert (left), delete (above), replace (diagonal).\n      ! Add an empty row and column at the start. Comparing with the empty string is your base case.",when:[`Two strings: common part, edits, matching, interleaving`,`A palindrome inside one string (compare it with its reverse)`,`Matching with wildcards`],not:[`Find one exact word in a text: use KMP`,`Continuous common blocks only: a smaller recurrence or a window`],think:[`What does dp[i][j] mean for prefixes of length i and j?`,`If the last letters match, what do I do?`,`If they do not, what are my options?`,`What is the answer when one string is empty?`],example:{ask:`What is the fewest edits that turn one word into another?`,brute:`Try all three edits at each step: about 3ⁿ.`,waste:`The same pair of prefixes is reached by many different edit orders.`,fix:`One cell for each pair of prefixes. Equal letters cost nothing; otherwise 1 + min(insert, delete, replace). O(nm).`},variants:[[`Common subsequence`,`Diagonal + 1, or the max of two sides.`],[`Edit distance`,`1 + min of three.`],[`Count matches`,`Use this letter or skip it, and add.`],[`Wildcards`,`A star matches nothing (above) or one more (left).`],[`Palindromes`,`Use dp[l][r], or grow outwards from each centre.`]],traps:[`Letters are at i − 1 when dp uses lengths.`,`Mixing up substring (continuous) and subsequence (may skip).`,`Wildcard base case: leading stars match the empty string.`],problems:`
      392 | One pass with two pointers is enough. | Advance in s whenever the letters match.
      *5 | Every palindrome has a centre. | Grow outwards from 2n − 1 centres. O(n²), O(1) memory.
      647 | The same centres; count each growth. | Expand around centres and count.
      *1143 | Do the last letters match? | Diagonal + 1, or max(above, left).
      516 | A palindrome reads the same reversed. | LCS of the string and its reverse.
      583 | What may stay in both words? | n + m − 2 × LCS.
      *72 | Insert, delete or replace the last letter. | 1 + min of three, or the diagonal if equal.
      97 | Which string did the last letter come from? | dp[i][j] is true if either side matches s3[i+j−1] and its previous state is true.
      *115 | Use this letter for the match, or skip it. | dp[i−1][j], plus dp[i−1][j−1] if equal.
      10 | A star is zero copies, or one more copy. | dp[i][j−2], or dp[i−1][j] if the letter matches.
      44 | A star takes nothing or one more letter. | dp[i][j−1] or dp[i−1][j].`}],[`dp-lis`,`Increasing Subsequence`,{line:`Pick items in order so each one can follow the last.`,use:3,level:`Intermediate`,time:`O(n log n)`,space:`O(n)`,tags:[],lessons:[`lcs`,`binary-search`],demo:wi,idea:"\n      You want the longest chain where each item is bigger than the one before, and you may skip items. The direct DP asks, for each item, which earlier smaller item has the longest chain: `O(n²)`.\n      The faster way keeps `tails`, where `tails[k]` is the smallest possible end of a chain of length `k + 1`. A smaller end is always better, because more numbers can follow it. The list stays sorted, so binary search finds where each new item goes.\n      ! `tails` is not the actual chain. Only its length is meaningful.",when:[`The longest increasing or decreasing subsequence`,`Nest boxes or envelopes, chain pairs or words`,`The fewest items to remove so the rest are sorted`],not:[`The run must be continuous: one pass is enough`,`The order can be changed freely: sort first`],think:[`Can one item follow another? Define that rule.`,`Can I sort so that only one dimension is left?`,`Do I need the length, the number of chains, or the chain itself?`],example:{ask:`How many envelopes fit inside each other?`,brute:`Try every chain.`,waste:`Two dimensions are compared for every pair.`,fix:`Sort by width ascending, and by height descending for equal widths. Then it is a longest increasing subsequence on the heights alone. O(n log n).`},variants:[[`O(n²) DP`,`Easy to extend to counts and to rebuild the chain.`],[`Tails + binary search`,`Length only.`],[`Non-decreasing`,`Use upper bound rather than lower bound.`],[`Chains after sorting`,`Divisors, pairs, words, boxes.`],[`Up then down`,`Combine a pass from the left with a pass from the right.`]],traps:[`Lower or upper bound: strict or not strict.`,`Equal widths: sort heights descending so they cannot chain.`,`Reading tails as the answer sequence.`],problems:`
      *300 | What is the smallest end for each length? | Tails with lower bound. O(n log n).
      646 | Is there a greedy? | Sort by the end; take every pair that fits.
      *368 | In sorted order, each number divides the next. | O(n²) chain DP, with the previous index to rebuild it.
      673 | Keep a length and a count. | On equal length add the counts; on a longer one replace them.
      1027 | The state needs the difference too. | dp[i][difference] from every earlier j. O(n²).
      1048 | Remove one letter to find the word before. | Sort by length; map word → longest chain.
      *354 | Sort so that only height matters. | Width up, height down for ties; then LIS on height.
      1671 | Every mountain has a peak. | LIS from the left and from the right; remove n − (L + R − 1).`}],[`dp-states`,`State Machine DP`,{line:`Name the situations you can be in, and the moves between them.`,use:3,level:`Intermediate`,time:`O(n × states)`,space:`O(states)`,tags:[],lessons:[`memoization`],demo:Ti,idea:`
      Sometimes the index alone is not enough: what you may do today depends on your **situation**. Are you holding a share? Are you in a cooldown? How many trades are left?
      Draw each situation as a circle and each action as an arrow with a cost or gain. Then keep one number for each circle: the best result if you end today in that state.
      ! Once the drawing is right, the code writes itself: each state is the max over the arrows coming into it.`,when:[`Buy and sell stock, in all its versions`,`Cooldowns, limits on consecutive actions`,`Paint, dance or train, where today depends on yesterday’s choice`],not:[`Unlimited trades with no fee: add up every rise (greedy)`,`The state would have to include the full history`],think:[`What do I need to know about yesterday to decide today?`,`List the states. Which moves are allowed between them?`,`What is each state worth before day one?`,`In which state may I finish?`],example:{ask:`Trade a share as often as you like, but rest for one day after each sale.`,brute:`Buy, sell or rest every day: 3ⁿ.`,waste:`All that matters is whether you hold, just sold, or are free.`,fix:`Three numbers: hold, sold, free. Each day, update them from yesterday’s three. O(n), O(1).`},variants:[[`Hold or cash`,`With fees.`],[`Cooldown`,`Add a "just sold" state.`],[`At most k trades`,`One hold and one cash for each trade number.`],[`Last choice`,`The state is what you chose yesterday.`]],traps:[`Updating a state and then using the new value on the same day. Save yesterday’s first.`,`Starting "hold" at 0. Use −price or minus infinity.`,`Counting a trade at both the buy and the sell.`],problems:`
      *122 | Every rise can be yours. | Add each positive difference, or use hold and cash.
      *309 | After a sale you must rest. | States: hold, sold, free.
      *714 | Pay the fee once for each trade. | hold and cash; subtract the fee when selling.
      978 | Track the last direction. | Two states: ended by going up, ended by going down.
      376 | Up and down must alternate. | up = down + 1 on a rise; down = up + 1 on a fall.
      935 | The state is the key the knight is on. | Ten counts, updated n times through the allowed jumps.
      *123 | Two trades are four stages. | buy1, sell1, buy2, sell2 updated each day.
      188 | Generalise to k. | Arrays hold[k] and cash[k]; if k ≥ n/2, take every rise.`}],[`dp-interval`,`Interval DP`,{line:`Solve short ranges first, then build longer ones from them.`,use:2,level:`Advanced`,time:`O(n²) to O(n³)`,space:`O(n²)`,tags:[],lessons:[`lcs`],demo:Ei,idea:`
      Here the state is a **range**: \`dp[l][r]\` is the answer for the items from l to r. To solve a range, choose a point that splits it into two smaller ranges.
      Fill the table by **length**: all ranges of length 2, then 3, and so on, so the smaller ones are always ready.
      ! If choosing the **first** move makes the two sides depend on each other, choose the **last** move. When one balloon is left until last, its two sides are completely separate.`,when:[`Merging, cutting or bursting, where order changes the cost`,`Games where players take from either end`,`n is at most about 500`],not:[`n is in the thousands and the split loop is needed: too slow`,`Decisions only go left to right: use linear DP`],think:[`What does dp[l][r] cover? Are the ends included?`,`Is it easier to think about the first action or the last?`,`What splits the range into independent parts?`,`Which lengths are the base cases?`],example:{ask:`Cut a stick at given marks. Each cut costs the current length of the piece. Find the cheapest order.`,brute:`Try every order of cuts: n!.`,waste:`The same piece appears in many orders, and its best cost never changes.`,fix:`dp[l][r] is the cheapest way to finish the piece between marks l and r: its length, plus the best split point. O(n³).`},variants:[[`Last action splits`,`Balloons.`],[`First cut splits`,`Sticks, triangulation.`],[`Take from an end`,`Games; store the score difference.`],[`Expand both ends`,`Palindromes.`]],traps:[`Looping over l and r in plain order, so smaller ranges are not ready.`,`Not adding the edge markers.`,`Using the first action when it couples the sides.`],problems:`
      *877 | What is the best lead I can get from this range? | max(a[l] − dp[l+1][r], a[r] − dp[l][r−1]).
      486 | The same game with any numbers. | The first player wins if the difference is ≥ 0.
      *1039 | One triangle uses the edge from the first point to the last. | Try each third point; the two sides are separate.
      96 | Each number may be the root. | Sum of ways(left) × ways(right).
      *312 | Which balloon goes last? | dp[l][r] over open ranges. O(n³).
      1547 | Add both ends of the stick as marks. | length + min over split points.
      132 | Where does the last palindrome begin? | cuts[i] = min(cuts[j] + 1) over palindromes; build the palindrome table first.`}],[`dp-tree`,`DP on Trees`,{line:`Each node returns several answers, one for each choice it could make.`,use:3,level:`Advanced`,time:`O(n)`,space:`O(height)`,tags:[],lessons:[`tree-traversals`,`memoization`],demo:Di,idea:`
      This is tree DFS where one return value is not enough. If the parent's choice depends on what the child did, return one answer for **each state** of the child.
      For House Robber on a tree, each node returns two numbers: the best if it is **taken**, and the best if it is **skipped**. The parent combines them in one line.
      **Rerooting** goes further: after one pass up, a second pass down gives the answer for every node as the root.
      ! Ask "what does my parent need to know about me?" Return exactly that, and nothing more.`,when:[`Choose nodes in a tree where neighbours restrict each other`,`The best path, cover or colouring in a tree`,`An answer is wanted for every node as the root`],not:[`The graph has cycles`,`One value for each node is enough: that is plain tree DFS`],think:[`What states can a node be in?`,`For each state, what may the children do?`,`What does an empty node return for each state?`],example:{ask:`Rob houses arranged in a tree, never a parent and child together.`,brute:`At every node, try both options and look at grandchildren: repeated work.`,waste:`Grandchildren are solved again by both their parent and their grandparent.`,fix:`Return (skip, take) from each node. take = value + both skips. skip = the best of each child. O(n).`},variants:[[`Take or skip`,`Two values.`],[`Covered, has camera, needs cover`,`Three states.`],[`Best chain through a node`,`Keep the two longest children.`],[`Rerooting`,`Move the root along an edge and adjust.`]],traps:[`Wrong values for empty nodes.`,`On a general tree, walking back to the parent.`,`Combining two children states that are not allowed together.`],problems:`
      *337 | The parent must know whether you were robbed. | Return (skip, take).
      1372 | Which direction did you arrive from? | Return the longest zigzag starting left and starting right.
      *834 | Moving the root along an edge changes the sum in a simple way. | One pass for sizes, one pass with sum + n − 2 × size.
      968 | Place cameras as low as you can. | Three states from the bottom up; cover leaves from their parent.
      2246 | Join the two longest chains at a node. | Keep the top two child lengths with a different letter.`}],[`dp-bitmask`,`Bitmask DP`,{line:`When n is tiny, let one number stand for the set of things already used.`,use:2,level:`Advanced`,time:`O(2ⁿ × n)`,space:`O(2ⁿ)`,tags:[`Bitmask`],lessons:[],demo:Oi,idea:"\n      Trying all orders is `n!`. But often the future depends only on **which** items are used, not on the order you used them. There are just `2ⁿ` such sets, and each fits in an integer.\n      So `dp[mask]` is the best result after using exactly the items in `mask`. From there, try adding each unused item.\n      ! 20! is about 2.4 quintillion. 2²⁰ × 20 is about 21 million. A limit of n ≤ 20 is a loud hint.",when:[`n is at most about 20`,`Assign items to people, or visit every node`,`Split items into groups with limits`],not:[`n is above about 22`,`The order of used items matters beyond the last one`],think:[`What is the set I am tracking?`,`Do I also need the last item chosen?`,`Can I work out another value, such as how many are used, from the mask itself?`],example:{ask:`Split numbers into k groups with equal sums.`,brute:`Put each number in each group: kⁿ.`,waste:`Different orders of filling give the same set of used numbers.`,fix:`Fill the groups one after another. For each mask of used numbers, the total mod the target says how full the current group is. O(2ⁿ × n).`},variants:[[`Assignment`,`The number of bits tells you whose turn it is.`],[`Visit all`,`dp[mask][last].`],[`Split into groups`,`The sum of the mask mod the target.`],[`Subsets of a mask`,`sub = (sub − 1) & mask; O(3ⁿ) in total.`]],traps:[`Memory: 2²⁰ × 20 ints is about 80 MB.`,`Operator order when testing a bit.`,`Visiting masks out of order: going up is always safe when you only add bits.`],problems:`
      526 | Count the orders, position by position. | dp[mask]; position = number of bits set + 1.
      *698 | Fill one group at a time. | Memo on the mask, with the sum mod the target.
      *464 | The used numbers are the whole state. | Memo on the mask: you win if some move wins now or leaves a loser.
      1986 | Track the sessions and the time used in the last one. | dp[mask] = (sessions, time in the last).
      *847 | You may revisit nodes, so include the position. | BFS over (mask, node) from all the starts.
      1125 | Each person covers a set of skills. | dp over the skill mask, with the smallest team.
      943 | It is visiting every word once. | dp[mask][last] with the overlaps; rebuild the path.`}]],Ri=[[`string-matching`,`String Matching`,{line:`When a match fails, use what you already matched rather than starting over.`,use:2,level:`Advanced`,time:`O(n + m)`,space:`O(m)`,tags:[`String Matching`,`Rolling Hash`],lessons:[],demo:ki,idea:`
      The simple search restarts after each mismatch and can cost \`O(n × m)\`. But after matching "abab", you already know what the last letters were.
      **KMP** prepares a table for the word: for each position, the length of the longest beginning that is also an ending. On a mismatch, jump back to that length. The position in the text never moves back.
      **Rolling hash** (Rabin-Karp) turns each window into a number, and updates it in constant time as the window slides. It is easy to write and good for comparing many substrings.
      ! The "longest beginning that is also an ending" table solves more than search: repeated patterns, shortest palindromes and borders.`,when:[`Find a word inside a long text in linear time`,`A string built by repeating a piece`,`Repeated or duplicate long substrings`],not:[`Short inputs: the built-in find is fine`,`Many words at once: use a trie`,`Matching with edits: use DP`],think:[`Is the built-in search allowed and fast enough?`,`Do I need one pattern (KMP) or many substrings compared (hash)?`,`Does the prefix table give the answer directly?`],example:{ask:`Is a string made by repeating a smaller piece?`,brute:`Try each piece length and compare: O(n√n) or worse.`,waste:`Each length repeats comparisons that overlap.`,fix:`Let k be the longest beginning that is also an ending. If k > 0 and n is divisible by n − k, it repeats. O(n).`},variants:[[`KMP`,`Guaranteed O(n + m).`],[`Z-function`,`How far each position matches the start.`],[`Rolling hash`,`Compare windows as numbers; check real matches.`],[`Hash + binary search`,`The longest duplicate substring.`]],traps:[`Hash collisions: verify, or use two hashes.`,`Negative values after a mod.`,`Falling back only once: it must be a while loop.`],problems:`
      *28 | What do you know after a partial match? | KMP, or slide and compare if limits are small.
      *459 | Think about beginnings that are also endings. | Prefix table: k > 0 and n % (n − k) == 0. Or find s inside (s + s) without its ends.
      796 | All rotations are inside one longer string. | Equal lengths, and goal is inside s + s.
      *187 | A window of fixed length 10. | Set of seen windows, or a 20-bit rolling code.
      686 | How many copies could ever be needed? | Repeat until the length is enough, then try one more copy.
      214 | Find the longest palindrome at the front. | Prefix table of s + "#" + reversed s.
      1392 | It is exactly the prefix table. | The last value of the KMP table.
      1044 | If length L works, every shorter one does too. | Binary search on the length with a rolling hash.`}],[`range-queries`,`Fenwick & Segment Trees`,{line:`Answer range questions even while the data keeps changing.`,use:2,level:`Advanced`,time:`O(log n) per step`,space:`O(n)`,tags:[`Segment Tree`,`Binary Indexed Tree`],lessons:[],demo:Ai,idea:"\n      Prefix sums answer range questions in `O(1)`, but one change forces you to rebuild. A plain array updates in `O(1)`, but a sum takes `O(n)`. These trees do **both** in `O(log n)`.\n      A **Fenwick tree** stores sums of blocks whose sizes are powers of two. It is about ten lines and works for sums and counts.\n      A **segment tree** stores the answer for each half, quarter and so on. It is longer, but handles min, max, and updates to whole ranges.\n      ! To count smaller items after each position, walk from the right and use the values as positions in a Fenwick tree.",when:[`Range sum, min or max, with updates in between`,`Count smaller, larger or reversed pairs`,`Many bookings with an overlap limit`],not:[`No updates: prefix sums, or a sparse table`,`All updates come before all questions: a difference array`,`In most interviews: mention it, and offer something simpler first`],think:[`Do updates and questions mix?`,`Can a prefix answer it (Fenwick), or do I need min or max (segment tree)?`,`Are the values huge? Replace them by their rank.`],example:{ask:`For each number, count the smaller numbers to its right.`,brute:`Scan to the right for each: O(n²).`,waste:`Each scan recounts nearly the same items.`,fix:`Go from right to left. Keep a Fenwick tree of how many times each rank has appeared. Ask for the count below this rank, then add it. O(n log n).`},variants:[[`Fenwick`,`Point update, prefix sum.`],[`Segment tree`,`Any operation that combines two halves.`],[`Lazy updates`,`Change whole ranges by leaving notes for later.`],[`Merge sort counting`,`Count cross pairs while merging. No tree needed.`]],traps:[`Fenwick indexes start at 1. Zero loops forever.`,`An update must add the difference, not the new value.`,`Forgetting to compress large values.`],problems:`
      *307 | Both updates and sums must be fast. | Fenwick tree; add the difference on update.
      731 | Allow two overlaps, not three. | Keep single and double overlaps, or sweep with a sorted map.
      *315 | Walk from the right. | Fenwick over ranks, or merge sort counting.
      493 | Count across the two halves while merging. | Merge sort with a second pointer for a > 2b.
      327 | Pairs of prefix sums with a difference in a range. | Merge sort or Fenwick on prefix sums.
      732 | What is the highest number of overlaps ever? | Sorted-map sweep, or a segment tree with lazy adds.
      218 | The skyline changes only where a building starts or ends. | Sweep the edges with a max-heap and lazy removal.`}],[`design`,`Design a Data Structure`,{line:`Combine two simple structures so each covers the other’s weakness.`,use:4,level:`Intermediate`,time:`O(1) or O(log n) per call`,space:`O(n)`,tags:[`Design`],lessons:[`lru-cache`,`hash-tables`],demo:`lru-cache/5`,idea:`
      These questions list some operations and the speed each must have. No single structure does it all, so **combine** them.
      A hash map finds things quickly but has no order. A linked list keeps order but cannot find anything. Together they make an **LRU cache**. An array gives random access; with a map of positions, it also deletes in constant time.
      ! Write the operations in a table with the required cost next to each. Then ask which structure gives that cost, and what it lacks.`,when:[`"Design a class that supports…"`,`Each operation has a required cost`,`Caches, feeds, iterators, histories`],not:[`System design questions about servers: a different topic`],think:[`What operations are needed, and how fast?`,`Which one is hard? Solve that one first.`,`What must stay in sync between the structures?`,`What happens when it is empty, full, or given a repeat?`],example:{ask:`Insert, delete and pick a random item, all in O(1).`,brute:`A set inserts and deletes in O(1), but a random pick takes O(n).`,waste:`A set has no positions to pick from.`,fix:`Keep the items in an array and a map of value to index. To delete, move the last item into the hole and update its index.`},variants:[[`Map + linked list`,`LRU: order by use.`],[`Map + array`,`Random pick.`],[`Map of counts + lists`,`LFU.`],[`Map + heap`,`Feeds, the latest k.`],[`Two stacks`,`A queue, or undo and redo.`]],traps:[`Updating one structure and forgetting the other.`,`Deleting the last item in the array version: check the order of your steps.`,`Not asking about limits and repeated calls.`],problems:`
      *232 | One stack reverses; two restore the order. | Move items to the out stack only when it is empty. O(1) on average.
      705 | Choose a bucket with a remainder. | An array of lists, with key % size.
      *146 | You need fast find and fast reorder. | Hash map + doubly linked list with dummy ends.
      *380 | Deleting from the end of an array is free. | Array + map; swap with the last.
      355 | The feed is a merge of sorted lists. | A tweet list for each user, with a heap to take the latest ten.
      622 | When does the end wrap round? | A ring buffer with head and count.
      1472 | Visiting a new page cuts the forward history. | An array with a current index and a logical end.
      173 | Pause an inorder walk. | Keep a stack of the left path. O(1) on average.
      *460 | Group keys by how often they were used. | A map from count to an ordered list, plus the smallest count.
      895 | Each copy of a value belongs to a level. | A stack for each frequency; pop from the highest.`}]],zi=e=>e.trim().split(`
`).map(e=>e.trim()).filter(Boolean).join(`
`),Bi=(e,t)=>t.map(([t,n,r])=>({...r,slug:t,title:n,group:e,idea:zi(r.idea),problems:zi(r.problems).split(`
`).map(e=>{let[n,r,i]=e.split(` | `),a=+n.replace(`*`,``),[o,s,c]=mi[a];return{id:a,title:o,slug:s,diff:c,core:n[0]===`*`,hint:r,approach:i,pattern:t}}).sort((e,t)=>`EMH`.indexOf(e.diff)-`EMH`.indexOf(t.diff))})),Vi=[[`Arrays & Strings`,`#5fae57`,ji],[`Searching`,`#7c63d0`,Mi],[`Lists & Stacks`,`#e8834d`,Ni],[`Trees & Heaps`,`#2f86ce`,Pi],[`Graphs`,`#2a9d8f`,Fi],[`Choices & Numbers`,`#d9577a`,Ii],[`Dynamic Programming`,`#8c9a3c`,Li],[`Advanced`,`#64728a`,Ri]].map(([e,t,n])=>({title:e,color:t,patterns:Bi(e,n)})),Hi=Vi.flatMap(e=>e.patterns),Ui=e=>Hi.find(t=>t.slug===e),Wi=Hi.flatMap(e=>e.problems),Gi=e=>`https://leetcode.com/problems/${e.slug}/`,Ki={E:`Easy`,M:`Medium`,H:`Hard`},qi=[``,`Rare`,`Occasional`,`Common`,`Very common`,`Essential`],Ji=e=>si.flatMap(e=>e.lessons).find(t=>t.slug===e)?.title,Yi=e=>{if(typeof e.demo!=`string`)return e.demo;let[t,n]=e.demo.split(`/`);return si.flatMap(e=>e.lessons).find(e=>e.slug===t).steps[n-1].frames},Xi=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),R=e(((e,t)=>{t.exports=Xi()}))(),z=e=>e.split(/(\*\*.+?\*\*|`.+?`)/).map((e,t)=>e.startsWith(`**`)?(0,R.jsx)(`strong`,{children:e.slice(2,-2)},t):e.startsWith("`")?(0,R.jsx)(`code`,{children:e.slice(1,-1)},t):e),Zi=e=>e.replace(/\*\*|`/g,``).replace(/^(!!|[-+~x!?]) /,``);function Qi({kind:e,children:t}){let[n,r]={key:[`Key idea`,St],know:[`Good to know`,Ke],warn:[`Watch out`,At],next:[`Coming up`,C]}[e];return(0,R.jsxs)(`div`,{className:`callout is-${e}`,children:[(0,R.jsx)(`span`,{className:`callout__icon`,children:(0,R.jsx)(r,{size:14})}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`div`,{className:`callout__title`,children:n}),t]})]})}function $i({text:e}){let t=e.split(`
`),n=t.filter(e=>/^[+~x] /.test(e));return(0,R.jsxs)(R.Fragment,{children:[t.map((e,t)=>{let n=e.replace(/^(!!|[-!?]) /,``);return/^[+~x] /.test(e)?null:e.startsWith(`- `)?(0,R.jsxs)(`div`,{className:`point`,children:[(0,R.jsx)(`span`,{className:`check is-on`,children:(0,R.jsx)(de,{size:10,strokeWidth:3})}),(0,R.jsx)(`span`,{children:z(n)})]},t):e.startsWith(`!! `)?(0,R.jsx)(Qi,{kind:`warn`,children:z(n)},t):e.startsWith(`! `)?(0,R.jsx)(Qi,{kind:`key`,children:z(n)},t):e.startsWith(`? `)?(0,R.jsx)(Qi,{kind:`know`,children:z(n)},t):(0,R.jsx)(`p`,{children:z(e)},t)}),!!n.length&&(0,R.jsxs)(`div`,{className:`changes`,children:[(0,R.jsx)(`div`,{className:`changes__head`,children:`What changed`}),n.map((e,t)=>(0,R.jsxs)(`div`,{className:`chg`,children:[(0,R.jsx)(`i`,{className:e[0]===`+`?`add`:e[0]===`~`?`mod`:`del`,children:e[0]===`x`?`−`:e[0]}),z(e.slice(2))]},t))]})]})}var ea=(()=>{let e=[],t=[],n=[],r=new Set;for(let{lesson:i,module:a}of ci)t.push({group:`Lessons`,title:i.title,meta:a.title,text:i.sub,to:ui(i.slug),kind:`${i.steps.length} steps`}),i.steps.forEach((t,a)=>{let o=`${i.title} · step ${a+1} of ${i.steps.length}`,s=ui(i.slug,a+1);if(n.push({group:`Steps`,title:t.title,meta:o,text:t.body.split(`
`).map(Zi).join(` `),to:s,step:a+1,kind:t.kind}),t.kind!==`Recap`)for(let n of t.body.split(`
`))for(let[,t]of n.matchAll(/\*\*(.+?)\*\*/g)){let i=t.toLowerCase();r.has(i)||t.length<4||/^[\d~O]/.test(t)||(r.add(i),e.push({group:`Concepts`,title:t[0].toUpperCase()+t.slice(1),meta:o,text:Zi(n),to:s,kind:`Concept`}))}});let i=Hi.map(e=>({group:`Patterns`,title:e.title,meta:e.group,text:`${e.line} ${e.when.join(`. `)}.`,to:`#/practice/${e.slug}`,kind:`${e.problems.length} problems`})),a=Wi.map(e=>({group:`Problems`,title:`${e.id}. ${e.title}`,meta:``,text:Ui(e.pattern).title,to:`#/practice/${e.pattern}/${e.id}`,kind:Ki[e.diff]}));return[...i,...e,...t,...a,...n]})(),ta={Patterns:4,Concepts:5,Lessons:5,Problems:8,Steps:20},na=Object.keys(ta);function ra({onClose:e}){let[t,n]=(0,y.useState)(``),[r,i]=(0,y.useState)(0),a=(0,y.useRef)(null),o=(0,y.useRef)(null),s=(0,y.useRef)(null);(0,y.useEffect)(()=>{a.current?.showModal(),o.current?.focus()},[]);let c=(0,y.useMemo)(()=>t.toLowerCase().split(/\s+/).filter(Boolean),[t]),{hits:l,total:u}=(0,y.useMemo)(()=>{if(!c.length){let e=ea.filter(e=>e.group===`Patterns`||e.group===`Lessons`);return{hits:e,total:e.length}}let e=ea.map(e=>{let t=e.title.toLowerCase(),n=`${t} ${e.text} ${e.meta}`.toLowerCase();return c.every(r=>(e.group===`Concepts`?t:n).includes(r))?{h:e,s:1+c.reduce((e,n)=>e+(t.startsWith(`${n}. `)?9:t.startsWith(n)?6:t.includes(n)?4:0),0)}:{h:e,s:0}}).filter(e=>e.s).sort((e,t)=>t.s-e.s).map(e=>e.h);return{hits:na.flatMap(t=>e.filter(e=>e.group===t).slice(0,ta[t])),total:e.length}},[c]);(0,y.useEffect)(()=>{s.current?.scrollIntoView({block:`nearest`})},[r,l]);let d=e=>{if(!c.length)return e;let t=RegExp(`(${c.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`ig`);return e.split(t).map((e,t)=>t%2?(0,R.jsx)(`mark`,{children:e},t):e)},f=e=>{let t=c.length?e.toLowerCase().indexOf(c[0]):0;return t>90?`…`+e.slice(e.indexOf(` `,t-50)+1):e};return(0,R.jsxs)(`dialog`,{ref:a,className:`sx`,"aria-label":`Search`,onClose:e,onKeyDown:t=>{t.key===`Escape`&&(t.preventDefault(),e()),(t.key===`ArrowDown`||t.key===`ArrowUp`)&&(t.preventDefault(),l.length&&i((r+(t.key===`ArrowDown`?1:l.length-1))%l.length)),t.key===`Enter`&&l[r]&&(t.preventDefault(),location.hash=l[r].to,e())},onClick:t=>t.target===a.current&&e(),children:[(0,R.jsxs)(`div`,{className:`sx__bar`,children:[(0,R.jsx)(ft,{size:17}),(0,R.jsx)(`input`,{ref:o,value:t,onChange:e=>{n(e.target.value),i(0)},placeholder:`Lessons, patterns, problems…`,"aria-label":`Search`}),t&&(0,R.jsx)(`button`,{className:`sx__clear`,onClick:()=>{n(``),i(0),o.current?.focus()},children:`Clear`}),(0,R.jsx)(`button`,{className:`key`,onClick:e,"aria-label":`Close search`,children:`esc`})]}),(0,R.jsxs)(`div`,{className:`sx__list`,children:[!l.length&&(0,R.jsxs)(`div`,{className:`sx__none`,children:[`Nothing matches “`,t,`”. Try a structure, like `,(0,R.jsx)(`button`,{onClick:()=>n(`heap`),children:`heap`}),` or `,(0,R.jsx)(`button`,{onClick:()=>n(`graph`),children:`graph`}),`.`]}),l.map((t,n)=>(0,R.jsxs)(`div`,{children:[(!n||l[n-1].group!==t.group)&&(0,R.jsx)(`div`,{className:`sx__group`,children:t.group}),(0,R.jsxs)(`a`,{ref:n===r?s:void 0,className:`sx__item ${n===r?`is-on`:``}`,href:t.to,onClick:e,onMouseMove:()=>n!==r&&i(n),children:[(0,R.jsx)(`span`,{className:`sx__icon ${t.step?`is-step`:``}`,children:t.step??(0,R.jsx)(se,{size:14})}),(0,R.jsxs)(`span`,{className:`sx__main`,children:[(0,R.jsxs)(`span`,{className:`sx__title`,children:[d(t.title),` `,(0,R.jsx)(`small`,{children:t.meta})]}),(0,R.jsx)(`span`,{className:`sx__text`,children:d(f(t.text))})]}),t.step?(0,R.jsx)(`span`,{className:`chapter k-${t.kind}`,children:t.kind}):(0,R.jsx)(`span`,{className:`sx__kind`,children:t.kind})]})]},t.group+t.to+t.title))]}),(0,R.jsxs)(`div`,{className:`sx__foot`,children:[(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`kbd`,{className:`key`,children:`↑`}),(0,R.jsx)(`kbd`,{className:`key`,children:`↓`}),` move`]}),(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`kbd`,{className:`key`,children:`↵`}),` open`]}),(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`kbd`,{className:`key`,children:`esc`}),` close`]}),(0,R.jsxs)(`span`,{className:`sx__count`,children:[u,` results`]})]})]})}function B({cur:e,done:t,open:n,onClose:r}){let[i,a]=(0,y.useState)([e.mi]),[o,s]=pi(`dsa:progress-open`,!1),c=(0,y.useRef)(null);(0,y.useEffect)(()=>{a(t=>t.includes(e.mi)?t:[e.mi])},[e.mi]),(0,y.useEffect)(()=>{c.current?.scrollIntoView({block:`nearest`})},[e.lesson.slug]);let l=e=>si[e].lessons.filter(e=>t.includes(e.slug)).length,u=ci.filter(e=>t.includes(e.lesson.slug)).length;return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`aside`,{className:`sidebar ${n?`is-open`:``}`,"aria-label":`Course`,children:[(0,R.jsxs)(`div`,{className:`tree-root`,children:[(0,R.jsx)(Ie,{size:17,fill:`currentColor`}),(0,R.jsx)(`span`,{children:`Course`}),(0,R.jsxs)(`span`,{className:`tree-root__meta`,children:[ci.length,` lessons`]}),(0,R.jsx)(`button`,{className:`drawer-close`,onClick:r,"aria-label":`Close the course menu`,children:(0,R.jsx)(Pt,{size:16})})]}),(0,R.jsx)(`nav`,{className:`course`,children:si.map((n,o)=>{let s=i.includes(o);return(0,R.jsxs)(`section`,{className:`mod`,children:[(0,R.jsxs)(`button`,{className:`mod__head`,"aria-expanded":s,onClick:()=>a(s?i.filter(e=>e!==o):[...i,o]),children:[s?(0,R.jsx)(pe,{size:13}):(0,R.jsx)(he,{size:13}),(0,R.jsx)(s?Pe:Ie,{size:17,color:n.color,fill:n.color,fillOpacity:s?.45:.9}),(0,R.jsxs)(`span`,{className:`mod__title`,children:[li(o),`. `,n.title]}),(0,R.jsxs)(`span`,{className:`mod__count`,children:[l(o),`/`,n.lessons.length]})]}),s&&(0,R.jsx)(`ul`,{className:`mod__lessons`,children:n.lessons.map(n=>{let i=n===e.lesson;return(0,R.jsx)(`li`,{children:(0,R.jsxs)(`a`,{ref:i?c:void 0,href:ui(n.slug),"aria-current":i?`page`:void 0,onClick:r,children:[t.includes(n.slug)?(0,R.jsx)(ye,{size:13,className:`tick`}):(0,R.jsx)(Me,{size:13}),(0,R.jsx)(`span`,{children:n.title})]})},n.slug)})})]},n.title)})}),(0,R.jsxs)(`div`,{className:`card progress`,children:[(0,R.jsxs)(`button`,{className:`progress__head`,"aria-expanded":o,onClick:()=>s(!o),children:[(0,R.jsx)(`span`,{className:`eyebrow`,children:`Progress`}),(0,R.jsxs)(`span`,{className:`progress__pct`,children:[u,` / `,ci.length]}),o?(0,R.jsx)(_e,{size:13}):(0,R.jsx)(he,{size:13})]}),o&&(0,R.jsxs)(`div`,{className:`progress__body`,children:[(0,R.jsx)(`div`,{className:`bar`,children:(0,R.jsx)(`i`,{style:{width:`${u/ci.length*100}%`}})}),si.map((e,t)=>(0,R.jsxs)(`div`,{className:`progress__row`,children:[(0,R.jsx)(`span`,{className:`check ${l(t)===e.lessons.length?`is-on`:l(t)?`is-part`:``}`,children:l(t)===e.lessons.length&&(0,R.jsx)(de,{size:10,strokeWidth:3})}),(0,R.jsx)(`span`,{children:e.title}),(0,R.jsxs)(`b`,{children:[l(t),`/`,e.lessons.length]})]},e.title))]})]})]}),n&&(0,R.jsx)(`div`,{className:`drawer-backdrop`,onClick:r})]})}var V=(e,t)=>{let n=e.length,r=(e,n)=>{let r=Math.hypot(n[0]-e[0],n[1]-e[1])||1,i=Math.min(t,r/2)/r;return[e[0]+(n[0]-e[0])*i,e[1]+(n[1]-e[1])*i]};return e.map((t,i)=>{let a=r(t,e[(i+n-1)%n]),o=r(t,e[(i+1)%n]);return`${i?`L`:`M`}${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${t[0].toFixed(1)} ${t[1].toFixed(1)} ${o[0].toFixed(1)} ${o[1].toFixed(1)}`}).join(``)+`Z`};function ia({i:e}){let t=e.w/2,n=t*.577,{h:r}=e,i=Math.min(9,e.w/9),a=e.t??``,o=e.flat?Math.min(e.w>70?17:14,e.w*.72/Math.max(1,a.length*.6)):Math.min(e.w>80?15:17,e.w*.84/Math.max(1,a.length*.6)),s=!e.flat&&e.w>80?a.split(`
`):[a];return(0,R.jsxs)(`g`,{transform:`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`,opacity:e.o,className:`blk tone-${e.c}`,children:[(0,R.jsx)(`ellipse`,{cx:0,cy:r+n*.5,rx:t*1.04,ry:n*1.02,className:`blk__shadow`}),(0,R.jsx)(`path`,{d:V([[0,-n],[t,0],[t,r],[0,n+r],[-t,r],[-t,0]],i),className:`blk__left`}),(0,R.jsx)(`path`,{d:`M0 ${n}L${t-1} 1V${r-1}L0 ${n+r-2}Z`,className:`blk__right`}),(0,R.jsx)(`path`,{d:V([[0,-n],[t,0],[0,n],[-t,0]],i),className:`blk__top`}),(0,R.jsx)(`path`,{d:V([[0,-n],[t,0],[t,r],[0,n+r],[-t,r],[-t,0]],i),className:`blk__line`}),s.map((t,n)=>(0,R.jsx)(`text`,{className:`blk__text`,fontSize:o,y:(e.flat?0:r/2+2)+o*.36+(n-(s.length-1)/2)*o*1.15,children:t},n))]})}function aa({e,still:t}){let n=e.b[0]-e.a[0],r=e.b[1]-e.a[1],i=Math.hypot(n,r)||1,a=[n/i,r/i],o=e.bend??0,s=[(e.a[0]+e.b[0])/2-a[1]*-o*1.2,(e.a[1]+e.b[1])/2+a[0]*-o*1.2],c=Math.min((e.trim??0)*(1-.18*Math.abs(a[1])),i*.42),l=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[e[0]+(t[0]-e[0])/n*c,e[1]+(t[1]-e[1])/n*c]},u=l(e.a,s),d=l(e.b,s),f=`M${u[0].toFixed(1)} ${u[1].toFixed(1)}Q${s[0].toFixed(1)} ${s[1].toFixed(1)} ${d[0].toFixed(1)} ${d[1].toFixed(1)}`,p=[(u[0]+d[0])/4+s[0]/2,(u[1]+d[1])/4+s[1]/2];return(0,R.jsxs)(`g`,{opacity:e.o,className:`wire ${e.c?`tone-${e.c} is-hot`:``}`,children:[(0,R.jsx)(`path`,{d:f,className:`wire__line`,strokeDasharray:e.dash?`5 5`:void 0,markerEnd:e.arrow?`url(#arrow)`:void 0}),e.flow&&!t&&[0,.5].map(e=>(0,R.jsx)(`circle`,{r:4.2,className:`wire__dot`,children:(0,R.jsx)(`animateMotion`,{dur:`1.5s`,begin:`${-e*1.5}s`,repeatCount:`indefinite`,path:f})},e)),e.t&&(0,R.jsxs)(`g`,{transform:`translate(${p[0]} ${p[1]})`,children:[(0,R.jsx)(`rect`,{x:-e.t.length*4-7,y:-10,width:e.t.length*8+14,height:20,rx:10,className:`pill__box`}),(0,R.jsx)(`text`,{className:`pill__text`,y:4.3,children:e.t})]})]})}function oa({p:e,x:t,y:n,w:r,h:i}){return(0,R.jsxs)(`g`,{transform:`translate(${t} ${n})`,className:`pnl`,children:[(0,R.jsx)(`rect`,{x:2,y:3,width:r,height:i,rx:11,className:`pnl__drop`}),(0,R.jsx)(`rect`,{width:r,height:i,rx:11,className:`pnl__box`}),(0,R.jsx)(`path`,{d:`M14 13.500l4 3.500-4 3.500M20.500 21h5`,className:`pnl__glyph`}),(0,R.jsx)(`text`,{x:33,y:21.5,className:`pnl__title ${/[[²]/.test(e.title)?`is-code`:``}`,children:e.title}),(0,R.jsx)(`path`,{d:`M12 31H${r-12}`,className:`pnl__rule`}),e.lines.map((t,n)=>(0,R.jsxs)(`g`,{children:[e.hl?.includes(n)&&(0,R.jsx)(`rect`,{x:7,y:37+n*19,width:r-14,height:19,rx:4,className:`pnl__hl`}),(0,R.jsx)(`text`,{x:15,y:50.5+n*19,className:`pnl__line ${e.hl?.includes(n)?`is-on`:``}`,children:t})]},n)),e.curves&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`path`,{d:`M22 44V${i-26}H${r-16}`,className:`pnl__axis`}),(0,R.jsx)(`text`,{x:27,y:50,className:`pnl__small`,children:`work`}),(0,R.jsx)(`text`,{x:r-16,y:i-11,textAnchor:`end`,className:`pnl__small`,children:`input size →`}),e.curves.map(e=>{let t=e=>22+e*(r-92),n=e=>i-27-e*(i-84),a=[];for(let r=0;r<=1.0001;r+=.025){let i=e.f(r);if(a.push([t(r),n(Math.min(i,1.06))]),i>1.06)break}let o=a[a.length-1];return(0,R.jsxs)(`g`,{className:`tone-${e.c}`,children:[(0,R.jsx)(`path`,{d:`M`+a.map(e=>`${e[0].toFixed(1)} ${e[1].toFixed(1)}`).join(`L`),className:`pnl__curve`}),(0,R.jsx)(`text`,{x:o[0]+5,y:o[1]+4,className:`pnl__small is-name`,children:e.name})]},e.name)})]})]})}var sa=(0,y.memo)(function({VW:e,VH:t}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`defs`,{children:[(0,R.jsxs)(`pattern`,{id:`iso`,width:`50`,height:`29`,patternUnits:`userSpaceOnUse`,children:[(0,R.jsx)(`circle`,{cx:`12.5`,cy:`7.25`,r:`1.2`,className:`floor`}),(0,R.jsx)(`circle`,{cx:`37.5`,cy:`21.75`,r:`1.2`,className:`floor`})]}),(0,R.jsxs)(`radialGradient`,{id:`fade`,children:[(0,R.jsx)(`stop`,{offset:`.35`,stopColor:`#fff`}),(0,R.jsx)(`stop`,{offset:`1`,stopColor:`#fff`,stopOpacity:`0`})]}),(0,R.jsx)(`mask`,{id:`floorMask`,children:(0,R.jsx)(`rect`,{width:e,height:t,fill:`url(#fade)`})}),(0,R.jsx)(`marker`,{id:`arrow`,viewBox:`0 0 10 10`,refX:`8`,refY:`5`,markerWidth:`5.500`,markerHeight:`5.500`,orient:`auto-start-reverse`,children:(0,R.jsx)(`path`,{d:`M0 .8L10 5L0 9.200Z`,fill:`context-stroke`})})]}),(0,R.jsx)(`rect`,{width:e,height:t,fill:`url(#iso)`,mask:`url(#floorMask)`})]})});function ca({frame:e,cam:t,size:n,VW:r,VH:i,still:a}){let o=[...e.items].sort((e,t)=>(e.z??0)-(t.z??0)||e.y+e.h-t.y-t.h);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(sa,{VW:r,VH:i}),(0,R.jsxs)(`g`,{className:`cam`,style:{transform:`translate(${t.tx}px, ${t.ty}px) scale(${t.s})`},children:[e.zones.map(e=>(0,R.jsxs)(`g`,{opacity:e.o,className:`zone ${e.c?`tone-${e.c}`:``}`,children:[(0,R.jsx)(`path`,{d:V(e.pts,8)}),e.t&&(0,R.jsx)(`text`,{transform:`matrix(.866 .5 -.866 .5 ${e.pts[3][0]-14} ${e.pts[3][1]+8})`,y:10,children:e.t})]},e.id)),e.edges.map(e=>(0,R.jsx)(aa,{e,still:a},e.id)),e.notes.map(e=>(0,R.jsx)(`text`,{x:e.x,y:e.y,opacity:e.o,className:`note`,children:e.t},e.id)),o.map(e=>(0,R.jsx)(ia,{i:e},e.id)),e.pills.map(e=>(0,R.jsxs)(`g`,{transform:`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`,opacity:e.o,className:`pill ${e.c?`tone-${e.c}`:``}`,children:[(0,R.jsx)(`rect`,{x:-It(e.t)/2+1.2,y:-9.5,width:It(e.t),height:23,rx:11.5,className:`pill__drop`}),(0,R.jsx)(`rect`,{x:-It(e.t)/2,y:-11.5,width:It(e.t),height:23,rx:11.5,className:`pill__box`}),(0,R.jsx)(`text`,{className:`pill__text`,y:4.3,children:e.t})]},e.id))]}),e.panel&&n&&(0,R.jsx)(oa,{p:e.panel,x:t.px,y:t.py,w:n.w,h:n.h})]})}var la=(e,t,n)=>e+(t-e)*n,ua=(e,t,n)=>[la(e[0],t[0],n),la(e[1],t[1],n)];function da(e,t,n,r){let i=new Map(e.map(e=>[e.id,e])),a=new Set(t.map(e=>e.id)),o=t.map(e=>{let t=i.get(e.id);return t?{...r(t,e),o:la(t.o??1,1,n)}:{...e,o:n}});return[...e.filter(e=>!a.has(e.id)).map(e=>({...e,o:(e.o??1)*(1-n)})).filter(e=>e.o>.02),...o]}var fa=(e,t,n)=>({...t,items:da(e.items,t.items,n,(e,t)=>{let r=t.x-e.x,i=t.flat&&!t.z&&Math.abs(r)>12?Math.sin(Math.PI*n)*30*Math.sign(r):0;return{...t,x:la(e.x,t.x,n)+i,y:la(e.y,t.y,n)-i*.58,h:la(e.h,t.h,n),w:la(e.w,t.w,n)}}),edges:da(e.edges,t.edges,n,(e,t)=>({...t,a:ua(e.a,t.a,n),b:ua(e.b,t.b,n)})),pills:da(e.pills,t.pills,n,(e,t)=>({...t,x:la(e.x,t.x,n),y:la(e.y,t.y,n)})),notes:da(e.notes,t.notes,n,(e,t)=>t),zones:da(e.zones,t.zones,n,(e,t)=>({...t,pts:e.pts.length===t.pts.length?t.pts.map((t,r)=>ua(e.pts[r],t,n)):t.pts}))});function pa(e,t){let[n,r]=(0,y.useState)(e),i=(0,y.useRef)(e);return(0,y.useEffect)(()=>{if(i.current===e)return;let n=i.current,a=performance.now(),o=e=>{i.current=e,r(e)};if(t<=0)return o(e);let s=0,c=r=>{let i=Math.min(1,Math.max(0,(r-a)/t));o(i===1?e:fa(n,e,1-(1-i)**3)),i<1&&(s=requestAnimationFrame(c))};s=requestAnimationFrame(c);let l=setTimeout(()=>{cancelAnimationFrame(s),o(e)},t+80);return()=>{cancelAnimationFrame(s),clearTimeout(l)}},[e,t]),n}var ma=1250,ha=3600,ga=[[`b`,`data`],[`o`,`active now`],[`y`,`marked`],[`g`,`settled`],[`v`,`stored`],[`r`,`conflict`],[`x`,`ruled out`]],_a=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches;function va(e,t){let[n,r]=(0,y.useState)({key:t,i:0,playing:!_a(),run:0}),i=n.key===t?n:{...n,key:t,i:0};i!==n&&r(i);let a=e.length-1;return(0,y.useEffect)(()=>{if(!i.playing||a<1)return;let e=setTimeout(()=>r(e=>({...e,i:e.i>=a?0:e.i+1})),i.i===a?ha:ma);return()=>clearTimeout(e)},[i.i,i.key,i.playing,i.run,a]),{i:Math.min(i.i,a),playing:i.playing,run:i.run,toggle:()=>r(e=>({...e,playing:!e.playing})),replay:()=>r(e=>({...e,i:0,playing:!0,run:e.run+1})),seek:e=>r(t=>({...t,i:Math.max(0,Math.min(a,e)),playing:!1}))}}function ya({frames:e,player:t}){let n=(0,y.useRef)(null),r=(0,y.useRef)(null),[i,a]=(0,y.useState)({w:806,h:520});(0,y.useLayoutEffect)(()=>{let e=()=>{let e=n.current.getBoundingClientRect();e.width&&e.height&&a({w:e.width,h:e.height})};e();let t=new ResizeObserver(e);return t.observe(n.current),()=>t.disconnect()},[]),(0,y.useEffect)(()=>{t.playing?r.current?.unpauseAnimations():r.current?.pauseAnimations()},[t.playing]);let o=Math.max(560,i.w),s=i.h*o/i.w,c=(0,y.useMemo)(()=>zt(e,o,s),[e,o,s]),l=(0,y.useMemo)(()=>Lt(e),[e]),u=e[t.i],d=_a(),f=pa(u,d?0:520),p=(0,y.useMemo)(()=>new Set(e.flatMap(e=>[...e.items.map(e=>e.c),...e.edges.map(e=>e.c)])),[e]);return(0,R.jsxs)(`section`,{className:`stage`,"aria-label":`Animated diagram`,children:[(0,R.jsxs)(`div`,{className:`stage__bar`,children:[(0,R.jsx)(`div`,{className:`stage__hud`,children:u.hud.map(([e,t])=>{let n=e[0]===`+`?`good`:e[0]===`-`?`bad`:``;return(0,R.jsxs)(`div`,{className:`chip ${n}`,children:[(0,R.jsx)(`span`,{className:`chip__label`,children:e.replace(/^[+-]/,``)}),(0,R.jsx)(`span`,{className:`chip__value`,children:t})]},e)})}),(0,R.jsxs)(`div`,{className:`stage__tools`,children:[(0,R.jsxs)(`button`,{className:`tool`,onClick:t.replay,"aria-label":`Replay this step (R)`,children:[(0,R.jsx)(ut,{size:13}),(0,R.jsx)(`span`,{children:`Replay`})]}),(0,R.jsxs)(`button`,{className:`tool`,onClick:t.toggle,"aria-label":t.playing?`Pause animation (Space)`:`Play animation (Space)`,children:[t.playing?(0,R.jsx)(it,{size:13}):(0,R.jsx)(ot,{size:13}),(0,R.jsx)(`span`,{children:t.playing?`Pause`:`Play`})]})]})]}),(0,R.jsx)(`div`,{className:`stage__canvas`,ref:n,children:(0,R.jsx)(`svg`,{ref:r,viewBox:`0 0 ${o} ${s}`,role:`img`,"aria-label":u.items.map(e=>e.t).filter(Boolean).join(`, `),children:(0,R.jsx)(ca,{frame:f,cam:c,size:l,VW:o,VH:s,still:d})})}),(0,R.jsxs)(`div`,{className:`stage__foot`,children:[(0,R.jsx)(`div`,{className:`stage__legend`,children:ga.filter(([e])=>p.has(e)).map(([e,t])=>(0,R.jsxs)(`span`,{children:[(0,R.jsx)(`i`,{className:`lg tone-${e}`}),t]},e))}),e.length>1&&(0,R.jsxs)(`div`,{className:`scrub`,children:[(0,R.jsx)(`button`,{onClick:()=>t.seek(t.i-1),disabled:!t.i,"aria-label":`Previous frame`,children:(0,R.jsx)(vt,{size:12})}),(0,R.jsx)(`input`,{type:`range`,min:0,max:e.length-1,value:t.i,onChange:e=>t.seek(+e.target.value),"aria-label":`Animation frame`}),(0,R.jsx)(`button`,{onClick:()=>t.seek(t.i+1),disabled:t.i===e.length-1,"aria-label":`Next frame`,children:(0,R.jsx)(bt,{size:12})}),(0,R.jsxs)(`span`,{children:[t.i+1,`/`,e.length]})]})]})]})}function ba({at:e,step:t,quiet:n,drawer:r,setDrawer:i}){let a=ci[e],{lesson:o}=a,s=o.steps[t],c=t===o.steps.length-1,l=ci[e-1],u=ci[e+1],[d,f]=pi(`dsa:done`,[]),p=va(s.frames,`${o.slug}/${t}`),m=(0,y.useRef)(null),h=Hi.filter(e=>e.lessons[0]===o.slug),g=t?ui(o.slug,t):l&&ui(l.lesson.slug,l.lesson.steps.length),_=c?u&&ui(u.lesson.slug):ui(o.slug,t+2);(0,y.useEffect)(()=>{document.title=`${o.title} · DSA Lab`},[o]),(0,y.useEffect)(()=>{m.current?.scrollTo(0,0)},[o,t]),(0,y.useEffect)(()=>{c&&f(e=>e.includes(o.slug)?e:[...e,o.slug])},[c,o,f]),(0,y.useEffect)(()=>{let e=e=>{let t=e.target;n||e.metaKey||e.ctrlKey||e.altKey||t.matches(`input, textarea`)||(e.key===`ArrowRight`&&_?location.hash=_:e.key===`ArrowLeft`&&g?location.hash=g:e.key.toLowerCase()===`r`?p.replay():e.key===` `&&!t.closest(`button, a`)&&(e.preventDefault(),p.toggle()))};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)});let v=(0,y.useMemo)(()=>o.learn.map((e,n)=>t>=Math.ceil((n+1)*(o.steps.length-1)/o.learn.length)),[o,t]);return(0,R.jsxs)(`div`,{className:`body`,children:[(0,R.jsx)(B,{cur:a,done:d,open:r,onClose:()=>i(!1)}),(0,R.jsxs)(`main`,{className:`sheet`,children:[(0,R.jsxs)(`div`,{className:`lesson-head`,children:[(0,R.jsxs)(`div`,{className:`crumb`,children:[li(a.mi),`. `,a.module.title,(0,R.jsx)(`i`,{children:`/`}),`Lesson `,a.li+1,` of `,a.module.lessons.length]}),(0,R.jsxs)(`div`,{className:`lesson-head__row`,children:[(0,R.jsx)(`h1`,{children:o.title}),(0,R.jsxs)(`div`,{className:`tags`,children:[(0,R.jsxs)(`span`,{className:`tag t-y`,children:[(0,R.jsx)(Ce,{size:12}),o.min,` min`]}),(0,R.jsxs)(`span`,{className:`tag t-g`,children:[(0,R.jsx)(gt,{size:12}),o.level]}),(0,R.jsxs)(`span`,{className:`tag t-v`,children:[(0,R.jsx)(Xe,{size:12}),o.steps.length,` steps`]})]})]}),(0,R.jsx)(`p`,{className:`subtitle`,children:o.sub})]}),(0,R.jsx)(ya,{frames:s.frames,player:p},o.slug),(0,R.jsxs)(`section`,{className:`timeline`,"aria-label":`In this lesson`,children:[(0,R.jsxs)(`div`,{className:`timeline__head`,children:[(0,R.jsx)(`span`,{className:`eyebrow`,children:`In this lesson`}),(0,R.jsxs)(`span`,{children:[`Step `,t+1,` of `,o.steps.length]})]}),(0,R.jsx)(`ol`,{style:{"--n":o.steps.length},children:o.steps.map((e,n)=>(0,R.jsx)(`li`,{className:n<t?`is-done`:n===t?`is-current`:``,children:(0,R.jsxs)(`a`,{href:ui(o.slug,n+1),title:e.title,"aria-current":n===t?`step`:void 0,children:[(0,R.jsx)(`b`,{children:n+1}),(0,R.jsx)(`span`,{children:e.short})]})},n))})]})]}),(0,R.jsxs)(`aside`,{className:`rail`,"aria-label":`Guide`,children:[(0,R.jsxs)(`section`,{className:`card guide`,children:[(0,R.jsxs)(`div`,{className:`guide__meta`,children:[(0,R.jsxs)(`span`,{children:[`Step `,t+1,` / `,o.steps.length]}),(0,R.jsx)(`span`,{className:`chapter k-${s.kind}`,children:s.kind})]}),(0,R.jsxs)(`div`,{className:`guide__content`,ref:m,children:[(0,R.jsx)(`h2`,{children:s.title}),(0,R.jsx)($i,{text:s.body}),c&&!!h.length&&(0,R.jsx)(`div`,{className:`to-practice`,children:h.map(e=>(0,R.jsxs)(`a`,{className:`btn`,href:`#/practice/${e.slug}`,children:[(0,R.jsx)(ke,{size:14}),(0,R.jsxs)(`span`,{children:[`Practise: `,e.title]}),(0,R.jsx)(C,{size:14})]},e.slug))}),c&&u&&(0,R.jsxs)(Qi,{kind:`next`,children:[`Next up: `,z(`**${u.lesson.title}**`),`. `,u.lesson.sub]}),c&&!u&&(0,R.jsx)(Qi,{kind:`next`,children:`That was the last lesson. Use the progress card to revisit anything you skipped.`})]},`${o.slug}/${t}`),(0,R.jsxs)(`div`,{className:`guide__nav`,children:[g?(0,R.jsxs)(`a`,{className:`btn`,href:g,children:[(0,R.jsx)(S,{size:14}),`Back`]}):(0,R.jsxs)(`span`,{className:`btn is-off`,children:[(0,R.jsx)(S,{size:14}),`Back`]}),_?(0,R.jsxs)(`a`,{className:`btn is-pop`,href:_,children:[(0,R.jsx)(`span`,{children:c?u.lesson.title:`Next: ${o.steps[t+1].short}`}),(0,R.jsx)(C,{size:15})]}):(0,R.jsxs)(`span`,{className:`btn is-pop`,children:[(0,R.jsx)(`span`,{children:`Course complete`}),(0,R.jsx)(de,{size:15})]})]}),(0,R.jsxs)(`div`,{className:`guide__hint`,children:[(0,R.jsx)(He,{size:13}),(0,R.jsx)(`kbd`,{className:`key`,children:`←`}),(0,R.jsx)(`kbd`,{className:`key`,children:`→`}),` step · `,(0,R.jsx)(`kbd`,{className:`key`,children:`R`}),` replay · `,(0,R.jsx)(`kbd`,{className:`key`,children:`Space`}),` pause`]})]}),(0,R.jsxs)(`section`,{className:`card learn`,children:[(0,R.jsx)(`div`,{className:`eyebrow`,children:`You’ll learn`}),(0,R.jsx)(`ul`,{children:o.learn.map((e,t)=>(0,R.jsxs)(`li`,{className:v[t]?`is-hit`:``,children:[(0,R.jsx)(`span`,{className:`check ${v[t]?`is-on`:``}`,children:v[t]&&(0,R.jsx)(de,{size:10,strokeWidth:3})}),e]},e))})]})]})]})}var xa=`#include <algorithm>
#include <climits>
#include <deque>
#include <functional>
#include <numeric>
#include <queue>
#include <stack>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct ListNode { int val; ListNode* next; };
struct TreeNode { int val; TreeNode* left; TreeNode* right; };

// @ hashing
vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;              // value -> index
    for (int i = 0; i < (int)nums.size(); i++) {
        auto it = seen.find(target - nums[i]); // ask first, then store
        if (it != seen.end()) return {it->second, i};
        seen[nums[i]] = i;
    }
    return {};
}

// Group items that share a key
vector<vector<string>> groupAnagrams(vector<string>& words) {
    unordered_map<string, vector<string>> groups;
    for (auto& w : words) {
        string key = w;
        sort(key.begin(), key.end());
        groups[key].push_back(w);
    }
    vector<vector<string>> out;
    for (auto& [key, group] : groups) out.push_back(group);
    return out;
}

// @ two-pointers
// Opposite ends: the array must be sorted
vector<int> pairSum(vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left < right) {
        int total = nums[left] + nums[right];
        if (total == target) return {left, right};
        if (total < target) left++;            // need more
        else right--;                          // need less
    }
    return {};
}

// Same direction: read ahead, write behind
int removeDuplicates(vector<int>& nums) {
    int write = 0;
    for (int x : nums)
        if (write == 0 || x != nums[write - 1])
            nums[write++] = x;
    return write;                              // new length
}

// @ sliding-window
// Variable size: grow right, shrink left while the window is bad
int longestUnique(const string& s) {
    vector<int> count(256);
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        unsigned char ch = s[right];
        count[ch]++;
        while (count[ch] > 1)                  // window is invalid
            count[(unsigned char)s[left++]]--;
        best = max(best, right - left + 1);
    }
    return best;
}

// Fixed size k: add one, drop one
int maxWindowSum(vector<int>& nums, int k) {
    int total = accumulate(nums.begin(), nums.begin() + k, 0);
    int best = total;
    for (int i = k; i < (int)nums.size(); i++) {
        total += nums[i] - nums[i - k];
        best = max(best, total);
    }
    return best;
}

// @ prefix-sum
// How many subarrays add up to k? Works with negatives.
int countSubarrays(vector<int>& nums, int k) {
    unordered_map<int, int> seen{{0, 1}};      // the empty prefix
    int prefix = 0, answer = 0;
    for (int x : nums) {
        prefix += x;
        auto it = seen.find(prefix - k);
        if (it != seen.end()) answer += it->second;
        seen[prefix]++;
    }
    return answer;
}

// Difference array: many range updates, read once at the end
vector<int> applyUpdates(int n, vector<vector<int>>& updates) {
    vector<int> diff(n + 1);
    for (auto& u : updates) {                  // {start, end, add}
        diff[u[0]] += u[2];
        diff[u[1] + 1] -= u[2];                // end is inclusive
    }
    for (int i = 1; i < n; i++) diff[i] += diff[i - 1];
    diff.pop_back();
    return diff;
}

// @ kadane
int maxSubarray(vector<int>& nums) {
    int here = nums[0], best = nums[0];        // not 0: all may be negative
    for (int i = 1; i < (int)nums.size(); i++) {
        here = max(nums[i], here + nums[i]);   // start fresh or extend
        best = max(best, here);
    }
    return best;
}

// @ cyclic-sort
// Value v belongs at index v - 1
int firstMissingPositive(vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++)
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i])
            swap(nums[i], nums[nums[i] - 1]);
    for (int i = 0; i < n; i++)
        if (nums[i] != i + 1) return i + 1;
    return n + 1;
}

// @ intervals
vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());  // by start
    vector<vector<int>> out;
    for (auto& cur : intervals) {
        if (!out.empty() && cur[0] <= out.back()[1])
            out.back()[1] = max(out.back()[1], cur[1]);
        else
            out.push_back(cur);
    }
    return out;
}

// Sweep line: the most intervals active at once
int maxOverlap(vector<vector<int>>& intervals) {
    vector<pair<int, int>> events;
    for (auto& cur : intervals) {
        events.push_back({cur[0], 1});
        events.push_back({cur[1], -1});        // at a tie, -1 sorts first
    }
    sort(events.begin(), events.end());
    int active = 0, best = 0;
    for (auto& [time, change] : events) {
        active += change;
        best = max(best, active);
    }
    return best;
}

// @ matrix
vector<int> spiralOrder(vector<vector<int>>& grid) {
    int top = 0, bottom = (int)grid.size() - 1;
    int left = 0, right = (int)grid[0].size() - 1;
    vector<int> out;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) out.push_back(grid[top][c]);
        top++;
        for (int r = top; r <= bottom; r++) out.push_back(grid[r][right]);
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) out.push_back(grid[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) out.push_back(grid[r][left]);
            left++;
        }
    }
    return out;
}

// Rotate 90 degrees clockwise = transpose, then reverse each row
void rotateGrid(vector<vector<int>>& grid) {
    int n = grid.size();
    for (int r = 0; r < n; r++)
        for (int c = r + 1; c < n; c++)
            swap(grid[r][c], grid[c][r]);
    for (auto& row : grid) reverse(row.begin(), row.end());
}

// @ binary-search
// First index with nums[i] >= target (may be nums.size())
int lowerBound(vector<int>& nums, int target) {
    int lo = 0, hi = nums.size();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] >= target) hi = mid;     // mid could be the answer
        else lo = mid + 1;                     // mid is ruled out
    }
    return lo;
}

// Rotated sorted array: one half is always sorted
int searchRotated(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {           // left half is sorted
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                               // right half is sorted
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}

// @ binary-search-answer
// Smallest eating speed that finishes every pile in \`hours\`
int minSpeed(vector<int>& piles, int hours) {
    auto works = [&](int speed) {
        long long need = 0;
        for (int p : piles) need += (p + speed - 1LL) / speed;
        return need <= hours;
    };
    int lo = 1, hi = *max_element(piles.begin(), piles.end());
    while (lo < hi) {                          // hi must always work
        int mid = lo + (hi - lo) / 2;
        if (works(mid)) hi = mid;              // try smaller
        else lo = mid + 1;
    }
    return lo;
}

// @ fast-slow
ListNode* middle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

// Where does the cycle begin? nullptr if there is no cycle.
ListNode* cycleStart(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {                    // they met inside the loop
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}

// @ list-reversal
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    while (head) {
        ListNode* next = head->next;           // save it before cutting
        head->next = prev;
        prev = head;
        head = next;
    }
    return prev;
}

// Reverse only positions left..right (1-based)
ListNode* reverseBetween(ListNode* head, int left, int right) {
    ListNode dummy{0, head};
    ListNode* before = &dummy;
    for (int i = 1; i < left; i++) before = before->next;
    ListNode* tail = before->next;             // will end up last
    for (int i = left; i < right; i++) {
        ListNode* moved = tail->next;          // pull the next node out...
        tail->next = moved->next;
        moved->next = before->next;            // ...and put it at the front
        before->next = moved;
    }
    return dummy.next;
}

// @ stack
bool isValid(const string& s) {
    unordered_map<char, char> partner{{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> st;
    for (char ch : s) {
        if (partner.count(ch)) {
            if (st.empty() || st.top() != partner[ch]) return false;
            st.pop();
        } else {
            st.push(ch);
        }
    }
    return st.empty();                         // nothing left open
}

// @ monotonic-stack
// For each item, the next greater value to its right (or -1)
vector<int> nextGreater(vector<int>& nums) {
    vector<int> answer(nums.size(), -1), st;   // st: indexes still waiting
    for (int i = 0; i < (int)nums.size(); i++) {
        while (!st.empty() && nums[st.back()] < nums[i]) {
            answer[st.back()] = nums[i];
            st.pop_back();
        }
        st.push_back(i);
    }
    return answer;
}

// Monotonic deque: maximum of every window of size k
vector<int> windowMax(vector<int>& nums, int k) {
    deque<int> dq;                             // indexes, values decreasing
    vector<int> out;
    for (int i = 0; i < (int)nums.size(); i++) {
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (dq.front() <= i - k) dq.pop_front();   // fell out of the window
        if (i >= k - 1) out.push_back(nums[dq.front()]);
    }
    return out;
}

// @ tree-dfs
// Return one thing to the parent, record another on the way
int height(TreeNode* node, int& best) {
    if (!node) return 0;
    int left = height(node->left, best);
    int right = height(node->right, best);
    best = max(best, left + right);            // path bending here
    return 1 + max(left, right);               // what the parent needs
}

int diameter(TreeNode* root) {
    int best = 0;
    height(root, best);
    return best;
}

// @ tree-bfs
vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> out;
    queue<TreeNode*> q;
    if (root) q.push(root);
    while (!q.empty()) {
        vector<int> level;
        for (int n = q.size(); n > 0; n--) {   // freeze this level's size
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        out.push_back(level);
    }
    return out;
}

// @ bst
// Every node must fit inside the range its ancestors allow
bool isBST(TreeNode* node, long low = LONG_MIN, long high = LONG_MAX) {
    if (!node) return true;
    return low < node->val && node->val < high
        && isBST(node->left, low, node->val)
        && isBST(node->right, node->val, high);
}

// Inorder visits a BST in sorted order
int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    while (root || !st.empty()) {
        while (root) { st.push(root); root = root->left; }
        root = st.top(); st.pop();
        if (--k == 0) return root->val;
        root = root->right;
    }
    return -1;
}

// @ top-k
// Keep the k largest in a MIN-heap; the weakest sits on top
int kthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> heap;
    for (int x : nums) {
        heap.push(x);
        if ((int)heap.size() > k) heap.pop();
    }
    return heap.top();
}

// The library's quickselect: O(n) on average, no heap
int kthLargestFast(vector<int>& nums, int k) {
    nth_element(nums.begin(), nums.begin() + k - 1, nums.end(), greater<int>());
    return nums[k - 1];
}

// @ two-heaps
class MedianFinder {
    priority_queue<int> low;                               // max-heap
    priority_queue<int, vector<int>, greater<int>> high;   // min-heap
public:
    void add(int x) {
        low.push(x);
        high.push(low.top()); low.pop();
        if (high.size() > low.size()) { low.push(high.top()); high.pop(); }
    }
    double median() {
        if (low.size() > high.size()) return low.top();
        return ((double)low.top() + high.top()) / 2;
    }
};

// @ k-way-merge
vector<int> mergeKSorted(vector<vector<int>>& lists) {
    using Entry = tuple<int, int, int>;        // value, list, position
    priority_queue<Entry, vector<Entry>, greater<Entry>> heap;
    for (int i = 0; i < (int)lists.size(); i++)
        if (!lists[i].empty()) heap.push({lists[i][0], i, 0});
    vector<int> out;
    while (!heap.empty()) {
        auto [value, i, j] = heap.top(); heap.pop();
        out.push_back(value);
        if (j + 1 < (int)lists[i].size())      // refill from the same list
            heap.push({lists[i][j + 1], i, j + 1});
    }
    return out;
}

// @ trie
class Trie {
    struct Node {
        Node* next[26] = {};
        bool end = false;                      // a word ends here
    };
    Node* root = new Node();

    Node* walk(const string& text) {
        Node* node = root;
        for (char ch : text) {
            node = node->next[ch - 'a'];
            if (!node) return nullptr;
        }
        return node;
    }
public:
    void insert(const string& word) {
        Node* node = root;
        for (char ch : word) {
            Node*& child = node->next[ch - 'a'];
            if (!child) child = new Node();
            node = child;
        }
        node->end = true;
    }
    bool search(const string& word) {
        Node* node = walk(word);
        return node && node->end;
    }
    bool startsWith(const string& prefix) { return walk(prefix); }
};

// @ components
void sink(vector<vector<char>>& grid, int r, int c) {
    if (r < 0 || c < 0 || r >= (int)grid.size() || c >= (int)grid[0].size()
        || grid[r][c] != '1') return;
    grid[r][c] = '0';                          // mark before going deeper
    sink(grid, r + 1, c); sink(grid, r - 1, c);
    sink(grid, r, c + 1); sink(grid, r, c - 1);
}

int countIslands(vector<vector<char>>& grid) {
    int islands = 0;
    for (int r = 0; r < (int)grid.size(); r++)
        for (int c = 0; c < (int)grid[0].size(); c++)
            if (grid[r][c] == '1') {
                islands++;
                sink(grid, r, c);
            }
    return islands;
}

// @ shortest-steps
// Fewest moves from the top-left to the bottom-right; 1 = wall
int shortestPath(vector<vector<int>> grid) {
    int rows = grid.size(), cols = grid[0].size();
    if (grid[0][0] || grid[rows - 1][cols - 1]) return -1;
    int dirs[5] = {1, 0, -1, 0, 1};
    queue<pair<int, int>> q;
    q.push({0, 0});
    grid[0][0] = 1;                            // 1 also means "seen"
    for (int steps = 0; !q.empty(); steps++) {
        for (int n = q.size(); n > 0; n--) {   // everything \`steps\` away
            auto [r, c] = q.front(); q.pop();
            if (r == rows - 1 && c == cols - 1) return steps;
            for (int d = 0; d < 4; d++) {
                int nr = r + dirs[d], nc = c + dirs[d + 1];
                if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc])
                    continue;
                grid[nr][nc] = 1;              // mark when ADDED
                q.push({nr, nc});
            }
        }
    }
    return -1;
}

// @ topological-sort
// Each pair {a, b} means: b must come before a
vector<int> courseOrder(int n, vector<vector<int>>& pairs) {
    vector<vector<int>> after(n);
    vector<int> need(n), order;
    for (auto& p : pairs) {
        after[p[1]].push_back(p[0]);
        need[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < n; i++) if (need[i] == 0) q.push(i);
    while (!q.empty()) {
        int done = q.front(); q.pop();
        order.push_back(done);
        for (int next : after[done])
            if (--need[next] == 0) q.push(next);
    }
    if ((int)order.size() < n) return {};      // a cycle
    return order;
}

// @ union-find
struct DSU {
    vector<int> parent, size;
    int groups;

    DSU(int n) : parent(n), size(n, 1), groups(n) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        while (parent[x] != x)
            x = parent[x] = parent[parent[x]]; // shortcut
        return x;
    }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;              // already connected
        if (size[a] < size[b]) swap(a, b);
        parent[b] = a;
        size[a] += size[b];
        groups--;
        return true;
    }
};

// @ weighted-paths
// graph[u] = list of {neighbour, weight}, weights >= 0
vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int start) {
    vector<int> dist(graph.size(), INT_MAX);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> heap;
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, u] = heap.top(); heap.pop();
        if (d > dist[u]) continue;             // an old, worse entry
        for (auto& [v, w] : graph[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                heap.push({dist[v], v});
            }
        }
    }
    return dist;
}

// @ backtracking
void goSubsets(vector<int>& nums, int start, vector<int>& path,
               vector<vector<int>>& out) {
    out.push_back(path);                       // copies the path
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);               // choose
        goSubsets(nums, i + 1, path, out);     // explore
        path.pop_back();                       // undo
    }
}

// Reuse allowed, stop when the sum is too big.
// Sort nums once before the first call.
void goSum(vector<int>& nums, int start, int left, vector<int>& path,
           vector<vector<int>>& out) {
    if (left == 0) { out.push_back(path); return; }
    for (int i = start; i < (int)nums.size(); i++) {
        if (nums[i] > left) break;             // prune: the rest are bigger
        path.push_back(nums[i]);
        goSum(nums, i, left - nums[i], path, out);   // i: may reuse
        path.pop_back();
    }
}

// @ greedy
// Most non-overlapping intervals: always keep the earliest end
int maxMeetings(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });
    int count = 0, freeAt = INT_MIN;
    for (auto& cur : intervals) {
        if (cur[0] >= freeAt) {
            count++;
            freeAt = cur[1];
        }
    }
    return count;
}

// Farthest reach: can you get to the last index?
bool canJump(vector<int>& nums) {
    int reach = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (i > reach) return false;
        reach = max(reach, i + nums[i]);
    }
    return true;
}

// @ bits
int singleNumber(vector<int>& nums) {
    int answer = 0;
    for (int x : nums) answer ^= x;            // pairs cancel out
    return answer;
}

int countOnes(unsigned x) {
    int ones = 0;
    while (x) {
        x &= x - 1;                            // drop the lowest 1 bit
        ones++;
    }
    return ones;
}

// Every subset as a number from 0 to 2^n - 1
vector<vector<int>> subsetsByMask(vector<int>& nums) {
    int n = nums.size();
    vector<vector<int>> out(1 << n);
    for (int mask = 0; mask < (1 << n); mask++)
        for (int i = 0; i < n; i++)
            if (mask >> i & 1) out[mask].push_back(nums[i]);
    return out;
}

// @ maths
int gcdOf(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}

long long power(long long base, long long exp, long long mod) {
    long long result = 1;
    base %= mod;
    while (exp) {
        if (exp & 1) result = result * base % mod;
        base = base * base % mod;              // square
        exp >>= 1;                             // halve
    }
    return result;
}

// Sieve: every prime below n
vector<int> primesBelow(int n) {
    vector<bool> composite(max(n, 2));
    vector<int> primes;
    for (int i = 2; i < n; i++) {
        if (composite[i]) continue;
        primes.push_back(i);
        for (long long j = (long long)i * i; j < n; j += i) composite[j] = true;
    }
    return primes;
}

// @ dp-linear
// Top-down: write the recursion, then cache it.
// Start with memo = vector<int>(nums.size(), -1)
int robMemo(vector<int>& nums, int i, vector<int>& memo) {
    if (i >= (int)nums.size()) return 0;
    if (memo[i] != -1) return memo[i];
    return memo[i] = max(robMemo(nums, i + 1, memo),
                         nums[i] + robMemo(nums, i + 2, memo));
}

// Bottom-up: only the last two answers matter
int rob(vector<int>& nums) {
    int before = 0, last = 0;
    for (int x : nums) {
        int now = max(last, before + x);
        before = last;
        last = now;
    }
    return last;
}

// @ dp-grid
int minPathSum(vector<vector<int>>& grid) {
    int cols = grid[0].size();
    vector<int> dp(cols, INT_MAX);
    dp[0] = 0;
    for (auto& row : grid) {
        dp[0] += row[0];                       // can only come from above
        for (int c = 1; c < cols; c++)
            dp[c] = row[c] + min(dp[c], dp[c - 1]);   // above, left
    }
    return dp[cols - 1];
}

// @ dp-knapsack
// 0/1: each item once, so walk the capacity DOWN
int knapsack(vector<int>& weights, vector<int>& values, int capacity) {
    vector<int> dp(capacity + 1);
    for (int i = 0; i < (int)weights.size(); i++)
        for (int c = capacity; c >= weights[i]; c--)
            dp[c] = max(dp[c], dp[c - weights[i]] + values[i]);
    return dp[capacity];
}

// Unbounded: items repeat, so walk the capacity UP
int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);    // "impossible"
    dp[0] = 0;
    for (int coin : coins)
        for (int a = coin; a <= amount; a++)
            dp[a] = min(dp[a], dp[a - coin] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}

// @ dp-strings
// dp[i][j] = answer for the first i letters of a, first j of b
int lcs(const string& a, const string& b) {
    vector<vector<int>> dp(a.size() + 1, vector<int>(b.size() + 1));
    for (int i = 1; i <= (int)a.size(); i++)
        for (int j = 1; j <= (int)b.size(); j++)
            dp[i][j] = a[i - 1] == b[j - 1]
                ? dp[i - 1][j - 1] + 1
                : max(dp[i - 1][j], dp[i][j - 1]);
    return dp[a.size()][b.size()];
}

// @ dp-lis
// tails[k] = smallest end of any increasing run of length k + 1
int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);   // extends the longest
        else *it = x;                                // a better (smaller) end
    }
    return tails.size();
}

// @ dp-states
// Two states: holding a share, or holding cash
int maxProfit(vector<int>& prices, int fee) {
    int cash = 0, hold = -prices[0];
    for (int i = 1; i < (int)prices.size(); i++) {
        int sell = max(cash, hold + prices[i] - fee);   // rest or sell
        hold = max(hold, cash - prices[i]);             // rest or buy
        cash = sell;
    }
    return cash;
}

// @ dp-interval
// Burst balloons: choose which one in (l, r) goes LAST
int maxCoins(vector<int> a) {
    a.insert(a.begin(), 1);
    a.push_back(1);
    int n = a.size();
    vector<vector<int>> dp(n, vector<int>(n));
    for (int len = 2; len < n; len++)          // short ranges first
        for (int l = 0; l + len < n; l++) {
            int r = l + len;
            for (int last = l + 1; last < r; last++)
                dp[l][r] = max(dp[l][r],
                    dp[l][last] + a[l] * a[last] * a[r] + dp[last][r]);
        }
    return dp[0][n - 1];
}

// @ dp-tree
// Each node returns two answers: {skip me, take me}
pair<int, int> robGo(TreeNode* node) {
    if (!node) return {0, 0};
    auto [lSkip, lTake] = robGo(node->left);
    auto [rSkip, rTake] = robGo(node->right);
    int take = node->val + lSkip + rSkip;
    int skip = max(lSkip, lTake) + max(rSkip, rTake);
    return {skip, take};
}

int robTree(TreeNode* root) {
    auto [skip, take] = robGo(root);
    return max(skip, take);
}

// @ dp-bitmask
// Give each of n workers one job for the lowest total cost
int minAssignment(vector<vector<int>>& cost) {
    int n = cost.size();
    vector<int> dp(1 << n, INT_MAX);
    dp[0] = 0;                                 // no jobs given yet
    for (int mask = 0; mask < (1 << n); mask++) {
        int worker = __builtin_popcount(mask); // jobs given = next worker
        for (int job = 0; job < n; job++) {
            if (mask >> job & 1) continue;
            int next = mask | 1 << job;
            dp[next] = min(dp[next], dp[mask] + cost[worker][job]);
        }
    }
    return dp.back();
}

// @ string-matching
// KMP: never re-read a character of the text
int findWord(const string& text, const string& word) {
    int m = word.size();
    if (m == 0) return 0;
    vector<int> fail(m);                       // longest prefix = suffix
    for (int i = 1, k = 0; i < m; i++) {
        while (k && word[i] != word[k]) k = fail[k - 1];
        if (word[i] == word[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < (int)text.size(); i++) {
        while (k && text[i] != word[k]) k = fail[k - 1];   // fall back, keep i
        if (text[i] == word[k]) k++;
        if (k == m) return i - m + 1;
    }
    return -1;
}

// @ range-queries
// Fenwick tree: point update and prefix sum, both O(log n)
struct Fenwick {
    vector<long long> tree;
    Fenwick(int n) : tree(n + 1) {}

    void add(int i, long long delta) {         // i is 0-based
        for (i++; i < (int)tree.size(); i += i & -i) tree[i] += delta;
    }
    long long prefix(int i) {                  // sum of the first i items
        long long total = 0;
        for (; i; i -= i & -i) total += tree[i];
        return total;
    }
    long long rangeSum(int l, int r) {         // inclusive
        return prefix(r + 1) - prefix(l);
    }
};

// @ design
// Insert, remove and random pick, all O(1): vector + map
class RandomizedSet {
    vector<int> items;
    unordered_map<int, int> at;                // value -> index
public:
    bool insert(int x) {
        if (at.count(x)) return false;
        at[x] = items.size();
        items.push_back(x);
        return true;
    }
    bool remove(int x) {
        if (!at.count(x)) return false;
        int i = at[x], last = items.back();
        items[i] = last;                       // fill the hole with the last
        at[last] = i;
        items.pop_back();
        at.erase(x);
        return true;
    }
    int getRandom() { return items[rand() % items.size()]; }
};
`,Sa=`import java.util.*;

class ListNode {
    int val; ListNode next;
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}
class TreeNode {
    int val; TreeNode left, right;
    TreeNode(int val, TreeNode left, TreeNode right) { this.val = val; this.left = left; this.right = right; }
}

class Templates {
    // @ hashing
    int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   // value -> index
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);     // ask first, then store
            if (j != null) return new int[]{j, i};
            seen.put(nums[i], i);
        }
        return new int[0];
    }

    // Group items that share a key
    List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String w : words) {
            char[] key = w.toCharArray();
            Arrays.sort(key);
            groups.computeIfAbsent(new String(key), k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    // @ two-pointers
    // Opposite ends: the array must be sorted
    int[] pairSum(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left < right) {
            int total = nums[left] + nums[right];
            if (total == target) return new int[]{left, right};
            if (total < target) left++;         // need more
            else right--;                       // need less
        }
        return new int[0];
    }

    // Same direction: read ahead, write behind
    int removeDuplicates(int[] nums) {
        int write = 0;
        for (int x : nums)
            if (write == 0 || x != nums[write - 1])
                nums[write++] = x;
        return write;                           // new length
    }

    // @ sliding-window
    // Variable size: grow right, shrink left while the window is bad
    int longestUnique(String s) {
        int[] count = new int[256];             // ASCII text
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            count[ch]++;
            while (count[ch] > 1)               // window is invalid
                count[s.charAt(left++)]--;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    // Fixed size k: add one, drop one
    int maxWindowSum(int[] nums, int k) {
        int total = 0;
        for (int i = 0; i < k; i++) total += nums[i];
        int best = total;
        for (int i = k; i < nums.length; i++) {
            total += nums[i] - nums[i - k];
            best = Math.max(best, total);
        }
        return best;
    }

    // @ prefix-sum
    // How many subarrays add up to k? Works with negatives.
    int countSubarrays(int[] nums, int k) {
        Map<Integer, Integer> seen = new HashMap<>();
        seen.put(0, 1);                         // the empty prefix
        int prefix = 0, answer = 0;
        for (int x : nums) {
            prefix += x;
            answer += seen.getOrDefault(prefix - k, 0);
            seen.merge(prefix, 1, Integer::sum);
        }
        return answer;
    }

    // Difference array: many range updates, read once at the end
    int[] applyUpdates(int n, int[][] updates) {
        int[] diff = new int[n + 1];
        for (int[] u : updates) {               // {start, end, add}
            diff[u[0]] += u[2];
            diff[u[1] + 1] -= u[2];             // end is inclusive
        }
        for (int i = 1; i < n; i++) diff[i] += diff[i - 1];
        return Arrays.copyOf(diff, n);
    }

    // @ kadane
    int maxSubarray(int[] nums) {
        int here = nums[0], best = nums[0];     // not 0: all may be negative
        for (int i = 1; i < nums.length; i++) {
            here = Math.max(nums[i], here + nums[i]);   // start fresh or extend
            best = Math.max(best, here);
        }
        return best;
    }

    // @ cyclic-sort
    // Value v belongs at index v - 1
    int firstMissingPositive(int[] nums) {
        int n = nums.length;
        for (int i = 0; i < n; i++)
            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
                int home = nums[i] - 1, t = nums[home];
                nums[home] = nums[i];
                nums[i] = t;
            }
        for (int i = 0; i < n; i++)
            if (nums[i] != i + 1) return i + 1;
        return n + 1;
    }

    // @ intervals
    int[][] mergeIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
        List<int[]> out = new ArrayList<>();
        for (int[] cur : intervals) {
            int[] last = out.isEmpty() ? null : out.get(out.size() - 1);
            if (last != null && cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1]);
            else out.add(cur.clone());
        }
        return out.toArray(new int[0][]);
    }

    // Sweep line: the most intervals active at once
    int maxOverlap(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int active = 0, best = 0, e = 0;
        for (int start : starts) {
            while (ends[e] <= start) { e++; active--; }   // these are over
            active++;
            best = Math.max(best, active);
        }
        return best;
    }

    // @ matrix
    List<Integer> spiralOrder(int[][] grid) {
        int top = 0, bottom = grid.length - 1;
        int left = 0, right = grid[0].length - 1;
        List<Integer> out = new ArrayList<>();
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) out.add(grid[top][c]);
            top++;
            for (int r = top; r <= bottom; r++) out.add(grid[r][right]);
            right--;
            if (top <= bottom) {
                for (int c = right; c >= left; c--) out.add(grid[bottom][c]);
                bottom--;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) out.add(grid[r][left]);
                left++;
            }
        }
        return out;
    }

    // Rotate 90 degrees clockwise = transpose, then reverse each row
    void rotate(int[][] grid) {
        int n = grid.length;
        for (int r = 0; r < n; r++)
            for (int c = r + 1; c < n; c++) {
                int t = grid[r][c]; grid[r][c] = grid[c][r]; grid[c][r] = t;
            }
        for (int[] row : grid)
            for (int a = 0, b = n - 1; a < b; a++, b--) {
                int t = row[a]; row[a] = row[b]; row[b] = t;
            }
    }

    // @ binary-search
    // First index with nums[i] >= target (may be nums.length)
    int lowerBound(int[] nums, int target) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] >= target) hi = mid;  // mid could be the answer
            else lo = mid + 1;                  // mid is ruled out
        }
        return lo;
    }

    // Rotated sorted array: one half is always sorted
    int searchRotated(int[] nums, int target) {
        int lo = 0, hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) return mid;
            if (nums[lo] <= nums[mid]) {        // left half is sorted
                if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else {                            // right half is sorted
                if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
                else hi = mid - 1;
            }
        }
        return -1;
    }

    // @ binary-search-answer
    // Smallest eating speed that finishes every pile in \`hours\`
    int minSpeed(int[] piles, int hours) {
        int lo = 1, hi = 1;
        for (int p : piles) hi = Math.max(hi, p);   // hi must always work
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (works(piles, hours, mid)) hi = mid; // try smaller
            else lo = mid + 1;
        }
        return lo;
    }

    boolean works(int[] piles, int hours, int speed) {
        long need = 0;
        for (int p : piles) need += (p + speed - 1L) / speed;
        return need <= hours;
    }

    // @ fast-slow
    ListNode middle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    // Where does the cycle begin? null if there is no cycle.
    ListNode cycleStart(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {                 // they met inside the loop
                slow = head;
                while (slow != fast) {
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow;
            }
        }
        return null;
    }

    // @ list-reversal
    ListNode reverseList(ListNode head) {
        ListNode prev = null;
        while (head != null) {
            ListNode next = head.next;          // save it before cutting
            head.next = prev;
            prev = head;
            head = next;
        }
        return prev;
    }

    // Reverse only positions left..right (1-based)
    ListNode reverseBetween(ListNode head, int left, int right) {
        ListNode dummy = new ListNode(0, head), before = dummy;
        for (int i = 1; i < left; i++) before = before.next;
        ListNode tail = before.next;            // will end up last
        for (int i = left; i < right; i++) {
            ListNode moved = tail.next;         // pull the next node out...
            tail.next = moved.next;
            moved.next = before.next;           // ...and put it at the front
            before.next = moved;
        }
        return dummy.next;
    }

    // @ stack
    boolean isValid(String s) {
        Map<Character, Character> partner = Map.of(')', '(', ']', '[', '}', '{');
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (partner.containsKey(ch)) {
                if (stack.isEmpty() || !stack.pop().equals(partner.get(ch))) return false;
            } else {
                stack.push(ch);
            }
        }
        return stack.isEmpty();                 // nothing left open
    }

    // @ monotonic-stack
    // For each item, the next greater value to its right (or -1)
    int[] nextGreater(int[] nums) {
        int[] answer = new int[nums.length];
        Arrays.fill(answer, -1);
        Deque<Integer> stack = new ArrayDeque<>();   // indexes still waiting
        for (int i = 0; i < nums.length; i++) {
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i])
                answer[stack.pop()] = nums[i];
            stack.push(i);
        }
        return answer;
    }

    // Monotonic deque: maximum of every window of size k
    int[] windowMax(int[] nums, int k) {
        Deque<Integer> dq = new ArrayDeque<>();      // indexes, values decreasing
        int[] out = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
            dq.offerLast(i);
            if (dq.peekFirst() <= i - k) dq.pollFirst();   // fell out of the window
            if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];
        }
        return out;
    }

    // @ tree-dfs
    // Return one thing to the parent, record another on the way
    int best = 0;

    int diameter(TreeNode root) {
        best = 0;
        height(root);
        return best;
    }

    int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left), right = height(node.right);
        best = Math.max(best, left + right);    // path bending here
        return 1 + Math.max(left, right);       // what the parent needs
    }

    // @ tree-bfs
    List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> out = new ArrayList<>();
        Queue<TreeNode> queue = new ArrayDeque<>();
        if (root != null) queue.offer(root);
        while (!queue.isEmpty()) {
            List<Integer> level = new ArrayList<>();
            for (int n = queue.size(); n > 0; n--) {   // freeze this level's size
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) queue.offer(node.left);
                if (node.right != null) queue.offer(node.right);
            }
            out.add(level);
        }
        return out;
    }

    // @ bst
    // Every node must fit inside the range its ancestors allow.
    // Start with isBST(root, Long.MIN_VALUE, Long.MAX_VALUE)
    boolean isBST(TreeNode node, long low, long high) {
        if (node == null) return true;
        return low < node.val && node.val < high
            && isBST(node.left, low, node.val)
            && isBST(node.right, node.val, high);
    }

    // Inorder visits a BST in sorted order
    int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        while (root != null || !stack.isEmpty()) {
            while (root != null) { stack.push(root); root = root.left; }
            root = stack.pop();
            if (--k == 0) return root.val;
            root = root.right;
        }
        return -1;
    }

    // @ top-k
    // Keep the k largest in a MIN-heap; the weakest sits on top
    int kthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int x : nums) {
            heap.offer(x);
            if (heap.size() > k) heap.poll();
        }
        return heap.peek();
    }

    // Quickselect: O(n) on average, no heap
    int quickselect(List<Integer> nums, int k) {        // k-th largest
        int pivot = nums.get(new Random().nextInt(nums.size()));
        List<Integer> bigger = new ArrayList<>(), smaller = new ArrayList<>();
        for (int x : nums) {
            if (x > pivot) bigger.add(x);
            else if (x < pivot) smaller.add(x);
        }
        int notSmaller = nums.size() - smaller.size();
        if (k <= bigger.size()) return quickselect(bigger, k);
        if (k <= notSmaller) return pivot;
        return quickselect(smaller, k - notSmaller);
    }

    // @ two-heaps
    class MedianFinder {
        PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Integer> high = new PriorityQueue<>();

        void add(int x) {
            low.offer(x);
            high.offer(low.poll());
            if (high.size() > low.size()) low.offer(high.poll());
        }

        double median() {
            if (low.size() > high.size()) return low.peek();
            return ((double) low.peek() + high.peek()) / 2;
        }
    }

    // @ k-way-merge
    List<Integer> mergeKSorted(int[][] lists) {
        // each entry is {value, list, position}
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < lists.length; i++)
            if (lists[i].length > 0) heap.offer(new int[]{lists[i][0], i, 0});
        List<Integer> out = new ArrayList<>();
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int i = top[1], j = top[2] + 1;
            out.add(top[0]);
            if (j < lists[i].length)            // refill from the same list
                heap.offer(new int[]{lists[i][j], i, j});
        }
        return out;
    }

    // @ trie
    class Trie {
        class Node {
            Node[] next = new Node[26];
            boolean end;                        // a word ends here
        }
        Node root = new Node();

        void insert(String word) {
            Node node = root;
            for (char ch : word.toCharArray()) {
                int i = ch - 'a';
                if (node.next[i] == null) node.next[i] = new Node();
                node = node.next[i];
            }
            node.end = true;
        }

        Node walk(String text) {
            Node node = root;
            for (char ch : text.toCharArray()) {
                node = node.next[ch - 'a'];
                if (node == null) return null;
            }
            return node;
        }

        boolean search(String word) {
            Node node = walk(word);
            return node != null && node.end;
        }

        boolean startsWith(String prefix) { return walk(prefix) != null; }
    }

    // @ components
    int countIslands(char[][] grid) {
        int islands = 0;
        for (int r = 0; r < grid.length; r++)
            for (int c = 0; c < grid[0].length; c++)
                if (grid[r][c] == '1') {
                    islands++;
                    sink(grid, r, c);
                }
        return islands;
    }

    void sink(char[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length
            || grid[r][c] != '1') return;
        grid[r][c] = '0';                       // mark before going deeper
        sink(grid, r + 1, c); sink(grid, r - 1, c);
        sink(grid, r, c + 1); sink(grid, r, c - 1);
    }

    // @ shortest-steps
    // Fewest moves from the top-left to the bottom-right; 1 = wall
    int shortestPath(int[][] grid) {
        int rows = grid.length, cols = grid[0].length;
        if (grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return -1;
        int[] dirs = {1, 0, -1, 0, 1};
        boolean[][] seen = new boolean[rows][cols];
        Queue<int[]> queue = new ArrayDeque<>();
        queue.offer(new int[]{0, 0});
        seen[0][0] = true;
        for (int steps = 0; !queue.isEmpty(); steps++) {
            for (int n = queue.size(); n > 0; n--) {   // everything \`steps\` away
                int[] cell = queue.poll();
                if (cell[0] == rows - 1 && cell[1] == cols - 1) return steps;
                for (int d = 0; d < 4; d++) {
                    int r = cell[0] + dirs[d], c = cell[1] + dirs[d + 1];
                    if (r < 0 || c < 0 || r >= rows || c >= cols
                        || grid[r][c] == 1 || seen[r][c]) continue;
                    seen[r][c] = true;          // mark when ADDED
                    queue.offer(new int[]{r, c});
                }
            }
        }
        return -1;
    }

    // @ topological-sort
    // Each pair {a, b} means: b must come before a
    int[] courseOrder(int n, int[][] pairs) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < n; i++) after.add(new ArrayList<>());
        int[] need = new int[n], order = new int[n];
        for (int[] p : pairs) {
            after.get(p[1]).add(p[0]);
            need[p[0]]++;
        }
        Queue<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (need[i] == 0) queue.offer(i);
        int count = 0;
        while (!queue.isEmpty()) {
            int done = queue.poll();
            order[count++] = done;
            for (int next : after.get(done))
                if (--need[next] == 0) queue.offer(next);
        }
        return count == n ? order : new int[0];        // empty means a cycle
    }

    // @ union-find
    class DSU {
        int[] parent, size;
        int groups;

        DSU(int n) {
            parent = new int[n];
            size = new int[n];
            groups = n;
            for (int i = 0; i < n; i++) { parent[i] = i; size[i] = 1; }
        }

        int find(int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];  // shortcut
                x = parent[x];
            }
            return x;
        }

        boolean union(int a, int b) {
            a = find(a); b = find(b);
            if (a == b) return false;           // already connected
            if (size[a] < size[b]) { int t = a; a = b; b = t; }
            parent[b] = a;
            size[a] += size[b];
            groups--;
            return true;
        }
    }

    // @ weighted-paths
    // graph.get(u) = list of {neighbour, weight}, weights >= 0
    int[] dijkstra(List<List<int[]>> graph, int start) {
        int[] dist = new int[graph.size()];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        // each entry is {distance, node}
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        heap.offer(new int[]{0, start});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int d = top[0], u = top[1];
            if (d > dist[u]) continue;          // an old, worse entry
            for (int[] edge : graph.get(u)) {
                int v = edge[0], next = d + edge[1];
                if (next < dist[v]) {
                    dist[v] = next;
                    heap.offer(new int[]{next, v});
                }
            }
        }
        return dist;
    }

    // @ backtracking
    void subsets(int[] nums, int start, List<Integer> path, List<List<Integer>> out) {
        out.add(new ArrayList<>(path));         // copy, do not share
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);                  // choose
            subsets(nums, i + 1, path, out);    // explore
            path.remove(path.size() - 1);       // undo
        }
    }

    // Reuse allowed, stop when the sum is too big.
    // Sort nums once before the first call.
    void combinationSum(int[] nums, int start, int left,
                        List<Integer> path, List<List<Integer>> out) {
        if (left == 0) { out.add(new ArrayList<>(path)); return; }
        for (int i = start; i < nums.length; i++) {
            if (nums[i] > left) break;          // prune: the rest are bigger
            path.add(nums[i]);
            combinationSum(nums, i, left - nums[i], path, out);   // i: may reuse
            path.remove(path.size() - 1);
        }
    }

    // @ greedy
    // Most non-overlapping intervals: always keep the earliest end
    int maxMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));
        int count = 0, freeAt = Integer.MIN_VALUE;
        for (int[] cur : intervals) {
            if (cur[0] >= freeAt) {
                count++;
                freeAt = cur[1];
            }
        }
        return count;
    }

    // Farthest reach: can you get to the last index?
    boolean canJump(int[] nums) {
        int reach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > reach) return false;
            reach = Math.max(reach, i + nums[i]);
        }
        return true;
    }

    // @ bits
    int singleNumber(int[] nums) {
        int answer = 0;
        for (int x : nums) answer ^= x;         // pairs cancel out
        return answer;
    }

    int countOnes(int x) {
        int ones = 0;
        while (x != 0) {
            x &= x - 1;                         // drop the lowest 1 bit
            ones++;
        }
        return ones;
    }

    // Every subset as a number from 0 to 2^n - 1
    List<List<Integer>> subsetsByMask(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        for (int mask = 0; mask < (1 << nums.length); mask++) {
            List<Integer> pick = new ArrayList<>();
            for (int i = 0; i < nums.length; i++)
                if ((mask >> i & 1) == 1) pick.add(nums[i]);
            out.add(pick);
        }
        return out;
    }

    // @ maths
    int gcd(int a, int b) {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    long power(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;           // square
            exp >>= 1;                          // halve
        }
        return result;
    }

    // Sieve: every prime below n
    List<Integer> primesBelow(int n) {
        boolean[] composite = new boolean[Math.max(n, 2)];
        List<Integer> primes = new ArrayList<>();
        for (int i = 2; i < n; i++) {
            if (composite[i]) continue;
            primes.add(i);
            for (long j = (long) i * i; j < n; j += i) composite[(int) j] = true;
        }
        return primes;
    }

    // @ dp-linear
    // Top-down: write the recursion, then cache it.
    // Start with memo = new Integer[nums.length]
    int robMemo(int[] nums, int i, Integer[] memo) {
        if (i >= nums.length) return 0;
        if (memo[i] != null) return memo[i];
        return memo[i] = Math.max(robMemo(nums, i + 1, memo),
                                  nums[i] + robMemo(nums, i + 2, memo));
    }

    // Bottom-up: only the last two answers matter
    int rob(int[] nums) {
        int before = 0, last = 0;
        for (int x : nums) {
            int now = Math.max(last, before + x);
            before = last;
            last = now;
        }
        return last;
    }

    // @ dp-grid
    int minPathSum(int[][] grid) {
        int cols = grid[0].length;
        int[] dp = new int[cols];
        Arrays.fill(dp, Integer.MAX_VALUE);
        dp[0] = 0;
        for (int[] row : grid) {
            dp[0] += row[0];                    // can only come from above
            for (int c = 1; c < cols; c++)
                dp[c] = row[c] + Math.min(dp[c], dp[c - 1]);   // above, left
        }
        return dp[cols - 1];
    }

    // @ dp-knapsack
    // 0/1: each item once, so walk the capacity DOWN
    int knapsack(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++)
            for (int c = capacity; c >= weights[i]; c--)
                dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
        return dp[capacity];
    }

    // Unbounded: items repeat, so walk the capacity UP
    int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);            // "impossible"
        dp[0] = 0;
        for (int coin : coins)
            for (int a = coin; a <= amount; a++)
                dp[a] = Math.min(dp[a], dp[a - coin] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }

    // @ dp-strings
    // dp[i][j] = answer for the first i letters of a, first j of b
    int lcs(String a, String b) {
        int[][] dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 1; i <= a.length(); i++)
            for (int j = 1; j <= b.length(); j++)
                dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                    ? dp[i - 1][j - 1] + 1
                    : Math.max(dp[i - 1][j], dp[i][j - 1]);
        return dp[a.length()][b.length()];
    }

    // @ dp-lis
    // tails[k] = smallest end of any increasing run of length k + 1
    int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int i = Arrays.binarySearch(tails, 0, size, x);
            if (i < 0) i = -(i + 1);            // where x would go
            tails[i] = x;                       // extend, or a smaller end
            if (i == size) size++;
        }
        return size;
    }

    // @ dp-states
    // Two states: holding a share, or holding cash
    int maxProfit(int[] prices, int fee) {
        int cash = 0, hold = -prices[0];
        for (int i = 1; i < prices.length; i++) {
            int sell = Math.max(cash, hold + prices[i] - fee);   // rest or sell
            hold = Math.max(hold, cash - prices[i]);             // rest or buy
            cash = sell;
        }
        return cash;
    }

    // @ dp-interval
    // Burst balloons: choose which one in (l, r) goes LAST
    int maxCoins(int[] nums) {
        int n = nums.length + 2;
        int[] a = new int[n];
        a[0] = a[n - 1] = 1;
        System.arraycopy(nums, 0, a, 1, nums.length);
        int[][] dp = new int[n][n];
        for (int len = 2; len < n; len++)       // short ranges first
            for (int l = 0; l + len < n; l++) {
                int r = l + len;
                for (int last = l + 1; last < r; last++)
                    dp[l][r] = Math.max(dp[l][r],
                        dp[l][last] + a[l] * a[last] * a[r] + dp[last][r]);
            }
        return dp[0][n - 1];
    }

    // @ dp-tree
    // Each node returns two answers: {skip me, take me}
    int[] robGo(TreeNode node) {
        if (node == null) return new int[2];
        int[] left = robGo(node.left), right = robGo(node.right);
        int take = node.val + left[0] + right[0];
        int skip = Math.max(left[0], left[1]) + Math.max(right[0], right[1]);
        return new int[]{skip, take};
    }

    int robTree(TreeNode root) {
        int[] both = robGo(root);
        return Math.max(both[0], both[1]);
    }

    // @ dp-bitmask
    // Give each of n workers one job for the lowest total cost
    int minAssignment(int[][] cost) {
        int n = cost.length;
        int[] dp = new int[1 << n];
        Arrays.fill(dp, Integer.MAX_VALUE);
        dp[0] = 0;                              // no jobs given yet
        for (int mask = 0; mask < (1 << n); mask++) {
            int worker = Integer.bitCount(mask);   // jobs given = next worker
            for (int job = 0; job < n; job++) {
                if ((mask >> job & 1) == 1) continue;
                int next = mask | 1 << job;
                dp[next] = Math.min(dp[next], dp[mask] + cost[worker][job]);
            }
        }
        return dp[(1 << n) - 1];
    }

    // @ string-matching
    // KMP: never re-read a character of the text
    int find(String text, String word) {
        int m = word.length();
        if (m == 0) return 0;
        int[] fail = new int[m];                // longest prefix = suffix
        for (int i = 1, k = 0; i < m; i++) {
            while (k > 0 && word.charAt(i) != word.charAt(k)) k = fail[k - 1];
            if (word.charAt(i) == word.charAt(k)) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < text.length(); i++) {
            while (k > 0 && text.charAt(i) != word.charAt(k))
                k = fail[k - 1];                // fall back, keep i
            if (text.charAt(i) == word.charAt(k)) k++;
            if (k == m) return i - m + 1;
        }
        return -1;
    }

    // @ range-queries
    // Fenwick tree: point update and prefix sum, both O(log n)
    class Fenwick {
        long[] tree;
        Fenwick(int n) { tree = new long[n + 1]; }

        void add(int i, long delta) {           // i is 0-based
            for (i++; i < tree.length; i += i & -i) tree[i] += delta;
        }

        long prefix(int i) {                    // sum of the first i items
            long total = 0;
            for (; i > 0; i -= i & -i) total += tree[i];
            return total;
        }

        long rangeSum(int l, int r) {           // inclusive
            return prefix(r + 1) - prefix(l);
        }
    }

    // @ design
    // Insert, remove and random pick, all O(1): list + map
    class RandomizedSet {
        List<Integer> items = new ArrayList<>();
        Map<Integer, Integer> at = new HashMap<>();   // value -> index
        Random random = new Random();

        boolean insert(int x) {
            if (at.containsKey(x)) return false;
            at.put(x, items.size());
            items.add(x);
            return true;
        }

        boolean remove(int x) {
            if (!at.containsKey(x)) return false;
            int i = at.get(x), last = items.get(items.size() - 1);
            items.set(i, last);                 // fill the hole with the last
            at.put(last, i);
            items.remove(items.size() - 1);
            at.remove(x);
            return true;
        }

        int getRandom() { return items.get(random.nextInt(items.size())); }
    }
}
`,Ca=`from bisect import bisect_left
from collections import Counter, defaultdict, deque
from functools import cache
from math import inf
import heapq, random

class ListNode:
    def __init__(self, val=0, next=None):
        self.val, self.next = val, next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val, self.left, self.right = val, left, right

# @ hashing
def two_sum(nums, target):
    seen = {}                          # value -> index
    for i, x in enumerate(nums):
        if target - x in seen:         # ask first, then store
            return [seen[target - x], i]
        seen[x] = i
    return []

# Group items that share a key
def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())

# @ two-pointers
# Opposite ends: the array must be sorted
def pair_sum(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1                  # need more
        else:
            right -= 1                 # need less
    return []

# Same direction: read ahead, write behind
def remove_duplicates(nums):
    write = 0
    for x in nums:
        if write == 0 or x != nums[write - 1]:
            nums[write] = x
            write += 1
    return write                       # new length

# @ sliding-window
# Variable size: grow right, shrink left while the window is bad
def longest_unique(s):
    count = defaultdict(int)
    left = best = 0
    for right, ch in enumerate(s):
        count[ch] += 1
        while count[ch] > 1:           # window is invalid
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best

# Fixed size k: add one, drop one
def max_window_sum(nums, k):
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best

# @ prefix-sum
# How many subarrays add up to k? Works with negatives.
def count_subarrays(nums, k):
    seen = defaultdict(int)
    seen[0] = 1                        # the empty prefix
    prefix = answer = 0
    for x in nums:
        prefix += x
        answer += seen[prefix - k]
        seen[prefix] += 1
    return answer

# Difference array: many range updates, read once at the end
def apply_updates(n, updates):
    diff = [0] * (n + 1)
    for start, end, add in updates:    # end is inclusive
        diff[start] += add
        diff[end + 1] -= add
    for i in range(1, n):
        diff[i] += diff[i - 1]
    return diff[:n]

# @ kadane
def max_subarray(nums):
    here = best = nums[0]              # not 0: all may be negative
    for x in nums[1:]:
        here = max(x, here + x)        # start fresh or extend
        best = max(best, here)
    return best

# @ cyclic-sort
# Value v belongs at index v - 1
def first_missing_positive(nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            home = nums[i] - 1
            nums[i], nums[home] = nums[home], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1

# @ intervals
def merge_intervals(intervals):
    intervals.sort()                   # by start
    out = []
    for start, end in intervals:
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out

# Sweep line: the most intervals active at once
def max_overlap(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))
        events.append((end, -1))       # at a tie, -1 sorts first
    active = best = 0
    for _, change in sorted(events):
        active += change
        best = max(best, active)
    return best

# @ matrix
def spiral_order(grid):
    top, bottom = 0, len(grid) - 1
    left, right = 0, len(grid[0]) - 1
    out = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1): out.append(grid[top][c])
        top += 1
        for r in range(top, bottom + 1): out.append(grid[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1): out.append(grid[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1): out.append(grid[r][left])
            left += 1
    return out

# Rotate 90 degrees clockwise = transpose, then reverse each row
def rotate(grid):
    n = len(grid)
    for r in range(n):
        for c in range(r + 1, n):
            grid[r][c], grid[c][r] = grid[c][r], grid[r][c]
    for row in grid:
        row.reverse()

# @ binary-search
# First index with nums[i] >= target (may be len(nums))
def lower_bound(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid                   # mid could be the answer
        else:
            lo = mid + 1               # mid is ruled out
    return lo

# Rotated sorted array: one half is always sorted
def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:      # left half is sorted
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:                          # right half is sorted
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1

# @ binary-search-answer
# Smallest eating speed that finishes every pile in \`hours\`
def min_speed(piles, hours):
    def works(speed):
        return sum((p + speed - 1) // speed for p in piles) <= hours

    lo, hi = 1, max(piles)             # hi must always work
    while lo < hi:
        mid = (lo + hi) // 2
        if works(mid):
            hi = mid                   # try smaller
        else:
            lo = mid + 1
    return lo

# @ fast-slow
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

# Where does the cycle begin? None if there is no cycle.
def cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:               # they met inside the loop
            slow = head
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow
    return None

# @ list-reversal
def reverse_list(head):
    prev = None
    while head:
        nxt = head.next                # save it before cutting
        head.next = prev
        prev = head
        head = nxt
    return prev

# Reverse only positions left..right (1-based)
def reverse_between(head, left, right):
    dummy = ListNode(0, head)
    before = dummy
    for _ in range(left - 1):
        before = before.next
    tail = before.next                 # will end up last
    for _ in range(right - left):
        moved = tail.next              # pull the next node out...
        tail.next = moved.next
        moved.next = before.next       # ...and put it at the front
        before.next = moved
    return dummy.next

# @ stack
def is_valid(s):
    partner = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in partner:
            if not stack or stack.pop() != partner[ch]:
                return False
        else:
            stack.append(ch)
    return not stack                   # nothing left open

# @ monotonic-stack
# For each item, the next greater value to its right (or -1)
def next_greater(nums):
    answer = [-1] * len(nums)
    stack = []                         # indexes still waiting
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            answer[stack.pop()] = x
        stack.append(i)
    return answer

# Monotonic deque: maximum of every window of size k
def window_max(nums, k):
    dq, out = deque(), []              # indexes, values decreasing
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:             # fell out of the window
            dq.popleft()
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out

# @ tree-dfs
# Return one thing to the parent, record another on the way
def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)     # path bending here
        return 1 + max(left, right)        # what the parent needs
    height(root)
    return best

# @ tree-bfs
def level_order(root):
    out = []
    queue = deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):        # freeze this level's size
            node = queue.popleft()
            level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        out.append(level)
    return out

# @ bst
# Every node must fit inside the range its ancestors allow
def is_bst(node, low=-inf, high=inf):
    if not node:
        return True
    return (low < node.val < high
            and is_bst(node.left, low, node.val)
            and is_bst(node.right, node.val, high))

# Inorder visits a BST in sorted order
def kth_smallest(root, k):
    stack = []
    while stack or root:
        while root:
            stack.append(root)
            root = root.left
        root = stack.pop()
        k -= 1
        if k == 0:
            return root.val
        root = root.right

# @ top-k
# Keep the k largest in a MIN-heap; the weakest sits on top
def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]

# Quickselect: O(n) on average, no heap
def quickselect(nums, k):              # k-th largest
    pivot = random.choice(nums)
    bigger = [x for x in nums if x > pivot]
    equal = nums.count(pivot)
    if k <= len(bigger):
        return quickselect(bigger, k)
    if k <= len(bigger) + equal:
        return pivot
    smaller = [x for x in nums if x < pivot]
    return quickselect(smaller, k - len(bigger) - equal)

# @ two-heaps
class MedianFinder:
    def __init__(self):
        self.low = []                  # max-heap (values negated)
        self.high = []                 # min-heap

    def add(self, x):
        heapq.heappush(self.low, -x)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (self.high[0] - self.low[0]) / 2

# @ k-way-merge
def merge_k_sorted(lists):
    heap = [(row[0], i, 0) for i, row in enumerate(lists) if row]
    heapq.heapify(heap)
    out = []
    while heap:
        value, i, j = heapq.heappop(heap)
        out.append(value)
        if j + 1 < len(lists[i]):      # refill from the same list
            heapq.heappush(heap, (lists[i][j + 1], i, j + 1))
    return out

# @ trie
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True               # a word ends here

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and "$" in node

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

# @ components
def count_islands(grid):
    rows, cols = len(grid), len(grid[0])

    def sink(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":
            return
        grid[r][c] = "0"               # mark before going deeper
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)

    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                sink(r, c)
    return islands

# @ shortest-steps
# Fewest moves from the top-left to the bottom-right; 1 = wall
def shortest_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return -1
    queue, seen = deque([(0, 0)]), {(0, 0)}
    steps = 0
    while queue:
        for _ in range(len(queue)):        # everything \`steps\` away
            r, c = queue.popleft()
            if (r, c) == (rows - 1, cols - 1):
                return steps
            for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if (0 <= nr < rows and 0 <= nc < cols
                        and not grid[nr][nc] and (nr, nc) not in seen):
                    seen.add((nr, nc))     # mark when ADDED
                    queue.append((nr, nc))
        steps += 1
    return -1

# @ topological-sort
# Each pair [a, b] means: b must come before a
def course_order(n, pairs):
    after = [[] for _ in range(n)]
    need = [0] * n
    for a, b in pairs:
        after[b].append(a)
        need[a] += 1
    queue = deque(i for i in range(n) if need[i] == 0)
    order = []
    while queue:
        done = queue.popleft()
        order.append(done)
        for nxt in after[done]:
            need[nxt] -= 1
            if need[nxt] == 0:
                queue.append(nxt)
    return order if len(order) == n else []    # [] means a cycle

# @ union-find
class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.groups = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]   # shortcut
            x = self.parent[x]
        return x

    def union(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b:
            return False               # already connected
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.groups -= 1
        return True

# @ weighted-paths
# graph[u] = list of (neighbour, weight), weights >= 0
def dijkstra(graph, start):
    dist = [inf] * len(graph)
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                   # an old, worse entry
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist

# @ backtracking
def subsets(nums):
    out, path = [], []
    def go(start):
        out.append(path[:])            # copy, do not share
        for i in range(start, len(nums)):
            path.append(nums[i])       # choose
            go(i + 1)                  # explore
            path.pop()                 # undo
    go(0)
    return out

# Reuse allowed, stop when the sum is too big
def combination_sum(nums, target):
    nums.sort()
    out, path = [], []
    def go(start, left):
        if left == 0:
            out.append(path[:])
            return
        for i in range(start, len(nums)):
            if nums[i] > left:
                break                  # prune: the rest are bigger
            path.append(nums[i])
            go(i, left - nums[i])      # i, not i + 1: may reuse
            path.pop()
    go(0, target)
    return out

# @ greedy
# Most non-overlapping intervals: always keep the earliest end
def max_meetings(intervals):
    count, free_at = 0, -inf
    for start, end in sorted(intervals, key=lambda p: p[1]):
        if start >= free_at:
            count += 1
            free_at = end
    return count

# Farthest reach: can you get to the last index?
def can_jump(nums):
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + jump)
    return True

# @ bits
def single_number(nums):
    answer = 0
    for x in nums:
        answer ^= x                    # pairs cancel out
    return answer

def count_ones(x):
    ones = 0
    while x:
        x &= x - 1                     # drop the lowest 1 bit
        ones += 1
    return ones

# Every subset as a number from 0 to 2^n - 1
def subsets_by_mask(nums):
    n = len(nums)
    return [[nums[i] for i in range(n) if mask >> i & 1]
            for mask in range(1 << n)]

# @ maths
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def power(base, exp, mod):
    result = 1
    base %= mod
    while exp:
        if exp & 1:
            result = result * base % mod
        base = base * base % mod       # square
        exp >>= 1                      # halve
    return result

# Sieve: every prime below n
def primes_below(n):
    is_prime = [True] * max(n, 2)
    is_prime[0] = is_prime[1] = False
    i = 2
    while i * i < n:
        if is_prime[i]:
            for j in range(i * i, n, i):
                is_prime[j] = False
        i += 1
    return [i for i in range(n) if is_prime[i]]

# @ dp-linear
# Top-down: write the recursion, then cache it
def rob_memo(nums):
    @cache
    def best(i):                       # best from house i onward
        if i >= len(nums):
            return 0
        return max(best(i + 1), nums[i] + best(i + 2))
    return best(0)

# Bottom-up: only the last two answers matter
def rob(nums):
    before, last = 0, 0
    for x in nums:
        before, last = last, max(last, before + x)
    return last

# @ dp-grid
def min_path_sum(grid):
    cols = len(grid[0])
    dp = [inf] * cols
    dp[0] = 0
    for row in grid:
        dp[0] += row[0]                # can only come from above
        for c in range(1, cols):
            dp[c] = row[c] + min(dp[c], dp[c - 1])   # above, left
    return dp[-1]

# @ dp-knapsack
# 0/1: each item once, so walk the capacity DOWN
def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]

# Unbounded: items repeat, so walk the capacity UP
def coin_change(coins, amount):
    dp = [0] + [inf] * amount
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] < inf else -1

# @ dp-strings
# dp[i][j] = answer for the first i letters of a, first j of b
def lcs(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[-1][-1]

# @ dp-lis
# tails[k] = smallest end of any increasing run of length k + 1
def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)            # extends the longest
        else:
            tails[i] = x               # a better (smaller) end
    return len(tails)

# @ dp-states
# Two states: holding a share, or holding cash
def max_profit(prices, fee):
    cash, hold = 0, -prices[0]
    for p in prices[1:]:
        cash, hold = (max(cash, hold + p - fee),   # rest or sell
                      max(hold, cash - p))         # rest or buy
    return cash

# @ dp-interval
# Burst balloons: choose which one in (l, r) goes LAST
def max_coins(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):             # short ranges first
        for l in range(n - length):
            r = l + length
            for last in range(l + 1, r):
                dp[l][r] = max(dp[l][r],
                    dp[l][last] + a[l] * a[last] * a[r] + dp[last][r])
    return dp[0][n - 1]

# @ dp-tree
# Each node returns two answers: (skip me, take me)
def rob_tree(root):
    def go(node):
        if not node:
            return 0, 0
        l_skip, l_take = go(node.left)
        r_skip, r_take = go(node.right)
        take = node.val + l_skip + r_skip
        skip = max(l_skip, l_take) + max(r_skip, r_take)
        return skip, take
    return max(go(root))

# @ dp-bitmask
# Give each of n workers one job for the lowest total cost
def min_assignment(cost):
    n = len(cost)
    dp = [inf] * (1 << n)
    dp[0] = 0                          # no jobs given yet
    for mask in range(1 << n):
        worker = mask.bit_count()      # jobs given = next worker
        for job in range(n):
            if not mask >> job & 1:
                nxt = mask | 1 << job
                dp[nxt] = min(dp[nxt], dp[mask] + cost[worker][job])
    return dp[-1]

# @ string-matching
# KMP: never re-read a character of the text
def find(text, word):
    if not word:
        return 0
    fail = [0] * len(word)             # longest prefix = suffix
    k = 0
    for i in range(1, len(word)):
        while k and word[i] != word[k]:
            k = fail[k - 1]
        if word[i] == word[k]:
            k += 1
        fail[i] = k
    k = 0
    for i, ch in enumerate(text):
        while k and ch != word[k]:
            k = fail[k - 1]            # fall back, keep i
        if ch == word[k]:
            k += 1
        if k == len(word):
            return i - k + 1
    return -1

# @ range-queries
# Fenwick tree: point update and prefix sum, both O(log n)
class Fenwick:
    def __init__(self, n):
        self.tree = [0] * (n + 1)

    def add(self, i, delta):           # i is 0-based
        i += 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i

    def prefix(self, i):               # sum of the first i items
        total = 0
        while i:
            total += self.tree[i]
            i -= i & -i
        return total

    def range_sum(self, l, r):         # inclusive
        return self.prefix(r + 1) - self.prefix(l)

# @ design
# Insert, remove and random pick, all O(1): list + map
class RandomizedSet:
    def __init__(self):
        self.items, self.at = [], {}   # at: value -> index

    def insert(self, x):
        if x in self.at:
            return False
        self.at[x] = len(self.items)
        self.items.append(x)
        return True

    def remove(self, x):
        if x not in self.at:
            return False
        i, last = self.at[x], self.items[-1]
        self.items[i] = last           # fill the hole with the last
        self.at[last] = i
        self.items.pop()
        del self.at[x]
        return True

    def get_random(self):
        return random.choice(self.items)
`,wa=864e5,Ta=[1,3,7,21,60],Ea=e=>new Date(e).setHours(0,0,0,0),Da=(e,t,n=Date.now())=>{if(!t)return e?.note?{note:e.note}:{};let r=e?.s===`solo`&&n<(e.due??0);if(t===`solo`&&r)return e;let i=t===`help`?0:e?.s?Math.min((e.box??0)+1,Ta.length-1):1;return{...e,s:t,at:n,box:i,due:Ea(n)+Ta[i]*wa}},Oa=(e,t=Date.now())=>!!e?.s&&t>=(e.due??0),ka=(e,t=Date.now())=>Math.max(0,Math.round((Ea(e.due??0)-Ea(t))/wa)),Aa=e=>{let t={};if(e&&typeof e==`object`)for(let[n,r]of Object.entries(e)){if(!/^\d+$/.test(n)||!r||typeof r!=`object`)continue;let e=e=>typeof e==`number`&&isFinite(e)?e:0,i=typeof r.note==`string`&&r.note?{note:r.note}:{};r.s===`solo`||r.s===`help`?t[+n]={s:r.s,at:e(r.at),box:Math.min(4,Math.max(0,Math.floor(e(r.box)))),due:e(r.due),...i}:i.note&&(t[+n]=i)}return t},ja=(0,y.createContext)(null),Ma=()=>(0,y.useContext)(ja),Na=[[`py`,`Python`],[`java`,`Java`],[`cpp`,`C++`]],Pa=e=>Object.fromEntries(e.split(/^ *(?:#|\/\/) @ /m).slice(1).map(e=>{let t=e.indexOf(`
`),n=e.slice(t+1).trimEnd().split(`
`);return[e.slice(0,t).trim(),n]})),Fa=e=>{let t=e[0].length-e[0].trimStart().length;return e.map(e=>e.slice(t)).join(`
`).trimEnd()},Ia={py:Pa(Ca),java:Pa(Sa),cpp:Pa(xa)},La=(e,t)=>{let n=Ia[t][e];return n?Fa(n.filter((e,r)=>t!==`java`||r!==n.length-1||e!==`}`)):``},Ra=/^(def|class|return|for|while|if|else|elif|in|not|and|or|break|continue|lambda|nonlocal|None|True|False|is|from|import|int|long|double|char|bool|boolean|void|string|String|auto|new|null|nullptr|true|false|public|struct|using|const|this|unsigned)$/,za=e=>RegExp(`(${e}.*$|"(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\\b[A-Za-z_]\\w*\\b)`,`m`),Ba={py:za(`#`),java:za(`//`),cpp:za(`//`)};function Va({code:e,lang:t}){return(0,R.jsx)(R.Fragment,{children:e.split(Ba[t]).map((e,n)=>e.startsWith(t===`py`?`#`:`//`)?(0,R.jsx)(`i`,{className:`c-com`,children:e},n):/^["']/.test(e)?(0,R.jsx)(`i`,{className:`c-str`,children:e},n):Ra.test(e)?(0,R.jsx)(`i`,{className:`c-key`,children:e},n):e)})}function Ha(){let{lang:e,setLang:t}=Ma();return(0,R.jsx)(`div`,{className:`langs`,role:`group`,"aria-label":`Language`,children:Na.map(([n,r])=>(0,R.jsx)(`button`,{"aria-pressed":n===e,onClick:()=>t(n),children:r},n))})}function Ua({slug:e}){let{lang:t}=Ma(),[n,r]=(0,y.useState)(!1),i=La(e,t);return(0,R.jsxs)(`div`,{className:`code`,children:[(0,R.jsxs)(`div`,{className:`code__bar`,children:[(0,R.jsx)(Ha,{}),(0,R.jsxs)(`button`,{className:`tool`,onClick:async()=>{try{await navigator.clipboard.writeText(i),r(!0),setTimeout(()=>r(!1),1500)}catch{}},children:[n?(0,R.jsx)(de,{size:13}):(0,R.jsx)(w,{size:13}),(0,R.jsx)(`span`,{children:n?`Copied`:`Copy`})]})]}),(0,R.jsx)(`pre`,{tabIndex:0,"aria-label":`Code template`,children:(0,R.jsx)(`code`,{children:(0,R.jsx)(Va,{code:i,lang:t})})})]})}function Wa({label:e,meta:t,links:n,groups:r=[],foot:i,open:a,onClose:o}){let s=r.findIndex(e=>e.links.some(e=>e.on)),[c,l]=(0,y.useState)([s<0?0:s]),u=(0,y.useRef)(null);(0,y.useEffect)(()=>{s>=0&&l(e=>e.includes(s)?e:[s])},[s]);let d=[...n,...r.flatMap(e=>e.links)].find(e=>e.on)?.to;(0,y.useEffect)(()=>{u.current?.scrollIntoView({block:`nearest`})},[d]);let f=e=>(0,R.jsx)(`li`,{children:(0,R.jsxs)(`a`,{ref:e.on?u:void 0,href:e.to,"aria-current":e.on?`page`:void 0,onClick:o,children:[e.icon,(0,R.jsx)(`span`,{children:e.title}),e.badge&&(0,R.jsx)(`em`,{children:e.badge})]})},e.to);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`aside`,{className:`sidebar ${a?`is-open`:``}`,"aria-label":e,children:[(0,R.jsxs)(`div`,{className:`tree-root`,children:[(0,R.jsx)(Ie,{size:17,fill:`currentColor`}),(0,R.jsx)(`span`,{children:e}),(0,R.jsx)(`span`,{className:`tree-root__meta`,children:t}),(0,R.jsx)(`button`,{className:`drawer-close`,onClick:o,"aria-label":`Close the menu`,children:(0,R.jsx)(Pt,{size:16})})]}),(0,R.jsxs)(`nav`,{className:`course`,"aria-label":e,children:[(0,R.jsx)(`ul`,{className:`mod__lessons is-flat`,children:n.map(f)}),r.map((e,t)=>{let n=c.includes(t);return(0,R.jsxs)(`section`,{className:`mod`,children:[(0,R.jsxs)(`button`,{className:`mod__head`,"aria-expanded":n,onClick:()=>l(n?c.filter(e=>e!==t):[...c,t]),children:[n?(0,R.jsx)(pe,{size:13}):(0,R.jsx)(he,{size:13}),(0,R.jsx)(n?Pe:Ie,{size:17,color:e.color,fill:e.color,fillOpacity:n?.45:.9}),(0,R.jsx)(`span`,{className:`mod__title`,children:e.title}),(0,R.jsx)(`span`,{className:`mod__count`,children:e.count})]}),n&&(0,R.jsx)(`ul`,{className:`mod__lessons`,children:e.links.map(f)})]},e.title)})]}),i]}),a&&(0,R.jsx)(`div`,{className:`drawer-backdrop`,onClick:o})]})}var Ga=(e,t)=>e.filter(e=>t[e.id]?.s).length;function Ka({p:e,showPattern:t,focus:n}){let{marks:r,set:i}=Ma(),a=r[e.id],[o,s]=(0,y.useState)(n),[c,l]=(0,y.useState)(0),u=(0,y.useRef)(null),d=Oa(a);(0,y.useEffect)(()=>{n&&(s(!0),u.current?.scrollIntoView({block:`center`}))},[n]);let f=Ui(e.pattern);return(0,R.jsxs)(`li`,{ref:u,className:`prob ${o?`is-open`:``} ${n?`is-focus`:``}`,children:[(0,R.jsxs)(`div`,{className:`prob__row`,children:[(0,R.jsx)(`button`,{className:`check ${a?.s===`solo`?`is-on`:a?.s===`help`?`is-help`:``}`,"aria-pressed":!!a?.s,"aria-label":`Mark ${e.title} as ${a?.s?`not solved`:`solved`}`,onClick:()=>i(e.id,Da(a,a?.s?void 0:`solo`)),children:a?.s&&(0,R.jsx)(de,{size:12,strokeWidth:3})}),(0,R.jsxs)(`a`,{className:`prob__title`,href:Gi(e),target:`_blank`,rel:`noreferrer`,children:[(0,R.jsx)(`small`,{children:e.id}),(0,R.jsx)(`span`,{children:e.title}),(0,R.jsx)(je,{size:12})]}),e.core&&(0,R.jsxs)(`span`,{className:`must`,title:`One of the problems that teaches the pattern best`,children:[(0,R.jsx)(wt,{size:11,fill:`currentColor`}),(0,R.jsx)(`span`,{children:`must do`})]}),t&&(0,R.jsx)(`a`,{className:`prob__pat`,href:`#/practice/${e.pattern}`,children:f.title}),a?.s&&(0,R.jsx)(`span`,{className:`prob__due ${d?`is-due`:``}`,children:d?`review now`:`review in ${ka(a)}d`}),(0,R.jsx)(`span`,{className:`diff d-${e.diff}`,children:Ki[e.diff]}),(0,R.jsx)(`button`,{className:`prob__more`,"aria-expanded":o,"aria-label":`Hints and notes for ${e.title}`,onClick:()=>s(!o),children:(0,R.jsx)(pe,{size:15})})]}),o&&(0,R.jsxs)(`div`,{className:`prob__body`,children:[(0,R.jsxs)(`div`,{className:`reveal`,children:[(0,R.jsx)(`b`,{children:`Hint`}),c>0?(0,R.jsx)(`p`,{children:z(e.hint)}):(0,R.jsx)(`button`,{className:`tool`,onClick:()=>l(1),children:`Show hint`})]}),(0,R.jsxs)(`div`,{className:`reveal`,children:[(0,R.jsx)(`b`,{children:`Approach`}),c>1?(0,R.jsx)(`p`,{children:z(e.approach)}):(0,R.jsx)(`button`,{className:`tool`,onClick:()=>l(2),children:c?`Show approach`:`Show hint and approach`})]}),(0,R.jsxs)(`div`,{className:`reveal`,children:[(0,R.jsx)(`b`,{children:d?`Review`:`Result`}),(0,R.jsxs)(`div`,{className:`grades`,children:[(0,R.jsx)(`button`,{className:`tool`,"aria-pressed":a?.s===`solo`&&!d,onClick:()=>i(e.id,Da(a,`solo`)),children:d?`Solved it again`:`Solved it alone`}),(0,R.jsx)(`button`,{className:`tool`,"aria-pressed":a?.s===`help`&&!d,onClick:()=>i(e.id,Da(a,`help`)),children:`Needed help`}),a?.s&&(0,R.jsx)(`button`,{className:`tool`,onClick:()=>i(e.id,Da(a,void 0)),children:`Clear`})]})]}),(0,R.jsxs)(`label`,{className:`reveal`,children:[(0,R.jsx)(`b`,{children:`My note`}),(0,R.jsx)(`textarea`,{rows:2,value:a?.note??``,placeholder:`What clue did I miss?`,onChange:t=>i(e.id,{...a,note:t.target.value})})]})]})]})}function qa({list:e,showPattern:t=!1,focus:n=0}){return(0,R.jsx)(`ul`,{className:`probs`,children:e.map(e=>(0,R.jsx)(Ka,{p:e,showPattern:t,focus:n===e.id},e.id))})}var Ja=({n:e})=>(0,R.jsx)(`span`,{className:`use`,role:`img`,"aria-label":`${qi[e]}: ${e} out of 5`,children:[1,2,3,4,5].map(t=>(0,R.jsx)(`i`,{className:t<=e?`is-on`:``},t))}),Ya=({a:e,b:t})=>(0,R.jsx)(`div`,{className:`bar`,children:(0,R.jsx)(`i`,{style:{width:`${t?e/t*100:0}%`}})}),Xa=[[`idea`,`The idea`],[`when`,`When to use it`],[`think`,`How to think`],[`example`,`Worked example`],[`code`,`Code template`],[`variants`,`Variations`],[`traps`,`Common mistakes`],[`problems`,`Problems`]];function Za({p:e,focus:t}){let{marks:n}=Ma(),r=(0,y.useMemo)(()=>Yi(e),[e]),i=va(r,e.slug),a=Hi.indexOf(e),o=Hi[a-1],s=Hi[a+1],c=Ga(e.problems,n),l=({id:e})=>(0,R.jsx)(`h2`,{id:`s-${e}`,children:Xa.find(t=>t[0]===e)[1]});return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`main`,{className:`sheet is-scroll`,children:(0,R.jsxs)(`article`,{className:`doc`,children:[(0,R.jsxs)(`div`,{className:`crumb`,children:[`Practice`,(0,R.jsx)(`i`,{children:`/`}),e.group]}),(0,R.jsx)(`h1`,{children:e.title}),(0,R.jsx)(`p`,{className:`doc__lead`,children:e.line}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`idea`}),(0,R.jsx)($i,{text:e.idea}),(0,R.jsx)(`div`,{className:`doc__demo`,children:(0,R.jsx)(ya,{frames:r,player:i})})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`when`}),(0,R.jsxs)(`div`,{className:`two`,children:[(0,R.jsxs)(`div`,{className:`panel is-yes`,children:[(0,R.jsx)(`h3`,{children:`Good signs`}),(0,R.jsx)(`ul`,{children:e.when.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(de,{size:14}),z(e)]},e))})]}),(0,R.jsxs)(`div`,{className:`panel is-no`,children:[(0,R.jsx)(`h3`,{children:`Use something else when`}),(0,R.jsx)(`ul`,{children:e.not.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsx)(Pt,{size:14}),z(e)]},e))})]})]})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`think`}),(0,R.jsx)(`p`,{children:`Ask yourself these questions in order.`}),(0,R.jsx)(`ol`,{className:`asks`,children:e.think.map(e=>(0,R.jsx)(`li`,{children:z(e)},e))})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`example`}),(0,R.jsxs)(`dl`,{className:`steps`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Problem`}),(0,R.jsx)(`dd`,{children:z(e.example.ask)})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Brute force`}),(0,R.jsx)(`dd`,{children:z(e.example.brute)})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`The waste`}),(0,R.jsx)(`dd`,{children:z(e.example.waste)})]}),(0,R.jsxs)(`div`,{className:`is-fix`,children:[(0,R.jsx)(`dt`,{children:`The fix`}),(0,R.jsx)(`dd`,{children:z(e.example.fix)})]})]})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`code`}),(0,R.jsx)(Ua,{slug:e.slug})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`variants`}),(0,R.jsx)(`dl`,{className:`rows`,children:e.variants.map(([e,t])=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:e}),(0,R.jsx)(`dd`,{children:z(t)})]},e))})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`traps`}),(0,R.jsx)(`ul`,{className:`traps`,children:e.traps.map(e=>(0,R.jsx)(`li`,{children:z(e)},e))})]}),(0,R.jsxs)(`section`,{children:[(0,R.jsx)(l,{id:`problems`}),(0,R.jsxs)(`p`,{children:[`Easy to hard, and all free on LeetCode. Do the `,(0,R.jsx)(`strong`,{children:`must do`}),` ones first. Try for 20 to 30 minutes before you open a hint.`]}),(0,R.jsx)(qa,{list:e.problems,focus:t})]}),(0,R.jsxs)(`nav`,{className:`doc__nav`,"aria-label":`Other patterns`,children:[o?(0,R.jsxs)(`a`,{className:`btn`,href:`#/practice/${o.slug}`,children:[(0,R.jsx)(S,{size:14}),o.title]}):(0,R.jsx)(`span`,{}),s&&(0,R.jsxs)(`a`,{className:`btn is-pop`,href:`#/practice/${s.slug}`,children:[(0,R.jsx)(`span`,{children:s.title}),(0,R.jsx)(C,{size:14})]})]})]})}),(0,R.jsxs)(`aside`,{className:`rail`,"aria-label":`At a glance`,children:[(0,R.jsxs)(`section`,{className:`card facts`,children:[(0,R.jsx)(`div`,{className:`eyebrow`,children:`At a glance`}),(0,R.jsxs)(`dl`,{children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`In interviews`}),(0,R.jsxs)(`dd`,{children:[(0,R.jsx)(Ja,{n:e.use}),` `,qi[e.use]]})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Level`}),(0,R.jsx)(`dd`,{children:e.level})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Time`}),(0,R.jsx)(`dd`,{children:e.time})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Memory`}),(0,R.jsx)(`dd`,{children:e.space})]}),!!e.tags.length&&(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`On LeetCode`}),(0,R.jsx)(`dd`,{children:e.tags.map(e=>(0,R.jsxs)(`span`,{children:[gi[e],` tagged `,e]},e))})]})]}),(0,R.jsxs)(`p`,{className:`fine`,children:[(0,R.jsx)(xe,{size:12}),`The interview rating is our estimate. Tag counts come from an index of `,hi.toLocaleString(`en`),` free problems, and a tag can be wider than this pattern.`]})]}),(0,R.jsxs)(`section`,{className:`card facts`,children:[(0,R.jsxs)(`div`,{className:`eyebrow`,children:[`Solved `,(0,R.jsxs)(`span`,{children:[c,` / `,e.problems.length]})]}),(0,R.jsx)(Ya,{a:c,b:e.problems.length}),e.lessons.length>0&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`facts__sub`,children:`Learn it with animations`}),e.lessons.map(e=>(0,R.jsxs)(`a`,{className:`facts__link`,href:ui(e),children:[(0,R.jsx)(Re,{size:14}),Ji(e)]},e))]})]}),(0,R.jsxs)(`nav`,{className:`card facts toc`,"aria-label":`On this page`,children:[(0,R.jsx)(`div`,{className:`eyebrow`,children:`On this page`}),Xa.map(([e,t])=>(0,R.jsx)(`button`,{onClick:()=>document.getElementById(`s-${e}`)?.scrollIntoView({behavior:matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`}),children:t},e))]})]})]})}var Qa=[{title:`Understand it`,min:`3 min`,body:`Most wrong answers begin with a question you never asked. Say the problem back in your own words before anything else.`,do:[`What exactly goes in, and what comes out?`,`Can it be empty, negative, repeated or huge?`,`Is it sorted? May I change the input?`,`Return the value, the position, a count, or the list itself?`],say:`"So I am given … and I need to return … Can the values repeat?"`},{title:`Work an example by hand`,min:`3 min`,body:`Take an example big enough to be interesting and solve it on paper. Watch what your own brain does, because that is often the algorithm.`,do:[`Use 5 to 8 items, not 2`,`Write the expected answer first`,`Notice what you looked up, skipped or remembered`],say:`"Let me walk through a small case to check I have understood."`},{title:`Read the limits`,min:`1 min`,body:`The largest input size tells you how fast the answer must be. That alone rules out most ideas.`,do:[`n ≤ 20: trying every subset is fine`,`n ≤ 5,000: O(n²) is fine`,`n ≤ 1,000,000: O(n) or O(n log n)`,`n above 100 million: O(log n) or a formula`],say:`"n can be 100,000, so I am aiming for about n log n."`},{title:`Say the brute force`,min:`3 min`,body:`The slow answer is not a failure. It proves you understand, gives you something to test against, and shows you what to improve.`,do:[`Describe it in two sentences`,`Give its time and memory`,`You do not have to code it`],say:`"The direct way is to try every pair, which is O(n²)."`},{title:`Find the waste`,min:`6 min`,body:`Ask what the brute force does more than once. Then pick the tool that removes exactly that work. This step is where the pattern appears.`,do:[`Searching again and again? Use a hash map, or sort`,`Adding the same numbers? Use prefix sums or a window`,`Finding the min or max again? Use a heap or a monotonic stack`,`Solving the same smaller problem? Use dynamic programming`,`Checking cases that cannot win? Use two pointers, binary search or pruning`],say:`"The repeated work is …, so if I keep …, each step becomes constant."`},{title:`Write it cleanly`,min:`12 min`,body:`Only start when you can explain the whole plan. Write the main steps first and fill in the details after.`,do:[`Say the plan and its cost, and get agreement`,`Use real names: left, right, count`,`Write what each variable means, and keep it true`,`Move fiddly parts into helper functions`],say:`"I will keep this true: everything left of write is finished."`},{title:`Test and finish`,min:`5 min`,body:`Trace your code with a small example, as if you were the computer. Read what is written, not what you meant.`,do:[`Normal case, then empty, one item, all equal`,`Check the first and last loop`,`State the final time and memory`,`Mention one trade-off or improvement`],say:`"This is O(n) time and O(n) memory. With sorted input I could do it in O(1) memory."`}],$a=[[`Problem`,`Given an array of integers and a number k, count the continuous blocks that add up to k.`],[`Understand`,`Continuous, so no skipping. Values can be negative. I return a count, and overlapping blocks count separately.`],[`Example`,`[1, 2, 3, −3, 3] with k = 3. The blocks are [1,2], [3], [3,−3,3], the last [3], and [1,2,3,−3]. The answer is 5.`],[`Limits`,`n can be 20,000. O(n²) is 400 million steps: risky. Aim for O(n).`],[`Brute force`,`Choose each start, extend to the right with a running sum, and count when it equals k. O(n²) time, O(1) memory.`],[`First idea`,`A sliding window? It needs "a bigger window means a bigger sum". Negatives break that, so no.`],[`The waste`,`I keep re-adding the same numbers. A block sum is (total up to the end) − (total before the start). So for each end I want the number of earlier totals equal to total − k. That is a lookup, so I need a hash map.`],[`Pattern`,`Prefix sum with a hash map. O(n) time, O(n) memory.`],[`Test`,`A block that begins at index 0 needs an earlier total of 0, so the map must start with {0: 1}. Walking through the example gives 5.`]],eo=[[`Solve a smaller version`,`Two items, or only positive numbers, or a 1D grid. Then ask what breaks when you put the rule back.`],[`Sort it`,`Does anything get easier in order? It only costs O(n log n).`],[`Go backwards`,`Start from the end, the answer, or the other group. "Remove the fewest" is "keep the most".`],[`Fix one thing`,`If you knew the first item, the largest item or the middle, what would be left?`],[`Guess the answer`,`If someone handed you a number, could you check it quickly? Then binary search it.`],[`Draw it as a graph`,`What are the states, and what moves join them?`],[`Go through the structures`,`Would a map, a heap, a stack or a trie make the slow step fast? Try each for ten seconds.`],[`Write the recursion`,`Even a slow one. If its inputs repeat, cache it and you have dynamic programming.`]],to=[[`Sorted array, find a pair or triple`,[`two-pointers`,`binary-search`]],[`"Have we seen this", duplicates, counts`,[`hashing`]],[`Longest or shortest substring or subarray with a rule`,[`sliding-window`]],[`Subarray with an exact sum, negatives allowed`,[`prefix-sum`]],[`Largest sum or product of a block`,[`kadane`]],[`Values are 1 to n, no extra memory`,[`cyclic-sort`,`bits`,`fast-slow`]],[`Meetings, ranges, overlaps`,[`intervals`,`greedy`]],[`O(log n), first or last position`,[`binary-search`]],[`Minimise the maximum, smallest speed or capacity`,[`binary-search-answer`]],[`Middle, cycle or k-th from the end of a list`,[`fast-slow`]],[`Brackets, nesting, undo`,[`stack`]],[`Next greater or smaller, histogram`,[`monotonic-stack`]],[`Top k, k closest, k most frequent`,[`top-k`]],[`Running median`,[`two-heaps`]],[`Several sorted lists`,[`k-way-merge`]],[`Words that start with…`,[`trie`]],[`Level by level in a tree`,[`tree-bfs`]],[`Height, path or subtree`,[`tree-dfs`,`dp-tree`]],[`Regions, islands, connected`,[`components`,`union-find`]],[`Fewest moves, equal cost`,[`shortest-steps`]],[`Cheapest route, different costs`,[`weighted-paths`]],[`Prerequisites, build order`,[`topological-sort`]],[`Connections arrive over time`,[`union-find`]],[`List all combinations or arrangements`,[`backtracking`]],[`How many ways, best value along a sequence`,[`dp-linear`]],[`Reach a target by choosing items`,[`dp-knapsack`]],[`Two strings: edit, match, common part`,[`dp-strings`]],[`Longest increasing, nested or chained`,[`dp-lis`]],[`Buy and sell, cooldown`,[`dp-states`,`kadane`]],[`Paths moving right and down`,[`dp-grid`]],[`Order of merging, cutting or bursting`,[`dp-interval`]],[`n ≤ 20, use every item once`,[`dp-bitmask`,`backtracking`]],[`Range questions with updates`,[`range-queries`]],[`"Design a class…" with required speeds`,[`design`]]],H=(e,...t)=>({why:e,slugs:t}),no={q:`What are you given?`,a:[[`An array or a string`,{q:`What are you asked for?`,a:[[`A pair or triple that matches`,{q:`Is it sorted, or can you sort it?`,a:[[`Yes`,H(`Each comparison lets you move one end and rule out many pairs.`,`two-pointers`)],[`No, I need the original positions`,H(`Look up the missing partner in a map.`,`hashing`)]]}],[`A continuous block`,{q:`What about the block?`,a:[[`Longest or shortest with a rule`,{q:`Does growing the block always push the rule one way?`,a:[[`Yes: counts, distinct items, positive sums`,H(`You always know whether to grow or shrink.`,`sliding-window`)],[`No: there are negative numbers`,H(`Compare two running totals, using a map.`,`prefix-sum`)]]}],[`An exact sum, or a count of blocks`,H(`A block sum is the difference of two prefix sums.`,`prefix-sum`)],[`The largest sum or product`,H(`Carry the best block that ends here.`,`kadane`)],[`The max or min of every window`,H(`Keep only the items that can still win.`,`monotonic-stack`)]]}],[`Items I may skip (a subsequence)`,{q:`How many sequences are there?`,a:[[`Two strings to compare`,H(`Use a table over the prefixes of both.`,`dp-strings`)],[`One, and it must increase or chain`,H(`Track the best chain for each length.`,`dp-lis`)],[`One, with a rule about neighbours`,H(`Take or skip each item, and remember the result.`,`dp-linear`,`dp-states`)]]}],[`A position or value in sorted data`,H(`One question removes half of the data.`,`binary-search`)],[`The next greater or smaller item`,H(`Items wait on a stack until their answer arrives.`,`monotonic-stack`)],[`The k best items`,H(`Keep a heap of size k.`,`top-k`)],[`A missing or repeated number`,H(`Use a set. If memory must be constant and values are 1 to n, use the array itself.`,`hashing`,`cyclic-sort`,`bits`)],[`One word inside a longer text`,H(`Reuse what has already matched, or hash each window.`,`string-matching`)],[`Something nested or matched`,H(`The latest open item closes first.`,`stack`)]]}],[`Ranges or time slots`,{q:`What is the goal?`,a:[[`Merge them, or find the busiest moment`,H(`Sort by start, or sweep over start and end events.`,`intervals`)],[`Keep as many as possible`,H(`Sort by end and take whatever fits.`,`greedy`,`intervals`)],[`Maximise value`,H(`Sort by end, then take or skip with binary search.`,`dp-linear`)]]}],[`A linked list`,{q:`What do you need?`,a:[[`A cycle, the middle, or the k-th from the end`,H(`Two pointers at different speeds or a fixed gap.`,`fast-slow`)],[`Reverse, reorder or swap nodes`,H(`Rewire the arrows with a dummy node.`,`list-reversal`)],[`Merge many sorted lists`,H(`Compare only the front nodes.`,`k-way-merge`)]]}],[`A tree`,{q:`What kind of question is it?`,a:[[`About levels or the nearest leaf`,H(`A queue visits one level at a time.`,`tree-bfs`)],[`It is a search tree`,H(`Order tells you which side to take.`,`bst`)],[`Height, path, subtree, ancestor`,H(`Solve the children, then combine.`,`tree-dfs`)],[`Choose nodes under rules`,H(`Return one answer for each state of the node.`,`dp-tree`)],[`Words and prefixes`,H(`Shared beginnings share a path.`,`trie`)]]}],[`A graph, a grid or connections`,{q:`What are you looking for?`,a:[[`Groups or regions`,{q:`Do connections arrive over time?`,a:[[`Yes`,H(`Merge groups as the edges arrive.`,`union-find`)],[`No, it is all there at the start`,H(`Flood from each unvisited cell.`,`components`)]]}],[`The shortest way`,{q:`Do all moves cost the same?`,a:[[`Yes`,H(`BFS reaches everything by the fewest steps.`,`shortest-steps`)],[`No`,H(`Expand the cheapest node first.`,`weighted-paths`)],[`I can only move right and down`,H(`Each cell depends on the one above and to the left.`,`dp-grid`)]]}],[`Rotate, spiral or rewrite the grid`,H(`Find a simple index rule, such as walls or flips.`,`matrix`)],[`An order that respects dependencies`,H(`Do whatever has nothing left to wait for.`,`topological-sort`)],[`Connect everything as cheaply as possible`,H(`Build a minimum spanning tree with Kruskal.`,`union-find`)]]}],[`Choices to make`,{q:`What should the answer be?`,a:[[`Every possible arrangement`,H(`Choose, explore, undo.`,`backtracking`)],[`How many ways, or the best value`,{q:`What decides the next choice?`,a:[[`How much capacity or target is left`,H(`The state is the amount left.`,`dp-knapsack`)],[`Where I am in the sequence`,H(`The state is the index.`,`dp-linear`)],[`The situation I am in, such as holding or not`,H(`Name the states and the moves between them.`,`dp-states`)],[`Which range is left`,H(`Solve short ranges first.`,`dp-interval`)],[`Which items are used, with n ≤ 20`,H(`Store the set in a bitmask.`,`dp-bitmask`)]]}],[`The smallest or largest value that works`,H(`If checking a guess is easy, binary search it.`,`binary-search-answer`)],[`One obvious best step each time`,H(`Try to break the rule first. If you cannot, it may be greedy.`,`greedy`)]]}],[`Operations to support`,{q:`Which operations?`,a:[[`Add numbers and read the median`,H(`Keep a low half and a high half.`,`two-heaps`)],[`Update values and ask about ranges`,H(`Use trees over blocks.`,`range-queries`)],[`Insert, delete, look up or evict, quickly`,H(`Combine a map with a list or an array.`,`design`)]]}],[`Numbers and formulas`,{q:`What is special?`,a:[[`Pairs cancel, powers of two, single bits`,H(`XOR and masks.`,`bits`)],[`Primes, divisors, powers, digits`,H(`Euclid, sieve and fast power.`,`maths`)]]}]]},ro=[[`A shop has daily profits, some negative. Find the stretch of days in a row with the highest total.`,`kadane`,[`sliding-window`,`dp-knapsack`,`prefix-sum`],`You want the best continuous block. A negative running total only hurts, so drop it and start fresh. A sliding window fails because negatives mean it cannot tell when to shrink.`],[`A log lists user ids. Report the first id that appears a second time.`,`hashing`,[`two-pointers`,`binary-search`,`fast-slow`],`The only question is "have I seen this?". A set answers it in constant time on average.`],[`Find the longest stretch of a song where no note repeats.`,`sliding-window`,[`prefix-sum`,`dp-lis`,`kadane`],`It is a continuous block with a rule that only gets worse as it grows. Shrink from the left when a note repeats.`],[`Count how many runs of days have a total change of exactly zero. Changes can be negative.`,`prefix-sum`,[`sliding-window`,`kadane`,`dp-knapsack`],`An exact sum with negatives. Two equal running totals enclose a run that sums to zero, so count equal totals in a map.`],[`Printers must finish all jobs, in order, within 8 hours. What is the slowest speed that still works?`,`binary-search-answer`,[`greedy`,`dp-linear`,`top-k`],`If a speed works, every faster one works. Checking one speed is a simple loop, so binary search the speed.`],[`A contact app should suggest names as the user types each letter.`,`trie`,[`hashing`,`string-matching`,`binary-search-answer`],`You search by prefix, and each letter moves one step down the tree. A hash map only finds complete names.`],[`From a list of package dependencies, print a valid install order or say there is none.`,`topological-sort`,[`union-find`,`shortest-steps`,`greedy`],`"Must come before" is a directed edge. Install what has nothing left to wait for. If you get stuck, there is a cycle.`],[`Friend requests are accepted one by one. After each, say how many separate friend circles remain.`,`union-find`,[`components`,`shortest-steps`,`topological-sort`],`Connections arrive over time. Flooding again after each one would be slow. Merging leaders is almost instant.`],[`A robot vacuum must reach its dock in a grid with walls, in the fewest moves.`,`shortest-steps`,[`components`,`weighted-paths`,`dp-grid`],`Every move costs the same, so BFS finds the fewest steps. Grid DP fails because the robot can move in all four directions.`],[`Roads have different tolls. Find the cheapest way from home to the airport.`,`weighted-paths`,[`shortest-steps`,`union-find`,`greedy`],`The edges have different non-negative costs, so always expand the cheapest place reached so far: Dijkstra.`],[`For each day, how many days until a higher share price?`,`monotonic-stack`,[`sliding-window`,`top-k`,`two-pointers`],`It is "next greater element". Days wait on a stack until a higher price answers them.`],[`Show the ten most played songs out of five million plays.`,`top-k`,[`two-heaps`,`binary-search`,`k-way-merge`],`Count, then keep a heap of size ten. There is no need to sort everything.`],[`Print every way to seat five guests in a row.`,`backtracking`,[`dp-bitmask`,`greedy`,`dp-linear`],`You must list the arrangements, not count them. Choose a guest, go deeper, take the guest back.`],[`With notes of 1, 3 and 4, pay exactly 6 using the fewest notes.`,`dp-knapsack`,[`greedy`,`backtracking`,`binary-search-answer`],`Greedy takes 4 + 1 + 1, but 3 + 3 is better. The state is the amount left, and notes can be reused.`],[`How many single-letter changes turn "kitten" into "sitting"?`,`dp-strings`,[`two-pointers`,`shortest-steps`,`string-matching`],`Two strings with insert, delete and replace is edit distance: a table over the prefixes of both.`],[`One classroom, many talks with fixed times. Host as many as possible.`,`greedy`,[`dp-knapsack`,`top-k`,`backtracking`],`Always keep the talk that ends first. Swapping it into any best plan never makes the plan worse.`],[`Booked hours come in random order. Combine those that overlap.`,`intervals`,[`union-find`,`sliding-window`,`greedy`],`After sorting by start, a range can only overlap the block you are building.`],[`Check that every opened tag in a page is closed in the right order.`,`stack`,[`two-pointers`,`hashing`,`monotonic-stack`],`The tag opened last must close first.`],[`Does a chain of redirects ever loop? You may not store the visited pages.`,`fast-slow`,[`hashing`,`union-find`,`topological-sort`],`Each page has exactly one next page, and memory must be constant. Two speeds meet if there is a loop.`],[`Response times arrive non-stop. Show the middle value at any moment.`,`two-heaps`,[`top-k`,`sliding-window`,`range-queries`],`Keep the low half in a max-heap and the high half in a min-heap. The middle is on top.`],[`Every locker code appears twice in a list, except one. Find it using a single variable.`,`bits`,[`hashing`,`cyclic-sort`,`two-pointers`],`XOR cancels pairs, so only the single code is left.`],[`In a company tree, choose guests so that nobody attends with their direct manager. Maximise the fun.`,`dp-tree`,[`tree-dfs`,`greedy`,`tree-bfs`],`A manager’s choice depends on whether each report attends, so every node returns two answers: take and skip.`],[`Twelve drones and twelve parcels, with a cost for each match. Find the cheapest way to assign all.`,`dp-bitmask`,[`greedy`,`dp-knapsack`,`backtracking`],`n is tiny, and the future depends only on which parcels are taken. 2¹² sets are far fewer than 12! orders.`],[`A sorted list of ticket numbers was cut and the two parts swapped. Find ticket 8120 quickly.`,`binary-search`,[`two-pointers`,`hashing`,`binary-search-answer`],`It is a rotated sorted array. At least one half is always sorted, so you can still drop half each time.`],[`List the people who sit at the end of each row in an organisation chart.`,`tree-bfs`,[`tree-dfs`,`bst`,`components`],`The question is about levels. Process one full level at a time and keep the last node.`],[`Scores change during a game, and you are often asked for the total of players 200 to 900.`,`range-queries`,[`prefix-sum`,`sliding-window`,`top-k`],`Updates and range questions mix. Prefix sums would have to be rebuilt after each change.`],[`Twenty servers each keep a log sorted by time. Produce one sorted log.`,`k-way-merge`,[`two-pointers`,`top-k`,`topological-sort`],`The next line must be at the front of one of the logs. Keep the twenty fronts in a heap.`],[`Joining two ropes costs the sum of their lengths, and only neighbouring ropes can be joined. Find the cheapest order.`,`dp-interval`,[`greedy`,`dp-linear`,`top-k`],`Only neighbours can join, so every group is a range. Solve short ranges first. If any two could be joined, a heap would do it.`],[`A map marks each square as land or water. How many separate lakes are there?`,`components`,[`shortest-steps`,`dp-grid`,`matrix`],`You are counting connected regions: flood each unvisited water cell and count the starts.`],[`Sell and buy a share many times, but pay a fee for each sale.`,`dp-states`,[`kadane`,`greedy`,`dp-knapsack`],`What you can do today depends on whether you hold a share. Keep one number for each state.`]],io=[{title:`4 weeks`,who:`You know the basics and have an interview soon. About 2 hours a day, must-do problems only.`,weeks:[[`Week 1: arrays and searching`,[`hashing`,`two-pointers`,`sliding-window`,`prefix-sum`,`kadane`,`binary-search`,`binary-search-answer`,`intervals`]],[`Week 2: lists, stacks and trees`,[`list-reversal`,`fast-slow`,`stack`,`monotonic-stack`,`tree-dfs`,`tree-bfs`,`bst`,`top-k`]],[`Week 3: graphs and choices`,[`components`,`shortest-steps`,`topological-sort`,`union-find`,`backtracking`,`greedy`,`design`]],[`Week 4: dynamic programming and review`,[`dp-linear`,`dp-grid`,`dp-knapsack`,`dp-strings`,`trie`]]]},{title:`8 weeks`,who:`A steady pace. About 1 hour a day, must-do problems first, then the mediums.`,weeks:[[`Week 1`,[`hashing`,`two-pointers`,`sliding-window`]],[`Week 2`,[`prefix-sum`,`kadane`,`intervals`,`matrix`]],[`Week 3`,[`binary-search`,`binary-search-answer`,`fast-slow`,`list-reversal`]],[`Week 4`,[`stack`,`monotonic-stack`,`tree-dfs`,`tree-bfs`]],[`Week 5`,[`bst`,`top-k`,`k-way-merge`,`trie`]],[`Week 6`,[`components`,`shortest-steps`,`topological-sort`,`union-find`]],[`Week 7`,[`backtracking`,`greedy`,`bits`,`design`]],[`Week 8`,[`dp-linear`,`dp-grid`,`dp-knapsack`,`dp-strings`]]]},{title:`16 weeks`,who:`Starting from zero. Do the animated lessons first, then every problem, including the hard ones.`,weeks:[[`Weeks 1–2`,[`hashing`,`two-pointers`,`sliding-window`]],[`Weeks 3–4`,[`prefix-sum`,`kadane`,`matrix`,`intervals`,`cyclic-sort`]],[`Weeks 5–6`,[`binary-search`,`binary-search-answer`,`fast-slow`,`list-reversal`,`stack`,`monotonic-stack`]],[`Weeks 7–8`,[`tree-dfs`,`tree-bfs`,`bst`,`top-k`,`trie`]],[`Weeks 9–10`,[`components`,`shortest-steps`,`topological-sort`,`union-find`,`weighted-paths`]],[`Weeks 11–12`,[`backtracking`,`greedy`,`bits`,`maths`,`design`]],[`Weeks 13–14`,[`dp-linear`,`dp-grid`,`dp-knapsack`,`dp-strings`,`dp-lis`,`dp-states`]],[`Weeks 15–16`,[`two-heaps`,`k-way-merge`,`dp-interval`,`dp-tree`,`dp-bitmask`,`string-matching`,`range-queries`]]]}],ao=[[`Set a limit of 30 minutes`,`Try honestly for 20 to 30 minutes. Then open the hint. After 10 more, open the approach. Being stuck for two hours teaches very little.`],[`Close it and write it yourself`,`After reading an approach, close it and code it from memory. If you cannot, you have not learned it yet.`],[`Write one line of notes`,`What was the clue you missed? "Negatives, so no window" is worth more than a page of code.`],[`Come back later`,`Mark a problem solved here and it returns after 3, 7, 21 and 60 days. If you needed help, it comes back the next day.`],[`Learn one pattern, then mix`,`Finish a pattern’s must-do problems together. Then use mixed practice, where the pattern is hidden, because an interview will not tell you either.`],[`Quality over count`,`One problem you can explain beats five you copied.`]],oo=[{title:`A 45-minute round`,items:[`0–5: introductions, and read the problem`,`5–10: questions, and an example by hand`,`10–18: brute force, then the better idea and its cost`,`18–35: write the code while explaining`,`35–40: trace an example and edge cases`,`40–45: your questions for them`]},{title:`What they usually look for`,items:[`Problem solving: do you explore and compare ideas?`,`Coding: is it correct, readable and reasonably quick?`,`Communication: can they follow your thinking?`,`Testing: do you find your own bugs?`]},{title:`If you get stuck`,items:[`Say what you are trying and why it fails`,`Go back to the example and solve it by hand`,`Ask yourself what the brute force repeats`,`Take the hint. Using it well is a good sign, and ignoring it is not`,`Offer the slower solution and code it if time is short`]},{title:`Common ways to lose points`,items:[`Coding before agreeing on the plan`,`Long silence`,`Not asking about empty input, repeats or negatives`,`Claiming the wrong complexity`,`Saying "it works" without tracing it`,`Arguing with a hint`]},{title:`The day before`,items:[`Re-solve three problems you already know`,`Read the cheatsheets, not new topics`,`Write binary search, BFS and one DP from memory`,`Check your camera, editor and language version`,`Sleep`]}],so=e=>`#/practice/${e}`,co=({slug:e})=>(0,R.jsx)(`a`,{className:`pchip`,href:so(e),children:Ui(e).title}),lo=({title:e,lead:t})=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`crumb`,children:`Practice`}),(0,R.jsx)(`h1`,{children:e}),(0,R.jsx)(`p`,{className:`doc__lead`,children:t})]});function uo(){let{marks:e}=Ma(),t=Wi.filter(e=>e.core),n=Wi.filter(t=>Oa(e[t.id])),r=Hi.find(t=>t.problems.some(t=>t.core&&!e[t.id]?.s)),i=Object.values(e).some(e=>e.s);return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(`h1`,{children:`Learn to solve any DSA problem`}),(0,R.jsxs)(`p`,{className:`doc__lead`,children:[Hi.length,` patterns, `,Wi.length,` free LeetCode problems in order, and a method for the ones you have never seen.`]}),(0,R.jsxs)(`div`,{className:`tiles`,children:[(0,R.jsxs)(`div`,{className:`panel`,children:[(0,R.jsx)(`h3`,{children:`All problems`}),(0,R.jsxs)(`b`,{className:`big`,children:[Ga(Wi,e),(0,R.jsxs)(`small`,{children:[` / `,Wi.length]})]}),(0,R.jsx)(Ya,{a:Ga(Wi,e),b:Wi.length})]}),(0,R.jsxs)(`div`,{className:`panel`,children:[(0,R.jsx)(`h3`,{children:`Must do`}),(0,R.jsxs)(`b`,{className:`big`,children:[Ga(t,e),(0,R.jsxs)(`small`,{children:[` / `,t.length]})]}),(0,R.jsx)(Ya,{a:Ga(t,e),b:t.length})]}),(0,R.jsxs)(`a`,{className:`panel is-link`,href:n.length?so(`problems`)+`/1`:so(`plan`),children:[(0,R.jsx)(`h3`,{children:`Reviews due`}),(0,R.jsx)(`b`,{className:`big`,children:n.length}),(0,R.jsx)(`span`,{children:n.length?`Open the review list`:i?`Nothing due. Solve something new.`:`Solved problems come back here`})]}),r&&(0,R.jsxs)(`a`,{className:`panel is-link is-next`,href:so(r.slug),children:[(0,R.jsx)(`h3`,{children:i?`Continue with`:`Start with`}),(0,R.jsx)(`b`,{children:r.title}),(0,R.jsx)(`span`,{children:r.line})]})]}),(0,R.jsx)(`h2`,{children:`Start here`}),(0,R.jsx)(`div`,{className:`starts`,children:[[`method`,Ke,`How to solve any problem`,`Seven stages, from a blank page to tested code.`],[`finder`,Te,`Which pattern is it?`,`Answer a few questions and get a suggestion.`],[`drill`,Ot,`Name the pattern`,`Short drills that train you to spot it.`],[`plan`,le,`Study plans`,`4, 8 or 16 weeks.`]].map(([e,t,n,r])=>(0,R.jsxs)(`a`,{className:`panel is-link`,href:so(e),children:[(0,R.jsx)(t,{size:18}),(0,R.jsx)(`h3`,{children:n}),(0,R.jsx)(`span`,{children:r})]},e))}),(0,R.jsx)(`h2`,{children:`All patterns`}),(0,R.jsx)(`p`,{children:`The dots show how often each one comes up in interviews. This is our estimate: start with the fullest ones.`}),Vi.map(t=>(0,R.jsxs)(`section`,{className:`pgroup`,children:[(0,R.jsx)(`h3`,{style:{"--c":t.color},children:t.title}),(0,R.jsx)(`div`,{className:`pgrid`,children:t.patterns.map(t=>{let n=Ga(t.problems,e);return(0,R.jsxs)(`a`,{className:`pcard`,href:so(t.slug),children:[(0,R.jsx)(`b`,{children:t.title}),(0,R.jsx)(`span`,{children:t.line}),(0,R.jsxs)(`footer`,{children:[(0,R.jsx)(Ja,{n:t.use}),(0,R.jsxs)(`small`,{children:[n,`/`,t.problems.length,` solved`]})]})]},t.slug)})})]},t.title)),(0,R.jsx)(fo,{})]})}function fo(){let{marks:e,set:t}=Ma(),n=(0,y.useRef)(null),[r,i]=(0,y.useState)(``),a=()=>{let t=URL.createObjectURL(new Blob([JSON.stringify({app:`dsa-lab`,marks:e},null,1)],{type:`application/json`}));Object.assign(document.createElement(`a`),{href:t,download:`dsa-lab-progress.json`}).click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)},o=async e=>{if(e)try{let n=Aa(JSON.parse(await e.text()).marks),r=Object.keys(n);r.forEach(e=>t(+e,n[+e])),i(r.length?`Loaded ${r.length} problems.`:`No progress found in that file.`)}catch{i(`That file is not a DSA Lab backup.`)}};return(0,R.jsxs)(`section`,{className:`backup`,children:[(0,R.jsx)(`h2`,{children:`Your progress`}),(0,R.jsx)(`p`,{children:`It is saved only in this browser. Download a copy to keep it safe or move it to another device.`}),(0,R.jsxs)(`div`,{className:`btns`,children:[(0,R.jsxs)(`button`,{className:`btn`,onClick:a,children:[(0,R.jsx)(De,{size:14}),`Download`]}),(0,R.jsxs)(`button`,{className:`btn`,onClick:()=>n.current?.click(),children:[(0,R.jsx)(Mt,{size:14}),`Load a copy`]}),(0,R.jsx)(`span`,{role:`status`,children:r})]}),(0,R.jsx)(`input`,{ref:n,type:`file`,accept:`.json,application/json`,hidden:!0,onChange:e=>{o(e.target.files?.[0]),e.target.value=``}})]})}function po(){return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`How to solve any problem`,lead:`You do not need a flash of genius. You need the same seven stages every time.`}),(0,R.jsx)(`ol`,{className:`stages`,children:Qa.map(e=>(0,R.jsxs)(`li`,{children:[(0,R.jsxs)(`div`,{className:`stages__head`,children:[(0,R.jsx)(`h2`,{children:e.title}),(0,R.jsx)(`span`,{className:`tag t-y`,children:e.min})]}),(0,R.jsx)(`p`,{children:e.body}),(0,R.jsx)(`ul`,{children:e.do.map(e=>(0,R.jsx)(`li`,{children:e},e))}),(0,R.jsxs)(`p`,{className:`say`,children:[(0,R.jsx)(`b`,{children:`Say aloud`}),e.say]})]},e.title))}),(0,R.jsx)(`h2`,{children:`The seven stages on a real problem`}),(0,R.jsx)(`dl`,{className:`steps`,children:$a.map(([e,t])=>(0,R.jsxs)(`div`,{className:e===`Pattern`?`is-fix`:``,children:[(0,R.jsx)(`dt`,{children:e}),(0,R.jsx)(`dd`,{children:t})]},e))}),(0,R.jsxs)(`p`,{children:[`This one is `,(0,R.jsx)(`a`,{className:`lnk`,href:so(`prefix-sum`)+`/560`,children:`560. Subarray Sum Equals K`}),`. Notice that the first idea was wrong, and that checking it against the rules of the pattern took one line.`]}),(0,R.jsx)(`h2`,{children:`When nothing comes to mind`}),(0,R.jsx)(`p`,{children:`Give each of these a minute, in order.`}),(0,R.jsx)(`dl`,{className:`rows`,children:eo.map(([e,t])=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:e}),(0,R.jsx)(`dd`,{children:t})]},e))}),(0,R.jsx)(`h2`,{children:`How to practise so it sticks`}),(0,R.jsx)(`div`,{className:`pgrid`,children:ao.map(([e,t])=>(0,R.jsxs)(`div`,{className:`panel`,children:[(0,R.jsx)(`h3`,{children:e}),(0,R.jsx)(`p`,{children:t})]},e))}),(0,R.jsx)(`div`,{className:`btns`,children:(0,R.jsxs)(`a`,{className:`btn is-pop`,href:so(`finder`),children:[(0,R.jsx)(`span`,{children:`Next: which pattern is it?`}),(0,R.jsx)(C,{size:14})]})})]})}var mo=e=>`slugs`in e;function ho(){let[e,t]=(0,y.useState)([]),n=no,r=[];for(let t of e){let e=n;r.push([e.q,e.a[t][0]]),n=e.a[t][1]}return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`Which pattern is it?`,lead:`Answer about the problem in front of you. The result is a first guess to test, not a guarantee.`}),(0,R.jsxs)(`div`,{className:`finder panel`,"aria-live":`polite`,children:[r.length>0&&(0,R.jsx)(`ol`,{className:`trail`,children:r.map(([n,r],i)=>(0,R.jsx)(`li`,{children:(0,R.jsxs)(`button`,{onClick:()=>t(e.slice(0,i)),title:`Change this answer`,children:[(0,R.jsx)(`small`,{children:n}),r]})},n))}),mo(n)?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`h2`,{children:[`Try `,n.slugs.length>1?`one of these`:`this`]}),(0,R.jsx)(`p`,{children:n.why}),(0,R.jsx)(`div`,{className:`pgrid`,children:n.slugs.map(e=>{let t=Ui(e);return(0,R.jsxs)(`a`,{className:`pcard`,href:so(e),children:[(0,R.jsx)(`b`,{children:t.title}),(0,R.jsx)(`span`,{children:t.line}),(0,R.jsx)(`footer`,{children:(0,R.jsx)(`small`,{children:t.time})})]},e)})})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`h2`,{children:n.q}),(0,R.jsx)(`div`,{className:`choices`,children:n.a.map(([n],r)=>(0,R.jsxs)(`button`,{className:`btn`,onClick:()=>t([...e,r]),children:[n,(0,R.jsx)(C,{size:14})]},n))})]}),e.length>0&&(0,R.jsxs)(`button`,{className:`tool`,onClick:()=>t([]),children:[(0,R.jsx)(ut,{size:13}),`Start again`]})]}),(0,R.jsx)(`h2`,{children:`Clues in the statement`}),(0,R.jsx)(`div`,{className:`scroll`,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{children:`When you read…`}),(0,R.jsx)(`th`,{children:`Try first`})]})}),(0,R.jsx)(`tbody`,{children:to.map(([e,t])=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`td`,{children:e}),(0,R.jsx)(`td`,{children:(0,R.jsx)(`div`,{className:`chips`,children:t.map(e=>(0,R.jsx)(co,{slug:e},e))})})]},e))})]})}),(0,R.jsx)(`div`,{className:`btns`,children:(0,R.jsxs)(`a`,{className:`btn is-pop`,href:so(`drill`),children:[(0,R.jsx)(`span`,{children:`Next: train your eye with drills`}),(0,R.jsx)(C,{size:14})]})})]})}var go=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},_o=10;function vo(){let e=()=>go(ro).slice(0,_o).map(e=>({d:e,options:go([e[1],...e[2]])})),[t,n]=(0,y.useState)(e),[r,i]=(0,y.useState)(0),[a,o]=(0,y.useState)([]),[s,c]=pi(`dsa:drill-best`,0),l=t[r],u=a[r],d=t.filter((e,t)=>a[t]===e.d[1]).length,f=()=>{n(e()),i(0),o([])},p=e=>{if(u)return;let n=[...a,e];o(n);let r=t.filter((e,t)=>n[t]===e.d[1]).length;n.length===_o&&r>s&&c(r)};return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`Name the pattern`,lead:`Choosing the approach is half of an interview. You do not write code here: read, decide, check.`}),l?(0,R.jsxs)(`div`,{className:`panel drill`,children:[(0,R.jsxs)(`div`,{className:`drill__top`,children:[(0,R.jsxs)(`span`,{children:[`Question `,r+1,` of `,_o]}),(0,R.jsxs)(`span`,{children:[d,` correct`]})]}),(0,R.jsx)(Ya,{a:a.length,b:_o}),(0,R.jsx)(`p`,{className:`drill__q`,children:l.d[0]}),(0,R.jsx)(`div`,{className:`choices is-two`,children:l.options.map(e=>(0,R.jsxs)(`button`,{className:`btn ${u?e===l.d[1]?`is-right`:e===u?`is-wrong`:`is-off`:``}`,"aria-disabled":!!u,onClick:()=>p(e),children:[Ui(e).title,u&&e===l.d[1]?(0,R.jsx)(de,{size:15}):u===e?(0,R.jsx)(Pt,{size:15}):null]},e))}),(0,R.jsx)(`div`,{role:`status`,children:u&&(0,R.jsxs)(Qi,{kind:u===l.d[1]?`know`:`warn`,children:[u===l.d[1]?`Correct. `:`It is ${Ui(l.d[1]).title}. `,z(l.d[3])]})}),u&&(0,R.jsxs)(`div`,{className:`btns`,children:[(0,R.jsx)(`a`,{className:`btn`,href:so(l.d[1]),children:`Read the pattern`}),(0,R.jsxs)(`button`,{className:`btn is-pop`,autoFocus:!0,onClick:()=>i(r+1),children:[(0,R.jsx)(`span`,{children:r+1<_o?`Next question`:`See the result`}),(0,R.jsx)(C,{size:14})]})]})]}):(0,R.jsxs)(`div`,{className:`panel drill`,children:[(0,R.jsxs)(`h2`,{children:[d,` out of `,_o]}),(0,R.jsxs)(`p`,{children:[d>=9?`Excellent. Now do it under pressure with mixed practice.`:d>=6?`Good. Open the ones you missed and read "When to use it".`:`That is normal at the start. Read the patterns below, then try again.`,` Your best is `,s,`.`]}),(0,R.jsx)(`div`,{className:`chips`,children:t.filter((e,t)=>a[t]!==e.d[1]).map(e=>(0,R.jsx)(co,{slug:e.d[1]},e.d[0]))}),(0,R.jsxs)(`div`,{className:`btns`,children:[(0,R.jsxs)(`button`,{className:`btn`,onClick:f,children:[(0,R.jsx)(ut,{size:14}),`New round`]}),(0,R.jsxs)(`a`,{className:`btn is-pop`,href:so(`problems`),children:[(0,R.jsx)(`span`,{children:`Mixed practice`}),(0,R.jsx)(C,{size:14})]})]})]})]})}function yo(){let{marks:e}=Ma(),[t,n]=pi(`dsa:plan`,1),r=io[t]??io[1],i=e=>{let t=Ui(e).problems;return r===io[2]?t:t.filter(e=>e.core)};return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`Study plans`,lead:`Choose the time you have. The order matters more than the speed.`}),(0,R.jsx)(`div`,{className:`langs is-big`,role:`group`,"aria-label":`Plan length`,children:io.map((e,t)=>(0,R.jsx)(`button`,{"aria-pressed":e===r,onClick:()=>n(t),children:e.title},e.title))}),(0,R.jsx)(`p`,{children:r.who}),(0,R.jsx)(`div`,{className:`weeks`,children:r.weeks.map(([t,n])=>{let r=n.flatMap(i),a=Ga(r,e);return(0,R.jsxs)(`section`,{className:`panel`,children:[(0,R.jsxs)(`div`,{className:`weeks__head`,children:[(0,R.jsx)(`h3`,{children:t}),(0,R.jsxs)(`small`,{children:[a,`/`,r.length,` problems`]})]}),(0,R.jsx)(Ya,{a,b:r.length}),(0,R.jsx)(`div`,{className:`chips`,children:n.map(e=>(0,R.jsx)(co,{slug:e},e))})]},t)})}),(0,R.jsx)(`h2`,{children:`A good day`}),(0,R.jsxs)(`dl`,{className:`rows`,children:[(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Review first`}),(0,R.jsx)(`dd`,{children:`Solve the problems that are due, from memory. This is what makes it last.`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Learn`}),(0,R.jsx)(`dd`,{children:`Read one pattern and watch its lesson.`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Solve`}),(0,R.jsx)(`dd`,{children:`Two or three problems, with a time limit of 30 minutes each.`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Note`}),(0,R.jsx)(`dd`,{children:`One line for each: which clue should have told you?`})]}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:`Once a week`}),(0,R.jsx)(`dd`,{children:`Mixed practice with the pattern hidden, speaking aloud as in an interview.`})]})]})]})}function bo({focus:e}){let{marks:t}=Ma(),[n,r]=(0,y.useState)(``),[i,a]=(0,y.useState)(``),[o,s]=(0,y.useState)(e?`due`:`all`),[c,l]=(0,y.useState)(!1),[u,d]=pi(`dsa:hide-patterns`,!1),[f,p]=(0,y.useState)(),m=e=>{let r=t[e.id],a=n.trim().toLowerCase();return(!a||`${e.id} ${e.title} ${u?``:Ui(e.pattern).title}`.toLowerCase().includes(a))&&(!i||e.diff===i)&&(!c||e.core)&&(o===`all`||o===`todo`&&!r?.s||o===`solved`&&!!r?.s||o===`due`&&Oa(r)||o===`noted`&&!!r?.note)},h=(0,y.useMemo)(()=>{let e=Wi.filter(m);return u?e.sort((e,t)=>e.id-t.id):e},[n,i,o,c,u,t]);return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`All problems`,lead:`Every problem in one list. For mixed practice, hide the patterns and let it choose for you.`}),(0,R.jsxs)(`div`,{className:`filters`,children:[(0,R.jsx)(`input`,{type:`search`,value:n,onChange:e=>r(e.target.value),placeholder:`Name, number or pattern`,"aria-label":`Filter problems`}),(0,R.jsxs)(`select`,{value:i,onChange:e=>a(e.target.value),"aria-label":`Difficulty`,children:[(0,R.jsx)(`option`,{value:``,children:`Any difficulty`}),Object.entries(Ki).map(([e,t])=>(0,R.jsx)(`option`,{value:e,children:t},e))]}),(0,R.jsxs)(`select`,{value:o,onChange:e=>s(e.target.value),"aria-label":`Status`,children:[(0,R.jsx)(`option`,{value:`all`,children:`Any status`}),(0,R.jsx)(`option`,{value:`todo`,children:`Not solved`}),(0,R.jsx)(`option`,{value:`solved`,children:`Solved`}),(0,R.jsx)(`option`,{value:`due`,children:`Review due`}),(0,R.jsx)(`option`,{value:`noted`,children:`With my notes`})]}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:c,onChange:e=>l(e.target.checked)}),`Must do only`]}),(0,R.jsxs)(`label`,{children:[(0,R.jsx)(`input`,{type:`checkbox`,checked:u,onChange:e=>d(e.target.checked)}),`Hide patterns`]}),(0,R.jsxs)(`button`,{className:`btn`,onClick:()=>{let e=h.filter(e=>e!==f);p(e[Math.floor(Math.random()*e.length)]??f)},disabled:!h.length,children:[(0,R.jsx)(mt,{size:14}),`Pick one for me`]})]}),(0,R.jsx)(`div`,{role:`status`,children:f&&(0,R.jsxs)(`div`,{className:`picked panel`,children:[(0,R.jsx)(ke,{size:18}),(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`b`,{children:[f.id,`. `,f.title]}),(0,R.jsxs)(`span`,{children:[Ki[f.diff],`. Give it 30 minutes and decide the pattern yourself.`]})]}),(0,R.jsxs)(`a`,{className:`btn is-pop`,href:Gi(f),target:`_blank`,rel:`noreferrer`,children:[(0,R.jsx)(`span`,{children:`Open on LeetCode`}),(0,R.jsx)(je,{size:14})]})]})}),(0,R.jsxs)(`p`,{className:`count`,children:[h.length,` `,h.length===1?`problem`:`problems`,h.length>0&&`, ${Ga(h,t)} solved`]}),h.length?(0,R.jsx)(qa,{list:h,showPattern:!u}):(0,R.jsx)(`p`,{className:`empty`,children:o===`due`?`No reviews are due. Solved problems come back after 3, 7, 21 and 60 days.`:`Nothing matches these filters.`})]})}function xo(){return(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsx)(lo,{title:`In the interview`,lead:`The same solution can pass or fail depending on how you get there.`}),(0,R.jsx)(`div`,{className:`pgrid is-two`,children:oo.map(e=>(0,R.jsxs)(`section`,{className:`panel`,children:[(0,R.jsx)(`h3`,{children:e.title}),(0,R.jsx)(`ul`,{className:`dots`,children:e.items.map(e=>(0,R.jsx)(`li`,{children:e},e))})]},e.title))}),(0,R.jsx)(`h2`,{children:`What to say at each stage`}),(0,R.jsx)(`dl`,{className:`rows`,children:Qa.map(e=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:e.title}),(0,R.jsx)(`dd`,{children:e.say})]},e.title))}),(0,R.jsx)(`h2`,{children:`The patterns that matter most`}),(0,R.jsxs)(`p`,{children:[`Rated “`,qi[5],`” by our estimate. Know these without thinking.`]}),(0,R.jsx)(`div`,{className:`chips`,children:Hi.filter(e=>e.use===5).map(e=>(0,R.jsx)(co,{slug:e.slug},e.slug))})]})}function So({children:e}){let[t,n]=pi(`dsa:practice`,{}),[r,i]=pi(`dsa:lang`,`py`),a=(0,y.useMemo)(()=>({marks:t,lang:r,setLang:i,set:(e,t)=>n(n=>{let{[e]:r,...i}=n;return t.s||t.note?{...i,[e]:t}:i})}),[t,r,i,n]);return(0,R.jsx)(ja.Provider,{value:a,children:e})}var Co=[[``,`Overview`,Be],[`method`,`How to solve it`,Ke],[`finder`,`Which pattern is it?`,Te],[`drill`,`Name the pattern`,Ot],[`plan`,`Study plans`,le],[`problems`,`All problems`,Je],[`interview`,`In the interview`,et]],wo=e=>(0,R.jsx)(So,{children:(0,R.jsx)(To,{...e})});function To({sub:e,focus:t,drawer:n,setDrawer:r}){let{marks:i}=Ma(),a=Ui(e),o=a?void 0:Co.find(t=>t[0]===e)??Co[0],s=Ga(Wi,i),c=Wi.filter(e=>Oa(i[e.id])).length;return(0,y.useEffect)(()=>{document.title=`${a?.title??(o[0]?o[1]:`Practice`)} · DSA Lab`},[a,o]),(0,y.useEffect)(()=>{a&&t||window.scrollTo(0,0)},[e,a,t]),(0,R.jsxs)(`div`,{className:`body ${a?``:`is-two`}`,children:[(0,R.jsx)(Wa,{label:`Practice`,meta:`${Hi.length} patterns`,open:n,onClose:()=>r(!1),links:Co.map(([e,t,n])=>({to:`#/practice${e&&`/`+e}`,title:t,icon:(0,R.jsx)(n,{size:14}),on:o?.[0]===e,badge:e===`problems`&&c?`${c} due`:void 0})),groups:Vi.map(e=>({title:e.title,color:e.color,count:String(e.patterns.length),links:e.patterns.map(e=>{let t=Ga(e.problems,i);return{to:`#/practice/${e.slug}`,title:e.title,icon:t===e.problems.length?(0,R.jsx)(ye,{size:13,className:`tick`}):(0,R.jsx)(Me,{size:13}),on:e===a,badge:t?`${t}/${e.problems.length}`:void 0}})})),foot:(0,R.jsxs)(`div`,{className:`card progress`,children:[(0,R.jsxs)(`div`,{className:`progress__head`,children:[(0,R.jsx)(`span`,{className:`eyebrow`,children:`Solved`}),(0,R.jsxs)(`span`,{className:`progress__pct`,children:[s,` / `,Wi.length]})]}),(0,R.jsx)(Ya,{a:s,b:Wi.length})]})}),a?(0,R.jsx)(Za,{p:a,focus:t},a.slug):(0,R.jsx)(`main`,{className:`sheet is-scroll`,children:o[0]===`method`?(0,R.jsx)(po,{}):o[0]===`finder`?(0,R.jsx)(ho,{}):o[0]===`drill`?(0,R.jsx)(vo,{}):o[0]===`plan`?(0,R.jsx)(yo,{}):o[0]===`problems`?(0,R.jsx)(bo,{focus:t}):o[0]===`interview`?(0,R.jsx)(xo,{}):(0,R.jsx)(uo,{})},e)]})}var Eo={head:[`Largest n`,`You can afford`,`Usually means`],rows:[[`≤ 10`,`O(n!)`,`All permutations`],[`≤ 20`,`O(2ⁿ · n)`,`All subsets, bitmask DP`],[`≤ 100`,`O(n⁴)`,`Four nested loops`],[`≤ 500`,`O(n³)`,`Interval DP, Floyd-Warshall`],[`≤ 5,000`,`O(n²)`,`Every pair, 2D DP`],[`≤ 10⁶`,`O(n log n) or O(n)`,`Sort, heap, window, hash map`],[`≤ 10⁸`,`O(n)`,`One simple pass`],[`> 10⁸`,`O(√n), O(log n), O(1)`,`Binary search, a formula`]],note:`A rough guide: about 10⁸ simple steps per second in C++ or Java. Python is often 10 to 50 times slower.`},Do={head:[`Structure`,`Read`,`Search`,`Insert`,`Delete`,`Remember`],rows:[[`Array`,`O(1)`,`O(n)`,`O(n)`,`O(n)`,`Adding at the end is O(1) on average`],[`Sorted array`,`O(1)`,`O(log n)`,`O(n)`,`O(n)`,`Binary search`],[`Linked list`,`O(n)`,`O(n)`,`O(1)*`,`O(1)*`,`*Once you hold the node (for delete, the one before it)`],[`Stack, queue`,`–`,`–`,`O(1)`,`O(1)`,`Only the ends`],[`Hash map`,`–`,`O(1) avg`,`O(1) avg`,`O(1) avg`,`No order; worst case O(n)`],[`Heap`,`top O(1)`,`O(n)`,`O(log n)`,`top O(log n)`,`Building from n items is O(n)`],[`Balanced tree`,`–`,`O(log n)`,`O(log n)`,`O(log n)`,`Keeps order: next, previous, range`],[`Trie`,`–`,`O(L)`,`O(L)`,`O(L)`,`L is the word length`],[`Union-find`,`–`,`~O(1)`,`~O(1)`,`–`,`Cannot split groups`],[`Fenwick, segment tree`,`–`,`range O(log n)`,`update O(log n)`,`–`,`Changing data`]]},Oo={head:[`Sort`,`Average`,`Worst`,`Memory`,`Stable`,`Use when`],rows:[[`Insertion`,`O(n²)`,`O(n²)`,`O(1)`,`Yes`,`Tiny or nearly sorted`],[`Merge`,`O(n log n)`,`O(n log n)`,`O(n)`,`Yes`,`Linked lists, stability`],[`Quick`,`O(n log n)`,`O(n²)`,`O(log n)`,`No`,`General use, random pivot`],[`Heap`,`O(n log n)`,`O(n log n)`,`O(1)`,`No`,`Guaranteed and in place`],[`Counting`,`O(n + k)`,`O(n + k)`,`O(n + k)`,`Yes`,`Small range k of integers`],[`Radix`,`O(d(n + b))`,`O(d(n + b))`,`O(n + b)`,`Yes`,`d digits in base b`]],note:`Stable means equal items keep their original order.`},ko={head:[`You need`,`Use`,`Cost`],rows:[[`Fewest steps, equal costs`,`BFS`,`O(V + E)`],[`Costs are 0 or 1`,`0-1 BFS with a deque`,`O(V + E)`],[`Cheapest, costs ≥ 0`,`Dijkstra`,`O(E log V)`],[`Negative costs, or at most k edges`,`Bellman-Ford`,`O(V · E), O(k · E)`],[`Cheapest between all pairs`,`Floyd-Warshall`,`O(V³)`],[`Order with dependencies`,`Topological sort`,`O(V + E)`],[`Cycle, directed`,`Topological sort or 3-colour DFS`,`O(V + E)`],[`Cycle, undirected`,`Union-find or DFS with parent`,`~O(V + E)`],[`Groups`,`DFS, BFS or union-find`,`O(V + E)`],[`Connect all, cheapest`,`Kruskal or Prim`,`O(E log V)`],[`Two sides`,`Two-colour BFS or DFS`,`O(V + E)`]]},Ao={head:[`Type`,`State`,`Typical step`],rows:[[`Line`,`dp[i]`,`max(dp[i−1], dp[i−2] + x)`],[`Grid`,`dp[r][c]`,`cell + min(above, left)`],[`0/1 knapsack`,`dp[cap], cap goes down`,`max(dp[c], dp[c−w] + v)`],[`Unbounded`,`dp[cap], cap goes up`,`min(dp[c], dp[c−coin] + 1)`],[`Two strings`,`dp[i][j]`,`match: diagonal. Otherwise: best of the sides`],[`Increasing`,`tails[len]`,`binary search the place of x`],[`States`,`hold, cash, …`,`best of the arrows coming in`],[`Range`,`dp[l][r], short first`,`best split k inside the range`],[`Tree`,`(skip, take)`,`combine the children`],[`Bitmask`,`dp[mask]`,`add one unused item`]]},jo=[[`Arrays`,[`Empty, one item, two items`,`All equal, already sorted, reversed`,`Negative numbers and zero`,`Very large sums (overflow)`]],[`Strings`,[`Empty, one letter`,`Spaces, capitals, digits, symbols`,`All the same letter`]],[`Linked lists`,[`Empty, one node`,`Change at the head or tail`,`A loop`,`Odd and even length`]],[`Trees`,[`Empty, one node`,`A long chain with one side only`,`Negative values`,`Equal values`]],[`Graphs`,[`Not connected`,`Cycles, self-loops, double edges`,`Start equals end`,`A node without edges`]],[`Numbers`,[`0, 1 and negatives`,`The smallest and largest int`,`Division and remainder of negatives`]]],Mo=[[`1 + 2 + … + n`,`n(n + 1) / 2`],[`Subarrays of n items`,`n(n + 1) / 2`],[`Subsets of n items`,`2ⁿ`],[`Orders of n items`,`n!`],[`Choose k from n`,`n! / (k!(n − k)!)`],[`1 + 2 + 4 + … + 2ᵏ`,`2ᵏ⁺¹ − 1`],[`Height of a balanced tree`,`about log₂ n`],[`n + n/2 + n/4 + …`,`less than 2n`],[`n/1 + n/2 + … + n/n`,`about n ln n`],[`log₂ of a million`,`about 20`],[`Largest 32-bit int`,`2,147,483,647`],[`Children of i in a heap`,`2i + 1 and 2i + 2`]],No=[[`Read bit i`,`x >> i & 1`],[`Set bit i`,`x | (1 << i)`],[`Clear bit i`,`x & ~(1 << i)`],[`Flip bit i`,`x ^ (1 << i)`],[`Drop the lowest 1`,`x & (x - 1)`],[`Keep the lowest 1`,`x & -x`],[`Is a power of two`,`x > 0 && (x & (x - 1)) == 0`],[`All n bits on`,`(1 << n) - 1`]],Po=[`Dynamic array`,`Hash map`,`Count items`,`Set`,`Stack`,`Queue`,`Min-heap`,`Max-heap`,`Sort by a key`,`Sorted map`,`First index ≥ x`,`Characters`,`Build a string`,`Infinity`,`Watch out`],Fo={py:[`a = []; a.append(x); a.pop()`,`d = {}; d.get(k, 0)`,`Counter(a).most_common(k)`,`s = set(); s.add(x); x in s`,`st = []; st.append(x); st.pop()`,`q = deque(); q.append(x); q.popleft()`,`heapq.heappush(h, x); heapq.heappop(h)`,`heapq.heappush(h, -x); -heapq.heappop(h)`,`a.sort(key=lambda p: (p[0], -p[1]))`,`not built in; bisect.insort(a, x) is O(n)`,`bisect_left(a, x)`,`ord(c) - ord('a'); chr(i + 97)`,`parts.append(s); ''.join(parts)`,`float('inf')`,`recursion limit is 1000: sys.setrecursionlimit(10**6)`],java:[`List<Integer> a = new ArrayList<>(); a.add(x)`,`Map<K,V> m = new HashMap<>(); m.getOrDefault(k, 0)`,`m.merge(x, 1, Integer::sum)`,`Set<Integer> s = new HashSet<>(); s.add(x)`,`Deque<Integer> st = new ArrayDeque<>(); push, pop, peek`,`Queue<Integer> q = new ArrayDeque<>(); offer, poll`,`PriorityQueue<Integer> h = new PriorityQueue<>()`,`new PriorityQueue<>(Collections.reverseOrder())`,`Arrays.sort(a, (p, q) -> Integer.compare(p[0], q[0]))`,`TreeMap: floorKey, ceilingKey, firstKey`,`no exact built-in: write lowerBound`,`s.charAt(i) - 'a'; (char) (i + 'a')`,`StringBuilder sb; sb.append(c); sb.toString()`,`Integer.MAX_VALUE (do not add to it)`,`compare Integer objects with equals(), not ==`],cpp:[`vector<int> a; a.push_back(x); a.pop_back()`,`unordered_map<K,V> m; m.count(k)`,`m[x]++`,`unordered_set<int> s; s.insert(x); s.count(x)`,`stack<int> st; push, top, pop`,`queue<int> q; push, front, pop`,`priority_queue<int, vector<int>, greater<int>> h`,`priority_queue<int> h`,`sort(a.begin(), a.end(), [](auto& p, auto& q) { return p[0] < q[0]; })`,`map<K,V>: lower_bound, begin, rbegin`,`lower_bound(a.begin(), a.end(), x) - a.begin()`,`s[i] - 'a'; char(i + 'a')`,`s += c; s.substr(start, length)`,`INT_MAX, LLONG_MAX (do not add to them)`,`cast size() to int before subtracting`]},Io=({t:e})=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`div`,{className:`scroll`,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsx)(`tr`,{children:e.head.map(e=>(0,R.jsx)(`th`,{children:e},e))})}),(0,R.jsx)(`tbody`,{children:e.rows.map(e=>(0,R.jsx)(`tr`,{children:e.map((e,t)=>t?(0,R.jsx)(`td`,{children:e},t):(0,R.jsx)(`th`,{scope:`row`,children:e},t))},e[0]))})]})}),e.note&&(0,R.jsx)(`p`,{children:e.note})]}),Lo=({l:e,code:t})=>(0,R.jsx)(`dl`,{className:`rows`,children:e.map(([e,n])=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:e}),(0,R.jsx)(`dd`,{children:t?(0,R.jsx)(`code`,{children:n}):n})]},e))}),Ro=[[`budget`,`Input size to speed`,(0,R.jsx)(Io,{t:Eo})],[`structures`,`Data structures`,(0,R.jsx)(Io,{t:Do})],[`sorting`,`Sorting`,(0,R.jsx)(Io,{t:Oo})],[`graphs`,`Which graph algorithm?`,(0,R.jsx)(Io,{t:ko})],[`dp`,`Dynamic programming`,(0,R.jsx)(Io,{t:Ao})],[`language`,`Language quick reference`,(0,R.jsx)(()=>{let{lang:e}=Ma();return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Ha,{}),(0,R.jsx)(`dl`,{className:`rows`,children:Po.map((t,n)=>(0,R.jsxs)(`div`,{children:[(0,R.jsx)(`dt`,{children:t}),(0,R.jsx)(`dd`,{children:(0,R.jsx)(`code`,{children:Fo[e][n]})})]},t))}),(0,R.jsxs)(`p`,{className:`fine`,children:[`Showing `,Na.find(t=>t[0]===e)[1],`. Your choice is also used for the code templates.`]})]})},{})],[`edges`,`Edge cases to test`,(0,R.jsx)(`div`,{className:`pgrid`,children:jo.map(([e,t])=>(0,R.jsxs)(`section`,{className:`panel`,children:[(0,R.jsx)(`h3`,{children:e}),(0,R.jsx)(`ul`,{className:`dots`,children:t.map(e=>(0,R.jsx)(`li`,{children:e},e))})]},e))})],[`bits`,`Bit tricks`,(0,R.jsx)(Lo,{l:No,code:!0})],[`facts`,`Numbers worth knowing`,(0,R.jsx)(Lo,{l:Mo})],[`patterns`,`Every pattern in one line`,(0,R.jsx)(()=>(0,R.jsx)(`div`,{className:`scroll`,children:(0,R.jsxs)(`table`,{children:[(0,R.jsx)(`thead`,{children:(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{children:`Pattern`}),(0,R.jsx)(`th`,{children:`In one line`}),(0,R.jsx)(`th`,{children:`First sign`}),(0,R.jsx)(`th`,{children:`Time`}),(0,R.jsx)(`th`,{children:`Interviews`})]})}),(0,R.jsx)(`tbody`,{children:Hi.map(e=>(0,R.jsxs)(`tr`,{children:[(0,R.jsx)(`th`,{scope:`row`,children:(0,R.jsx)(`a`,{className:`lnk`,href:`#/practice/${e.slug}`,children:e.title})}),(0,R.jsx)(`td`,{children:e.line}),(0,R.jsx)(`td`,{children:e.when[0]}),(0,R.jsx)(`td`,{children:e.time}),(0,R.jsx)(`td`,{children:(0,R.jsx)(Ja,{n:e.use})})]},e.slug))})]})}),{})]];function zo({sub:e,drawer:t,setDrawer:n}){return(0,y.useEffect)(()=>{document.title=`Cheatsheets · DSA Lab`},[]),(0,y.useEffect)(()=>{document.getElementById(`sheet-${e||Ro[0][0]}`)?.scrollIntoView(e?{block:`start`}:{block:`end`})},[e]),(0,R.jsx)(So,{children:(0,R.jsxs)(`div`,{className:`body is-two`,children:[(0,R.jsx)(Wa,{label:`Cheatsheets`,meta:`${Ro.length} sheets`,open:t,onClose:()=>n(!1),links:Ro.map(([t,n])=>({to:`#/cheatsheets/${t}`,title:n,icon:(0,R.jsx)(Me,{size:13}),on:e===t}))}),(0,R.jsx)(`main`,{className:`sheet is-scroll`,children:(0,R.jsxs)(`article`,{className:`doc is-wide`,children:[(0,R.jsxs)(`div`,{className:`doc__top`,children:[(0,R.jsx)(`h1`,{children:`Cheatsheets`}),(0,R.jsxs)(`button`,{className:`tool`,onClick:()=>print(),children:[(0,R.jsx)(ct,{size:13}),(0,R.jsx)(`span`,{children:`Print`})]})]}),(0,R.jsx)(`p`,{className:`doc__lead`,children:`The facts to have in your head before an interview.`}),Ro.map(([e,t,n])=>(0,R.jsxs)(`section`,{id:`sheet-${e}`,children:[(0,R.jsx)(`h2`,{children:t}),n]},e))]})})]})})}var Bo=()=>(0,R.jsx)(`svg`,{viewBox:`0 0 32 32`,width:28,height:28,"aria-hidden":!0,children:(0,R.jsxs)(`g`,{stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,R.jsx)(`path`,{d:`M13 3v8.200L4.900 25.300A2.600 2.600 0 0 0 7.200 29.200h17.600a2.600 2.600 0 0 0 2.300-3.900L19 11.200V3`,fill:`var(--accent)`}),(0,R.jsx)(`path`,{d:`M10.800 3h10.400`,fill:`none`}),(0,R.jsx)(`path`,{d:`M16 15.500l-4.800 8M16 15.500l4.800 8`,fill:`none`}),(0,R.jsx)(`circle`,{cx:`16`,cy:`15.300`,r:`2.700`,fill:`#f6c65b`}),(0,R.jsx)(`circle`,{cx:`11`,cy:`23.700`,r:`2.700`,fill:`#f08a7b`}),(0,R.jsx)(`circle`,{cx:`21`,cy:`23.700`,r:`2.700`,fill:`#8ccf8a`})]})});function U(){let{page:e,at:t,step:n,sub:r,focus:i}=fi(),[a,o]=(0,y.useState)(document.documentElement.dataset.theme??`light`),[s,c]=(0,y.useState)(!1),[l,u]=(0,y.useState)(!1),[d,f]=pi(`dsa:last`,ui(ci[0].lesson.slug));(0,y.useEffect)(()=>{e===`learn`&&f(ui(ci[t].lesson.slug,n+1))},[e,t,n,f]),(0,y.useEffect)(()=>{document.documentElement.dataset.theme=a;try{localStorage.setItem(`dsa:theme`,a)}catch{}},[a]),(0,y.useEffect)(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`?(e.preventDefault(),c(!0)):s||e.metaKey||e.ctrlKey||e.altKey||e.target.matches(`input, textarea`)||(e.key===`/`?(e.preventDefault(),c(!0)):e.key===`Escape`&&u(!1))};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[s]);let p=[[`learn`,`Learn`,ae,d],[`practice`,`Practice`,ke,`#/practice`],[`cheatsheets`,`Cheatsheets`,We,`#/cheatsheets`]];return(0,R.jsxs)(`div`,{className:`window`,children:[(0,R.jsxs)(`header`,{className:`topbar`,children:[(0,R.jsx)(`button`,{className:`menu-btn`,onClick:()=>u(!0),"aria-label":`Open the menu`,children:(0,R.jsx)(Qe,{size:18})}),(0,R.jsxs)(`a`,{className:`brand`,href:ui(ci[0].lesson.slug),"aria-label":`DSA Lab, home`,children:[(0,R.jsx)(Bo,{}),(0,R.jsxs)(`span`,{children:[`dsa-`,(0,R.jsx)(`em`,{children:`lab`})]})]}),(0,R.jsx)(`nav`,{className:`nav`,"aria-label":`Sections`,children:p.map(([t,n,r,i])=>(0,R.jsxs)(`a`,{href:i,className:`nav__item ${e===t?`is-on`:``}`,"aria-current":e===t?`page`:void 0,children:[(0,R.jsx)(r,{size:15}),n]},t))}),(0,R.jsxs)(`button`,{className:`search`,onClick:()=>c(!0),"aria-label":`Search lessons, patterns and problems`,children:[(0,R.jsx)(ft,{size:14}),(0,R.jsx)(`span`,{children:`Search everything…`}),(0,R.jsx)(`kbd`,{className:`key`,children:`⌘K`})]}),(0,R.jsx)(`button`,{className:`theme-btn`,onClick:()=>o(a===`dark`?`light`:`dark`),"aria-label":`Switch to ${a===`dark`?`light`:`dark`} theme`,children:a===`dark`?(0,R.jsx)(Et,{size:15}):(0,R.jsx)(nt,{size:15})})]}),e===`learn`?(0,R.jsx)(ba,{at:t,step:n,quiet:s,drawer:l,setDrawer:u}):e===`practice`?(0,R.jsx)(wo,{sub:r,focus:i,drawer:l,setDrawer:u}):(0,R.jsx)(zo,{sub:r,drawer:l,setDrawer:u}),s&&(0,R.jsx)(ra,{onClose:()=>c(!1)})]})}(0,Ft.createRoot)(document.getElementById(`root`)).render((0,R.jsx)(y.StrictMode,{children:(0,R.jsx)(U,{})}));