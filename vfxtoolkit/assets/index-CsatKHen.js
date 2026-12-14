(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Wu={exports:{}},Ko={},ju={exports:{}},yt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pm;function t_(){if(pm)return yt;pm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function x(z){return z===null||typeof z!="object"?null:(z=g&&z[g]||z["@@iterator"],typeof z=="function"?z:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,b={};function S(z,V,ge){this.props=z,this.context=V,this.refs=b,this.updater=ge||y}S.prototype.isReactComponent={},S.prototype.setState=function(z,V){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,V,"setState")},S.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function _(){}_.prototype=S.prototype;function P(z,V,ge){this.props=z,this.context=V,this.refs=b,this.updater=ge||y}var R=P.prototype=new _;R.constructor=P,M(R,S.prototype),R.isPureReactComponent=!0;var w=Array.isArray,O=Object.prototype.hasOwnProperty,N={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function D(z,V,ge){var te,fe={},Te=null,ve=null;if(V!=null)for(te in V.ref!==void 0&&(ve=V.ref),V.key!==void 0&&(Te=""+V.key),V)O.call(V,te)&&!I.hasOwnProperty(te)&&(fe[te]=V[te]);var Le=arguments.length-2;if(Le===1)fe.children=ge;else if(1<Le){for(var Be=Array(Le),Ke=0;Ke<Le;Ke++)Be[Ke]=arguments[Ke+2];fe.children=Be}if(z&&z.defaultProps)for(te in Le=z.defaultProps,Le)fe[te]===void 0&&(fe[te]=Le[te]);return{$$typeof:s,type:z,key:Te,ref:ve,props:fe,_owner:N.current}}function T(z,V){return{$$typeof:s,type:z.type,key:V,ref:z.ref,props:z.props,_owner:z._owner}}function E(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function U(z){var V={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ge){return V[ge]})}var Y=/\/+/g;function H(z,V){return typeof z=="object"&&z!==null&&z.key!=null?U(""+z.key):V.toString(36)}function j(z,V,ge,te,fe){var Te=typeof z;(Te==="undefined"||Te==="boolean")&&(z=null);var ve=!1;if(z===null)ve=!0;else switch(Te){case"string":case"number":ve=!0;break;case"object":switch(z.$$typeof){case s:case e:ve=!0}}if(ve)return ve=z,fe=fe(ve),z=te===""?"."+H(ve,0):te,w(fe)?(ge="",z!=null&&(ge=z.replace(Y,"$&/")+"/"),j(fe,V,ge,"",function(Ke){return Ke})):fe!=null&&(E(fe)&&(fe=T(fe,ge+(!fe.key||ve&&ve.key===fe.key?"":(""+fe.key).replace(Y,"$&/")+"/")+z)),V.push(fe)),1;if(ve=0,te=te===""?".":te+":",w(z))for(var Le=0;Le<z.length;Le++){Te=z[Le];var Be=te+H(Te,Le);ve+=j(Te,V,ge,Be,fe)}else if(Be=x(z),typeof Be=="function")for(z=Be.call(z),Le=0;!(Te=z.next()).done;)Te=Te.value,Be=te+H(Te,Le++),ve+=j(Te,V,ge,Be,fe);else if(Te==="object")throw V=String(z),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.");return ve}function Q(z,V,ge){if(z==null)return z;var te=[],fe=0;return j(z,te,"","",function(Te){return V.call(ge,Te,fe++)}),te}function $(z){if(z._status===-1){var V=z._result;V=V(),V.then(function(ge){(z._status===0||z._status===-1)&&(z._status=1,z._result=ge)},function(ge){(z._status===0||z._status===-1)&&(z._status=2,z._result=ge)}),z._status===-1&&(z._status=0,z._result=V)}if(z._status===1)return z._result.default;throw z._result}var se={current:null},G={transition:null},re={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:G,ReactCurrentOwner:N};function ne(){throw Error("act(...) is not supported in production builds of React.")}return yt.Children={map:Q,forEach:function(z,V,ge){Q(z,function(){V.apply(this,arguments)},ge)},count:function(z){var V=0;return Q(z,function(){V++}),V},toArray:function(z){return Q(z,function(V){return V})||[]},only:function(z){if(!E(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},yt.Component=S,yt.Fragment=t,yt.Profiler=o,yt.PureComponent=P,yt.StrictMode=r,yt.Suspense=f,yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=re,yt.act=ne,yt.cloneElement=function(z,V,ge){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var te=M({},z.props),fe=z.key,Te=z.ref,ve=z._owner;if(V!=null){if(V.ref!==void 0&&(Te=V.ref,ve=N.current),V.key!==void 0&&(fe=""+V.key),z.type&&z.type.defaultProps)var Le=z.type.defaultProps;for(Be in V)O.call(V,Be)&&!I.hasOwnProperty(Be)&&(te[Be]=V[Be]===void 0&&Le!==void 0?Le[Be]:V[Be])}var Be=arguments.length-2;if(Be===1)te.children=ge;else if(1<Be){Le=Array(Be);for(var Ke=0;Ke<Be;Ke++)Le[Ke]=arguments[Ke+2];te.children=Le}return{$$typeof:s,type:z.type,key:fe,ref:Te,props:te,_owner:ve}},yt.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},yt.createElement=D,yt.createFactory=function(z){var V=D.bind(null,z);return V.type=z,V},yt.createRef=function(){return{current:null}},yt.forwardRef=function(z){return{$$typeof:h,render:z}},yt.isValidElement=E,yt.lazy=function(z){return{$$typeof:m,_payload:{_status:-1,_result:z},_init:$}},yt.memo=function(z,V){return{$$typeof:d,type:z,compare:V===void 0?null:V}},yt.startTransition=function(z){var V=G.transition;G.transition={};try{z()}finally{G.transition=V}},yt.unstable_act=ne,yt.useCallback=function(z,V){return se.current.useCallback(z,V)},yt.useContext=function(z){return se.current.useContext(z)},yt.useDebugValue=function(){},yt.useDeferredValue=function(z){return se.current.useDeferredValue(z)},yt.useEffect=function(z,V){return se.current.useEffect(z,V)},yt.useId=function(){return se.current.useId()},yt.useImperativeHandle=function(z,V,ge){return se.current.useImperativeHandle(z,V,ge)},yt.useInsertionEffect=function(z,V){return se.current.useInsertionEffect(z,V)},yt.useLayoutEffect=function(z,V){return se.current.useLayoutEffect(z,V)},yt.useMemo=function(z,V){return se.current.useMemo(z,V)},yt.useReducer=function(z,V,ge){return se.current.useReducer(z,V,ge)},yt.useRef=function(z){return se.current.useRef(z)},yt.useState=function(z){return se.current.useState(z)},yt.useSyncExternalStore=function(z,V,ge){return se.current.useSyncExternalStore(z,V,ge)},yt.useTransition=function(){return se.current.useTransition()},yt.version="18.3.1",yt}var mm;function Sf(){return mm||(mm=1,ju.exports=t_()),ju.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gm;function n_(){if(gm)return Ko;gm=1;var s=Sf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(h,f,d){var m,g={},x=null,y=null;d!==void 0&&(x=""+d),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(y=f.ref);for(m in f)r.call(f,m)&&!l.hasOwnProperty(m)&&(g[m]=f[m]);if(h&&h.defaultProps)for(m in f=h.defaultProps,f)g[m]===void 0&&(g[m]=f[m]);return{$$typeof:e,type:h,key:x,ref:y,props:g,_owner:o.current}}return Ko.Fragment=t,Ko.jsx=c,Ko.jsxs=c,Ko}var vm;function i_(){return vm||(vm=1,Wu.exports=n_()),Wu.exports}var W=i_(),mt=Sf(),Al={},Xu={exports:{}},Hn={},Yu={exports:{}},qu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function r_(){return _m||(_m=1,(function(s){function e(G,re){var ne=G.length;G.push(re);e:for(;0<ne;){var z=ne-1>>>1,V=G[z];if(0<o(V,re))G[z]=re,G[ne]=V,ne=z;else break e}}function t(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var re=G[0],ne=G.pop();if(ne!==re){G[0]=ne;e:for(var z=0,V=G.length,ge=V>>>1;z<ge;){var te=2*(z+1)-1,fe=G[te],Te=te+1,ve=G[Te];if(0>o(fe,ne))Te<V&&0>o(ve,fe)?(G[z]=ve,G[Te]=ne,z=Te):(G[z]=fe,G[te]=ne,z=te);else if(Te<V&&0>o(ve,ne))G[z]=ve,G[Te]=ne,z=Te;else break e}}return re}function o(G,re){var ne=G.sortIndex-re.sortIndex;return ne!==0?ne:G.id-re.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,h=c.now();s.unstable_now=function(){return c.now()-h}}var f=[],d=[],m=1,g=null,x=3,y=!1,M=!1,b=!1,S=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(G){for(var re=t(d);re!==null;){if(re.callback===null)r(d);else if(re.startTime<=G)r(d),re.sortIndex=re.expirationTime,e(f,re);else break;re=t(d)}}function w(G){if(b=!1,R(G),!M)if(t(f)!==null)M=!0,$(O);else{var re=t(d);re!==null&&se(w,re.startTime-G)}}function O(G,re){M=!1,b&&(b=!1,_(D),D=-1),y=!0;var ne=x;try{for(R(re),g=t(f);g!==null&&(!(g.expirationTime>re)||G&&!U());){var z=g.callback;if(typeof z=="function"){g.callback=null,x=g.priorityLevel;var V=z(g.expirationTime<=re);re=s.unstable_now(),typeof V=="function"?g.callback=V:g===t(f)&&r(f),R(re)}else r(f);g=t(f)}if(g!==null)var ge=!0;else{var te=t(d);te!==null&&se(w,te.startTime-re),ge=!1}return ge}finally{g=null,x=ne,y=!1}}var N=!1,I=null,D=-1,T=5,E=-1;function U(){return!(s.unstable_now()-E<T)}function Y(){if(I!==null){var G=s.unstable_now();E=G;var re=!0;try{re=I(!0,G)}finally{re?H():(N=!1,I=null)}}else N=!1}var H;if(typeof P=="function")H=function(){P(Y)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,Q=j.port2;j.port1.onmessage=Y,H=function(){Q.postMessage(null)}}else H=function(){S(Y,0)};function $(G){I=G,N||(N=!0,H())}function se(G,re){D=S(function(){G(s.unstable_now())},re)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(G){G.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,$(O))},s.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<G?Math.floor(1e3/G):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(G){switch(x){case 1:case 2:case 3:var re=3;break;default:re=x}var ne=x;x=re;try{return G()}finally{x=ne}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(G,re){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var ne=x;x=G;try{return re()}finally{x=ne}},s.unstable_scheduleCallback=function(G,re,ne){var z=s.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?z+ne:z):ne=z,G){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=ne+V,G={id:m++,callback:re,priorityLevel:G,startTime:ne,expirationTime:V,sortIndex:-1},ne>z?(G.sortIndex=ne,e(d,G),t(f)===null&&G===t(d)&&(b?(_(D),D=-1):b=!0,se(w,ne-z))):(G.sortIndex=V,e(f,G),M||y||(M=!0,$(O))),G},s.unstable_shouldYield=U,s.unstable_wrapCallback=function(G){var re=x;return function(){var ne=x;x=re;try{return G.apply(this,arguments)}finally{x=ne}}}})(qu)),qu}var xm;function s_(){return xm||(xm=1,Yu.exports=r_()),Yu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function o_(){if(ym)return Hn;ym=1;var s=Sf(),e=s_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function x(n){return f.call(g,n)?!0:f.call(m,n)?!1:d.test(n)?g[n]=!0:(m[n]=!0,!1)}function y(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,u){if(i===null||typeof i>"u"||y(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,u,p,v,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,P);S[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,P);S[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,P);S[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,i,a,u){var p=S.hasOwnProperty(i)?S[i]:null;(p!==null?p.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,u)&&(a=null),u||p===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,u=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var w=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),N=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),T=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),U=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),j=Symbol.for("react.suspense_list"),Q=Symbol.for("react.memo"),$=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),G=Symbol.iterator;function re(n){return n===null||typeof n!="object"?null:(n=G&&n[G]||n["@@iterator"],typeof n=="function"?n:null)}var ne=Object.assign,z;function V(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var ge=!1;function te(n,i){if(!n||ge)return"";ge=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(le){var u=le}Reflect.construct(n,[],i)}else{try{i.call()}catch(le){u=le}n.call(i.prototype)}else{try{throw Error()}catch(le){u=le}n()}}catch(le){if(le&&u&&typeof le.stack=="string"){for(var p=le.stack.split(`
`),v=u.stack.split(`
`),A=p.length-1,B=v.length-1;1<=A&&0<=B&&p[A]!==v[B];)B--;for(;1<=A&&0<=B;A--,B--)if(p[A]!==v[B]){if(A!==1||B!==1)do if(A--,B--,0>B||p[A]!==v[B]){var X=`
`+p[A].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=A&&0<=B);break}}}finally{ge=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?V(n):""}function fe(n){switch(n.tag){case 5:return V(n.type);case 16:return V("Lazy");case 13:return V("Suspense");case 19:return V("SuspenseList");case 0:case 2:case 15:return n=te(n.type,!1),n;case 11:return n=te(n.type.render,!1),n;case 1:return n=te(n.type,!0),n;default:return""}}function Te(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case N:return"Portal";case T:return"Profiler";case D:return"StrictMode";case H:return"Suspense";case j:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case U:return(n.displayName||"Context")+".Consumer";case E:return(n._context.displayName||"Context")+".Provider";case Y:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Q:return i=n.displayName||null,i!==null?i:Te(n.type)||"Memo";case $:i=n._payload,n=n._init;try{return Te(n(i))}catch{}}return null}function ve(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(i);case 8:return i===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Le(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(n){var i=Be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(A){u=""+A,v.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(A){u=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function _t(n){n._valueTracker||(n._valueTracker=Ke(n))}function _e(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=Be(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Re(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function k(n,i){var a=i.checked;return ne({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Je(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=Le(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ee(n,i){i=i.checked,i!=null&&R(n,"checked",i,!1)}function He(n,i){Ee(n,i);var a=Le(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?nt(n,i.type,a):i.hasOwnProperty("defaultValue")&&nt(n,i.type,Le(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Pe(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function nt(n,i,a){(i!=="number"||Re(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ue=Array.isArray;function F(n,i,a,u){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&u&&(n[a].defaultSelected=!0)}else{for(a=""+Le(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ne({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function oe(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ue(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Le(a)}}function de(n,i){var a=Le(i.value),u=Le(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $e(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var De,Ve=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(De=De||document.createElement("div"),De.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=De.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function pt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xe=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){Xe.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),we[i]=we[n]})});function it(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||we.hasOwnProperty(n)&&we[n]?(""+i).trim():i+"px"}function ot(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,p=it(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,p):n[a]=p}}var Ye=ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xt(n,i){if(i){if(Ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ut(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dt=null;function J(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,he=null,me=null;function ke(n){if(n=Fo(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Va(i),Ne(n.stateNode,n.type,i))}}function Oe(n){he?me?me.push(n):me=[n]:he=n}function ht(){if(he){var n=he,i=me;if(me=he=null,ke(n),i)for(n=0;n<i.length;n++)ke(i[n])}}function kt(n,i){return n(i)}function en(){}var bt=!1;function Un(n,i,a){if(bt)return n(i,a);bt=!0;try{return kt(n,i,a)}finally{bt=!1,(he!==null||me!==null)&&(en(),ht())}}function bn(n,i){var a=n.stateNode;if(a===null)return null;var u=Va(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var vs=!1;if(h)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){vs=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{vs=!1}function Li(n,i,a,u,p,v,A,B,X){var le=Array.prototype.slice.call(arguments,3);try{i.apply(a,le)}catch(Se){this.onError(Se)}}var Di=!1,kr=null,zr=!1,nr=null,Sa={onError:function(n){Di=!0,kr=n}};function _s(n,i,a,u,p,v,A,B,X){Di=!1,kr=null,Li.apply(Sa,arguments)}function Ma(n,i,a,u,p,v,A,B,X){if(_s.apply(this,arguments),Di){if(Di){var le=kr;Di=!1,kr=null}else throw Error(t(198));zr||(zr=!0,nr=le)}}function Mi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ea(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function wa(n){if(Mi(n)!==n)throw Error(t(188))}function dc(n){var i=n.alternate;if(!i){if(i=Mi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var p=a.return;if(p===null)break;var v=p.alternate;if(v===null){if(u=p.return,u!==null){a=u;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===a)return wa(p),n;if(v===u)return wa(p),i;v=v.sibling}throw Error(t(188))}if(a.return!==u.return)a=p,u=v;else{for(var A=!1,B=p.child;B;){if(B===a){A=!0,a=p,u=v;break}if(B===u){A=!0,u=p,a=v;break}B=B.sibling}if(!A){for(B=v.child;B;){if(B===a){A=!0,a=v,u=p;break}if(B===u){A=!0,u=v,a=p;break}B=B.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function Ta(n){return n=dc(n),n!==null?ba(n):null}function ba(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ba(n);if(i!==null)return i;n=n.sibling}return null}var L=e.unstable_scheduleCallback,ee=e.unstable_cancelCallback,ce=e.unstable_shouldYield,ue=e.unstable_requestPaint,Z=e.unstable_now,be=e.unstable_getCurrentPriorityLevel,Ie=e.unstable_ImmediatePriority,Ge=e.unstable_UserBlockingPriority,We=e.unstable_NormalPriority,at=e.unstable_LowPriority,lt=e.unstable_IdlePriority,et=null,ft=null;function Rt(n){if(ft&&typeof ft.onCommitFiberRoot=="function")try{ft.onCommitFiberRoot(et,n,void 0,(n.current.flags&128)===128)}catch{}}var Ct=Math.clz32?Math.clz32:tt,Ht=Math.log,Tt=Math.LN2;function tt(n){return n>>>=0,n===0?32:31-(Ht(n)/Tt|0)|0}var Yt=64,wt=4194304;function hn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ci(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,p=n.suspendedLanes,v=n.pingedLanes,A=a&268435455;if(A!==0){var B=A&~p;B!==0?u=hn(B):(v&=A,v!==0&&(u=hn(v)))}else A=a&~p,A!==0?u=hn(A):v!==0&&(u=hn(v));if(u===0)return 0;if(i!==0&&i!==u&&(i&p)===0&&(p=u&-u,v=i&-i,p>=v||p===16&&(v&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-Ct(i),p=1<<a,u|=n[a],i&=~p;return u}function An(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Br(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var A=31-Ct(v),B=1<<A,X=p[A];X===-1?((B&a)===0||(B&u)!==0)&&(p[A]=An(B,i)):X<=i&&(n.expiredLanes|=B),v&=~B}}function It(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=Yt;return Yt<<=1,(Yt&4194240)===0&&(Yt=64),n}function gn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Zt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Ct(i),n[i]=a}function vn(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-Ct(a),v=1<<p;i[p]=0,u[p]=-1,n[p]=-1,a&=~v}}function Hr(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-Ct(a),p=1<<u;p&i|n[u]&i&&(n[u]|=i),a&=~p}}var Mt=0;function Xf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Yf,pc,qf,$f,Zf,mc=!1,Aa=[],ir=null,rr=null,sr=null,yo=new Map,So=new Map,or=[],E0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kf(n,i){switch(n){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":yo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(i.pointerId)}}function Mo(n,i,a,u,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:v,targetContainers:[p]},i!==null&&(i=Fo(i),i!==null&&pc(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function w0(n,i,a,u,p){switch(i){case"focusin":return ir=Mo(ir,n,i,a,u,p),!0;case"dragenter":return rr=Mo(rr,n,i,a,u,p),!0;case"mouseover":return sr=Mo(sr,n,i,a,u,p),!0;case"pointerover":var v=p.pointerId;return yo.set(v,Mo(yo.get(v)||null,n,i,a,u,p)),!0;case"gotpointercapture":return v=p.pointerId,So.set(v,Mo(So.get(v)||null,n,i,a,u,p)),!0}return!1}function Jf(n){var i=Vr(n.target);if(i!==null){var a=Mi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ea(a),i!==null){n.blockedOn=i,Zf(n.priority,function(){qf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ra(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=vc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Dt=u,a.target.dispatchEvent(u),Dt=null}else return i=Fo(a),i!==null&&pc(i),n.blockedOn=a,!1;i.shift()}return!0}function Qf(n,i,a){Ra(n)&&a.delete(i)}function T0(){mc=!1,ir!==null&&Ra(ir)&&(ir=null),rr!==null&&Ra(rr)&&(rr=null),sr!==null&&Ra(sr)&&(sr=null),yo.forEach(Qf),So.forEach(Qf)}function Eo(n,i){n.blockedOn===i&&(n.blockedOn=null,mc||(mc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,T0)))}function wo(n){function i(p){return Eo(p,n)}if(0<Aa.length){Eo(Aa[0],n);for(var a=1;a<Aa.length;a++){var u=Aa[a];u.blockedOn===n&&(u.blockedOn=null)}}for(ir!==null&&Eo(ir,n),rr!==null&&Eo(rr,n),sr!==null&&Eo(sr,n),yo.forEach(i),So.forEach(i),a=0;a<or.length;a++)u=or[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<or.length&&(a=or[0],a.blockedOn===null);)Jf(a),a.blockedOn===null&&or.shift()}var xs=w.ReactCurrentBatchConfig,Ca=!0;function b0(n,i,a,u){var p=Mt,v=xs.transition;xs.transition=null;try{Mt=1,gc(n,i,a,u)}finally{Mt=p,xs.transition=v}}function A0(n,i,a,u){var p=Mt,v=xs.transition;xs.transition=null;try{Mt=4,gc(n,i,a,u)}finally{Mt=p,xs.transition=v}}function gc(n,i,a,u){if(Ca){var p=vc(n,i,a,u);if(p===null)Ic(n,i,u,Pa,a),Kf(n,u);else if(w0(p,n,i,a,u))u.stopPropagation();else if(Kf(n,u),i&4&&-1<E0.indexOf(n)){for(;p!==null;){var v=Fo(p);if(v!==null&&Yf(v),v=vc(n,i,a,u),v===null&&Ic(n,i,u,Pa,a),v===p)break;p=v}p!==null&&u.stopPropagation()}else Ic(n,i,u,null,a)}}var Pa=null;function vc(n,i,a,u){if(Pa=null,n=J(u),n=Vr(n),n!==null)if(i=Mi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ea(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Pa=n,null}function ed(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(be()){case Ie:return 1;case Ge:return 4;case We:case at:return 16;case lt:return 536870912;default:return 16}default:return 16}}var ar=null,_c=null,La=null;function td(){if(La)return La;var n,i=_c,a=i.length,u,p="value"in ar?ar.value:ar.textContent,v=p.length;for(n=0;n<a&&i[n]===p[n];n++);var A=a-n;for(u=1;u<=A&&i[a-u]===p[v-u];u++);return La=p.slice(n,1<u?1-u:void 0)}function Da(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Na(){return!0}function nd(){return!1}function Wn(n){function i(a,u,p,v,A){this._reactName=a,this._targetInst=p,this.type=u,this.nativeEvent=v,this.target=A,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(a=n[B],this[B]=a?a(v):v[B]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Na:nd,this.isPropagationStopped=nd,this}return ne(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Na)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Na)},persist:function(){},isPersistent:Na}),i}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xc=Wn(ys),To=ne({},ys,{view:0,detail:0}),R0=Wn(To),yc,Sc,bo,Ia=ne({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ec,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==bo&&(bo&&n.type==="mousemove"?(yc=n.screenX-bo.screenX,Sc=n.screenY-bo.screenY):Sc=yc=0,bo=n),yc)},movementY:function(n){return"movementY"in n?n.movementY:Sc}}),id=Wn(Ia),C0=ne({},Ia,{dataTransfer:0}),P0=Wn(C0),L0=ne({},To,{relatedTarget:0}),Mc=Wn(L0),D0=ne({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),N0=Wn(D0),I0=ne({},ys,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),U0=Wn(I0),F0=ne({},ys,{data:0}),rd=Wn(F0),O0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},z0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function B0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=z0[n])?!!i[n]:!1}function Ec(){return B0}var H0=ne({},To,{key:function(n){if(n.key){var i=O0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Da(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?k0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ec,charCode:function(n){return n.type==="keypress"?Da(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Da(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),V0=Wn(H0),G0=ne({},Ia,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sd=Wn(G0),W0=ne({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ec}),j0=Wn(W0),X0=ne({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),Y0=Wn(X0),q0=ne({},Ia,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),$0=Wn(q0),Z0=[9,13,27,32],wc=h&&"CompositionEvent"in window,Ao=null;h&&"documentMode"in document&&(Ao=document.documentMode);var K0=h&&"TextEvent"in window&&!Ao,od=h&&(!wc||Ao&&8<Ao&&11>=Ao),ad=" ",ld=!1;function cd(n,i){switch(n){case"keyup":return Z0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ud(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ss=!1;function J0(n,i){switch(n){case"compositionend":return ud(i);case"keypress":return i.which!==32?null:(ld=!0,ad);case"textInput":return n=i.data,n===ad&&ld?null:n;default:return null}}function Q0(n,i){if(Ss)return n==="compositionend"||!wc&&cd(n,i)?(n=td(),La=_c=ar=null,Ss=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return od&&i.locale!=="ko"?null:i.data;default:return null}}var ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!ev[n.type]:i==="textarea"}function fd(n,i,a,u){Oe(u),i=za(i,"onChange"),0<i.length&&(a=new xc("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var Ro=null,Co=null;function tv(n){Pd(n,0)}function Ua(n){var i=bs(n);if(_e(i))return n}function nv(n,i){if(n==="change")return i}var dd=!1;if(h){var Tc;if(h){var bc="oninput"in document;if(!bc){var pd=document.createElement("div");pd.setAttribute("oninput","return;"),bc=typeof pd.oninput=="function"}Tc=bc}else Tc=!1;dd=Tc&&(!document.documentMode||9<document.documentMode)}function md(){Ro&&(Ro.detachEvent("onpropertychange",gd),Co=Ro=null)}function gd(n){if(n.propertyName==="value"&&Ua(Co)){var i=[];fd(i,Co,n,J(n)),Un(tv,i)}}function iv(n,i,a){n==="focusin"?(md(),Ro=i,Co=a,Ro.attachEvent("onpropertychange",gd)):n==="focusout"&&md()}function rv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ua(Co)}function sv(n,i){if(n==="click")return Ua(i)}function ov(n,i){if(n==="input"||n==="change")return Ua(i)}function av(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ui=typeof Object.is=="function"?Object.is:av;function Po(n,i){if(ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var p=a[u];if(!f.call(i,p)||!ui(n[p],i[p]))return!1}return!0}function vd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function _d(n,i){var a=vd(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=vd(a)}}function xd(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?xd(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function yd(){for(var n=window,i=Re();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Re(n.document)}return i}function Ac(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function lv(n){var i=yd(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&xd(a.ownerDocument.documentElement,a)){if(u!==null&&Ac(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,v=Math.min(u.start,p);u=u.end===void 0?v:Math.min(u.end,p),!n.extend&&v>u&&(p=u,u=v,v=p),p=_d(a,v);var A=_d(a,u);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),v>u?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var cv=h&&"documentMode"in document&&11>=document.documentMode,Ms=null,Rc=null,Lo=null,Cc=!1;function Sd(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Ms==null||Ms!==Re(u)||(u=Ms,"selectionStart"in u&&Ac(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Lo&&Po(Lo,u)||(Lo=u,u=za(Rc,"onSelect"),0<u.length&&(i=new xc("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=Ms)))}function Fa(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Es={animationend:Fa("Animation","AnimationEnd"),animationiteration:Fa("Animation","AnimationIteration"),animationstart:Fa("Animation","AnimationStart"),transitionend:Fa("Transition","TransitionEnd")},Pc={},Md={};h&&(Md=document.createElement("div").style,"AnimationEvent"in window||(delete Es.animationend.animation,delete Es.animationiteration.animation,delete Es.animationstart.animation),"TransitionEvent"in window||delete Es.transitionend.transition);function Oa(n){if(Pc[n])return Pc[n];if(!Es[n])return n;var i=Es[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Md)return Pc[n]=i[a];return n}var Ed=Oa("animationend"),wd=Oa("animationiteration"),Td=Oa("animationstart"),bd=Oa("transitionend"),Ad=new Map,Rd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(n,i){Ad.set(n,i),l(i,[n])}for(var Lc=0;Lc<Rd.length;Lc++){var Dc=Rd[Lc],uv=Dc.toLowerCase(),hv=Dc[0].toUpperCase()+Dc.slice(1);lr(uv,"on"+hv)}lr(Ed,"onAnimationEnd"),lr(wd,"onAnimationIteration"),lr(Td,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(bd,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Do="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Do));function Cd(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Ma(u,i,void 0,n),n.currentTarget=null}function Pd(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],p=u.event;u=u.listeners;e:{var v=void 0;if(i)for(var A=u.length-1;0<=A;A--){var B=u[A],X=B.instance,le=B.currentTarget;if(B=B.listener,X!==v&&p.isPropagationStopped())break e;Cd(p,B,le),v=X}else for(A=0;A<u.length;A++){if(B=u[A],X=B.instance,le=B.currentTarget,B=B.listener,X!==v&&p.isPropagationStopped())break e;Cd(p,B,le),v=X}}}if(zr)throw n=nr,zr=!1,nr=null,n}function zt(n,i){var a=i[Bc];a===void 0&&(a=i[Bc]=new Set);var u=n+"__bubble";a.has(u)||(Ld(i,n,2,!1),a.add(u))}function Nc(n,i,a){var u=0;i&&(u|=4),Ld(a,n,u,i)}var ka="_reactListening"+Math.random().toString(36).slice(2);function No(n){if(!n[ka]){n[ka]=!0,r.forEach(function(a){a!=="selectionchange"&&(fv.has(a)||Nc(a,!1,n),Nc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[ka]||(i[ka]=!0,Nc("selectionchange",!1,i))}}function Ld(n,i,a,u){switch(ed(i)){case 1:var p=b0;break;case 4:p=A0;break;default:p=gc}a=p.bind(null,i,a,n),p=void 0,!vs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Ic(n,i,a,u,p){var v=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var A=u.tag;if(A===3||A===4){var B=u.stateNode.containerInfo;if(B===p||B.nodeType===8&&B.parentNode===p)break;if(A===4)for(A=u.return;A!==null;){var X=A.tag;if((X===3||X===4)&&(X=A.stateNode.containerInfo,X===p||X.nodeType===8&&X.parentNode===p))return;A=A.return}for(;B!==null;){if(A=Vr(B),A===null)return;if(X=A.tag,X===5||X===6){u=v=A;continue e}B=B.parentNode}}u=u.return}Un(function(){var le=v,Se=J(a),Me=[];e:{var ye=Ad.get(n);if(ye!==void 0){var ze=xc,qe=n;switch(n){case"keypress":if(Da(a)===0)break e;case"keydown":case"keyup":ze=V0;break;case"focusin":qe="focus",ze=Mc;break;case"focusout":qe="blur",ze=Mc;break;case"beforeblur":case"afterblur":ze=Mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ze=id;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ze=P0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ze=j0;break;case Ed:case wd:case Td:ze=N0;break;case bd:ze=Y0;break;case"scroll":ze=R0;break;case"wheel":ze=$0;break;case"copy":case"cut":case"paste":ze=U0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ze=sd}var Ze=(i&4)!==0,Kt=!Ze&&n==="scroll",ie=Ze?ye!==null?ye+"Capture":null:ye;Ze=[];for(var K=le,ae;K!==null;){ae=K;var Ce=ae.stateNode;if(ae.tag===5&&Ce!==null&&(ae=Ce,ie!==null&&(Ce=bn(K,ie),Ce!=null&&Ze.push(Io(K,Ce,ae)))),Kt)break;K=K.return}0<Ze.length&&(ye=new ze(ye,qe,null,a,Se),Me.push({event:ye,listeners:Ze}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",ze=n==="mouseout"||n==="pointerout",ye&&a!==Dt&&(qe=a.relatedTarget||a.fromElement)&&(Vr(qe)||qe[Ni]))break e;if((ze||ye)&&(ye=Se.window===Se?Se:(ye=Se.ownerDocument)?ye.defaultView||ye.parentWindow:window,ze?(qe=a.relatedTarget||a.toElement,ze=le,qe=qe?Vr(qe):null,qe!==null&&(Kt=Mi(qe),qe!==Kt||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(ze=null,qe=le),ze!==qe)){if(Ze=id,Ce="onMouseLeave",ie="onMouseEnter",K="mouse",(n==="pointerout"||n==="pointerover")&&(Ze=sd,Ce="onPointerLeave",ie="onPointerEnter",K="pointer"),Kt=ze==null?ye:bs(ze),ae=qe==null?ye:bs(qe),ye=new Ze(Ce,K+"leave",ze,a,Se),ye.target=Kt,ye.relatedTarget=ae,Ce=null,Vr(Se)===le&&(Ze=new Ze(ie,K+"enter",qe,a,Se),Ze.target=ae,Ze.relatedTarget=Kt,Ce=Ze),Kt=Ce,ze&&qe)t:{for(Ze=ze,ie=qe,K=0,ae=Ze;ae;ae=ws(ae))K++;for(ae=0,Ce=ie;Ce;Ce=ws(Ce))ae++;for(;0<K-ae;)Ze=ws(Ze),K--;for(;0<ae-K;)ie=ws(ie),ae--;for(;K--;){if(Ze===ie||ie!==null&&Ze===ie.alternate)break t;Ze=ws(Ze),ie=ws(ie)}Ze=null}else Ze=null;ze!==null&&Dd(Me,ye,ze,Ze,!1),qe!==null&&Kt!==null&&Dd(Me,Kt,qe,Ze,!0)}}e:{if(ye=le?bs(le):window,ze=ye.nodeName&&ye.nodeName.toLowerCase(),ze==="select"||ze==="input"&&ye.type==="file")var Qe=nv;else if(hd(ye))if(dd)Qe=ov;else{Qe=rv;var rt=iv}else(ze=ye.nodeName)&&ze.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Qe=sv);if(Qe&&(Qe=Qe(n,le))){fd(Me,Qe,a,Se);break e}rt&&rt(n,ye,le),n==="focusout"&&(rt=ye._wrapperState)&&rt.controlled&&ye.type==="number"&&nt(ye,"number",ye.value)}switch(rt=le?bs(le):window,n){case"focusin":(hd(rt)||rt.contentEditable==="true")&&(Ms=rt,Rc=le,Lo=null);break;case"focusout":Lo=Rc=Ms=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,Sd(Me,a,Se);break;case"selectionchange":if(cv)break;case"keydown":case"keyup":Sd(Me,a,Se)}var st;if(wc)e:{switch(n){case"compositionstart":var ct="onCompositionStart";break e;case"compositionend":ct="onCompositionEnd";break e;case"compositionupdate":ct="onCompositionUpdate";break e}ct=void 0}else Ss?cd(n,a)&&(ct="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ct="onCompositionStart");ct&&(od&&a.locale!=="ko"&&(Ss||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&Ss&&(st=td()):(ar=Se,_c="value"in ar?ar.value:ar.textContent,Ss=!0)),rt=za(le,ct),0<rt.length&&(ct=new rd(ct,n,null,a,Se),Me.push({event:ct,listeners:rt}),st?ct.data=st:(st=ud(a),st!==null&&(ct.data=st)))),(st=K0?J0(n,a):Q0(n,a))&&(le=za(le,"onBeforeInput"),0<le.length&&(Se=new rd("onBeforeInput","beforeinput",null,a,Se),Me.push({event:Se,listeners:le}),Se.data=st))}Pd(Me,i)})}function Io(n,i,a){return{instance:n,listener:i,currentTarget:a}}function za(n,i){for(var a=i+"Capture",u=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=bn(n,a),v!=null&&u.unshift(Io(n,v,p)),v=bn(n,i),v!=null&&u.push(Io(n,v,p))),n=n.return}return u}function ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Dd(n,i,a,u,p){for(var v=i._reactName,A=[];a!==null&&a!==u;){var B=a,X=B.alternate,le=B.stateNode;if(X!==null&&X===u)break;B.tag===5&&le!==null&&(B=le,p?(X=bn(a,v),X!=null&&A.unshift(Io(a,X,B))):p||(X=bn(a,v),X!=null&&A.push(Io(a,X,B)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var dv=/\r\n?/g,pv=/\u0000|\uFFFD/g;function Nd(n){return(typeof n=="string"?n:""+n).replace(dv,`
`).replace(pv,"")}function Ba(n,i,a){if(i=Nd(i),Nd(n)!==i&&a)throw Error(t(425))}function Ha(){}var Uc=null,Fc=null;function Oc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var kc=typeof setTimeout=="function"?setTimeout:void 0,mv=typeof clearTimeout=="function"?clearTimeout:void 0,Id=typeof Promise=="function"?Promise:void 0,gv=typeof queueMicrotask=="function"?queueMicrotask:typeof Id<"u"?function(n){return Id.resolve(null).then(n).catch(vv)}:kc;function vv(n){setTimeout(function(){throw n})}function zc(n,i){var a=i,u=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(u===0){n.removeChild(p),wo(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=p}while(a);wo(i)}function cr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Ud(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ei="__reactFiber$"+Ts,Uo="__reactProps$"+Ts,Ni="__reactContainer$"+Ts,Bc="__reactEvents$"+Ts,_v="__reactListeners$"+Ts,xv="__reactHandles$"+Ts;function Vr(n){var i=n[Ei];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Ni]||a[Ei]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Ud(n);n!==null;){if(a=n[Ei])return a;n=Ud(n)}return i}n=a,a=n.parentNode}return null}function Fo(n){return n=n[Ei]||n[Ni],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Va(n){return n[Uo]||null}var Hc=[],As=-1;function ur(n){return{current:n}}function Bt(n){0>As||(n.current=Hc[As],Hc[As]=null,As--)}function Ot(n,i){As++,Hc[As]=n.current,n.current=i}var hr={},_n=ur(hr),Fn=ur(!1),Gr=hr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return hr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in a)p[v]=i[v];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function On(n){return n=n.childContextTypes,n!=null}function Ga(){Bt(Fn),Bt(_n)}function Fd(n,i,a){if(_n.current!==hr)throw Error(t(168));Ot(_n,i),Ot(Fn,a)}function Od(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var p in u)if(!(p in i))throw Error(t(108,ve(n)||"Unknown",p));return ne({},a,u)}function Wa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,Gr=_n.current,Ot(_n,n),Ot(Fn,Fn.current),!0}function kd(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=Od(n,i,Gr),u.__reactInternalMemoizedMergedChildContext=n,Bt(Fn),Bt(_n),Ot(_n,n)):Bt(Fn),Ot(Fn,a)}var Ii=null,ja=!1,Vc=!1;function zd(n){Ii===null?Ii=[n]:Ii.push(n)}function yv(n){ja=!0,zd(n)}function fr(){if(!Vc&&Ii!==null){Vc=!0;var n=0,i=Mt;try{var a=Ii;for(Mt=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Ii=null,ja=!1}catch(p){throw Ii!==null&&(Ii=Ii.slice(n+1)),L(Ie,fr),p}finally{Mt=i,Vc=!1}}return null}var Cs=[],Ps=0,Xa=null,Ya=0,Qn=[],ei=0,Wr=null,Ui=1,Fi="";function jr(n,i){Cs[Ps++]=Ya,Cs[Ps++]=Xa,Xa=n,Ya=i}function Bd(n,i,a){Qn[ei++]=Ui,Qn[ei++]=Fi,Qn[ei++]=Wr,Wr=n;var u=Ui;n=Fi;var p=32-Ct(u)-1;u&=~(1<<p),a+=1;var v=32-Ct(i)+p;if(30<v){var A=p-p%5;v=(u&(1<<A)-1).toString(32),u>>=A,p-=A,Ui=1<<32-Ct(i)+p|a<<p|u,Fi=v+n}else Ui=1<<v|a<<p|u,Fi=n}function Gc(n){n.return!==null&&(jr(n,1),Bd(n,1,0))}function Wc(n){for(;n===Xa;)Xa=Cs[--Ps],Cs[Ps]=null,Ya=Cs[--Ps],Cs[Ps]=null;for(;n===Wr;)Wr=Qn[--ei],Qn[ei]=null,Fi=Qn[--ei],Qn[ei]=null,Ui=Qn[--ei],Qn[ei]=null}var jn=null,Xn=null,Vt=!1,hi=null;function Hd(n,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Vd(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,Xn=cr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Wr!==null?{id:Ui,overflow:Fi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,jn=n,Xn=null,!0):!1;default:return!1}}function jc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Xc(n){if(Vt){var i=Xn;if(i){var a=i;if(!Vd(n,i)){if(jc(n))throw Error(t(418));i=cr(a.nextSibling);var u=jn;i&&Vd(n,i)?Hd(u,a):(n.flags=n.flags&-4097|2,Vt=!1,jn=n)}}else{if(jc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,jn=n}}}function Gd(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function qa(n){if(n!==jn)return!1;if(!Vt)return Gd(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Oc(n.type,n.memoizedProps)),i&&(i=Xn)){if(jc(n))throw Wd(),Error(t(418));for(;i;)Hd(n,i),i=cr(i.nextSibling)}if(Gd(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Xn=cr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=jn?cr(n.stateNode.nextSibling):null;return!0}function Wd(){for(var n=Xn;n;)n=cr(n.nextSibling)}function Ls(){Xn=jn=null,Vt=!1}function Yc(n){hi===null?hi=[n]:hi.push(n)}var Sv=w.ReactCurrentBatchConfig;function Oo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var p=u,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(A){var B=p.refs;A===null?delete B[v]:B[v]=A},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function $a(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function jd(n){var i=n._init;return i(n._payload)}function Xd(n){function i(ie,K){if(n){var ae=ie.deletions;ae===null?(ie.deletions=[K],ie.flags|=16):ae.push(K)}}function a(ie,K){if(!n)return null;for(;K!==null;)i(ie,K),K=K.sibling;return null}function u(ie,K){for(ie=new Map;K!==null;)K.key!==null?ie.set(K.key,K):ie.set(K.index,K),K=K.sibling;return ie}function p(ie,K){return ie=yr(ie,K),ie.index=0,ie.sibling=null,ie}function v(ie,K,ae){return ie.index=ae,n?(ae=ie.alternate,ae!==null?(ae=ae.index,ae<K?(ie.flags|=2,K):ae):(ie.flags|=2,K)):(ie.flags|=1048576,K)}function A(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function B(ie,K,ae,Ce){return K===null||K.tag!==6?(K=ku(ae,ie.mode,Ce),K.return=ie,K):(K=p(K,ae),K.return=ie,K)}function X(ie,K,ae,Ce){var Qe=ae.type;return Qe===I?Se(ie,K,ae.props.children,Ce,ae.key):K!==null&&(K.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===$&&jd(Qe)===K.type)?(Ce=p(K,ae.props),Ce.ref=Oo(ie,K,ae),Ce.return=ie,Ce):(Ce=xl(ae.type,ae.key,ae.props,null,ie.mode,Ce),Ce.ref=Oo(ie,K,ae),Ce.return=ie,Ce)}function le(ie,K,ae,Ce){return K===null||K.tag!==4||K.stateNode.containerInfo!==ae.containerInfo||K.stateNode.implementation!==ae.implementation?(K=zu(ae,ie.mode,Ce),K.return=ie,K):(K=p(K,ae.children||[]),K.return=ie,K)}function Se(ie,K,ae,Ce,Qe){return K===null||K.tag!==7?(K=Qr(ae,ie.mode,Ce,Qe),K.return=ie,K):(K=p(K,ae),K.return=ie,K)}function Me(ie,K,ae){if(typeof K=="string"&&K!==""||typeof K=="number")return K=ku(""+K,ie.mode,ae),K.return=ie,K;if(typeof K=="object"&&K!==null){switch(K.$$typeof){case O:return ae=xl(K.type,K.key,K.props,null,ie.mode,ae),ae.ref=Oo(ie,null,K),ae.return=ie,ae;case N:return K=zu(K,ie.mode,ae),K.return=ie,K;case $:var Ce=K._init;return Me(ie,Ce(K._payload),ae)}if(Ue(K)||re(K))return K=Qr(K,ie.mode,ae,null),K.return=ie,K;$a(ie,K)}return null}function ye(ie,K,ae,Ce){var Qe=K!==null?K.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number")return Qe!==null?null:B(ie,K,""+ae,Ce);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case O:return ae.key===Qe?X(ie,K,ae,Ce):null;case N:return ae.key===Qe?le(ie,K,ae,Ce):null;case $:return Qe=ae._init,ye(ie,K,Qe(ae._payload),Ce)}if(Ue(ae)||re(ae))return Qe!==null?null:Se(ie,K,ae,Ce,null);$a(ie,ae)}return null}function ze(ie,K,ae,Ce,Qe){if(typeof Ce=="string"&&Ce!==""||typeof Ce=="number")return ie=ie.get(ae)||null,B(K,ie,""+Ce,Qe);if(typeof Ce=="object"&&Ce!==null){switch(Ce.$$typeof){case O:return ie=ie.get(Ce.key===null?ae:Ce.key)||null,X(K,ie,Ce,Qe);case N:return ie=ie.get(Ce.key===null?ae:Ce.key)||null,le(K,ie,Ce,Qe);case $:var rt=Ce._init;return ze(ie,K,ae,rt(Ce._payload),Qe)}if(Ue(Ce)||re(Ce))return ie=ie.get(ae)||null,Se(K,ie,Ce,Qe,null);$a(K,Ce)}return null}function qe(ie,K,ae,Ce){for(var Qe=null,rt=null,st=K,ct=K=0,cn=null;st!==null&&ct<ae.length;ct++){st.index>ct?(cn=st,st=null):cn=st.sibling;var Pt=ye(ie,st,ae[ct],Ce);if(Pt===null){st===null&&(st=cn);break}n&&st&&Pt.alternate===null&&i(ie,st),K=v(Pt,K,ct),rt===null?Qe=Pt:rt.sibling=Pt,rt=Pt,st=cn}if(ct===ae.length)return a(ie,st),Vt&&jr(ie,ct),Qe;if(st===null){for(;ct<ae.length;ct++)st=Me(ie,ae[ct],Ce),st!==null&&(K=v(st,K,ct),rt===null?Qe=st:rt.sibling=st,rt=st);return Vt&&jr(ie,ct),Qe}for(st=u(ie,st);ct<ae.length;ct++)cn=ze(st,ie,ct,ae[ct],Ce),cn!==null&&(n&&cn.alternate!==null&&st.delete(cn.key===null?ct:cn.key),K=v(cn,K,ct),rt===null?Qe=cn:rt.sibling=cn,rt=cn);return n&&st.forEach(function(Sr){return i(ie,Sr)}),Vt&&jr(ie,ct),Qe}function Ze(ie,K,ae,Ce){var Qe=re(ae);if(typeof Qe!="function")throw Error(t(150));if(ae=Qe.call(ae),ae==null)throw Error(t(151));for(var rt=Qe=null,st=K,ct=K=0,cn=null,Pt=ae.next();st!==null&&!Pt.done;ct++,Pt=ae.next()){st.index>ct?(cn=st,st=null):cn=st.sibling;var Sr=ye(ie,st,Pt.value,Ce);if(Sr===null){st===null&&(st=cn);break}n&&st&&Sr.alternate===null&&i(ie,st),K=v(Sr,K,ct),rt===null?Qe=Sr:rt.sibling=Sr,rt=Sr,st=cn}if(Pt.done)return a(ie,st),Vt&&jr(ie,ct),Qe;if(st===null){for(;!Pt.done;ct++,Pt=ae.next())Pt=Me(ie,Pt.value,Ce),Pt!==null&&(K=v(Pt,K,ct),rt===null?Qe=Pt:rt.sibling=Pt,rt=Pt);return Vt&&jr(ie,ct),Qe}for(st=u(ie,st);!Pt.done;ct++,Pt=ae.next())Pt=ze(st,ie,ct,Pt.value,Ce),Pt!==null&&(n&&Pt.alternate!==null&&st.delete(Pt.key===null?ct:Pt.key),K=v(Pt,K,ct),rt===null?Qe=Pt:rt.sibling=Pt,rt=Pt);return n&&st.forEach(function(e_){return i(ie,e_)}),Vt&&jr(ie,ct),Qe}function Kt(ie,K,ae,Ce){if(typeof ae=="object"&&ae!==null&&ae.type===I&&ae.key===null&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case O:e:{for(var Qe=ae.key,rt=K;rt!==null;){if(rt.key===Qe){if(Qe=ae.type,Qe===I){if(rt.tag===7){a(ie,rt.sibling),K=p(rt,ae.props.children),K.return=ie,ie=K;break e}}else if(rt.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===$&&jd(Qe)===rt.type){a(ie,rt.sibling),K=p(rt,ae.props),K.ref=Oo(ie,rt,ae),K.return=ie,ie=K;break e}a(ie,rt);break}else i(ie,rt);rt=rt.sibling}ae.type===I?(K=Qr(ae.props.children,ie.mode,Ce,ae.key),K.return=ie,ie=K):(Ce=xl(ae.type,ae.key,ae.props,null,ie.mode,Ce),Ce.ref=Oo(ie,K,ae),Ce.return=ie,ie=Ce)}return A(ie);case N:e:{for(rt=ae.key;K!==null;){if(K.key===rt)if(K.tag===4&&K.stateNode.containerInfo===ae.containerInfo&&K.stateNode.implementation===ae.implementation){a(ie,K.sibling),K=p(K,ae.children||[]),K.return=ie,ie=K;break e}else{a(ie,K);break}else i(ie,K);K=K.sibling}K=zu(ae,ie.mode,Ce),K.return=ie,ie=K}return A(ie);case $:return rt=ae._init,Kt(ie,K,rt(ae._payload),Ce)}if(Ue(ae))return qe(ie,K,ae,Ce);if(re(ae))return Ze(ie,K,ae,Ce);$a(ie,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"?(ae=""+ae,K!==null&&K.tag===6?(a(ie,K.sibling),K=p(K,ae),K.return=ie,ie=K):(a(ie,K),K=ku(ae,ie.mode,Ce),K.return=ie,ie=K),A(ie)):a(ie,K)}return Kt}var Ds=Xd(!0),Yd=Xd(!1),Za=ur(null),Ka=null,Ns=null,qc=null;function $c(){qc=Ns=Ka=null}function Zc(n){var i=Za.current;Bt(Za),n._currentValue=i}function Kc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function Is(n,i){Ka=n,qc=Ns=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(kn=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(qc!==n)if(n={context:n,memoizedValue:i,next:null},Ns===null){if(Ka===null)throw Error(t(308));Ns=n,Ka.dependencies={lanes:0,firstContext:n}}else Ns=Ns.next=n;return i}var Xr=null;function Jc(n){Xr===null?Xr=[n]:Xr.push(n)}function qd(n,i,a,u){var p=i.interleaved;return p===null?(a.next=a,Jc(i)):(a.next=p.next,p.next=a),i.interleaved=a,Oi(n,u)}function Oi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var dr=!1;function Qc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $d(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function pr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(At&2)!==0){var p=u.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),u.pending=i,Oi(n,a)}return p=u.interleaved,p===null?(i.next=i,Jc(u)):(i.next=p.next,p.next=i),u.interleaved=i,Oi(n,a)}function Ja(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,Hr(n,a)}}function Zd(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var p=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?p=v=A:v=v.next=A,a=a.next}while(a!==null);v===null?p=v=i:v=v.next=i}else p=v=i;a={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Qa(n,i,a,u){var p=n.updateQueue;dr=!1;var v=p.firstBaseUpdate,A=p.lastBaseUpdate,B=p.shared.pending;if(B!==null){p.shared.pending=null;var X=B,le=X.next;X.next=null,A===null?v=le:A.next=le,A=X;var Se=n.alternate;Se!==null&&(Se=Se.updateQueue,B=Se.lastBaseUpdate,B!==A&&(B===null?Se.firstBaseUpdate=le:B.next=le,Se.lastBaseUpdate=X))}if(v!==null){var Me=p.baseState;A=0,Se=le=X=null,B=v;do{var ye=B.lane,ze=B.eventTime;if((u&ye)===ye){Se!==null&&(Se=Se.next={eventTime:ze,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var qe=n,Ze=B;switch(ye=i,ze=a,Ze.tag){case 1:if(qe=Ze.payload,typeof qe=="function"){Me=qe.call(ze,Me,ye);break e}Me=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ze.payload,ye=typeof qe=="function"?qe.call(ze,Me,ye):qe,ye==null)break e;Me=ne({},Me,ye);break e;case 2:dr=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,ye=p.effects,ye===null?p.effects=[B]:ye.push(B))}else ze={eventTime:ze,lane:ye,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Se===null?(le=Se=ze,X=Me):Se=Se.next=ze,A|=ye;if(B=B.next,B===null){if(B=p.shared.pending,B===null)break;ye=B,B=ye.next,ye.next=null,p.lastBaseUpdate=ye,p.shared.pending=null}}while(!0);if(Se===null&&(X=Me),p.baseState=X,p.firstBaseUpdate=le,p.lastBaseUpdate=Se,i=p.shared.interleaved,i!==null){p=i;do A|=p.lane,p=p.next;while(p!==i)}else v===null&&(p.shared.lanes=0);$r|=A,n.lanes=A,n.memoizedState=Me}}function Kd(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],p=u.callback;if(p!==null){if(u.callback=null,u=a,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var ko={},wi=ur(ko),zo=ur(ko),Bo=ur(ko);function Yr(n){if(n===ko)throw Error(t(174));return n}function eu(n,i){switch(Ot(Bo,i),Ot(zo,n),Ot(wi,ko),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:$e(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=$e(i,n)}Bt(wi),Ot(wi,i)}function Us(){Bt(wi),Bt(zo),Bt(Bo)}function Jd(n){Yr(Bo.current);var i=Yr(wi.current),a=$e(i,n.type);i!==a&&(Ot(zo,n),Ot(wi,a))}function tu(n){zo.current===n&&(Bt(wi),Bt(zo))}var Gt=ur(0);function el(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var nu=[];function iu(){for(var n=0;n<nu.length;n++)nu[n]._workInProgressVersionPrimary=null;nu.length=0}var tl=w.ReactCurrentDispatcher,ru=w.ReactCurrentBatchConfig,qr=0,Wt=null,tn=null,an=null,nl=!1,Ho=!1,Vo=0,Mv=0;function xn(){throw Error(t(321))}function su(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ui(n[a],i[a]))return!1;return!0}function ou(n,i,a,u,p,v){if(qr=v,Wt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,tl.current=n===null||n.memoizedState===null?bv:Av,n=a(u,p),Ho){v=0;do{if(Ho=!1,Vo=0,25<=v)throw Error(t(301));v+=1,an=tn=null,i.updateQueue=null,tl.current=Rv,n=a(u,p)}while(Ho)}if(tl.current=sl,i=tn!==null&&tn.next!==null,qr=0,an=tn=Wt=null,nl=!1,i)throw Error(t(300));return n}function au(){var n=Vo!==0;return Vo=0,n}function Ti(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Wt.memoizedState=an=n:an=an.next=n,an}function ni(){if(tn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var i=an===null?Wt.memoizedState:an.next;if(i!==null)an=i,tn=n;else{if(n===null)throw Error(t(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},an===null?Wt.memoizedState=an=n:an=an.next=n}return an}function Go(n,i){return typeof i=="function"?i(n):i}function lu(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=tn,p=u.baseQueue,v=a.pending;if(v!==null){if(p!==null){var A=p.next;p.next=v.next,v.next=A}u.baseQueue=p=v,a.pending=null}if(p!==null){v=p.next,u=u.baseState;var B=A=null,X=null,le=v;do{var Se=le.lane;if((qr&Se)===Se)X!==null&&(X=X.next={lane:0,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null}),u=le.hasEagerState?le.eagerState:n(u,le.action);else{var Me={lane:Se,action:le.action,hasEagerState:le.hasEagerState,eagerState:le.eagerState,next:null};X===null?(B=X=Me,A=u):X=X.next=Me,Wt.lanes|=Se,$r|=Se}le=le.next}while(le!==null&&le!==v);X===null?A=u:X.next=B,ui(u,i.memoizedState)||(kn=!0),i.memoizedState=u,i.baseState=A,i.baseQueue=X,a.lastRenderedState=u}if(n=a.interleaved,n!==null){p=n;do v=p.lane,Wt.lanes|=v,$r|=v,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function cu(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,p=a.pending,v=i.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do v=n(v,A.action),A=A.next;while(A!==p);ui(v,i.memoizedState)||(kn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,u]}function Qd(){}function ep(n,i){var a=Wt,u=ni(),p=i(),v=!ui(u.memoizedState,p);if(v&&(u.memoizedState=p,kn=!0),u=u.queue,uu(ip.bind(null,a,u,n),[n]),u.getSnapshot!==i||v||an!==null&&an.memoizedState.tag&1){if(a.flags|=2048,Wo(9,np.bind(null,a,u,p,i),void 0,null),ln===null)throw Error(t(349));(qr&30)!==0||tp(a,i,p)}return p}function tp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function np(n,i,a,u){i.value=a,i.getSnapshot=u,rp(i)&&sp(n)}function ip(n,i,a){return a(function(){rp(i)&&sp(n)})}function rp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ui(n,a)}catch{return!0}}function sp(n){var i=Oi(n,1);i!==null&&mi(i,n,1,-1)}function op(n){var i=Ti();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:n},i.queue=n,n=n.dispatch=Tv.bind(null,Wt,n),[i.memoizedState,n]}function Wo(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=Wt.updateQueue,i===null?(i={lastEffect:null,stores:null},Wt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function ap(){return ni().memoizedState}function il(n,i,a,u){var p=Ti();Wt.flags|=n,p.memoizedState=Wo(1|i,a,void 0,u===void 0?null:u)}function rl(n,i,a,u){var p=ni();u=u===void 0?null:u;var v=void 0;if(tn!==null){var A=tn.memoizedState;if(v=A.destroy,u!==null&&su(u,A.deps)){p.memoizedState=Wo(i,a,v,u);return}}Wt.flags|=n,p.memoizedState=Wo(1|i,a,v,u)}function lp(n,i){return il(8390656,8,n,i)}function uu(n,i){return rl(2048,8,n,i)}function cp(n,i){return rl(4,2,n,i)}function up(n,i){return rl(4,4,n,i)}function hp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function fp(n,i,a){return a=a!=null?a.concat([n]):null,rl(4,4,hp.bind(null,i,n),a)}function hu(){}function dp(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&su(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function pp(n,i){var a=ni();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&su(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function mp(n,i,a){return(qr&21)===0?(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=a):(ui(a,i)||(a=Rn(),Wt.lanes|=a,$r|=a,n.baseState=!0),i)}function Ev(n,i){var a=Mt;Mt=a!==0&&4>a?a:4,n(!0);var u=ru.transition;ru.transition={};try{n(!1),i()}finally{Mt=a,ru.transition=u}}function gp(){return ni().memoizedState}function wv(n,i,a){var u=_r(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},vp(n))_p(i,a);else if(a=qd(n,i,a,u),a!==null){var p=Pn();mi(a,n,u,p),xp(a,i,u)}}function Tv(n,i,a){var u=_r(n),p={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(vp(n))_p(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var A=i.lastRenderedState,B=v(A,a);if(p.hasEagerState=!0,p.eagerState=B,ui(B,A)){var X=i.interleaved;X===null?(p.next=p,Jc(i)):(p.next=X.next,X.next=p),i.interleaved=p;return}}catch{}finally{}a=qd(n,i,p,u),a!==null&&(p=Pn(),mi(a,n,u,p),xp(a,i,u))}}function vp(n){var i=n.alternate;return n===Wt||i!==null&&i===Wt}function _p(n,i){Ho=nl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function xp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,Hr(n,a)}}var sl={readContext:ti,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},bv={readContext:ti,useCallback:function(n,i){return Ti().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:lp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,il(4194308,4,hp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return il(4194308,4,n,i)},useInsertionEffect:function(n,i){return il(4,2,n,i)},useMemo:function(n,i){var a=Ti();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Ti();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=wv.bind(null,Wt,n),[u.memoizedState,n]},useRef:function(n){var i=Ti();return n={current:n},i.memoizedState=n},useState:op,useDebugValue:hu,useDeferredValue:function(n){return Ti().memoizedState=n},useTransition:function(){var n=op(!1),i=n[0];return n=Ev.bind(null,n[1]),Ti().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=Wt,p=Ti();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),ln===null)throw Error(t(349));(qr&30)!==0||tp(u,i,a)}p.memoizedState=a;var v={value:a,getSnapshot:i};return p.queue=v,lp(ip.bind(null,u,v,n),[n]),u.flags|=2048,Wo(9,np.bind(null,u,v,a,i),void 0,null),a},useId:function(){var n=Ti(),i=ln.identifierPrefix;if(Vt){var a=Fi,u=Ui;a=(u&~(1<<32-Ct(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Vo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Mv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Av={readContext:ti,useCallback:dp,useContext:ti,useEffect:uu,useImperativeHandle:fp,useInsertionEffect:cp,useLayoutEffect:up,useMemo:pp,useReducer:lu,useRef:ap,useState:function(){return lu(Go)},useDebugValue:hu,useDeferredValue:function(n){var i=ni();return mp(i,tn.memoizedState,n)},useTransition:function(){var n=lu(Go)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Qd,useSyncExternalStore:ep,useId:gp,unstable_isNewReconciler:!1},Rv={readContext:ti,useCallback:dp,useContext:ti,useEffect:uu,useImperativeHandle:fp,useInsertionEffect:cp,useLayoutEffect:up,useMemo:pp,useReducer:cu,useRef:ap,useState:function(){return cu(Go)},useDebugValue:hu,useDeferredValue:function(n){var i=ni();return tn===null?i.memoizedState=n:mp(i,tn.memoizedState,n)},useTransition:function(){var n=cu(Go)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Qd,useSyncExternalStore:ep,useId:gp,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=ne({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function fu(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:ne({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ol={isMounted:function(n){return(n=n._reactInternals)?Mi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Pn(),p=_r(n),v=ki(u,p);v.payload=i,a!=null&&(v.callback=a),i=pr(n,v,p),i!==null&&(mi(i,n,p,u),Ja(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Pn(),p=_r(n),v=ki(u,p);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=pr(n,v,p),i!==null&&(mi(i,n,p,u),Ja(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),u=_r(n),p=ki(a,u);p.tag=2,i!=null&&(p.callback=i),i=pr(n,p,u),i!==null&&(mi(i,n,u,a),Ja(i,n,u))}};function yp(n,i,a,u,p,v,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,v,A):i.prototype&&i.prototype.isPureReactComponent?!Po(a,u)||!Po(p,v):!0}function Sp(n,i,a){var u=!1,p=hr,v=i.contextType;return typeof v=="object"&&v!==null?v=ti(v):(p=On(i)?Gr:_n.current,u=i.contextTypes,v=(u=u!=null)?Rs(n,p):hr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ol,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),i}function Mp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&ol.enqueueReplaceState(i,i.state,null)}function du(n,i,a,u){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Qc(n);var v=i.contextType;typeof v=="object"&&v!==null?p.context=ti(v):(v=On(i)?Gr:_n.current,p.context=Rs(n,v)),p.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(fu(n,i,v,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&ol.enqueueReplaceState(p,p.state,null),Qa(n,a,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,i){try{var a="",u=i;do a+=fe(u),u=u.return;while(u);var p=a}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:p,digest:null}}function pu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function mu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Cv=typeof WeakMap=="function"?WeakMap:Map;function Ep(n,i,a){a=ki(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){dl||(dl=!0,Pu=u),mu(n,i)},a}function wp(n,i,a){a=ki(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=i.value;a.payload=function(){return u(p)},a.callback=function(){mu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){mu(n,i),typeof u!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function Tp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new Cv;var p=new Set;u.set(i,p)}else p=u.get(i),p===void 0&&(p=new Set,u.set(i,p));p.has(a)||(p.add(a),n=Gv.bind(null,n,i,a),i.then(n,n))}function bp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Ap(n,i,a,u,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ki(-1,1),i.tag=2,pr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Pv=w.ReactCurrentOwner,kn=!1;function Cn(n,i,a,u){i.child=n===null?Yd(i,null,a,u):Ds(i,n.child,a,u)}function Rp(n,i,a,u,p){a=a.render;var v=i.ref;return Is(i,p),u=ou(n,i,a,u,v,p),a=au(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,zi(n,i,p)):(Vt&&a&&Gc(i),i.flags|=1,Cn(n,i,u,p),i.child)}function Cp(n,i,a,u,p){if(n===null){var v=a.type;return typeof v=="function"&&!Ou(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,Pp(n,i,v,u,p)):(n=xl(a.type,null,u,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&p)===0){var A=v.memoizedProps;if(a=a.compare,a=a!==null?a:Po,a(A,u)&&n.ref===i.ref)return zi(n,i,p)}return i.flags|=1,n=yr(v,u),n.ref=i.ref,n.return=i,i.child=n}function Pp(n,i,a,u,p){if(n!==null){var v=n.memoizedProps;if(Po(v,u)&&n.ref===i.ref)if(kn=!1,i.pendingProps=u=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(kn=!0);else return i.lanes=n.lanes,zi(n,i,p)}return gu(n,i,a,u,p)}function Lp(n,i,a){var u=i.pendingProps,p=u.children,v=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(ks,Yn),Yn|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(ks,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=v!==null?v.baseLanes:a,Ot(ks,Yn),Yn|=u}else v!==null?(u=v.baseLanes|a,i.memoizedState=null):u=a,Ot(ks,Yn),Yn|=u;return Cn(n,i,p,a),i.child}function Dp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function gu(n,i,a,u,p){var v=On(a)?Gr:_n.current;return v=Rs(i,v),Is(i,p),a=ou(n,i,a,u,v,p),u=au(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,zi(n,i,p)):(Vt&&u&&Gc(i),i.flags|=1,Cn(n,i,a,p),i.child)}function Np(n,i,a,u,p){if(On(a)){var v=!0;Wa(i)}else v=!1;if(Is(i,p),i.stateNode===null)ll(n,i),Sp(i,a,u),du(i,a,u,p),u=!0;else if(n===null){var A=i.stateNode,B=i.memoizedProps;A.props=B;var X=A.context,le=a.contextType;typeof le=="object"&&le!==null?le=ti(le):(le=On(a)?Gr:_n.current,le=Rs(i,le));var Se=a.getDerivedStateFromProps,Me=typeof Se=="function"||typeof A.getSnapshotBeforeUpdate=="function";Me||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==u||X!==le)&&Mp(i,A,u,le),dr=!1;var ye=i.memoizedState;A.state=ye,Qa(i,u,A,p),X=i.memoizedState,B!==u||ye!==X||Fn.current||dr?(typeof Se=="function"&&(fu(i,a,Se,u),X=i.memoizedState),(B=dr||yp(i,a,B,u,ye,X,le))?(Me||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=X),A.props=u,A.state=X,A.context=le,u=B):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{A=i.stateNode,$d(n,i),B=i.memoizedProps,le=i.type===i.elementType?B:fi(i.type,B),A.props=le,Me=i.pendingProps,ye=A.context,X=a.contextType,typeof X=="object"&&X!==null?X=ti(X):(X=On(a)?Gr:_n.current,X=Rs(i,X));var ze=a.getDerivedStateFromProps;(Se=typeof ze=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==Me||ye!==X)&&Mp(i,A,u,X),dr=!1,ye=i.memoizedState,A.state=ye,Qa(i,u,A,p);var qe=i.memoizedState;B!==Me||ye!==qe||Fn.current||dr?(typeof ze=="function"&&(fu(i,a,ze,u),qe=i.memoizedState),(le=dr||yp(i,a,le,u,ye,qe,X)||!1)?(Se||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(u,qe,X),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(u,qe,X)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=qe),A.props=u,A.state=qe,A.context=X,u=le):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),u=!1)}return vu(n,i,a,u,v,p)}function vu(n,i,a,u,p,v){Dp(n,i);var A=(i.flags&128)!==0;if(!u&&!A)return p&&kd(i,a,!1),zi(n,i,v);u=i.stateNode,Pv.current=i;var B=A&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&A?(i.child=Ds(i,n.child,null,v),i.child=Ds(i,null,B,v)):Cn(n,i,B,v),i.memoizedState=u.state,p&&kd(i,a,!0),i.child}function Ip(n){var i=n.stateNode;i.pendingContext?Fd(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Fd(n,i.context,!1),eu(n,i.containerInfo)}function Up(n,i,a,u,p){return Ls(),Yc(p),i.flags|=256,Cn(n,i,a,u),i.child}var _u={dehydrated:null,treeContext:null,retryLane:0};function xu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Fp(n,i,a){var u=i.pendingProps,p=Gt.current,v=!1,A=(i.flags&128)!==0,B;if((B=A)||(B=n!==null&&n.memoizedState===null?!1:(p&2)!==0),B?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Ot(Gt,p&1),n===null)return Xc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=u.children,n=u.fallback,v?(u=i.mode,v=i.child,A={mode:"hidden",children:A},(u&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=A):v=yl(A,u,0,null),n=Qr(n,u,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=xu(a),i.memoizedState=_u,n):yu(i,A));if(p=n.memoizedState,p!==null&&(B=p.dehydrated,B!==null))return Lv(n,i,A,u,B,p,a);if(v){v=u.fallback,A=i.mode,p=n.child,B=p.sibling;var X={mode:"hidden",children:u.children};return(A&1)===0&&i.child!==p?(u=i.child,u.childLanes=0,u.pendingProps=X,i.deletions=null):(u=yr(p,X),u.subtreeFlags=p.subtreeFlags&14680064),B!==null?v=yr(B,v):(v=Qr(v,A,a,null),v.flags|=2),v.return=i,u.return=i,u.sibling=v,i.child=u,u=v,v=i.child,A=n.child.memoizedState,A=A===null?xu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},v.memoizedState=A,v.childLanes=n.childLanes&~a,i.memoizedState=_u,u}return v=n.child,n=v.sibling,u=yr(v,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function yu(n,i){return i=yl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function al(n,i,a,u){return u!==null&&Yc(u),Ds(i,n.child,null,a),n=yu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Lv(n,i,a,u,p,v,A){if(a)return i.flags&256?(i.flags&=-257,u=pu(Error(t(422))),al(n,i,A,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=u.fallback,p=i.mode,u=yl({mode:"visible",children:u.children},p,0,null),v=Qr(v,p,A,null),v.flags|=2,u.return=i,v.return=i,u.sibling=v,i.child=u,(i.mode&1)!==0&&Ds(i,n.child,null,A),i.child.memoizedState=xu(A),i.memoizedState=_u,v);if((i.mode&1)===0)return al(n,i,A,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var B=u.dgst;return u=B,v=Error(t(419)),u=pu(v,u,void 0),al(n,i,A,u)}if(B=(A&n.childLanes)!==0,kn||B){if(u=ln,u!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|A))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,Oi(n,p),mi(u,n,p,-1))}return Fu(),u=pu(Error(t(421))),al(n,i,A,u)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Wv.bind(null,n),p._reactRetry=i,null):(n=v.treeContext,Xn=cr(p.nextSibling),jn=i,Vt=!0,hi=null,n!==null&&(Qn[ei++]=Ui,Qn[ei++]=Fi,Qn[ei++]=Wr,Ui=n.id,Fi=n.overflow,Wr=i),i=yu(i,u.children),i.flags|=4096,i)}function Op(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Kc(n.return,i,a)}function Su(n,i,a,u,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=u,v.tail=a,v.tailMode=p)}function kp(n,i,a){var u=i.pendingProps,p=u.revealOrder,v=u.tail;if(Cn(n,i,u.children,a),u=Gt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Op(n,a,i);else if(n.tag===19)Op(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Ot(Gt,u),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&el(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Su(i,!1,p,a,v);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&el(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Su(i,!0,a,null,v);break;case"together":Su(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ll(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function zi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),$r|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=yr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=yr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Dv(n,i,a){switch(i.tag){case 3:Ip(i),Ls();break;case 5:Jd(i);break;case 1:On(i.type)&&Wa(i);break;case 4:eu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,p=i.memoizedProps.value;Ot(Za,u._currentValue),u._currentValue=p;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Ot(Gt,Gt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Fp(n,i,a):(Ot(Gt,Gt.current&1),n=zi(n,i,a),n!==null?n.sibling:null);Ot(Gt,Gt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return kp(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ot(Gt,Gt.current),u)break;return null;case 22:case 23:return i.lanes=0,Lp(n,i,a)}return zi(n,i,a)}var zp,Mu,Bp,Hp;zp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Mu=function(){},Bp=function(n,i,a,u){var p=n.memoizedProps;if(p!==u){n=i.stateNode,Yr(wi.current);var v=null;switch(a){case"input":p=k(n,p),u=k(n,u),v=[];break;case"select":p=ne({},p,{value:void 0}),u=ne({},u,{value:void 0}),v=[];break;case"textarea":p=C(n,p),u=C(n,u),v=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=Ha)}xt(a,u);var A;a=null;for(le in p)if(!u.hasOwnProperty(le)&&p.hasOwnProperty(le)&&p[le]!=null)if(le==="style"){var B=p[le];for(A in B)B.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else le!=="dangerouslySetInnerHTML"&&le!=="children"&&le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&le!=="autoFocus"&&(o.hasOwnProperty(le)?v||(v=[]):(v=v||[]).push(le,null));for(le in u){var X=u[le];if(B=p!=null?p[le]:void 0,u.hasOwnProperty(le)&&X!==B&&(X!=null||B!=null))if(le==="style")if(B){for(A in B)!B.hasOwnProperty(A)||X&&X.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in X)X.hasOwnProperty(A)&&B[A]!==X[A]&&(a||(a={}),a[A]=X[A])}else a||(v||(v=[]),v.push(le,a)),a=X;else le==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,B=B?B.__html:void 0,X!=null&&B!==X&&(v=v||[]).push(le,X)):le==="children"?typeof X!="string"&&typeof X!="number"||(v=v||[]).push(le,""+X):le!=="suppressContentEditableWarning"&&le!=="suppressHydrationWarning"&&(o.hasOwnProperty(le)?(X!=null&&le==="onScroll"&&zt("scroll",n),v||B===X||(v=[])):(v=v||[]).push(le,X))}a&&(v=v||[]).push("style",a);var le=v;(i.updateQueue=le)&&(i.flags|=4)}},Hp=function(n,i,a,u){a!==u&&(i.flags|=4)};function jo(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function yn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function Nv(n,i,a){var u=i.pendingProps;switch(Wc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(i),null;case 1:return On(i.type)&&Ga(),yn(i),null;case 3:return u=i.stateNode,Us(),Bt(Fn),Bt(_n),iu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(qa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,hi!==null&&(Nu(hi),hi=null))),Mu(n,i),yn(i),null;case 5:tu(i);var p=Yr(Bo.current);if(a=i.type,n!==null&&i.stateNode!=null)Bp(n,i,a,u,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return yn(i),null}if(n=Yr(wi.current),qa(i)){u=i.stateNode,a=i.type;var v=i.memoizedProps;switch(u[Ei]=i,u[Uo]=v,n=(i.mode&1)!==0,a){case"dialog":zt("cancel",u),zt("close",u);break;case"iframe":case"object":case"embed":zt("load",u);break;case"video":case"audio":for(p=0;p<Do.length;p++)zt(Do[p],u);break;case"source":zt("error",u);break;case"img":case"image":case"link":zt("error",u),zt("load",u);break;case"details":zt("toggle",u);break;case"input":Je(u,v),zt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!v.multiple},zt("invalid",u);break;case"textarea":oe(u,v),zt("invalid",u)}xt(a,v),p=null;for(var A in v)if(v.hasOwnProperty(A)){var B=v[A];A==="children"?typeof B=="string"?u.textContent!==B&&(v.suppressHydrationWarning!==!0&&Ba(u.textContent,B,n),p=["children",B]):typeof B=="number"&&u.textContent!==""+B&&(v.suppressHydrationWarning!==!0&&Ba(u.textContent,B,n),p=["children",""+B]):o.hasOwnProperty(A)&&B!=null&&A==="onScroll"&&zt("scroll",u)}switch(a){case"input":_t(u),Pe(u,v,!0);break;case"textarea":_t(u),xe(u);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(u.onclick=Ha)}u=p,i.updateQueue=u,u!==null&&(i.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=A.createElement(a,{is:u.is}):(n=A.createElement(a),a==="select"&&(A=n,u.multiple?A.multiple=!0:u.size&&(A.size=u.size))):n=A.createElementNS(n,a),n[Ei]=i,n[Uo]=u,zp(n,i,!1,!1),i.stateNode=n;e:{switch(A=ut(a,u),a){case"dialog":zt("cancel",n),zt("close",n),p=u;break;case"iframe":case"object":case"embed":zt("load",n),p=u;break;case"video":case"audio":for(p=0;p<Do.length;p++)zt(Do[p],n);p=u;break;case"source":zt("error",n),p=u;break;case"img":case"image":case"link":zt("error",n),zt("load",n),p=u;break;case"details":zt("toggle",n),p=u;break;case"input":Je(n,u),p=k(n,u),zt("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=ne({},u,{value:void 0}),zt("invalid",n);break;case"textarea":oe(n,u),p=C(n,u),zt("invalid",n);break;default:p=u}xt(a,p),B=p;for(v in B)if(B.hasOwnProperty(v)){var X=B[v];v==="style"?ot(n,X):v==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&Ve(n,X)):v==="children"?typeof X=="string"?(a!=="textarea"||X!=="")&&pt(n,X):typeof X=="number"&&pt(n,""+X):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?X!=null&&v==="onScroll"&&zt("scroll",n):X!=null&&R(n,v,X,A))}switch(a){case"input":_t(n),Pe(n,u,!1);break;case"textarea":_t(n),xe(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Le(u.value));break;case"select":n.multiple=!!u.multiple,v=u.value,v!=null?F(n,!!u.multiple,v,!1):u.defaultValue!=null&&F(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Ha)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return yn(i),null;case 6:if(n&&i.stateNode!=null)Hp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Yr(Bo.current),Yr(wi.current),qa(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ei]=i,(v=u.nodeValue!==a)&&(n=jn,n!==null))switch(n.tag){case 3:Ba(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ba(u.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ei]=i,i.stateNode=u}return yn(i),null;case 13:if(Bt(Gt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Wd(),Ls(),i.flags|=98560,v=!1;else if(v=qa(i),u!==null&&u.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ei]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;yn(i),v=!1}else hi!==null&&(Nu(hi),hi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Gt.current&1)!==0?nn===0&&(nn=3):Fu())),i.updateQueue!==null&&(i.flags|=4),yn(i),null);case 4:return Us(),Mu(n,i),n===null&&No(i.stateNode.containerInfo),yn(i),null;case 10:return Zc(i.type._context),yn(i),null;case 17:return On(i.type)&&Ga(),yn(i),null;case 19:if(Bt(Gt),v=i.memoizedState,v===null)return yn(i),null;if(u=(i.flags&128)!==0,A=v.rendering,A===null)if(u)jo(v,!1);else{if(nn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=el(n),A!==null){for(i.flags|=128,jo(v,!1),u=A.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)v=a,n=u,v.flags&=14680066,A=v.alternate,A===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=A.childLanes,v.lanes=A.lanes,v.child=A.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=A.memoizedProps,v.memoizedState=A.memoizedState,v.updateQueue=A.updateQueue,v.type=A.type,n=A.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ot(Gt,Gt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Z()>zs&&(i.flags|=128,u=!0,jo(v,!1),i.lanes=4194304)}else{if(!u)if(n=el(A),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),jo(v,!0),v.tail===null&&v.tailMode==="hidden"&&!A.alternate&&!Vt)return yn(i),null}else 2*Z()-v.renderingStartTime>zs&&a!==1073741824&&(i.flags|=128,u=!0,jo(v,!1),i.lanes=4194304);v.isBackwards?(A.sibling=i.child,i.child=A):(a=v.last,a!==null?a.sibling=A:i.child=A,v.last=A)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Z(),i.sibling=null,a=Gt.current,Ot(Gt,u?a&1|2:a&1),i):(yn(i),null);case 22:case 23:return Uu(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(yn(i),i.subtreeFlags&6&&(i.flags|=8192)):yn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Iv(n,i){switch(Wc(i),i.tag){case 1:return On(i.type)&&Ga(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Us(),Bt(Fn),Bt(_n),iu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return tu(i),null;case 13:if(Bt(Gt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(Gt),null;case 4:return Us(),null;case 10:return Zc(i.type._context),null;case 22:case 23:return Uu(),null;case 24:return null;default:return null}}var cl=!1,Sn=!1,Uv=typeof WeakSet=="function"?WeakSet:Set,je=null;function Os(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){qt(n,i,u)}else a.current=null}function Eu(n,i,a){try{a()}catch(u){qt(n,i,u)}}var Vp=!1;function Fv(n,i){if(Uc=Ca,n=yd(),Ac(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var p=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var A=0,B=-1,X=-1,le=0,Se=0,Me=n,ye=null;t:for(;;){for(var ze;Me!==a||p!==0&&Me.nodeType!==3||(B=A+p),Me!==v||u!==0&&Me.nodeType!==3||(X=A+u),Me.nodeType===3&&(A+=Me.nodeValue.length),(ze=Me.firstChild)!==null;)ye=Me,Me=ze;for(;;){if(Me===n)break t;if(ye===a&&++le===p&&(B=A),ye===v&&++Se===u&&(X=A),(ze=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=ze}a=B===-1||X===-1?null:{start:B,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(Fc={focusedElem:n,selectionRange:a},Ca=!1,je=i;je!==null;)if(i=je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,je=n;else for(;je!==null;){i=je;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ze=qe.memoizedProps,Kt=qe.memoizedState,ie=i.stateNode,K=ie.getSnapshotBeforeUpdate(i.elementType===i.type?Ze:fi(i.type,Ze),Kt);ie.__reactInternalSnapshotBeforeUpdate=K}break;case 3:var ae=i.stateNode.containerInfo;ae.nodeType===1?ae.textContent="":ae.nodeType===9&&ae.documentElement&&ae.removeChild(ae.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ce){qt(i,i.return,Ce)}if(n=i.sibling,n!==null){n.return=i.return,je=n;break}je=i.return}return qe=Vp,Vp=!1,qe}function Xo(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&Eu(i,a,v)}p=p.next}while(p!==u)}}function ul(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function wu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Gp(n){var i=n.alternate;i!==null&&(n.alternate=null,Gp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ei],delete i[Uo],delete i[Bc],delete i[_v],delete i[xv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Wp(n){return n.tag===5||n.tag===3||n.tag===4}function jp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Wp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Tu(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ha));else if(u!==4&&(n=n.child,n!==null))for(Tu(n,i,a),n=n.sibling;n!==null;)Tu(n,i,a),n=n.sibling}function bu(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(bu(n,i,a),n=n.sibling;n!==null;)bu(n,i,a),n=n.sibling}var fn=null,di=!1;function mr(n,i,a){for(a=a.child;a!==null;)Xp(n,i,a),a=a.sibling}function Xp(n,i,a){if(ft&&typeof ft.onCommitFiberUnmount=="function")try{ft.onCommitFiberUnmount(et,a)}catch{}switch(a.tag){case 5:Sn||Os(a,i);case 6:var u=fn,p=di;fn=null,mr(n,i,a),fn=u,di=p,fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):fn.removeChild(a.stateNode));break;case 18:fn!==null&&(di?(n=fn,a=a.stateNode,n.nodeType===8?zc(n.parentNode,a):n.nodeType===1&&zc(n,a),wo(n)):zc(fn,a.stateNode));break;case 4:u=fn,p=di,fn=a.stateNode.containerInfo,di=!0,mr(n,i,a),fn=u,di=p;break;case 0:case 11:case 14:case 15:if(!Sn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var v=p,A=v.destroy;v=v.tag,A!==void 0&&((v&2)!==0||(v&4)!==0)&&Eu(a,i,A),p=p.next}while(p!==u)}mr(n,i,a);break;case 1:if(!Sn&&(Os(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(B){qt(a,i,B)}mr(n,i,a);break;case 21:mr(n,i,a);break;case 22:a.mode&1?(Sn=(u=Sn)||a.memoizedState!==null,mr(n,i,a),Sn=u):mr(n,i,a);break;default:mr(n,i,a)}}function Yp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Uv),i.forEach(function(u){var p=jv.bind(null,n,u);a.has(u)||(a.add(u),u.then(p,p))})}}function pi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var p=a[u];try{var v=n,A=i,B=A;e:for(;B!==null;){switch(B.tag){case 5:fn=B.stateNode,di=!1;break e;case 3:fn=B.stateNode.containerInfo,di=!0;break e;case 4:fn=B.stateNode.containerInfo,di=!0;break e}B=B.return}if(fn===null)throw Error(t(160));Xp(v,A,p),fn=null,di=!1;var X=p.alternate;X!==null&&(X.return=null),p.return=null}catch(le){qt(p,i,le)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)qp(i,n),i=i.sibling}function qp(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(pi(i,n),bi(n),u&4){try{Xo(3,n,n.return),ul(3,n)}catch(Ze){qt(n,n.return,Ze)}try{Xo(5,n,n.return)}catch(Ze){qt(n,n.return,Ze)}}break;case 1:pi(i,n),bi(n),u&512&&a!==null&&Os(a,a.return);break;case 5:if(pi(i,n),bi(n),u&512&&a!==null&&Os(a,a.return),n.flags&32){var p=n.stateNode;try{pt(p,"")}catch(Ze){qt(n,n.return,Ze)}}if(u&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,A=a!==null?a.memoizedProps:v,B=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{B==="input"&&v.type==="radio"&&v.name!=null&&Ee(p,v),ut(B,A);var le=ut(B,v);for(A=0;A<X.length;A+=2){var Se=X[A],Me=X[A+1];Se==="style"?ot(p,Me):Se==="dangerouslySetInnerHTML"?Ve(p,Me):Se==="children"?pt(p,Me):R(p,Se,Me,le)}switch(B){case"input":He(p,v);break;case"textarea":de(p,v);break;case"select":var ye=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var ze=v.value;ze!=null?F(p,!!v.multiple,ze,!1):ye!==!!v.multiple&&(v.defaultValue!=null?F(p,!!v.multiple,v.defaultValue,!0):F(p,!!v.multiple,v.multiple?[]:"",!1))}p[Uo]=v}catch(Ze){qt(n,n.return,Ze)}}break;case 6:if(pi(i,n),bi(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(Ze){qt(n,n.return,Ze)}}break;case 3:if(pi(i,n),bi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{wo(i.containerInfo)}catch(Ze){qt(n,n.return,Ze)}break;case 4:pi(i,n),bi(n);break;case 13:pi(i,n),bi(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(Cu=Z())),u&4&&Yp(n);break;case 22:if(Se=a!==null&&a.memoizedState!==null,n.mode&1?(Sn=(le=Sn)||Se,pi(i,n),Sn=le):pi(i,n),bi(n),u&8192){if(le=n.memoizedState!==null,(n.stateNode.isHidden=le)&&!Se&&(n.mode&1)!==0)for(je=n,Se=n.child;Se!==null;){for(Me=je=Se;je!==null;){switch(ye=je,ze=ye.child,ye.tag){case 0:case 11:case 14:case 15:Xo(4,ye,ye.return);break;case 1:Os(ye,ye.return);var qe=ye.stateNode;if(typeof qe.componentWillUnmount=="function"){u=ye,a=ye.return;try{i=u,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ze){qt(u,a,Ze)}}break;case 5:Os(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Kp(Me);continue}}ze!==null?(ze.return=ye,je=ze):Kp(Me)}Se=Se.sibling}e:for(Se=null,Me=n;;){if(Me.tag===5){if(Se===null){Se=Me;try{p=Me.stateNode,le?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(B=Me.stateNode,X=Me.memoizedProps.style,A=X!=null&&X.hasOwnProperty("display")?X.display:null,B.style.display=it("display",A))}catch(Ze){qt(n,n.return,Ze)}}}else if(Me.tag===6){if(Se===null)try{Me.stateNode.nodeValue=le?"":Me.memoizedProps}catch(Ze){qt(n,n.return,Ze)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;Se===Me&&(Se=null),Me=Me.return}Se===Me&&(Se=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:pi(i,n),bi(n),u&4&&Yp(n);break;case 21:break;default:pi(i,n),bi(n)}}function bi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Wp(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(pt(p,""),u.flags&=-33);var v=jp(n);bu(n,v,p);break;case 3:case 4:var A=u.stateNode.containerInfo,B=jp(n);Tu(n,B,A);break;default:throw Error(t(161))}}catch(X){qt(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Ov(n,i,a){je=n,$p(n)}function $p(n,i,a){for(var u=(n.mode&1)!==0;je!==null;){var p=je,v=p.child;if(p.tag===22&&u){var A=p.memoizedState!==null||cl;if(!A){var B=p.alternate,X=B!==null&&B.memoizedState!==null||Sn;B=cl;var le=Sn;if(cl=A,(Sn=X)&&!le)for(je=p;je!==null;)A=je,X=A.child,A.tag===22&&A.memoizedState!==null?Jp(p):X!==null?(X.return=A,je=X):Jp(p);for(;v!==null;)je=v,$p(v),v=v.sibling;je=p,cl=B,Sn=le}Zp(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,je=v):Zp(n)}}function Zp(n){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Sn||ul(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Sn)if(a===null)u.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);u.componentDidUpdate(p,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&Kd(i,v,u);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Kd(i,A,a)}break;case 5:var B=i.stateNode;if(a===null&&i.flags&4){a=B;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&a.focus();break;case"img":X.src&&(a.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var le=i.alternate;if(le!==null){var Se=le.memoizedState;if(Se!==null){var Me=Se.dehydrated;Me!==null&&wo(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||i.flags&512&&wu(i)}catch(ye){qt(i,i.return,ye)}}if(i===n){je=null;break}if(a=i.sibling,a!==null){a.return=i.return,je=a;break}je=i.return}}function Kp(n){for(;je!==null;){var i=je;if(i===n){je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,je=a;break}je=i.return}}function Jp(n){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ul(4,i)}catch(X){qt(i,a,X)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var p=i.return;try{u.componentDidMount()}catch(X){qt(i,p,X)}}var v=i.return;try{wu(i)}catch(X){qt(i,v,X)}break;case 5:var A=i.return;try{wu(i)}catch(X){qt(i,A,X)}}}catch(X){qt(i,i.return,X)}if(i===n){je=null;break}var B=i.sibling;if(B!==null){B.return=i.return,je=B;break}je=i.return}}var kv=Math.ceil,hl=w.ReactCurrentDispatcher,Au=w.ReactCurrentOwner,ii=w.ReactCurrentBatchConfig,At=0,ln=null,Jt=null,dn=0,Yn=0,ks=ur(0),nn=0,Yo=null,$r=0,fl=0,Ru=0,qo=null,zn=null,Cu=0,zs=1/0,Bi=null,dl=!1,Pu=null,gr=null,pl=!1,vr=null,ml=0,$o=0,Lu=null,gl=-1,vl=0;function Pn(){return(At&6)!==0?Z():gl!==-1?gl:gl=Z()}function _r(n){return(n.mode&1)===0?1:(At&2)!==0&&dn!==0?dn&-dn:Sv.transition!==null?(vl===0&&(vl=Rn()),vl):(n=Mt,n!==0||(n=window.event,n=n===void 0?16:ed(n.type)),n)}function mi(n,i,a,u){if(50<$o)throw $o=0,Lu=null,Error(t(185));Zt(n,a,u),((At&2)===0||n!==ln)&&(n===ln&&((At&2)===0&&(fl|=a),nn===4&&xr(n,dn)),Bn(n,u),a===1&&At===0&&(i.mode&1)===0&&(zs=Z()+500,ja&&fr()))}function Bn(n,i){var a=n.callbackNode;Br(n,i);var u=ci(n,n===ln?dn:0);if(u===0)a!==null&&ee(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&ee(a),i===1)n.tag===0?yv(em.bind(null,n)):zd(em.bind(null,n)),gv(function(){(At&6)===0&&fr()}),a=null;else{switch(Xf(u)){case 1:a=Ie;break;case 4:a=Ge;break;case 16:a=We;break;case 536870912:a=lt;break;default:a=We}a=lm(a,Qp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Qp(n,i){if(gl=-1,vl=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Bs()&&n.callbackNode!==a)return null;var u=ci(n,n===ln?dn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=_l(n,u);else{i=u;var p=At;At|=2;var v=nm();(ln!==n||dn!==i)&&(Bi=null,zs=Z()+500,Kr(n,i));do try{Hv();break}catch(B){tm(n,B)}while(!0);$c(),hl.current=v,At=p,Jt!==null?i=0:(ln=null,dn=0,i=nn)}if(i!==0){if(i===2&&(p=It(n),p!==0&&(u=p,i=Du(n,p))),i===1)throw a=Yo,Kr(n,0),xr(n,u),Bn(n,Z()),a;if(i===6)xr(n,u);else{if(p=n.current.alternate,(u&30)===0&&!zv(p)&&(i=_l(n,u),i===2&&(v=It(n),v!==0&&(u=v,i=Du(n,v))),i===1))throw a=Yo,Kr(n,0),xr(n,u),Bn(n,Z()),a;switch(n.finishedWork=p,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Jr(n,zn,Bi);break;case 3:if(xr(n,u),(u&130023424)===u&&(i=Cu+500-Z(),10<i)){if(ci(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){Pn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=kc(Jr.bind(null,n,zn,Bi),i);break}Jr(n,zn,Bi);break;case 4:if(xr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,p=-1;0<u;){var A=31-Ct(u);v=1<<A,A=i[A],A>p&&(p=A),u&=~v}if(u=p,u=Z()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*kv(u/1960))-u,10<u){n.timeoutHandle=kc(Jr.bind(null,n,zn,Bi),u);break}Jr(n,zn,Bi);break;case 5:Jr(n,zn,Bi);break;default:throw Error(t(329))}}}return Bn(n,Z()),n.callbackNode===a?Qp.bind(null,n):null}function Du(n,i){var a=qo;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=_l(n,i),n!==2&&(i=zn,zn=a,i!==null&&Nu(i)),n}function Nu(n){zn===null?zn=n:zn.push.apply(zn,n)}function zv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var p=a[u],v=p.getSnapshot;p=p.value;try{if(!ui(v(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xr(n,i){for(i&=~Ru,i&=~fl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Ct(i),u=1<<a;n[a]=-1,i&=~u}}function em(n){if((At&6)!==0)throw Error(t(327));Bs();var i=ci(n,0);if((i&1)===0)return Bn(n,Z()),null;var a=_l(n,i);if(n.tag!==0&&a===2){var u=It(n);u!==0&&(i=u,a=Du(n,u))}if(a===1)throw a=Yo,Kr(n,0),xr(n,i),Bn(n,Z()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Jr(n,zn,Bi),Bn(n,Z()),null}function Iu(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(zs=Z()+500,ja&&fr())}}function Zr(n){vr!==null&&vr.tag===0&&(At&6)===0&&Bs();var i=At;At|=1;var a=ii.transition,u=Mt;try{if(ii.transition=null,Mt=1,n)return n()}finally{Mt=u,ii.transition=a,At=i,(At&6)===0&&fr()}}function Uu(){Yn=ks.current,Bt(ks)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,mv(a)),Jt!==null)for(a=Jt.return;a!==null;){var u=a;switch(Wc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Ga();break;case 3:Us(),Bt(Fn),Bt(_n),iu();break;case 5:tu(u);break;case 4:Us();break;case 13:Bt(Gt);break;case 19:Bt(Gt);break;case 10:Zc(u.type._context);break;case 22:case 23:Uu()}a=a.return}if(ln=n,Jt=n=yr(n.current,null),dn=Yn=i,nn=0,Yo=null,Ru=fl=$r=0,zn=qo=null,Xr!==null){for(i=0;i<Xr.length;i++)if(a=Xr[i],u=a.interleaved,u!==null){a.interleaved=null;var p=u.next,v=a.pending;if(v!==null){var A=v.next;v.next=p,u.next=A}a.pending=u}Xr=null}return n}function tm(n,i){do{var a=Jt;try{if($c(),tl.current=sl,nl){for(var u=Wt.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}nl=!1}if(qr=0,an=tn=Wt=null,Ho=!1,Vo=0,Au.current=null,a===null||a.return===null){nn=1,Yo=i,Jt=null;break}e:{var v=n,A=a.return,B=a,X=i;if(i=dn,B.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var le=X,Se=B,Me=Se.tag;if((Se.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=Se.alternate;ye?(Se.updateQueue=ye.updateQueue,Se.memoizedState=ye.memoizedState,Se.lanes=ye.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var ze=bp(A);if(ze!==null){ze.flags&=-257,Ap(ze,A,B,v,i),ze.mode&1&&Tp(v,le,i),i=ze,X=le;var qe=i.updateQueue;if(qe===null){var Ze=new Set;Ze.add(X),i.updateQueue=Ze}else qe.add(X);break e}else{if((i&1)===0){Tp(v,le,i),Fu();break e}X=Error(t(426))}}else if(Vt&&B.mode&1){var Kt=bp(A);if(Kt!==null){(Kt.flags&65536)===0&&(Kt.flags|=256),Ap(Kt,A,B,v,i),Yc(Fs(X,B));break e}}v=X=Fs(X,B),nn!==4&&(nn=2),qo===null?qo=[v]:qo.push(v),v=A;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var ie=Ep(v,X,i);Zd(v,ie);break e;case 1:B=X;var K=v.type,ae=v.stateNode;if((v.flags&128)===0&&(typeof K.getDerivedStateFromError=="function"||ae!==null&&typeof ae.componentDidCatch=="function"&&(gr===null||!gr.has(ae)))){v.flags|=65536,i&=-i,v.lanes|=i;var Ce=wp(v,B,i);Zd(v,Ce);break e}}v=v.return}while(v!==null)}rm(a)}catch(Qe){i=Qe,Jt===a&&a!==null&&(Jt=a=a.return);continue}break}while(!0)}function nm(){var n=hl.current;return hl.current=sl,n===null?sl:n}function Fu(){(nn===0||nn===3||nn===2)&&(nn=4),ln===null||($r&268435455)===0&&(fl&268435455)===0||xr(ln,dn)}function _l(n,i){var a=At;At|=2;var u=nm();(ln!==n||dn!==i)&&(Bi=null,Kr(n,i));do try{Bv();break}catch(p){tm(n,p)}while(!0);if($c(),At=a,hl.current=u,Jt!==null)throw Error(t(261));return ln=null,dn=0,nn}function Bv(){for(;Jt!==null;)im(Jt)}function Hv(){for(;Jt!==null&&!ce();)im(Jt)}function im(n){var i=am(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?rm(n):Jt=i,Au.current=null}function rm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Nv(a,i,Yn),a!==null){Jt=a;return}}else{if(a=Iv(a,i),a!==null){a.flags&=32767,Jt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{nn=6,Jt=null;return}}if(i=i.sibling,i!==null){Jt=i;return}Jt=i=n}while(i!==null);nn===0&&(nn=5)}function Jr(n,i,a){var u=Mt,p=ii.transition;try{ii.transition=null,Mt=1,Vv(n,i,a,u)}finally{ii.transition=p,Mt=u}return null}function Vv(n,i,a,u){do Bs();while(vr!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(vn(n,v),n===ln&&(Jt=ln=null,dn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||pl||(pl=!0,lm(We,function(){return Bs(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=ii.transition,ii.transition=null;var A=Mt;Mt=1;var B=At;At|=4,Au.current=null,Fv(n,a),qp(a,n),lv(Fc),Ca=!!Uc,Fc=Uc=null,n.current=a,Ov(a),ue(),At=B,Mt=A,ii.transition=v}else n.current=a;if(pl&&(pl=!1,vr=n,ml=p),v=n.pendingLanes,v===0&&(gr=null),Rt(a.stateNode),Bn(n,Z()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],u(p.value,{componentStack:p.stack,digest:p.digest});if(dl)throw dl=!1,n=Pu,Pu=null,n;return(ml&1)!==0&&n.tag!==0&&Bs(),v=n.pendingLanes,(v&1)!==0?n===Lu?$o++:($o=0,Lu=n):$o=0,fr(),null}function Bs(){if(vr!==null){var n=Xf(ml),i=ii.transition,a=Mt;try{if(ii.transition=null,Mt=16>n?16:n,vr===null)var u=!1;else{if(n=vr,vr=null,ml=0,(At&6)!==0)throw Error(t(331));var p=At;for(At|=4,je=n.current;je!==null;){var v=je,A=v.child;if((je.flags&16)!==0){var B=v.deletions;if(B!==null){for(var X=0;X<B.length;X++){var le=B[X];for(je=le;je!==null;){var Se=je;switch(Se.tag){case 0:case 11:case 15:Xo(8,Se,v)}var Me=Se.child;if(Me!==null)Me.return=Se,je=Me;else for(;je!==null;){Se=je;var ye=Se.sibling,ze=Se.return;if(Gp(Se),Se===le){je=null;break}if(ye!==null){ye.return=ze,je=ye;break}je=ze}}}var qe=v.alternate;if(qe!==null){var Ze=qe.child;if(Ze!==null){qe.child=null;do{var Kt=Ze.sibling;Ze.sibling=null,Ze=Kt}while(Ze!==null)}}je=v}}if((v.subtreeFlags&2064)!==0&&A!==null)A.return=v,je=A;else e:for(;je!==null;){if(v=je,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Xo(9,v,v.return)}var ie=v.sibling;if(ie!==null){ie.return=v.return,je=ie;break e}je=v.return}}var K=n.current;for(je=K;je!==null;){A=je;var ae=A.child;if((A.subtreeFlags&2064)!==0&&ae!==null)ae.return=A,je=ae;else e:for(A=K;je!==null;){if(B=je,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:ul(9,B)}}catch(Qe){qt(B,B.return,Qe)}if(B===A){je=null;break e}var Ce=B.sibling;if(Ce!==null){Ce.return=B.return,je=Ce;break e}je=B.return}}if(At=p,fr(),ft&&typeof ft.onPostCommitFiberRoot=="function")try{ft.onPostCommitFiberRoot(et,n)}catch{}u=!0}return u}finally{Mt=a,ii.transition=i}}return!1}function sm(n,i,a){i=Fs(a,i),i=Ep(n,i,1),n=pr(n,i,1),i=Pn(),n!==null&&(Zt(n,1,i),Bn(n,i))}function qt(n,i,a){if(n.tag===3)sm(n,n,a);else for(;i!==null;){if(i.tag===3){sm(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(gr===null||!gr.has(u))){n=Fs(a,n),n=wp(i,n,1),i=pr(i,n,1),n=Pn(),i!==null&&(Zt(i,1,n),Bn(i,n));break}}i=i.return}}function Gv(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,ln===n&&(dn&a)===a&&(nn===4||nn===3&&(dn&130023424)===dn&&500>Z()-Cu?Kr(n,0):Ru|=a),Bn(n,i)}function om(n,i){i===0&&((n.mode&1)===0?i=1:(i=wt,wt<<=1,(wt&130023424)===0&&(wt=4194304)));var a=Pn();n=Oi(n,i),n!==null&&(Zt(n,i,a),Bn(n,a))}function Wv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),om(n,a)}function jv(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),om(n,a)}var am;am=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Fn.current)kn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return kn=!1,Dv(n,i,a);kn=(n.flags&131072)!==0}else kn=!1,Vt&&(i.flags&1048576)!==0&&Bd(i,Ya,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;ll(n,i),n=i.pendingProps;var p=Rs(i,_n.current);Is(i,a),p=ou(null,i,u,n,p,a);var v=au();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,On(u)?(v=!0,Wa(i)):v=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Qc(i),p.updater=ol,i.stateNode=p,p._reactInternals=i,du(i,u,n,a),i=vu(null,i,u,!0,v,a)):(i.tag=0,Vt&&v&&Gc(i),Cn(null,i,p,a),i=i.child),i;case 16:u=i.elementType;e:{switch(ll(n,i),n=i.pendingProps,p=u._init,u=p(u._payload),i.type=u,p=i.tag=Yv(u),n=fi(u,n),p){case 0:i=gu(null,i,u,n,a);break e;case 1:i=Np(null,i,u,n,a);break e;case 11:i=Rp(null,i,u,n,a);break e;case 14:i=Cp(null,i,u,fi(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:fi(u,p),gu(n,i,u,p,a);case 1:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:fi(u,p),Np(n,i,u,p,a);case 3:e:{if(Ip(i),n===null)throw Error(t(387));u=i.pendingProps,v=i.memoizedState,p=v.element,$d(n,i),Qa(i,u,null,a);var A=i.memoizedState;if(u=A.element,v.isDehydrated)if(v={element:u,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){p=Fs(Error(t(423)),i),i=Up(n,i,u,a,p);break e}else if(u!==p){p=Fs(Error(t(424)),i),i=Up(n,i,u,a,p);break e}else for(Xn=cr(i.stateNode.containerInfo.firstChild),jn=i,Vt=!0,hi=null,a=Yd(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),u===p){i=zi(n,i,a);break e}Cn(n,i,u,a)}i=i.child}return i;case 5:return Jd(i),n===null&&Xc(i),u=i.type,p=i.pendingProps,v=n!==null?n.memoizedProps:null,A=p.children,Oc(u,p)?A=null:v!==null&&Oc(u,v)&&(i.flags|=32),Dp(n,i),Cn(n,i,A,a),i.child;case 6:return n===null&&Xc(i),null;case 13:return Fp(n,i,a);case 4:return eu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ds(i,null,u,a):Cn(n,i,u,a),i.child;case 11:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:fi(u,p),Rp(n,i,u,p,a);case 7:return Cn(n,i,i.pendingProps,a),i.child;case 8:return Cn(n,i,i.pendingProps.children,a),i.child;case 12:return Cn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,p=i.pendingProps,v=i.memoizedProps,A=p.value,Ot(Za,u._currentValue),u._currentValue=A,v!==null)if(ui(v.value,A)){if(v.children===p.children&&!Fn.current){i=zi(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var B=v.dependencies;if(B!==null){A=v.child;for(var X=B.firstContext;X!==null;){if(X.context===u){if(v.tag===1){X=ki(-1,a&-a),X.tag=2;var le=v.updateQueue;if(le!==null){le=le.shared;var Se=le.pending;Se===null?X.next=X:(X.next=Se.next,Se.next=X),le.pending=X}}v.lanes|=a,X=v.alternate,X!==null&&(X.lanes|=a),Kc(v.return,a,i),B.lanes|=a;break}X=X.next}}else if(v.tag===10)A=v.type===i.type?null:v.child;else if(v.tag===18){if(A=v.return,A===null)throw Error(t(341));A.lanes|=a,B=A.alternate,B!==null&&(B.lanes|=a),Kc(A,a,i),A=v.sibling}else A=v.child;if(A!==null)A.return=v;else for(A=v;A!==null;){if(A===i){A=null;break}if(v=A.sibling,v!==null){v.return=A.return,A=v;break}A=A.return}v=A}Cn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,u=i.pendingProps.children,Is(i,a),p=ti(p),u=u(p),i.flags|=1,Cn(n,i,u,a),i.child;case 14:return u=i.type,p=fi(u,i.pendingProps),p=fi(u.type,p),Cp(n,i,u,p,a);case 15:return Pp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:fi(u,p),ll(n,i),i.tag=1,On(u)?(n=!0,Wa(i)):n=!1,Is(i,a),Sp(i,u,p),du(i,u,p,a),vu(null,i,u,!0,n,a);case 19:return kp(n,i,a);case 22:return Lp(n,i,a)}throw Error(t(156,i.tag))};function lm(n,i){return L(n,i)}function Xv(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,a,u){return new Xv(n,i,a,u)}function Ou(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Yv(n){if(typeof n=="function")return Ou(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===Q)return 14}return 2}function yr(n,i){var a=n.alternate;return a===null?(a=ri(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function xl(n,i,a,u,p,v){var A=2;if(u=n,typeof n=="function")Ou(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case I:return Qr(a.children,p,v,i);case D:A=8,p|=8;break;case T:return n=ri(12,a,i,p|2),n.elementType=T,n.lanes=v,n;case H:return n=ri(13,a,i,p),n.elementType=H,n.lanes=v,n;case j:return n=ri(19,a,i,p),n.elementType=j,n.lanes=v,n;case se:return yl(a,p,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case E:A=10;break e;case U:A=9;break e;case Y:A=11;break e;case Q:A=14;break e;case $:A=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(A,a,i,p),i.elementType=n,i.type=u,i.lanes=v,i}function Qr(n,i,a,u){return n=ri(7,n,u,i),n.lanes=a,n}function yl(n,i,a,u){return n=ri(22,n,u,i),n.elementType=se,n.lanes=a,n.stateNode={isHidden:!1},n}function ku(n,i,a){return n=ri(6,n,null,i),n.lanes=a,n}function zu(n,i,a){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function qv(n,i,a,u,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gn(0),this.expirationTimes=gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gn(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Bu(n,i,a,u,p,v,A,B,X){return n=new qv(n,i,a,B,X),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ri(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qc(v),n}function $v(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function cm(n){if(!n)return hr;n=n._reactInternals;e:{if(Mi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(On(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(On(a))return Od(n,a,i)}return i}function um(n,i,a,u,p,v,A,B,X){return n=Bu(a,u,!0,n,p,v,A,B,X),n.context=cm(null),a=n.current,u=Pn(),p=_r(a),v=ki(u,p),v.callback=i??null,pr(a,v,p),n.current.lanes=p,Zt(n,p,u),Bn(n,u),n}function Sl(n,i,a,u){var p=i.current,v=Pn(),A=_r(p);return a=cm(a),i.context===null?i.context=a:i.pendingContext=a,i=ki(v,A),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=pr(p,i,A),n!==null&&(mi(n,p,A,v),Ja(n,p,A)),A}function Ml(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function hm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Hu(n,i){hm(n,i),(n=n.alternate)&&hm(n,i)}function Zv(){return null}var fm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Vu(n){this._internalRoot=n}El.prototype.render=Vu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Sl(n,i,null,null)},El.prototype.unmount=Vu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Zr(function(){Sl(null,n,null,null)}),i[Ni]=null}};function El(n){this._internalRoot=n}El.prototype.unstable_scheduleHydration=function(n){if(n){var i=$f();n={blockedOn:null,target:n,priority:i};for(var a=0;a<or.length&&i!==0&&i<or[a].priority;a++);or.splice(a,0,n),a===0&&Jf(n)}};function Gu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function wl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function dm(){}function Kv(n,i,a,u,p){if(p){if(typeof u=="function"){var v=u;u=function(){var le=Ml(A);v.call(le)}}var A=um(i,u,n,0,null,!1,!1,"",dm);return n._reactRootContainer=A,n[Ni]=A.current,No(n.nodeType===8?n.parentNode:n),Zr(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var B=u;u=function(){var le=Ml(X);B.call(le)}}var X=Bu(n,0,!1,null,null,!1,!1,"",dm);return n._reactRootContainer=X,n[Ni]=X.current,No(n.nodeType===8?n.parentNode:n),Zr(function(){Sl(i,X,a,u)}),X}function Tl(n,i,a,u,p){var v=a._reactRootContainer;if(v){var A=v;if(typeof p=="function"){var B=p;p=function(){var X=Ml(A);B.call(X)}}Sl(i,A,n,p)}else A=Kv(a,i,n,p,u);return Ml(A)}Yf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=hn(i.pendingLanes);a!==0&&(Hr(i,a|1),Bn(i,Z()),(At&6)===0&&(zs=Z()+500,fr()))}break;case 13:Zr(function(){var u=Oi(n,1);if(u!==null){var p=Pn();mi(u,n,1,p)}}),Hu(n,1)}},pc=function(n){if(n.tag===13){var i=Oi(n,134217728);if(i!==null){var a=Pn();mi(i,n,134217728,a)}Hu(n,134217728)}},qf=function(n){if(n.tag===13){var i=_r(n),a=Oi(n,i);if(a!==null){var u=Pn();mi(a,n,i,u)}Hu(n,i)}},$f=function(){return Mt},Zf=function(n,i){var a=Mt;try{return Mt=n,i()}finally{Mt=a}},Ne=function(n,i,a){switch(i){case"input":if(He(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var p=Va(u);if(!p)throw Error(t(90));_e(u),He(u,p)}}}break;case"textarea":de(n,a);break;case"select":i=a.value,i!=null&&F(n,!!a.multiple,i,!1)}},kt=Iu,en=Zr;var Jv={usingClientEntryPoint:!1,Events:[Fo,bs,Va,Oe,ht,Iu]},Zo={findFiberByHostInstance:Vr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Qv={bundleType:Zo.bundleType,version:Zo.version,rendererPackageName:Zo.rendererPackageName,rendererConfig:Zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ta(n),n===null?null:n.stateNode},findFiberByHostInstance:Zo.findFiberByHostInstance||Zv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{et=bl.inject(Qv),ft=bl}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jv,Hn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gu(i))throw Error(t(200));return $v(n,i,null,a)},Hn.createRoot=function(n,i){if(!Gu(n))throw Error(t(299));var a=!1,u="",p=fm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Bu(n,1,!1,null,null,a,!1,u,p),n[Ni]=i.current,No(n.nodeType===8?n.parentNode:n),new Vu(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Ta(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return Zr(n)},Hn.hydrate=function(n,i,a){if(!wl(i))throw Error(t(200));return Tl(null,n,i,!0,a)},Hn.hydrateRoot=function(n,i,a){if(!Gu(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,p=!1,v="",A=fm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=um(i,null,n,1,a??null,p,!1,v,A),n[Ni]=i.current,No(n),u)for(n=0;n<u.length;n++)a=u[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new El(i)},Hn.render=function(n,i,a){if(!wl(i))throw Error(t(200));return Tl(null,n,i,!1,a)},Hn.unmountComponentAtNode=function(n){if(!wl(n))throw Error(t(40));return n._reactRootContainer?(Zr(function(){Tl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ni]=null})}),!0):!1},Hn.unstable_batchedUpdates=Iu,Hn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!wl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Tl(n,i,a,!1,u)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var Sm;function a_(){if(Sm)return Xu.exports;Sm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Xu.exports=o_(),Xu.exports}var Mm;function l_(){if(Mm)return Al;Mm=1;var s=a_();return Al.createRoot=s.createRoot,Al.hydrateRoot=s.hydrateRoot,Al}var c_=l_();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=mt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...h},f)=>mt.createElement("svg",{ref:f,...h_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Dg("lucide",o),...h},[...c.map(([d,m])=>mt.createElement(d,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mn=(s,e)=>{const t=mt.forwardRef(({className:r,...o},l)=>mt.createElement(f_,{ref:l,iconNode:e,className:Dg(`lucide-${u_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=mn("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=mn("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=mn("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=mn("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=mn("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=mn("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=mn("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=mn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=mn("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=mn("Frame",[["line",{x1:"22",x2:"2",y1:"6",y2:"6",key:"15w7dq"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18",key:"1ip48p"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22",key:"a2lnyx"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22",key:"8vb6jd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=mn("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=mn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=mn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=mn("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=mn("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=mn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=mn("Video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]),Jo={"4:5":{id:"4:5",label:"4:5",platformHint:"IG / LinkedIn Feed",width:1080,height:1350},"1:1":{id:"1:1",label:"1:1",platformHint:"Square / X (Twitter)",width:1080,height:1080},"9:16":{id:"9:16",label:"9:16",platformHint:"Mobile / Reels / Shorts",width:1080,height:1920},"16:9":{id:"16:9",label:"16:9",platformHint:"Desktop / YouTube",width:1920,height:1080}},os={material:{id:"material",label:"Materials & Optics",badgePrefix:"MAT",accentHex:"#38bdf8",borderHex:"#7dd3fc",secondaryHex:"#0284c7",description:"Precision hairline frame for surface, refraction, and reflection prompts."},camera:{id:"camera",label:"Camera & Space",badgePrefix:"CAM",accentHex:"#f59e0b",borderHex:"#fcd34d",secondaryHex:"#d97706",description:"Viewfinder corner brackets and focal ticks for spatial motion prompts."},tactile:{id:"tactile",label:"Tactile & Toy Shader",badgePrefix:"TOY",accentHex:"#fb7185",borderHex:"#fda4af",secondaryHex:"#e11d48",description:"Soft rounded double-capsule frame for clay, matte plastic, and friendly 3D."},typography:{id:"typography",label:"Type & UI",badgePrefix:"UI",accentHex:"#34d399",borderHex:"#6ee7b7",secondaryHex:"#059669",description:"Editorial rule frame for spatial typography and graphic interfaces."}},to=[{id:"glassmorphic",number:"01",promptKeyword:"Glassmorphic",title:'Refractive "FRAGILE" Badge',summary:"Frosted optical acrylic in natural daylight—real physical transmission bending the meadow & marble behind crisp typography.",category:"material",durationSec:6,designElement:"Frosted glass shipping label + optical magnifying loupe ring",cleverHook:'A "FRAGILE" label made of real refractive glass—daylight meadow grass and marble pedestal bend behind the frosted panel as a crystal loupe sweeps across the typography.',bestUseCases:["SaaS feature callouts & floating UI cards that need hierarchy without hiding the hero visual","Fintech, security, or luxury product reveals emphasizing clarity and precision","Overlaid captions or badges over busy photography and daylight video footage"],tags:["refraction","acrylic","IOR","UI badge","daylight"],aiPromptFormula:'"glassmorphic frosted acrylic badge reading FRAGILE, real optical refraction, IOR 1.48, crisp beveled edges, sunlit outdoor meadow reflections, white marble pedestal"',proTip:"Glassmorphism falls flat on dark voids. Ask for bright natural daylight behind the glass + thickness/IOR so refraction actually has high-contrast detail to bend.",cameraDefaults:{position:[.15,1.52,3.65],target:[0,1.12,0],fov:38}},{id:"liquid-metal",number:"02",promptKeyword:"Liquid Metal",title:"Melting Precision Grid",summary:"Rigid alignment brackets yielding to undulating chrome mercury that mirrors sky blue above and grass green below.",category:"material",durationSec:6,designElement:"Architectural alignment grid & compass that melts into mercury",cleverHook:'A rigid "precision alignment" graphic that refuses to stay rigid—rippling into liquid chrome droplets that mirror the blue sky above and meadow grass below.',bestUseCases:['AI transformation, morphing state transitions, and "adaptive intelligence" brand intros',"Audio visualizers, music/creative tech promos, and hardware industrial design teasers","Contrasting rigid engineering grids against fluid, organic motion"],tags:["chrome","mercury","reflection","morph","HDRI"],aiPromptFormula:'"liquid chrome metal morphing from a minimalist geometric alignment grid, mirror finish reflecting blue sky and green meadow, seamless loop, sunlit marble pedestal"',proTip:"Mirror chrome looks like whatever surrounds it. Using an outdoor meadow HDRI gives instant horizon contrast—sky blue on top, sunlit green grass underneath.",cameraDefaults:{position:[.45,1.65,3.45],target:[0,1.08,0],fov:38}},{id:"camera-between-elements",number:"03",promptKeyword:"Camera Moving Between Elements",title:"Z-Depth Layered Poster",summary:"True spatial parallax—threading the camera through a foreground cutout aperture past midground UI cards to a hero reveal.",category:"camera",durationSec:7,designElement:"Three floating editorial UI frames arranged along Z-depth",cleverHook:"Instead of a flat zoom, the camera threads straight through an open typographic arch, glides past floating callout cards, and reveals the core emblem behind them.",bestUseCases:["Product walkthroughs & portfolio case studies transitioning from overview to hero detail","Chapter transitions in educational explainers and architectural/editorial storytelling",'Replacing generic "zoom in" prompts with cinematic foreground-midground-background depth'],tags:["parallax","dolly","Z-depth","aperture","framing"],aiPromptFormula:'"smooth dolly camera moving between floating layered graphic design cards in 3D space, parallax depth, passing through circular arch cutout, sunlit meadow stage"',proTip:'Never just prompt "zoom in." Describe foreground, midground, and background elements at different distances so the AI creates true spatial parallax.',cameraDefaults:{position:[0,1.35,4.3],target:[0,1.15,0],fov:42}},{id:"claymation-toy-shader",number:"04",promptKeyword:"Claymation / Matte Plastic",title:"Tactile Toy Toggle & Blocks",summary:"Approachable, thumb-pressed matte clay UI with rounded bevels, warm daylight shadows, and 12fps stop-motion cadence.",category:"tactile",durationSec:6,designElement:"Chunky rounded UI toggle switch & soft-matte palette blocks",cleverHook:"Cold flat UI switches reborn as squishy, thumb-pressed clay toys—animated with subtle 12fps stop-motion cadence, rounded bevels, and warm sunlit shadows.",bestUseCases:["Onboarding flows, consumer apps, and educational content that should feel warm & human","Hardware/gadget icons, playful micro-interactions, and friendly explainer thumbnails","Making technical or intimidating AI concepts feel tactile and approachable"],tags:["claymation","matte","stop-motion","toy shader","tactile"],aiPromptFormula:'"claymation matte plastic toy shader, chunky rounded UI toggle switch and geometric blocks, soft tactile surface, subtle fingerprint micro-texture, warm sunlight shadows, 12fps stop motion feel"',proTip:'Combine "matte plastic / soft roughness + rounded bevels + subtle 12fps stop-motion cadence" to make sterile 3D UI feel approachable, tactile, and handmade.',cameraDefaults:{position:[.85,1.72,3.35],target:[0,1.05,0],fov:38}}];function C_({episode:s}){const e=os[s.category];return W.jsxs("div",{className:"relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-gradient-to-b from-sky-400 via-sky-200 to-lime-600",children:[W.jsx("div",{className:"absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-sky-500/80 via-sky-300/70 to-amber-100/50"}),W.jsx("div",{className:"absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-b from-lime-700/85 to-emerald-900/95"}),W.jsx("div",{className:"absolute right-8 top-4 h-16 w-16 rounded-full bg-amber-100/60 blur-xl"}),W.jsx("div",{className:"absolute bottom-0 left-1/2 h-[34%] w-[46%] -translate-x-1/2 rounded-t-md bg-gradient-to-b from-stone-50 to-stone-200 shadow-lg ring-1 ring-black/10",children:W.jsx("div",{className:"h-2 w-full rounded-t-md bg-white/90"})}),s.id==="glassmorphic"&&W.jsx("div",{className:"absolute inset-0 flex items-center justify-center pb-5",children:W.jsxs("div",{className:"relative flex h-20 w-36 items-center justify-center rounded-xl border border-white/60 bg-white/25 shadow-lg backdrop-blur-md",children:[W.jsx("span",{className:"font-sans text-sm font-black tracking-tight text-white drop-shadow",children:"FRAGILE"}),W.jsx("div",{className:"absolute -right-2 -top-2 h-9 w-9 rounded-full border-2 border-slate-200 bg-white/20 shadow-md backdrop-blur-sm"})]})}),s.id==="liquid-metal"&&W.jsx("div",{className:"absolute inset-0 flex items-center justify-center pb-5",children:W.jsxs("div",{className:"relative flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/70",children:[W.jsx("div",{className:"h-14 w-14 rounded-[42%_58%_54%_46%/48%_42%_58%_52%] bg-gradient-to-b from-sky-100 via-slate-300 to-lime-700 shadow-xl ring-1 ring-white/80"}),W.jsx("div",{className:"absolute -left-2 top-3 h-3 w-3 rounded-full bg-gradient-to-b from-white to-slate-500 shadow"}),W.jsx("div",{className:"absolute -right-1 bottom-4 h-2.5 w-2.5 rounded-full bg-gradient-to-b from-white to-slate-500 shadow"})]})}),s.id==="camera-between-elements"&&W.jsx("div",{className:"absolute inset-0 flex items-center justify-center pb-5",children:W.jsxs("div",{className:"relative h-24 w-32",children:[W.jsx("div",{className:"absolute inset-0 rounded-lg border-2 border-amber-300/80 bg-slate-900/75"}),W.jsx("div",{className:"absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400 bg-sky-300/30"}),W.jsx("div",{className:"absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 shadow"})]})}),s.id==="claymation-toy-shader"&&W.jsx("div",{className:"absolute inset-0 flex items-center justify-center pb-5",children:W.jsx("div",{className:"relative flex h-14 w-28 items-center rounded-full bg-amber-100 p-2 shadow-lg ring-1 ring-black/10",children:W.jsx("div",{className:"flex h-full w-full items-center justify-end rounded-full bg-emerald-400 p-1",children:W.jsx("div",{className:"h-8 w-8 rounded-full bg-rose-400 shadow-md"})})})}),W.jsx("div",{className:"pointer-events-none absolute inset-2 rounded-lg border",style:{borderColor:e.borderHex}}),W.jsxs("div",{className:"absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm",children:[W.jsx("span",{className:"h-1.5 w-1.5 rounded-full",style:{backgroundColor:e.accentHex}}),e.badgePrefix," ",s.number]}),W.jsx("div",{className:"absolute bottom-3 right-3.5 rounded bg-slate-950/75 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-100",children:"inimitable.dev"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mf="171",ao={ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P_=0,wm=1,L_=2,Ng=1,Ig=2,Yi=3,Fr=0,Gn=1,ai=2,Dr=0,lo=1,Tm=2,bm=3,Am=4,D_=5,ls=100,N_=101,I_=102,U_=103,F_=104,O_=200,k_=201,z_=202,B_=203,Ph=204,Lh=205,H_=206,V_=207,G_=208,W_=209,j_=210,X_=211,Y_=212,q_=213,$_=214,Dh=0,Nh=1,Ih=2,ho=3,Uh=4,Fh=5,Oh=6,kh=7,Ug=0,Z_=1,K_=2,Nr=0,J_=1,Q_=2,ex=3,Fg=4,tx=5,nx=6,ix=7,Og=300,fo=301,po=302,oc=303,zh=304,uc=306,$i=1e3,Zi=1001,Bh=1002,Jn=1003,rx=1004,Rl=1005,Nn=1006,$u=1007,Lr=1008,er=1009,kg=1010,zg=1011,ha=1012,Ef=1013,us=1014,li=1015,Ki=1016,wf=1017,Tf=1018,mo=1020,Bg=35902,Hg=1021,Vg=1022,yi=1023,Gg=1024,Wg=1025,co=1026,go=1027,jg=1028,bf=1029,Xg=1030,Af=1031,Rf=1033,ec=33776,tc=33777,nc=33778,ic=33779,Hh=35840,Vh=35841,Gh=35842,Wh=35843,jh=36196,Xh=37492,Yh=37496,qh=37808,$h=37809,Zh=37810,Kh=37811,Jh=37812,Qh=37813,ef=37814,tf=37815,nf=37816,rf=37817,sf=37818,of=37819,af=37820,lf=37821,rc=36492,cf=36494,uf=36495,Yg=36283,hf=36284,ff=36285,df=36286,sx=3200,ox=3201,qg=0,ax=1,Cr="",wn="srgb",hs="srgb-linear",ac="linear",Ut="srgb",Hs=7680,Rm=519,lx=512,cx=513,ux=514,$g=515,hx=516,fx=517,dx=518,px=519,Cm=35044,Pm="300 es",Ji=2e3,lc=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lm=1234567;const sa=Math.PI/180,fa=180/Math.PI;function gs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function dt(s,e,t){return Math.max(e,Math.min(t,s))}function Cf(s,e){return(s%e+e)%e}function mx(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function gx(s,e,t){return s!==e?(t-s)/(e-s):0}function oa(s,e,t){return(1-t)*s+t*e}function vx(s,e,t,r){return oa(s,e,1-Math.exp(-t*r))}function _x(s,e=1){return e-Math.abs(Cf(s,e*2)-e)}function xx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function yx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Sx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Mx(s,e){return s+Math.random()*(e-s)}function Ex(s){return s*(.5-Math.random())}function wx(s){s!==void 0&&(Lm=s);let e=Lm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tx(s){return s*sa}function bx(s){return s*fa}function Ax(s){return(s&s-1)===0&&s!==0}function Rx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Px(s,e,t,r,o){const l=Math.cos,c=Math.sin,h=l(t/2),f=c(t/2),d=l((e+r)/2),m=c((e+r)/2),g=l((e-r)/2),x=c((e-r)/2),y=l((r-e)/2),M=c((r-e)/2);switch(o){case"XYX":s.set(h*m,f*g,f*x,h*d);break;case"YZY":s.set(f*x,h*m,f*g,h*d);break;case"ZXZ":s.set(f*g,f*x,h*m,h*d);break;case"XZX":s.set(h*m,f*M,f*y,h*d);break;case"YXY":s.set(f*y,h*m,f*M,h*d);break;case"ZYZ":s.set(f*M,f*y,h*m,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function no(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pf={DEG2RAD:sa,RAD2DEG:fa,generateUUID:gs,clamp:dt,euclideanModulo:Cf,mapLinear:mx,inverseLerp:gx,lerp:oa,damp:vx,pingpong:_x,smoothstep:xx,smootherstep:yx,randInt:Sx,randFloat:Mx,randFloatSpread:Ex,seededRandom:wx,degToRad:Tx,radToDeg:bx,isPowerOfTwo:Ax,ceilPowerOfTwo:Rx,floorPowerOfTwo:Cx,setQuaternionFromProperEuler:Px,normalize:Ln,denormalize:no};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(dt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,r,o,l,c,h,f,d){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,d)}set(e,t,r,o,l,c,h,f,d){const m=this.elements;return m[0]=e,m[1]=o,m[2]=h,m[3]=t,m[4]=l,m[5]=f,m[6]=r,m[7]=c,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[3],f=r[6],d=r[1],m=r[4],g=r[7],x=r[2],y=r[5],M=r[8],b=o[0],S=o[3],_=o[6],P=o[1],R=o[4],w=o[7],O=o[2],N=o[5],I=o[8];return l[0]=c*b+h*P+f*O,l[3]=c*S+h*R+f*N,l[6]=c*_+h*w+f*I,l[1]=d*b+m*P+g*O,l[4]=d*S+m*R+g*N,l[7]=d*_+m*w+g*I,l[2]=x*b+y*P+M*O,l[5]=x*S+y*R+M*N,l[8]=x*_+y*w+M*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8];return t*c*m-t*h*d-r*l*m+r*h*f+o*l*d-o*c*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8],g=m*c-h*d,x=h*f-m*l,y=d*l-c*f,M=t*g+r*x+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/M;return e[0]=g*b,e[1]=(o*d-m*r)*b,e[2]=(h*r-o*c)*b,e[3]=x*b,e[4]=(m*t-o*f)*b,e[5]=(o*l-h*t)*b,e[6]=y*b,e[7]=(r*f-d*t)*b,e[8]=(c*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,h){const f=Math.cos(l),d=Math.sin(l);return this.set(r*f,r*d,-r*(f*c+d*h)+c+e,-o*d,o*f,-o*(-d*c+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Zu=new gt;function Zg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Lx(){const s=cc("canvas");return s.style.display="block",s}const Dm={};function io(s){s in Dm||(Dm[s]=!0,console.warn(s))}function Dx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Nx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ix(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Nm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){const s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Ut&&(o.r=Qi(o.r),o.g=Qi(o.g),o.b=Qi(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Ut&&(o.r=uo(o.r),o.g=uo(o.g),o.b=uo(o.b))),o},fromWorkingColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},toWorkingColorSpace:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Cr?ac:this.spaces[o].transfer},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[hs]:{primaries:e,whitePoint:r,transfer:ac,toXYZ:Nm,fromXYZ:Im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:Nm,fromXYZ:Im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),s}const Lt=Ux();function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function uo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vs;class Fx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=cc("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=Qi(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Qi(t[r]/255)*255):t[r]=Qi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ox=0;class Kg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?l.push(Ku(o[c].image)):l.push(Ku(o[c]))}else l=Ku(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kx=0;class Tn extends ms{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,r=Zi,o=Zi,l=Nn,c=Lr,h=yi,f=er,d=Tn.DEFAULT_ANISOTROPY,m=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=gs(),this.name="",this.source=new Kg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Og)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Bh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Bh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Og;Tn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,t=0,r=0,o=1){$t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,d=f[0],m=f[4],g=f[8],x=f[1],y=f[5],M=f[9],b=f[2],S=f[6],_=f[10];if(Math.abs(m-x)<.01&&Math.abs(g-b)<.01&&Math.abs(M-S)<.01){if(Math.abs(m+x)<.1&&Math.abs(g+b)<.1&&Math.abs(M+S)<.1&&Math.abs(d+y+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(d+1)/2,w=(y+1)/2,O=(_+1)/2,N=(m+x)/4,I=(g+b)/4,D=(M+S)/4;return R>w&&R>O?R<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(R),o=N/r,l=I/r):w>O?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=N/o,l=D/o):O<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),r=I/l,o=D/l),this.set(r,o,l,t),this}let P=Math.sqrt((S-M)*(S-M)+(g-b)*(g-b)+(x-m)*(x-m));return Math.abs(P)<.001&&(P=1),this.x=(S-M)/P,this.y=(g-b)/P,this.z=(x-m)/P,this.w=Math.acos((d+y+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zx extends ms{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Tn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let h=0;h<c;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Kg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends zx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Jg extends Tn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bx extends Tn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ds{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,h){let f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];const x=l[c+0],y=l[c+1],M=l[c+2],b=l[c+3];if(h===0){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h===1){e[t+0]=x,e[t+1]=y,e[t+2]=M,e[t+3]=b;return}if(g!==b||f!==x||d!==y||m!==M){let S=1-h;const _=f*x+d*y+m*M+g*b,P=_>=0?1:-1,R=1-_*_;if(R>Number.EPSILON){const O=Math.sqrt(R),N=Math.atan2(O,_*P);S=Math.sin(S*N)/O,h=Math.sin(h*N)/O}const w=h*P;if(f=f*S+x*w,d=d*S+y*w,m=m*S+M*w,g=g*S+b*w,S===1-h){const O=1/Math.sqrt(f*f+d*d+m*m+g*g);f*=O,d*=O,m*=O,g*=O}}e[t]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,c){const h=r[o],f=r[o+1],d=r[o+2],m=r[o+3],g=l[c],x=l[c+1],y=l[c+2],M=l[c+3];return e[t]=h*M+m*g+f*y-d*x,e[t+1]=f*M+m*x+d*g-h*y,e[t+2]=d*M+m*y+h*x-f*g,e[t+3]=m*M-h*g-f*x-d*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,h=Math.cos,f=Math.sin,d=h(r/2),m=h(o/2),g=h(l/2),x=f(r/2),y=f(o/2),M=f(l/2);switch(c){case"XYZ":this._x=x*m*g+d*y*M,this._y=d*y*g-x*m*M,this._z=d*m*M+x*y*g,this._w=d*m*g-x*y*M;break;case"YXZ":this._x=x*m*g+d*y*M,this._y=d*y*g-x*m*M,this._z=d*m*M-x*y*g,this._w=d*m*g+x*y*M;break;case"ZXY":this._x=x*m*g-d*y*M,this._y=d*y*g+x*m*M,this._z=d*m*M+x*y*g,this._w=d*m*g-x*y*M;break;case"ZYX":this._x=x*m*g-d*y*M,this._y=d*y*g+x*m*M,this._z=d*m*M-x*y*g,this._w=d*m*g+x*y*M;break;case"YZX":this._x=x*m*g+d*y*M,this._y=d*y*g+x*m*M,this._z=d*m*M-x*y*g,this._w=d*m*g-x*y*M;break;case"XZY":this._x=x*m*g-d*y*M,this._y=d*y*g-x*m*M,this._z=d*m*M+x*y*g,this._w=d*m*g+x*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],h=t[5],f=t[9],d=t[2],m=t[6],g=t[10],x=r+h+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(m-f)*y,this._y=(l-d)*y,this._z=(c-o)*y}else if(r>h&&r>g){const y=2*Math.sqrt(1+r-h-g);this._w=(m-f)/y,this._x=.25*y,this._y=(o+c)/y,this._z=(l+d)/y}else if(h>g){const y=2*Math.sqrt(1+h-r-g);this._w=(l-d)/y,this._x=(o+c)/y,this._y=.25*y,this._z=(f+m)/y}else{const y=2*Math.sqrt(1+g-r-h);this._w=(c-o)/y,this._x=(l+d)/y,this._y=(f+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,h=t._x,f=t._y,d=t._z,m=t._w;return this._x=r*m+c*h+o*d-l*f,this._y=o*m+c*f+l*h-r*d,this._z=l*m+c*d+r*f-o*h,this._w=c*m-r*h-o*f-l*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,c=this._w;let h=c*e._w+r*e._x+o*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=c,this._x=r,this._y=o,this._z=l,this;const f=1-h*h;if(f<=Number.EPSILON){const y=1-t;return this._w=y*c+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const d=Math.sqrt(f),m=Math.atan2(d,h),g=Math.sin((1-t)*m)/d,x=Math.sin(t*m)/d;return this._w=c*g+this._w*x,this._x=r*g+this._x*x,this._y=o*g+this._y*x,this._z=l*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Um.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Um.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,h=e.z,f=e.w,d=2*(c*o-h*r),m=2*(h*t-l*o),g=2*(l*r-c*t);return this.x=t+f*d+c*g-h*m,this.y=r+f*m+h*d-l*g,this.z=o+f*g+l*m-c*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*c-r*f,this.z=r*h-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(dt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ju=new q,Um=new ds;class xa{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,h=l.count;c<h;c++)e.isMesh===!0?e.getVertexPosition(c,gi):gi.fromBufferAttribute(l,c),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Cl.copy(r.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Pl.subVectors(this.max,Qo),Gs.subVectors(e.a,Qo),Ws.subVectors(e.b,Qo),js.subVectors(e.c,Qo),Mr.subVectors(Ws,Gs),Er.subVectors(js,Ws),es.subVectors(Gs,js);let t=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-es.z,es.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,es.z,0,-es.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-es.y,es.x,0];return!Qu(t,Gs,Ws,js,Pl)||(t=[1,0,0,0,1,0,0,0,1],!Qu(t,Gs,Ws,js,Pl))?!1:(Ll.crossVectors(Mr,Er),t=[Ll.x,Ll.y,Ll.z],Qu(t,Gs,Ws,js,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hi=[new q,new q,new q,new q,new q,new q,new q,new q],gi=new q,Cl=new xa,Gs=new q,Ws=new q,js=new q,Mr=new q,Er=new q,es=new q,Qo=new q,Pl=new q,Ll=new q,ts=new q;function Qu(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){ts.fromArray(s,l);const h=o.x*Math.abs(ts.x)+o.y*Math.abs(ts.y)+o.z*Math.abs(ts.z),f=e.dot(ts),d=t.dot(ts),m=r.dot(ts);if(Math.max(-Math.max(f,d,m),Math.min(f,d,m))>h)return!1}return!0}const Hx=new xa,ea=new q,eh=new q;class Pf{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Hx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const t=ea.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ea,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(eh)),this.expandByPoint(ea.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new q,th=new q,Dl=new q,wr=new q,nh=new q,Nl=new q,ih=new q;class Qg{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){th.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(th);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Dl),h=wr.dot(this.direction),f=-wr.dot(Dl),d=wr.lengthSq(),m=Math.abs(1-c*c);let g,x,y,M;if(m>0)if(g=c*f-h,x=c*h-f,M=l*m,g>=0)if(x>=-M)if(x<=M){const b=1/m;g*=b,x*=b,y=g*(g+c*x+2*h)+x*(c*g+x+2*f)+d}else x=l,g=Math.max(0,-(c*x+h)),y=-g*g+x*(x+2*f)+d;else x=-l,g=Math.max(0,-(c*x+h)),y=-g*g+x*(x+2*f)+d;else x<=-M?(g=Math.max(0,-(-c*l+h)),x=g>0?-l:Math.min(Math.max(-l,-f),l),y=-g*g+x*(x+2*f)+d):x<=M?(g=0,x=Math.min(Math.max(-l,-f),l),y=x*(x+2*f)+d):(g=Math.max(0,-(c*l+h)),x=g>0?l:Math.min(Math.max(-l,-f),l),y=-g*g+x*(x+2*f)+d);else x=c>0?-l:l,g=Math.max(0,-(c*x+h)),y=-g*g+x*(x+2*f)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(th).addScaledVector(Dl,x),y}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const r=Vi.dot(this.direction),o=Vi.dot(Vi)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),h=r-c,f=r+c;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,h,f;const d=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,x=this.origin;return d>=0?(r=(e.min.x-x.x)*d,o=(e.max.x-x.x)*d):(r=(e.max.x-x.x)*d,o=(e.min.x-x.x)*d),m>=0?(l=(e.min.y-x.y)*m,c=(e.max.y-x.y)*m):(l=(e.max.y-x.y)*m,c=(e.min.y-x.y)*m),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),g>=0?(h=(e.min.z-x.z)*g,f=(e.max.z-x.z)*g):(h=(e.max.z-x.z)*g,f=(e.min.z-x.z)*g),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,r,o,l){nh.subVectors(t,e),Nl.subVectors(r,e),ih.crossVectors(nh,Nl);let c=this.direction.dot(ih),h;if(c>0){if(o)return null;h=1}else if(c<0)h=-1,c=-c;else return null;wr.subVectors(this.origin,e);const f=h*this.direction.dot(Nl.crossVectors(wr,Nl));if(f<0)return null;const d=h*this.direction.dot(nh.cross(wr));if(d<0||f+d>c)return null;const m=-h*wr.dot(ih);return m<0?null:this.at(m/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,r,o,l,c,h,f,d,m,g,x,y,M,b,S){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,h,f,d,m,g,x,y,M,b,S)}set(e,t,r,o,l,c,h,f,d,m,g,x,y,M,b,S){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=o,_[1]=l,_[5]=c,_[9]=h,_[13]=f,_[2]=d,_[6]=m,_[10]=g,_[14]=x,_[3]=y,_[7]=M,_[11]=b,_[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Xs.setFromMatrixColumn(e,0).length(),l=1/Xs.setFromMatrixColumn(e,1).length(),c=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),h=Math.sin(r),f=Math.cos(o),d=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const x=c*m,y=c*g,M=h*m,b=h*g;t[0]=f*m,t[4]=-f*g,t[8]=d,t[1]=y+M*d,t[5]=x-b*d,t[9]=-h*f,t[2]=b-x*d,t[6]=M+y*d,t[10]=c*f}else if(e.order==="YXZ"){const x=f*m,y=f*g,M=d*m,b=d*g;t[0]=x+b*h,t[4]=M*h-y,t[8]=c*d,t[1]=c*g,t[5]=c*m,t[9]=-h,t[2]=y*h-M,t[6]=b+x*h,t[10]=c*f}else if(e.order==="ZXY"){const x=f*m,y=f*g,M=d*m,b=d*g;t[0]=x-b*h,t[4]=-c*g,t[8]=M+y*h,t[1]=y+M*h,t[5]=c*m,t[9]=b-x*h,t[2]=-c*d,t[6]=h,t[10]=c*f}else if(e.order==="ZYX"){const x=c*m,y=c*g,M=h*m,b=h*g;t[0]=f*m,t[4]=M*d-y,t[8]=x*d+b,t[1]=f*g,t[5]=b*d+x,t[9]=y*d-M,t[2]=-d,t[6]=h*f,t[10]=c*f}else if(e.order==="YZX"){const x=c*f,y=c*d,M=h*f,b=h*d;t[0]=f*m,t[4]=b-x*g,t[8]=M*g+y,t[1]=g,t[5]=c*m,t[9]=-h*m,t[2]=-d*m,t[6]=y*g+M,t[10]=x-b*g}else if(e.order==="XZY"){const x=c*f,y=c*d,M=h*f,b=h*d;t[0]=f*m,t[4]=-g,t[8]=d*m,t[1]=x*g+b,t[5]=c*m,t[9]=y*g-M,t[2]=M*g-y,t[6]=h*m,t[10]=b*g+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vx,e,Gx)}lookAt(e,t,r){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Tr.crossVectors(r,qn),Tr.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Tr.crossVectors(r,qn)),Tr.normalize(),Il.crossVectors(qn,Tr),o[0]=Tr.x,o[4]=Il.x,o[8]=qn.x,o[1]=Tr.y,o[5]=Il.y,o[9]=qn.y,o[2]=Tr.z,o[6]=Il.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],h=r[4],f=r[8],d=r[12],m=r[1],g=r[5],x=r[9],y=r[13],M=r[2],b=r[6],S=r[10],_=r[14],P=r[3],R=r[7],w=r[11],O=r[15],N=o[0],I=o[4],D=o[8],T=o[12],E=o[1],U=o[5],Y=o[9],H=o[13],j=o[2],Q=o[6],$=o[10],se=o[14],G=o[3],re=o[7],ne=o[11],z=o[15];return l[0]=c*N+h*E+f*j+d*G,l[4]=c*I+h*U+f*Q+d*re,l[8]=c*D+h*Y+f*$+d*ne,l[12]=c*T+h*H+f*se+d*z,l[1]=m*N+g*E+x*j+y*G,l[5]=m*I+g*U+x*Q+y*re,l[9]=m*D+g*Y+x*$+y*ne,l[13]=m*T+g*H+x*se+y*z,l[2]=M*N+b*E+S*j+_*G,l[6]=M*I+b*U+S*Q+_*re,l[10]=M*D+b*Y+S*$+_*ne,l[14]=M*T+b*H+S*se+_*z,l[3]=P*N+R*E+w*j+O*G,l[7]=P*I+R*U+w*Q+O*re,l[11]=P*D+R*Y+w*$+O*ne,l[15]=P*T+R*H+w*se+O*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],h=e[5],f=e[9],d=e[13],m=e[2],g=e[6],x=e[10],y=e[14],M=e[3],b=e[7],S=e[11],_=e[15];return M*(+l*f*g-o*d*g-l*h*x+r*d*x+o*h*y-r*f*y)+b*(+t*f*y-t*d*x+l*c*x-o*c*y+o*d*m-l*f*m)+S*(+t*d*g-t*h*y-l*c*g+r*c*y+l*h*m-r*d*m)+_*(-o*h*m-t*f*g+t*h*x+o*c*g-r*c*x+r*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],h=e[5],f=e[6],d=e[7],m=e[8],g=e[9],x=e[10],y=e[11],M=e[12],b=e[13],S=e[14],_=e[15],P=g*S*d-b*x*d+b*f*y-h*S*y-g*f*_+h*x*_,R=M*x*d-m*S*d-M*f*y+c*S*y+m*f*_-c*x*_,w=m*b*d-M*g*d+M*h*y-c*b*y-m*h*_+c*g*_,O=M*g*f-m*b*f-M*h*x+c*b*x+m*h*S-c*g*S,N=t*P+r*R+o*w+l*O;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/N;return e[0]=P*I,e[1]=(b*x*l-g*S*l-b*o*y+r*S*y+g*o*_-r*x*_)*I,e[2]=(h*S*l-b*f*l+b*o*d-r*S*d-h*o*_+r*f*_)*I,e[3]=(g*f*l-h*x*l-g*o*d+r*x*d+h*o*y-r*f*y)*I,e[4]=R*I,e[5]=(m*S*l-M*x*l+M*o*y-t*S*y-m*o*_+t*x*_)*I,e[6]=(M*f*l-c*S*l-M*o*d+t*S*d+c*o*_-t*f*_)*I,e[7]=(c*x*l-m*f*l+m*o*d-t*x*d-c*o*y+t*f*y)*I,e[8]=w*I,e[9]=(M*g*l-m*b*l-M*r*y+t*b*y+m*r*_-t*g*_)*I,e[10]=(c*b*l-M*h*l+M*r*d-t*b*d-c*r*_+t*h*_)*I,e[11]=(m*h*l-c*g*l-m*r*d+t*g*d+c*r*y-t*h*y)*I,e[12]=O*I,e[13]=(m*b*o-M*g*o+M*r*x-t*b*x-m*r*S+t*g*S)*I,e[14]=(M*h*o-c*b*o-M*r*f+t*b*f+c*r*S-t*h*S)*I,e[15]=(c*g*o-m*h*o+m*r*f-t*g*f-c*r*x+t*h*x)*I,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,h=e.y,f=e.z,d=l*c,m=l*h;return this.set(d*c+r,d*h-o*f,d*f+o*h,0,d*h+o*f,m*h+r,m*f-o*c,0,d*f-o*h,m*f+o*c,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,h=t._z,f=t._w,d=l+l,m=c+c,g=h+h,x=l*d,y=l*m,M=l*g,b=c*m,S=c*g,_=h*g,P=f*d,R=f*m,w=f*g,O=r.x,N=r.y,I=r.z;return o[0]=(1-(b+_))*O,o[1]=(y+w)*O,o[2]=(M-R)*O,o[3]=0,o[4]=(y-w)*N,o[5]=(1-(x+_))*N,o[6]=(S+P)*N,o[7]=0,o[8]=(M+R)*I,o[9]=(S-P)*I,o[10]=(1-(x+b))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Xs.set(o[0],o[1],o[2]).length();const c=Xs.set(o[4],o[5],o[6]).length(),h=Xs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],vi.copy(this);const d=1/l,m=1/c,g=1/h;return vi.elements[0]*=d,vi.elements[1]*=d,vi.elements[2]*=d,vi.elements[4]*=m,vi.elements[5]*=m,vi.elements[6]*=m,vi.elements[8]*=g,vi.elements[9]*=g,vi.elements[10]*=g,t.setFromRotationMatrix(vi),r.x=l,r.y=c,r.z=h,this}makePerspective(e,t,r,o,l,c,h=Ji){const f=this.elements,d=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),x=(r+o)/(r-o);let y,M;if(h===Ji)y=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(h===lc)y=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=d,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,o,l,c,h=Ji){const f=this.elements,d=1/(t-e),m=1/(r-o),g=1/(c-l),x=(t+e)*d,y=(r+o)*m;let M,b;if(h===Ji)M=(c+l)*g,b=-2*g;else if(h===lc)M=l*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*d,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=b,f[14]=-M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Xs=new q,vi=new Xt,Vx=new q(0,0,0),Gx=new q(1,1,1),Tr=new q,Il=new q,qn=new q,Fm=new Xt,Om=new ds;class Ci{constructor(e=0,t=0,r=0,o=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],h=o[8],f=o[1],d=o[5],m=o[9],g=o[2],x=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(dt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-dt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-m,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Om.setFromEuler(this),this.setFromQuaternion(Om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class e0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wx=0;const km=new q,Ys=new ds,Gi=new Xt,Ul=new q,ta=new q,jx=new q,Xx=new ds,zm=new q(1,0,0),Bm=new q(0,1,0),Hm=new q(0,0,1),Vm={type:"added"},Yx={type:"removed"},qs={type:"childadded",child:null},rh={type:"childremoved",child:null};class pn extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new q,t=new Ci,r=new ds,o=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new gt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(zm,e)}rotateY(e){return this.rotateOnAxis(Bm,e)}rotateZ(e){return this.rotateOnAxis(Hm,e)}translateOnAxis(e,t){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zm,e)}translateY(e){return this.translateOnAxis(Bm,e)}translateZ(e){return this.translateOnAxis(Hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ul.copy(e):Ul.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ta,Ul,this.up):Gi.lookAt(Ul,ta,this.up),this.quaternion.setFromRotationMatrix(Gi),o&&(Gi.extractRotation(o.matrixWorld),Ys.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vm),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yx),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vm),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Xx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let d=0,m=f.length;d<m;d++){const g=f[d];l(e.shapes,g)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,d=this.material.length;f<d;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=c(e.geometries),f=c(e.materials),d=c(e.textures),m=c(e.images),g=c(e.shapes),x=c(e.skeletons),y=c(e.animations),M=c(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),d.length>0&&(r.textures=d),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(h){const f=[];for(const d in h){const m=h[d];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}pn.DEFAULT_UP=new q(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new q,Wi=new q,sh=new q,ji=new q,$s=new q,Zs=new q,Gm=new q,oh=new q,ah=new q,lh=new q,ch=new $t,uh=new $t,hh=new $t;class xi{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),_i.subVectors(e,t),o.cross(_i);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){_i.subVectors(o,t),Wi.subVectors(r,t),sh.subVectors(e,t);const c=_i.dot(_i),h=_i.dot(Wi),f=_i.dot(sh),d=Wi.dot(Wi),m=Wi.dot(sh),g=c*d-h*h;if(g===0)return l.set(0,0,0),null;const x=1/g,y=(d*f-h*m)*x,M=(c*m-h*f)*x;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,o,l,c,h,f){return this.getBarycoord(e,t,r,o,ji)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,ji.x),f.addScaledVector(c,ji.y),f.addScaledVector(h,ji.z),f)}static getInterpolatedAttribute(e,t,r,o,l,c){return ch.setScalar(0),uh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,r),hh.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(ch,l.x),c.addScaledVector(uh,l.y),c.addScaledVector(hh,l.z),c}static isFrontFacing(e,t,r,o){return _i.subVectors(r,t),Wi.subVectors(e,t),_i.cross(Wi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),_i.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return xi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,h;$s.subVectors(o,r),Zs.subVectors(l,r),oh.subVectors(e,r);const f=$s.dot(oh),d=Zs.dot(oh);if(f<=0&&d<=0)return t.copy(r);ah.subVectors(e,o);const m=$s.dot(ah),g=Zs.dot(ah);if(m>=0&&g<=m)return t.copy(o);const x=f*g-m*d;if(x<=0&&f>=0&&m<=0)return c=f/(f-m),t.copy(r).addScaledVector($s,c);lh.subVectors(e,l);const y=$s.dot(lh),M=Zs.dot(lh);if(M>=0&&y<=M)return t.copy(l);const b=y*d-f*M;if(b<=0&&d>=0&&M<=0)return h=d/(d-M),t.copy(r).addScaledVector(Zs,h);const S=m*M-y*g;if(S<=0&&g-m>=0&&y-M>=0)return Gm.subVectors(l,o),h=(g-m)/(g-m+(y-M)),t.copy(o).addScaledVector(Gm,h);const _=1/(S+b+x);return c=b*_,h=x*_,t.copy(r).addScaledVector($s,c).addScaledVector(Zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function fh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class St{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Lt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Lt.workingColorSpace){if(e=Cf(e,1),t=dt(t,0,1),r=dt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=fh(c,l,e+1/3),this.g=fh(c,l,e),this.b=fh(c,l,e-1/3)}return Lt.toWorkingColorSpace(this,o),this}setStyle(e,t=wn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const r=t0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Lt.fromWorkingColorSpace(En.copy(this),e),Math.round(dt(En.r*255,0,255))*65536+Math.round(dt(En.g*255,0,255))*256+Math.round(dt(En.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(En.copy(this),t);const r=En.r,o=En.g,l=En.b,c=Math.max(r,o,l),h=Math.min(r,o,l);let f,d;const m=(h+c)/2;if(h===c)f=0,d=0;else{const g=c-h;switch(d=m<=.5?g/(c+h):g/(2-c-h),c){case r:f=(o-l)/g+(o<l?6:0);break;case o:f=(l-r)/g+2;break;case l:f=(r-o)/g+4;break}f/=6}return e.h=f,e.s=d,e.l=m,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=wn){Lt.fromWorkingColorSpace(En.copy(this),e);const t=En.r,r=En.g,o=En.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(Fl);const r=oa(br.h,Fl.h,t),o=oa(br.s,Fl.s,t),l=oa(br.l,Fl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new St;St.NAMES=t0;let qx=0;class _o extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=lo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(r.blending=this.blending),this.side!==Fr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ph&&(r.blendSrc=this.blendSrc),this.blendDst!==Lh&&(r.blendDst=this.blendDst),this.blendEquation!==ls&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const h in l){const f=l[h];delete f.metadata,c.push(f)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Lf extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ug,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qi=$x();function $x(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),r=new Uint32Array(512),o=new Uint32Array(512);for(let f=0;f<256;++f){const d=f-127;d<-27?(r[f]=0,r[f|256]=32768,o[f]=24,o[f|256]=24):d<-14?(r[f]=1024>>-d-14,r[f|256]=1024>>-d-14|32768,o[f]=-d-1,o[f|256]=-d-1):d<=15?(r[f]=d+15<<10,r[f|256]=d+15<<10|32768,o[f]=13,o[f|256]=13):d<128?(r[f]=31744,r[f|256]=64512,o[f]=24,o[f|256]=24):(r[f]=31744,r[f|256]=64512,o[f]=13,o[f|256]=13)}const l=new Uint32Array(2048),c=new Uint32Array(64),h=new Uint32Array(64);for(let f=1;f<1024;++f){let d=f<<13,m=0;for(;(d&8388608)===0;)d<<=1,m-=8388608;d&=-8388609,m+=947912704,l[f]=d|m}for(let f=1024;f<2048;++f)l[f]=939524096+(f-1024<<13);for(let f=1;f<31;++f)c[f]=f<<23;c[31]=1199570944,c[32]=2147483648;for(let f=33;f<63;++f)c[f]=2147483648+(f-32<<23);c[63]=3347054592;for(let f=1;f<64;++f)f!==32&&(h[f]=1024);return{floatView:e,uint32View:t,baseTable:r,shiftTable:o,mantissaTable:l,exponentTable:c,offsetTable:h}}function Zx(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=dt(s,-65504,65504),qi.floatView[0]=s;const e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function Kx(s){const e=s>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(s&1023)]+qi.exponentTable[e],qi.floatView[0]}const Ol={toHalfFloat:Zx,fromHalfFloat:Kx},Qt=new q,kl=new Ae;class Ri{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Cm,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=no(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ln(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=no(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=no(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=no(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=no(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array),o=Ln(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),r=Ln(r,this.array),o=Ln(o,this.array),l=Ln(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cm&&(e.usage=this.usage),e}}class n0 extends Ri{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class i0 extends Ri{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Nt extends Ri{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Jx=0;const si=new Xt,dh=new pn,Ks=new q,$n=new xa,na=new xa,un=new q;class In extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zg(e)?i0:n0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new gt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Nt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const h=t[l];na.setFromBufferAttribute(h),this.morphTargetsRelative?(un.addVectors($n.min,na.min),$n.expandByPoint(un),un.addVectors($n.max,na.max),$n.expandByPoint(un)):($n.expandByPoint(na.min),$n.expandByPoint(na.max))}$n.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)un.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(un));if(t)for(let l=0,c=t.length;l<c;l++){const h=t[l],f=this.morphTargetsRelative;for(let d=0,m=h.count;d<m;d++)un.fromBufferAttribute(h,d),f&&(Ks.fromBufferAttribute(e,d),un.add(Ks)),o=Math.max(o,r.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),h=[],f=[];for(let D=0;D<r.count;D++)h[D]=new q,f[D]=new q;const d=new q,m=new q,g=new q,x=new Ae,y=new Ae,M=new Ae,b=new q,S=new q;function _(D,T,E){d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),x.fromBufferAttribute(l,D),y.fromBufferAttribute(l,T),M.fromBufferAttribute(l,E),m.sub(d),g.sub(d),y.sub(x),M.sub(x);const U=1/(y.x*M.y-M.x*y.y);isFinite(U)&&(b.copy(m).multiplyScalar(M.y).addScaledVector(g,-y.y).multiplyScalar(U),S.copy(g).multiplyScalar(y.x).addScaledVector(m,-M.x).multiplyScalar(U),h[D].add(b),h[T].add(b),h[E].add(b),f[D].add(S),f[T].add(S),f[E].add(S))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let D=0,T=P.length;D<T;++D){const E=P[D],U=E.start,Y=E.count;for(let H=U,j=U+Y;H<j;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const R=new q,w=new q,O=new q,N=new q;function I(D){O.fromBufferAttribute(o,D),N.copy(O);const T=h[D];R.copy(T),R.sub(O.multiplyScalar(O.dot(T))).normalize(),w.crossVectors(N,T);const U=w.dot(f[D])<0?-1:1;c.setXYZW(D,R.x,R.y,R.z,U)}for(let D=0,T=P.length;D<T;++D){const E=P[D],U=E.start,Y=E.count;for(let H=U,j=U+Y;H<j;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const o=new q,l=new q,c=new q,h=new q,f=new q,d=new q,m=new q,g=new q;if(e)for(let x=0,y=e.count;x<y;x+=3){const M=e.getX(x+0),b=e.getX(x+1),S=e.getX(x+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,b),c.fromBufferAttribute(t,S),m.subVectors(c,l),g.subVectors(o,l),m.cross(g),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,b),d.fromBufferAttribute(r,S),h.add(m),f.add(m),d.add(m),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(b,f.x,f.y,f.z),r.setXYZ(S,d.x,d.y,d.z)}else for(let x=0,y=t.count;x<y;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),c.fromBufferAttribute(t,x+2),m.subVectors(c,l),g.subVectors(o,l),m.cross(g),r.setXYZ(x+0,m.x,m.y,m.z),r.setXYZ(x+1,m.x,m.y,m.z),r.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(h,f){const d=h.array,m=h.itemSize,g=h.normalized,x=new d.constructor(f.length*m);let y=0,M=0;for(let b=0,S=f.length;b<S;b++){h.isInterleavedBufferAttribute?y=f[b]*h.data.stride+h.offset:y=f[b]*m;for(let _=0;_<m;_++)x[M++]=d[y++]}return new Ri(x,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new In,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],d=e(f,r);t.setAttribute(h,d)}const l=this.morphAttributes;for(const h in l){const f=[],d=l[h];for(let m=0,g=d.length;m<g;m++){const x=d[m],y=e(x,r);f.push(y)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,f=c.length;h<f;h++){const d=c[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const d=r[f];e.data.attributes[f]=d.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const d=this.morphAttributes[f],m=[];for(let g=0,x=d.length;g<x;g++){const y=d[g];m.push(y.toJSON(e.data))}m.length>0&&(o[f]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const d in o){const m=o[d];this.setAttribute(d,m.clone(t))}const l=e.morphAttributes;for(const d in l){const m=[],g=l[d];for(let x=0,y=g.length;x<y;x++)m.push(g[x].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let d=0,m=c.length;d<m;d++){const g=c[d];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wm=new Xt,ns=new Qg,zl=new Pf,jm=new q,Bl=new q,Hl=new q,Vl=new q,ph=new q,Gl=new q,Xm=new q,Wl=new q;class Et extends pn{constructor(e=new In,t=new Lf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){Gl.set(0,0,0);for(let f=0,d=l.length;f<d;f++){const m=h[f],g=l[f];m!==0&&(ph.fromBufferAttribute(g,e),c?Gl.addScaledVector(ph,m):Gl.addScaledVector(ph.sub(t),m))}t.add(Gl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),zl.copy(r.boundingSphere),zl.applyMatrix4(l),ns.copy(e.ray).recast(e.near),!(zl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(zl,jm)===null||ns.origin.distanceToSquared(jm)>(e.far-e.near)**2))&&(Wm.copy(l).invert(),ns.copy(e.ray).applyMatrix4(Wm),!(r.boundingBox!==null&&ns.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,h=l.index,f=l.attributes.position,d=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,x=l.groups,y=l.drawRange;if(h!==null)if(Array.isArray(c))for(let M=0,b=x.length;M<b;M++){const S=x[M],_=c[S.materialIndex],P=Math.max(S.start,y.start),R=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let w=P,O=R;w<O;w+=3){const N=h.getX(w),I=h.getX(w+1),D=h.getX(w+2);o=jl(this,_,e,r,d,m,g,N,I,D),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),b=Math.min(h.count,y.start+y.count);for(let S=M,_=b;S<_;S+=3){const P=h.getX(S),R=h.getX(S+1),w=h.getX(S+2);o=jl(this,c,e,r,d,m,g,P,R,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(c))for(let M=0,b=x.length;M<b;M++){const S=x[M],_=c[S.materialIndex],P=Math.max(S.start,y.start),R=Math.min(f.count,Math.min(S.start+S.count,y.start+y.count));for(let w=P,O=R;w<O;w+=3){const N=w,I=w+1,D=w+2;o=jl(this,_,e,r,d,m,g,N,I,D),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),b=Math.min(f.count,y.start+y.count);for(let S=M,_=b;S<_;S+=3){const P=S,R=S+1,w=S+2;o=jl(this,c,e,r,d,m,g,P,R,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function Qx(s,e,t,r,o,l,c,h){let f;if(e.side===Gn?f=r.intersectTriangle(c,l,o,!0,h):f=r.intersectTriangle(o,l,c,e.side===Fr,h),f===null)return null;Wl.copy(h),Wl.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(Wl);return d<t.near||d>t.far?null:{distance:d,point:Wl.clone(),object:s}}function jl(s,e,t,r,o,l,c,h,f,d){s.getVertexPosition(h,Bl),s.getVertexPosition(f,Hl),s.getVertexPosition(d,Vl);const m=Qx(s,e,t,r,Bl,Hl,Vl,Xm);if(m){const g=new q;xi.getBarycoord(Xm,Bl,Hl,Vl,g),o&&(m.uv=xi.getInterpolatedAttribute(o,h,f,d,g,new Ae)),l&&(m.uv1=xi.getInterpolatedAttribute(l,h,f,d,g,new Ae)),c&&(m.normal=xi.getInterpolatedAttribute(c,h,f,d,g,new q),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const x={a:h,b:f,c:d,normal:new q,materialIndex:0};xi.getNormal(Bl,Hl,Vl,x.normal),m.face=x,m.barycoord=g}return m}class Si extends In{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const h=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const f=[],d=[],m=[],g=[];let x=0,y=0;M("z","y","x",-1,-1,r,t,e,c,l,0),M("z","y","x",1,-1,r,t,-e,c,l,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(m,3)),this.setAttribute("uv",new Nt(g,2));function M(b,S,_,P,R,w,O,N,I,D,T){const E=w/I,U=O/D,Y=w/2,H=O/2,j=N/2,Q=I+1,$=D+1;let se=0,G=0;const re=new q;for(let ne=0;ne<$;ne++){const z=ne*U-H;for(let V=0;V<Q;V++){const ge=V*E-Y;re[b]=ge*P,re[S]=z*R,re[_]=j,d.push(re.x,re.y,re.z),re[b]=0,re[S]=0,re[_]=N>0?1:-1,m.push(re.x,re.y,re.z),g.push(V/I),g.push(1-ne/D),se+=1}}for(let ne=0;ne<D;ne++)for(let z=0;z<I;z++){const V=x+z+Q*ne,ge=x+z+Q*(ne+1),te=x+(z+1)+Q*(ne+1),fe=x+(z+1)+Q*ne;f.push(V,ge,fe),f.push(ge,te,fe),G+=6}h.addGroup(y,G,T),y+=G,x+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Dn(s){const e={};for(let t=0;t<s.length;t++){const r=vo(s[t]);for(const o in r)e[o]=r[o]}return e}function ey(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function r0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const ty={clone:vo,merge:Dn};var ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ny,this.fragmentShader=iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class s0 extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new q,Ym=new Ae,qm=new Ae;class oi extends s0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,Ym,qm),t.subVectors(qm,Ym)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,d=c.fullHeight;l+=c.offsetX*o/f,t-=c.offsetY*r/d,o*=c.width/f,r*=c.height/d}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,Qs=1;class ry extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(Js,Qs,e,t);o.layers=this.layers,this.add(o);const l=new oi(Js,Qs,e,t);l.layers=this.layers,this.add(l);const c=new oi(Js,Qs,e,t);c.layers=this.layers,this.add(c);const h=new oi(Js,Qs,e,t);h.layers=this.layers,this.add(h);const f=new oi(Js,Qs,e,t);f.layers=this.layers,this.add(f);const d=new oi(Js,Qs,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,h,f]=t;for(const d of t)this.remove(d);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===lc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,h,f,d,m]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,h),e.setRenderTarget(r,3,o),e.render(t,f),e.setRenderTarget(r,4,o),e.render(t,d),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,x,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class o0 extends Tn{constructor(e,t,r,o,l,c,h,f,d,m){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,r,o,l,c,h,f,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sy extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new o0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Si(5,5,5),l=new Or({name:"CubemapFromEquirect",uniforms:vo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Dr});l.uniforms.tEquirect.value=t;const c=new Et(o,l),h=t.minFilter;return t.minFilter===Lr&&(t.minFilter=Nn),new ry(1,10,this).update(e,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class oy extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ay extends Tn{constructor(e=null,t=1,r=1,o,l,c,h,f,d=Jn,m=Jn,g,x){super(null,c,h,f,d,m,o,l,g,x),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mh=new q,ly=new q,cy=new gt;class Rr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=mh.subVectors(r,t).cross(ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(mh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||cy.getNormalMatrix(e),o=this.coplanarPoint(mh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new Pf,Xl=new q;class Df{constructor(e=new Rr,t=new Rr,r=new Rr,o=new Rr,l=new Rr,c=new Rr){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ji){const r=this.planes,o=e.elements,l=o[0],c=o[1],h=o[2],f=o[3],d=o[4],m=o[5],g=o[6],x=o[7],y=o[8],M=o[9],b=o[10],S=o[11],_=o[12],P=o[13],R=o[14],w=o[15];if(r[0].setComponents(f-l,x-d,S-y,w-_).normalize(),r[1].setComponents(f+l,x+d,S+y,w+_).normalize(),r[2].setComponents(f+c,x+m,S+M,w+P).normalize(),r[3].setComponents(f-c,x-m,S-M,w-P).normalize(),r[4].setComponents(f-h,x-g,S-b,w-R).normalize(),t===Ji)r[5].setComponents(f+h,x+g,S+b,w+R).normalize();else if(t===lc)r[5].setComponents(h,g,b,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Xl.x=o.normal.x>0?e.max.x:e.min.x,Xl.y=o.normal.y>0?e.max.y:e.min.y,Xl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zn extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class da extends Tn{constructor(e,t,r,o,l,c,h,f,d){super(e,t,r,o,l,c,h,f,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class a0 extends Tn{constructor(e,t,r,o,l,c,h,f,d,m=co){if(m!==co&&m!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===co&&(r=us),r===void 0&&m===go&&(r=mo),super(null,o,l,c,h,f,m,r,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:Jn,this.minFilter=f!==void 0?f:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let h=0,f=l-1,d;for(;h<=f;)if(o=Math.floor(h+(f-h)/2),d=r[o]-c,d<0)h=o+1;else if(d>0)f=o-1;else{f=o;break}if(o=f,r[o]===c)return o/(l-1);const m=r[o],x=r[o+1]-m,y=(c-m)/x;return(o+y)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const c=this.getPoint(o),h=this.getPoint(l),f=t||(c.isVector2?new Ae:new q);return f.copy(h).sub(c).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new q,o=[],l=[],c=[],h=new q,f=new Xt;for(let y=0;y<=e;y++){const M=y/e;o[y]=this.getTangentAt(M,new q)}l[0]=new q,c[0]=new q;let d=Number.MAX_VALUE;const m=Math.abs(o[0].x),g=Math.abs(o[0].y),x=Math.abs(o[0].z);m<=d&&(d=m,r.set(1,0,0)),g<=d&&(d=g,r.set(0,1,0)),x<=d&&r.set(0,0,1),h.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],h),c[0].crossVectors(o[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),c[y]=c[y-1].clone(),h.crossVectors(o[y-1],o[y]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos(dt(o[y-1].dot(o[y]),-1,1));l[y].applyMatrix4(f.makeRotationAxis(h,M))}c[y].crossVectors(o[y],l[y])}if(t===!0){let y=Math.acos(dt(l[0].dot(l[e]),-1,1));y/=e,o[0].dot(h.crossVectors(l[0],l[e]))>0&&(y=-y);for(let M=1;M<=e;M++)l[M].applyMatrix4(f.makeRotationAxis(o[M],y*M)),c[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nf extends Pi{constructor(e=0,t=0,r=1,o=1,l=0,c=Math.PI*2,h=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=h,this.aRotation=f}getPoint(e,t=new Ae){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(c?l=0:l=o),this.aClockwise===!0&&!c&&(l===o?l=-o:l=l-o);const h=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=f-this.aX,y=d-this.aY;f=x*m-y*g+this.aX,d=x*g+y*m+this.aY}return r.set(f,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uy extends Nf{constructor(e,t,r,o,l,c){super(e,t,r,r,o,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function If(){let s=0,e=0,t=0,r=0;function o(l,c,h,f){s=l,e=h,t=-3*l+3*c-2*h-f,r=2*l-2*c+h+f}return{initCatmullRom:function(l,c,h,f,d){o(c,h,d*(h-l),d*(f-c))},initNonuniformCatmullRom:function(l,c,h,f,d,m,g){let x=(c-l)/d-(h-l)/(d+m)+(h-c)/m,y=(h-c)/m-(f-c)/(m+g)+(f-h)/g;x*=m,y*=m,o(c,h,x,y)},calc:function(l){const c=l*l,h=c*l;return s+e*l+t*c+r*h}}}const Yl=new q,gh=new If,vh=new If,_h=new If;class hy extends Pi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new q){const r=t,o=this.points,l=o.length,c=(l-(this.closed?0:1))*e;let h=Math.floor(c),f=c-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:f===0&&h===l-1&&(h=l-2,f=1);let d,m;this.closed||h>0?d=o[(h-1)%l]:(Yl.subVectors(o[0],o[1]).add(o[0]),d=Yl);const g=o[h%l],x=o[(h+1)%l];if(this.closed||h+2<l?m=o[(h+2)%l]:(Yl.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let M=Math.pow(d.distanceToSquared(g),y),b=Math.pow(g.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(m),y);b<1e-4&&(b=1),M<1e-4&&(M=b),S<1e-4&&(S=b),gh.initNonuniformCatmullRom(d.x,g.x,x.x,m.x,M,b,S),vh.initNonuniformCatmullRom(d.y,g.y,x.y,m.y,M,b,S),_h.initNonuniformCatmullRom(d.z,g.z,x.z,m.z,M,b,S)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(d.x,g.x,x.x,m.x,this.tension),vh.initCatmullRom(d.y,g.y,x.y,m.y,this.tension),_h.initCatmullRom(d.z,g.z,x.z,m.z,this.tension));return r.set(gh.calc(f),vh.calc(f),_h.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new q().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $m(s,e,t,r,o){const l=(r-e)*.5,c=(o-t)*.5,h=s*s,f=s*h;return(2*t-2*r+l+c)*f+(-3*t+3*r-2*l-c)*h+l*s+t}function fy(s,e){const t=1-s;return t*t*e}function dy(s,e){return 2*(1-s)*s*e}function py(s,e){return s*s*e}function aa(s,e,t,r){return fy(s,e)+dy(s,t)+py(s,r)}function my(s,e){const t=1-s;return t*t*t*e}function gy(s,e){const t=1-s;return 3*t*t*s*e}function vy(s,e){return 3*(1-s)*s*s*e}function _y(s,e){return s*s*s*e}function la(s,e,t,r,o){return my(s,e)+gy(s,t)+vy(s,r)+_y(s,o)}class l0 extends Pi{constructor(e=new Ae,t=new Ae,r=new Ae,o=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Ae){const r=t,o=this.v0,l=this.v1,c=this.v2,h=this.v3;return r.set(la(e,o.x,l.x,c.x,h.x),la(e,o.y,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xy extends Pi{constructor(e=new q,t=new q,r=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new q){const r=t,o=this.v0,l=this.v1,c=this.v2,h=this.v3;return r.set(la(e,o.x,l.x,c.x,h.x),la(e,o.y,l.y,c.y,h.y),la(e,o.z,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class c0 extends Pi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yy extends Pi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class u0 extends Pi{constructor(e=new Ae,t=new Ae,r=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ae){const r=t,o=this.v0,l=this.v1,c=this.v2;return r.set(aa(e,o.x,l.x,c.x),aa(e,o.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sy extends Pi{constructor(e=new q,t=new q,r=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new q){const r=t,o=this.v0,l=this.v1,c=this.v2;return r.set(aa(e,o.x,l.x,c.x),aa(e,o.y,l.y,c.y),aa(e,o.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class h0 extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const r=t,o=this.points,l=(o.length-1)*e,c=Math.floor(l),h=l-c,f=o[c===0?c:c-1],d=o[c],m=o[c>o.length-2?o.length-1:c+1],g=o[c>o.length-3?o.length-1:c+2];return r.set($m(h,f.x,d.x,m.x,g.x),$m(h,f.y,d.y,m.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Ae().fromArray(o))}return this}}var mf=Object.freeze({__proto__:null,ArcCurve:uy,CatmullRomCurve3:hy,CubicBezierCurve:l0,CubicBezierCurve3:xy,EllipseCurve:Nf,LineCurve:c0,LineCurve3:yy,QuadraticBezierCurve:u0,QuadraticBezierCurve3:Sy,SplineCurve:h0});class My extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mf[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const c=o[l]-r,h=this.curves[l],f=h.getLength(),d=f===0?0:1-c/f;return h.getPointAt(d,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const c=l[o],h=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,f=c.getPoints(h);for(let d=0;d<f.length;d++){const m=f[d];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new mf[o.type]().fromJSON(o))}return this}}class gf extends My{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new c0(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new u0(this.currentPoint.clone(),new Ae(e,t),new Ae(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,c){const h=new l0(this.currentPoint.clone(),new Ae(e,t),new Ae(r,o),new Ae(l,c));return this.curves.push(h),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new h0(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,c){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+h,t+f,r,o,l,c),this}absarc(e,t,r,o,l,c){return this.absellipse(e,t,r,r,o,l,c),this}ellipse(e,t,r,o,l,c,h,f){const d=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+d,t+m,r,o,l,c,h,f),this}absellipse(e,t,r,o,l,c,h,f){const d=new Nf(e,t,r,o,l,c,h,f);if(this.curves.length>0){const g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);const m=d.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Uf extends In{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=dt(o,0,Math.PI*2);const l=[],c=[],h=[],f=[],d=[],m=1/t,g=new q,x=new Ae,y=new q,M=new q,b=new q;let S=0,_=0;for(let P=0;P<=e.length-1;P++)switch(P){case 0:S=e[P+1].x-e[P].x,_=e[P+1].y-e[P].y,y.x=_*1,y.y=-S,y.z=_*0,b.copy(y),y.normalize(),f.push(y.x,y.y,y.z);break;case e.length-1:f.push(b.x,b.y,b.z);break;default:S=e[P+1].x-e[P].x,_=e[P+1].y-e[P].y,y.x=_*1,y.y=-S,y.z=_*0,M.copy(y),y.x+=b.x,y.y+=b.y,y.z+=b.z,y.normalize(),f.push(y.x,y.y,y.z),b.copy(M)}for(let P=0;P<=t;P++){const R=r+P*m*o,w=Math.sin(R),O=Math.cos(R);for(let N=0;N<=e.length-1;N++){g.x=e[N].x*w,g.y=e[N].y,g.z=e[N].x*O,c.push(g.x,g.y,g.z),x.x=P/t,x.y=N/(e.length-1),h.push(x.x,x.y);const I=f[3*N+0]*w,D=f[3*N+1],T=f[3*N+0]*O;d.push(I,D,T)}}for(let P=0;P<t;P++)for(let R=0;R<e.length-1;R++){const w=R+P*e.length,O=w,N=w+e.length,I=w+e.length+1,D=w+1;l.push(O,N,D),l.push(I,D,N)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("uv",new Nt(h,2)),this.setAttribute("normal",new Nt(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uf(e.points,e.segments,e.phiStart,e.phiLength)}}class Ff extends Uf{constructor(e=1,t=1,r=4,o=8){const l=new gf;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:o}}static fromJSON(e){return new Ff(e.radius,e.length,e.capSegments,e.radialSegments)}}class Of extends In{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],c=[],h=[],f=[],d=new q,m=new Ae;c.push(0,0,0),h.push(0,0,1),f.push(.5,.5);for(let g=0,x=3;g<=t;g++,x+=3){const y=r+g/t*o;d.x=e*Math.cos(y),d.y=e*Math.sin(y),c.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(c[x]/e+1)/2,m.y=(c[x+1]/e+1)/2,f.push(m.x,m.y)}for(let g=1;g<=t;g++)l.push(g,g+1,0);this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Of(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kf extends In{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:f};const d=this;o=Math.floor(o),l=Math.floor(l);const m=[],g=[],x=[],y=[];let M=0;const b=[],S=r/2;let _=0;P(),c===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(m),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(x,3)),this.setAttribute("uv",new Nt(y,2));function P(){const w=new q,O=new q;let N=0;const I=(t-e)/r;for(let D=0;D<=l;D++){const T=[],E=D/l,U=E*(t-e)+e;for(let Y=0;Y<=o;Y++){const H=Y/o,j=H*f+h,Q=Math.sin(j),$=Math.cos(j);O.x=U*Q,O.y=-E*r+S,O.z=U*$,g.push(O.x,O.y,O.z),w.set(Q,I,$).normalize(),x.push(w.x,w.y,w.z),y.push(H,1-E),T.push(M++)}b.push(T)}for(let D=0;D<o;D++)for(let T=0;T<l;T++){const E=b[T][D],U=b[T+1][D],Y=b[T+1][D+1],H=b[T][D+1];(e>0||T!==0)&&(m.push(E,U,H),N+=3),(t>0||T!==l-1)&&(m.push(U,Y,H),N+=3)}d.addGroup(_,N,0),_+=N}function R(w){const O=M,N=new Ae,I=new q;let D=0;const T=w===!0?e:t,E=w===!0?1:-1;for(let Y=1;Y<=o;Y++)g.push(0,S*E,0),x.push(0,E,0),y.push(.5,.5),M++;const U=M;for(let Y=0;Y<=o;Y++){const j=Y/o*f+h,Q=Math.cos(j),$=Math.sin(j);I.x=T*$,I.y=S*E,I.z=T*Q,g.push(I.x,I.y,I.z),x.push(0,E,0),N.x=Q*.5+.5,N.y=$*.5*E+.5,y.push(N.x,N.y),M++}for(let Y=0;Y<o;Y++){const H=O+Y,j=U+Y;w===!0?m.push(j,j+1,H):m.push(j+1,j,H),D+=3}d.addGroup(_,D,w===!0?1:2),_+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zf extends In{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],c=[];h(o),d(r),m(),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(l.slice(),3)),this.setAttribute("uv",new Nt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function h(P){const R=new q,w=new q,O=new q;for(let N=0;N<t.length;N+=3)y(t[N+0],R),y(t[N+1],w),y(t[N+2],O),f(R,w,O,P)}function f(P,R,w,O){const N=O+1,I=[];for(let D=0;D<=N;D++){I[D]=[];const T=P.clone().lerp(w,D/N),E=R.clone().lerp(w,D/N),U=N-D;for(let Y=0;Y<=U;Y++)Y===0&&D===N?I[D][Y]=T:I[D][Y]=T.clone().lerp(E,Y/U)}for(let D=0;D<N;D++)for(let T=0;T<2*(N-D)-1;T++){const E=Math.floor(T/2);T%2===0?(x(I[D][E+1]),x(I[D+1][E]),x(I[D][E])):(x(I[D][E+1]),x(I[D+1][E+1]),x(I[D+1][E]))}}function d(P){const R=new q;for(let w=0;w<l.length;w+=3)R.x=l[w+0],R.y=l[w+1],R.z=l[w+2],R.normalize().multiplyScalar(P),l[w+0]=R.x,l[w+1]=R.y,l[w+2]=R.z}function m(){const P=new q;for(let R=0;R<l.length;R+=3){P.x=l[R+0],P.y=l[R+1],P.z=l[R+2];const w=S(P)/2/Math.PI+.5,O=_(P)/Math.PI+.5;c.push(w,1-O)}M(),g()}function g(){for(let P=0;P<c.length;P+=6){const R=c[P+0],w=c[P+2],O=c[P+4],N=Math.max(R,w,O),I=Math.min(R,w,O);N>.9&&I<.1&&(R<.2&&(c[P+0]+=1),w<.2&&(c[P+2]+=1),O<.2&&(c[P+4]+=1))}}function x(P){l.push(P.x,P.y,P.z)}function y(P,R){const w=P*3;R.x=e[w+0],R.y=e[w+1],R.z=e[w+2]}function M(){const P=new q,R=new q,w=new q,O=new q,N=new Ae,I=new Ae,D=new Ae;for(let T=0,E=0;T<l.length;T+=9,E+=6){P.set(l[T+0],l[T+1],l[T+2]),R.set(l[T+3],l[T+4],l[T+5]),w.set(l[T+6],l[T+7],l[T+8]),N.set(c[E+0],c[E+1]),I.set(c[E+2],c[E+3]),D.set(c[E+4],c[E+5]),O.copy(P).add(R).add(w).divideScalar(3);const U=S(O);b(N,E+0,P,U),b(I,E+2,R,U),b(D,E+4,w,U)}}function b(P,R,w,O){O<0&&P.x===1&&(c[R]=P.x-1),w.x===0&&w.z===0&&(c[R]=O/2/Math.PI+.5)}function S(P){return Math.atan2(P.z,-P.x)}function _(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zf(e.vertices,e.indices,e.radius,e.details)}}class Bf extends gf{constructor(e){super(e),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new gf().fromJSON(o))}return this}}const Ey={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=f0(s,0,o,t,!0);const c=[];if(!l||l.next===l.prev)return c;let h,f,d,m,g,x,y;if(r&&(l=Ry(s,e,l,t)),s.length>80*t){h=d=s[0],f=m=s[1];for(let M=t;M<o;M+=t)g=s[M],x=s[M+1],g<h&&(h=g),x<f&&(f=x),g>d&&(d=g),x>m&&(m=x);y=Math.max(d-h,m-f),y=y!==0?32767/y:0}return pa(l,c,t,h,f,y,0),c}};function f0(s,e,t,r,o){let l,c;if(o===zy(s,e,t,r)>0)for(l=e;l<t;l+=r)c=Zm(l,s[l],s[l+1],c);else for(l=t-r;l>=e;l-=r)c=Zm(l,s[l],s[l+1],c);return c&&hc(c,c.next)&&(ga(c),c=c.next),c}function ps(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(hc(t,t.next)||jt(t.prev,t,t.next)===0)){if(ga(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function pa(s,e,t,r,o,l,c){if(!s)return;!c&&l&&Ny(s,r,o,l);let h=s,f,d;for(;s.prev!==s.next;){if(f=s.prev,d=s.next,l?Ty(s,r,o,l):wy(s)){e.push(f.i/t|0),e.push(s.i/t|0),e.push(d.i/t|0),ga(s),s=d.next,h=d.next;continue}if(s=d,s===h){c?c===1?(s=by(ps(s),e,t),pa(s,e,t,r,o,l,2)):c===2&&Ay(s,e,t,r,o,l):pa(ps(s),e,t,r,o,l,1);break}}}function wy(s){const e=s.prev,t=s,r=s.next;if(jt(e,t,r)>=0)return!1;const o=e.x,l=t.x,c=r.x,h=e.y,f=t.y,d=r.y,m=o<l?o<c?o:c:l<c?l:c,g=h<f?h<d?h:d:f<d?f:d,x=o>l?o>c?o:c:l>c?l:c,y=h>f?h>d?h:d:f>d?f:d;let M=r.next;for(;M!==e;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=y&&so(o,h,l,f,c,d,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Ty(s,e,t,r){const o=s.prev,l=s,c=s.next;if(jt(o,l,c)>=0)return!1;const h=o.x,f=l.x,d=c.x,m=o.y,g=l.y,x=c.y,y=h<f?h<d?h:d:f<d?f:d,M=m<g?m<x?m:x:g<x?g:x,b=h>f?h>d?h:d:f>d?f:d,S=m>g?m>x?m:x:g>x?g:x,_=vf(y,M,e,t,r),P=vf(b,S,e,t,r);let R=s.prevZ,w=s.nextZ;for(;R&&R.z>=_&&w&&w.z<=P;){if(R.x>=y&&R.x<=b&&R.y>=M&&R.y<=S&&R!==o&&R!==c&&so(h,m,f,g,d,x,R.x,R.y)&&jt(R.prev,R,R.next)>=0||(R=R.prevZ,w.x>=y&&w.x<=b&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&so(h,m,f,g,d,x,w.x,w.y)&&jt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;R&&R.z>=_;){if(R.x>=y&&R.x<=b&&R.y>=M&&R.y<=S&&R!==o&&R!==c&&so(h,m,f,g,d,x,R.x,R.y)&&jt(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;w&&w.z<=P;){if(w.x>=y&&w.x<=b&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&so(h,m,f,g,d,x,w.x,w.y)&&jt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function by(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!hc(o,l)&&d0(o,r,r.next,l)&&ma(o,l)&&ma(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ga(r),ga(r.next),r=s=l),r=r.next}while(r!==s);return ps(r)}function Ay(s,e,t,r,o,l){let c=s;do{let h=c.next.next;for(;h!==c.prev;){if(c.i!==h.i&&Fy(c,h)){let f=p0(c,h);c=ps(c,c.next),f=ps(f,f.next),pa(c,e,t,r,o,l,0),pa(f,e,t,r,o,l,0);return}h=h.next}c=c.next}while(c!==s)}function Ry(s,e,t,r){const o=[];let l,c,h,f,d;for(l=0,c=e.length;l<c;l++)h=e[l]*r,f=l<c-1?e[l+1]*r:s.length,d=f0(s,h,f,r,!1),d===d.next&&(d.steiner=!0),o.push(Uy(d));for(o.sort(Cy),l=0;l<o.length;l++)t=Py(o[l],t);return t}function Cy(s,e){return s.x-e.x}function Py(s,e){const t=Ly(s,e);if(!t)return e;const r=p0(t,s);return ps(r,r.next),ps(t,t.next)}function Ly(s,e){let t=e,r=-1/0,o;const l=s.x,c=s.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const x=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=l&&x>r&&(r=x,o=t.x<t.next.x?t:t.next,x===l))return o}t=t.next}while(t!==e);if(!o)return null;const h=o,f=o.x,d=o.y;let m=1/0,g;t=o;do l>=t.x&&t.x>=f&&l!==t.x&&so(c<d?l:r,c,f,d,c<d?r:l,c,t.x,t.y)&&(g=Math.abs(c-t.y)/(l-t.x),ma(t,s)&&(g<m||g===m&&(t.x>o.x||t.x===o.x&&Dy(o,t)))&&(o=t,m=g)),t=t.next;while(t!==h);return o}function Dy(s,e){return jt(s.prev,s,e.prev)<0&&jt(e.next,s,s.next)<0}function Ny(s,e,t,r){let o=s;do o.z===0&&(o.z=vf(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Iy(o)}function Iy(s){let e,t,r,o,l,c,h,f,d=1;do{for(t=s,s=null,l=null,c=0;t;){for(c++,r=t,h=0,e=0;e<d&&(h++,r=r.nextZ,!!r);e++);for(f=d;h>0||f>0&&r;)h!==0&&(f===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,h--):(o=r,r=r.nextZ,f--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,d*=2}while(c>1);return s}function vf(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Uy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function so(s,e,t,r,o,l,c,h){return(o-c)*(e-h)>=(s-c)*(l-h)&&(s-c)*(r-h)>=(t-c)*(e-h)&&(t-c)*(l-h)>=(o-c)*(r-h)}function Fy(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Oy(s,e)&&(ma(s,e)&&ma(e,s)&&ky(s,e)&&(jt(s.prev,s,e.prev)||jt(s,e.prev,e))||hc(s,e)&&jt(s.prev,s,s.next)>0&&jt(e.prev,e,e.next)>0)}function jt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function hc(s,e){return s.x===e.x&&s.y===e.y}function d0(s,e,t,r){const o=$l(jt(s,e,t)),l=$l(jt(s,e,r)),c=$l(jt(t,r,s)),h=$l(jt(t,r,e));return!!(o!==l&&c!==h||o===0&&ql(s,t,e)||l===0&&ql(s,r,e)||c===0&&ql(t,s,r)||h===0&&ql(t,e,r))}function ql(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $l(s){return s>0?1:s<0?-1:0}function Oy(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&d0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ma(s,e){return jt(s.prev,s,s.next)<0?jt(s,e,s.next)>=0&&jt(s,s.prev,e)>=0:jt(s,e,s.prev)<0||jt(s,s.next,e)<0}function ky(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function p0(s,e){const t=new _f(s.i,s.x,s.y),r=new _f(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function Zm(s,e,t,r){const o=new _f(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function ga(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _f(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zy(s,e,t,r){let o=0;for(let l=e,c=t-r;l<t;l+=r)o+=(s[c]-s[l])*(s[l+1]+s[c+1]),c=l;return o}class ca{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return ca.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Km(e),Jm(r,e);let c=e.length;t.forEach(Km);for(let f=0;f<t.length;f++)o.push(c),c+=t[f].length,Jm(r,t[f]);const h=Ey.triangulate(r,o);for(let f=0;f<h.length;f+=3)l.push(h.slice(f,f+3));return l}}function Km(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Jm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ir extends In{constructor(e=new Bf([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],l=[];for(let h=0,f=e.length;h<f;h++){const d=e[h];c(d)}this.setAttribute("position",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2)),this.computeVertexNormals();function c(h){const f=[],d=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1;let x=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:y-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const _=t.extrudePath,P=t.UVGenerator!==void 0?t.UVGenerator:By;let R,w=!1,O,N,I,D;_&&(R=_.getSpacedPoints(m),w=!0,x=!1,O=_.computeFrenetFrames(m,!1),N=new q,I=new q,D=new q),x||(S=0,y=0,M=0,b=0);const T=h.extractPoints(d);let E=T.shape;const U=T.holes;if(!ca.isClockWise(E)){E=E.reverse();for(let _e=0,Re=U.length;_e<Re;_e++){const k=U[_e];ca.isClockWise(k)&&(U[_e]=k.reverse())}}const H=ca.triangulateShape(E,U),j=E;for(let _e=0,Re=U.length;_e<Re;_e++){const k=U[_e];E=E.concat(k)}function Q(_e,Re,k){return Re||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Re,k)}const $=E.length,se=H.length;function G(_e,Re,k){let Je,Ee,He;const Pe=_e.x-Re.x,nt=_e.y-Re.y,Ue=k.x-_e.x,F=k.y-_e.y,C=Pe*Pe+nt*nt,oe=Pe*F-nt*Ue;if(Math.abs(oe)>Number.EPSILON){const de=Math.sqrt(C),xe=Math.sqrt(Ue*Ue+F*F),pe=Re.x-nt/de,$e=Re.y+Pe/de,De=k.x-F/xe,Ve=k.y+Ue/xe,pt=((De-pe)*F-(Ve-$e)*Ue)/(Pe*F-nt*Ue);Je=pe+Pe*pt-_e.x,Ee=$e+nt*pt-_e.y;const we=Je*Je+Ee*Ee;if(we<=2)return new Ae(Je,Ee);He=Math.sqrt(we/2)}else{let de=!1;Pe>Number.EPSILON?Ue>Number.EPSILON&&(de=!0):Pe<-Number.EPSILON?Ue<-Number.EPSILON&&(de=!0):Math.sign(nt)===Math.sign(F)&&(de=!0),de?(Je=-nt,Ee=Pe,He=Math.sqrt(C)):(Je=Pe,Ee=nt,He=Math.sqrt(C/2))}return new Ae(Je/He,Ee/He)}const re=[];for(let _e=0,Re=j.length,k=Re-1,Je=_e+1;_e<Re;_e++,k++,Je++)k===Re&&(k=0),Je===Re&&(Je=0),re[_e]=G(j[_e],j[k],j[Je]);const ne=[];let z,V=re.concat();for(let _e=0,Re=U.length;_e<Re;_e++){const k=U[_e];z=[];for(let Je=0,Ee=k.length,He=Ee-1,Pe=Je+1;Je<Ee;Je++,He++,Pe++)He===Ee&&(He=0),Pe===Ee&&(Pe=0),z[Je]=G(k[Je],k[He],k[Pe]);ne.push(z),V=V.concat(z)}for(let _e=0;_e<S;_e++){const Re=_e/S,k=y*Math.cos(Re*Math.PI/2),Je=M*Math.sin(Re*Math.PI/2)+b;for(let Ee=0,He=j.length;Ee<He;Ee++){const Pe=Q(j[Ee],re[Ee],Je);ve(Pe.x,Pe.y,-k)}for(let Ee=0,He=U.length;Ee<He;Ee++){const Pe=U[Ee];z=ne[Ee];for(let nt=0,Ue=Pe.length;nt<Ue;nt++){const F=Q(Pe[nt],z[nt],Je);ve(F.x,F.y,-k)}}}const ge=M+b;for(let _e=0;_e<$;_e++){const Re=x?Q(E[_e],V[_e],ge):E[_e];w?(I.copy(O.normals[0]).multiplyScalar(Re.x),N.copy(O.binormals[0]).multiplyScalar(Re.y),D.copy(R[0]).add(I).add(N),ve(D.x,D.y,D.z)):ve(Re.x,Re.y,0)}for(let _e=1;_e<=m;_e++)for(let Re=0;Re<$;Re++){const k=x?Q(E[Re],V[Re],ge):E[Re];w?(I.copy(O.normals[_e]).multiplyScalar(k.x),N.copy(O.binormals[_e]).multiplyScalar(k.y),D.copy(R[_e]).add(I).add(N),ve(D.x,D.y,D.z)):ve(k.x,k.y,g/m*_e)}for(let _e=S-1;_e>=0;_e--){const Re=_e/S,k=y*Math.cos(Re*Math.PI/2),Je=M*Math.sin(Re*Math.PI/2)+b;for(let Ee=0,He=j.length;Ee<He;Ee++){const Pe=Q(j[Ee],re[Ee],Je);ve(Pe.x,Pe.y,g+k)}for(let Ee=0,He=U.length;Ee<He;Ee++){const Pe=U[Ee];z=ne[Ee];for(let nt=0,Ue=Pe.length;nt<Ue;nt++){const F=Q(Pe[nt],z[nt],Je);w?ve(F.x,F.y+R[m-1].y,R[m-1].x+k):ve(F.x,F.y,g+k)}}}te(),fe();function te(){const _e=o.length/3;if(x){let Re=0,k=$*Re;for(let Je=0;Je<se;Je++){const Ee=H[Je];Le(Ee[2]+k,Ee[1]+k,Ee[0]+k)}Re=m+S*2,k=$*Re;for(let Je=0;Je<se;Je++){const Ee=H[Je];Le(Ee[0]+k,Ee[1]+k,Ee[2]+k)}}else{for(let Re=0;Re<se;Re++){const k=H[Re];Le(k[2],k[1],k[0])}for(let Re=0;Re<se;Re++){const k=H[Re];Le(k[0]+$*m,k[1]+$*m,k[2]+$*m)}}r.addGroup(_e,o.length/3-_e,0)}function fe(){const _e=o.length/3;let Re=0;Te(j,Re),Re+=j.length;for(let k=0,Je=U.length;k<Je;k++){const Ee=U[k];Te(Ee,Re),Re+=Ee.length}r.addGroup(_e,o.length/3-_e,1)}function Te(_e,Re){let k=_e.length;for(;--k>=0;){const Je=k;let Ee=k-1;Ee<0&&(Ee=_e.length-1);for(let He=0,Pe=m+S*2;He<Pe;He++){const nt=$*He,Ue=$*(He+1),F=Re+Je+nt,C=Re+Ee+nt,oe=Re+Ee+Ue,de=Re+Je+Ue;Be(F,C,oe,de)}}}function ve(_e,Re,k){f.push(_e),f.push(Re),f.push(k)}function Le(_e,Re,k){Ke(_e),Ke(Re),Ke(k);const Je=o.length/3,Ee=P.generateTopUV(r,o,Je-3,Je-2,Je-1);_t(Ee[0]),_t(Ee[1]),_t(Ee[2])}function Be(_e,Re,k,Je){Ke(_e),Ke(Re),Ke(Je),Ke(Re),Ke(k),Ke(Je);const Ee=o.length/3,He=P.generateSideWallUV(r,o,Ee-6,Ee-3,Ee-2,Ee-1);_t(He[0]),_t(He[1]),_t(He[3]),_t(He[1]),_t(He[2]),_t(He[3])}function Ke(_e){o.push(f[_e*3+0]),o.push(f[_e*3+1]),o.push(f[_e*3+2])}function _t(_e){l.push(_e.x),l.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return Hy(t,r,e)}static fromJSON(e,t){const r=[];for(let l=0,c=e.shapes.length;l<c;l++){const h=t[e.shapes[l]];r.push(h)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new mf[o.type]().fromJSON(o)),new Ir(r,e.options)}}const By={generateTopUV:function(s,e,t,r,o){const l=e[t*3],c=e[t*3+1],h=e[r*3],f=e[r*3+1],d=e[o*3],m=e[o*3+1];return[new Ae(l,c),new Ae(h,f),new Ae(d,m)]},generateSideWallUV:function(s,e,t,r,o,l){const c=e[t*3],h=e[t*3+1],f=e[t*3+2],d=e[r*3],m=e[r*3+1],g=e[r*3+2],x=e[o*3],y=e[o*3+1],M=e[o*3+2],b=e[l*3],S=e[l*3+1],_=e[l*3+2];return Math.abs(h-m)<Math.abs(c-d)?[new Ae(c,1-f),new Ae(d,1-g),new Ae(x,1-M),new Ae(b,1-_)]:[new Ae(h,1-f),new Ae(m,1-g),new Ae(y,1-M),new Ae(S,1-_)]}};function Hy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const l=s[r];t.shapes.push(l.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hf extends zf{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hf(e.radius,e.detail)}}class Ur extends In{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,h=Math.floor(r),f=Math.floor(o),d=h+1,m=f+1,g=e/h,x=t/f,y=[],M=[],b=[],S=[];for(let _=0;_<m;_++){const P=_*x-c;for(let R=0;R<d;R++){const w=R*g-l;M.push(w,-P,0),b.push(0,0,1),S.push(R/h),S.push(1-_/f)}}for(let _=0;_<f;_++)for(let P=0;P<h;P++){const R=P+d*_,w=P+d*(_+1),O=P+1+d*(_+1),N=P+1+d*_;y.push(R,w,N),y.push(w,O,N)}this.setIndex(y),this.setAttribute("position",new Nt(M,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.widthSegments,e.heightSegments)}}class ya extends In{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(c+h,Math.PI);let d=0;const m=[],g=new q,x=new q,y=[],M=[],b=[],S=[];for(let _=0;_<=r;_++){const P=[],R=_/r;let w=0;_===0&&c===0?w=.5/t:_===r&&f===Math.PI&&(w=-.5/t);for(let O=0;O<=t;O++){const N=O/t;g.x=-e*Math.cos(o+N*l)*Math.sin(c+R*h),g.y=e*Math.cos(c+R*h),g.z=e*Math.sin(o+N*l)*Math.sin(c+R*h),M.push(g.x,g.y,g.z),x.copy(g).normalize(),b.push(x.x,x.y,x.z),S.push(N+w,1-R),P.push(d++)}m.push(P)}for(let _=0;_<r;_++)for(let P=0;P<t;P++){const R=m[_][P+1],w=m[_][P],O=m[_+1][P],N=m[_+1][P+1];(_!==0||c>0)&&y.push(R,w,N),(_!==r-1||f<Math.PI)&&y.push(w,O,N)}this.setIndex(y),this.setAttribute("position",new Nt(M,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class va extends In{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const c=[],h=[],f=[],d=[],m=new q,g=new q,x=new q;for(let y=0;y<=r;y++)for(let M=0;M<=o;M++){const b=M/o*l,S=y/r*Math.PI*2;g.x=(e+t*Math.cos(S))*Math.cos(b),g.y=(e+t*Math.cos(S))*Math.sin(b),g.z=t*Math.sin(S),h.push(g.x,g.y,g.z),m.x=e*Math.cos(b),m.y=e*Math.sin(b),x.subVectors(g,m).normalize(),f.push(x.x,x.y,x.z),d.push(M/o),d.push(y/r)}for(let y=1;y<=r;y++)for(let M=1;M<=o;M++){const b=(o+1)*y+M-1,S=(o+1)*(y-1)+M-1,_=(o+1)*(y-1)+M,P=(o+1)*y+M;c.push(b,S,P),c.push(S,_,P)}this.setIndex(c),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Vf extends In{constructor(e=1,t=.4,r=64,o=8,l=2,c=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:r,radialSegments:o,p:l,q:c},r=Math.floor(r),o=Math.floor(o);const h=[],f=[],d=[],m=[],g=new q,x=new q,y=new q,M=new q,b=new q,S=new q,_=new q;for(let R=0;R<=r;++R){const w=R/r*l*Math.PI*2;P(w,l,c,e,y),P(w+.01,l,c,e,M),S.subVectors(M,y),_.addVectors(M,y),b.crossVectors(S,_),_.crossVectors(b,S),b.normalize(),_.normalize();for(let O=0;O<=o;++O){const N=O/o*Math.PI*2,I=-t*Math.cos(N),D=t*Math.sin(N);g.x=y.x+(I*_.x+D*b.x),g.y=y.y+(I*_.y+D*b.y),g.z=y.z+(I*_.z+D*b.z),f.push(g.x,g.y,g.z),x.subVectors(g,y).normalize(),d.push(x.x,x.y,x.z),m.push(R/r),m.push(O/o)}}for(let R=1;R<=r;R++)for(let w=1;w<=o;w++){const O=(o+1)*(R-1)+(w-1),N=(o+1)*R+(w-1),I=(o+1)*R+w,D=(o+1)*(R-1)+w;h.push(O,N,D),h.push(N,I,D)}this.setIndex(h),this.setAttribute("position",new Nt(f,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(m,2));function P(R,w,O,N,I){const D=Math.cos(R),T=Math.sin(R),E=O/w*R,U=Math.cos(E);I.x=N*(2+U)*.5*D,I.y=N*(2+U)*T*.5,I.z=N*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class Vy extends _o{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new St(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Kn extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qg,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _a extends Kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gy extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wy extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qm={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jy{constructor(e,t,r){const o=this;let l=!1,c=0,h=0,f;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(m){h++,l===!1&&o.onStart!==void 0&&o.onStart(m,c,h),l=!0},this.itemEnd=function(m){c++,o.onProgress!==void 0&&o.onProgress(m,c,h),c===h&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(m){o.onError!==void 0&&o.onError(m)},this.resolveURL=function(m){return f?f(m):m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,g){return d.push(m,g),this},this.removeHandler=function(m){const g=d.indexOf(m);return g!==-1&&d.splice(g,2),this},this.getHandler=function(m){for(let g=0,x=d.length;g<x;g+=2){const y=d[g],M=d[g+1];if(y.global&&(y.lastIndex=0),y.test(m))return M}return null}}}const Xy=new jy;class Gf{constructor(e){this.manager=e!==void 0?e:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Gf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Xi={};class Yy extends Error{constructor(e,t){super(e),this.response=t}}class qy extends Gf{constructor(e){super(e)}load(e,t,r,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Qm.get(e);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:r,onError:o});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:r,onError:o});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),h=this.mimeType,f=this.responseType;fetch(c).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const m=Xi[e],g=d.body.getReader(),x=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),y=x?parseInt(x):0,M=y!==0;let b=0;const S=new ReadableStream({start(_){P();function P(){g.read().then(({done:R,value:w})=>{if(R)_.close();else{b+=w.byteLength;const O=new ProgressEvent("progress",{lengthComputable:M,loaded:b,total:y});for(let N=0,I=m.length;N<I;N++){const D=m[N];D.onProgress&&D.onProgress(O)}_.enqueue(w),P()}},R=>{_.error(R)})}}});return new Response(S)}else throw new Yy(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(f){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(m=>new DOMParser().parseFromString(m,h));case"json":return d.json();default:if(h===void 0)return d.text();{const g=/charset="?([^;"\s]*)"?/i.exec(h),x=g&&g[1]?g[1].toLowerCase():void 0,y=new TextDecoder(x);return d.arrayBuffer().then(M=>y.decode(M))}}}).then(d=>{Qm.add(e,d);const m=Xi[e];delete Xi[e];for(let g=0,x=m.length;g<x;g++){const y=m[g];y.onLoad&&y.onLoad(d)}}).catch(d=>{const m=Xi[e];if(m===void 0)throw this.manager.itemError(e),d;delete Xi[e];for(let g=0,x=m.length;g<x;g++){const y=m[g];y.onError&&y.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class $y extends Gf{constructor(e){super(e)}load(e,t,r,o){const l=this,c=new ay,h=new qy(this.manager);return h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setPath(this.path),h.setWithCredentials(l.withCredentials),h.load(e,function(f){let d;try{d=l.parse(f)}catch(m){if(o!==void 0)o(m);else{console.error(m);return}}d.image!==void 0?c.image=d.image:d.data!==void 0&&(c.image.width=d.width,c.image.height=d.height,c.image.data=d.data),c.wrapS=d.wrapS!==void 0?d.wrapS:Zi,c.wrapT=d.wrapT!==void 0?d.wrapT:Zi,c.magFilter=d.magFilter!==void 0?d.magFilter:Nn,c.minFilter=d.minFilter!==void 0?d.minFilter:Nn,c.anisotropy=d.anisotropy!==void 0?d.anisotropy:1,d.colorSpace!==void 0&&(c.colorSpace=d.colorSpace),d.flipY!==void 0&&(c.flipY=d.flipY),d.format!==void 0&&(c.format=d.format),d.type!==void 0&&(c.type=d.type),d.mipmaps!==void 0&&(c.mipmaps=d.mipmaps,c.minFilter=Lr),d.mipmapCount===1&&(c.minFilter=Nn),d.generateMipmaps!==void 0&&(c.generateMipmaps=d.generateMipmaps),c.needsUpdate=!0,t&&t(c,d)},r,o),c}}class m0 extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zy extends m0{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xh=new Xt,eg=new q,tg=new q;class Ky{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Df,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(eg),tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tg),t.updateMatrixWorld(),xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class g0 extends s0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=d*this.view.offsetX,c=l+d*this.view.width,h-=m*this.view.offsetY,f=h-m*this.view.height}this.projectionMatrix.makeOrthographic(l,c,h,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Jy extends Ky{constructor(){super(new g0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qy extends m0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Jy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class eS extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ng{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class tS extends ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ig(s,e,t,r){const o=nS(r);switch(t){case Hg:return s*e;case Gg:return s*e;case Wg:return s*e*2;case jg:return s*e/o.components*o.byteLength;case bf:return s*e/o.components*o.byteLength;case Xg:return s*e*2/o.components*o.byteLength;case Af:return s*e*2/o.components*o.byteLength;case Vg:return s*e*3/o.components*o.byteLength;case yi:return s*e*4/o.components*o.byteLength;case Rf:return s*e*4/o.components*o.byteLength;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Wh:return Math.max(s,16)*Math.max(e,8)/4;case Hh:case Gh:return Math.max(s,8)*Math.max(e,8)/2;case jh:case Xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ef:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case tf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case of:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case af:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case rc:case cf:case uf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Yg:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ff:case df:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nS(s){switch(s){case er:case kg:return{byteLength:1,components:1};case ha:case zg:case Ki:return{byteLength:2,components:1};case wf:case Tf:return{byteLength:2,components:4};case us:case Ef:case li:return{byteLength:4,components:1};case Bg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function v0(){let s=null,e=!1,t=null,r=null;function o(l,c){t(l,c),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function iS(s){const e=new WeakMap;function t(h,f){const d=h.array,m=h.usage,g=d.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,d,m),h.onUploadCallback();let y;if(d instanceof Float32Array)y=s.FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=s.SHORT;else if(d instanceof Uint32Array)y=s.UNSIGNED_INT;else if(d instanceof Int32Array)y=s.INT;else if(d instanceof Int8Array)y=s.BYTE;else if(d instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,f,d){const m=f.array,g=f.updateRanges;if(s.bindBuffer(d,h),g.length===0)s.bufferSubData(d,0,m);else{g.sort((y,M)=>y.start-M.start);let x=0;for(let y=1;y<g.length;y++){const M=g[x],b=g[y];b.start<=M.start+M.count+1?M.count=Math.max(M.count,b.start+b.count-M.start):(++x,g[x]=b)}g.length=x+1;for(let y=0,M=g.length;y<M;y++){const b=g[y];s.bufferSubData(d,b.start*m.BYTES_PER_ELEMENT,m,b.start,b.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(s.deleteBuffer(f.buffer),e.delete(h))}function c(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=e.get(h);if(d===void 0)e.set(h,t(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,f),d.version=h.version}}return{get:o,remove:l,update:c}}var rS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sS=`#ifdef USE_ALPHAHASH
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
#endif`,oS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uS=`#ifdef USE_AOMAP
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
#endif`,hS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fS=`#ifdef USE_BATCHING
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
#endif`,dS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vS=`#ifdef USE_IRIDESCENCE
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
#endif`,_S=`#ifdef USE_BUMPMAP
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
#endif`,xS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ES=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,TS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AS=`#define PI 3.141592653589793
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
} // validated`,RS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CS=`vec3 transformedNormal = objectNormal;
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
#endif`,PS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,DS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IS="gl_FragColor = linearToOutputTexel( gl_FragColor );",US=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,FS=`#ifdef USE_ENVMAP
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
#endif`,OS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kS=`#ifdef USE_ENVMAP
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
#endif`,zS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BS=`#ifdef USE_ENVMAP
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
#endif`,HS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,GS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jS=`#ifdef USE_GRADIENTMAP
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
}`,XS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$S=`uniform bool receiveShadow;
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
#endif`,ZS=`#ifdef USE_ENVMAP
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
#endif`,KS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,QS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tM=`PhysicalMaterial material;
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
#endif`,nM=`struct PhysicalMaterial {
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
}`,iM=`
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
#endif`,rM=`#if defined( RE_IndirectDiffuse )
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
#endif`,sM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dM=`#if defined( USE_POINTS_UV )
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
#endif`,pM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_M=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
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
#endif`,yM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,MM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,TM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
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
#endif`,AM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,PM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,LM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,DM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,NM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,UM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,VM=`float getShadowMask() {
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
}`,GM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WM=`#ifdef USE_SKINNING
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
#endif`,jM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XM=`#ifdef USE_SKINNING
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
#endif`,YM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KM=`#ifdef USE_TRANSMISSION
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
#endif`,JM=`#ifdef USE_TRANSMISSION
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,h1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,x1=`#define LAMBERT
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
}`,y1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,M1=`#define MATCAP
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
}`,E1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,A1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,P1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:rS,alphahash_pars_fragment:sS,alphamap_fragment:oS,alphamap_pars_fragment:aS,alphatest_fragment:lS,alphatest_pars_fragment:cS,aomap_fragment:uS,aomap_pars_fragment:hS,batching_pars_vertex:fS,batching_vertex:dS,begin_vertex:pS,beginnormal_vertex:mS,bsdfs:gS,iridescence_fragment:vS,bumpmap_pars_fragment:_S,clipping_planes_fragment:xS,clipping_planes_pars_fragment:yS,clipping_planes_pars_vertex:SS,clipping_planes_vertex:MS,color_fragment:ES,color_pars_fragment:wS,color_pars_vertex:TS,color_vertex:bS,common:AS,cube_uv_reflection_fragment:RS,defaultnormal_vertex:CS,displacementmap_pars_vertex:PS,displacementmap_vertex:LS,emissivemap_fragment:DS,emissivemap_pars_fragment:NS,colorspace_fragment:IS,colorspace_pars_fragment:US,envmap_fragment:FS,envmap_common_pars_fragment:OS,envmap_pars_fragment:kS,envmap_pars_vertex:zS,envmap_physical_pars_fragment:ZS,envmap_vertex:BS,fog_vertex:HS,fog_pars_vertex:VS,fog_fragment:GS,fog_pars_fragment:WS,gradientmap_pars_fragment:jS,lightmap_pars_fragment:XS,lights_lambert_fragment:YS,lights_lambert_pars_fragment:qS,lights_pars_begin:$S,lights_toon_fragment:KS,lights_toon_pars_fragment:JS,lights_phong_fragment:QS,lights_phong_pars_fragment:eM,lights_physical_fragment:tM,lights_physical_pars_fragment:nM,lights_fragment_begin:iM,lights_fragment_maps:rM,lights_fragment_end:sM,logdepthbuf_fragment:oM,logdepthbuf_pars_fragment:aM,logdepthbuf_pars_vertex:lM,logdepthbuf_vertex:cM,map_fragment:uM,map_pars_fragment:hM,map_particle_fragment:fM,map_particle_pars_fragment:dM,metalnessmap_fragment:pM,metalnessmap_pars_fragment:mM,morphinstance_vertex:gM,morphcolor_vertex:vM,morphnormal_vertex:_M,morphtarget_pars_vertex:xM,morphtarget_vertex:yM,normal_fragment_begin:SM,normal_fragment_maps:MM,normal_pars_fragment:EM,normal_pars_vertex:wM,normal_vertex:TM,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:AM,clearcoat_normal_fragment_maps:RM,clearcoat_pars_fragment:CM,iridescence_pars_fragment:PM,opaque_fragment:LM,packing:DM,premultiplied_alpha_fragment:NM,project_vertex:IM,dithering_fragment:UM,dithering_pars_fragment:FM,roughnessmap_fragment:OM,roughnessmap_pars_fragment:kM,shadowmap_pars_fragment:zM,shadowmap_pars_vertex:BM,shadowmap_vertex:HM,shadowmask_pars_fragment:VM,skinbase_vertex:GM,skinning_pars_vertex:WM,skinning_vertex:jM,skinnormal_vertex:XM,specularmap_fragment:YM,specularmap_pars_fragment:qM,tonemapping_fragment:$M,tonemapping_pars_fragment:ZM,transmission_fragment:KM,transmission_pars_fragment:JM,uv_pars_fragment:QM,uv_pars_vertex:e1,uv_vertex:t1,worldpos_vertex:n1,background_vert:i1,background_frag:r1,backgroundCube_vert:s1,backgroundCube_frag:o1,cube_vert:a1,cube_frag:l1,depth_vert:c1,depth_frag:u1,distanceRGBA_vert:h1,distanceRGBA_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:v1,meshbasic_frag:_1,meshlambert_vert:x1,meshlambert_frag:y1,meshmatcap_vert:S1,meshmatcap_frag:M1,meshnormal_vert:E1,meshnormal_frag:w1,meshphong_vert:T1,meshphong_frag:b1,meshphysical_vert:A1,meshphysical_frag:R1,meshtoon_vert:C1,meshtoon_frag:P1,points_vert:L1,points_frag:D1,shadow_vert:N1,shadow_frag:I1,sprite_vert:U1,sprite_frag:F1},Fe={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ai={basic:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new St(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Dn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Dn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Dn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new St(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Dn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Dn([Fe.points,Fe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Dn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Dn([Fe.common,Fe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Dn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Dn([Fe.sprite,Fe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Dn([Fe.common,Fe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Dn([Fe.lights,Fe.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ai.physical={uniforms:Dn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Zl={r:0,b:0,g:0},rs=new Ci,O1=new Xt;function k1(s,e,t,r,o,l,c){const h=new St(0);let f=l===!0?0:1,d,m,g=null,x=0,y=null;function M(R){let w=R.isScene===!0?R.background:null;return w&&w.isTexture&&(w=(R.backgroundBlurriness>0?t:e).get(w)),w}function b(R){let w=!1;const O=M(R);O===null?_(h,f):O&&O.isColor&&(_(O,1),w=!0);const N=s.xr.getEnvironmentBlendMode();N==="additive"?r.buffers.color.setClear(0,0,0,1,c):N==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||w)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(R,w){const O=M(w);O&&(O.isCubeTexture||O.mapping===uc)?(m===void 0&&(m=new Et(new Si(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:vo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(N,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),rs.copy(w.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.material.uniforms.envMap.value=O,m.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(rs)),m.material.toneMapped=Lt.getTransfer(O.colorSpace)!==Ut,(g!==O||x!==O.version||y!==s.toneMapping)&&(m.material.needsUpdate=!0,g=O,x=O.version,y=s.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):O&&O.isTexture&&(d===void 0&&(d=new Et(new Ur(2,2),new Or({name:"BackgroundMaterial",uniforms:vo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=O,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Lt.getTransfer(O.colorSpace)!==Ut,O.matrixAutoUpdate===!0&&O.updateMatrix(),d.material.uniforms.uvTransform.value.copy(O.matrix),(g!==O||x!==O.version||y!==s.toneMapping)&&(d.material.needsUpdate=!0,g=O,x=O.version,y=s.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null))}function _(R,w){R.getRGB(Zl,r0(s)),r.buffers.color.setClear(Zl.r,Zl.g,Zl.b,w,c)}function P(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),d!==void 0&&(d.geometry.dispose(),d.material.dispose())}return{getClearColor:function(){return h},setClearColor:function(R,w=1){h.set(R),f=w,_(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,_(h,f)},render:b,addToRenderList:S,dispose:P}}function z1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=x(null);let l=o,c=!1;function h(E,U,Y,H,j){let Q=!1;const $=g(H,Y,U);l!==$&&(l=$,d(l.object)),Q=y(E,H,Y,j),Q&&M(E,H,Y,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(Q||c)&&(c=!1,w(E,U,Y,H),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function f(){return s.createVertexArray()}function d(E){return s.bindVertexArray(E)}function m(E){return s.deleteVertexArray(E)}function g(E,U,Y){const H=Y.wireframe===!0;let j=r[E.id];j===void 0&&(j={},r[E.id]=j);let Q=j[U.id];Q===void 0&&(Q={},j[U.id]=Q);let $=Q[H];return $===void 0&&($=x(f()),Q[H]=$),$}function x(E){const U=[],Y=[],H=[];for(let j=0;j<t;j++)U[j]=0,Y[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:H,object:E,attributes:{},index:null}}function y(E,U,Y,H){const j=l.attributes,Q=U.attributes;let $=0;const se=Y.getAttributes();for(const G in se)if(se[G].location>=0){const ne=j[G];let z=Q[G];if(z===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;$++}return l.attributesNum!==$||l.index!==H}function M(E,U,Y,H){const j={},Q=U.attributes;let $=0;const se=Y.getAttributes();for(const G in se)if(se[G].location>=0){let ne=Q[G];ne===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor));const z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),j[G]=z,$++}l.attributes=j,l.attributesNum=$,l.index=H}function b(){const E=l.newAttributes;for(let U=0,Y=E.length;U<Y;U++)E[U]=0}function S(E){_(E,0)}function _(E,U){const Y=l.newAttributes,H=l.enabledAttributes,j=l.attributeDivisors;Y[E]=1,H[E]===0&&(s.enableVertexAttribArray(E),H[E]=1),j[E]!==U&&(s.vertexAttribDivisor(E,U),j[E]=U)}function P(){const E=l.newAttributes,U=l.enabledAttributes;for(let Y=0,H=U.length;Y<H;Y++)U[Y]!==E[Y]&&(s.disableVertexAttribArray(Y),U[Y]=0)}function R(E,U,Y,H,j,Q,$){$===!0?s.vertexAttribIPointer(E,U,Y,j,Q):s.vertexAttribPointer(E,U,Y,H,j,Q)}function w(E,U,Y,H){b();const j=H.attributes,Q=Y.getAttributes(),$=U.defaultAttributeValues;for(const se in Q){const G=Q[se];if(G.location>=0){let re=j[se];if(re===void 0&&(se==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),se==="instanceColor"&&E.instanceColor&&(re=E.instanceColor)),re!==void 0){const ne=re.normalized,z=re.itemSize,V=e.get(re);if(V===void 0)continue;const ge=V.buffer,te=V.type,fe=V.bytesPerElement,Te=te===s.INT||te===s.UNSIGNED_INT||re.gpuType===Ef;if(re.isInterleavedBufferAttribute){const ve=re.data,Le=ve.stride,Be=re.offset;if(ve.isInstancedInterleavedBuffer){for(let Ke=0;Ke<G.locationSize;Ke++)_(G.location+Ke,ve.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ke=0;Ke<G.locationSize;Ke++)S(G.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let Ke=0;Ke<G.locationSize;Ke++)R(G.location+Ke,z/G.locationSize,te,ne,Le*fe,(Be+z/G.locationSize*Ke)*fe,Te)}else{if(re.isInstancedBufferAttribute){for(let ve=0;ve<G.locationSize;ve++)_(G.location+ve,re.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ve=0;ve<G.locationSize;ve++)S(G.location+ve);s.bindBuffer(s.ARRAY_BUFFER,ge);for(let ve=0;ve<G.locationSize;ve++)R(G.location+ve,z/G.locationSize,te,ne,z*fe,z/G.locationSize*ve*fe,Te)}}else if($!==void 0){const ne=$[se];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(G.location,ne);break;case 3:s.vertexAttrib3fv(G.location,ne);break;case 4:s.vertexAttrib4fv(G.location,ne);break;default:s.vertexAttrib1fv(G.location,ne)}}}}P()}function O(){D();for(const E in r){const U=r[E];for(const Y in U){const H=U[Y];for(const j in H)m(H[j].object),delete H[j];delete U[Y]}delete r[E]}}function N(E){if(r[E.id]===void 0)return;const U=r[E.id];for(const Y in U){const H=U[Y];for(const j in H)m(H[j].object),delete H[j];delete U[Y]}delete r[E.id]}function I(E){for(const U in r){const Y=r[U];if(Y[E.id]===void 0)continue;const H=Y[E.id];for(const j in H)m(H[j].object),delete H[j];delete Y[E.id]}}function D(){T(),c=!0,l!==o&&(l=o,d(l.object))}function T(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:D,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:S,disableUnusedAttributes:P}}function B1(s,e,t){let r;function o(d){r=d}function l(d,m){s.drawArrays(r,d,m),t.update(m,r,1)}function c(d,m,g){g!==0&&(s.drawArraysInstanced(r,d,m,g),t.update(m,r,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,m,0,g);let y=0;for(let M=0;M<g;M++)y+=m[M];t.update(y,r,1)}function f(d,m,g,x){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<d.length;M++)c(d[M],m[M],x[M]);else{y.multiDrawArraysInstancedWEBGL(r,d,0,m,0,x,0,g);let M=0;for(let b=0;b<g;b++)M+=m[b]*x[b];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function H1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(I){return!(I!==yi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const D=I===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==er&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==li&&!D)}function f(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const m=f(d);m!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);const g=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=M>0,N=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:M,maxTextureSize:b,maxCubemapSize:S,maxAttributes:_,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:w,vertexTextures:O,maxSamples:N}}function V1(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new Rr,h=new gt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||r!==0||o;return o=x,r=g.length,y},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,x){t=m(g,x,0)},this.setState=function(g,x,y){const M=g.clippingPlanes,b=g.clipIntersection,S=g.clipShadows,_=s.get(g);if(!o||M===null||M.length===0||l&&!S)l?m(null):d();else{const P=l?0:r,R=P*4;let w=_.clippingState||null;f.value=w,w=m(M,x,R,y);for(let O=0;O!==R;++O)w[O]=t[O];_.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=P}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,x,y,M){const b=g!==null?g.length:0;let S=null;if(b!==0){if(S=f.value,M!==!0||S===null){const _=y+b*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(S===null||S.length<_)&&(S=new Float32Array(_));for(let R=0,w=y;R!==b;++R,w+=4)c.copy(g[R]).applyMatrix4(P,h),c.normal.toArray(S,w),S[w+3]=c.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,S}}function G1(s){let e=new WeakMap;function t(c,h){return h===oc?c.mapping=fo:h===zh&&(c.mapping=po),c}function r(c){if(c&&c.isTexture){const h=c.mapping;if(h===oc||h===zh)if(e.has(c)){const f=e.get(c).texture;return t(f,c.mapping)}else{const f=c.image;if(f&&f.height>0){const d=new sy(f.height);return d.fromEquirectangularTexture(s,c),e.set(c,d),c.addEventListener("dispose",o),t(d.texture,c.mapping)}else return null}}return c}function o(c){const h=c.target;h.removeEventListener("dispose",o);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const oo=4,rg=[.125,.215,.35,.446,.526,.582],cs=20,yh=new g0,sg=new St;let Sh=null,Mh=0,Eh=0,wh=!1;const as=(1+Math.sqrt(5))/2,eo=1/as,og=[new q(-as,eo,0),new q(as,eo,0),new q(-eo,0,as),new q(eo,0,as),new q(0,as,-eo),new q(0,as,eo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class xf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Sh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sh,Mh,Eh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Eh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ki,format:yi,colorSpace:hs,depthBuffer:!1},o=ag(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ag(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W1(l)),this._blurMaterial=j1(l,e,t)}return o}_compileMaterial(e){const t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,yh)}_sceneToCubeUV(e,t,r,o){const h=new oi(90,1,t,r),f=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,x=m.toneMapping;m.getClearColor(sg),m.toneMapping=Nr,m.autoClear=!1;const y=new Lf({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),M=new Et(new Si,y);let b=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,b=!0):(y.color.copy(sg),b=!0);for(let _=0;_<6;_++){const P=_%3;P===0?(h.up.set(0,f[_],0),h.lookAt(d[_],0,0)):P===1?(h.up.set(0,0,f[_]),h.lookAt(0,d[_],0)):(h.up.set(0,f[_],0),h.lookAt(0,0,d[_]));const R=this._cubeSize;Kl(o,P*R,_>2?R:0,R,R),m.setRenderTarget(o),b&&m.render(M,h),m.render(e,h)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=x,m.autoClear=g,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===fo||e.mapping===po;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lg());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new Et(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;Kl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(c,yh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=og[(o-l-1)%og.length];this._blur(e,l-1,l,c,h)}t.autoClear=r}_blur(e,t,r,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",l),this._halfBlur(c,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,c,h){const f=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Et(this._lodPlanes[o],d),x=d.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*cs-1),b=l/M,S=isFinite(l)?1+Math.floor(m*b):cs;S>cs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${cs}`);const _=[];let P=0;for(let I=0;I<cs;++I){const D=I/b,T=Math.exp(-D*D/2);_.push(T),I===0?P+=T:I<S&&(P+=2*T)}for(let I=0;I<_.length;I++)_[I]=_[I]/P;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=_,x.latitudinal.value=c==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:R}=this;x.dTheta.value=M,x.mipInt.value=R-r;const w=this._sizeLods[o],O=3*w*(o>R-oo?o-R+oo:0),N=4*(this._cubeSize-w);Kl(t,O,N,3*w,2*w),f.setRenderTarget(t),f.render(g,yh)}}function W1(s){const e=[],t=[],r=[];let o=s;const l=s-oo+1+rg.length;for(let c=0;c<l;c++){const h=Math.pow(2,o);t.push(h);let f=1/h;c>s-oo?f=rg[c-s+oo-1]:c===0&&(f=0),r.push(f);const d=1/(h-2),m=-d,g=1+d,x=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,M=6,b=3,S=2,_=1,P=new Float32Array(b*M*y),R=new Float32Array(S*M*y),w=new Float32Array(_*M*y);for(let N=0;N<y;N++){const I=N%3*2/3-1,D=N>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];P.set(T,b*M*N),R.set(x,S*M*N);const E=[N,N,N,N,N,N];w.set(E,_*M*N)}const O=new In;O.setAttribute("position",new Ri(P,b)),O.setAttribute("uv",new Ri(R,S)),O.setAttribute("faceIndex",new Ri(w,_)),e.push(O),o>oo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function ag(s,e,t){const r=new fs(s,e,t);return r.texture.mapping=uc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Kl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function j1(s,e,t){const r=new Float32Array(cs),o=new q(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function lg(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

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
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function cg(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dr,depthTest:!1,depthWrite:!1})}function Wf(){return`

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
	`}function X1(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const f=h.mapping,d=f===oc||f===zh,m=f===fo||f===po;if(d||m){let g=e.get(h);const x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return t===null&&(t=new xf(s)),g=d?t.fromEquirectangular(h,g):t.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return d&&y&&y.height>0||m&&y&&o(y)?(t===null&&(t=new xf(s)),g=d?t.fromEquirectangular(h):t.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",l),g.texture):null}}}return h}function o(h){let f=0;const d=6;for(let m=0;m<d;m++)h[m]!==void 0&&f++;return f===d}function l(h){const f=h.target;f.removeEventListener("dispose",l);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function Y1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&io("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function q1(s,e,t,r){const o={},l=new WeakMap;function c(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const M in x.attributes)e.remove(x.attributes[M]);x.removeEventListener("dispose",c),delete o[x.id];const y=l.get(x);y&&(e.remove(y),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(g,x){return o[x.id]===!0||(x.addEventListener("dispose",c),o[x.id]=!0,t.memory.geometries++),x}function f(g){const x=g.attributes;for(const y in x)e.update(x[y],s.ARRAY_BUFFER)}function d(g){const x=[],y=g.index,M=g.attributes.position;let b=0;if(y!==null){const P=y.array;b=y.version;for(let R=0,w=P.length;R<w;R+=3){const O=P[R+0],N=P[R+1],I=P[R+2];x.push(O,N,N,I,I,O)}}else if(M!==void 0){const P=M.array;b=M.version;for(let R=0,w=P.length/3-1;R<w;R+=3){const O=R+0,N=R+1,I=R+2;x.push(O,N,N,I,I,O)}}else return;const S=new(Zg(x)?i0:n0)(x,1);S.version=b;const _=l.get(g);_&&e.remove(_),l.set(g,S)}function m(g){const x=l.get(g);if(x){const y=g.index;y!==null&&x.version<y.version&&d(g)}else d(g);return l.get(g)}return{get:h,update:f,getWireframeAttribute:m}}function $1(s,e,t){let r;function o(x){r=x}let l,c;function h(x){l=x.type,c=x.bytesPerElement}function f(x,y){s.drawElements(r,y,l,x*c),t.update(y,r,1)}function d(x,y,M){M!==0&&(s.drawElementsInstanced(r,y,l,x*c,M),t.update(y,r,M))}function m(x,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,x,0,M);let S=0;for(let _=0;_<M;_++)S+=y[_];t.update(S,r,1)}function g(x,y,M,b){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let _=0;_<x.length;_++)d(x[_]/c,y[_],b[_]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,l,x,0,b,0,M);let _=0;for(let P=0;P<M;P++)_+=y[P]*b[P];t.update(_,r,1)}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function Z1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,h){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function K1(s,e,t){const r=new WeakMap,o=new $t;function l(c,h,f){const d=c.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let x=r.get(h);if(x===void 0||x.count!==g){let E=function(){D.dispose(),r.delete(h),h.removeEventListener("dispose",E)};var y=E;x!==void 0&&x.texture.dispose();const M=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let w=0;M===!0&&(w=1),b===!0&&(w=2),S===!0&&(w=3);let O=h.attributes.position.count*w,N=1;O>e.maxTextureSize&&(N=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const I=new Float32Array(O*N*4*g),D=new Jg(I,O,N,g);D.type=li,D.needsUpdate=!0;const T=w*4;for(let U=0;U<g;U++){const Y=_[U],H=P[U],j=R[U],Q=O*N*4*U;for(let $=0;$<Y.count;$++){const se=$*T;M===!0&&(o.fromBufferAttribute(Y,$),I[Q+se+0]=o.x,I[Q+se+1]=o.y,I[Q+se+2]=o.z,I[Q+se+3]=0),b===!0&&(o.fromBufferAttribute(H,$),I[Q+se+4]=o.x,I[Q+se+5]=o.y,I[Q+se+6]=o.z,I[Q+se+7]=0),S===!0&&(o.fromBufferAttribute(j,$),I[Q+se+8]=o.x,I[Q+se+9]=o.y,I[Q+se+10]=o.z,I[Q+se+11]=j.itemSize===4?o.w:1)}}x={count:g,texture:D,size:new Ae(O,N)},r.set(h,x),h.addEventListener("dispose",E)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<d.length;S++)M+=d[S];const b=h.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",b),f.getUniforms().setValue(s,"morphTargetInfluences",d)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function J1(s,e,t,r){let o=new WeakMap;function l(f){const d=r.render.frame,m=f.geometry,g=e.get(f,m);if(o.get(g)!==d&&(e.update(g),o.set(g,d)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==d&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),o.set(f,d))),f.isSkinnedMesh){const x=f.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return g}function c(){o=new WeakMap}function h(f){const d=f.target;d.removeEventListener("dispose",h),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:l,dispose:c}}const _0=new Tn,ug=new a0(1,1),x0=new Jg,y0=new Bx,S0=new o0,hg=[],fg=[],dg=new Float32Array(16),pg=new Float32Array(9),mg=new Float32Array(4);function xo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=hg[o];if(l===void 0&&(l=new Float32Array(o),hg[o]=l),e!==0){r.toArray(l,0);for(let c=1,h=0;c!==e;++c)h+=t,s[c].toArray(l,h)}return l}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function on(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function fc(s,e){let t=fg[e];t===void 0&&(t=new Int32Array(e),fg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function Q1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),on(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),on(t,e)}}function nE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),on(t,e)}}function iE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;mg.set(r),s.uniformMatrix2fv(this.addr,!1,mg),on(t,r)}}function rE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;pg.set(r),s.uniformMatrix3fv(this.addr,!1,pg),on(t,r)}}function sE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,r))return;dg.set(r),s.uniformMatrix4fv(this.addr,!1,dg),on(t,r)}}function oE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function aE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),on(t,e)}}function lE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),on(t,e)}}function cE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),on(t,e)}}function uE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function hE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),on(t,e)}}function fE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),on(t,e)}}function dE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),on(t,e)}}function pE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(ug.compareFunction=$g,l=ug):l=_0,t.setTexture2D(e||l,o)}function mE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||y0,o)}function gE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||S0,o)}function vE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||x0,o)}function _E(s){switch(s){case 5126:return Q1;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return rE;case 35676:return sE;case 5124:case 35670:return oE;case 35667:case 35671:return aE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return uE;case 36294:return hE;case 36295:return fE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return vE}}function xE(s,e){s.uniform1fv(this.addr,e)}function yE(s,e){const t=xo(e,this.size,2);s.uniform2fv(this.addr,t)}function SE(s,e){const t=xo(e,this.size,3);s.uniform3fv(this.addr,t)}function ME(s,e){const t=xo(e,this.size,4);s.uniform4fv(this.addr,t)}function EE(s,e){const t=xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wE(s,e){const t=xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function TE(s,e){const t=xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bE(s,e){s.uniform1iv(this.addr,e)}function AE(s,e){s.uniform2iv(this.addr,e)}function RE(s,e){s.uniform3iv(this.addr,e)}function CE(s,e){s.uniform4iv(this.addr,e)}function PE(s,e){s.uniform1uiv(this.addr,e)}function LE(s,e){s.uniform2uiv(this.addr,e)}function DE(s,e){s.uniform3uiv(this.addr,e)}function NE(s,e){s.uniform4uiv(this.addr,e)}function IE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),on(r,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||_0,l[c])}function UE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),on(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||y0,l[c])}function FE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),on(r,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||S0,l[c])}function OE(s,e,t){const r=this.cache,o=e.length,l=fc(t,o);sn(r,l)||(s.uniform1iv(this.addr,l),on(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||x0,l[c])}function kE(s){switch(s){case 5126:return xE;case 35664:return yE;case 35665:return SE;case 35666:return ME;case 35674:return EE;case 35675:return wE;case 35676:return TE;case 5124:case 35670:return bE;case 35667:case 35671:return AE;case 35668:case 35672:return RE;case 35669:case 35673:return CE;case 5125:return PE;case 36294:return LE;case 36295:return DE;case 36296:return NE;case 35678:case 36198:case 36298:case 36306:case 35682:return IE;case 35679:case 36299:case 36307:return UE;case 35680:case 36300:case 36308:case 36293:return FE;case 36289:case 36303:case 36311:case 36292:return OE}}class zE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=_E(t.type)}}class BE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kE(t.type)}}class HE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const Th=/(\w+)(\])?(\[|\.)?/g;function gg(s,e){s.seq.push(e),s.map[e.id]=e}function VE(s,e,t){const r=s.name,o=r.length;for(Th.lastIndex=0;;){const l=Th.exec(r),c=Th.lastIndex;let h=l[1];const f=l[2]==="]",d=l[3];if(f&&(h=h|0),d===void 0||d==="["&&c+2===o){gg(t,d===void 0?new zE(h,s,e):new BE(h,s,e));break}else{let g=t.map[h];g===void 0&&(g=new HE(h),gg(t,g)),t=g}}}class sc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);VE(l,c,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function vg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const GE=37297;let WE=0;function jE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const h=c+1;r.push(`${h===e?">":" "} ${h}: ${t[c]}`)}return r.join(`
`)}const _g=new gt;function XE(s){Lt._getMatrix(_g,Lt.workingColorSpace,s);const e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case ac:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+jE(s.getShaderSource(e),c)}else return o}function YE(s,e){const t=XE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qE(s,e){let t;switch(e){case J_:t="Linear";break;case Q_:t="Reinhard";break;case ex:t="Cineon";break;case Fg:t="ACESFilmic";break;case nx:t="AgX";break;case ix:t="Neutral";break;case tx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jl=new q;function $E(){Lt.getLuminanceCoefficients(Jl);const s=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function KE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function JE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:h}}return t}function ra(s){return s!==""}function yg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QE=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(s){return s.replace(QE,tw)}const ew=new Map;function tw(s,e){let t=vt[e];if(t===void 0){const r=ew.get(e);if(r!==void 0)t=vt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return yf(t)}const nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(s){return s.replace(nw,iw)}function iw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Eg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ng?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ig?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function sw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fo:case po:e="ENVMAP_TYPE_CUBE";break;case uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ow(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function aw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ug:e="ENVMAP_BLENDING_MULTIPLY";break;case Z_:e="ENVMAP_BLENDING_MIX";break;case K_:e="ENVMAP_BLENDING_ADD";break}return e}function lw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function cw(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,h=t.fragmentShader;const f=rw(t),d=sw(t),m=ow(t),g=aw(t),x=lw(t),y=ZE(t),M=KE(l),b=o.createProgram();let S,_,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ra).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ra).join(`
`),_.length>0&&(_+=`
`)):(S=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),_=[Eg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?vt.tonemapping_pars_fragment:"",t.toneMapping!==Nr?qE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,YE("linearToOutputTexel",t.outputColorSpace),$E(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),c=yf(c),c=yg(c,t),c=Sg(c,t),h=yf(h),h=yg(h,t),h=Sg(h,t),c=Mg(c),h=Mg(h),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Pm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const R=P+S+c,w=P+_+h,O=vg(o,o.VERTEX_SHADER,R),N=vg(o,o.FRAGMENT_SHADER,w);o.attachShader(b,O),o.attachShader(b,N),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function I(U){if(s.debug.checkShaderErrors){const Y=o.getProgramInfoLog(b).trim(),H=o.getShaderInfoLog(O).trim(),j=o.getShaderInfoLog(N).trim();let Q=!0,$=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,O,N);else{const se=xg(o,O,"vertex"),G=xg(o,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+se+`
`+G)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(H===""||j==="")&&($=!1);$&&(U.diagnostics={runnable:Q,programLog:Y,vertexShader:{log:H,prefix:S},fragmentShader:{log:j,prefix:_}})}o.deleteShader(O),o.deleteShader(N),D=new sc(o,b),T=JE(o,b)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(b,GE)),E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WE++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=N,this}let uw=0;class hw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new fw(e),t.set(e,r)),r}}class fw{constructor(e){this.id=uw++,this.code=e,this.usedTimes=0}}function dw(s,e,t,r,o,l,c){const h=new e0,f=new hw,d=new Set,m=[],g=o.logarithmicDepthBuffer,x=o.vertexTextures;let y=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return d.add(T),T===0?"uv":`uv${T}`}function S(T,E,U,Y,H){const j=Y.fog,Q=H.geometry,$=T.isMeshStandardMaterial?Y.environment:null,se=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),G=se&&se.mapping===uc?se.image.height:null,re=M[T.type];T.precision!==null&&(y=o.getMaxPrecision(T.precision),y!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",y,"instead."));const ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,z=ne!==void 0?ne.length:0;let V=0;Q.morphAttributes.position!==void 0&&(V=1),Q.morphAttributes.normal!==void 0&&(V=2),Q.morphAttributes.color!==void 0&&(V=3);let ge,te,fe,Te;if(re){const bt=Ai[re];ge=bt.vertexShader,te=bt.fragmentShader}else ge=T.vertexShader,te=T.fragmentShader,f.update(T),fe=f.getVertexShaderID(T),Te=f.getFragmentShaderID(T);const ve=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Be=H.isInstancedMesh===!0,Ke=H.isBatchedMesh===!0,_t=!!T.map,_e=!!T.matcap,Re=!!se,k=!!T.aoMap,Je=!!T.lightMap,Ee=!!T.bumpMap,He=!!T.normalMap,Pe=!!T.displacementMap,nt=!!T.emissiveMap,Ue=!!T.metalnessMap,F=!!T.roughnessMap,C=T.anisotropy>0,oe=T.clearcoat>0,de=T.dispersion>0,xe=T.iridescence>0,pe=T.sheen>0,$e=T.transmission>0,De=C&&!!T.anisotropyMap,Ve=oe&&!!T.clearcoatMap,pt=oe&&!!T.clearcoatNormalMap,we=oe&&!!T.clearcoatRoughnessMap,Xe=xe&&!!T.iridescenceMap,it=xe&&!!T.iridescenceThicknessMap,ot=pe&&!!T.sheenColorMap,Ye=pe&&!!T.sheenRoughnessMap,xt=!!T.specularMap,ut=!!T.specularColorMap,Dt=!!T.specularIntensityMap,J=$e&&!!T.transmissionMap,Ne=$e&&!!T.thicknessMap,he=!!T.gradientMap,me=!!T.alphaMap,ke=T.alphaTest>0,Oe=!!T.alphaHash,ht=!!T.extensions;let kt=Nr;T.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(kt=s.toneMapping);const en={shaderID:re,shaderType:T.type,shaderName:T.name,vertexShader:ge,fragmentShader:te,defines:T.defines,customVertexShaderID:fe,customFragmentShaderID:Te,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:y,batching:Ke,batchingColor:Ke&&H._colorsTexture!==null,instancing:Be,instancingColor:Be&&H.instanceColor!==null,instancingMorph:Be&&H.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:hs,alphaToCoverage:!!T.alphaToCoverage,map:_t,matcap:_e,envMap:Re,envMapMode:Re&&se.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:Je,bumpMap:Ee,normalMap:He,displacementMap:x&&Pe,emissiveMap:nt,normalMapObjectSpace:He&&T.normalMapType===ax,normalMapTangentSpace:He&&T.normalMapType===qg,metalnessMap:Ue,roughnessMap:F,anisotropy:C,anisotropyMap:De,clearcoat:oe,clearcoatMap:Ve,clearcoatNormalMap:pt,clearcoatRoughnessMap:we,dispersion:de,iridescence:xe,iridescenceMap:Xe,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:ot,sheenRoughnessMap:Ye,specularMap:xt,specularColorMap:ut,specularIntensityMap:Dt,transmission:$e,transmissionMap:J,thicknessMap:Ne,gradientMap:he,opaque:T.transparent===!1&&T.blending===lo&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:ke,alphaHash:Oe,combine:T.combine,mapUv:_t&&b(T.map.channel),aoMapUv:k&&b(T.aoMap.channel),lightMapUv:Je&&b(T.lightMap.channel),bumpMapUv:Ee&&b(T.bumpMap.channel),normalMapUv:He&&b(T.normalMap.channel),displacementMapUv:Pe&&b(T.displacementMap.channel),emissiveMapUv:nt&&b(T.emissiveMap.channel),metalnessMapUv:Ue&&b(T.metalnessMap.channel),roughnessMapUv:F&&b(T.roughnessMap.channel),anisotropyMapUv:De&&b(T.anisotropyMap.channel),clearcoatMapUv:Ve&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:pt&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:it&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&b(T.sheenRoughnessMap.channel),specularMapUv:xt&&b(T.specularMap.channel),specularColorMapUv:ut&&b(T.specularColorMap.channel),specularIntensityMapUv:Dt&&b(T.specularIntensityMap.channel),transmissionMapUv:J&&b(T.transmissionMap.channel),thicknessMapUv:Ne&&b(T.thicknessMap.channel),alphaMapUv:me&&b(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(He||C),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(_t||me),fog:!!j,useFog:T.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:_t&&T.map.isVideoTexture===!0&&Lt.getTransfer(T.map.colorSpace)===Ut,decodeVideoTextureEmissive:nt&&T.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(T.emissiveMap.colorSpace)===Ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ai,flipSided:T.side===Gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ht&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&T.extensions.multiDraw===!0||Ke)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return en.vertexUv1s=d.has(1),en.vertexUv2s=d.has(2),en.vertexUv3s=d.has(3),d.clear(),en}function _(T){const E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(const U in T.defines)E.push(U),E.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(P(E,T),R(E,T),E.push(s.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function P(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function R(T,E){h.disableAll(),E.supportsVertexTextures&&h.enable(0),E.instancing&&h.enable(1),E.instancingColor&&h.enable(2),E.instancingMorph&&h.enable(3),E.matcap&&h.enable(4),E.envMap&&h.enable(5),E.normalMapObjectSpace&&h.enable(6),E.normalMapTangentSpace&&h.enable(7),E.clearcoat&&h.enable(8),E.iridescence&&h.enable(9),E.alphaTest&&h.enable(10),E.vertexColors&&h.enable(11),E.vertexAlphas&&h.enable(12),E.vertexUv1s&&h.enable(13),E.vertexUv2s&&h.enable(14),E.vertexUv3s&&h.enable(15),E.vertexTangents&&h.enable(16),E.anisotropy&&h.enable(17),E.alphaHash&&h.enable(18),E.batching&&h.enable(19),E.dispersion&&h.enable(20),E.batchingColor&&h.enable(21),T.push(h.mask),h.disableAll(),E.fog&&h.enable(0),E.useFog&&h.enable(1),E.flatShading&&h.enable(2),E.logarithmicDepthBuffer&&h.enable(3),E.reverseDepthBuffer&&h.enable(4),E.skinning&&h.enable(5),E.morphTargets&&h.enable(6),E.morphNormals&&h.enable(7),E.morphColors&&h.enable(8),E.premultipliedAlpha&&h.enable(9),E.shadowMapEnabled&&h.enable(10),E.doubleSided&&h.enable(11),E.flipSided&&h.enable(12),E.useDepthPacking&&h.enable(13),E.dithering&&h.enable(14),E.transmission&&h.enable(15),E.sheen&&h.enable(16),E.opaque&&h.enable(17),E.pointsUvs&&h.enable(18),E.decodeVideoTexture&&h.enable(19),E.decodeVideoTextureEmissive&&h.enable(20),E.alphaToCoverage&&h.enable(21),T.push(h.mask)}function w(T){const E=M[T.type];let U;if(E){const Y=Ai[E];U=ty.clone(Y.uniforms)}else U=T.uniforms;return U}function O(T,E){let U;for(let Y=0,H=m.length;Y<H;Y++){const j=m[Y];if(j.cacheKey===E){U=j,++U.usedTimes;break}}return U===void 0&&(U=new cw(s,E,T,l),m.push(U)),U}function N(T){if(--T.usedTimes===0){const E=m.indexOf(T);m[E]=m[m.length-1],m.pop(),T.destroy()}}function I(T){f.remove(T)}function D(){f.dispose()}return{getParameters:S,getProgramCacheKey:_,getUniforms:w,acquireProgram:O,releaseProgram:N,releaseShaderCache:I,programs:m,dispose:D}}function pw(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function r(c){s.delete(c)}function o(c,h,f){s.get(c)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function mw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function wg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(g,x,y,M,b,S){let _=s[e];return _===void 0?(_={id:g.id,object:g,geometry:x,material:y,groupOrder:M,renderOrder:g.renderOrder,z:b,group:S},s[e]=_):(_.id=g.id,_.object=g,_.geometry=x,_.material=y,_.groupOrder=M,_.renderOrder=g.renderOrder,_.z=b,_.group=S),e++,_}function h(g,x,y,M,b,S){const _=c(g,x,y,M,b,S);y.transmission>0?r.push(_):y.transparent===!0?o.push(_):t.push(_)}function f(g,x,y,M,b,S){const _=c(g,x,y,M,b,S);y.transmission>0?r.unshift(_):y.transparent===!0?o.unshift(_):t.unshift(_)}function d(g,x){t.length>1&&t.sort(g||mw),r.length>1&&r.sort(x||wg),o.length>1&&o.sort(x||wg)}function m(){for(let g=e,x=s.length;g<x;g++){const y=s[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:f,finish:m,sort:d}}function gw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new Tg,s.set(r,[c])):o>=l.length?(c=new Tg,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function vw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new St};break;case"SpotLight":t={position:new q,direction:new q,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function _w(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let xw=0;function yw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Sw(s){const e=new vw,t=_w(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new q);const o=new q,l=new Xt,c=new Xt;function h(d){let m=0,g=0,x=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let y=0,M=0,b=0,S=0,_=0,P=0,R=0,w=0,O=0,N=0,I=0;d.sort(yw);for(let T=0,E=d.length;T<E;T++){const U=d[T],Y=U.color,H=U.intensity,j=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)m+=Y.r*H,g+=Y.g*H,x+=Y.b*H;else if(U.isLightProbe){for(let $=0;$<9;$++)r.probe[$].addScaledVector(U.sh.coefficients[$],H);I++}else if(U.isDirectionalLight){const $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const se=U.shadow,G=t.get(U);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,r.directionalShadow[y]=G,r.directionalShadowMap[y]=Q,r.directionalShadowMatrix[y]=U.shadow.matrix,P++}r.directional[y]=$,y++}else if(U.isSpotLight){const $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(Y).multiplyScalar(H),$.distance=j,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,r.spot[b]=$;const se=U.shadow;if(U.map&&(r.spotLightMap[O]=U.map,O++,se.updateMatrices(U),U.castShadow&&N++),r.spotLightMatrix[b]=se.matrix,U.castShadow){const G=t.get(U);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,r.spotShadow[b]=G,r.spotShadowMap[b]=Q,w++}b++}else if(U.isRectAreaLight){const $=e.get(U);$.color.copy(Y).multiplyScalar(H),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),r.rectArea[S]=$,S++}else if(U.isPointLight){const $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){const se=U.shadow,G=t.get(U);G.shadowIntensity=se.intensity,G.shadowBias=se.bias,G.shadowNormalBias=se.normalBias,G.shadowRadius=se.radius,G.shadowMapSize=se.mapSize,G.shadowCameraNear=se.camera.near,G.shadowCameraFar=se.camera.far,r.pointShadow[M]=G,r.pointShadowMap[M]=Q,r.pointShadowMatrix[M]=U.shadow.matrix,R++}r.point[M]=$,M++}else if(U.isHemisphereLight){const $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(H),$.groundColor.copy(U.groundColor).multiplyScalar(H),r.hemi[_]=$,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Fe.LTC_FLOAT_1,r.rectAreaLTC2=Fe.LTC_FLOAT_2):(r.rectAreaLTC1=Fe.LTC_HALF_1,r.rectAreaLTC2=Fe.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=x;const D=r.hash;(D.directionalLength!==y||D.pointLength!==M||D.spotLength!==b||D.rectAreaLength!==S||D.hemiLength!==_||D.numDirectionalShadows!==P||D.numPointShadows!==R||D.numSpotShadows!==w||D.numSpotMaps!==O||D.numLightProbes!==I)&&(r.directional.length=y,r.spot.length=b,r.rectArea.length=S,r.point.length=M,r.hemi.length=_,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=w+O-N,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=I,D.directionalLength=y,D.pointLength=M,D.spotLength=b,D.rectAreaLength=S,D.hemiLength=_,D.numDirectionalShadows=P,D.numPointShadows=R,D.numSpotShadows=w,D.numSpotMaps=O,D.numLightProbes=I,r.version=xw++)}function f(d,m){let g=0,x=0,y=0,M=0,b=0;const S=m.matrixWorldInverse;for(let _=0,P=d.length;_<P;_++){const R=d[_];if(R.isDirectionalLight){const w=r.directional[g];w.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),g++}else if(R.isSpotLight){const w=r.spot[y];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),y++}else if(R.isRectAreaLight){const w=r.rectArea[M];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(S),c.identity(),l.copy(R.matrixWorld),l.premultiply(S),c.extractRotation(l),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),M++}else if(R.isPointLight){const w=r.point[x];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(S),x++}else if(R.isHemisphereLight){const w=r.hemi[b];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(S),b++}}}return{setup:h,setupView:f,state:r}}function bg(s){const e=new Sw(s),t=[],r=[];function o(m){d.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function c(m){r.push(m)}function h(){e.setup(t)}function f(m){e.setupView(t,m)}const d={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:c}}function Mw(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let h;return c===void 0?(h=new bg(s),e.set(o,[h])):l>=c.length?(h=new bg(s),c.push(h)):h=c[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}const Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ww=`uniform sampler2D shadow_pass;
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
}`;function Tw(s,e,t){let r=new Df;const o=new Ae,l=new Ae,c=new $t,h=new Gy({depthPacking:ox}),f=new Wy,d={},m=t.maxTextureSize,g={[Fr]:Gn,[Gn]:Fr,[ai]:ai},x=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Ew,fragmentShader:ww}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const M=new In;M.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Et(M,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ng;let _=this.type;this.render=function(N,I,D){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||N.length===0)return;const T=s.getRenderTarget(),E=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Dr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const H=_!==Yi&&this.type===Yi,j=_===Yi&&this.type!==Yi;for(let Q=0,$=N.length;Q<$;Q++){const se=N[Q],G=se.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const re=G.getFrameExtents();if(o.multiply(re),l.copy(G.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/re.x),o.x=l.x*re.x,G.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/re.y),o.y=l.y*re.y,G.mapSize.y=l.y)),G.map===null||H===!0||j===!0){const z=this.type!==Yi?{minFilter:Jn,magFilter:Jn}:{};G.map!==null&&G.map.dispose(),G.map=new fs(o.x,o.y,z),G.map.texture.name=se.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ne=G.getViewportCount();for(let z=0;z<ne;z++){const V=G.getViewport(z);c.set(l.x*V.x,l.y*V.y,l.x*V.z,l.y*V.w),Y.viewport(c),G.updateMatrices(se,z),r=G.getFrustum(),w(I,D,G.camera,se,this.type)}G.isPointLightShadow!==!0&&this.type===Yi&&P(G,D),G.needsUpdate=!1}_=this.type,S.needsUpdate=!1,s.setRenderTarget(T,E,U)};function P(N,I){const D=e.update(b);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,y.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new fs(o.x,o.y)),x.uniforms.shadow_pass.value=N.map.texture,x.uniforms.resolution.value=N.mapSize,x.uniforms.radius.value=N.radius,s.setRenderTarget(N.mapPass),s.clear(),s.renderBufferDirect(I,null,D,x,b,null),y.uniforms.shadow_pass.value=N.mapPass.texture,y.uniforms.resolution.value=N.mapSize,y.uniforms.radius.value=N.radius,s.setRenderTarget(N.map),s.clear(),s.renderBufferDirect(I,null,D,y,b,null)}function R(N,I,D,T){let E=null;const U=D.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(U!==void 0)E=U;else if(E=D.isPointLight===!0?f:h,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Y=E.uuid,H=I.uuid;let j=d[Y];j===void 0&&(j={},d[Y]=j);let Q=j[H];Q===void 0&&(Q=E.clone(),j[H]=Q,I.addEventListener("dispose",O)),E=Q}if(E.visible=I.visible,E.wireframe=I.wireframe,T===Yi?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:g[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const Y=s.properties.get(E);Y.light=D}return E}function w(N,I,D,T,E){if(N.visible===!1)return;if(N.layers.test(I.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&E===Yi)&&(!N.frustumCulled||r.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,N.matrixWorld);const H=e.update(N),j=N.material;if(Array.isArray(j)){const Q=H.groups;for(let $=0,se=Q.length;$<se;$++){const G=Q[$],re=j[G.materialIndex];if(re&&re.visible){const ne=R(N,re,T,E);N.onBeforeShadow(s,N,I,D,H,ne,G),s.renderBufferDirect(D,null,H,ne,N,G),N.onAfterShadow(s,N,I,D,H,ne,G)}}}else if(j.visible){const Q=R(N,j,T,E);N.onBeforeShadow(s,N,I,D,H,Q,null),s.renderBufferDirect(D,null,H,Q,N,null),N.onAfterShadow(s,N,I,D,H,Q,null)}}const Y=N.children;for(let H=0,j=Y.length;H<j;H++)w(Y[H],I,D,T,E)}function O(N){N.target.removeEventListener("dispose",O);for(const D in d){const T=d[D],E=N.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}const bw={[Dh]:Nh,[Ih]:Oh,[Uh]:kh,[ho]:Fh,[Nh]:Dh,[Oh]:Ih,[kh]:Uh,[Fh]:ho};function Aw(s,e){function t(){let J=!1;const Ne=new $t;let he=null;const me=new $t(0,0,0,0);return{setMask:function(ke){he!==ke&&!J&&(s.colorMask(ke,ke,ke,ke),he=ke)},setLocked:function(ke){J=ke},setClear:function(ke,Oe,ht,kt,en){en===!0&&(ke*=kt,Oe*=kt,ht*=kt),Ne.set(ke,Oe,ht,kt),me.equals(Ne)===!1&&(s.clearColor(ke,Oe,ht,kt),me.copy(Ne))},reset:function(){J=!1,he=null,me.set(-1,0,0,0)}}}function r(){let J=!1,Ne=!1,he=null,me=null,ke=null;return{setReversed:function(Oe){if(Ne!==Oe){const ht=e.get("EXT_clip_control");Ne?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const kt=ke;ke=null,this.setClear(kt)}Ne=Oe},getReversed:function(){return Ne},setTest:function(Oe){Oe?ve(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Oe){he!==Oe&&!J&&(s.depthMask(Oe),he=Oe)},setFunc:function(Oe){if(Ne&&(Oe=bw[Oe]),me!==Oe){switch(Oe){case Dh:s.depthFunc(s.NEVER);break;case Nh:s.depthFunc(s.ALWAYS);break;case Ih:s.depthFunc(s.LESS);break;case ho:s.depthFunc(s.LEQUAL);break;case Uh:s.depthFunc(s.EQUAL);break;case Fh:s.depthFunc(s.GEQUAL);break;case Oh:s.depthFunc(s.GREATER);break;case kh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Oe}},setLocked:function(Oe){J=Oe},setClear:function(Oe){ke!==Oe&&(Ne&&(Oe=1-Oe),s.clearDepth(Oe),ke=Oe)},reset:function(){J=!1,he=null,me=null,ke=null,Ne=!1}}}function o(){let J=!1,Ne=null,he=null,me=null,ke=null,Oe=null,ht=null,kt=null,en=null;return{setTest:function(bt){J||(bt?ve(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(bt){Ne!==bt&&!J&&(s.stencilMask(bt),Ne=bt)},setFunc:function(bt,Un,bn){(he!==bt||me!==Un||ke!==bn)&&(s.stencilFunc(bt,Un,bn),he=bt,me=Un,ke=bn)},setOp:function(bt,Un,bn){(Oe!==bt||ht!==Un||kt!==bn)&&(s.stencilOp(bt,Un,bn),Oe=bt,ht=Un,kt=bn)},setLocked:function(bt){J=bt},setClear:function(bt){en!==bt&&(s.clearStencil(bt),en=bt)},reset:function(){J=!1,Ne=null,he=null,me=null,ke=null,Oe=null,ht=null,kt=null,en=null}}}const l=new t,c=new r,h=new o,f=new WeakMap,d=new WeakMap;let m={},g={},x=new WeakMap,y=[],M=null,b=!1,S=null,_=null,P=null,R=null,w=null,O=null,N=null,I=new St(0,0,0),D=0,T=!1,E=null,U=null,Y=null,H=null,j=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,se=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=se>=1):G.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=se>=2);let re=null,ne={};const z=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),ge=new $t().fromArray(z),te=new $t().fromArray(V);function fe(J,Ne,he,me){const ke=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(J,Oe),s.texParameteri(J,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(J,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<he;ht++)J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,ke):s.texImage2D(Ne+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ke);return Oe}const Te={};Te[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Te[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Te[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),ve(s.DEPTH_TEST),c.setFunc(ho),Ee(!1),He(wm),ve(s.CULL_FACE),k(Dr);function ve(J){m[J]!==!0&&(s.enable(J),m[J]=!0)}function Le(J){m[J]!==!1&&(s.disable(J),m[J]=!1)}function Be(J,Ne){return g[J]!==Ne?(s.bindFramebuffer(J,Ne),g[J]=Ne,J===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ne),J===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Ke(J,Ne){let he=y,me=!1;if(J){he=x.get(Ne),he===void 0&&(he=[],x.set(Ne,he));const ke=J.textures;if(he.length!==ke.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,ht=ke.length;Oe<ht;Oe++)he[Oe]=s.COLOR_ATTACHMENT0+Oe;he.length=ke.length,me=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,me=!0);me&&s.drawBuffers(he)}function _t(J){return M!==J?(s.useProgram(J),M=J,!0):!1}const _e={[ls]:s.FUNC_ADD,[N_]:s.FUNC_SUBTRACT,[I_]:s.FUNC_REVERSE_SUBTRACT};_e[U_]=s.MIN,_e[F_]=s.MAX;const Re={[O_]:s.ZERO,[k_]:s.ONE,[z_]:s.SRC_COLOR,[Ph]:s.SRC_ALPHA,[j_]:s.SRC_ALPHA_SATURATE,[G_]:s.DST_COLOR,[H_]:s.DST_ALPHA,[B_]:s.ONE_MINUS_SRC_COLOR,[Lh]:s.ONE_MINUS_SRC_ALPHA,[W_]:s.ONE_MINUS_DST_COLOR,[V_]:s.ONE_MINUS_DST_ALPHA,[X_]:s.CONSTANT_COLOR,[Y_]:s.ONE_MINUS_CONSTANT_COLOR,[q_]:s.CONSTANT_ALPHA,[$_]:s.ONE_MINUS_CONSTANT_ALPHA};function k(J,Ne,he,me,ke,Oe,ht,kt,en,bt){if(J===Dr){b===!0&&(Le(s.BLEND),b=!1);return}if(b===!1&&(ve(s.BLEND),b=!0),J!==D_){if(J!==S||bt!==T){if((_!==ls||w!==ls)&&(s.blendEquation(s.FUNC_ADD),_=ls,w=ls),bt)switch(J){case lo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.ONE,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Am:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case bm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Am:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}P=null,R=null,O=null,N=null,I.set(0,0,0),D=0,S=J,T=bt}return}ke=ke||Ne,Oe=Oe||he,ht=ht||me,(Ne!==_||ke!==w)&&(s.blendEquationSeparate(_e[Ne],_e[ke]),_=Ne,w=ke),(he!==P||me!==R||Oe!==O||ht!==N)&&(s.blendFuncSeparate(Re[he],Re[me],Re[Oe],Re[ht]),P=he,R=me,O=Oe,N=ht),(kt.equals(I)===!1||en!==D)&&(s.blendColor(kt.r,kt.g,kt.b,en),I.copy(kt),D=en),S=J,T=!1}function Je(J,Ne){J.side===ai?Le(s.CULL_FACE):ve(s.CULL_FACE);let he=J.side===Gn;Ne&&(he=!he),Ee(he),J.blending===lo&&J.transparent===!1?k(Dr):k(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),c.setFunc(J.depthFunc),c.setTest(J.depthTest),c.setMask(J.depthWrite),l.setMask(J.colorWrite);const me=J.stencilWrite;h.setTest(me),me&&(h.setMask(J.stencilWriteMask),h.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),h.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),nt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(J){E!==J&&(J?s.frontFace(s.CW):s.frontFace(s.CCW),E=J)}function He(J){J!==P_?(ve(s.CULL_FACE),J!==U&&(J===wm?s.cullFace(s.BACK):J===L_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),U=J}function Pe(J){J!==Y&&($&&s.lineWidth(J),Y=J)}function nt(J,Ne,he){J?(ve(s.POLYGON_OFFSET_FILL),(H!==Ne||j!==he)&&(s.polygonOffset(Ne,he),H=Ne,j=he)):Le(s.POLYGON_OFFSET_FILL)}function Ue(J){J?ve(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function F(J){J===void 0&&(J=s.TEXTURE0+Q-1),re!==J&&(s.activeTexture(J),re=J)}function C(J,Ne,he){he===void 0&&(re===null?he=s.TEXTURE0+Q-1:he=re);let me=ne[he];me===void 0&&(me={type:void 0,texture:void 0},ne[he]=me),(me.type!==J||me.texture!==Ne)&&(re!==he&&(s.activeTexture(he),re=he),s.bindTexture(J,Ne||Te[J]),me.type=J,me.texture=Ne)}function oe(){const J=ne[re];J!==void 0&&J.type!==void 0&&(s.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function de(){try{s.compressedTexImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function $e(){try{s.texSubImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function De(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function pt(){try{s.texStorage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Xe(){try{s.texImage2D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ot(J){ge.equals(J)===!1&&(s.scissor(J.x,J.y,J.z,J.w),ge.copy(J))}function Ye(J){te.equals(J)===!1&&(s.viewport(J.x,J.y,J.z,J.w),te.copy(J))}function xt(J,Ne){let he=d.get(Ne);he===void 0&&(he=new WeakMap,d.set(Ne,he));let me=he.get(J);me===void 0&&(me=s.getUniformBlockIndex(Ne,J.name),he.set(J,me))}function ut(J,Ne){const me=d.get(Ne).get(J);f.get(Ne)!==me&&(s.uniformBlockBinding(Ne,me,J.__bindingPointIndex),f.set(Ne,me))}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},re=null,ne={},g={},x=new WeakMap,y=[],M=null,b=!1,S=null,_=null,P=null,R=null,w=null,O=null,N=null,I=new St(0,0,0),D=0,T=!1,E=null,U=null,Y=null,H=null,j=null,ge.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:ve,disable:Le,bindFramebuffer:Be,drawBuffers:Ke,useProgram:_t,setBlending:k,setMaterial:Je,setFlipSided:Ee,setCullFace:He,setLineWidth:Pe,setPolygonOffset:nt,setScissorTest:Ue,activeTexture:F,bindTexture:C,unbindTexture:oe,compressedTexImage2D:de,compressedTexImage3D:xe,texImage2D:Xe,texImage3D:it,updateUBOMapping:xt,uniformBlockBinding:ut,texStorage2D:pt,texStorage3D:we,texSubImage2D:pe,texSubImage3D:$e,compressedTexSubImage2D:De,compressedTexSubImage3D:Ve,scissor:ot,viewport:Ye,reset:Dt}}function Rw(s,e,t,r,o,l,c){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ae,m=new WeakMap;let g;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(F,C){return y?new OffscreenCanvas(F,C):cc("canvas")}function b(F,C,oe){let de=1;const xe=Ue(F);if((xe.width>oe||xe.height>oe)&&(de=oe/Math.max(xe.width,xe.height)),de<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const pe=Math.floor(de*xe.width),$e=Math.floor(de*xe.height);g===void 0&&(g=M(pe,$e));const De=C?M(pe,$e):g;return De.width=pe,De.height=$e,De.getContext("2d").drawImage(F,0,0,pe,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+pe+"x"+$e+")."),De}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),F;return F}function S(F){return F.generateMipmaps}function _(F){s.generateMipmap(F)}function P(F){return F.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?s.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(F,C,oe,de,xe=!1){if(F!==null){if(s[F]!==void 0)return s[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let pe=C;if(C===s.RED&&(oe===s.FLOAT&&(pe=s.R32F),oe===s.HALF_FLOAT&&(pe=s.R16F),oe===s.UNSIGNED_BYTE&&(pe=s.R8)),C===s.RED_INTEGER&&(oe===s.UNSIGNED_BYTE&&(pe=s.R8UI),oe===s.UNSIGNED_SHORT&&(pe=s.R16UI),oe===s.UNSIGNED_INT&&(pe=s.R32UI),oe===s.BYTE&&(pe=s.R8I),oe===s.SHORT&&(pe=s.R16I),oe===s.INT&&(pe=s.R32I)),C===s.RG&&(oe===s.FLOAT&&(pe=s.RG32F),oe===s.HALF_FLOAT&&(pe=s.RG16F),oe===s.UNSIGNED_BYTE&&(pe=s.RG8)),C===s.RG_INTEGER&&(oe===s.UNSIGNED_BYTE&&(pe=s.RG8UI),oe===s.UNSIGNED_SHORT&&(pe=s.RG16UI),oe===s.UNSIGNED_INT&&(pe=s.RG32UI),oe===s.BYTE&&(pe=s.RG8I),oe===s.SHORT&&(pe=s.RG16I),oe===s.INT&&(pe=s.RG32I)),C===s.RGB_INTEGER&&(oe===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),oe===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),oe===s.UNSIGNED_INT&&(pe=s.RGB32UI),oe===s.BYTE&&(pe=s.RGB8I),oe===s.SHORT&&(pe=s.RGB16I),oe===s.INT&&(pe=s.RGB32I)),C===s.RGBA_INTEGER&&(oe===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),oe===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),oe===s.UNSIGNED_INT&&(pe=s.RGBA32UI),oe===s.BYTE&&(pe=s.RGBA8I),oe===s.SHORT&&(pe=s.RGBA16I),oe===s.INT&&(pe=s.RGBA32I)),C===s.RGB&&oe===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),C===s.RGBA){const $e=xe?ac:Lt.getTransfer(de);oe===s.FLOAT&&(pe=s.RGBA32F),oe===s.HALF_FLOAT&&(pe=s.RGBA16F),oe===s.UNSIGNED_BYTE&&(pe=$e===Ut?s.SRGB8_ALPHA8:s.RGBA8),oe===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),oe===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function w(F,C){let oe;return F?C===null||C===us||C===mo?oe=s.DEPTH24_STENCIL8:C===li?oe=s.DEPTH32F_STENCIL8:C===ha&&(oe=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===us||C===mo?oe=s.DEPTH_COMPONENT24:C===li?oe=s.DEPTH_COMPONENT32F:C===ha&&(oe=s.DEPTH_COMPONENT16),oe}function O(F,C){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==Jn&&F.minFilter!==Nn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function N(F){const C=F.target;C.removeEventListener("dispose",N),D(C),C.isVideoTexture&&m.delete(C)}function I(F){const C=F.target;C.removeEventListener("dispose",I),E(C)}function D(F){const C=r.get(F);if(C.__webglInit===void 0)return;const oe=F.source,de=x.get(oe);if(de){const xe=de[C.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&T(F),Object.keys(de).length===0&&x.delete(oe)}r.remove(F)}function T(F){const C=r.get(F);s.deleteTexture(C.__webglTexture);const oe=F.source,de=x.get(oe);delete de[C.__cacheKey],c.memory.textures--}function E(F){const C=r.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),r.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let xe=0;xe<C.__webglFramebuffer[de].length;xe++)s.deleteFramebuffer(C.__webglFramebuffer[de][xe]);else s.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)s.deleteFramebuffer(C.__webglFramebuffer[de]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const oe=F.textures;for(let de=0,xe=oe.length;de<xe;de++){const pe=r.get(oe[de]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),c.memory.textures--),r.remove(oe[de])}r.remove(F)}let U=0;function Y(){U=0}function H(){const F=U;return F>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+o.maxTextures),U+=1,F}function j(F){const C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function Q(F,C){const oe=r.get(F);if(F.isVideoTexture&&Pe(F),F.isRenderTargetTexture===!1&&F.version>0&&oe.__version!==F.version){const de=F.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(oe,F,C);return}}t.bindTexture(s.TEXTURE_2D,oe.__webglTexture,s.TEXTURE0+C)}function $(F,C){const oe=r.get(F);if(F.version>0&&oe.__version!==F.version){te(oe,F,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,oe.__webglTexture,s.TEXTURE0+C)}function se(F,C){const oe=r.get(F);if(F.version>0&&oe.__version!==F.version){te(oe,F,C);return}t.bindTexture(s.TEXTURE_3D,oe.__webglTexture,s.TEXTURE0+C)}function G(F,C){const oe=r.get(F);if(F.version>0&&oe.__version!==F.version){fe(oe,F,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture,s.TEXTURE0+C)}const re={[$i]:s.REPEAT,[Zi]:s.CLAMP_TO_EDGE,[Bh]:s.MIRRORED_REPEAT},ne={[Jn]:s.NEAREST,[rx]:s.NEAREST_MIPMAP_NEAREST,[Rl]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[$u]:s.LINEAR_MIPMAP_NEAREST,[Lr]:s.LINEAR_MIPMAP_LINEAR},z={[lx]:s.NEVER,[px]:s.ALWAYS,[cx]:s.LESS,[$g]:s.LEQUAL,[ux]:s.EQUAL,[dx]:s.GEQUAL,[hx]:s.GREATER,[fx]:s.NOTEQUAL};function V(F,C){if(C.type===li&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Nn||C.magFilter===$u||C.magFilter===Rl||C.magFilter===Lr||C.minFilter===Nn||C.minFilter===$u||C.minFilter===Rl||C.minFilter===Lr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(F,s.TEXTURE_WRAP_S,re[C.wrapS]),s.texParameteri(F,s.TEXTURE_WRAP_T,re[C.wrapT]),(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)&&s.texParameteri(F,s.TEXTURE_WRAP_R,re[C.wrapR]),s.texParameteri(F,s.TEXTURE_MAG_FILTER,ne[C.magFilter]),s.texParameteri(F,s.TEXTURE_MIN_FILTER,ne[C.minFilter]),C.compareFunction&&(s.texParameteri(F,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(F,s.TEXTURE_COMPARE_FUNC,z[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Jn||C.minFilter!==Rl&&C.minFilter!==Lr||C.type===li&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const oe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(F,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function ge(F,C){let oe=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",N));const de=C.source;let xe=x.get(de);xe===void 0&&(xe={},x.set(de,xe));const pe=j(C);if(pe!==F.__cacheKey){xe[pe]===void 0&&(xe[pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,oe=!0),xe[pe].usedTimes++;const $e=xe[F.__cacheKey];$e!==void 0&&(xe[F.__cacheKey].usedTimes--,$e.usedTimes===0&&T(C)),F.__cacheKey=pe,F.__webglTexture=xe[pe].texture}return oe}function te(F,C,oe){let de=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(de=s.TEXTURE_3D);const xe=ge(F,C),pe=C.source;t.bindTexture(de,F.__webglTexture,s.TEXTURE0+oe);const $e=r.get(pe);if(pe.version!==$e.__version||xe===!0){t.activeTexture(s.TEXTURE0+oe);const De=Lt.getPrimaries(Lt.workingColorSpace),Ve=C.colorSpace===Cr?null:Lt.getPrimaries(C.colorSpace),pt=C.colorSpace===Cr||De===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let we=b(C.image,!1,o.maxTextureSize);we=nt(C,we);const Xe=l.convert(C.format,C.colorSpace),it=l.convert(C.type);let ot=R(C.internalFormat,Xe,it,C.colorSpace,C.isVideoTexture);V(de,C);let Ye;const xt=C.mipmaps,ut=C.isVideoTexture!==!0,Dt=$e.__version===void 0||xe===!0,J=pe.dataReady,Ne=O(C,we);if(C.isDepthTexture)ot=w(C.format===go,C.type),Dt&&(ut?t.texStorage2D(s.TEXTURE_2D,1,ot,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,ot,we.width,we.height,0,Xe,it,null));else if(C.isDataTexture)if(xt.length>0){ut&&Dt&&t.texStorage2D(s.TEXTURE_2D,Ne,ot,xt[0].width,xt[0].height);for(let he=0,me=xt.length;he<me;he++)Ye=xt[he],ut?J&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ye.width,Ye.height,Xe,it,Ye.data):t.texImage2D(s.TEXTURE_2D,he,ot,Ye.width,Ye.height,0,Xe,it,Ye.data);C.generateMipmaps=!1}else ut?(Dt&&t.texStorage2D(s.TEXTURE_2D,Ne,ot,we.width,we.height),J&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,Xe,it,we.data)):t.texImage2D(s.TEXTURE_2D,0,ot,we.width,we.height,0,Xe,it,we.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ut&&Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,ot,xt[0].width,xt[0].height,we.depth);for(let he=0,me=xt.length;he<me;he++)if(Ye=xt[he],C.format!==yi)if(Xe!==null)if(ut){if(J)if(C.layerUpdates.size>0){const ke=ig(Ye.width,Ye.height,C.format,C.type);for(const Oe of C.layerUpdates){const ht=Ye.data.subarray(Oe*ke/Ye.data.BYTES_PER_ELEMENT,(Oe+1)*ke/Ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Oe,Ye.width,Ye.height,1,Xe,ht)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Ye.width,Ye.height,we.depth,Xe,Ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,ot,Ye.width,Ye.height,we.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?J&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Ye.width,Ye.height,we.depth,Xe,it,Ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,ot,Ye.width,Ye.height,we.depth,0,Xe,it,Ye.data)}else{ut&&Dt&&t.texStorage2D(s.TEXTURE_2D,Ne,ot,xt[0].width,xt[0].height);for(let he=0,me=xt.length;he<me;he++)Ye=xt[he],C.format!==yi?Xe!==null?ut?J&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Ye.width,Ye.height,Xe,Ye.data):t.compressedTexImage2D(s.TEXTURE_2D,he,ot,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?J&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ye.width,Ye.height,Xe,it,Ye.data):t.texImage2D(s.TEXTURE_2D,he,ot,Ye.width,Ye.height,0,Xe,it,Ye.data)}else if(C.isDataArrayTexture)if(ut){if(Dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,ot,we.width,we.height,we.depth),J)if(C.layerUpdates.size>0){const he=ig(we.width,we.height,C.format,C.type);for(const me of C.layerUpdates){const ke=we.data.subarray(me*he/we.data.BYTES_PER_ELEMENT,(me+1)*he/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,we.width,we.height,1,Xe,it,ke)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Xe,it,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,we.width,we.height,we.depth,0,Xe,it,we.data);else if(C.isData3DTexture)ut?(Dt&&t.texStorage3D(s.TEXTURE_3D,Ne,ot,we.width,we.height,we.depth),J&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Xe,it,we.data)):t.texImage3D(s.TEXTURE_3D,0,ot,we.width,we.height,we.depth,0,Xe,it,we.data);else if(C.isFramebufferTexture){if(Dt)if(ut)t.texStorage2D(s.TEXTURE_2D,Ne,ot,we.width,we.height);else{let he=we.width,me=we.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(s.TEXTURE_2D,ke,ot,he,me,0,Xe,it,null),he>>=1,me>>=1}}else if(xt.length>0){if(ut&&Dt){const he=Ue(xt[0]);t.texStorage2D(s.TEXTURE_2D,Ne,ot,he.width,he.height)}for(let he=0,me=xt.length;he<me;he++)Ye=xt[he],ut?J&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Xe,it,Ye):t.texImage2D(s.TEXTURE_2D,he,ot,Xe,it,Ye);C.generateMipmaps=!1}else if(ut){if(Dt){const he=Ue(we);t.texStorage2D(s.TEXTURE_2D,Ne,ot,he.width,he.height)}J&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Xe,it,we)}else t.texImage2D(s.TEXTURE_2D,0,ot,Xe,it,we);S(C)&&_(de),$e.__version=pe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function fe(F,C,oe){if(C.image.length!==6)return;const de=ge(F,C),xe=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+oe);const pe=r.get(xe);if(xe.version!==pe.__version||de===!0){t.activeTexture(s.TEXTURE0+oe);const $e=Lt.getPrimaries(Lt.workingColorSpace),De=C.colorSpace===Cr?null:Lt.getPrimaries(C.colorSpace),Ve=C.colorSpace===Cr||$e===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const pt=C.isCompressedTexture||C.image[0].isCompressedTexture,we=C.image[0]&&C.image[0].isDataTexture,Xe=[];for(let me=0;me<6;me++)!pt&&!we?Xe[me]=b(C.image[me],!0,o.maxCubemapSize):Xe[me]=we?C.image[me].image:C.image[me],Xe[me]=nt(C,Xe[me]);const it=Xe[0],ot=l.convert(C.format,C.colorSpace),Ye=l.convert(C.type),xt=R(C.internalFormat,ot,Ye,C.colorSpace),ut=C.isVideoTexture!==!0,Dt=pe.__version===void 0||de===!0,J=xe.dataReady;let Ne=O(C,it);V(s.TEXTURE_CUBE_MAP,C);let he;if(pt){ut&&Dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,xt,it.width,it.height);for(let me=0;me<6;me++){he=Xe[me].mipmaps;for(let ke=0;ke<he.length;ke++){const Oe=he[ke];C.format!==yi?ot!==null?ut?J&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Oe.width,Oe.height,ot,Oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,xt,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Oe.width,Oe.height,ot,Ye,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,xt,Oe.width,Oe.height,0,ot,Ye,Oe.data)}}}else{if(he=C.mipmaps,ut&&Dt){he.length>0&&Ne++;const me=Ue(Xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,xt,me.width,me.height)}for(let me=0;me<6;me++)if(we){ut?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Xe[me].width,Xe[me].height,ot,Ye,Xe[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,xt,Xe[me].width,Xe[me].height,0,ot,Ye,Xe[me].data);for(let ke=0;ke<he.length;ke++){const ht=he[ke].image[me].image;ut?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,ht.width,ht.height,ot,Ye,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,xt,ht.width,ht.height,0,ot,Ye,ht.data)}}else{ut?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ot,Ye,Xe[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,xt,ot,Ye,Xe[me]);for(let ke=0;ke<he.length;ke++){const Oe=he[ke];ut?J&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,ot,Ye,Oe.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,xt,ot,Ye,Oe.image[me])}}}S(C)&&_(s.TEXTURE_CUBE_MAP),pe.__version=xe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function Te(F,C,oe,de,xe,pe){const $e=l.convert(oe.format,oe.colorSpace),De=l.convert(oe.type),Ve=R(oe.internalFormat,$e,De,oe.colorSpace),pt=r.get(C),we=r.get(oe);if(we.__renderTarget=C,!pt.__hasExternalTextures){const Xe=Math.max(1,C.width>>pe),it=Math.max(1,C.height>>pe);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,pe,Ve,Xe,it,C.depth,0,$e,De,null):t.texImage2D(xe,pe,Ve,Xe,it,0,$e,De,null)}t.bindFramebuffer(s.FRAMEBUFFER,F),He(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,xe,we.__webglTexture,0,Ee(C)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,xe,we.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(F,C,oe){if(s.bindRenderbuffer(s.RENDERBUFFER,F),C.depthBuffer){const de=C.depthTexture,xe=de&&de.isDepthTexture?de.type:null,pe=w(C.stencilBuffer,xe),$e=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=Ee(C);He(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De,pe,C.width,C.height):oe?s.renderbufferStorageMultisample(s.RENDERBUFFER,De,pe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,pe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,$e,s.RENDERBUFFER,F)}else{const de=C.textures;for(let xe=0;xe<de.length;xe++){const pe=de[xe],$e=l.convert(pe.format,pe.colorSpace),De=l.convert(pe.type),Ve=R(pe.internalFormat,$e,De,pe.colorSpace),pt=Ee(C);oe&&He(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt,Ve,C.width,C.height):He(C)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt,Ve,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ve,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const de=r.get(C.depthTexture);de.__renderTarget=C,(!de.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Q(C.depthTexture,0);const xe=de.__webglTexture,pe=Ee(C);if(C.depthTexture.format===co)He(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(C.depthTexture.format===go)He(C)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Be(F){const C=r.get(F),oe=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){const de=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),de){const xe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,de.removeEventListener("dispose",xe)};de.addEventListener("dispose",xe),C.__depthDisposeCallback=xe}C.__boundDepthTexture=de}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(oe)throw new Error("target.depthTexture not supported in Cube render targets");Le(C.__webglFramebuffer,F)}else if(oe){C.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[de]),C.__webglDepthbuffer[de]===void 0)C.__webglDepthbuffer[de]=s.createRenderbuffer(),ve(C.__webglDepthbuffer[de],F,!1);else{const xe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ve(C.__webglDepthbuffer,F,!1);else{const de=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(F,C,oe){const de=r.get(F);C!==void 0&&Te(de.__webglFramebuffer,F,F.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),oe!==void 0&&Be(F)}function _t(F){const C=F.texture,oe=r.get(F),de=r.get(C);F.addEventListener("dispose",I);const xe=F.textures,pe=F.isWebGLCubeRenderTarget===!0,$e=xe.length>1;if($e||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=C.version,c.memory.textures++),pe){oe.__webglFramebuffer=[];for(let De=0;De<6;De++)if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer[De]=[];for(let Ve=0;Ve<C.mipmaps.length;Ve++)oe.__webglFramebuffer[De][Ve]=s.createFramebuffer()}else oe.__webglFramebuffer[De]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){oe.__webglFramebuffer=[];for(let De=0;De<C.mipmaps.length;De++)oe.__webglFramebuffer[De]=s.createFramebuffer()}else oe.__webglFramebuffer=s.createFramebuffer();if($e)for(let De=0,Ve=xe.length;De<Ve;De++){const pt=r.get(xe[De]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),c.memory.textures++)}if(F.samples>0&&He(F)===!1){oe.__webglMultisampledFramebuffer=s.createFramebuffer(),oe.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,oe.__webglMultisampledFramebuffer);for(let De=0;De<xe.length;De++){const Ve=xe[De];oe.__webglColorRenderbuffer[De]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,oe.__webglColorRenderbuffer[De]);const pt=l.convert(Ve.format,Ve.colorSpace),we=l.convert(Ve.type),Xe=R(Ve.internalFormat,pt,we,Ve.colorSpace,F.isXRRenderTarget===!0),it=Ee(F);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Xe,F.width,F.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,oe.__webglColorRenderbuffer[De])}s.bindRenderbuffer(s.RENDERBUFFER,null),F.depthBuffer&&(oe.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(oe.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),V(s.TEXTURE_CUBE_MAP,C);for(let De=0;De<6;De++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ve=0;Ve<C.mipmaps.length;Ve++)Te(oe.__webglFramebuffer[De][Ve],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ve);else Te(oe.__webglFramebuffer[De],F,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);S(C)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let De=0,Ve=xe.length;De<Ve;De++){const pt=xe[De],we=r.get(pt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),V(s.TEXTURE_2D,pt),Te(oe.__webglFramebuffer,F,pt,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,0),S(pt)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let De=s.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(De=F.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(De,de.__webglTexture),V(De,C),C.mipmaps&&C.mipmaps.length>0)for(let Ve=0;Ve<C.mipmaps.length;Ve++)Te(oe.__webglFramebuffer[Ve],F,C,s.COLOR_ATTACHMENT0,De,Ve);else Te(oe.__webglFramebuffer,F,C,s.COLOR_ATTACHMENT0,De,0);S(C)&&_(De),t.unbindTexture()}F.depthBuffer&&Be(F)}function _e(F){const C=F.textures;for(let oe=0,de=C.length;oe<de;oe++){const xe=C[oe];if(S(xe)){const pe=P(F),$e=r.get(xe).__webglTexture;t.bindTexture(pe,$e),_(pe),t.unbindTexture()}}}const Re=[],k=[];function Je(F){if(F.samples>0){if(He(F)===!1){const C=F.textures,oe=F.width,de=F.height;let xe=s.COLOR_BUFFER_BIT;const pe=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$e=r.get(F),De=C.length>1;if(De)for(let Ve=0;Ve<C.length;Ve++)t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Ve=0;Ve<C.length;Ve++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),De){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,$e.__webglColorRenderbuffer[Ve]);const pt=r.get(C[Ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pt,0)}s.blitFramebuffer(0,0,oe,de,0,0,oe,de,xe,s.NEAREST),f===!0&&(Re.length=0,k.length=0,Re.push(s.COLOR_ATTACHMENT0+Ve),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Re.push(pe),k.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),De)for(let Ve=0;Ve<C.length;Ve++){t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,$e.__webglColorRenderbuffer[Ve]);const pt=r.get(C[Ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,$e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,pt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&f){const C=F.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ee(F){return Math.min(o.maxSamples,F.samples)}function He(F){const C=r.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Pe(F){const C=c.render.frame;m.get(F)!==C&&(m.set(F,C),F.update())}function nt(F,C){const oe=F.colorSpace,de=F.format,xe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||oe!==hs&&oe!==Cr&&(Lt.getTransfer(oe)===Ut?(de!==yi||xe!==er)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",oe)),C}function Ue(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=H,this.resetTextureUnits=Y,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=G,this.rebindTextures=Ke,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=He}function Cw(s,e){function t(r,o=Cr){let l;const c=Lt.getTransfer(o);if(r===er)return s.UNSIGNED_BYTE;if(r===wf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Tf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Bg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===kg)return s.BYTE;if(r===zg)return s.SHORT;if(r===ha)return s.UNSIGNED_SHORT;if(r===Ef)return s.INT;if(r===us)return s.UNSIGNED_INT;if(r===li)return s.FLOAT;if(r===Ki)return s.HALF_FLOAT;if(r===Hg)return s.ALPHA;if(r===Vg)return s.RGB;if(r===yi)return s.RGBA;if(r===Gg)return s.LUMINANCE;if(r===Wg)return s.LUMINANCE_ALPHA;if(r===co)return s.DEPTH_COMPONENT;if(r===go)return s.DEPTH_STENCIL;if(r===jg)return s.RED;if(r===bf)return s.RED_INTEGER;if(r===Xg)return s.RG;if(r===Af)return s.RG_INTEGER;if(r===Rf)return s.RGBA_INTEGER;if(r===ec||r===tc||r===nc||r===ic)if(c===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===ec)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===ec)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hh||r===Vh||r===Gh||r===Wh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Hh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jh||r===Xh||r===Yh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===jh||r===Xh)return c===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Yh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===qh||r===$h||r===Zh||r===Kh||r===Jh||r===Qh||r===ef||r===tf||r===nf||r===rf||r===sf||r===of||r===af||r===lf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===qh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$h)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Kh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qh)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ef)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===tf)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===nf)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===rf)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===sf)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===of)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===af)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===lf)return c===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===rc||r===cf||r===uf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===rc)return c===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===cf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yg||r===hf||r===ff||r===df)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===rc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===hf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ff)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===df)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===mo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const Pw={type:"move"};class bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const h=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){c=!0;for(const b of e.hand.values()){const S=t.getJointPose(b,r),_=this._getHandJoint(d,b);S!==null&&(_.matrix.fromArray(S.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=S.radius),_.visible=S!==null}const m=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],x=m.position.distanceTo(g.position),y=.02,M=.005;d.inputState.pinching&&x>y+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&x<=y-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Pw)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Zn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dw=`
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

}`;class Nw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Tn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Or({vertexShader:Lw,fragmentShader:Dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ur(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iw extends ms{constructor(e,t){super();const r=this;let o=null,l=1,c=null,h="local-floor",f=1,d=null,m=null,g=null,x=null,y=null,M=null;const b=new Nw,S=t.getContextAttributes();let _=null,P=null;const R=[],w=[],O=new Ae;let N=null;const I=new oi;I.viewport=new $t;const D=new oi;D.viewport=new $t;const T=[I,D],E=new eS;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=R[te];return fe===void 0&&(fe=new bh,R[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=R[te];return fe===void 0&&(fe=new bh,R[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=R[te];return fe===void 0&&(fe=new bh,R[te]=fe),fe.getHandSpace()};function H(te){const fe=w.indexOf(te.inputSource);if(fe===-1)return;const Te=R[fe];Te!==void 0&&(Te.update(te.inputSource,te.frame,d||c),Te.dispatchEvent({type:te.type,data:te.inputSource}))}function j(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",Q);for(let te=0;te<R.length;te++){const fe=w[te];fe!==null&&(w[te]=null,R[te].disconnect(fe))}U=null,Y=null,b.reset(),e.setRenderTarget(_),y=null,x=null,g=null,o=null,P=null,ge.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){l=te,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){h=te,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(te){d=te},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(te){if(o=te,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",j),o.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(O),o.renderState.layers===void 0){const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),P=new fs(y.framebufferWidth,y.framebufferHeight,{format:yi,type:er,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let fe=null,Te=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?go:co,Te=S.stencil?mo:us);const Le={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};g=new XRWebGLBinding(o,t),x=g.createProjectionLayer(Le),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),P=new fs(x.textureWidth,x.textureHeight,{format:yi,type:er,depthTexture:new a0(x.textureWidth,x.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(f),d=null,c=await o.requestReferenceSpace(h),ge.setContext(o),ge.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(te){for(let fe=0;fe<te.removed.length;fe++){const Te=te.removed[fe],ve=w.indexOf(Te);ve>=0&&(w[ve]=null,R[ve].disconnect(Te))}for(let fe=0;fe<te.added.length;fe++){const Te=te.added[fe];let ve=w.indexOf(Te);if(ve===-1){for(let Be=0;Be<R.length;Be++)if(Be>=w.length){w.push(Te),ve=Be;break}else if(w[Be]===null){w[Be]=Te,ve=Be;break}if(ve===-1)break}const Le=R[ve];Le&&Le.connect(Te)}}const $=new q,se=new q;function G(te,fe,Te){$.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(Te.matrixWorld);const ve=$.distanceTo(se),Le=fe.projectionMatrix.elements,Be=Te.projectionMatrix.elements,Ke=Le[14]/(Le[10]-1),_t=Le[14]/(Le[10]+1),_e=(Le[9]+1)/Le[5],Re=(Le[9]-1)/Le[5],k=(Le[8]-1)/Le[0],Je=(Be[8]+1)/Be[0],Ee=Ke*k,He=Ke*Je,Pe=ve/(-k+Je),nt=Pe*-k;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(nt),te.translateZ(Pe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Le[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ue=Ke+Pe,F=_t+Pe,C=Ee-nt,oe=He+(ve-nt),de=_e*_t/F*Ue,xe=Re*_t/F*Ue;te.projectionMatrix.makePerspective(C,oe,de,xe,Ue,F),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function re(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(o===null)return;let fe=te.near,Te=te.far;b.texture!==null&&(b.depthNear>0&&(fe=b.depthNear),b.depthFar>0&&(Te=b.depthFar)),E.near=D.near=I.near=fe,E.far=D.far=I.far=Te,(U!==E.near||Y!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),U=E.near,Y=E.far),I.layers.mask=te.layers.mask|2,D.layers.mask=te.layers.mask|4,E.layers.mask=I.layers.mask|D.layers.mask;const ve=te.parent,Le=E.cameras;re(E,ve);for(let Be=0;Be<Le.length;Be++)re(Le[Be],ve);Le.length===2?G(E,I,D):E.projectionMatrix.copy(I.projectionMatrix),ne(te,E,ve)};function ne(te,fe,Te){Te===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(Te.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=fa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(x===null&&y===null))return f},this.setFoveation=function(te){f=te,x!==null&&(x.fixedFoveation=te),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=te)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(E)};let z=null;function V(te,fe){if(m=fe.getViewerPose(d||c),M=fe,m!==null){const Te=m.views;y!==null&&(e.setRenderTargetFramebuffer(P,y.framebuffer),e.setRenderTarget(P));let ve=!1;Te.length!==E.cameras.length&&(E.cameras.length=0,ve=!0);for(let Be=0;Be<Te.length;Be++){const Ke=Te[Be];let _t=null;if(y!==null)_t=y.getViewport(Ke);else{const Re=g.getViewSubImage(x,Ke);_t=Re.viewport,Be===0&&(e.setRenderTargetTextures(P,Re.colorTexture,x.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(P))}let _e=T[Be];_e===void 0&&(_e=new oi,_e.layers.enable(Be),_e.viewport=new $t,T[Be]=_e),_e.matrix.fromArray(Ke.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Ke.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(_t.x,_t.y,_t.width,_t.height),Be===0&&(E.matrix.copy(_e.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ve===!0&&E.cameras.push(_e)}const Le=o.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Be=g.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&b.init(e,Be,o.renderState)}}for(let Te=0;Te<R.length;Te++){const ve=w[Te],Le=R[Te];ve!==null&&Le!==void 0&&Le.update(ve,fe,d||c)}z&&z(te,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const ge=new v0;ge.setAnimationLoop(V),this.setAnimationLoop=function(te){z=te},this.dispose=function(){}}}const ss=new Ci,Uw=new Xt;function Fw(s,e){function t(S,_){S.matrixAutoUpdate===!0&&S.updateMatrix(),_.value.copy(S.matrix)}function r(S,_){_.color.getRGB(S.fogColor.value,r0(s)),_.isFog?(S.fogNear.value=_.near,S.fogFar.value=_.far):_.isFogExp2&&(S.fogDensity.value=_.density)}function o(S,_,P,R,w){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(S,_):_.isMeshToonMaterial?(l(S,_),g(S,_)):_.isMeshPhongMaterial?(l(S,_),m(S,_)):_.isMeshStandardMaterial?(l(S,_),x(S,_),_.isMeshPhysicalMaterial&&y(S,_,w)):_.isMeshMatcapMaterial?(l(S,_),M(S,_)):_.isMeshDepthMaterial?l(S,_):_.isMeshDistanceMaterial?(l(S,_),b(S,_)):_.isMeshNormalMaterial?l(S,_):_.isLineBasicMaterial?(c(S,_),_.isLineDashedMaterial&&h(S,_)):_.isPointsMaterial?f(S,_,P,R):_.isSpriteMaterial?d(S,_):_.isShadowMaterial?(S.color.value.copy(_.color),S.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(S,_){S.opacity.value=_.opacity,_.color&&S.diffuse.value.copy(_.color),_.emissive&&S.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.bumpMap&&(S.bumpMap.value=_.bumpMap,t(_.bumpMap,S.bumpMapTransform),S.bumpScale.value=_.bumpScale,_.side===Gn&&(S.bumpScale.value*=-1)),_.normalMap&&(S.normalMap.value=_.normalMap,t(_.normalMap,S.normalMapTransform),S.normalScale.value.copy(_.normalScale),_.side===Gn&&S.normalScale.value.negate()),_.displacementMap&&(S.displacementMap.value=_.displacementMap,t(_.displacementMap,S.displacementMapTransform),S.displacementScale.value=_.displacementScale,S.displacementBias.value=_.displacementBias),_.emissiveMap&&(S.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,S.emissiveMapTransform)),_.specularMap&&(S.specularMap.value=_.specularMap,t(_.specularMap,S.specularMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest);const P=e.get(_),R=P.envMap,w=P.envMapRotation;R&&(S.envMap.value=R,ss.copy(w),ss.x*=-1,ss.y*=-1,ss.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),S.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(ss)),S.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=_.reflectivity,S.ior.value=_.ior,S.refractionRatio.value=_.refractionRatio),_.lightMap&&(S.lightMap.value=_.lightMap,S.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,S.lightMapTransform)),_.aoMap&&(S.aoMap.value=_.aoMap,S.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,S.aoMapTransform))}function c(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform))}function h(S,_){S.dashSize.value=_.dashSize,S.totalSize.value=_.dashSize+_.gapSize,S.scale.value=_.scale}function f(S,_,P,R){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.size.value=_.size*P,S.scale.value=R*.5,_.map&&(S.map.value=_.map,t(_.map,S.uvTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function d(S,_){S.diffuse.value.copy(_.color),S.opacity.value=_.opacity,S.rotation.value=_.rotation,_.map&&(S.map.value=_.map,t(_.map,S.mapTransform)),_.alphaMap&&(S.alphaMap.value=_.alphaMap,t(_.alphaMap,S.alphaMapTransform)),_.alphaTest>0&&(S.alphaTest.value=_.alphaTest)}function m(S,_){S.specular.value.copy(_.specular),S.shininess.value=Math.max(_.shininess,1e-4)}function g(S,_){_.gradientMap&&(S.gradientMap.value=_.gradientMap)}function x(S,_){S.metalness.value=_.metalness,_.metalnessMap&&(S.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,S.metalnessMapTransform)),S.roughness.value=_.roughness,_.roughnessMap&&(S.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,S.roughnessMapTransform)),_.envMap&&(S.envMapIntensity.value=_.envMapIntensity)}function y(S,_,P){S.ior.value=_.ior,_.sheen>0&&(S.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),S.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(S.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,S.sheenColorMapTransform)),_.sheenRoughnessMap&&(S.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,S.sheenRoughnessMapTransform))),_.clearcoat>0&&(S.clearcoat.value=_.clearcoat,S.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(S.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,S.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(S.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Gn&&S.clearcoatNormalScale.value.negate())),_.dispersion>0&&(S.dispersion.value=_.dispersion),_.iridescence>0&&(S.iridescence.value=_.iridescence,S.iridescenceIOR.value=_.iridescenceIOR,S.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(S.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,S.iridescenceMapTransform)),_.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),_.transmission>0&&(S.transmission.value=_.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(S.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,S.transmissionMapTransform)),S.thickness.value=_.thickness,_.thicknessMap&&(S.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=_.attenuationDistance,S.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(S.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(S.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=_.specularIntensity,S.specularColor.value.copy(_.specularColor),_.specularColorMap&&(S.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,S.specularColorMapTransform)),_.specularIntensityMap&&(S.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,_){_.matcap&&(S.matcap.value=_.matcap)}function b(S,_){const P=e.get(_).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Ow(s,e,t,r){let o={},l={},c=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(P,R){const w=R.program;r.uniformBlockBinding(P,w)}function d(P,R){let w=o[P.id];w===void 0&&(M(P),w=m(P),o[P.id]=w,P.addEventListener("dispose",S));const O=R.program;r.updateUBOMapping(P,O);const N=e.render.frame;l[P.id]!==N&&(x(P),l[P.id]=N)}function m(P){const R=g();P.__bindingPointIndex=R;const w=s.createBuffer(),O=P.__size,N=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,O,N),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,w),w}function g(){for(let P=0;P<h;P++)if(c.indexOf(P)===-1)return c.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const R=o[P.id],w=P.uniforms,O=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let N=0,I=w.length;N<I;N++){const D=Array.isArray(w[N])?w[N]:[w[N]];for(let T=0,E=D.length;T<E;T++){const U=D[T];if(y(U,N,T,O)===!0){const Y=U.__offset,H=Array.isArray(U.value)?U.value:[U.value];let j=0;for(let Q=0;Q<H.length;Q++){const $=H[Q],se=b($);typeof $=="number"||typeof $=="boolean"?(U.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,Y+j,U.__data)):$.isMatrix3?(U.__data[0]=$.elements[0],U.__data[1]=$.elements[1],U.__data[2]=$.elements[2],U.__data[3]=0,U.__data[4]=$.elements[3],U.__data[5]=$.elements[4],U.__data[6]=$.elements[5],U.__data[7]=0,U.__data[8]=$.elements[6],U.__data[9]=$.elements[7],U.__data[10]=$.elements[8],U.__data[11]=0):($.toArray(U.__data,j),j+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(P,R,w,O){const N=P.value,I=R+"_"+w;if(O[I]===void 0)return typeof N=="number"||typeof N=="boolean"?O[I]=N:O[I]=N.clone(),!0;{const D=O[I];if(typeof N=="number"||typeof N=="boolean"){if(D!==N)return O[I]=N,!0}else if(D.equals(N)===!1)return D.copy(N),!0}return!1}function M(P){const R=P.uniforms;let w=0;const O=16;for(let I=0,D=R.length;I<D;I++){const T=Array.isArray(R[I])?R[I]:[R[I]];for(let E=0,U=T.length;E<U;E++){const Y=T[E],H=Array.isArray(Y.value)?Y.value:[Y.value];for(let j=0,Q=H.length;j<Q;j++){const $=H[j],se=b($),G=w%O,re=G%se.boundary,ne=G+re;w+=re,ne!==0&&O-ne<se.storage&&(w+=O-ne),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=se.storage}}}const N=w%O;return N>0&&(w+=O-N),P.__size=w,P.__cache={},this}function b(P){const R={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(R.boundary=4,R.storage=4):P.isVector2?(R.boundary=8,R.storage=8):P.isVector3||P.isColor?(R.boundary=16,R.storage=12):P.isVector4?(R.boundary=16,R.storage=16):P.isMatrix3?(R.boundary=48,R.storage=48):P.isMatrix4?(R.boundary=64,R.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),R}function S(P){const R=P.target;R.removeEventListener("dispose",S);const w=c.indexOf(R.__bindingPointIndex);c.splice(w,1),s.deleteBuffer(o[R.id]),delete o[R.id],delete l[R.id]}function _(){for(const P in o)s.deleteBuffer(o[P]);c=[],o={},l={}}return{bind:f,update:d,dispose:_}}class kw{constructor(e={}){const{canvas:t=Lx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=c;const M=new Uint32Array(4),b=new Int32Array(4);let S=null,_=null;const P=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Nr,this.toneMappingExposure=1;const w=this;let O=!1,N=0,I=0,D=null,T=-1,E=null;const U=new $t,Y=new $t;let H=null;const j=new St(0);let Q=0,$=t.width,se=t.height,G=1,re=null,ne=null;const z=new $t(0,0,$,se),V=new $t(0,0,$,se);let ge=!1;const te=new Df;let fe=!1,Te=!1;const ve=new Xt,Le=new Xt,Be=new q,Ke=new $t,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Re(){return D===null?G:1}let k=r;function Je(L,ee){return t.getContext(L,ee)}try{const L={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mf}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),k===null){const ee="webgl2";if(k=Je(ee,L),k===null)throw Je(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ee,He,Pe,nt,Ue,F,C,oe,de,xe,pe,$e,De,Ve,pt,we,Xe,it,ot,Ye,xt,ut,Dt,J;function Ne(){Ee=new Y1(k),Ee.init(),ut=new Cw(k,Ee),He=new H1(k,Ee,e,ut),Pe=new Aw(k,Ee),He.reverseDepthBuffer&&x&&Pe.buffers.depth.setReversed(!0),nt=new Z1(k),Ue=new pw,F=new Rw(k,Ee,Pe,Ue,He,ut,nt),C=new G1(w),oe=new X1(w),de=new iS(k),Dt=new z1(k,de),xe=new q1(k,de,nt,Dt),pe=new J1(k,xe,de,nt),ot=new K1(k,He,F),we=new V1(Ue),$e=new dw(w,C,oe,Ee,He,Dt,we),De=new Fw(w,Ue),Ve=new gw,pt=new Mw(Ee),it=new k1(w,C,oe,Pe,pe,y,f),Xe=new Tw(w,pe,He),J=new Ow(k,nt,He,Pe),Ye=new B1(k,Ee,nt),xt=new $1(k,Ee,nt),nt.programs=$e.programs,w.capabilities=He,w.extensions=Ee,w.properties=Ue,w.renderLists=Ve,w.shadowMap=Xe,w.state=Pe,w.info=nt}Ne();const he=new Iw(w,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=Ee.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ee.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize($,se,!1))},this.getSize=function(L){return L.set($,se)},this.setSize=function(L,ee,ce=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=L,se=ee,t.width=Math.floor(L*G),t.height=Math.floor(ee*G),ce===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),this.setViewport(0,0,L,ee)},this.getDrawingBufferSize=function(L){return L.set($*G,se*G).floor()},this.setDrawingBufferSize=function(L,ee,ce){$=L,se=ee,G=ce,t.width=Math.floor(L*ce),t.height=Math.floor(ee*ce),this.setViewport(0,0,L,ee)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,ee,ce,ue){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,ee,ce,ue),Pe.viewport(U.copy(z).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(V)},this.setScissor=function(L,ee,ce,ue){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,ee,ce,ue),Pe.scissor(Y.copy(V).multiplyScalar(G).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(L){Pe.setScissorTest(ge=L)},this.setOpaqueSort=function(L){re=L},this.setTransparentSort=function(L){ne=L},this.getClearColor=function(L){return L.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(L=!0,ee=!0,ce=!0){let ue=0;if(L){let Z=!1;if(D!==null){const be=D.texture.format;Z=be===Rf||be===Af||be===bf}if(Z){const be=D.texture.type,Ie=be===er||be===us||be===ha||be===mo||be===wf||be===Tf,Ge=it.getClearColor(),We=it.getClearAlpha(),at=Ge.r,lt=Ge.g,et=Ge.b;Ie?(M[0]=at,M[1]=lt,M[2]=et,M[3]=We,k.clearBufferuiv(k.COLOR,0,M)):(b[0]=at,b[1]=lt,b[2]=et,b[3]=We,k.clearBufferiv(k.COLOR,0,b))}else ue|=k.COLOR_BUFFER_BIT}ee&&(ue|=k.DEPTH_BUFFER_BIT),ce&&(ue|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),it.dispose(),Ve.dispose(),pt.dispose(),Ue.dispose(),C.dispose(),oe.dispose(),pe.dispose(),Dt.dispose(),J.dispose(),$e.dispose(),he.dispose(),he.removeEventListener("sessionstart",vs),he.removeEventListener("sessionend",tr),Li.stop()};function me(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const L=nt.autoReset,ee=Xe.enabled,ce=Xe.autoUpdate,ue=Xe.needsUpdate,Z=Xe.type;Ne(),nt.autoReset=L,Xe.enabled=ee,Xe.autoUpdate=ce,Xe.needsUpdate=ue,Xe.type=Z}function Oe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ht(L){const ee=L.target;ee.removeEventListener("dispose",ht),kt(ee)}function kt(L){en(L),Ue.remove(L)}function en(L){const ee=Ue.get(L).programs;ee!==void 0&&(ee.forEach(function(ce){$e.releaseProgram(ce)}),L.isShaderMaterial&&$e.releaseShaderCache(L))}this.renderBufferDirect=function(L,ee,ce,ue,Z,be){ee===null&&(ee=_t);const Ie=Z.isMesh&&Z.matrixWorld.determinant()<0,Ge=Ea(L,ee,ce,ue,Z);Pe.setMaterial(ue,Ie);let We=ce.index,at=1;if(ue.wireframe===!0){if(We=xe.getWireframeAttribute(ce),We===void 0)return;at=2}const lt=ce.drawRange,et=ce.attributes.position;let ft=lt.start*at,Rt=(lt.start+lt.count)*at;be!==null&&(ft=Math.max(ft,be.start*at),Rt=Math.min(Rt,(be.start+be.count)*at)),We!==null?(ft=Math.max(ft,0),Rt=Math.min(Rt,We.count)):et!=null&&(ft=Math.max(ft,0),Rt=Math.min(Rt,et.count));const Ct=Rt-ft;if(Ct<0||Ct===1/0)return;Dt.setup(Z,ue,Ge,ce,We);let Ht,Tt=Ye;if(We!==null&&(Ht=de.get(We),Tt=xt,Tt.setIndex(Ht)),Z.isMesh)ue.wireframe===!0?(Pe.setLineWidth(ue.wireframeLinewidth*Re()),Tt.setMode(k.LINES)):Tt.setMode(k.TRIANGLES);else if(Z.isLine){let tt=ue.linewidth;tt===void 0&&(tt=1),Pe.setLineWidth(tt*Re()),Z.isLineSegments?Tt.setMode(k.LINES):Z.isLineLoop?Tt.setMode(k.LINE_LOOP):Tt.setMode(k.LINE_STRIP)}else Z.isPoints?Tt.setMode(k.POINTS):Z.isSprite&&Tt.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Tt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const tt=Z._multiDrawStarts,Yt=Z._multiDrawCounts,wt=Z._multiDrawCount,hn=We?de.get(We).bytesPerElement:1,ci=Ue.get(ue).currentProgram.getUniforms();for(let An=0;An<wt;An++)ci.setValue(k,"_gl_DrawID",An),Tt.render(tt[An]/hn,Yt[An])}else if(Z.isInstancedMesh)Tt.renderInstances(ft,Ct,Z.count);else if(ce.isInstancedBufferGeometry){const tt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Yt=Math.min(ce.instanceCount,tt);Tt.renderInstances(ft,Ct,Yt)}else Tt.render(ft,Ct)};function bt(L,ee,ce){L.transparent===!0&&L.side===ai&&L.forceSinglePass===!1?(L.side=Gn,L.needsUpdate=!0,_s(L,ee,ce),L.side=Fr,L.needsUpdate=!0,_s(L,ee,ce),L.side=ai):_s(L,ee,ce)}this.compile=function(L,ee,ce=null){ce===null&&(ce=L),_=pt.get(ce),_.init(ee),R.push(_),ce.traverseVisible(function(Z){Z.isLight&&Z.layers.test(ee.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),L!==ce&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(ee.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights();const ue=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const be=Z.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){const Ge=be[Ie];bt(Ge,ce,Z),ue.add(Ge)}else bt(be,ce,Z),ue.add(be)}),R.pop(),_=null,ue},this.compileAsync=function(L,ee,ce=null){const ue=this.compile(L,ee,ce);return new Promise(Z=>{function be(){if(ue.forEach(function(Ie){Ue.get(Ie).currentProgram.isReady()&&ue.delete(Ie)}),ue.size===0){Z(L);return}setTimeout(be,10)}Ee.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Un=null;function bn(L){Un&&Un(L)}function vs(){Li.stop()}function tr(){Li.start()}const Li=new v0;Li.setAnimationLoop(bn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(L){Un=L,he.setAnimationLoop(L),L===null?Li.stop():Li.start()},he.addEventListener("sessionstart",vs),he.addEventListener("sessionend",tr),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(ee),ee=he.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,ee,D),_=pt.get(L,R.length),_.init(ee),R.push(_),Le.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),te.setFromProjectionMatrix(Le),Te=this.localClippingEnabled,fe=we.init(this.clippingPlanes,Te),S=Ve.get(L,P.length),S.init(),P.push(S),he.enabled===!0&&he.isPresenting===!0){const be=w.xr.getDepthSensingMesh();be!==null&&Di(be,ee,-1/0,w.sortObjects)}Di(L,ee,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(re,ne),_e=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,_e&&it.addToRenderList(S,L),this.info.render.frame++,fe===!0&&we.beginShadows();const ce=_.state.shadowsArray;Xe.render(ce,L,ee),fe===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=S.opaque,Z=S.transmissive;if(_.setupLights(),ee.isArrayCamera){const be=ee.cameras;if(Z.length>0)for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){const We=be[Ie];zr(ue,Z,L,We)}_e&&it.render(L);for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){const We=be[Ie];kr(S,L,We,We.viewport)}}else Z.length>0&&zr(ue,Z,L,ee),_e&&it.render(L),kr(S,L,ee);D!==null&&(F.updateMultisampleRenderTarget(D),F.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(w,L,ee),Dt.resetDefaultState(),T=-1,E=null,R.pop(),R.length>0?(_=R[R.length-1],fe===!0&&we.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,P.pop(),P.length>0?S=P[P.length-1]:S=null};function Di(L,ee,ce,ue){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||te.intersectsSprite(L)){ue&&Ke.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Le);const Ie=pe.update(L),Ge=L.material;Ge.visible&&S.push(L,Ie,Ge,ce,Ke.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||te.intersectsObject(L))){const Ie=pe.update(L),Ge=L.material;if(ue&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ke.copy(L.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ke.copy(Ie.boundingSphere.center)),Ke.applyMatrix4(L.matrixWorld).applyMatrix4(Le)),Array.isArray(Ge)){const We=Ie.groups;for(let at=0,lt=We.length;at<lt;at++){const et=We[at],ft=Ge[et.materialIndex];ft&&ft.visible&&S.push(L,Ie,ft,ce,Ke.z,et)}}else Ge.visible&&S.push(L,Ie,Ge,ce,Ke.z,null)}}const be=L.children;for(let Ie=0,Ge=be.length;Ie<Ge;Ie++)Di(be[Ie],ee,ce,ue)}function kr(L,ee,ce,ue){const Z=L.opaque,be=L.transmissive,Ie=L.transparent;_.setupLightsView(ce),fe===!0&&we.setGlobalState(w.clippingPlanes,ce),ue&&Pe.viewport(U.copy(ue)),Z.length>0&&nr(Z,ee,ce),be.length>0&&nr(be,ee,ce),Ie.length>0&&nr(Ie,ee,ce),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function zr(L,ee,ce,ue){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[ue.id]===void 0&&(_.state.transmissionRenderTarget[ue.id]=new fs(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Ki:er,minFilter:Lr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));const be=_.state.transmissionRenderTarget[ue.id],Ie=ue.viewport||U;be.setSize(Ie.z,Ie.w);const Ge=w.getRenderTarget();w.setRenderTarget(be),w.getClearColor(j),Q=w.getClearAlpha(),Q<1&&w.setClearColor(16777215,.5),w.clear(),_e&&it.render(ce);const We=w.toneMapping;w.toneMapping=Nr;const at=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),_.setupLightsView(ue),fe===!0&&we.setGlobalState(w.clippingPlanes,ue),nr(L,ce,ue),F.updateMultisampleRenderTarget(be),F.updateRenderTargetMipmap(be),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let et=0,ft=ee.length;et<ft;et++){const Rt=ee[et],Ct=Rt.object,Ht=Rt.geometry,Tt=Rt.material,tt=Rt.group;if(Tt.side===ai&&Ct.layers.test(ue.layers)){const Yt=Tt.side;Tt.side=Gn,Tt.needsUpdate=!0,Sa(Ct,ce,ue,Ht,Tt,tt),Tt.side=Yt,Tt.needsUpdate=!0,lt=!0}}lt===!0&&(F.updateMultisampleRenderTarget(be),F.updateRenderTargetMipmap(be))}w.setRenderTarget(Ge),w.setClearColor(j,Q),at!==void 0&&(ue.viewport=at),w.toneMapping=We}function nr(L,ee,ce){const ue=ee.isScene===!0?ee.overrideMaterial:null;for(let Z=0,be=L.length;Z<be;Z++){const Ie=L[Z],Ge=Ie.object,We=Ie.geometry,at=ue===null?Ie.material:ue,lt=Ie.group;Ge.layers.test(ce.layers)&&Sa(Ge,ee,ce,We,at,lt)}}function Sa(L,ee,ce,ue,Z,be){L.onBeforeRender(w,ee,ce,ue,Z,be),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(w,ee,ce,ue,L,be),Z.transparent===!0&&Z.side===ai&&Z.forceSinglePass===!1?(Z.side=Gn,Z.needsUpdate=!0,w.renderBufferDirect(ce,ee,ue,Z,L,be),Z.side=Fr,Z.needsUpdate=!0,w.renderBufferDirect(ce,ee,ue,Z,L,be),Z.side=ai):w.renderBufferDirect(ce,ee,ue,Z,L,be),L.onAfterRender(w,ee,ce,ue,Z,be)}function _s(L,ee,ce){ee.isScene!==!0&&(ee=_t);const ue=Ue.get(L),Z=_.state.lights,be=_.state.shadowsArray,Ie=Z.state.version,Ge=$e.getParameters(L,Z.state,be,ee,ce),We=$e.getProgramCacheKey(Ge);let at=ue.programs;ue.environment=L.isMeshStandardMaterial?ee.environment:null,ue.fog=ee.fog,ue.envMap=(L.isMeshStandardMaterial?oe:C).get(L.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&L.envMap===null?ee.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",ht),at=new Map,ue.programs=at);let lt=at.get(We);if(lt!==void 0){if(ue.currentProgram===lt&&ue.lightsStateVersion===Ie)return Mi(L,Ge),lt}else Ge.uniforms=$e.getUniforms(L),L.onBeforeCompile(Ge,w),lt=$e.acquireProgram(Ge,We),at.set(We,lt),ue.uniforms=Ge.uniforms;const et=ue.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(et.clippingPlanes=we.uniform),Mi(L,Ge),ue.needsLights=dc(L),ue.lightsStateVersion=Ie,ue.needsLights&&(et.ambientLightColor.value=Z.state.ambient,et.lightProbe.value=Z.state.probe,et.directionalLights.value=Z.state.directional,et.directionalLightShadows.value=Z.state.directionalShadow,et.spotLights.value=Z.state.spot,et.spotLightShadows.value=Z.state.spotShadow,et.rectAreaLights.value=Z.state.rectArea,et.ltc_1.value=Z.state.rectAreaLTC1,et.ltc_2.value=Z.state.rectAreaLTC2,et.pointLights.value=Z.state.point,et.pointLightShadows.value=Z.state.pointShadow,et.hemisphereLights.value=Z.state.hemi,et.directionalShadowMap.value=Z.state.directionalShadowMap,et.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,et.spotShadowMap.value=Z.state.spotShadowMap,et.spotLightMatrix.value=Z.state.spotLightMatrix,et.spotLightMap.value=Z.state.spotLightMap,et.pointShadowMap.value=Z.state.pointShadowMap,et.pointShadowMatrix.value=Z.state.pointShadowMatrix),ue.currentProgram=lt,ue.uniformsList=null,lt}function Ma(L){if(L.uniformsList===null){const ee=L.currentProgram.getUniforms();L.uniformsList=sc.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function Mi(L,ee){const ce=Ue.get(L);ce.outputColorSpace=ee.outputColorSpace,ce.batching=ee.batching,ce.batchingColor=ee.batchingColor,ce.instancing=ee.instancing,ce.instancingColor=ee.instancingColor,ce.instancingMorph=ee.instancingMorph,ce.skinning=ee.skinning,ce.morphTargets=ee.morphTargets,ce.morphNormals=ee.morphNormals,ce.morphColors=ee.morphColors,ce.morphTargetsCount=ee.morphTargetsCount,ce.numClippingPlanes=ee.numClippingPlanes,ce.numIntersection=ee.numClipIntersection,ce.vertexAlphas=ee.vertexAlphas,ce.vertexTangents=ee.vertexTangents,ce.toneMapping=ee.toneMapping}function Ea(L,ee,ce,ue,Z){ee.isScene!==!0&&(ee=_t),F.resetTextureUnits();const be=ee.fog,Ie=ue.isMeshStandardMaterial?ee.environment:null,Ge=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:hs,We=(ue.isMeshStandardMaterial?oe:C).get(ue.envMap||Ie),at=ue.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,lt=!!ce.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),et=!!ce.morphAttributes.position,ft=!!ce.morphAttributes.normal,Rt=!!ce.morphAttributes.color;let Ct=Nr;ue.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=w.toneMapping);const Ht=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Tt=Ht!==void 0?Ht.length:0,tt=Ue.get(ue),Yt=_.state.lights;if(fe===!0&&(Te===!0||L!==E)){const Zt=L===E&&ue.id===T;we.setState(ue,L,Zt)}let wt=!1;ue.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Yt.state.version||tt.outputColorSpace!==Ge||Z.isBatchedMesh&&tt.batching===!1||!Z.isBatchedMesh&&tt.batching===!0||Z.isBatchedMesh&&tt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&tt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&tt.instancing===!1||!Z.isInstancedMesh&&tt.instancing===!0||Z.isSkinnedMesh&&tt.skinning===!1||!Z.isSkinnedMesh&&tt.skinning===!0||Z.isInstancedMesh&&tt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&tt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&tt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&tt.instancingMorph===!1&&Z.morphTexture!==null||tt.envMap!==We||ue.fog===!0&&tt.fog!==be||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==we.numPlanes||tt.numIntersection!==we.numIntersection)||tt.vertexAlphas!==at||tt.vertexTangents!==lt||tt.morphTargets!==et||tt.morphNormals!==ft||tt.morphColors!==Rt||tt.toneMapping!==Ct||tt.morphTargetsCount!==Tt)&&(wt=!0):(wt=!0,tt.__version=ue.version);let hn=tt.currentProgram;wt===!0&&(hn=_s(ue,ee,Z));let ci=!1,An=!1,Br=!1;const It=hn.getUniforms(),Rn=tt.uniforms;if(Pe.useProgram(hn.program)&&(ci=!0,An=!0,Br=!0),ue.id!==T&&(T=ue.id,An=!0),ci||E!==L){Pe.buffers.depth.getReversed()?(ve.copy(L.projectionMatrix),Nx(ve),Ix(ve),It.setValue(k,"projectionMatrix",ve)):It.setValue(k,"projectionMatrix",L.projectionMatrix),It.setValue(k,"viewMatrix",L.matrixWorldInverse);const vn=It.map.cameraPosition;vn!==void 0&&vn.setValue(k,Be.setFromMatrixPosition(L.matrixWorld)),He.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&It.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,An=!0,Br=!0)}if(Z.isSkinnedMesh){It.setOptional(k,Z,"bindMatrix"),It.setOptional(k,Z,"bindMatrixInverse");const Zt=Z.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),It.setValue(k,"boneTexture",Zt.boneTexture,F))}Z.isBatchedMesh&&(It.setOptional(k,Z,"batchingTexture"),It.setValue(k,"batchingTexture",Z._matricesTexture,F),It.setOptional(k,Z,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",Z._indirectTexture,F),It.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",Z._colorsTexture,F));const gn=ce.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ot.update(Z,ce,hn),(An||tt.receiveShadow!==Z.receiveShadow)&&(tt.receiveShadow=Z.receiveShadow,It.setValue(k,"receiveShadow",Z.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Rn.envMap.value=We,Rn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&ee.environment!==null&&(Rn.envMapIntensity.value=ee.environmentIntensity),An&&(It.setValue(k,"toneMappingExposure",w.toneMappingExposure),tt.needsLights&&wa(Rn,Br),be&&ue.fog===!0&&De.refreshFogUniforms(Rn,be),De.refreshMaterialUniforms(Rn,ue,G,se,_.state.transmissionRenderTarget[L.id]),sc.upload(k,Ma(tt),Rn,F)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(sc.upload(k,Ma(tt),Rn,F),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&It.setValue(k,"center",Z.center),It.setValue(k,"modelViewMatrix",Z.modelViewMatrix),It.setValue(k,"normalMatrix",Z.normalMatrix),It.setValue(k,"modelMatrix",Z.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Zt=ue.uniformsGroups;for(let vn=0,Hr=Zt.length;vn<Hr;vn++){const Mt=Zt[vn];J.update(Mt,hn),J.bind(Mt,hn)}}return hn}function wa(L,ee){L.ambientLightColor.needsUpdate=ee,L.lightProbe.needsUpdate=ee,L.directionalLights.needsUpdate=ee,L.directionalLightShadows.needsUpdate=ee,L.pointLights.needsUpdate=ee,L.pointLightShadows.needsUpdate=ee,L.spotLights.needsUpdate=ee,L.spotLightShadows.needsUpdate=ee,L.rectAreaLights.needsUpdate=ee,L.hemisphereLights.needsUpdate=ee}function dc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,ee,ce){Ue.get(L.texture).__webglTexture=ee,Ue.get(L.depthTexture).__webglTexture=ce;const ue=Ue.get(L);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=ce===void 0,ue.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,ee){const ce=Ue.get(L);ce.__webglFramebuffer=ee,ce.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(L,ee=0,ce=0){D=L,N=ee,I=ce;let ue=!0,Z=null,be=!1,Ie=!1;if(L){const We=Ue.get(L);if(We.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(k.FRAMEBUFFER,null),ue=!1;else if(We.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(We.__hasExternalTextures)F.rebindTextures(L,Ue.get(L.texture).__webglTexture,Ue.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const et=L.depthTexture;if(We.__boundDepthTexture!==et){if(et!==null&&Ue.has(et)&&(L.width!==et.image.width||L.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}const at=L.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ie=!0);const lt=Ue.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(lt[ee])?Z=lt[ee][ce]:Z=lt[ee],be=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?Z=Ue.get(L).__webglMultisampledFramebuffer:Array.isArray(lt)?Z=lt[ce]:Z=lt,U.copy(L.viewport),Y.copy(L.scissor),H=L.scissorTest}else U.copy(z).multiplyScalar(G).floor(),Y.copy(V).multiplyScalar(G).floor(),H=ge;if(Pe.bindFramebuffer(k.FRAMEBUFFER,Z)&&ue&&Pe.drawBuffers(L,Z),Pe.viewport(U),Pe.scissor(Y),Pe.setScissorTest(H),be){const We=Ue.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ee,We.__webglTexture,ce)}else if(Ie){const We=Ue.get(L.texture),at=ee||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,ce||0,at)}T=-1},this.readRenderTargetPixels=function(L,ee,ce,ue,Z,be,Ie){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ge=Ge[Ie]),Ge){Pe.bindFramebuffer(k.FRAMEBUFFER,Ge);try{const We=L.texture,at=We.format,lt=We.type;if(!He.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=L.width-ue&&ce>=0&&ce<=L.height-Z&&k.readPixels(ee,ce,ue,Z,ut.convert(at),ut.convert(lt),be)}finally{const We=D!==null?Ue.get(D).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(L,ee,ce,ue,Z,be,Ie){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ue.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ge=Ge[Ie]),Ge){const We=L.texture,at=We.format,lt=We.type;if(!He.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=L.width-ue&&ce>=0&&ce<=L.height-Z){Pe.bindFramebuffer(k.FRAMEBUFFER,Ge);const et=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(ee,ce,ue,Z,ut.convert(at),ut.convert(lt),0);const ft=D!==null?Ue.get(D).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,ft);const Rt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Dx(k,Rt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,et),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.deleteBuffer(et),k.deleteSync(Rt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,ee=null,ce=0){L.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,L=arguments[1]);const ue=Math.pow(2,-ce),Z=Math.floor(L.image.width*ue),be=Math.floor(L.image.height*ue),Ie=ee!==null?ee.x:0,Ge=ee!==null?ee.y:0;F.setTexture2D(L,0),k.copyTexSubImage2D(k.TEXTURE_2D,ce,0,0,Ie,Ge,Z,be),Pe.unbindTexture()};const Ta=k.createFramebuffer(),ba=k.createFramebuffer();this.copyTextureToTexture=function(L,ee,ce=null,ue=null,Z=0,be=null){L.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,L=arguments[1],ee=arguments[2],be=arguments[3]||0,ce=null),be===null&&(Z!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=Z,Z=0):be=0);let Ie,Ge,We,at,lt,et,ft,Rt,Ct;const Ht=L.isCompressedTexture?L.mipmaps[be]:L.image;if(ce!==null)Ie=ce.max.x-ce.min.x,Ge=ce.max.y-ce.min.y,We=ce.isBox3?ce.max.z-ce.min.z:1,at=ce.min.x,lt=ce.min.y,et=ce.isBox3?ce.min.z:0;else{const gn=Math.pow(2,-Z);Ie=Math.floor(Ht.width*gn),Ge=Math.floor(Ht.height*gn),L.isDataArrayTexture?We=Ht.depth:L.isData3DTexture?We=Math.floor(Ht.depth*gn):We=1,at=0,lt=0,et=0}ue!==null?(ft=ue.x,Rt=ue.y,Ct=ue.z):(ft=0,Rt=0,Ct=0);const Tt=ut.convert(ee.format),tt=ut.convert(ee.type);let Yt;ee.isData3DTexture?(F.setTexture3D(ee,0),Yt=k.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(F.setTexture2DArray(ee,0),Yt=k.TEXTURE_2D_ARRAY):(F.setTexture2D(ee,0),Yt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,ee.unpackAlignment);const wt=k.getParameter(k.UNPACK_ROW_LENGTH),hn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ci=k.getParameter(k.UNPACK_SKIP_PIXELS),An=k.getParameter(k.UNPACK_SKIP_ROWS),Br=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ht.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ht.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,at),k.pixelStorei(k.UNPACK_SKIP_ROWS,lt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,et);const It=L.isDataArrayTexture||L.isData3DTexture,Rn=ee.isDataArrayTexture||ee.isData3DTexture;if(L.isDepthTexture){const gn=Ue.get(L),Zt=Ue.get(ee),vn=Ue.get(gn.__renderTarget),Hr=Ue.get(Zt.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,vn.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let Mt=0;Mt<We;Mt++)It&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(L).__webglTexture,Z,et+Mt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.get(ee).__webglTexture,be,Ct+Mt)),k.blitFramebuffer(at,lt,Ie,Ge,ft,Rt,Ie,Ge,k.DEPTH_BUFFER_BIT,k.NEAREST);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||Ue.has(L)){const gn=Ue.get(L),Zt=Ue.get(ee);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Ta),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ba);for(let vn=0;vn<We;vn++)It?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gn.__webglTexture,Z,et+vn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gn.__webglTexture,Z),Rn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Zt.__webglTexture,be,Ct+vn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Zt.__webglTexture,be),Z!==0?k.blitFramebuffer(at,lt,Ie,Ge,ft,Rt,Ie,Ge,k.COLOR_BUFFER_BIT,k.NEAREST):Rn?k.copyTexSubImage3D(Yt,be,ft,Rt,Ct+vn,at,lt,Ie,Ge):k.copyTexSubImage2D(Yt,be,ft,Rt,at,lt,Ie,Ge);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rn?L.isDataTexture||L.isData3DTexture?k.texSubImage3D(Yt,be,ft,Rt,Ct,Ie,Ge,We,Tt,tt,Ht.data):ee.isCompressedArrayTexture?k.compressedTexSubImage3D(Yt,be,ft,Rt,Ct,Ie,Ge,We,Tt,Ht.data):k.texSubImage3D(Yt,be,ft,Rt,Ct,Ie,Ge,We,Tt,tt,Ht):L.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,ft,Rt,Ie,Ge,Tt,tt,Ht.data):L.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,ft,Rt,Ht.width,Ht.height,Tt,Ht.data):k.texSubImage2D(k.TEXTURE_2D,be,ft,Rt,Ie,Ge,Tt,tt,Ht);k.pixelStorei(k.UNPACK_ROW_LENGTH,wt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ci),k.pixelStorei(k.UNPACK_SKIP_ROWS,An),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Br),be===0&&ee.generateMipmaps&&k.generateMipmap(Yt),Pe.unbindTexture()},this.copyTextureToTexture3D=function(L,ee,ce=null,ue=null,Z=0){return L.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,ue=arguments[1]||null,L=arguments[2],ee=arguments[3],Z=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,ee,ce,ue,Z)},this.initRenderTarget=function(L){Ue.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),Pe.unbindTexture()},this.resetState=function(){N=0,I=0,D=null,Pe.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}const Ag={type:"change"},jf={type:"start"},M0={type:"end"},Ql=new Qg,Rg=new Rr,zw=Math.cos(70*pf.DEG2RAD),rn=new q,Vn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ah=1e-6;class Bw extends tS{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ao.ROTATE,MIDDLE:ao.DOLLY,RIGHT:ao.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new ds,this._lastTargetPosition=new q,this._quat=new ds().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ng,this._sphericalDelta=new ng,this._scale=1,this._panOffset=new q,this._rotateStart=new Ae,this._rotateEnd=new Ae,this._rotateDelta=new Ae,this._panStart=new Ae,this._panEnd=new Ae,this._panDelta=new Ae,this._dollyStart=new Ae,this._dollyEnd=new Ae,this._dollyDelta=new Ae,this._dollyDirection=new q,this._mouse=new Ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vw.bind(this),this._onPointerDown=Hw.bind(this),this._onPointerUp=Gw.bind(this),this._onContextMenu=Zw.bind(this),this._onMouseWheel=Xw.bind(this),this._onKeyDown=Yw.bind(this),this._onTouchStart=qw.bind(this),this._onTouchMove=$w.bind(this),this._onMouseDown=Ww.bind(this),this._onMouseMove=jw.bind(this),this._interceptControlDown=Kw.bind(this),this._interceptControlUp=Jw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ag),this.update(),this.state=Ft.NONE}update(e=null){const t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const h=rn.length();c=this._clampDistance(h*this._scale);const f=h-c;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const h=new q(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const d=new q(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(h),this.object.updateMatrixWorld(),c=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<zw?this.object.lookAt(this.target):(Rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(Rg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ah||this._lastTargetPosition.distanceToSquared(this.target)>Ah?(this.dispatchEvent(Ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;rn.copy(o).sub(this.target);let l=rn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,c=r.width,h=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(l/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(c,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Hw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Vw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Gw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(M0),this.state=Ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ww(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ao.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case ao.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case ao.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(jf)}function jw(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Xw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(jf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(M0))}function Yw(s){this.enabled!==!1&&this._handleKeyDown(s)}function qw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(jf)}function $w(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function Zw(s){this.enabled!==!1&&s.preventDefault()}function Kw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Qw extends $y{constructor(e){super(e),this.type=Ki}parse(e){const c=function(D,T){switch(D){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(T||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(T||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(T||""))}},g=function(D,T,E){T=T||1024;let Y=D.pos,H=-1,j=0,Q="",$=String.fromCharCode.apply(null,new Uint16Array(D.subarray(Y,Y+128)));for(;0>(H=$.indexOf(`
`))&&j<T&&Y<D.byteLength;)Q+=$,j+=$.length,Y+=128,$+=String.fromCharCode.apply(null,new Uint16Array(D.subarray(Y,Y+128)));return-1<H?(D.pos+=j+H+1,Q+$.slice(0,H)):!1},x=function(D){const T=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,Y=/^\s*FORMAT=(\S+)\s*$/,H=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,j={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let Q,$;for((D.pos>=D.byteLength||!(Q=g(D)))&&c(1,"no header found"),($=Q.match(T))||c(3,"bad initial token"),j.valid|=1,j.programtype=$[1],j.string+=Q+`
`;Q=g(D),Q!==!1;){if(j.string+=Q+`
`,Q.charAt(0)==="#"){j.comments+=Q+`
`;continue}if(($=Q.match(E))&&(j.gamma=parseFloat($[1])),($=Q.match(U))&&(j.exposure=parseFloat($[1])),($=Q.match(Y))&&(j.valid|=2,j.format=$[1]),($=Q.match(H))&&(j.valid|=4,j.height=parseInt($[1],10),j.width=parseInt($[2],10)),j.valid&2&&j.valid&4)break}return j.valid&2||c(3,"missing format specifier"),j.valid&4||c(3,"missing image size specifier"),j},y=function(D,T,E){const U=T;if(U<8||U>32767||D[0]!==2||D[1]!==2||D[2]&128)return new Uint8Array(D);U!==(D[2]<<8|D[3])&&c(3,"wrong scanline width");const Y=new Uint8Array(4*T*E);Y.length||c(4,"unable to allocate buffer space");let H=0,j=0;const Q=4*U,$=new Uint8Array(4),se=new Uint8Array(Q);let G=E;for(;G>0&&j<D.byteLength;){j+4>D.byteLength&&c(1),$[0]=D[j++],$[1]=D[j++],$[2]=D[j++],$[3]=D[j++],($[0]!=2||$[1]!=2||($[2]<<8|$[3])!=U)&&c(3,"bad rgbe scanline format");let re=0,ne;for(;re<Q&&j<D.byteLength;){ne=D[j++];const V=ne>128;if(V&&(ne-=128),(ne===0||re+ne>Q)&&c(3,"bad scanline data"),V){const ge=D[j++];for(let te=0;te<ne;te++)se[re++]=ge}else se.set(D.subarray(j,j+ne),re),re+=ne,j+=ne}const z=U;for(let V=0;V<z;V++){let ge=0;Y[H]=se[V+ge],ge+=U,Y[H+1]=se[V+ge],ge+=U,Y[H+2]=se[V+ge],ge+=U,Y[H+3]=se[V+ge],H+=4}G--}return Y},M=function(D,T,E,U){const Y=D[T+3],H=Math.pow(2,Y-128)/255;E[U+0]=D[T+0]*H,E[U+1]=D[T+1]*H,E[U+2]=D[T+2]*H,E[U+3]=1},b=function(D,T,E,U){const Y=D[T+3],H=Math.pow(2,Y-128)/255;E[U+0]=Ol.toHalfFloat(Math.min(D[T+0]*H,65504)),E[U+1]=Ol.toHalfFloat(Math.min(D[T+1]*H,65504)),E[U+2]=Ol.toHalfFloat(Math.min(D[T+2]*H,65504)),E[U+3]=Ol.toHalfFloat(1)},S=new Uint8Array(e);S.pos=0;const _=x(S),P=_.width,R=_.height,w=y(S.subarray(S.pos),P,R);let O,N,I;switch(this.type){case li:I=w.length/4;const D=new Float32Array(I*4);for(let E=0;E<I;E++)M(w,E*4,D,E*4);O=D,N=li;break;case Ki:I=w.length/4;const T=new Uint16Array(I*4);for(let E=0;E<I;E++)b(w,E*4,T,E*4);O=T,N=Ki;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:P,height:R,data:O,header:_.string,gamma:_.gamma,exposure:_.exposure,type:N}}setDataType(e){return this.type=e,this}load(e,t,r,o){function l(c,h){switch(c.type){case li:case Ki:c.colorSpace=hs,c.minFilter=Nn,c.magFilter=Nn,c.generateMipmaps=!1,c.flipY=!0;break}t&&t(c,h)}return super.load(e,l,r,o)}}function eT(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.fillStyle="#f4f2ed",t.fillRect(0,0,512,512);for(let h=0;h<40;h++){const f=(Math.sin(h*12.9898)*.5+.5)*512,d=(Math.cos(h*78.233)*.5+.5)*512,m=40+h%5*28,g=t.createRadialGradient(f,d,2,f,d,m);g.addColorStop(0,"rgba(220, 217, 210, 0.22)"),g.addColorStop(1,"rgba(244, 242, 237, 0)"),t.fillStyle=g,t.fillRect(0,0,512,512)}t.strokeStyle="rgba(155, 160, 168, 0.26)";for(let h=0;h<9;h++){t.beginPath();let f=h/9*512,d=0;t.moveTo(f,d),t.lineWidth=.8+h%3*.7;for(let m=0;m<=16;m++)d=m/16*512,f+=Math.sin(m*.9+h*1.7)*18,t.lineTo(f,d);t.stroke()}const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d");o.fillStyle="#555555",o.fillRect(0,0,512,512);for(let h=0;h<900;h++){const f=h*73%512,d=h*137%512,m=70+h%45;o.fillStyle=`rgb(${m},${m},${m})`,o.fillRect(f,d,4,4)}const l=new da(e);l.colorSpace=wn,l.wrapS=$i,l.wrapT=$i;const c=new da(r);return c.wrapS=$i,c.wrapT=$i,{map:l,roughnessMap:c}}function tT(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,256,256);for(let o=0;o<1400;o++){const l=(Math.sin(o*19.31)*.5+.5)*256,c=(Math.cos(o*43.17)*.5+.5)*256,h=115+o%26;t.fillStyle=`rgb(${h},${h},${h})`,t.beginPath(),t.arc(l,c,1.5+o%3*.6,0,Math.PI*2),t.fill()}t.strokeStyle="rgba(145,145,145,0.22)",t.lineWidth=1.4;for(let o=10;o<140;o+=9)t.beginPath(),t.arc(128,128,o,.2,2.5),t.stroke();const r=new da(e);return r.wrapS=$i,r.wrapT=$i,r.repeat.set(3,3),r}function nT(){const t=document.createElement("canvas");t.width=1024,t.height=640;const r=t.getContext("2d");r.clearRect(0,0,1024,640),r.fillStyle="rgba(255, 255, 255, 0.16)",Pr(r,24,24,976,592,36),r.fill(),r.strokeStyle="rgba(255, 255, 255, 0.85)",r.lineWidth=4,Pr(r,32,32,960,576,30),r.stroke(),r.fillStyle="rgba(255, 255, 255, 0.92)",r.font='600 26px "JetBrains Mono", monospace',r.fillText("OPTICS // IOR 1.48",74,102),r.textAlign="right",r.fillText("SPECIMEN 01",950,102),r.textAlign="left",r.fillStyle="rgba(244, 63, 94, 0.9)",Pr(r,74,146,258,52,26),r.fill(),r.fillStyle="#ffffff",r.font="700 24px Inter, sans-serif",r.fillText("HANDLE WITH CARE",98,180),r.fillStyle="#0f172a",r.font="800 156px Inter, sans-serif",r.fillText("FRAGILE",68,368),r.fillStyle="rgba(255, 255, 255, 0.96)",r.fillText("FRAGILE",64,364),r.strokeStyle="rgba(255, 255, 255, 0.55)",r.lineWidth=2,r.beginPath(),r.moveTo(74,424),r.lineTo(950,424),r.stroke(),r.fillStyle="rgba(255, 255, 255, 0.92)",r.font="500 28px Inter, sans-serif",r.fillText("PHYSICAL TRANSMISSION • DAYLIGHT REFRACTION",74,482);for(let l=0;l<28;l++){const c=l%3===0?7:l%2===0?4:2;r.fillRect(74+l*11,514,c,46)}r.textAlign="right",r.font='600 24px "JetBrains Mono", monospace',r.fillText("inimitable.dev",950,548);const o=new da(t);return o.colorSpace=wn,o.anisotropy=8,o}function Rh(s){const r=document.createElement("canvas");r.width=1024,r.height=1024;const o=r.getContext("2d");if(o.clearRect(0,0,1024,1024),s==="front")o.fillStyle="rgba(15, 23, 42, 0.92)",o.fillRect(0,0,1024,1024),o.globalCompositeOperation="destination-out",o.beginPath(),o.arc(1024/2,1024/2,275,0,Math.PI*2),o.fill(),o.globalCompositeOperation="source-over",o.strokeStyle="#f59e0b",o.lineWidth=10,o.beginPath(),o.arc(1024/2,1024/2,278,0,Math.PI*2),o.stroke(),o.fillStyle="#f8fafc",o.font="700 44px Inter, sans-serif",o.fillText("LAYER 01 // FOREGROUND",64,96),o.font='600 32px "JetBrains Mono", monospace',o.fillStyle="#fcd34d",o.fillText("Z = +1.10m  •  APERTURE",64,956);else if(s==="mid")o.fillStyle="rgba(255, 255, 255, 0.88)",Pr(o,24,24,976,976,42),o.fill(),o.strokeStyle="#0f172a",o.lineWidth=6,Pr(o,40,40,944,944,30),o.stroke(),o.fillStyle="#f59e0b",Pr(o,76,82,290,58,29),o.fill(),o.fillStyle="#0f172a",o.font='800 28px "JetBrains Mono", monospace',o.fillText("MIDGROUND PLANE",98,121),o.fillStyle="#0f172a",o.font="800 84px Inter, sans-serif",o.fillText("PARALLAX",76,265),o.fillText("DEPTH",76,355),o.fillStyle="#475569",o.font="500 34px Inter, sans-serif",o.fillText("Camera passes between",76,442),o.fillText("distinct Z-layers.",76,488);else{o.fillStyle="#0f172a",Pr(o,20,20,984,984,44),o.fill(),o.strokeStyle="#fbbf24",o.lineWidth=8,Pr(o,44,44,936,936,30),o.stroke(),o.strokeStyle="rgba(251, 191, 36, 0.35)",o.lineWidth=4;for(let c=0;c<16;c++){const h=c/16*Math.PI*2;o.beginPath(),o.moveTo(1024/2+Math.cos(h)*110,1024/2+Math.sin(h)*110),o.lineTo(1024/2+Math.cos(h)*320,1024/2+Math.sin(h)*320),o.stroke()}o.fillStyle="#fbbf24",o.beginPath(),o.arc(1024/2,1024/2,92,0,Math.PI*2),o.fill(),o.fillStyle="#f8fafc",o.textAlign="center",o.font="800 58px Inter, sans-serif",o.fillText("FOCAL REVEAL",1024/2,165),o.font='600 32px "JetBrains Mono", monospace',o.fillStyle="#94a3b8",o.fillText("Z = -0.95m  •  SUBJECT",1024/2,916)}const l=new da(r);return l.colorSpace=wn,l.anisotropy=8,l}function Pr(s,e,t,r,o,l){s.beginPath(),s.moveTo(e+l,t),s.lineTo(e+r-l,t),s.quadraticCurveTo(e+r,t,e+r,t+l),s.lineTo(e+r,t+o-l),s.quadraticCurveTo(e+r,t+o,e+r-l,t+o),s.lineTo(e+l,t+o),s.quadraticCurveTo(e,t+o,e,t+o-l),s.lineTo(e,t+l),s.quadraticCurveTo(e,t,e+l,t),s.closePath()}async function iT(s,e,t="./hdris/meadow_2_1k.hdr"){const r=[],o=new xf(e);o.compileEquirectangularShader();const c=await new Qw().loadAsync(t);c.mapping=oc;const h=o.fromEquirectangular(c);s.environment=h.texture,s.environmentIntensity=1.15,s.background=c,s.backgroundBlurriness=.035,s.backgroundIntensity=1,r.push(c,h,o);const f=new Qy("#fff6e5",2.4);f.position.set(4.5,6.8,3.8),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=.5,f.shadow.camera.far=22,f.shadow.camera.left=-3.2,f.shadow.camera.right=3.2,f.shadow.camera.top=3.2,f.shadow.camera.bottom=-3.2,f.shadow.bias=-4e-4,f.shadow.normalBias=.02,s.add(f);const d=new Zy("#bae6fd","#4d7c0f",.42);s.add(d);const m=new Zn,{map:g,roughnessMap:x}=eT();r.push(g,x);const y=new Kn({map:g,roughnessMap:x,roughness:.42,metalness:.02}),M=new Kn({color:"#cbd5e1",roughness:.28,metalness:.72}),b=new Vy({opacity:.24});r.push(y,M,b);const S=new Of(5.5,48),_=new Et(S,b);_.rotation.x=-Math.PI/2,_.position.y=0,_.receiveShadow=!0,m.add(_),r.push(S);const P=new Si(1.72,.14,1.72),R=new Et(P,y);R.position.y=.07,R.castShadow=!0,R.receiveShadow=!0,m.add(R),r.push(P);const w=new Si(1.52,.035,1.52),O=new Et(w,M);O.position.y=.1575,O.castShadow=!0,O.receiveShadow=!0,m.add(O),r.push(w);const N=new Si(1.42,.5,1.42),I=new Et(N,y);I.position.y=.425,I.castShadow=!0,I.receiveShadow=!0,m.add(I),r.push(N);const D=new Bf,T=.78,E=.05;D.moveTo(-T+E,-T),D.lineTo(T-E,-T),D.quadraticCurveTo(T,-T,T,-T+E),D.lineTo(T,T-E),D.quadraticCurveTo(T,T,T-E,T),D.lineTo(-T+E,T),D.quadraticCurveTo(-T,T,-T,T-E),D.lineTo(-T,-T+E),D.quadraticCurveTo(-T,-T,-T+E,-T);const U=new Ir(D,{depth:.045,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:3});U.rotateX(-Math.PI/2);const Y=new Et(U,y);return Y.position.y=.663,Y.castShadow=!0,Y.receiveShadow=!0,m.add(Y),r.push(U),s.add(m),{pedestalGroup:m,pedestalTopY:.72,dispose:()=>{s.remove(m),s.remove(f),s.remove(d);for(const H of r)H.dispose()}}}function ua(s,e,t){const r=s/2,o=e/2,l=Math.min(t,r,o),c=new Bf;return c.moveTo(-r+l,-o),c.lineTo(r-l,-o),c.quadraticCurveTo(r,-o,r,-o+l),c.lineTo(r,o-l),c.quadraticCurveTo(r,o,r-l,o),c.lineTo(-r+l,o),c.quadraticCurveTo(-r,o,-r,o-l),c.lineTo(-r,-o+l),c.quadraticCurveTo(-r,-o,-r+l,-o),c}function Cg(s){const e=new Zn,t=[],r=new kf(.16,.16,.44,36),o=new Kn({color:"#fb7185",roughness:.25,metalness:.05}),l=new Et(r,o);l.position.set(-.34,s+.22,-.28),l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new Si(.28,.28,.28),h=new Kn({color:"#0284c7",roughness:.2,metalness:.15}),f=new Et(c,h);f.position.set(.32,s+.14,-.26),f.rotation.y=.55,f.castShadow=!0,f.receiveShadow=!0,e.add(f);const d=new va(.14,.045,24,48),m=new Kn({color:"#f59e0b",roughness:.18,metalness:.9}),g=new Et(d,m);g.position.set(.02,s+.18,-.32),g.castShadow=!0,e.add(g),t.push(r,o,c,h,d,m);const x=new Zn;x.position.set(0,s+.56,.05),e.add(x);const y=ua(1.26,.78,.08),M=new Ir(y,{depth:.055,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:4});M.center();const b=new _a({color:"#ffffff",transmission:.94,opacity:1,transparent:!0,roughness:.14,metalness:0,ior:1.48,thickness:.42,attenuationColor:new St("#dbeafe"),attenuationDistance:1.6,clearcoat:1,clearcoatRoughness:.08}),S=new Et(M,b);S.castShadow=!0,x.add(S);const _=nT(),P=new Ur(1.22,.76),R=new Lf({map:_,transparent:!0,depthWrite:!1}),w=new Et(P,R);w.position.z=.048,x.add(w);const O=new Zn;O.position.set(0,0,.16),x.add(O);const N=new ya(.24,48,32);N.scale(1,1,.28);const I=new _a({color:"#ffffff",transmission:.98,ior:1.56,thickness:.55,roughness:.02,clearcoat:1}),D=new Et(N,I);O.add(D);const T=new va(.245,.018,20,64),E=new Kn({color:"#e2e8f0",metalness:.92,roughness:.16}),U=new Et(T,E);return O.add(U),t.push(M,b,_,P,R,N,I,T,E),{group:e,update:(Y,H,j)=>{const Q=Y*Math.PI*2;x.position.y=s+.56+Math.sin(Q)*.045,x.rotation.y=Math.sin(Q)*.24,x.rotation.x=Math.cos(Q)*.06,O.position.x=Math.sin(Q)*.38,O.position.y=Math.cos(Q*2)*.07,g.rotation.y=Q,g.rotation.x=Math.sin(Q)*.35,l.rotation.y=Q*.5,j&&(H.position.set(Math.sin(Q)*.28,1.48+Math.cos(Q)*.05,3.45),H.lookAt(0,s+.42,0))},dispose:()=>{for(const Y of t)Y.dispose()}}}function rT(s){const e=new Zn,t=[],r=new Zn;r.position.set(0,s+.58,0),e.add(r);const o=new Kn({color:"#1e293b",roughness:.32,metalness:.78}),l=new Kn({color:"#38bdf8",roughness:.25,metalness:.4,emissive:"#0284c7",emissiveIntensity:.22});t.push(o,l);const c=new Si(.22,.025,.025),h=new Si(.025,.22,.025),f=new va(.66,.008,12,72);t.push(c,h,f);const d=[[-.52,.52,1,-1],[.52,.52,-1,-1],[-.52,-.52,1,1],[.52,-.52,-1,1]];for(const[P,R,w,O]of d){const N=new Et(c,o);N.position.set(P+w*.095,R,0);const I=new Et(h,o);I.position.set(P,R+O*.095,0),r.add(N,I)}const m=new Et(f,l);r.add(m);const g=new Hf(.42,6),x=g.attributes.position,y=new Float32Array(x.array.length);y.set(x.array);const M=new _a({color:"#f8fafc",metalness:1,roughness:.035,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.45}),b=new Et(g,M);b.position.set(0,s+.58,0),b.castShadow=!0,b.receiveShadow=!0,e.add(b);const S=new ya(.075,28,28),_=[];for(let P=0;P<4;P++){const R=new Et(S,M);R.castShadow=!0,e.add(R),_.push(R)}return t.push(g,M,S),{group:e,update:(P,R,w)=>{const O=P*Math.PI*2,N=.5-.5*Math.cos(O),I=.035+N*.145,D=x.array;for(let E=0;E<D.length;E+=3){const U=y[E],Y=y[E+1],H=y[E+2],j=Math.sin(U*6.5+O*2)*Math.cos(Y*5.8-O*2)*Math.sin(H*6.2+O),Q=Math.sin((U+Y-H)*9+O*3)*.35,$=1+(j+Q)*I*2.1;D[E]=U*$,D[E+1]=Y*$,D[E+2]=H*$}x.needsUpdate=!0,g.computeVertexNormals(),b.rotation.y=O*.5,b.position.y=s+.58+Math.sin(O*2)*.03;const T=1+N*.1;r.scale.setScalar(T),r.rotation.z=Math.sin(O)*.08,m.rotation.x=Math.sin(O)*.45;for(let E=0;E<_.length;E++){const U=O+E*Math.PI/2,Y=.24+N*.42;_[E].position.set(Math.cos(U)*Y,s+.58+Math.sin(U*2)*(.08+N*.22),Math.sin(U)*Y);const H=.45+N*.75;_[E].scale.setScalar(H)}w&&(R.position.set(Math.sin(O)*.65,1.55+Math.sin(O*2)*.06,3.35),R.lookAt(0,s+.48,0))},dispose:()=>{for(const P of t)P.dispose()}}}function sT(s){const e=new Zn,t=[],r=s+.56,o=Rh("front"),l=new Ur(1.42,1.42),c=new Kn({map:o,transparent:!0,alphaTest:.1,roughness:.45,side:ai}),h=new Et(l,c);h.position.set(0,r,.95),h.castShadow=!0,e.add(h);const f=Rh("mid"),d=new Ur(.68,.68),m=new Kn({map:f,transparent:!0,roughness:.35,side:ai}),g=new Et(d,m);g.position.set(-.56,r+.08,.08),g.rotation.y=.24,g.castShadow=!0,e.add(g);const x=ua(.46,.72,.06),y=new Ir(x,{depth:.03,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:2});y.center();const M=new _a({color:"#fbbf24",transmission:.75,roughness:.12,ior:1.45,thickness:.2}),b=new Et(y,M);b.position.set(.58,r-.04,-.05),b.rotation.y=-.26,b.castShadow=!0,e.add(b);const S=Rh("back"),_=new Ur(1.18,1.18),P=new Kn({map:S,transparent:!0,roughness:.4,side:ai}),R=new Et(_,P);R.position.set(0,r,-.88),R.castShadow=!0,e.add(R);const w=new Vf(.16,.052,128,24),O=new Kn({color:"#fbbf24",metalness:.94,roughness:.14}),N=new Et(w,O);return N.position.set(0,r,-.52),N.castShadow=!0,e.add(N),t.push(o,l,c,f,d,m,y,M,S,_,P,w,O),{group:e,update:(I,D,T)=>{const E=I*Math.PI*2,U=.5-.5*Math.cos(E);if(N.rotation.y=E,N.rotation.x=Math.sin(E)*.45,g.position.y=r+.08+Math.sin(E)*.06,b.position.y=r-.04-Math.sin(E)*.06,T){const Y=pf.lerp(3.85,.36,U),H=Math.sin(E)*.22*(1-U*.65),j=pf.lerp(1.48,r+.02,U);D.position.set(H,j,Y),D.lookAt(0,r,-.55)}},dispose:()=>{for(const I of t)I.dispose()}}}function oT(s){const e=new Zn,t=[],r=tT();t.push(r);const o=D=>{const T=new _a({color:D,roughness:.82,metalness:0,clearcoat:.08,clearcoatRoughness:.62,sheen:.45,sheenColor:new St("#fff7ed"),sheenRoughness:.72,bumpMap:r,bumpScale:.008});return t.push(T),T},l=o("#fb7185"),c=o("#38bdf8"),h=o("#fbbf24"),f=o("#34d399"),d=o("#fef3c7"),m=new Zn;m.position.set(0,s+.34,.06),e.add(m);const g=ua(1.12,.56,.28),x=new Ir(g,{depth:.2,bevelEnabled:!0,bevelThickness:.045,bevelSize:.045,bevelSegments:5});x.center();const y=new Et(x,d);y.castShadow=!0,y.receiveShadow=!0,m.add(y);const M=ua(.92,.38,.19),b=new Ir(M,{depth:.05,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3});b.center();const S=new Et(b,c);S.position.z=.11,S.receiveShadow=!0,m.add(S);const _=new ya(.19,36,36);_.scale(1,1,.78);const P=new Et(_,l);P.position.set(-.24,0,.18),P.castShadow=!0,m.add(P);const R=new Ff(.095,.18,12,24),w=new Et(R,h);w.position.set(-.46,s+.19,-.34),w.rotation.z=.5,w.castShadow=!0,w.receiveShadow=!0,e.add(w);const O=ua(.24,.24,.06),N=new Ir(O,{depth:.2,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:4});N.center();const I=new Et(N,f);return I.position.set(.46,s+.155,-.32),I.rotation.y=-.45,I.castShadow=!0,I.receiveShadow=!0,e.add(I),t.push(x,b,_,R,N),{group:e,update:(D,T,E)=>{const H=Math.floor(D*72)/72*Math.PI*2,j=Math.sin(H);P.position.x=j*.24;const Q=Math.abs(Math.cos(H));P.scale.set(1+Q*.14,1-Q*.1,.78),S.material=j>=0?f:c;const $=Math.abs(Math.sin(H*2));m.position.y=s+.34+$*.055,m.rotation.y=Math.sin(H)*.16,m.rotation.z=Math.cos(H*2)*.035,w.position.y=s+.2+Math.abs(Math.cos(H*2))*.12,w.rotation.y=H,I.position.y=s+.155+Math.abs(Math.sin(H*2+.7))*.1,I.rotation.y=-.45+Math.sin(H)*.35,E&&(T.position.set(.65+Math.sin(D*Math.PI*2)*.22,1.62,3.25),T.lookAt(0,s+.32,0))},dispose:()=>{for(const D of t)D.dispose()}}}function aT(s,e){switch(s){case"glassmorphic":return Cg(e);case"liquid-metal":return rT(e);case"camera-between-elements":return sT(e);case"claymation-toy-shader":return oT(e);default:return Cg(e)}}function Pg(s,e,t,r,o){const{episode:l,borderStyle:c,showBorder:h,showEducatorOverlay:f,showLogo:d}=o;s.clearRect(0,0,t,r);const m=e.width/e.height,g=t/r;let x=0,y=0,M=e.width,b=e.height;m>g?(M=e.height*g,x=(e.width-M)/2):(b=e.width/g,y=(e.height-b)/2),s.drawImage(e,x,y,M,b,0,0,t,r);const S=Math.min(t,r)/1080,_=Math.round(32*S);if(h){if(s.save(),s.strokeStyle=c.borderHex,s.lineWidth=Math.max(2,4*S),c.id==="camera"){const P=Math.round(64*S),R=[[_,_,1,1],[t-_,_,-1,1],[_,r-_,1,-1],[t-_,r-_,-1,-1]];for(const[w,O,N,I]of R)s.beginPath(),s.moveTo(w+N*P,O),s.lineTo(w,O),s.lineTo(w,O+I*P),s.stroke();s.globalAlpha=.25,s.lineWidth=Math.max(1,2*S),s.strokeRect(_,_,t-_*2,r-_*2)}else if(c.id==="tactile"){const P=Math.round(42*S);ia(s,_,_,t-_*2,r-_*2,P),s.stroke(),s.globalAlpha=.45,s.lineWidth=Math.max(1.5,2*S),ia(s,_+10*S,_+10*S,t-(_+10*S)*2,r-(_+10*S)*2,Math.max(16,P-10*S)),s.stroke()}else{const P=Math.round(18*S);ia(s,_,_,t-_*2,r-_*2,P),s.stroke()}s.restore()}if(f){const P=_+Math.round(28*S),R=_+Math.round(28*S);s.save();const w=`${c.badgePrefix} ${l.number} • ${c.label.toUpperCase()}`;s.font=`700 ${Math.round(22*S)}px "JetBrains Mono", monospace`;const N=s.measureText(w).width+38*S,I=44*S;s.fillStyle="rgba(15, 23, 42, 0.78)",ia(s,R,P,N,I,22*S),s.fill(),s.fillStyle=c.accentHex,s.beginPath(),s.arc(R+20*S,P+I/2,5.5*S,0,Math.PI*2),s.fill(),s.fillStyle="#f8fafc",s.textBaseline="middle",s.fillText(w,R+34*S,P+I/2+1*S),s.font=`800 ${Math.round(52*S)}px Inter, sans-serif`,s.shadowColor="rgba(15, 23, 42, 0.48)",s.shadowBlur=16*S,s.shadowOffsetY=3*S,s.fillStyle="#ffffff",s.textBaseline="top",s.fillText(`"${l.promptKeyword}"`,R,P+I+14*S),s.font=`600 ${Math.round(24*S)}px Inter, sans-serif`,s.fillStyle="rgba(241, 245, 249, 0.94)",s.fillText(l.title,R,P+I+74*S),s.restore()}if(d){s.save();const P="inimitable.dev";s.font=`700 ${Math.round(24*S)}px "JetBrains Mono", monospace`;const w=s.measureText(P).width+58*S,O=48*S,N=t-_-24*S-w,I=r-_-24*S-O;s.fillStyle="rgba(15, 23, 42, 0.82)",ia(s,N,I,w,O,14*S),s.fill(),s.strokeStyle="rgba(255, 255, 255, 0.22)",s.lineWidth=Math.max(1,1.5*S),s.stroke();const D=N+22*S,T=I+O/2;s.fillStyle=c.accentHex,s.beginPath(),s.moveTo(D,T-9*S),s.lineTo(D+9*S,T),s.lineTo(D,T+9*S),s.lineTo(D-9*S,T),s.closePath(),s.fill(),s.fillStyle="#f8fafc",s.textBaseline="middle",s.fillText(P,N+40*S,T+1*S),s.restore()}}function ia(s,e,t,r,o,l){s.beginPath(),s.moveTo(e+l,t),s.lineTo(e+r-l,t),s.quadraticCurveTo(e+r,t,e+r,t+l),s.lineTo(e+r,t+o-l),s.quadraticCurveTo(e+r,t+o,e+r-l,t+o),s.lineTo(e+l,t+o),s.quadraticCurveTo(e,t+o,e,t+o-l),s.lineTo(e,t+l),s.quadraticCurveTo(e,t,e+l,t),s.closePath()}function lT({episode:s,borderStyle:e,showBorder:t,showEducatorOverlay:r,showLogo:o}){return W.jsxs("div",{className:"pointer-events-none absolute inset-0 overflow-hidden select-none",children:[t&&e.id==="camera"&&W.jsxs("div",{className:"absolute inset-3",children:[W.jsx("div",{className:"absolute inset-0 border opacity-25",style:{borderColor:e.borderHex}}),W.jsx("span",{className:"absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2",style:{borderColor:e.borderHex}}),W.jsx("span",{className:"absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2",style:{borderColor:e.borderHex}}),W.jsx("span",{className:"absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2",style:{borderColor:e.borderHex}}),W.jsx("span",{className:"absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2",style:{borderColor:e.borderHex}})]}),t&&e.id==="tactile"&&W.jsx("div",{className:"absolute inset-3 rounded-[26px] border-2",style:{borderColor:e.borderHex},children:W.jsx("div",{className:"absolute inset-1.5 rounded-[20px] border opacity-45",style:{borderColor:e.borderHex}})}),t&&e.id!=="camera"&&e.id!=="tactile"&&W.jsx("div",{className:"absolute inset-3 rounded-xl border-2",style:{borderColor:e.borderHex}}),r&&W.jsxs("div",{className:"absolute left-6 right-6 top-6 flex flex-col items-start gap-2",children:[W.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full bg-slate-900/75 px-3 py-1 backdrop-blur-md ring-1 ring-white/15",children:[W.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:e.accentHex}}),W.jsxs("span",{className:"font-mono text-[11px] font-semibold tracking-wider text-slate-100",children:[e.badgePrefix," ",s.number," • ",e.label.toUpperCase()]})]}),W.jsxs("div",{className:"drop-shadow-[0_2px_10px_rgba(15,23,42,0.55)]",children:[W.jsxs("h2",{className:"text-xl font-extrabold tracking-tight text-white sm:text-2xl",children:["“",s.promptKeyword,"”"]}),W.jsx("p",{className:"text-xs font-semibold text-slate-100/95 sm:text-sm",children:s.title})]})]}),o&&W.jsxs("div",{className:"absolute bottom-5 right-5 flex items-center gap-2 rounded-lg bg-slate-900/80 px-2.5 py-1.5 backdrop-blur-md ring-1 ring-white/20",children:[W.jsx("span",{className:"h-2.5 w-2.5 rotate-45 rounded-[2px]",style:{backgroundColor:e.accentHex}}),W.jsx("span",{className:"font-mono text-xs font-bold tracking-tight text-slate-50",children:"inimitable.dev"})]})]})}const cT=mt.forwardRef(function({episode:e,aspectSpec:t,borderStyle:r,isPlaying:o,autoCamera:l,showBorder:c,showEducatorOverlay:h,showLogo:f,onProgressChange:d,onRecordingChange:m},g){const x=mt.useRef(null),y=mt.useRef(null),[M,b]=mt.useState(!1),[S,_]=mt.useState(null),P=mt.useRef(null),R=mt.useRef(null),w=mt.useRef(null),O=mt.useRef(null),N=mt.useRef(null),I=mt.useRef(null),D=mt.useRef({episode:e,aspectSpec:t,borderStyle:r,isPlaying:o,autoCamera:l,showBorder:c,showEducatorOverlay:h,showLogo:f,onProgressChange:d,onRecordingChange:m});D.current={episode:e,aspectSpec:t,borderStyle:r,isPlaying:o,autoCamera:l,showBorder:c,showEducatorOverlay:h,showLogo:f,onProgressChange:d,onRecordingChange:m};const T=mt.useRef(0),E=mt.useRef(null),U=mt.useRef({active:!1,recorder:null,exportCanvas:null,exportCtx:null,stopTimeoutId:null});return mt.useEffect(()=>{const Y=y.current;if(!Y)return;let H=!1;const j=new oy,Q=new oi(38,4/5,.1,60);Q.position.set(.15,1.52,3.65);const $=new kw({canvas:Y,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});$.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),$.toneMapping=Fg,$.toneMappingExposure=1.02,$.outputColorSpace=wn,$.shadowMap.enabled=!0,$.shadowMap.type=Ig;const se=new Bw(Q,Y);se.enableDamping=!0,se.dampingFactor=.08,se.target.set(0,1.1,0),se.minDistance=1.2,se.maxDistance=7.5,se.maxPolarAngle=Math.PI*.495,P.current=j,w.current=Q,R.current=$,O.current=se,iT(j,$).then(ne=>{if(H){ne.dispose();return}N.current=ne,b(!0)}).catch(ne=>{H||_(ne instanceof Error?ne.message:"Failed to load Poly Haven meadow HDRI.")});let G=0;const re=ne=>{var fe;G=requestAnimationFrame(re);const z=D.current;E.current===null&&(E.current=ne);const V=Math.min((ne-E.current)/1e3,.1);E.current=ne,z.isPlaying&&(T.current=(T.current+V/z.episode.durationSec)%1,(fe=z.onProgressChange)==null||fe.call(z,T.current));const ge=I.current;ge&&ge.update(T.current,Q,z.autoCamera),se.enabled=!z.autoCamera,z.autoCamera||se.update(),$.render(j,Q);const te=U.current;te.active&&te.exportCanvas&&te.exportCtx&&Pg(te.exportCtx,Y,te.exportCanvas.width,te.exportCanvas.height,{episode:z.episode,borderStyle:z.borderStyle,showBorder:z.showBorder,showEducatorOverlay:z.showEducatorOverlay,showLogo:z.showLogo})};return G=requestAnimationFrame(re),()=>{var ne,z;H=!0,cancelAnimationFrame(G),U.current.stopTimeoutId!==null&&window.clearTimeout(U.current.stopTimeoutId),U.current.recorder&&U.current.recorder.state!=="inactive"&&U.current.recorder.stop(),(ne=I.current)==null||ne.dispose(),(z=N.current)==null||z.dispose(),se.dispose(),$.dispose()}},[]),mt.useEffect(()=>{if(!M||!P.current||!N.current||!w.current)return;const Y=P.current,H=w.current,j=O.current;I.current&&(Y.remove(I.current.group),I.current.dispose(),I.current=null);const Q=aT(e.id,N.current.pedestalTopY);Y.add(Q.group),I.current=Q,T.current=0;const $=e.cameraDefaults.fov,se=t.width/t.height;H.fov=se<.7?$*1.32:se<.95?$*1.08:$,H.position.set(...e.cameraDefaults.position),H.updateProjectionMatrix(),j&&(j.target.set(...e.cameraDefaults.target),j.update())},[e,M,t]),mt.useEffect(()=>{const Y=x.current,H=R.current,j=w.current;if(!Y||!H||!j)return;const Q=()=>{const se=Y.getBoundingClientRect(),G=Math.max(1,Math.floor(se.width)),re=Math.max(1,Math.floor(se.height)),ne=G/re,z=D.current.episode.cameraDefaults.fov;H.setSize(G,re,!1),j.aspect=ne,j.fov=ne<.7?z*1.32:ne<.95?z*1.08:z,j.updateProjectionMatrix()};Q();const $=new ResizeObserver(Q);return $.observe(Y),()=>$.disconnect()},[t]),mt.useImperativeHandle(g,()=>({captureSnapshotPng:()=>{const Y=y.current;if(!Y)return;const H=D.current,j=document.createElement("canvas");j.width=H.aspectSpec.width,j.height=H.aspectSpec.height;const Q=j.getContext("2d");if(!Q)return;Pg(Q,Y,j.width,j.height,{episode:H.episode,borderStyle:H.borderStyle,showBorder:H.showBorder,showEducatorOverlay:H.showEducatorOverlay,showLogo:H.showLogo});const $=document.createElement("a");$.download=`promptfx-${H.episode.number}-${H.episode.id}-${H.aspectSpec.id.replace(":","x")}.png`,$.href=j.toDataURL("image/png"),$.click()},startWebmExport:()=>{var ne;if(!y.current||U.current.active)return;const H=D.current,j=document.createElement("canvas");j.width=H.aspectSpec.width,j.height=H.aspectSpec.height;const Q=j.getContext("2d");if(!Q)return;const $=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm",se=j.captureStream(60),G=new MediaRecorder(se,{mimeType:$,videoBitsPerSecond:12e6}),re=[];G.ondataavailable=z=>{z.data.size>0&&re.push(z.data)},G.onstop=()=>{var te;const z=new Blob(re,{type:$}),V=URL.createObjectURL(z),ge=document.createElement("a");ge.href=V,ge.download=`promptfx-${H.episode.number}-${H.episode.id}-${H.aspectSpec.id.replace(":","x")}.webm`,ge.click(),window.setTimeout(()=>URL.revokeObjectURL(V),4e3),U.current.active=!1,U.current.recorder=null,U.current.exportCanvas=null,U.current.exportCtx=null,(te=H.onRecordingChange)==null||te.call(H,!1)},T.current=0,U.current={active:!0,recorder:G,exportCanvas:j,exportCtx:Q,stopTimeoutId:null},(ne=H.onRecordingChange)==null||ne.call(H,!0),G.start(),U.current.stopTimeoutId=window.setTimeout(()=>{G.state!=="inactive"&&G.stop()},H.episode.durationSec*1e3+80)}})),W.jsx("div",{className:"flex h-full w-full items-center justify-center p-2 sm:p-4",children:W.jsxs("div",{ref:x,className:"relative max-h-full max-w-full overflow-hidden rounded-2xl bg-slate-900 shadow-2xl ring-1 ring-white/15 transition-all duration-300",style:{aspectRatio:`${t.width} / ${t.height}`,height:t.height>=t.width?"min(74vh, 760px)":"auto",width:t.width>t.height?"min(100%, 920px)":"auto"},children:[W.jsx("canvas",{ref:y,className:"block h-full w-full cursor-grab active:cursor-grabbing"}),W.jsx(lT,{episode:e,borderStyle:r,showBorder:c,showEducatorOverlay:h,showLogo:f}),!M&&!S&&W.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/85 backdrop-blur-sm",children:[W.jsx("div",{className:"h-7 w-7 animate-spin rounded-full border-2 border-sky-400 border-t-transparent"}),W.jsx("p",{className:"font-mono text-xs text-slate-300",children:"Loading Poly Haven meadow HDRI..."})]}),S&&W.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center gap-2 bg-rose-950/90 p-6 text-center",children:[W.jsx("p",{className:"text-sm font-semibold text-rose-200",children:"Stage Initialization Error"}),W.jsx("p",{className:"font-mono text-xs text-rose-300",children:S})]})]})})}),uT=["4:5","1:1","9:16","16:9"],Ch=12,hT=[{id:"all",label:"All Effects"},{id:"material",label:"Materials & Optics"},{id:"camera",label:"Camera & Space"},{id:"tactile",label:"Tactile & Toy Shader"}];function Lg(){const e=new URLSearchParams(window.location.search).get("fx");return e&&to.some(t=>t.id===e)?e:null}function fT(){const s=mt.useRef(null),[e,t]=mt.useState(Lg),[r,o]=mt.useState(""),[l,c]=mt.useState("all"),[h,f]=mt.useState(1),[d,m]=mt.useState("4:5"),[g,x]=mt.useState(!0),[y,M]=mt.useState(!0),[b,S]=mt.useState(!0),[_,P]=mt.useState(!0),[R,w]=mt.useState(!0),[O,N]=mt.useState(0),[I,D]=mt.useState(!1),[T,E]=mt.useState(!1),[U,Y]=mt.useState(!1);mt.useEffect(()=>{const V=()=>{t(Lg())};return window.addEventListener("popstate",V),()=>window.removeEventListener("popstate",V)},[]);const H=V=>{t(V),x(!0),M(!0);const ge=new URL(window.location.href);ge.searchParams.set("fx",V),window.history.pushState({},"",ge.toString())},j=()=>{t(null);const V=new URL(window.location.href);V.searchParams.delete("fx"),window.history.pushState({},"",V.toString())},Q=mt.useMemo(()=>{const V=r.trim().toLowerCase();return to.filter(ge=>l!=="all"&&ge.category!==l?!1:V?[ge.promptKeyword,ge.title,ge.summary,ge.designElement,...ge.tags,...ge.bestUseCases].join(" ").toLowerCase().includes(V):!0)},[r,l]),$=Math.max(1,Math.ceil(Q.length/Ch)),se=Math.min(h,$),G=Q.slice((se-1)*Ch,se*Ch),re=e!==null?to.find(V=>V.id===e)??to[0]:null,ne=async V=>{try{await navigator.clipboard.writeText(V),E(!0),window.setTimeout(()=>E(!1),1800)}catch{}},z=async V=>{try{const ge=new URL(window.location.href);ge.searchParams.set("fx",V),await navigator.clipboard.writeText(ge.toString()),Y(!0),window.setTimeout(()=>Y(!1),1800)}catch{}};return W.jsxs("div",{className:"flex min-h-screen flex-col bg-zinc-950 text-zinc-100",children:[W.jsx("header",{className:"sticky top-0 z-30 border-b border-white/10 bg-zinc-950/85 backdrop-blur-md",children:W.jsxs("div",{className:"mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3",children:[W.jsxs("div",{className:"flex items-center gap-3",children:[W.jsxs("a",{href:"../main.html",className:"flex items-center gap-2.5 text-white transition hover:opacity-90",children:[W.jsx("span",{className:"h-3 w-3 rotate-45 rounded-[3px] bg-gradient-to-br from-sky-400 to-amber-400"}),W.jsx("span",{className:"font-mono text-sm font-bold tracking-tight",children:"Inimitable Development"})]}),W.jsx("span",{className:"hidden text-zinc-600 sm:inline",children:"/"}),W.jsxs("button",{type:"button",onClick:j,className:"hidden items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/25 sm:inline-flex",children:[W.jsx(A_,{className:"h-3.5 w-3.5"}),"Aaron's VFX Palette"]})]}),W.jsxs("nav",{"aria-label":"Site Navigation",className:"flex flex-wrap items-center gap-1",children:[W.jsx("a",{href:"../main.html",className:"rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white",children:"Main"}),W.jsx("a",{href:"../blog.html",className:"rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white",children:"Blog"}),W.jsx("a",{href:"../feats.html",className:"rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white",children:"Feats"}),W.jsx("button",{type:"button",onClick:j,className:"rounded-lg bg-sky-500/15 px-2.5 py-1.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/30",children:"VFX Palette"}),W.jsx("a",{href:"../about.html",className:"rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white",children:"About"})]})]})}),!re&&W.jsxs("main",{className:"mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 px-4 py-8",children:[W.jsxs("section",{className:"flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-slate-900/90 p-6 sm:p-8 lg:flex-row lg:items-end",children:[W.jsxs("div",{className:"max-w-2xl",children:[W.jsx("div",{className:"inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/25",children:"Inimitable.dev • Visual Prompt Index"}),W.jsx("h1",{className:"mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl",children:"Aaron's VFX Palette"}),W.jsx("p",{className:"mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base",children:"An authoritative visual reference for AI prompts, shader styles, and camera motion. Every concept is staged in consistent sunlit meadow daylight on a marble pedestal—click any card to inspect it interactively in 3D, check mobile framing, explore use cases, or export a shareable loop."})]}),W.jsxs("div",{className:"w-full max-w-md",children:[W.jsx("label",{htmlFor:"vfx-search",className:"sr-only",children:"Search effects, prompts, or use cases"}),W.jsxs("div",{className:"relative",children:[W.jsx(T_,{className:"pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"}),W.jsx("input",{id:"vfx-search",type:"search",value:r,onChange:V=>{o(V.target.value),f(1)},placeholder:"Search effects, tags, or use cases (e.g. parallax, matte)...",className:"w-full rounded-xl border border-white/15 bg-zinc-950/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"})]})]})]}),W.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[W.jsx("div",{className:"flex flex-wrap items-center gap-2",children:hT.map(V=>{const ge=l===V.id;return W.jsx("button",{type:"button",onClick:()=>{c(V.id),f(1)},className:`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${ge?"bg-white text-zinc-950 shadow-sm":"bg-zinc-900 text-zinc-300 ring-1 ring-white/10 hover:bg-zinc-800"}`,children:V.label},V.id)})}),W.jsxs("span",{className:"font-mono text-xs text-zinc-400",children:["Showing ",G.length," of ",Q.length," concepts"]})]}),G.length>0?W.jsx("div",{className:"grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:G.map(V=>{const ge=os[V.category];return W.jsx("article",{className:"group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-zinc-900",children:W.jsxs("button",{type:"button",onClick:()=>H(V.id),className:"flex flex-1 flex-col text-left focus:outline-none",children:[W.jsx(C_,{episode:V}),W.jsxs("div",{className:"flex flex-1 flex-col gap-2 p-4",children:[W.jsxs("div",{className:"flex items-center justify-between gap-2",children:[W.jsx("span",{className:"font-mono text-[10px] font-semibold uppercase tracking-wider",style:{color:ge.accentHex},children:ge.label}),W.jsxs("span",{className:"font-mono text-[10px] text-zinc-500",children:[V.durationSec,"s 3D"]})]}),W.jsxs("h2",{className:"text-base font-bold tracking-tight text-white group-hover:text-sky-300",children:["“",V.promptKeyword,"”"]}),W.jsx("p",{className:"line-clamp-2 text-xs leading-relaxed text-zinc-400",children:V.summary}),W.jsx("div",{className:"mt-auto flex flex-wrap gap-1.5 pt-2",children:V.tags.slice(0,3).map(te=>W.jsx("span",{className:"rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300",children:te},te))})]})]})},V.id)})}):W.jsxs("div",{className:"rounded-2xl border border-white/10 bg-zinc-900/40 p-12 text-center",children:[W.jsxs("p",{className:"text-sm font-semibold text-zinc-200",children:["No VFX concepts matched “",r,"”."]}),W.jsx("button",{type:"button",onClick:()=>{o(""),c("all")},className:"mt-3 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15",children:"Clear filters"})]}),W.jsxs("div",{className:"mt-auto flex items-center justify-between border-t border-white/10 pt-4",children:[W.jsxs("span",{className:"font-mono text-xs text-zinc-500",children:["Page ",se," of ",$]}),W.jsxs("div",{className:"flex items-center gap-2",children:[W.jsxs("button",{type:"button",disabled:se<=1,onClick:()=>f(V=>Math.max(1,V-1)),className:"inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 ring-1 ring-white/10 disabled:opacity-40",children:[W.jsx(m_,{className:"h-3.5 w-3.5"}),"Prev"]}),W.jsxs("button",{type:"button",disabled:se>=$,onClick:()=>f(V=>Math.min($,V+1)),className:"inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 ring-1 ring-white/10 disabled:opacity-40",children:["Next",W.jsx(g_,{className:"h-3.5 w-3.5"})]})]})]})]}),re&&W.jsxs(W.Fragment,{children:[W.jsx("div",{className:"border-b border-white/10 bg-zinc-900/70",children:W.jsxs("div",{className:"mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5",children:[W.jsxs("div",{className:"flex items-center gap-2",children:[W.jsxs("button",{type:"button",onClick:j,className:"inline-flex items-center gap-1.5 rounded-xl bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-zinc-700",children:[W.jsx(d_,{className:"h-3.5 w-3.5"}),"All Effects"]}),W.jsx("button",{type:"button",onClick:()=>z(re.id),className:"inline-flex items-center gap-1.5 rounded-xl bg-zinc-950/60 px-3 py-1.5 text-xs font-medium text-zinc-200 ring-1 ring-white/10 transition hover:bg-zinc-800",title:"Copy direct link for Twitter / X posts",children:U?W.jsxs(W.Fragment,{children:[W.jsx(Em,{className:"h-3.5 w-3.5 text-emerald-400"}),"Link Copied"]}):W.jsxs(W.Fragment,{children:[W.jsx(b_,{className:"h-3.5 w-3.5"}),"Share Link"]})})]}),W.jsxs("div",{className:"flex items-center gap-1 rounded-xl bg-zinc-950 p-1 ring-1 ring-white/10",children:[W.jsx("span",{className:"hidden px-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400 sm:inline",children:"Preview"}),uT.map(V=>{const ge=d===V;return W.jsx("button",{type:"button",onClick:()=>m(V),title:Jo[V].platformHint,className:`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${ge?"bg-white text-zinc-950 shadow-sm":"text-zinc-400 hover:bg-white/5 hover:text-zinc-200"}`,children:V==="9:16"?"9:16 Mobile":V},V)})]}),W.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[W.jsx("button",{type:"button",onClick:()=>x(V=>!V),className:"inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 ring-1 ring-white/10 transition hover:bg-zinc-800",children:g?W.jsxs(W.Fragment,{children:[W.jsx(E_,{className:"h-3.5 w-3.5"}),"Pause"]}):W.jsxs(W.Fragment,{children:[W.jsx(w_,{className:"h-3.5 w-3.5"}),"Play"]})}),W.jsxs("button",{type:"button",onClick:()=>M(V=>!V),className:`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium ring-1 transition ${y?"bg-amber-500/15 text-amber-300 ring-amber-400/30":"bg-sky-500/15 text-sky-300 ring-sky-400/30"}`,title:"Switch between loop camera and free 3D angle inspection",children:[W.jsx(p_,{className:"h-3.5 w-3.5"}),y?"Auto Cam":"Free Angle"]}),W.jsxs("button",{type:"button",onClick:()=>{var V;return(V=s.current)==null?void 0:V.captureSnapshotPng()},className:"inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 ring-1 ring-white/10 transition hover:bg-zinc-800",children:[W.jsx(__,{className:"h-3.5 w-3.5"}),"PNG"]}),W.jsxs("button",{type:"button",disabled:I,onClick:()=>{var V;x(!0),M(!0),(V=s.current)==null||V.startWebmExport()},className:`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${I?"cursor-wait bg-rose-500 text-white":"bg-sky-400 text-zinc-950 hover:bg-sky-300"}`,children:[W.jsx(R_,{className:"h-3.5 w-3.5"}),I?`Recording ${re.durationSec}s...`:`Export Loop (${re.durationSec}s WebM)`]})]})]})}),W.jsxs("main",{className:"mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-4 p-4 lg:grid-cols-[290px_1fr_360px]",children:[W.jsxs("aside",{className:"flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/50 p-3.5",children:[W.jsxs("div",{className:"flex items-center justify-between px-1",children:[W.jsx("h2",{className:"font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400",children:"Switch Concept"}),W.jsxs("span",{className:"font-mono text-[11px] text-zinc-500",children:[to.length," demos"]})]}),W.jsx("div",{className:"flex flex-col gap-2",children:to.map(V=>{const ge=V.id===re.id,te=os[V.category];return W.jsxs("button",{type:"button",onClick:()=>H(V.id),className:`flex flex-col gap-1 rounded-xl border p-2.5 text-left transition ${ge?"border-white/25 bg-zinc-800/90 shadow-md":"border-white/5 bg-zinc-900/60 hover:border-white/15 hover:bg-zinc-800/40"}`,children:[W.jsxs("div",{className:"flex items-center justify-between gap-2",children:[W.jsxs("span",{className:"inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300",children:[W.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:te.accentHex}}),te.badgePrefix," ",V.number]}),W.jsxs("span",{className:"font-mono text-[10px] text-zinc-500",children:[V.durationSec,"s"]})]}),W.jsxs("div",{className:"text-sm font-bold text-white",children:["“",V.promptKeyword,"”"]}),W.jsx("div",{className:"text-[11px] text-zinc-400",children:V.title})]},V.id)})}),W.jsxs("div",{className:"mt-auto border-t border-white/10 pt-3",children:[W.jsx("p",{className:"mb-2 px-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400",children:"Brand & Frame Layers"}),W.jsxs("div",{className:"grid grid-cols-1 gap-1.5",children:[W.jsxs("label",{className:"flex cursor-pointer items-center justify-between rounded-lg bg-zinc-900/80 px-2.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800/80",children:[W.jsxs("span",{className:"inline-flex items-center gap-2",children:[W.jsx(S_,{className:"h-3.5 w-3.5 text-zinc-400"}),"Category Border"]}),W.jsx("input",{type:"checkbox",checked:b,onChange:V=>S(V.target.checked),className:"h-4 w-4 accent-sky-400"})]}),W.jsxs("label",{className:"flex cursor-pointer items-center justify-between rounded-lg bg-zinc-900/80 px-2.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800/80",children:[W.jsxs("span",{className:"inline-flex items-center gap-2",children:[W.jsx(x_,{className:"h-3.5 w-3.5 text-zinc-400"}),"Prompt Header Overlay"]}),W.jsx("input",{type:"checkbox",checked:_,onChange:V=>P(V.target.checked),className:"h-4 w-4 accent-sky-400"})]}),W.jsxs("label",{className:"flex cursor-pointer items-center justify-between rounded-lg bg-zinc-900/80 px-2.5 py-2 text-xs text-zinc-300 hover:bg-zinc-800/80",children:[W.jsxs("span",{className:"inline-flex items-center gap-2",children:[W.jsx(y_,{className:"h-3.5 w-3.5 text-zinc-400"}),"Bottom-Right Logo"]}),W.jsx("input",{type:"checkbox",checked:R,onChange:V=>w(V.target.checked),className:"h-4 w-4 accent-sky-400"})]})]})]})]}),W.jsxs("section",{className:"studio-grid-bg relative flex flex-col items-center justify-between rounded-2xl border border-white/10 bg-zinc-900/35",children:[W.jsxs("div",{className:"flex w-full items-center justify-between border-b border-white/5 px-4 py-2 text-[11px] text-zinc-400",children:[W.jsxs("span",{className:"font-mono",children:[Jo[d].width," × ",Jo[d].height," (",Jo[d].platformHint,")"]}),W.jsx("span",{className:"font-mono",children:y?"Choreographed Loop":"Drag to Inspect Angles • Scroll to Zoom"})]}),W.jsx("div",{className:"flex w-full flex-1 items-center justify-center",children:W.jsx(cT,{ref:s,episode:re,aspectSpec:Jo[d],borderStyle:os[re.category],isPlaying:g,autoCamera:y,showBorder:b,showEducatorOverlay:_,showLogo:R,onProgressChange:N,onRecordingChange:D})}),W.jsxs("div",{className:"flex w-full items-center gap-3 border-t border-white/5 px-4 py-2.5",children:[W.jsx("span",{className:"font-mono text-[10px] text-zinc-400",children:"LOOP"}),W.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800",children:W.jsx("div",{className:"h-full rounded-full transition-none",style:{width:`${Math.round(O*100)}%`,backgroundColor:os[re.category].accentHex}})}),W.jsxs("span",{className:"w-10 text-right font-mono text-[10px] text-zinc-400",children:[Math.round(O*100),"%"]})]})]}),W.jsxs("aside",{className:"flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/50 p-4",children:[W.jsxs("div",{children:[W.jsx("span",{className:"inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-950",style:{backgroundColor:os[re.category].accentHex},children:os[re.category].label}),W.jsxs("h2",{className:"mt-2 text-lg font-bold text-white",children:["“",re.promptKeyword,"”"]}),W.jsx("p",{className:"text-xs text-zinc-400",children:re.designElement})]}),W.jsxs("div",{className:"rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3",children:[W.jsxs("p",{className:"inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300",children:[W.jsx(M_,{className:"h-3.5 w-3.5"}),"Good Situations to Use This"]}),W.jsx("ul",{className:"mt-2 space-y-1.5 text-xs leading-relaxed text-emerald-50/90",children:re.bestUseCases.map(V=>W.jsxs("li",{className:"flex gap-2",children:[W.jsx("span",{className:"text-emerald-400",children:"•"}),W.jsx("span",{children:V})]},V))})]}),W.jsxs("div",{className:"rounded-xl border border-white/10 bg-zinc-950/60 p-3",children:[W.jsx("p",{className:"font-mono text-[10px] uppercase tracking-wider text-zinc-400",children:"Why It's Clever"}),W.jsx("p",{className:"mt-1 text-xs leading-relaxed text-zinc-200",children:re.cleverHook})]}),W.jsxs("div",{className:"rounded-xl border border-white/10 bg-zinc-950/60 p-3",children:[W.jsxs("div",{className:"flex items-center justify-between gap-2",children:[W.jsx("p",{className:"font-mono text-[10px] uppercase tracking-wider text-zinc-400",children:"AI Prompt Formula"}),W.jsx("button",{type:"button",onClick:()=>ne(re.aiPromptFormula),className:"inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-300 hover:bg-white/10",children:T?W.jsxs(W.Fragment,{children:[W.jsx(Em,{className:"h-3 w-3 text-emerald-400"}),"Copied"]}):W.jsxs(W.Fragment,{children:[W.jsx(v_,{className:"h-3 w-3"}),"Copy"]})})]}),W.jsx("p",{className:"mt-1.5 font-mono text-[11px] leading-relaxed text-sky-200",children:re.aiPromptFormula})]}),W.jsxs("div",{className:"rounded-xl border border-amber-400/20 bg-amber-500/10 p-3",children:[W.jsx("p",{className:"font-mono text-[10px] uppercase tracking-wider text-amber-300",children:"Educational Tip"}),W.jsx("p",{className:"mt-1 text-xs leading-relaxed text-amber-100/90",children:re.proTip})]}),W.jsxs("div",{className:"mt-auto border-t border-white/10 pt-3 text-[11px] leading-relaxed text-zinc-500",children:["HDRI:"," ",W.jsx("a",{href:"https://polyhaven.com/a/meadow_2",target:"_blank",rel:"noreferrer",className:"text-zinc-300 underline decoration-zinc-600 underline-offset-2 hover:text-white",children:"Meadow 2 (Poly Haven CC0)"}),". Direct link:"," ",W.jsxs("code",{className:"text-zinc-300",children:["?fx=",re.id]})]})]})]})]})]})}c_.createRoot(document.getElementById("root")).render(W.jsx(mt.StrictMode,{children:W.jsx(fT,{})}));
