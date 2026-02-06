(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function s(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=s(n);fetch(n.href,i)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ge=globalThis,Ke=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Xe=Symbol(),rt=new WeakMap;let Pt=class{constructor(e,s,r){if(this._$cssResult$=!0,r!==Xe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Ke&&e===void 0){const r=s!==void 0&&s.length===1;r&&(e=rt.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&rt.set(s,e))}return e}toString(){return this.cssText}};const Lt=t=>new Pt(typeof t=="string"?t:t+"",void 0,Xe),b=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((r,n,i)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[i+1],t[0]);return new Pt(s,t,Xe)},Ut=(t,e)=>{if(Ke)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const r=document.createElement("style"),n=ge.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=s.cssText,t.appendChild(r)}},nt=Ke?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const r of e.cssRules)s+=r.cssText;return Lt(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ht,defineProperty:Vt,getOwnPropertyDescriptor:Yt,getOwnPropertyNames:qt,getOwnPropertySymbols:Gt,getPrototypeOf:Kt}=Object,F=globalThis,it=F.trustedTypes,Xt=it?it.emptyScript:"",Oe=F.reactiveElementPolyfillSupport,re=(t,e)=>t,be={toAttribute(t,e){switch(e){case Boolean:t=t?Xt:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},Qe=(t,e)=>!Ht(t,e),at={attribute:!0,type:String,converter:be,reflect:!1,useDefault:!1,hasChanged:Qe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),F.litPropertyMetadata??(F.litPropertyMetadata=new WeakMap);let G=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=at){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const r=Symbol(),n=this.getPropertyDescriptor(e,r,s);n!==void 0&&Vt(this.prototype,e,n)}}static getPropertyDescriptor(e,s,r){const{get:n,set:i}=Yt(this.prototype,e)??{get(){return this[s]},set(a){this[s]=a}};return{get:n,set(a){const o=n==null?void 0:n.call(this);i==null||i.call(this,a),this.requestUpdate(e,o,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??at}static _$Ei(){if(this.hasOwnProperty(re("elementProperties")))return;const e=Kt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(re("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(re("properties"))){const s=this.properties,r=[...qt(s),...Gt(s)];for(const n of r)this.createProperty(n,s[n])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[r,n]of s)this.elementProperties.set(r,n)}this._$Eh=new Map;for(const[s,r]of this.elementProperties){const n=this._$Eu(s,r);n!==void 0&&this._$Eh.set(n,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const n of r)s.unshift(nt(n))}else e!==void 0&&s.push(nt(e));return s}static _$Eu(e,s){const r=s.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(s=>s(this))}addController(e){var s;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((s=e.hostConnected)==null||s.call(e))}removeController(e){var s;(s=this._$EO)==null||s.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const r of s.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ut(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(s=>{var r;return(r=s.hostConnected)==null?void 0:r.call(s)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(s=>{var r;return(r=s.hostDisconnected)==null?void 0:r.call(s)})}attributeChangedCallback(e,s,r){this._$AK(e,r)}_$ET(e,s){var i;const r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){const a=(((i=r.converter)==null?void 0:i.toAttribute)!==void 0?r.converter:be).toAttribute(s,r.type);this._$Em=e,a==null?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,s){var i,a;const r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const o=r.getPropertyOptions(n),c=typeof o.converter=="function"?{fromAttribute:o.converter}:((i=o.converter)==null?void 0:i.fromAttribute)!==void 0?o.converter:be;this._$Em=n;const u=c.fromAttribute(s,o.type);this[n]=u??((a=this._$Ej)==null?void 0:a.get(n))??u,this._$Em=null}}requestUpdate(e,s,r,n=!1,i){var a;if(e!==void 0){const o=this.constructor;if(n===!1&&(i=this[e]),r??(r=o.getPropertyOptions(e)),!((r.hasChanged??Qe)(i,s)||r.useDefault&&r.reflect&&i===((a=this._$Ej)==null?void 0:a.get(e))&&!this.hasAttribute(o._$Eu(e,r))))return;this.C(e,s,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:r,reflect:n,wrapped:i},a){r&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,a??s??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(s=void 0),this._$AL.set(e,s)),n===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var r;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,a]of n){const{wrapped:o}=a,c=this[i];o!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,a,c)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),(r=this._$EO)==null||r.forEach(n=>{var i;return(i=n.hostUpdate)==null?void 0:i.call(n)}),this.update(s)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(s)}willUpdate(e){}_$AE(e){var s;(s=this._$EO)==null||s.forEach(r=>{var n;return(n=r.hostUpdated)==null?void 0:n.call(r)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(s=>this._$ET(s,this[s]))),this._$EM()}updated(e){}firstUpdated(e){}};G.elementStyles=[],G.shadowRootOptions={mode:"open"},G[re("elementProperties")]=new Map,G[re("finalized")]=new Map,Oe==null||Oe({ReactiveElement:G}),(F.reactiveElementVersions??(F.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ne=globalThis,ot=t=>t,ye=ne.trustedTypes,ct=ye?ye.createPolicy("lit-html",{createHTML:t=>t}):void 0,St="$lit$",B=`lit$${Math.random().toFixed(9).slice(2)}$`,Ct="?"+B,Qt=`<${Ct}>`,H=document,ae=()=>H.createComment(""),oe=t=>t===null||typeof t!="object"&&typeof t!="function",Je=Array.isArray,Jt=t=>Je(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",Ee=`[ 	
\f\r]`,ee=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lt=/-->/g,dt=/>/g,z=RegExp(`>|${Ee}(?:([^\\s"'>=/]+)(${Ee}*=${Ee}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ut=/'/g,ht=/"/g,Mt=/^(?:script|style|textarea|title)$/i,Dt=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),l=Dt(1),g=Dt(2),X=Symbol.for("lit-noChange"),_=Symbol.for("lit-nothing"),pt=new WeakMap,L=H.createTreeWalker(H,129);function Ot(t,e){if(!Je(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ct!==void 0?ct.createHTML(e):e}const Zt=(t,e)=>{const s=t.length-1,r=[];let n,i=e===2?"<svg>":e===3?"<math>":"",a=ee;for(let o=0;o<s;o++){const c=t[o];let u,p,d=-1,$=0;for(;$<c.length&&(a.lastIndex=$,p=a.exec(c),p!==null);)$=a.lastIndex,a===ee?p[1]==="!--"?a=lt:p[1]!==void 0?a=dt:p[2]!==void 0?(Mt.test(p[2])&&(n=RegExp("</"+p[2],"g")),a=z):p[3]!==void 0&&(a=z):a===z?p[0]===">"?(a=n??ee,d=-1):p[1]===void 0?d=-2:(d=a.lastIndex-p[2].length,u=p[1],a=p[3]===void 0?z:p[3]==='"'?ht:ut):a===ht||a===ut?a=z:a===lt||a===dt?a=ee:(a=z,n=void 0);const S=a===z&&t[o+1].startsWith("/>")?" ":"";i+=a===ee?c+Qt:d>=0?(r.push(u),c.slice(0,d)+St+c.slice(d)+B+S):c+B+(d===-2?o:S)}return[Ot(t,i+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class ce{constructor({strings:e,_$litType$:s},r){let n;this.parts=[];let i=0,a=0;const o=e.length-1,c=this.parts,[u,p]=Zt(e,s);if(this.el=ce.createElement(u,r),L.currentNode=this.el.content,s===2||s===3){const d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(n=L.nextNode())!==null&&c.length<o;){if(n.nodeType===1){if(n.hasAttributes())for(const d of n.getAttributeNames())if(d.endsWith(St)){const $=p[a++],S=n.getAttribute(d).split(B),k=/([.?@])?(.*)/.exec($);c.push({type:1,index:i,name:k[2],strings:S,ctor:k[1]==="."?ts:k[1]==="?"?ss:k[1]==="@"?rs:Pe}),n.removeAttribute(d)}else d.startsWith(B)&&(c.push({type:6,index:i}),n.removeAttribute(d));if(Mt.test(n.tagName)){const d=n.textContent.split(B),$=d.length-1;if($>0){n.textContent=ye?ye.emptyScript:"";for(let S=0;S<$;S++)n.append(d[S],ae()),L.nextNode(),c.push({type:2,index:++i});n.append(d[$],ae())}}}else if(n.nodeType===8)if(n.data===Ct)c.push({type:2,index:i});else{let d=-1;for(;(d=n.data.indexOf(B,d+1))!==-1;)c.push({type:7,index:i}),d+=B.length-1}i++}}static createElement(e,s){const r=H.createElement("template");return r.innerHTML=e,r}}function Q(t,e,s=t,r){var a,o;if(e===X)return e;let n=r!==void 0?(a=s._$Co)==null?void 0:a[r]:s._$Cl;const i=oe(e)?void 0:e._$litDirective$;return(n==null?void 0:n.constructor)!==i&&((o=n==null?void 0:n._$AO)==null||o.call(n,!1),i===void 0?n=void 0:(n=new i(t),n._$AT(t,s,r)),r!==void 0?(s._$Co??(s._$Co=[]))[r]=n:s._$Cl=n),n!==void 0&&(e=Q(t,n._$AS(t,e.values),n,r)),e}class es{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:r}=this._$AD,n=((e==null?void 0:e.creationScope)??H).importNode(s,!0);L.currentNode=n;let i=L.nextNode(),a=0,o=0,c=r[0];for(;c!==void 0;){if(a===c.index){let u;c.type===2?u=new pe(i,i.nextSibling,this,e):c.type===1?u=new c.ctor(i,c.name,c.strings,this,e):c.type===6&&(u=new ns(i,this,e)),this._$AV.push(u),c=r[++o]}a!==(c==null?void 0:c.index)&&(i=L.nextNode(),a++)}return L.currentNode=H,n}p(e){let s=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,s),s+=r.strings.length-2):r._$AI(e[s])),s++}}class pe{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,s,r,n){this.type=2,this._$AH=_,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=r,this.options=n,this._$Cv=(n==null?void 0:n.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=Q(this,e,s),oe(e)?e===_||e==null||e===""?(this._$AH!==_&&this._$AR(),this._$AH=_):e!==this._$AH&&e!==X&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Jt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==_&&oe(this._$AH)?this._$AA.nextSibling.data=e:this.T(H.createTextNode(e)),this._$AH=e}$(e){var i;const{values:s,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=ce.createElement(Ot(r.h,r.h[0]),this.options)),r);if(((i=this._$AH)==null?void 0:i._$AD)===n)this._$AH.p(s);else{const a=new es(n,this),o=a.u(this.options);a.p(s),this.T(o),this._$AH=a}}_$AC(e){let s=pt.get(e.strings);return s===void 0&&pt.set(e.strings,s=new ce(e)),s}k(e){Je(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let r,n=0;for(const i of e)n===s.length?s.push(r=new pe(this.O(ae()),this.O(ae()),this,this.options)):r=s[n],r._$AI(i),n++;n<s.length&&(this._$AR(r&&r._$AB.nextSibling,n),s.length=n)}_$AR(e=this._$AA.nextSibling,s){var r;for((r=this._$AP)==null?void 0:r.call(this,!1,!0,s);e!==this._$AB;){const n=ot(e).nextSibling;ot(e).remove(),e=n}}setConnected(e){var s;this._$AM===void 0&&(this._$Cv=e,(s=this._$AP)==null||s.call(this,e))}}class Pe{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,r,n,i){this.type=1,this._$AH=_,this._$AN=void 0,this.element=e,this.name=s,this._$AM=n,this.options=i,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=_}_$AI(e,s=this,r,n){const i=this.strings;let a=!1;if(i===void 0)e=Q(this,e,s,0),a=!oe(e)||e!==this._$AH&&e!==X,a&&(this._$AH=e);else{const o=e;let c,u;for(e=i[0],c=0;c<i.length-1;c++)u=Q(this,o[r+c],s,c),u===X&&(u=this._$AH[c]),a||(a=!oe(u)||u!==this._$AH[c]),u===_?e=_:e!==_&&(e+=(u??"")+i[c+1]),this._$AH[c]=u}a&&!n&&this.j(e)}j(e){e===_?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ts extends Pe{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===_?void 0:e}}class ss extends Pe{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==_)}}class rs extends Pe{constructor(e,s,r,n,i){super(e,s,r,n,i),this.type=5}_$AI(e,s=this){if((e=Q(this,e,s,0)??_)===X)return;const r=this._$AH,n=e===_&&r!==_||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==_&&(r===_||n);n&&this.element.removeEventListener(this.name,this,r),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var s;typeof this._$AH=="function"?this._$AH.call(((s=this.options)==null?void 0:s.host)??this.element,e):this._$AH.handleEvent(e)}}class ns{constructor(e,s,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const Ae=ne.litHtmlPolyfillSupport;Ae==null||Ae(ce,pe),(ne.litHtmlVersions??(ne.litHtmlVersions=[])).push("3.3.2");const is=(t,e,s)=>{const r=(s==null?void 0:s.renderBefore)??e;let n=r._$litPart$;if(n===void 0){const i=(s==null?void 0:s.renderBefore)??null;r._$litPart$=n=new pe(e.insertBefore(ae(),i),i,void 0,s??{})}return n._$AI(t),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const U=globalThis;class v extends G{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var s;const e=super.createRenderRoot();return(s=this.renderOptions).renderBefore??(s.renderBefore=e.firstChild),e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=is(s,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return X}}var _t;v._$litElement$=!0,v.finalized=!0,(_t=U.litElementHydrateSupport)==null||_t.call(U,{LitElement:v});const Te=U.litElementPolyfillSupport;Te==null||Te({LitElement:v});(U.litElementVersions??(U.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const y=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const as={attribute:!0,type:String,converter:be,reflect:!1,hasChanged:Qe},os=(t=as,e,s)=>{const{kind:r,metadata:n}=s;let i=globalThis.litPropertyMetadata.get(n);if(i===void 0&&globalThis.litPropertyMetadata.set(n,i=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(s.name,t),r==="accessor"){const{name:a}=s;return{set(o){const c=e.get.call(this);e.set.call(this,o),this.requestUpdate(a,c,t,!0,o)},init(o){return o!==void 0&&this.C(a,void 0,t,o),o}}}if(r==="setter"){const{name:a}=s;return function(o){const c=this[a];e.call(this,o),this.requestUpdate(a,c,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function h(t){return(e,s)=>typeof s=="object"?os(t,e,s):((r,n,i)=>{const a=n.hasOwnProperty(i);return n.constructor.createProperty(i,r),a?Object.getOwnPropertyDescriptor(n,i):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Se(t){return h({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Et=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function cs(t,e){return(s,r,n)=>{const i=a=>{var o;return((o=a.renderRoot)==null?void 0:o.querySelector(t))??null};return Et(s,r,{get(){return i(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ls;function ds(t){return(e,s)=>Et(e,s,{get(){return(this.renderRoot??ls??(ls=document.createDocumentFragment())).querySelectorAll(t)}})}const w=b`
  :host {
    /* Primary */
    --mv-primary: #007AB4;
    --mv-primary-light: #E7F7FF;
    --mv-primary-disabled: #99CAE1;
    --mv-primary-placeholder: #66AFD2;
    --mv-primary-secondary: #3395C3;

    /* Text */
    --mv-foreground: #262B2D;
    --mv-muted-foreground: #525B5E;
    --mv-placeholder: #8F989B;

    /* Surface & Background */
    --mv-background: #F8FAFB;
    --mv-surface: #FFFFFF;
    --mv-muted: #F0F4F5;
    --mv-accent: #E7F7FF;

    /* Feedback */
    --mv-destructive: #EF4444;
    --mv-success: #16A34A;
    --mv-success-light: #DCFCE7;
    --mv-warning: #F59E0B;
    --mv-warning-light: #FEF3C7;

    /* Borders */
    --mv-border: #CBD5D8;
    --mv-border-light: #E8EDEF;

    /* Gradient */
    --mv-gradient-start: #007AB4;
    --mv-gradient-end: #00A3D9;

    /* Radii */
    --mv-radius-sm: 8px;
    --mv-radius-md: 12px;
    --mv-radius-lg: 14px;
    --mv-radius-xl: 16px;

    /* Shadows */
    --mv-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --mv-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --mv-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

    /* Font */
    --mv-font: 'Nunito', system-ui, sans-serif;

    /* Spacing */
    --mv-space-xs: 4px;
    --mv-space-sm: 8px;
    --mv-space-md: 12px;
    --mv-space-lg: 16px;
    --mv-space-xl: 20px;
    --mv-space-2xl: 24px;

    font-family: var(--mv-font);
    color: var(--mv-foreground);
  }
`,mt={phone:"",isExistingUser:null,otp:"",selectedPetId:null,existingUser:null,newPetSpecies:null,newPetName:"",selectedReasons:[],selectedClinicId:null,selectedDate:new Date,selectedVetId:null,selectedTimeSlotId:null,currentScreen:"patient"};class us extends EventTarget{constructor(){super(...arguments),this._state={...mt}}get state(){return this._state}update(e){this._state={...this._state,...e},this.dispatchEvent(new Event("store-change"))}setPhone(e){this.update({phone:e})}setIsExistingUser(e){this.update({isExistingUser:e})}setOtp(e){this.update({otp:e})}setSelectedPetId(e){this.update({selectedPetId:e})}setExistingUser(e){this.update({existingUser:e})}setNewPetSpecies(e){this.update({newPetSpecies:e})}setNewPetName(e){this.update({newPetName:e})}toggleReason(e){const s=this._state.selectedReasons,r=s.includes(e)?s.filter(n=>n!==e):[...s,e];this.update({selectedReasons:r})}setSelectedClinicId(e){this.update({selectedClinicId:e,selectedVetId:null,selectedTimeSlotId:null})}setSelectedDate(e){this.update({selectedDate:e,selectedTimeSlotId:null})}setSelectedVetId(e){this.update({selectedVetId:e,selectedTimeSlotId:null})}setSelectedTimeSlotId(e){this.update({selectedTimeSlotId:e})}setCurrentScreen(e){this.update({currentScreen:e})}get canProceedFromPatient(){const e=this._state;return!e.phone||e.phone.length<10||e.isExistingUser===null?!1:e.isExistingUser?e.otp.length===6&&e.selectedPetId!==null:e.newPetSpecies!==null&&e.newPetName.trim().length>0}get canProceedFromReasons(){return this._state.selectedReasons.length>0}get canProceedFromVetSelection(){const e=this._state;return e.selectedClinicId!==null&&e.selectedVetId!==null&&e.selectedTimeSlotId!==null}get canProceedFromOtp(){return this._state.otp.length===6}goToNextScreen(){switch(this._state.currentScreen){case"patient":this.setCurrentScreen("reasons");break;case"reasons":this.setCurrentScreen("vet-selection");break;case"vet-selection":this._state.isExistingUser?this.setCurrentScreen("success"):this.setCurrentScreen("otp");break;case"otp":this.setCurrentScreen("success");break}}goToPreviousScreen(){switch(this._state.currentScreen){case"reasons":this.setCurrentScreen("patient");break;case"vet-selection":this.setCurrentScreen("reasons");break;case"otp":this.setCurrentScreen("vet-selection");break;case"success":this._state.isExistingUser?this.setCurrentScreen("vet-selection"):this.setCurrentScreen("otp");break}}reset(){this._state={...mt,selectedDate:new Date},this.dispatchEvent(new Event("store-change"))}}const x=new us;class D{constructor(e){this._handler=()=>this.host.requestUpdate(),this.host=e,e.addController(this)}get state(){return x.state}get store(){return x}hostConnected(){x.addEventListener("store-change",this._handler)}hostDisconnected(){x.removeEventListener("store-change",this._handler)}}const hs={common:{continue:"Continue",back:"Back",confirmBooking:"Confirm Booking",today:"Today",tomorrow:"Tomorrow",slotsAvailable:"{count} slots available",reasonsSelected:"{count} reason selected",reasonsSelectedPlural:"{count} reasons selected"},app:{brand:"ModernVet"},patient:{title:"Let's get started",subtitle:"Tell us about you and your pet",phoneLabel:"Phone number",phonePlaceholder:"812345678910",phoneHint:"We'll check if you have an existing account"},otp:{title:"Verify your number",subtitle:"One last step before we confirm your booking",verifyTitle:"Verify your phone number",verifySubtitle:"We've sent a verification code to",enterCode:"Enter verification code",codeSentTo:"Verification code sent via SMS to",codeSentGeneric:"We sent a 6-digit code to your phone",verified:"OTP verified successfully.",resend:"Didn't get the code?",resendAction:"Send again."},species:{title:"What type of pet do you have?",subtitle:"Select your pet's species",cat:"Cat",dog:"Dog",goat:"Goat",bunny:"Bunny",turtle:"Turtle",snake:"Snake",fish:"Fish",bird:"Bird"},petName:{label:"{species}'s name",labelFallback:"Pet's name",placeholder:"e.g., Milo, Bruno, Whiskers..."},myPet:{title:"Which pet are you booking for?",subtitle:"Select from your registered pets"},reasons:{title:"What brings you in?",subtitle:"Select one or more reasons for your visit",searchPlaceholder:"Search reasons",noResults:"No reasons found matching your search",availableAllLocations:"Available in all locations",all:"All",preventiveCare:"Preventive Care",medical:"Medical",grooming:"Grooming",dental:"Dental",surgery:"Surgery",emergency:"Emergency",vaccination:"Vaccination",vaccinationDesc:"Annual vaccines, boosters, and preventive shots",checkup:"General Checkup",checkupDesc:"Routine health examination and wellness check",groomingName:"Grooming",groomingDesc:"Bath, haircut, nail trimming, and ear cleaning",dentalCare:"Dental Care",dentalCareDesc:"Teeth cleaning, dental examination, and oral health",skinIssues:"Skin Issues",skinIssuesDesc:"Rashes, allergies, itching, and skin conditions",digestive:"Digestive Problems",digestiveDesc:"Vomiting, diarrhea, appetite changes",injury:"Injury/Wound",injuryDesc:"Cuts, wounds, sprains, and physical injuries",surgeryConsult:"Surgery Consultation",surgeryConsultDesc:"Pre-surgery consultation and surgical procedures",spayNeuter:"Spay/Neuter",spayNeuterDesc:"Sterilization surgery for pets",deworming:"Deworming",dewormingDesc:"Internal parasite treatment and prevention",fleaTick:"Flea & Tick Treatment",fleaTickDesc:"External parasite treatment and prevention",eyeProblems:"Eye Problems",eyeProblemsDesc:"Eye infections, discharge, and vision issues"},vet:{title:"Choose your vet",subtitle:"Select a clinic, date, and time for your appointment",selectClinic:"Select a clinic",selectClinicPlaceholder:"Select a clinic...",findingNearest:"Finding nearest clinic...",nearestToYou:"Nearest to your location",selectDate:"Select a date",availableVets:"Available veterinarians",generalPractitioner:"General practitioner",selectTime:"Select a time"},success:{title:"Booking Confirmed!",subtitle:"We've sent a confirmation to {phone}",pet:"Pet",veterinarian:"Veterinarian",location:"Location",date:"Date",time:"Time",reasonsForVisit:"Reasons for visit",bookAnother:"Book Another Appointment"}},ps={common:{continue:"Lanjutkan",back:"Kembali",confirmBooking:"Konfirmasi Booking",today:"Hari Ini",tomorrow:"Besok",slotsAvailable:"{count} slot tersedia",reasonsSelected:"{count} alasan dipilih",reasonsSelectedPlural:"{count} alasan dipilih"},app:{brand:"ModernVet"},patient:{title:"Mari kita mulai",subtitle:"Ceritakan tentang kamu dan hewan peliharaanmu",phoneLabel:"Nomor telepon",phonePlaceholder:"812345678910",phoneHint:"Kami akan memeriksa apakah kamu sudah punya akun"},otp:{title:"Verifikasi nomormu",subtitle:"Satu langkah lagi sebelum kami konfirmasi bookingmu",verifyTitle:"Verifikasi nomor telepon",verifySubtitle:"Kami telah mengirim kode verifikasi ke",enterCode:"Masukkan kode verifikasi",codeSentTo:"Kode verifikasi dikirim via SMS ke",codeSentGeneric:"Kami mengirim kode 6 digit ke teleponmu",verified:"OTP berhasil diverifikasi.",resend:"Tidak menerima kode?",resendAction:"Kirim ulang."},species:{title:"Jenis hewan peliharaan apa?",subtitle:"Pilih jenis hewan peliharaanmu",cat:"Kucing",dog:"Anjing",goat:"Kambing",bunny:"Kelinci",turtle:"Kura-kura",snake:"Ular",fish:"Ikan",bird:"Burung"},petName:{label:"Nama {species}",labelFallback:"Nama hewan peliharaan",placeholder:"contoh: Milo, Bruno, Whiskers..."},myPet:{title:"Untuk hewan peliharaan yang mana?",subtitle:"Pilih dari hewan peliharaan terdaftarmu"},reasons:{title:"Ada keperluan apa?",subtitle:"Pilih satu atau lebih alasan kunjunganmu",searchPlaceholder:"Cari alasan",noResults:"Tidak ada alasan yang cocok dengan pencarianmu",availableAllLocations:"Tersedia di semua lokasi",all:"Semua",preventiveCare:"Perawatan Preventif",medical:"Medis",grooming:"Grooming",dental:"Gigi",surgery:"Bedah",emergency:"Darurat",vaccination:"Vaksinasi",vaccinationDesc:"Vaksin tahunan, booster, dan suntikan pencegahan",checkup:"Pemeriksaan Umum",checkupDesc:"Pemeriksaan kesehatan rutin dan pengecekan kondisi",groomingName:"Grooming",groomingDesc:"Mandi, potong rambut, potong kuku, dan bersihkan telinga",dentalCare:"Perawatan Gigi",dentalCareDesc:"Pembersihan gigi, pemeriksaan gigi, dan kesehatan mulut",skinIssues:"Masalah Kulit",skinIssuesDesc:"Ruam, alergi, gatal, dan kondisi kulit",digestive:"Masalah Pencernaan",digestiveDesc:"Muntah, diare, perubahan nafsu makan",injury:"Cedera/Luka",injuryDesc:"Luka potong, luka, keseleo, dan cedera fisik",surgeryConsult:"Konsultasi Bedah",surgeryConsultDesc:"Konsultasi pra-operasi dan prosedur bedah",spayNeuter:"Sterilisasi",spayNeuterDesc:"Operasi sterilisasi untuk hewan peliharaan",deworming:"Obat Cacing",dewormingDesc:"Pengobatan dan pencegahan parasit internal",fleaTick:"Perawatan Kutu",fleaTickDesc:"Pengobatan dan pencegahan parasit eksternal",eyeProblems:"Masalah Mata",eyeProblemsDesc:"Infeksi mata, kotoran mata, dan masalah penglihatan"},vet:{title:"Pilih dokter hewanmu",subtitle:"Pilih klinik, tanggal, dan waktu untuk jadwalmu",selectClinic:"Pilih klinik",selectClinicPlaceholder:"Pilih klinik...",findingNearest:"Mencari klinik terdekat...",nearestToYou:"Terdekat dari lokasimu",selectDate:"Pilih tanggal",availableVets:"Dokter hewan tersedia",generalPractitioner:"Dokter umum",selectTime:"Pilih waktu"},success:{title:"Booking Dikonfirmasi!",subtitle:"Kami telah mengirim konfirmasi ke {phone}",pet:"Hewan Peliharaan",veterinarian:"Dokter Hewan",location:"Lokasi",date:"Tanggal",time:"Waktu",reasonsForVisit:"Alasan kunjungan",bookAnother:"Booking Jadwal Lain"}},ms={en:hs,id:ps};class vs extends EventTarget{constructor(){super(...arguments),this._locale="en"}get locale(){return this._locale}get t(){return ms[this._locale]}setLocale(e){this._locale=e,this.dispatchEvent(new Event("locale-change"))}toggle(){this.setLocale(this._locale==="en"?"id":"en")}}const K=new vs;class P{constructor(e){this._handler=()=>this.host.requestUpdate(),this.host=e,e.addController(this)}get t(){return K.t}get locale(){return K.locale}hostConnected(){K.addEventListener("locale-change",this._handler)}hostDisconnected(){K.removeEventListener("locale-change",this._handler)}}var gs=Object.getOwnPropertyDescriptor,fs=(t,e,s,r)=>{for(var n=r>1?void 0:r?gs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};const vt=["patient","reasons","vet-selection","otp","success"];let Ne=class extends v{constructor(){super(...arguments),this.store=new D(this)}render(){const t=vt.indexOf(this.store.state.currentScreen);return l`
      <div class="bar">
        ${vt.map((e,s)=>l`<div class="segment ${s<=t?"active":""}"></div>`)}
      </div>
    `}};Ne.styles=[w,b`
      :host { display: block; }

      .bar {
        display: flex;
        gap: 4px;
        padding: 0 4px;
      }

      .segment {
        flex: 1;
        height: 4px;
        border-radius: 2px;
        background: var(--mv-muted);
        transition: background 300ms ease;
      }

      .segment.active {
        background: var(--mv-primary);
      }

      .segment.completed {
        background: var(--mv-primary);
      }
    `];Ne=fs([y("mv-progress-bar")],Ne);var bs=Object.getOwnPropertyDescriptor,ys=(t,e,s,r)=>{for(var n=r>1?void 0:r?bs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Ie=class extends v{constructor(){super(...arguments),this.i18n=new P(this)}render(){return l`
      <div class="switcher">
        <button
          class=${this.i18n.locale==="en"?"active":""}
          @click=${()=>K.setLocale("en")}
        >EN</button>
        <button
          class=${this.i18n.locale==="id"?"active":""}
          @click=${()=>K.setLocale("id")}
        >ID</button>
      </div>
    `}};Ie.styles=[w,b`
      :host { display: inline-flex; }

      .switcher {
        display: flex;
        background: var(--mv-muted);
        border-radius: 20px;
        padding: 2px;
        gap: 0;
      }

      button {
        border: none;
        background: transparent;
        padding: 4px 12px;
        border-radius: 18px;
        font-family: var(--mv-font);
        font-size: 12px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
        cursor: pointer;
        transition: all 200ms ease;
      }

      button.active {
        background: var(--mv-surface);
        color: var(--mv-primary);
        box-shadow: var(--mv-shadow-sm);
      }
    `];Ie=ys([y("mv-language-switcher")],Ie);const f={arrowRight:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,arrowLeft:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,checkCircle:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`,mapPin:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,chevronDown:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,search:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,stethoscope:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,loader:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`,pawPrint:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,chevronRight:g`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,check:g`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,calendar:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,clock:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,x:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,phone:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,syringe:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>`,scissors:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/></svg>`,smile:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`,alertCircle:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,utensils:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,bandage:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.6 3.4a2.3 2.3 0 0 0-3.3 0L3.4 15.4a2.3 2.3 0 0 0 0 3.3l1.9 1.9a2.3 2.3 0 0 0 3.3 0L20.6 8.6a2.3 2.3 0 0 0 0-3.3Z"/><path d="m10 10 4 4"/></svg>`,activity:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,heart:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,bug:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,shield:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,eye:g`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`},ws={syringe:"syringe",stethoscope:"stethoscope",scissors:"scissors",smile:"smile","alert-circle":"alertCircle",utensils:"utensils",bandage:"bandage",activity:"activity",heart:"heart",bug:"bug",shield:"shield",eye:"eye"};var xs=Object.defineProperty,$s=Object.getOwnPropertyDescriptor,Ce=(t,e,s,r)=>{for(var n=r>1?void 0:r?$s(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&xs(e,s,n),n};let J=class extends v{constructor(){super(...arguments),this.variant="default",this.size="default",this.disabled=!1}render(){return l`
      <button
        class="variant-${this.variant} size-${this.size}"
        ?disabled=${this.disabled}
        @click=${this._handleClick}
      >
        <slot></slot>
      </button>
    `}_handleClick(t){this.disabled&&t.stopPropagation()}};J.styles=[w,b`
      :host { display: inline-block; width: 100%; }

      button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        border: none;
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-weight: 700;
        cursor: pointer;
        transition: all 150ms ease;
        line-height: 1;
      }

      button.size-default { padding: 12px 24px; font-size: 14px; }
      button.size-lg { padding: 16px 24px; font-size: 16px; }

      button.variant-default {
        background: var(--mv-primary);
        color: white;
      }
      button.variant-default:hover:not(:disabled) {
        background: #006a9e;
      }
      button.variant-default:disabled {
        background: var(--mv-primary-disabled);
        cursor: not-allowed;
      }

      button.variant-outline {
        background: transparent;
        color: var(--mv-foreground);
        border: 1px solid var(--mv-border);
      }
      button.variant-outline:hover:not(:disabled) {
        background: var(--mv-muted);
      }

      button.variant-ghost {
        background: transparent;
        color: var(--mv-muted-foreground);
      }
      button.variant-ghost:hover:not(:disabled) {
        background: var(--mv-muted);
      }

      ::slotted(svg), svg {
        width: 20px;
        height: 20px;
      }
    `];Ce([h()],J.prototype,"variant",2);Ce([h()],J.prototype,"size",2);Ce([h({type:Boolean})],J.prototype,"disabled",2);J=Ce([y("mv-button")],J);const ks=[{id:"user-1",phone:"+6281234567890",email:"bagus@modernvet.co",name:"Bagus",pets:[{id:"pet-1",name:"Milo",species:"cat",ownerId:"user-1"},{id:"pet-2",name:"Bruno",species:"dog",ownerId:"user-1"}]}];function _s(t){const e=t.replace(/\s/g,"");return ks.find(s=>s.phone===e||s.phone.endsWith(e.slice(-10)))??null}var Ps=Object.defineProperty,Ss=Object.getOwnPropertyDescriptor,O=(t,e,s,r)=>{for(var n=r>1?void 0:r?Ss(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Ps(e,s,n),n};let C=class extends v{constructor(){super(...arguments),this.label="",this.placeholder=" ",this.value="",this.type="text",this.hint="",this.state="default",this.disabled=!1,this.hasLeading=!1,this.hasTrailing=!1,this.inputmode="",this.maxlength=""}render(){return l`
      <div class="wrapper">
        ${this.hasLeading?l`<span class="leading"><slot name="leading"></slot></span>`:""}
        <input
          .type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder||" "}
          ?disabled=${this.disabled}
          inputmode=${this.inputmode||""}
          maxlength=${this.maxlength||""}
          @input=${this._onInput}
          @focus=${this._onFocus}
          @blur=${this._onBlur}
        />
        <label>${this.label}</label>
        ${this.hasTrailing?l`<span class="trailing"><slot name="trailing"></slot></span>`:""}
      </div>
      ${this.hint?l`<div class="hint">${this.hint}</div>`:""}
    `}_onInput(t){const e=t.target;this.value=e.value,this.dispatchEvent(new CustomEvent("value-changed",{detail:e.value}))}_onFocus(){this.dispatchEvent(new Event("input-focus"))}_onBlur(){this.dispatchEvent(new Event("input-blur"))}focus(){var t;(t=this.inputEl)==null||t.focus()}};C.styles=[w,b`
      :host { display: block; }

      .wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      input {
        width: 100%;
        padding: 20px 16px 8px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-size: 15px;
        color: var(--mv-foreground);
        background: var(--mv-surface);
        outline: none;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      input::placeholder { color: transparent; }

      input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      :host([state="success"]) input {
        border-color: var(--mv-success);
      }
      :host([state="error"]) input {
        border-color: var(--mv-destructive);
      }

      label {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        font-family: var(--mv-font);
        font-size: 15px;
        color: var(--mv-placeholder);
        pointer-events: none;
        transition: all 200ms ease;
      }

      input:focus + label,
      input:not(:placeholder-shown) + label {
        top: 12px;
        transform: translateY(0);
        font-size: 11px;
        color: var(--mv-primary);
      }

      :host([state="success"]) input:focus + label,
      :host([state="success"]) input:not(:placeholder-shown) + label {
        color: var(--mv-success);
      }

      .leading {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--mv-placeholder);
        display: flex;
        align-items: center;
      }

      :host([has-leading]) input { padding-left: 40px; }
      :host([has-leading]) label { left: 40px; }

      .trailing {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--mv-placeholder);
        display: flex;
        align-items: center;
      }

      :host([has-trailing]) input { padding-right: 40px; }

      .hint {
        margin-top: 6px;
        font-size: 12px;
        color: var(--mv-placeholder);
        padding-left: 4px;
      }

      :host([state="success"]) .hint { color: var(--mv-success); }
      :host([state="error"]) .hint { color: var(--mv-destructive); }
    `];O([h()],C.prototype,"label",2);O([h()],C.prototype,"placeholder",2);O([h()],C.prototype,"value",2);O([h()],C.prototype,"type",2);O([h()],C.prototype,"hint",2);O([h({reflect:!0})],C.prototype,"state",2);O([h({type:Boolean})],C.prototype,"disabled",2);O([h({type:Boolean,reflect:!0,attribute:"has-leading"})],C.prototype,"hasLeading",2);O([h({type:Boolean,reflect:!0,attribute:"has-trailing"})],C.prototype,"hasTrailing",2);O([h()],C.prototype,"inputmode",2);O([h()],C.prototype,"maxlength",2);O([cs("input")],C.prototype,"inputEl",2);C=O([y("mv-floating-input")],C);var Cs=Object.getOwnPropertyDescriptor,Ms=(t,e,s,r)=>{for(var n=r>1?void 0:r?Cs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Be=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){var n;const t=this.store.state,e=t.phone.length>=10&&t.isExistingUser!==null,s=e?"success":"default",r=e?t.isExistingUser?`Welcome back, ${(n=t.existingUser)==null?void 0:n.name}!`:this.i18n.t.patient.phoneHint:this.i18n.t.patient.phoneHint;return l`
      <mv-floating-input
        label=${this.i18n.t.patient.phoneLabel}
        placeholder=${this.i18n.t.patient.phonePlaceholder}
        .value=${t.phone}
        type="tel"
        inputmode="numeric"
        state=${s}
        hint=${r}
        has-leading
        ?has-trailing=${e}
        @value-changed=${this._onPhoneChange}
      >
        <span slot="leading" class="icon">${f.phone}</span>
        ${e?l`<span slot="trailing" class="check">${f.checkCircle}</span>`:""}
      </mv-floating-input>
    `}_onPhoneChange(t){const e=t.detail;if(this.store.store.setPhone(e),e.length>=10){const s=_s(e);s?(this.store.store.setIsExistingUser(!0),this.store.store.setExistingUser(s)):(this.store.store.setIsExistingUser(!1),this.store.store.setExistingUser(null))}else this.store.store.setIsExistingUser(null),this.store.store.setExistingUser(null),this.store.store.setOtp(""),this.store.store.setSelectedPetId(null),this.store.store.setNewPetSpecies(null),this.store.store.setNewPetName("")}};Be.styles=[w,b`
      :host { display: block; }
      .icon { color: var(--mv-placeholder); display: flex; }
      .check { color: var(--mv-success); display: flex; }
    `];Be=Ms([y("mv-phone-field")],Be);var Ds=Object.defineProperty,Os=Object.getOwnPropertyDescriptor,N=(t,e,s,r)=>{for(var n=r>1?void 0:r?Os(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Ds(e,s,n),n};let A=class extends v{constructor(){super(...arguments),this.label="",this.hint="",this.value="",this.successMessage="",this.showResend=!1,this.resendText="",this.resendAction=""}render(){const t=Array.from({length:6},(s,r)=>this.value[r]||""),e=this.value.length===6;return l`
      ${this.label?l`<div class="label">${this.label}</div>`:""}
      <div class="otp-row">
        ${t.map((s,r)=>l`
            <input
              class="otp-input ${s?"filled":""}"
              type="text"
              inputmode="numeric"
              maxlength="1"
              .value=${s}
              @input=${n=>this._onDigitInput(n,r)}
              @keydown=${n=>this._onKeydown(n,r)}
              @paste=${this._onPaste}
            />
          `)}
      </div>
      ${e&&this.successMessage?l`<div class="success-msg">${f.checkCircle} ${this.successMessage}</div>`:""}
      ${!e&&this.hint?l`<div class="hint">${this.hint}</div>`:""}
      ${!e&&this.showResend?l`<div class="hint">${this.resendText} <a @click=${this._resend}>${this.resendAction}</a></div>`:""}
    `}_onDigitInput(t,e){var a;const r=t.target.value.replace(/\D/g,"");if(!r)return;const n=this.value.padEnd(6," ").split("");n[e]=r[0];const i=n.join("").replace(/ /g,"").slice(0,6);this._emit(i),e<5&&((a=this.inputs[e+1])==null||a.focus())}_onKeydown(t,e){var s,r;if(t.key==="Backspace"){const n=this.value.padEnd(6," ").split("");(s=n[e])!=null&&s.trim()?n[e]=" ":e>0&&(n[e-1]=" ",(r=this.inputs[e-1])==null||r.focus()),this._emit(n.join("").replace(/ /g,"")),t.preventDefault()}}_onPaste(t){var s;t.preventDefault();const e=(((s=t.clipboardData)==null?void 0:s.getData("text"))||"").replace(/\D/g,"").slice(0,6);if(e){this._emit(e);const r=Math.min(e.length,5);this.updateComplete.then(()=>{var n;return(n=this.inputs[r])==null?void 0:n.focus()})}}_emit(t){this.dispatchEvent(new CustomEvent("otp-changed",{detail:t}))}_resend(){this.dispatchEvent(new Event("otp-resend"))}};A.styles=[w,b`
      :host { display: block; }

      .label {
        font-size: 13px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
        margin-bottom: 8px;
      }

      .otp-row {
        display: flex;
        gap: 8px;
      }

      .otp-input {
        width: 44px;
        height: 48px;
        text-align: center;
        font-size: 20px;
        font-weight: 700;
        font-family: var(--mv-font);
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        color: var(--mv-foreground);
        outline: none;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      .otp-input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .otp-input.filled {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .success-msg {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--mv-success);
        font-weight: 600;
      }

      .success-msg svg {
        width: 16px;
        height: 16px;
      }

      .hint {
        margin-top: 8px;
        font-size: 12px;
        color: var(--mv-placeholder);
      }

      .hint a {
        color: var(--mv-primary);
        text-decoration: none;
        font-weight: 600;
        cursor: pointer;
      }
    `];N([h()],A.prototype,"label",2);N([h()],A.prototype,"hint",2);N([h()],A.prototype,"value",2);N([h()],A.prototype,"successMessage",2);N([h({type:Boolean})],A.prototype,"showResend",2);N([h()],A.prototype,"resendText",2);N([h()],A.prototype,"resendAction",2);N([ds(".otp-input")],A.prototype,"inputs",2);A=N([y("mv-otp-field")],A);const we=[{id:"cat",name:"Cat",emoji:"🐱"},{id:"dog",name:"Dog",emoji:"🐕"},{id:"goat",name:"Goat",emoji:"🐐"},{id:"bunny",name:"Bunny",emoji:"🐰"},{id:"turtle",name:"Turtle",emoji:"🐢"},{id:"snake",name:"Snake",emoji:"🐍"},{id:"fish",name:"Fish",emoji:"🐟"},{id:"bird",name:"Bird",emoji:"🐦"}];var Es=Object.getOwnPropertyDescriptor,As=(t,e,s,r)=>{for(var n=r>1?void 0:r?Es(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Fe=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=this.store.state.newPetSpecies,s={cat:t.species.cat,dog:t.species.dog,goat:t.species.goat,bunny:t.species.bunny,turtle:t.species.turtle,snake:t.species.snake,fish:t.species.fish,bird:t.species.bird};return l`
      <div class="title">${t.species.title}</div>
      <div class="subtitle">${t.species.subtitle}</div>
      <div class="grid">
        ${we.map(r=>l`
            <button
              class="species-btn ${e===r.id?"selected":""}"
              @click=${()=>this._select(r.id)}
            >
              <span class="emoji">${r.emoji}</span>
              <span class="name">${s[r.id]??r.name}</span>
            </button>
          `)}
      </div>
    `}_select(t){this.store.store.setNewPetSpecies(t)}};Fe.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 13px;
        color: var(--mv-muted-foreground);
        margin-bottom: 12px;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
      }

      .species-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 10px 4px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
        font-family: var(--mv-font);
      }

      .species-btn:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .species-btn.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .emoji { font-size: 24px; line-height: 1; }

      .name {
        font-size: 11px;
        font-weight: 600;
        color: var(--mv-muted-foreground);
      }

      .species-btn.selected .name {
        color: var(--mv-primary);
      }
    `];Fe=As([y("mv-species-selector")],Fe);var Ts=Object.getOwnPropertyDescriptor,js=(t,e,s,r)=>{for(var n=r>1?void 0:r?Ts(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Re=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=this.store.state.newPetSpecies,s={cat:t.species.cat,dog:t.species.dog,goat:t.species.goat,bunny:t.species.bunny,turtle:t.species.turtle,snake:t.species.snake,fish:t.species.fish,bird:t.species.bird},r=e?t.petName.label.replace("{species}",s[e]??e):t.petName.labelFallback;return l`
      <mv-floating-input
        label=${r}
        placeholder=${t.petName.placeholder}
        .value=${this.store.state.newPetName}
        has-leading
        @value-changed=${this._onChange}
      >
        <span slot="leading" class="icon">${f.pawPrint}</span>
      </mv-floating-input>
    `}_onChange(t){this.store.store.setNewPetName(t.detail)}};Re.styles=[w,b`
      :host { display: block; }
      .icon { display: flex; color: var(--mv-placeholder); }
    `];Re=js([y("mv-pet-name-field")],Re);var Ns=Object.defineProperty,Is=Object.getOwnPropertyDescriptor,Ze=(t,e,s,r)=>{for(var n=r>1?void 0:r?Is(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Ns(e,s,n),n};let le=class extends v{constructor(){super(...arguments),this.selected=!1,this.clickable=!1}render(){return l`<div class="card" @click=${this._onClick}><slot></slot></div>`}_onClick(){this.clickable&&this.dispatchEvent(new CustomEvent("card-click"))}};le.styles=[w,b`
      :host { display: block; }

      .card {
        background: var(--mv-surface);
        border: 1px solid var(--mv-border-light);
        border-radius: var(--mv-radius-xl);
        padding: 16px;
        transition: border-color 200ms ease, box-shadow 200ms ease;
      }

      :host([selected]) .card {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      :host([clickable]) .card {
        cursor: pointer;
      }

      :host([clickable]) .card:hover {
        border-color: var(--mv-primary-placeholder);
      }
    `];Ze([h({type:Boolean,reflect:!0})],le.prototype,"selected",2);Ze([h({type:Boolean,reflect:!0})],le.prototype,"clickable",2);le=Ze([y("mv-card")],le);var Bs=Object.getOwnPropertyDescriptor,Fs=(t,e,s,r)=>{for(var n=r>1?void 0:r?Bs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let ze=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){var i;const t=this.i18n.t,e=((i=this.store.state.existingUser)==null?void 0:i.pets)??[],s=this.store.state.selectedPetId,r={};we.forEach(a=>r[a.id]=a.emoji);const n={cat:t.species.cat,dog:t.species.dog,goat:t.species.goat,bunny:t.species.bunny,turtle:t.species.turtle,snake:t.species.snake,fish:t.species.fish,bird:t.species.bird};return l`
      <div class="title">${t.myPet.title}</div>
      <div class="subtitle">${t.myPet.subtitle}</div>
      <div class="pets">
        ${e.map(a=>l`
            <div
              class="pet ${s===a.id?"selected":""}"
              @click=${()=>this.store.store.setSelectedPetId(a.id)}
            >
              <div class="pet-emoji">${r[a.species]??"🐾"}</div>
              <div class="pet-info">
                <div class="pet-name">${a.name}</div>
                <div class="pet-species">${n[a.species]??a.species}</div>
              </div>
              ${s===a.id?l`<div class="pet-check">${f.checkCircle}</div>`:""}
            </div>
          `)}
      </div>
    `}};ze.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 13px;
        color: var(--mv-muted-foreground);
        margin-bottom: 12px;
      }

      .pets {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .pet {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .pet:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .pet.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .pet-emoji {
        font-size: 28px;
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--mv-muted);
        border-radius: var(--mv-radius-md);
      }

      .pet.selected .pet-emoji {
        background: rgba(0, 122, 180, 0.15);
      }

      .pet-info {
        flex: 1;
      }

      .pet-name {
        font-weight: 700;
        font-size: 15px;
      }

      .pet-species {
        font-size: 13px;
        color: var(--mv-muted-foreground);
      }

      .pet-check {
        color: var(--mv-primary);
        display: flex;
      }

      .pet-check svg { width: 20px; height: 20px; }
    `];ze=Fs([y("mv-pet-selector")],ze);var Rs=Object.getOwnPropertyDescriptor,zs=(t,e,s,r)=>{for(var n=r>1?void 0:r?Rs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let We=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=this.store.state,s=e.isExistingUser===!0,r=s&&e.otp.length===6,n=e.isExistingUser===!1,i=n&&e.newPetSpecies!==null;return l`
      <div class="section">
        <div class="title">${t.patient.title}</div>
        <div class="subtitle">${t.patient.subtitle}</div>
      </div>

      <div class="section">
        <mv-phone-field></mv-phone-field>
      </div>

      ${s?l`
        <div class="section">
          <mv-otp-field
            label=${t.otp.enterCode}
            .value=${e.otp}
            successMessage=${e.otp.length===6?t.otp.verified:""}
            hint=${t.otp.codeSentGeneric}
            .showResend=${!0}
            resendText=${t.otp.resend}
            resendAction=${t.otp.resendAction}
            @otp-changed=${a=>x.setOtp(a.detail)}
          ></mv-otp-field>
        </div>
      `:""}

      ${r?l`
        <div class="section">
          <mv-pet-selector></mv-pet-selector>
        </div>
      `:""}

      ${n?l`
        <div class="section">
          <mv-species-selector></mv-species-selector>
        </div>
      `:""}

      ${i?l`
        <div class="section">
          <mv-pet-name-field></mv-pet-name-field>
        </div>
      `:""}

      <div class="footer">
        <mv-button
          size="lg"
          ?disabled=${!x.canProceedFromPatient}
          @click=${()=>x.goToNextScreen()}
        >
          ${t.common.continue} ${f.arrowRight}
        </mv-button>
      </div>
    `}};We.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
        margin-bottom: 20px;
      }

      .section {
        margin-bottom: 20px;
        opacity: 0;
        transform: translateY(16px);
        animation: waterfallIn 300ms ease-out forwards;
      }

      .section:nth-child(1) { animation-delay: 0ms; }
      .section:nth-child(2) { animation-delay: 100ms; }
      .section:nth-child(3) { animation-delay: 200ms; }
      .section:nth-child(4) { animation-delay: 300ms; }
      .section:nth-child(5) { animation-delay: 400ms; }

      @keyframes waterfallIn {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .footer {
        margin-top: 24px;
      }
    `];We=zs([y("mv-patient-screen")],We);const At=[{id:"vaccination",name:"Vaccination",description:"Annual vaccines, boosters, and preventive shots",icon:"syringe",category:"Preventive Care"},{id:"checkup",name:"General Checkup",description:"Routine health examination and wellness check",icon:"stethoscope",category:"Preventive Care"},{id:"grooming",name:"Grooming",description:"Bath, haircut, nail trimming, and ear cleaning",icon:"scissors",category:"Grooming"},{id:"dental",name:"Dental Care",description:"Teeth cleaning, dental examination, and oral health",icon:"smile",category:"Dental"},{id:"skin-issue",name:"Skin Issues",description:"Rashes, allergies, itching, and skin conditions",icon:"alert-circle",category:"Medical"},{id:"digestive",name:"Digestive Problems",description:"Vomiting, diarrhea, appetite changes",icon:"utensils",category:"Medical"},{id:"injury",name:"Injury/Wound",description:"Cuts, wounds, sprains, and physical injuries",icon:"bandage",category:"Emergency"},{id:"surgery",name:"Surgery Consultation",description:"Pre-surgery consultation and surgical procedures",icon:"activity",category:"Surgery"},{id:"neutering",name:"Spay/Neuter",description:"Sterilization surgery for pets",icon:"heart",category:"Surgery"},{id:"deworming",name:"Deworming",description:"Internal parasite treatment and prevention",icon:"bug",category:"Preventive Care"},{id:"flea-tick",name:"Flea & Tick Treatment",description:"External parasite treatment and prevention",icon:"shield",category:"Preventive Care"},{id:"eye-issue",name:"Eye Problems",description:"Eye infections, discharge, and vision issues",icon:"eye",category:"Medical"}],Ws=["All","Preventive Care","Medical","Grooming","Dental","Surgery","Emergency"];var Ls=Object.defineProperty,Us=Object.getOwnPropertyDescriptor,Tt=(t,e,s,r)=>{for(var n=r>1?void 0:r?Us(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Ls(e,s,n),n};let xe=class extends v{constructor(){super(...arguments),this.value="",this.i18n=new P(this)}render(){return l`
      <div class="search-wrapper">
        <span class="search-icon">${f.search}</span>
        <input
          type="text"
          placeholder=${this.i18n.t.reasons.searchPlaceholder}
          .value=${this.value}
          @input=${this._onInput}
        />
        ${this.value?l`<button class="clear" @click=${this._clear}>${f.x}</button>`:""}
      </div>
    `}_onInput(t){const e=t.target.value;this.value=e,this.dispatchEvent(new CustomEvent("search-changed",{detail:e}))}_clear(){this.value="",this.dispatchEvent(new CustomEvent("search-changed",{detail:""}))}};xe.styles=[w,b`
      :host { display: block; }

      .search-wrapper {
        position: relative;
        display: flex;
        align-items: center;
      }

      .search-icon {
        position: absolute;
        left: 12px;
        color: var(--mv-placeholder);
        display: flex;
      }

      input {
        width: 100%;
        padding: 12px 12px 12px 40px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        font-family: var(--mv-font);
        font-size: 14px;
        background: var(--mv-surface);
        color: var(--mv-foreground);
        outline: none;
        transition: border-color 200ms ease;
      }

      input::placeholder { color: var(--mv-placeholder); }

      input:focus {
        border-color: var(--mv-primary);
        box-shadow: 0 0 0 3px rgba(0, 122, 180, 0.1);
      }

      .clear {
        position: absolute;
        right: 8px;
        background: none;
        border: none;
        cursor: pointer;
        color: var(--mv-placeholder);
        display: flex;
        padding: 4px;
      }

      .clear svg { width: 16px; height: 16px; }
    `];Tt([h()],xe.prototype,"value",2);xe=Tt([y("mv-reason-search")],xe);var Hs=Object.defineProperty,Vs=Object.getOwnPropertyDescriptor,jt=(t,e,s,r)=>{for(var n=r>1?void 0:r?Vs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Hs(e,s,n),n};let $e=class extends v{constructor(){super(...arguments),this.activeCategory="All",this.i18n=new P(this)}render(){const t=this.i18n.t.reasons,e={All:t.all,"Preventive Care":t.preventiveCare,Medical:t.medical,Grooming:t.grooming,Dental:t.dental,Surgery:t.surgery,Emergency:t.emergency};return l`
      <div class="tabs">
        ${Ws.map(s=>l`
            <button
              class="tab ${this.activeCategory===s?"active":""}"
              @click=${()=>this._select(s)}
            >${e[s]??s}</button>
          `)}
      </div>
    `}_select(t){this.activeCategory=t,this.dispatchEvent(new CustomEvent("category-changed",{detail:t}))}};$e.styles=[w,b`
      :host { display: block; }

      .tabs {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        padding: 2px 0;
      }

      .tabs::-webkit-scrollbar { display: none; }

      .tab {
        white-space: nowrap;
        padding: 6px 14px;
        border-radius: 20px;
        border: none;
        font-family: var(--mv-font);
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 200ms ease;
        background: var(--mv-muted);
        color: var(--mv-muted-foreground);
      }

      .tab:hover {
        background: var(--mv-accent);
      }

      .tab.active {
        background: var(--mv-primary);
        color: white;
      }
    `];jt([h()],$e.prototype,"activeCategory",2);$e=jt([y("mv-reason-tabs")],$e);var Ys=Object.defineProperty,qs=Object.getOwnPropertyDescriptor,Z=(t,e,s,r)=>{for(var n=r>1?void 0:r?qs(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Ys(e,s,n),n};let R=class extends v{constructor(){super(...arguments),this.reasonId="",this.name="",this.description="",this.icon="",this.selected=!1,this.i18n=new P(this)}render(){const t=ws[this.icon],e=t?f[t]:f.stethoscope;return l`
      <div class="card ${this.selected?"selected":""}" @click=${this._toggle}>
        <div class="icon-box">${e}</div>
        <div class="info">
          <div class="name">${this.name}</div>
          <div class="desc">${this.description}</div>
        </div>
        ${this.selected?l`<div class="check">${f.check}</div>`:""}
      </div>
    `}_toggle(){this.dispatchEvent(new CustomEvent("reason-toggle",{detail:this.reasonId}))}};R.styles=[w,b`
      :host { display: block; }

      .card {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 14px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .card:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .card.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .icon-box {
        width: 40px;
        height: 40px;
        border-radius: var(--mv-radius-sm);
        background: var(--mv-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mv-muted-foreground);
        flex-shrink: 0;
      }

      .card.selected .icon-box {
        background: rgba(0, 122, 180, 0.15);
        color: var(--mv-primary);
      }

      .info { flex: 1; min-width: 0; }

      .name {
        font-size: 14px;
        font-weight: 700;
        margin-bottom: 2px;
      }

      .desc {
        font-size: 12px;
        color: var(--mv-muted-foreground);
        line-height: 1.4;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
        align-items: center;
        flex-shrink: 0;
        margin-top: 2px;
      }
    `];Z([h()],R.prototype,"reasonId",2);Z([h()],R.prototype,"name",2);Z([h()],R.prototype,"description",2);Z([h()],R.prototype,"icon",2);Z([h({type:Boolean})],R.prototype,"selected",2);R=Z([y("mv-reason-card")],R);var Gs=Object.defineProperty,Ks=Object.getOwnPropertyDescriptor,et=(t,e,s,r)=>{for(var n=r>1?void 0:r?Ks(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&Gs(e,s,n),n};let de=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this),this._search="",this._category="All"}render(){const t=this.i18n.t,e=this.store.state,s={vaccination:{name:t.reasons.vaccination,desc:t.reasons.vaccinationDesc},checkup:{name:t.reasons.checkup,desc:t.reasons.checkupDesc},grooming:{name:t.reasons.groomingName,desc:t.reasons.groomingDesc},dental:{name:t.reasons.dentalCare,desc:t.reasons.dentalCareDesc},"skin-issue":{name:t.reasons.skinIssues,desc:t.reasons.skinIssuesDesc},digestive:{name:t.reasons.digestive,desc:t.reasons.digestiveDesc},injury:{name:t.reasons.injury,desc:t.reasons.injuryDesc},surgery:{name:t.reasons.surgeryConsult,desc:t.reasons.surgeryConsultDesc},neutering:{name:t.reasons.spayNeuter,desc:t.reasons.spayNeuterDesc},deworming:{name:t.reasons.deworming,desc:t.reasons.dewormingDesc},"flea-tick":{name:t.reasons.fleaTick,desc:t.reasons.fleaTickDesc},"eye-issue":{name:t.reasons.eyeProblems,desc:t.reasons.eyeProblemsDesc}};let r=At;if(this._category!=="All"&&(r=r.filter(a=>a.category===this._category)),this._search){const a=this._search.toLowerCase();r=r.filter(o=>{const c=s[o.id];return o.name.toLowerCase().includes(a)||o.description.toLowerCase().includes(a)||(c==null?void 0:c.name.toLowerCase().includes(a))||(c==null?void 0:c.desc.toLowerCase().includes(a))})}const n=e.selectedReasons.length,i=n>1?t.common.reasonsSelectedPlural.replace("{count}",String(n)):t.common.reasonsSelected.replace("{count}",String(n));return l`
      <div class="title">${t.reasons.title}</div>
      <div class="subtitle">${t.reasons.subtitle}</div>

      <div class="search-section">
        <mv-reason-search
          .value=${this._search}
          @search-changed=${a=>{this._search=a.detail}}
        ></mv-reason-search>
      </div>

      <div class="tabs-section">
        <mv-reason-tabs
          .activeCategory=${this._category}
          @category-changed=${a=>{this._category=a.detail}}
        ></mv-reason-tabs>
      </div>

      ${r.length===0?l`<div class="no-results">${t.reasons.noResults}</div>`:l`
          <div class="reasons-list">
            ${r.map(a=>{const o=s[a.id];return l`
                <mv-reason-card
                  reasonId=${a.id}
                  name=${(o==null?void 0:o.name)??a.name}
                  description=${(o==null?void 0:o.desc)??a.description}
                  icon=${a.icon}
                  ?selected=${e.selectedReasons.includes(a.id)}
                  @reason-toggle=${c=>x.toggleReason(c.detail)}
                ></mv-reason-card>
              `})}
          </div>
        `}

      ${n>0?l`<div class="selected-count">${i}</div>`:""}

      <div class="footer">
        <div class="back">
          <mv-button variant="outline" @click=${()=>x.goToPreviousScreen()}>
            ${f.arrowLeft}
            ${t.common.back}
          </mv-button>
        </div>
        <div class="next">
          <mv-button
            size="lg"
            ?disabled=${!x.canProceedFromReasons}
            @click=${()=>x.goToNextScreen()}
          >
            ${t.common.continue} ${f.arrowRight}
          </mv-button>
        </div>
      </div>
    `}};de.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
        margin-bottom: 16px;
      }

      .search-section { margin-bottom: 12px; }
      .tabs-section { margin-bottom: 16px; }

      .reasons-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 16px;
      }

      .no-results {
        text-align: center;
        padding: 32px 0;
        color: var(--mv-placeholder);
        font-size: 14px;
      }

      .selected-count {
        text-align: center;
        font-size: 13px;
        color: var(--mv-primary);
        font-weight: 600;
        margin-bottom: 16px;
      }

      .footer {
        display: flex;
        gap: 8px;
      }

      .footer .back { flex: 0 0 auto; }
      .footer .next { flex: 1; }
    `];et([Se()],de.prototype,"_search",2);et([Se()],de.prototype,"_category",2);de=et([y("mv-reasons-screen")],de);const Xs="/assets/ester-sembiring-he9dLszN.jpg",Qs="/assets/anjani-rajali-BfOs3QzN.jpeg",Js="/assets/reynaldo-kasendra-Bh7MYrcT.jpg",Zs="/assets/piter%20kombo-B4WaVXO9.jpeg",Le=[{id:"ester",name:"drh. Ester Sembiring",clinicId:"kemang",avatar:Xs,specializations:["General Practice","Surgery"]},{id:"anjani",name:"drh. Anjani Rajali",clinicId:"kemang",avatar:Qs,specializations:["Dermatology","Internal Medicine"]},{id:"reynaldo",name:"drh. Reynaldo Kasendra",clinicId:"radio-dalam",avatar:Js,specializations:["Exotic Animals","General Practice"]},{id:"piter",name:"drh. Piter Kombo",clinicId:"kuningan",avatar:Zs,specializations:["Dentistry","Surgery"]}];function er(t){return t==="pik"?Le:Le.filter(e=>e.clinicId===t)}const Nt=6048e5,tr=864e5,gt=Symbol.for("constructDateFrom");function T(t,e){return typeof t=="function"?t(e):t&&typeof t=="object"&&gt in t?t[gt](e):t instanceof Date?new t.constructor(e):new Date(e)}function E(t,e){return T(e||t,t)}function It(t,e,s){const r=E(t,s==null?void 0:s.in);return isNaN(e)?T(t,NaN):(e&&r.setDate(r.getDate()+e),r)}let sr={};function Me(){return sr}function ue(t,e){var o,c,u,p;const s=Me(),r=(e==null?void 0:e.weekStartsOn)??((c=(o=e==null?void 0:e.locale)==null?void 0:o.options)==null?void 0:c.weekStartsOn)??s.weekStartsOn??((p=(u=s.locale)==null?void 0:u.options)==null?void 0:p.weekStartsOn)??0,n=E(t,e==null?void 0:e.in),i=n.getDay(),a=(i<r?7:0)+i-r;return n.setDate(n.getDate()-a),n.setHours(0,0,0,0),n}function ke(t,e){return ue(t,{...e,weekStartsOn:1})}function Bt(t,e){const s=E(t,e==null?void 0:e.in),r=s.getFullYear(),n=T(s,0);n.setFullYear(r+1,0,4),n.setHours(0,0,0,0);const i=ke(n),a=T(s,0);a.setFullYear(r,0,4),a.setHours(0,0,0,0);const o=ke(a);return s.getTime()>=i.getTime()?r+1:s.getTime()>=o.getTime()?r:r-1}function ft(t){const e=E(t),s=new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate(),e.getHours(),e.getMinutes(),e.getSeconds(),e.getMilliseconds()));return s.setUTCFullYear(e.getFullYear()),+t-+s}function Ft(t,...e){const s=T.bind(null,e.find(r=>typeof r=="object"));return e.map(s)}function _e(t,e){const s=E(t,e==null?void 0:e.in);return s.setHours(0,0,0,0),s}function rr(t,e,s){const[r,n]=Ft(s==null?void 0:s.in,t,e),i=_e(r),a=_e(n),o=+i-ft(i),c=+a-ft(a);return Math.round((o-c)/tr)}function nr(t,e){const s=Bt(t,e),r=T(t,0);return r.setFullYear(s,0,4),r.setHours(0,0,0,0),ke(r)}function Rt(t){return T(t,Date.now())}function tt(t,e,s){const[r,n]=Ft(s==null?void 0:s.in,t,e);return+_e(r)==+_e(n)}function ir(t){return t instanceof Date||typeof t=="object"&&Object.prototype.toString.call(t)==="[object Date]"}function ar(t){return!(!ir(t)&&typeof t!="number"||isNaN(+E(t)))}function or(t,e){const s=E(t,e==null?void 0:e.in);return s.setFullYear(s.getFullYear(),0,1),s.setHours(0,0,0,0),s}const cr={lessThanXSeconds:{one:"less than a second",other:"less than {{count}} seconds"},xSeconds:{one:"1 second",other:"{{count}} seconds"},halfAMinute:"half a minute",lessThanXMinutes:{one:"less than a minute",other:"less than {{count}} minutes"},xMinutes:{one:"1 minute",other:"{{count}} minutes"},aboutXHours:{one:"about 1 hour",other:"about {{count}} hours"},xHours:{one:"1 hour",other:"{{count}} hours"},xDays:{one:"1 day",other:"{{count}} days"},aboutXWeeks:{one:"about 1 week",other:"about {{count}} weeks"},xWeeks:{one:"1 week",other:"{{count}} weeks"},aboutXMonths:{one:"about 1 month",other:"about {{count}} months"},xMonths:{one:"1 month",other:"{{count}} months"},aboutXYears:{one:"about 1 year",other:"about {{count}} years"},xYears:{one:"1 year",other:"{{count}} years"},overXYears:{one:"over 1 year",other:"over {{count}} years"},almostXYears:{one:"almost 1 year",other:"almost {{count}} years"}},lr=(t,e,s)=>{let r;const n=cr[t];return typeof n=="string"?r=n:e===1?r=n.one:r=n.other.replace("{{count}}",e.toString()),s!=null&&s.addSuffix?s.comparison&&s.comparison>0?"in "+r:r+" ago":r};function je(t){return(e={})=>{const s=e.width?String(e.width):t.defaultWidth;return t.formats[s]||t.formats[t.defaultWidth]}}const dr={full:"EEEE, MMMM do, y",long:"MMMM do, y",medium:"MMM d, y",short:"MM/dd/yyyy"},ur={full:"h:mm:ss a zzzz",long:"h:mm:ss a z",medium:"h:mm:ss a",short:"h:mm a"},hr={full:"{{date}} 'at' {{time}}",long:"{{date}} 'at' {{time}}",medium:"{{date}}, {{time}}",short:"{{date}}, {{time}}"},pr={date:je({formats:dr,defaultWidth:"full"}),time:je({formats:ur,defaultWidth:"full"}),dateTime:je({formats:hr,defaultWidth:"full"})},mr={lastWeek:"'last' eeee 'at' p",yesterday:"'yesterday at' p",today:"'today at' p",tomorrow:"'tomorrow at' p",nextWeek:"eeee 'at' p",other:"P"},vr=(t,e,s,r)=>mr[t];function te(t){return(e,s)=>{const r=s!=null&&s.context?String(s.context):"standalone";let n;if(r==="formatting"&&t.formattingValues){const a=t.defaultFormattingWidth||t.defaultWidth,o=s!=null&&s.width?String(s.width):a;n=t.formattingValues[o]||t.formattingValues[a]}else{const a=t.defaultWidth,o=s!=null&&s.width?String(s.width):t.defaultWidth;n=t.values[o]||t.values[a]}const i=t.argumentCallback?t.argumentCallback(e):e;return n[i]}}const gr={narrow:["B","A"],abbreviated:["BC","AD"],wide:["Before Christ","Anno Domini"]},fr={narrow:["1","2","3","4"],abbreviated:["Q1","Q2","Q3","Q4"],wide:["1st quarter","2nd quarter","3rd quarter","4th quarter"]},br={narrow:["J","F","M","A","M","J","J","A","S","O","N","D"],abbreviated:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],wide:["January","February","March","April","May","June","July","August","September","October","November","December"]},yr={narrow:["S","M","T","W","T","F","S"],short:["Su","Mo","Tu","We","Th","Fr","Sa"],abbreviated:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],wide:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]},wr={narrow:{am:"a",pm:"p",midnight:"mi",noon:"n",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"},abbreviated:{am:"AM",pm:"PM",midnight:"midnight",noon:"noon",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"},wide:{am:"a.m.",pm:"p.m.",midnight:"midnight",noon:"noon",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"}},xr={narrow:{am:"a",pm:"p",midnight:"mi",noon:"n",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"},abbreviated:{am:"AM",pm:"PM",midnight:"midnight",noon:"noon",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"},wide:{am:"a.m.",pm:"p.m.",midnight:"midnight",noon:"noon",morning:"in the morning",afternoon:"in the afternoon",evening:"in the evening",night:"at night"}},$r=(t,e)=>{const s=Number(t),r=s%100;if(r>20||r<10)switch(r%10){case 1:return s+"st";case 2:return s+"nd";case 3:return s+"rd"}return s+"th"},kr={ordinalNumber:$r,era:te({values:gr,defaultWidth:"wide"}),quarter:te({values:fr,defaultWidth:"wide",argumentCallback:t=>t-1}),month:te({values:br,defaultWidth:"wide"}),day:te({values:yr,defaultWidth:"wide"}),dayPeriod:te({values:wr,defaultWidth:"wide",formattingValues:xr,defaultFormattingWidth:"wide"})};function se(t){return(e,s={})=>{const r=s.width,n=r&&t.matchPatterns[r]||t.matchPatterns[t.defaultMatchWidth],i=e.match(n);if(!i)return null;const a=i[0],o=r&&t.parsePatterns[r]||t.parsePatterns[t.defaultParseWidth],c=Array.isArray(o)?Pr(o,d=>d.test(a)):_r(o,d=>d.test(a));let u;u=t.valueCallback?t.valueCallback(c):c,u=s.valueCallback?s.valueCallback(u):u;const p=e.slice(a.length);return{value:u,rest:p}}}function _r(t,e){for(const s in t)if(Object.prototype.hasOwnProperty.call(t,s)&&e(t[s]))return s}function Pr(t,e){for(let s=0;s<t.length;s++)if(e(t[s]))return s}function Sr(t){return(e,s={})=>{const r=e.match(t.matchPattern);if(!r)return null;const n=r[0],i=e.match(t.parsePattern);if(!i)return null;let a=t.valueCallback?t.valueCallback(i[0]):i[0];a=s.valueCallback?s.valueCallback(a):a;const o=e.slice(n.length);return{value:a,rest:o}}}const Cr=/^(\d+)(th|st|nd|rd)?/i,Mr=/\d+/i,Dr={narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},Or={any:[/^b/i,/^(a|c)/i]},Er={narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},Ar={any:[/1/i,/2/i,/3/i,/4/i]},Tr={narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},jr={narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},Nr={narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},Ir={narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},Br={narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},Fr={any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},Rr={ordinalNumber:Sr({matchPattern:Cr,parsePattern:Mr,valueCallback:t=>parseInt(t,10)}),era:se({matchPatterns:Dr,defaultMatchWidth:"wide",parsePatterns:Or,defaultParseWidth:"any"}),quarter:se({matchPatterns:Er,defaultMatchWidth:"wide",parsePatterns:Ar,defaultParseWidth:"any",valueCallback:t=>t+1}),month:se({matchPatterns:Tr,defaultMatchWidth:"wide",parsePatterns:jr,defaultParseWidth:"any"}),day:se({matchPatterns:Nr,defaultMatchWidth:"wide",parsePatterns:Ir,defaultParseWidth:"any"}),dayPeriod:se({matchPatterns:Br,defaultMatchWidth:"any",parsePatterns:Fr,defaultParseWidth:"any"})},zr={code:"en-US",formatDistance:lr,formatLong:pr,formatRelative:vr,localize:kr,match:Rr,options:{weekStartsOn:0,firstWeekContainsDate:1}};function Wr(t,e){const s=E(t,e==null?void 0:e.in);return rr(s,or(s))+1}function Lr(t,e){const s=E(t,e==null?void 0:e.in),r=+ke(s)-+nr(s);return Math.round(r/Nt)+1}function zt(t,e){var p,d,$,S;const s=E(t,e==null?void 0:e.in),r=s.getFullYear(),n=Me(),i=(e==null?void 0:e.firstWeekContainsDate)??((d=(p=e==null?void 0:e.locale)==null?void 0:p.options)==null?void 0:d.firstWeekContainsDate)??n.firstWeekContainsDate??((S=($=n.locale)==null?void 0:$.options)==null?void 0:S.firstWeekContainsDate)??1,a=T((e==null?void 0:e.in)||t,0);a.setFullYear(r+1,0,i),a.setHours(0,0,0,0);const o=ue(a,e),c=T((e==null?void 0:e.in)||t,0);c.setFullYear(r,0,i),c.setHours(0,0,0,0);const u=ue(c,e);return+s>=+o?r+1:+s>=+u?r:r-1}function Ur(t,e){var o,c,u,p;const s=Me(),r=(e==null?void 0:e.firstWeekContainsDate)??((c=(o=e==null?void 0:e.locale)==null?void 0:o.options)==null?void 0:c.firstWeekContainsDate)??s.firstWeekContainsDate??((p=(u=s.locale)==null?void 0:u.options)==null?void 0:p.firstWeekContainsDate)??1,n=zt(t,e),i=T((e==null?void 0:e.in)||t,0);return i.setFullYear(n,0,r),i.setHours(0,0,0,0),ue(i,e)}function Hr(t,e){const s=E(t,e==null?void 0:e.in),r=+ue(s,e)-+Ur(s,e);return Math.round(r/Nt)+1}function m(t,e){const s=t<0?"-":"",r=Math.abs(t).toString().padStart(e,"0");return s+r}const I={y(t,e){const s=t.getFullYear(),r=s>0?s:1-s;return m(e==="yy"?r%100:r,e.length)},M(t,e){const s=t.getMonth();return e==="M"?String(s+1):m(s+1,2)},d(t,e){return m(t.getDate(),e.length)},a(t,e){const s=t.getHours()/12>=1?"pm":"am";switch(e){case"a":case"aa":return s.toUpperCase();case"aaa":return s;case"aaaaa":return s[0];case"aaaa":default:return s==="am"?"a.m.":"p.m."}},h(t,e){return m(t.getHours()%12||12,e.length)},H(t,e){return m(t.getHours(),e.length)},m(t,e){return m(t.getMinutes(),e.length)},s(t,e){return m(t.getSeconds(),e.length)},S(t,e){const s=e.length,r=t.getMilliseconds(),n=Math.trunc(r*Math.pow(10,s-3));return m(n,e.length)}},q={midnight:"midnight",noon:"noon",morning:"morning",afternoon:"afternoon",evening:"evening",night:"night"},bt={G:function(t,e,s){const r=t.getFullYear()>0?1:0;switch(e){case"G":case"GG":case"GGG":return s.era(r,{width:"abbreviated"});case"GGGGG":return s.era(r,{width:"narrow"});case"GGGG":default:return s.era(r,{width:"wide"})}},y:function(t,e,s){if(e==="yo"){const r=t.getFullYear(),n=r>0?r:1-r;return s.ordinalNumber(n,{unit:"year"})}return I.y(t,e)},Y:function(t,e,s,r){const n=zt(t,r),i=n>0?n:1-n;if(e==="YY"){const a=i%100;return m(a,2)}return e==="Yo"?s.ordinalNumber(i,{unit:"year"}):m(i,e.length)},R:function(t,e){const s=Bt(t);return m(s,e.length)},u:function(t,e){const s=t.getFullYear();return m(s,e.length)},Q:function(t,e,s){const r=Math.ceil((t.getMonth()+1)/3);switch(e){case"Q":return String(r);case"QQ":return m(r,2);case"Qo":return s.ordinalNumber(r,{unit:"quarter"});case"QQQ":return s.quarter(r,{width:"abbreviated",context:"formatting"});case"QQQQQ":return s.quarter(r,{width:"narrow",context:"formatting"});case"QQQQ":default:return s.quarter(r,{width:"wide",context:"formatting"})}},q:function(t,e,s){const r=Math.ceil((t.getMonth()+1)/3);switch(e){case"q":return String(r);case"qq":return m(r,2);case"qo":return s.ordinalNumber(r,{unit:"quarter"});case"qqq":return s.quarter(r,{width:"abbreviated",context:"standalone"});case"qqqqq":return s.quarter(r,{width:"narrow",context:"standalone"});case"qqqq":default:return s.quarter(r,{width:"wide",context:"standalone"})}},M:function(t,e,s){const r=t.getMonth();switch(e){case"M":case"MM":return I.M(t,e);case"Mo":return s.ordinalNumber(r+1,{unit:"month"});case"MMM":return s.month(r,{width:"abbreviated",context:"formatting"});case"MMMMM":return s.month(r,{width:"narrow",context:"formatting"});case"MMMM":default:return s.month(r,{width:"wide",context:"formatting"})}},L:function(t,e,s){const r=t.getMonth();switch(e){case"L":return String(r+1);case"LL":return m(r+1,2);case"Lo":return s.ordinalNumber(r+1,{unit:"month"});case"LLL":return s.month(r,{width:"abbreviated",context:"standalone"});case"LLLLL":return s.month(r,{width:"narrow",context:"standalone"});case"LLLL":default:return s.month(r,{width:"wide",context:"standalone"})}},w:function(t,e,s,r){const n=Hr(t,r);return e==="wo"?s.ordinalNumber(n,{unit:"week"}):m(n,e.length)},I:function(t,e,s){const r=Lr(t);return e==="Io"?s.ordinalNumber(r,{unit:"week"}):m(r,e.length)},d:function(t,e,s){return e==="do"?s.ordinalNumber(t.getDate(),{unit:"date"}):I.d(t,e)},D:function(t,e,s){const r=Wr(t);return e==="Do"?s.ordinalNumber(r,{unit:"dayOfYear"}):m(r,e.length)},E:function(t,e,s){const r=t.getDay();switch(e){case"E":case"EE":case"EEE":return s.day(r,{width:"abbreviated",context:"formatting"});case"EEEEE":return s.day(r,{width:"narrow",context:"formatting"});case"EEEEEE":return s.day(r,{width:"short",context:"formatting"});case"EEEE":default:return s.day(r,{width:"wide",context:"formatting"})}},e:function(t,e,s,r){const n=t.getDay(),i=(n-r.weekStartsOn+8)%7||7;switch(e){case"e":return String(i);case"ee":return m(i,2);case"eo":return s.ordinalNumber(i,{unit:"day"});case"eee":return s.day(n,{width:"abbreviated",context:"formatting"});case"eeeee":return s.day(n,{width:"narrow",context:"formatting"});case"eeeeee":return s.day(n,{width:"short",context:"formatting"});case"eeee":default:return s.day(n,{width:"wide",context:"formatting"})}},c:function(t,e,s,r){const n=t.getDay(),i=(n-r.weekStartsOn+8)%7||7;switch(e){case"c":return String(i);case"cc":return m(i,e.length);case"co":return s.ordinalNumber(i,{unit:"day"});case"ccc":return s.day(n,{width:"abbreviated",context:"standalone"});case"ccccc":return s.day(n,{width:"narrow",context:"standalone"});case"cccccc":return s.day(n,{width:"short",context:"standalone"});case"cccc":default:return s.day(n,{width:"wide",context:"standalone"})}},i:function(t,e,s){const r=t.getDay(),n=r===0?7:r;switch(e){case"i":return String(n);case"ii":return m(n,e.length);case"io":return s.ordinalNumber(n,{unit:"day"});case"iii":return s.day(r,{width:"abbreviated",context:"formatting"});case"iiiii":return s.day(r,{width:"narrow",context:"formatting"});case"iiiiii":return s.day(r,{width:"short",context:"formatting"});case"iiii":default:return s.day(r,{width:"wide",context:"formatting"})}},a:function(t,e,s){const n=t.getHours()/12>=1?"pm":"am";switch(e){case"a":case"aa":return s.dayPeriod(n,{width:"abbreviated",context:"formatting"});case"aaa":return s.dayPeriod(n,{width:"abbreviated",context:"formatting"}).toLowerCase();case"aaaaa":return s.dayPeriod(n,{width:"narrow",context:"formatting"});case"aaaa":default:return s.dayPeriod(n,{width:"wide",context:"formatting"})}},b:function(t,e,s){const r=t.getHours();let n;switch(r===12?n=q.noon:r===0?n=q.midnight:n=r/12>=1?"pm":"am",e){case"b":case"bb":return s.dayPeriod(n,{width:"abbreviated",context:"formatting"});case"bbb":return s.dayPeriod(n,{width:"abbreviated",context:"formatting"}).toLowerCase();case"bbbbb":return s.dayPeriod(n,{width:"narrow",context:"formatting"});case"bbbb":default:return s.dayPeriod(n,{width:"wide",context:"formatting"})}},B:function(t,e,s){const r=t.getHours();let n;switch(r>=17?n=q.evening:r>=12?n=q.afternoon:r>=4?n=q.morning:n=q.night,e){case"B":case"BB":case"BBB":return s.dayPeriod(n,{width:"abbreviated",context:"formatting"});case"BBBBB":return s.dayPeriod(n,{width:"narrow",context:"formatting"});case"BBBB":default:return s.dayPeriod(n,{width:"wide",context:"formatting"})}},h:function(t,e,s){if(e==="ho"){let r=t.getHours()%12;return r===0&&(r=12),s.ordinalNumber(r,{unit:"hour"})}return I.h(t,e)},H:function(t,e,s){return e==="Ho"?s.ordinalNumber(t.getHours(),{unit:"hour"}):I.H(t,e)},K:function(t,e,s){const r=t.getHours()%12;return e==="Ko"?s.ordinalNumber(r,{unit:"hour"}):m(r,e.length)},k:function(t,e,s){let r=t.getHours();return r===0&&(r=24),e==="ko"?s.ordinalNumber(r,{unit:"hour"}):m(r,e.length)},m:function(t,e,s){return e==="mo"?s.ordinalNumber(t.getMinutes(),{unit:"minute"}):I.m(t,e)},s:function(t,e,s){return e==="so"?s.ordinalNumber(t.getSeconds(),{unit:"second"}):I.s(t,e)},S:function(t,e){return I.S(t,e)},X:function(t,e,s){const r=t.getTimezoneOffset();if(r===0)return"Z";switch(e){case"X":return wt(r);case"XXXX":case"XX":return W(r);case"XXXXX":case"XXX":default:return W(r,":")}},x:function(t,e,s){const r=t.getTimezoneOffset();switch(e){case"x":return wt(r);case"xxxx":case"xx":return W(r);case"xxxxx":case"xxx":default:return W(r,":")}},O:function(t,e,s){const r=t.getTimezoneOffset();switch(e){case"O":case"OO":case"OOO":return"GMT"+yt(r,":");case"OOOO":default:return"GMT"+W(r,":")}},z:function(t,e,s){const r=t.getTimezoneOffset();switch(e){case"z":case"zz":case"zzz":return"GMT"+yt(r,":");case"zzzz":default:return"GMT"+W(r,":")}},t:function(t,e,s){const r=Math.trunc(+t/1e3);return m(r,e.length)},T:function(t,e,s){return m(+t,e.length)}};function yt(t,e=""){const s=t>0?"-":"+",r=Math.abs(t),n=Math.trunc(r/60),i=r%60;return i===0?s+String(n):s+String(n)+e+m(i,2)}function wt(t,e){return t%60===0?(t>0?"-":"+")+m(Math.abs(t)/60,2):W(t,e)}function W(t,e=""){const s=t>0?"-":"+",r=Math.abs(t),n=m(Math.trunc(r/60),2),i=m(r%60,2);return s+n+e+i}const xt=(t,e)=>{switch(t){case"P":return e.date({width:"short"});case"PP":return e.date({width:"medium"});case"PPP":return e.date({width:"long"});case"PPPP":default:return e.date({width:"full"})}},Wt=(t,e)=>{switch(t){case"p":return e.time({width:"short"});case"pp":return e.time({width:"medium"});case"ppp":return e.time({width:"long"});case"pppp":default:return e.time({width:"full"})}},Vr=(t,e)=>{const s=t.match(/(P+)(p+)?/)||[],r=s[1],n=s[2];if(!n)return xt(t,e);let i;switch(r){case"P":i=e.dateTime({width:"short"});break;case"PP":i=e.dateTime({width:"medium"});break;case"PPP":i=e.dateTime({width:"long"});break;case"PPPP":default:i=e.dateTime({width:"full"});break}return i.replace("{{date}}",xt(r,e)).replace("{{time}}",Wt(n,e))},Yr={p:Wt,P:Vr},qr=/^D+$/,Gr=/^Y+$/,Kr=["D","DD","YY","YYYY"];function Xr(t){return qr.test(t)}function Qr(t){return Gr.test(t)}function Jr(t,e,s){const r=Zr(t,e,s);if(console.warn(r),Kr.includes(t))throw new RangeError(r)}function Zr(t,e,s){const r=t[0]==="Y"?"years":"days of the month";return`Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${r} to the input \`${s}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}const en=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,tn=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,sn=/^'([^]*?)'?$/,rn=/''/g,nn=/[a-zA-Z]/;function ie(t,e,s){var p,d,$,S;const r=Me(),n=r.locale??zr,i=r.firstWeekContainsDate??((d=(p=r.locale)==null?void 0:p.options)==null?void 0:d.firstWeekContainsDate)??1,a=r.weekStartsOn??((S=($=r.locale)==null?void 0:$.options)==null?void 0:S.weekStartsOn)??0,o=E(t,s==null?void 0:s.in);if(!ar(o))throw new RangeError("Invalid time value");let c=e.match(tn).map(k=>{const M=k[0];if(M==="p"||M==="P"){const De=Yr[M];return De(k,n.formatLong)}return k}).join("").match(en).map(k=>{if(k==="''")return{isToken:!1,value:"'"};const M=k[0];if(M==="'")return{isToken:!1,value:an(k)};if(bt[M])return{isToken:!0,value:k};if(M.match(nn))throw new RangeError("Format string contains an unescaped latin alphabet character `"+M+"`");return{isToken:!1,value:k}});n.localize.preprocessor&&(c=n.localize.preprocessor(o,c));const u={firstWeekContainsDate:i,weekStartsOn:a,locale:n};return c.map(k=>{if(!k.isToken)return k.value;const M=k.value;(Qr(M)||Xr(M))&&Jr(M,e,String(t));const De=bt[M[0]];return De(o,M,n.localize,u)}).join("")}function an(t){const e=t.match(sn);return e?e[1].replace(rn,"'"):t}function on(t,e){return tt(T(t,t),Rt(t))}function cn(t,e){return tt(t,It(Rt(t),1),e)}const ln=["09:00","09:30","10:00","10:30","11:00","11:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30"];function dn(t){let e=t;return()=>(e=e*1664525+1013904223&4294967295,(e>>>0)/4294967295)}function $t(t){let e=0;for(let s=0;s<t.length;s++){const r=t.charCodeAt(s);e=(e<<5)-e+r|0}return e}function Ue(t,e){const s=ie(e,"yyyy-MM-dd"),r=$t(t)^$t(s),n=dn(r);return ln.map((i,a)=>{const[o,c]=i.split(":").map(Number),u=c+30,p=u>=60?`${String(o+1).padStart(2,"0")}:${String(u-60).padStart(2,"0")}`:`${String(o).padStart(2,"0")}:${String(u).padStart(2,"0")}`;return{id:`${t}-${s}-${a}`,vetId:t,date:s,startTime:i,endTime:p,isAvailable:n()>.3}})}function un(){const t=new Date;return Array.from({length:14},(e,s)=>It(t,s))}const fe=[{id:"kemang",name:"ModernVet Kemang",address:"Jl. Kemang Raya No. 45, Jakarta Selatan",latitude:-6.2608,longitude:106.8138},{id:"radio-dalam",name:"ModernVet Radio Dalam",address:"Jl. Radio Dalam Raya No. 12, Jakarta Selatan",latitude:-6.25,longitude:106.789},{id:"kuningan",name:"ModernVet Kuningan",address:"Jl. HR Rasuna Said Kav. C-22, Jakarta Selatan",latitude:-6.23,longitude:106.8275},{id:"pik",name:"ModernVet PIK",address:"Pantai Indah Kapuk, Jakarta Utara",latitude:-6.103,longitude:106.742}];function kt(t,e){const r=ve(e.latitude-t.latitude),n=ve(e.longitude-t.longitude),i=ve(t.latitude),a=ve(e.latitude),o=Math.sin(r/2)*Math.sin(r/2)+Math.sin(n/2)*Math.sin(n/2)*Math.cos(i)*Math.cos(a);return 6371*(2*Math.atan2(Math.sqrt(o),Math.sqrt(1-o)))}function ve(t){return t*Math.PI/180}function hn(t,e){if(e.length===0)return null;let s=e[0],r=kt(t,{latitude:e[0].latitude,longitude:e[0].longitude});for(let n=1;n<e.length;n++){const i=kt(t,{latitude:e[n].latitude,longitude:e[n].longitude});i<r&&(r=i,s=e[n])}return s}function pn(){return new Promise((t,e)=>{if(!navigator.geolocation){e(new Error("Geolocation is not supported by this browser."));return}navigator.geolocation.getCurrentPosition(s=>{t({latitude:s.coords.latitude,longitude:s.coords.longitude})},s=>{e(s)},{enableHighAccuracy:!0,timeout:1e4,maximumAge:0})})}var mn=Object.defineProperty,vn=Object.getOwnPropertyDescriptor,st=(t,e,s,r)=>{for(var n=r>1?void 0:r?vn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&mn(e,s,n),n};let he=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this),this._finding=!1,this._nearestId=null}connectedCallback(){super.connectedCallback(),this.store.state.selectedClinicId||this._autoSelectNearest()}render(){const t=this.i18n.t.vet,e=this.store.state.selectedClinicId;return l`
      <div class="label">${f.mapPin} ${t.selectClinic}</div>
      ${this._finding?l`<div class="finding">${f.loader} ${t.findingNearest}</div>`:""}
      <div class="clinics">
        ${fe.map(s=>l`
            <div
              class="clinic ${e===s.id?"selected":""}"
              @click=${()=>this.store.store.setSelectedClinicId(s.id)}
            >
              <div class="pin">${f.mapPin}</div>
              <div class="clinic-info">
                <div class="clinic-name">${s.name}</div>
                <div class="clinic-address">${s.address}</div>
              </div>
              ${this._nearestId===s.id?l`<span class="nearest-badge">${t.nearestToYou}</span>`:""}
              ${e===s.id?l`<span class="check">${f.check}</span>`:""}
            </div>
          `)}
      </div>
    `}async _autoSelectNearest(){this._finding=!0;try{const t=await pn(),e=hn(t,fe);e&&(this._nearestId=e.id,this.store.store.setSelectedClinicId(e.id))}catch{this.store.store.setSelectedClinicId(fe[0].id)}finally{this._finding=!1}}};he.styles=[w,b`
      :host { display: block; }

      .label {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .label svg { width: 18px; height: 18px; color: var(--mv-primary); }

      .finding {
        font-size: 12px;
        color: var(--mv-primary);
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .finding svg { width: 14px; height: 14px; animation: spin 1s linear infinite; }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .nearest-badge {
        font-size: 11px;
        color: var(--mv-primary);
        background: var(--mv-primary-light);
        padding: 2px 8px;
        border-radius: 10px;
        font-weight: 600;
        margin-left: auto;
      }

      .clinics {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .clinic {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .clinic:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .clinic.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .pin {
        width: 36px;
        height: 36px;
        border-radius: var(--mv-radius-sm);
        background: var(--mv-muted);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--mv-muted-foreground);
        flex-shrink: 0;
      }

      .clinic.selected .pin {
        background: rgba(0, 122, 180, 0.15);
        color: var(--mv-primary);
      }

      .pin svg { width: 18px; height: 18px; }

      .clinic-info { flex: 1; min-width: 0; }

      .clinic-name {
        font-size: 14px;
        font-weight: 700;
      }

      .clinic-address {
        font-size: 12px;
        color: var(--mv-muted-foreground);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
      }
    `];st([Se()],he.prototype,"_finding",2);st([Se()],he.prototype,"_nearestId",2);he=st([y("mv-clinic-select")],he);var gn=Object.getOwnPropertyDescriptor,fn=(t,e,s,r)=>{for(var n=r>1?void 0:r?gn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let He=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=un(),s=this.store.state.selectedDate;return l`
      <div class="label">${f.calendar} ${t.vet.selectDate}</div>
      <div class="dates">
        ${e.map(r=>{const n=tt(r,s);let i=ie(r,"MMM");return on(r)?i=t.common.today:cn(r)&&(i=t.common.tomorrow),l`
            <button
              class="date-btn ${n?"selected":""}"
              @click=${()=>this.store.store.setSelectedDate(r)}
            >
              <span class="date-day">${ie(r,"EEE")}</span>
              <span class="date-num">${ie(r,"d")}</span>
              <span class="date-label">${i}</span>
            </button>
          `})}
      </div>
    `}};He.styles=[w,b`
      :host { display: block; }

      .label {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .label svg { width: 18px; height: 18px; color: var(--mv-primary); }

      .dates {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        -ms-overflow-style: none;
        scrollbar-width: none;
        padding: 2px 0;
      }

      .dates::-webkit-scrollbar { display: none; }

      .date-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 12px;
        min-width: 64px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
        font-family: var(--mv-font);
      }

      .date-btn:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .date-btn.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary);
        color: white;
      }

      .date-day {
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--mv-muted-foreground);
      }

      .date-btn.selected .date-day { color: rgba(255,255,255,0.8); }

      .date-num {
        font-size: 18px;
        font-weight: 800;
      }

      .date-label {
        font-size: 10px;
        color: var(--mv-muted-foreground);
        font-weight: 600;
      }

      .date-btn.selected .date-label { color: rgba(255,255,255,0.8); }
    `];He=fn([y("mv-date-picker")],He);var bn=Object.defineProperty,yn=Object.getOwnPropertyDescriptor,Y=(t,e,s,r)=>{for(var n=r>1?void 0:r?yn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&bn(e,s,n),n};let j=class extends v{constructor(){super(...arguments),this.vetId="",this.name="",this.avatar="",this.specializations="",this.availableSlots=0,this.selected=!1,this.i18n=new P(this)}render(){const t=this.i18n.t,e=t.common.slotsAvailable.replace("{count}",String(this.availableSlots));return l`
      <div class="card ${this.selected?"selected":""}" @click=${this._select}>
        <img class="avatar" src=${this.avatar} alt=${this.name} />
        <div class="info">
          <div class="name">${this.name}</div>
          <div class="spec">${this.specializations||t.vet.generalPractitioner}</div>
          <div class="slots">${e}</div>
        </div>
        ${this.selected?l`<span class="check">${f.checkCircle}</span>`:""}
      </div>
    `}_select(){this.dispatchEvent(new CustomEvent("vet-selected",{detail:this.vetId}))}};j.styles=[w,b`
      :host { display: block; }

      .card {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-lg);
        background: var(--mv-surface);
        cursor: pointer;
        transition: all 200ms ease;
      }

      .card:hover {
        border-color: var(--mv-primary-placeholder);
      }

      .card.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary-light);
      }

      .avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
        flex-shrink: 0;
      }

      .info { flex: 1; min-width: 0; }

      .name {
        font-size: 14px;
        font-weight: 700;
      }

      .spec {
        font-size: 12px;
        color: var(--mv-muted-foreground);
      }

      .slots {
        font-size: 11px;
        color: var(--mv-primary);
        font-weight: 600;
        margin-top: 2px;
      }

      .check {
        color: var(--mv-primary);
        display: flex;
      }
    `];Y([h()],j.prototype,"vetId",2);Y([h()],j.prototype,"name",2);Y([h()],j.prototype,"avatar",2);Y([h()],j.prototype,"specializations",2);Y([h({type:Number})],j.prototype,"availableSlots",2);Y([h({type:Boolean})],j.prototype,"selected",2);j=Y([y("mv-vet-card")],j);var wn=Object.defineProperty,xn=Object.getOwnPropertyDescriptor,me=(t,e,s,r)=>{for(var n=r>1?void 0:r?xn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=(r?a(e,s,n):a(n))||n);return r&&n&&wn(e,s,n),n};let V=class extends v{constructor(){super(...arguments),this.slotId="",this.time="",this.selected=!1,this.available=!0}render(){return l`
      <button
        class=${this.selected?"selected":""}
        ?disabled=${!this.available}
        @click=${this._select}
      >${this.time}</button>
    `}_select(){this.available&&this.dispatchEvent(new CustomEvent("slot-selected",{detail:this.slotId}))}};V.styles=[w,b`
      :host { display: inline-block; }

      button {
        padding: 8px 16px;
        border: 1.5px solid var(--mv-border-light);
        border-radius: var(--mv-radius-md);
        background: var(--mv-surface);
        font-family: var(--mv-font);
        font-size: 13px;
        font-weight: 600;
        color: var(--mv-foreground);
        cursor: pointer;
        transition: all 200ms ease;
        white-space: nowrap;
      }

      button:hover:not(:disabled) {
        border-color: var(--mv-primary-placeholder);
      }

      button.selected {
        border-color: var(--mv-primary);
        background: var(--mv-primary);
        color: white;
      }

      button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        text-decoration: line-through;
      }
    `];me([h()],V.prototype,"slotId",2);me([h()],V.prototype,"time",2);me([h({type:Boolean})],V.prototype,"selected",2);me([h({type:Boolean})],V.prototype,"available",2);V=me([y("mv-time-slot")],V);var $n=Object.getOwnPropertyDescriptor,kn=(t,e,s,r)=>{for(var n=r>1?void 0:r?$n(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Ve=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=this.store.state,s=e.selectedClinicId,r=s?er(s):[],n=e.selectedVetId,a=e.isExistingUser?t.common.confirmBooking:t.common.continue;return l`
      <div class="title">${t.vet.title}</div>
      <div class="subtitle">${t.vet.subtitle}</div>

      <div class="section">
        <mv-clinic-select></mv-clinic-select>
      </div>

      ${s?l`
        <div class="section">
          <mv-date-picker></mv-date-picker>
        </div>

        <div class="section">
          <div class="section-label">${f.stethoscope} ${t.vet.availableVets}</div>
          <div class="vets-list">
            ${r.map(o=>{const u=Ue(o.id,e.selectedDate).filter(p=>p.isAvailable).length;return l`
                <mv-vet-card
                  vetId=${o.id}
                  name=${o.name}
                  avatar=${o.avatar}
                  specializations=${o.specializations.join(", ")}
                  .availableSlots=${u}
                  ?selected=${n===o.id}
                  @vet-selected=${p=>x.setSelectedVetId(p.detail)}
                ></mv-vet-card>
              `})}
          </div>
        </div>

        ${n?l`
          <div class="section">
            <div class="section-label">${f.clock} ${t.vet.selectTime}</div>
            <div class="time-grid">
              ${Ue(n,e.selectedDate).map(o=>l`
                  <mv-time-slot
                    slotId=${o.id}
                    time=${o.startTime}
                    ?available=${o.isAvailable}
                    ?selected=${e.selectedTimeSlotId===o.id}
                    @slot-selected=${c=>x.setSelectedTimeSlotId(c.detail)}
                  ></mv-time-slot>
                `)}
            </div>
          </div>
        `:""}
      `:""}

      <div class="footer">
        <div class="back">
          <mv-button variant="outline" @click=${()=>x.goToPreviousScreen()}>
            ${f.arrowLeft}
            ${t.common.back}
          </mv-button>
        </div>
        <div class="next">
          <mv-button
            size="lg"
            ?disabled=${!x.canProceedFromVetSelection}
            @click=${()=>x.goToNextScreen()}
          >
            ${a} ${f.arrowRight}
          </mv-button>
        </div>
      </div>
    `}};Ve.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
        margin-bottom: 20px;
      }

      .section {
        margin-bottom: 20px;
      }

      .section-label {
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 8px;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .section-label svg { width: 18px; height: 18px; color: var(--mv-primary); }

      .vets-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .time-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .footer {
        display: flex;
        gap: 8px;
        margin-top: 24px;
      }

      .footer .back { flex: 0 0 auto; }
      .footer .next { flex: 1; }
    `];Ve=kn([y("mv-vet-screen")],Ve);var _n=Object.getOwnPropertyDescriptor,Pn=(t,e,s,r)=>{for(var n=r>1?void 0:r?_n(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Ye=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.i18n.t,e=this.store.state;return l`
      <div class="title">${t.otp.verifyTitle}</div>
      <div class="subtitle">
        ${t.otp.verifySubtitle}
        <span class="phone-display">${e.phone}</span>
      </div>

      <div class="otp-section">
        <mv-otp-field
          label=${t.otp.enterCode}
          .value=${e.otp}
          successMessage=${e.otp.length===6?t.otp.verified:""}
          hint=${t.otp.codeSentGeneric}
          .showResend=${!0}
          resendText=${t.otp.resend}
          resendAction=${t.otp.resendAction}
          @otp-changed=${s=>x.setOtp(s.detail)}
        ></mv-otp-field>
      </div>

      <div class="footer">
        <div class="back">
          <mv-button variant="outline" @click=${()=>x.goToPreviousScreen()}>
            ${f.arrowLeft}
            ${t.common.back}
          </mv-button>
        </div>
        <div class="next">
          <mv-button
            size="lg"
            ?disabled=${!x.canProceedFromOtp}
            @click=${()=>x.goToNextScreen()}
          >
            ${t.common.confirmBooking} ${f.arrowRight}
          </mv-button>
        </div>
      </div>
    `}};Ye.styles=[w,b`
      :host { display: block; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
        margin-bottom: 24px;
      }

      .phone-display {
        font-weight: 700;
        color: var(--mv-foreground);
      }

      .otp-section {
        margin-bottom: 24px;
      }

      .footer {
        display: flex;
        gap: 8px;
        margin-top: 24px;
      }

      .footer .back { flex: 0 0 auto; }
      .footer .next { flex: 1; }
    `];Ye=Pn([y("mv-otp-screen")],Ye);var Sn=Object.getOwnPropertyDescriptor,Cn=(t,e,s,r)=>{for(var n=r>1?void 0:r?Sn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let qe=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){var u,p;const t=this.i18n.t,e=this.store.state,s=fe.find(d=>d.id===e.selectedClinicId),r=Le.find(d=>d.id===e.selectedVetId),n=At.filter(d=>e.selectedReasons.includes(d.id)),i=e.selectedVetId?Ue(e.selectedVetId,e.selectedDate).find(d=>d.id===e.selectedTimeSlotId):null,a={vaccination:t.reasons.vaccination,checkup:t.reasons.checkup,grooming:t.reasons.groomingName,dental:t.reasons.dentalCare,"skin-issue":t.reasons.skinIssues,digestive:t.reasons.digestive,injury:t.reasons.injury,surgery:t.reasons.surgeryConsult,neutering:t.reasons.spayNeuter,deworming:t.reasons.deworming,"flea-tick":t.reasons.fleaTick,"eye-issue":t.reasons.eyeProblems};let o="";if(e.isExistingUser&&e.existingUser){const d=e.existingUser.pets.find($=>$.id===e.selectedPetId);d&&(o=`${((u=we.find(S=>S.id===d.species))==null?void 0:u.emoji)??""} ${d.name}`)}else o=`${((p=we.find($=>$.id===e.newPetSpecies))==null?void 0:p.emoji)??""} ${e.newPetName}`;const c=t.success.subtitle.replace("{phone}",e.phone);return l`
      <div class="hero">
        <div class="check-icon">${f.checkCircle}</div>
        <div class="title">${t.success.title}</div>
        <div class="subtitle">${c}</div>
      </div>

      <div class="card">
        <div class="row">
          <span class="row-label">${t.success.pet}</span>
          <span class="row-value">${o}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.veterinarian}</span>
          <span class="row-value">${(r==null?void 0:r.name)??""}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.location}</span>
          <span class="row-value">${(s==null?void 0:s.name)??""}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.date}</span>
          <span class="row-value">${ie(e.selectedDate,"EEEE, MMMM d, yyyy")}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.time}</span>
          <span class="row-value">${i?`${i.startTime} - ${i.endTime}`:""}</span>
        </div>
        <div class="row">
          <span class="row-label">${t.success.reasonsForVisit}</span>
          <div class="reasons-list">
            ${n.map(d=>l`<span class="reason-badge">${a[d.id]??d.name}</span>`)}
          </div>
        </div>
      </div>

      <mv-button size="lg" @click=${this._bookAnother}>
        ${t.success.bookAnother}
      </mv-button>
    `}_bookAnother(){x.reset()}};qe.styles=[w,b`
      :host { display: block; }

      .hero {
        text-align: center;
        margin-bottom: 24px;
      }

      .check-icon {
        width: 64px;
        height: 64px;
        background: var(--mv-success-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        color: var(--mv-success);
      }

      .check-icon svg { width: 32px; height: 32px; }

      .title {
        font-size: 22px;
        font-weight: 800;
        letter-spacing: -0.5px;
        margin-bottom: 4px;
      }

      .subtitle {
        font-size: 14px;
        color: var(--mv-muted-foreground);
      }

      .card {
        background: var(--mv-surface);
        border: 1px solid var(--mv-border-light);
        border-radius: var(--mv-radius-xl);
        padding: 20px;
        margin-bottom: 24px;
      }

      .row {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid var(--mv-border-light);
      }

      .row:last-child { border-bottom: none; }

      .row-label {
        font-size: 13px;
        color: var(--mv-muted-foreground);
        font-weight: 600;
      }

      .row-value {
        font-size: 13px;
        font-weight: 700;
        text-align: right;
        max-width: 60%;
      }

      .reasons-list {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        justify-content: flex-end;
      }

      .reason-badge {
        font-size: 11px;
        background: var(--mv-primary-light);
        color: var(--mv-primary);
        padding: 2px 8px;
        border-radius: 10px;
        font-weight: 600;
      }
    `];qe=Cn([y("mv-success-screen")],qe);var Mn=Object.getOwnPropertyDescriptor,Dn=(t,e,s,r)=>{for(var n=r>1?void 0:r?Mn(e,s):e,i=t.length-1,a;i>=0;i--)(a=t[i])&&(n=a(n)||n);return n};let Ge=class extends v{constructor(){super(...arguments),this.store=new D(this),this.i18n=new P(this)}render(){const t=this.store.state.currentScreen;return l`
      <div class="header">
        <div class="brand">
          <div class="brand-icon">M</div>
          ${this.i18n.t.app.brand}
        </div>
        <mv-language-switcher></mv-language-switcher>
      </div>

      <div class="progress-wrapper">
        <mv-progress-bar></mv-progress-bar>
      </div>

      <div class="screen-container">
        <div class="screen" .key=${t}>
          ${this._renderScreen()}
        </div>
      </div>
    `}_renderScreen(){switch(this.store.state.currentScreen){case"patient":return l`<mv-patient-screen></mv-patient-screen>`;case"reasons":return l`<mv-reasons-screen></mv-reasons-screen>`;case"vet-selection":return l`<mv-vet-screen></mv-vet-screen>`;case"otp":return l`<mv-otp-screen></mv-otp-screen>`;case"success":return l`<mv-success-screen></mv-success-screen>`}}updated(t){var s;super.updated(t);const e=(s=this.shadowRoot)==null?void 0:s.querySelector(".screen");e&&e.animate([{opacity:0,transform:"translateX(20px)"},{opacity:1,transform:"translateX(0)"}],{duration:250,easing:"ease-out"})}};Ge.styles=[w,b`
      :host {
        display: block;
        width: 100%;
        max-width: 480px;
        min-height: 100dvh;
        background: var(--mv-background);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px 12px;
        position: sticky;
        top: 0;
        background: var(--mv-background);
        z-index: 10;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 20px;
        font-weight: 800;
        color: var(--mv-primary);
      }

      .brand-icon {
        width: 28px;
        height: 28px;
        background: var(--mv-primary);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 16px;
      }

      .progress-wrapper {
        padding: 0 20px 16px;
      }

      .screen-container {
        padding: 0 20px 24px;
        position: relative;
      }

      .screen {
        animation: fadeSlideIn 250ms ease-out;
      }

      @keyframes fadeSlideIn {
        from {
          opacity: 0;
          transform: translateX(20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `];Ge=Dn([y("mv-app")],Ge);
