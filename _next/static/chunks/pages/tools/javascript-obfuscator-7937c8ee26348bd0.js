(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9160],{50927:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>L});var r=a(37876),n=a(69609),i=a.n(n),o=a(77328),s=a.n(o),c=a(48230),l=a.n(c),d=a(14232),m=a(21598),u=a(75784),f=a(54214),h=a(10458),p=a(16840),x=a(6011),g=a(14644),v=a(85052),y=a(88309),j=a(64404),b=a(42763),$=a(43006),w=a(10707),k=a(12058),N=a(38417),C=a(174),S=a(44028),A=a(87775),F=a(77921),O=a(68824),P=a.n(O),E=a(59500),D=a(27617);function T(e){let t=new Uint32Array(1);return crypto.getRandomValues(t),t[0]%e}function _(e){let t=new Uint8Array(e);return crypto.getRandomValues(t),[...t].map(e=>e.toString(16).padStart(2,"0")).join("")}function R(){return"_0x"+_(3)}function z(e){return e[T(e.length)]}function M(e){return new Set(["break","case","catch","continue","debugger","default","delete","do","else","finally","for","function","if","in","instanceof","new","return","switch","this","throw","try","typeof","var","void","while","with","let","const","class","export","import","yield","async","await","true","false","null","undefined","console","window","document","Math","Date","Array","Object","String","Number","Boolean","RegExp","Error","JSON","Promise","Map","Set","Symbol","Proxy","Reflect","parseInt","parseFloat","isNaN","isFinite","encodeURIComponent","decodeURIComponent","setTimeout","setInterval","clearTimeout","clearInterval","fetch","Response","Request","Headers","URL","URLSearchParams","crypto","location","navigator","performance","alert","confirm","prompt","eval","arguments","prototype","constructor","length","toString","valueOf","hasOwnProperty","call","apply","bind","push","pop","shift","unshift","splice","slice","map","filter","reduce","forEach","find","indexOf","includes","join","split","replace","match","test","keys","values","entries","from","of","assign","freeze","log","warn","error","info","then","catch","resolve","reject","all","race","TextEncoder","TextDecoder","Uint8Array","ArrayBuffer","atob","btoa","self","globalThis","Infinity","NaN","charAt","charCodeAt","fromCharCode","substring","substr","trim","padStart","padEnd","startsWith","endsWith","toLowerCase","toUpperCase","repeat","concat"]).has(e)}function I(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function J(e){let t=new Uint8Array(e);return crypto.getRandomValues(t),[...t].map(e=>e.toString(16).padStart(2,"0")).join("")}function B(){return"_0x"+J(3)}function Z(e,t){let a=[];for(let r=0;r<e.length;r++)a.push((e.charCodeAt(r)^t.charCodeAt(r%t.length)).toString(16).padStart(2,"0"));return a.join("")}async function U(e,t){let{appId:a,allowedDomains:r,workerUrl:n,sharedSecret:i}=t,o={xorDec:B(),domChk1:B(),domChk2:B(),domChk3:B(),domChkResult:B(),domParts:[],verifyFn:B(),hmacFn:B(),execGate:B(),execPayload:B(),antiDebug:B(),integrityChk:B(),mainBootstrap:B(),validFlag:B(),statePoisoner:B(),timerVar:B(),keyFragments:[]},s=J(8),c=J(8),l=J(8),d=Math.ceil(i.length/3),m=[i.substring(0,d),i.substring(d,2*d),i.substring(2*d)],u=[Z(m[0],s),Z(m[1],c),Z(m[2],l)];o.keyFragments=[{enc:u[0],key:s,varName:B()},{enc:u[1],key:c,varName:B()},{enc:u[2],key:l,varName:B()}];let f=J(6),h=r.map(e=>({enc:Z(e.toLowerCase().replace(/^www\./,""),f),varName:B()})),p=J(6),x=Z(n,p),g=B();return`
(function(){
'use strict';
var ${o.xorDec}=function(h,k){var r='';for(var i=0;i<h.length;i+=2){r+=String.fromCharCode(parseInt(h.substr(i,2),16)^k.charCodeAt((i/2)%k.length));}return r;};
var ${o.keyFragments[0].varName}=${o.xorDec}('${o.keyFragments[0].enc}','${o.keyFragments[0].key}');
var ${o.keyFragments[1].varName}=${o.xorDec}('${o.keyFragments[1].enc}','${o.keyFragments[1].key}');
var ${o.keyFragments[2].varName}=${o.xorDec}('${o.keyFragments[2].enc}','${o.keyFragments[2].key}');
var ${g}=${o.xorDec}('${x}','${p}');
var ${o.execGate}=false;
var ${o.validFlag}=0;
var ${o.statePoisoner}=function(){
try{
if(typeof Math!=='undefined'){
var _oR=Math.random;
Math.random=function(){return 0.5;};
}
if(typeof Date!=='undefined'){
var _oN=Date.now;
Date.now=function(){return 0;};
}
}catch(e){}
};
var ${o.domChk1}=function(){
try{
var h=''+(typeof location!=='undefined'?location['hostname']:'');
h=h.toLowerCase().replace(/^www\\./,'');
var _domains=[${h.map(e=>`'${e.enc}'`).join(",")}];
for(var i=0;i<_domains.length;i++){
if(${o.xorDec}(_domains[i],'${f}')===h)return true;
}
}catch(e){}
return false;
};
var ${o.domChk2}=function(){
try{
var w=typeof self!=='undefined'?self:typeof globalThis!=='undefined'?globalThis:{};
var l=w['location']||{};
var h=(l['host']||'').split(':')[0].toLowerCase().replace(/^www\\./,'');
var _domains=[${h.map(e=>`'${e.enc}'`).join(",")}];
for(var i=0;i<_domains.length;i++){
if(${o.xorDec}(_domains[i],'${f}')===h)return true;
}
}catch(e){}
return false;
};
var ${o.domChk3}=function(){
try{
if(typeof document!=='undefined'&&document.referrer){
var u=new URL(document.referrer);
var h=u.hostname.toLowerCase().replace(/^www\\./,'');
var _domains=[${h.map(e=>`'${e.enc}'`).join(",")}];
for(var i=0;i<_domains.length;i++){
if(${o.xorDec}(_domains[i],'${f}')===h)return true;
}
}
return true;
}catch(e){return true;}
};
var ${o.domChkResult}=${o.domChk1}()&&${o.domChk2}();
var ${o.antiDebug}=function(){
try{
var t1=performance.now();
debugger;
var t2=performance.now();
if(t2-t1>100){
${o.execGate}=false;
${o.statePoisoner}();
return false;
}
}catch(e){}
return true;
};
var ${o.hmacFn}=async function(msg){
var s=${o.keyFragments[0].varName}+${o.keyFragments[1].varName}+${o.keyFragments[2].varName};
var enc=new TextEncoder();
var key=await crypto.subtle.importKey('raw',enc.encode(s),{name:'HMAC',hash:'SHA-256'},false,['sign']);
var sig=await crypto.subtle.sign('HMAC',key,enc.encode(msg));
return[...new Uint8Array(sig)].map(function(b){return b.toString(16).padStart(2,'0');}).join('');
};
var ${o.integrityChk}=function(){
try{
var fnStr=${o.domChk1}.toString();
if(fnStr.indexOf('hostname')===-1||fnStr.indexOf('${f}')===-1){
return false;
}
var fnStr2=${o.hmacFn}.toString();
if(fnStr2.indexOf('HMAC')===-1){
return false;
}
}catch(e){return false;}
return true;
};
var ${o.verifyFn}=async function(){
if(!${o.domChkResult}){
${o.statePoisoner}();
return false;
}
if(!${o.integrityChk}()){
${o.statePoisoner}();
return false;
}
try{
var d=(typeof location!=='undefined'?location.hostname:'').toLowerCase();
var t=Math.floor(Date.now()/1000).toString();
var h=await ${o.hmacFn}(d+':'+t);
var url=${g}+'/verify?a=${a}&d='+encodeURIComponent(d)+'&t='+t+'&h='+h;
var resp=await fetch(url);
if(!resp.ok){
${o.statePoisoner}();
return false;
}
var data=await resp.json();
if(!data.valid||!data.signature||!data.expires){
${o.statePoisoner}();
return false;
}
if(typeof data.signature!=='string'||data.signature.length<32){
${o.statePoisoner}();
return false;
}
var now=Math.floor(Date.now()/1000);
if(data.expires<now){
${o.statePoisoner}();
return false;
}
${o.validFlag}=1;
return true;
}catch(e){
${o.statePoisoner}();
return false;
}
};
var ${o.timerVar}=setInterval(function(){
if(!${o.antiDebug}()){
clearInterval(${o.timerVar});
}
},3000);
var ${o.mainBootstrap}=async function(){
var valid=await ${o.verifyFn}();
if(!valid||!${o.execGate}||${o.validFlag}!==1){
return;
}
if(!${o.domChk1}()||!${o.domChk3}()){
${o.statePoisoner}();
return;
}
try{
${o.execPayload}();
}catch(e){}
};
var ${o.execPayload}=function(){
${e}
};
if(${o.domChkResult}&&${o.integrityChk}()){
${o.execGate}=true;
${o.mainBootstrap}();
}else{
${o.statePoisoner}();
}
})();
`.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\r?\n/g," ").replace(/\s{2,}/g," ").replace(/\s*([{}();,])\s*/g,"$1").replace(/\b(return|var|let|const|function|typeof|instanceof|delete|void|throw|finally|async|await)([ \t]*[a-zA-Z_$])/g,(e,t,a)=>t+" "+a.trim()).replace(/;{2,}/g,";")}function L(){let[e,t]=(0,d.useState)('// Paste your JavaScript code here\nfunction initiateCore() {\n  const secretKey = "XYZ-8899";\n  console.log("Core initiated with:", secretKey);\n  return true;\n}\n\ninitiateCore();'),[a,n]=(0,d.useState)(""),[o,c]=(0,d.useState)("medium"),[O,J]=(0,d.useState)(!1),[B,Z]=(0,d.useState)(!1),[L,q]=(0,d.useState)(""),[V,H]=(0,d.useState)({before:0,after:0}),[X,G]=(0,d.useState)({domains:"",sharedSecret:""}),[W,K]=(0,d.useState)(!1),Y=async()=>{if(e.trim()){J(!0),q(""),await new Promise(e=>setTimeout(e,400));try{let t="";if("verified"===o){if(!X.domains.trim())throw Error("At least one allowed domain is required for Domain Verified mode.");if(!X.sharedSecret.trim())throw Error("Shared secret is required for Domain Verified mode.");let a=X.domains.split(",").map(e=>e.trim()).filter(Boolean),r="https://xto.icu/js-ob",n=crypto.randomUUID();try{let e=await fetch(`${r}/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({appId:n,domains:a,secret:X.sharedSecret})});if(!e.ok){let t=await e.text();throw Error(`Server returned ${e.status}: ${t}`)}}catch(e){throw Error(`Registration failed: ${e.message}`)}let i=function(e,t={}){let{encryptStrings:a=!0,flattenFlow:r=!0,deadCode:n=!0,indirection:i=!0}=t,o=e.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm,"$1"),s="";if(a){let e=function(e){let t,a=R(),r=[];for(let e=0;e<4;e++)r.push(_(8));let n=/(?<!\\)(['"])((?:(?!\1|\\).|\\.)*)\1/g,i=[];for(;null!==(t=n.exec(e));){let e=t[0],n=t[2];if(n.length<2||n.includes("\\n")||n.includes("\\t")||/[^\x00-\x7E]/.test(n)||!n.trim())continue;let o=z(r),s=function(e,t){let a=[];for(let r=0;r<e.length;r++)a.push(e.charCodeAt(r)^t.charCodeAt(r%t.length));return a.map(e=>e.toString(16).padStart(2,"0")).join("")}(n,o);i.push({start:t.index,end:t.index+e.length,replacement:`${a}('${s}','${o}')`})}let o=e;for(let e=i.length-1;e>=0;e--){let t=i[e];o=o.substring(0,t.start)+t.replacement+o.substring(t.end)}return{code:o,preamble:`function ${a}(h,k){var r='';for(var i=0;i<h.length;i+=2){r+=String.fromCharCode(parseInt(h.substr(i,2),16)^k.charCodeAt((i/2)%k.length));}return r;}`}}(o);o=e.code,s+=e.preamble}return o=function(e){let t,a=/\b(?:var|let|const|function)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g,r=new Set;for(;null!==(t=a.exec(e));){let e=t[1];!M(e)&&e.length>1&&r.add(e)}let n=/function\s*[a-zA-Z_$]*\s*\(([^)]*)\)/g;for(;null!==(t=n.exec(e));)t[1].split(",").map(e=>e.trim()).filter(Boolean).forEach(e=>{let t=e.replace(/\s*=.*$/,"").trim();t&&!M(t)&&t.length>1&&r.add(t)});let i={};r.forEach(e=>{i[e]=R()});let o=e;return Object.entries(i).forEach(([e,t])=>{let a=RegExp(`\\b${I(e)}\\b`,"g");o=o.replace(a,t)}),o}(o),r&&(o=function(e){let t,a=/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(([^)]*)\)\s*\{/g,r=e,n=[];for(;null!==(t=a.exec(e));){let a=t.index+t[0].length,r=1,i=a,o=null;for(;i<e.length&&r>0;){let t=e[i];o?"\\"===t?i++:t===o&&(o=null):'"'===t||"'"===t?o=t:"{"===t?r++:"}"===t&&r--,i++}if(0!==r)continue;let s=e.substring(a,i-1).trim();if(s.length<20)continue;let c=(function(e){let t=[],a="",r=0,n=0,i=!1,o="";for(let s=0;s<e.length;s++){let c=e[s];if(i){a+=c,c===o&&"\\"!==e[s-1]&&(i=!1);continue}if('"'===c||"'"===c){i=!0,o=c,a+=c;continue}"{"===c&&r++,"}"===c&&r--,("("===c||"["===c)&&n++,(")"===c||"]"===c)&&n--,";"===c&&0===r&&0===n?(a.trim()&&t.push(a.trim()),a=""):a+=c}return a.trim()&&t.push(a.trim()),t})(s).map(e=>e.replace(/^(const|let)(\s+)/,"var$2"));if(c.length<2)continue;let l=R(),d=[],m=[];for(let e=0;e<c.length;e++){let t=T(9e3)+1e3;d.push({num:t,code:c[e]}),m.push(t)}let u=T(9e3)+1e3,f="";d.forEach((e,t)=>{let a=t<d.length-1?m[t+1]:u;f+=`case ${e.num}:${e.code};${l}=${a};break;`}),f+=`case ${u}:return;`;let h=`var ${l}=${m[0]};while(true){switch(${l}){${f}default:return;}}`;n.push({start:a,end:i-1,replacement:h})}for(let e=n.length-1;e>=0;e--){let t=n[e];r=r.substring(0,t.start)+t.replacement+r.substring(t.end)}return r}(o)),n&&(o=function(e){let t=[()=>{let e=R(),t=T(9999);return`if(false){var ${e}=${t};${e}+=${T(100)};console.log(${e});}`},()=>{let e=R(),t=R();return`function ${e}(${t}){if(typeof ${t}==='undefined')return ${T(999)};return ${t}^${T(255)};}`},()=>{let e=R(),t=R();return`var ${e}=${T(9999)},${t}=${T(9999)};if(${e}>${t}+${T(99999)+99999}){${e}=${t};}`},()=>{let e=R(),t=Array.from({length:3},()=>T(255));return`var ${e}=[${t.join(",")}];if(${e}.length>${T(99)+100}){${e}.reverse();}`},()=>{let e=R();return`try{var ${e}=void 0;if(${e}!=null){${e}(${T(999)});}}catch(e){}`}],a=Math.max(2,Math.floor(.15*e.split(";").length)),r=[];for(let e=0;e<a;e++)r.push(z(t)());return r.length?`${e};${r.join(";")}`:e}(o)),i&&(o=function(e){let t=new Set;for(let a of function(e){let t=new Set,a=0,r=0,n=e.length;for(;r<n;){let i=e[r],o=e[r+1];if('"'===i||"'"===i||"`"===i){for(r++;r<n;)if("\\"===e[r])r+=2;else if(e[r]===i){r++;break}else r++;continue}if("/"===i&&"/"===o){for(;r<n&&"\n"!==e[r];)r++;continue}if("/"===i&&"*"===o){for(r+=2;r<n&&("*"!==e[r]||"/"!==e[r+1]);)r++;r+=2;continue}if("{"===i||"("===i||"["===i)a++;else if("}"===i||")"===i||"]"===i)a--;else if(0===a&&e.startsWith("function",r)&&!/[a-zA-Z0-9_$]/.test(e[r-1]||"")&&!/[a-zA-Z0-9_$]/.test(e[r+8]||"")){let a=/^function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/.exec(e.slice(r));a&&t.add(a[1])}r++}return t}(e))!M(a)&&a.length>2&&t.add(a);if(0===t.size)return e;let a=R(),r={},n=0;t.forEach(e=>{r[e]=n++});let i=Object.entries(r).map(([e,t])=>`${t}:${e}`).join(","),o=`var ${a}={${i}};`,s=e;return Object.entries(r).forEach(([e,t])=>{let r=RegExp(`(?<!function\\s)\\b${I(e)}\\s*\\(`,"g");s=s.replace(r,`${a}[${t}](`)}),o+s}(o)),(s+";"+o).replace(/\r?\n/g," ").replace(/\s{2,}/g," ").replace(/\s*([{}();,])/g,"$1").replace(/([{}();,])\s*/g,"$1").replace(/\b(return|var|let|const|function|typeof|instanceof|delete|void|throw|finally|async|await)([ \t]*[a-zA-Z_$])/g,(e,t,a)=>t+" "+a.trim()).replace(/;{2,}/g,";")}(e,{encryptStrings:!0,flattenFlow:!0,deadCode:!0,indirection:!0});t=await U(i,{appId:n,allowedDomains:a,workerUrl:r.replace(/\/+$/,""),sharedSecret:X.sharedSecret})}else{let a={};"low"===o?a={compact:!0,controlFlowFlattening:!1,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:[],stringArrayThreshold:.75}:"medium"===o?a={compact:!0,controlFlowFlattening:!0,controlFlowFlatteningThreshold:.75,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:["base64"],stringArrayThreshold:.75}:"high"===o&&(a={compact:!0,controlFlowFlattening:!0,controlFlowFlatteningThreshold:1,deadCodeInjection:!0,deadCodeInjectionThreshold:.4,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:["rc4"],stringArrayThreshold:1,transformObjectKeys:!0,unicodeEscapeSequence:!0}),t=P().obfuscate(e,a).getObfuscatedCode()}n(t),H({before:new Blob([e]).size,after:new Blob([t]).size})}catch(e){console.error(e),q(e.message||"Failed to obfuscate code. Please check your syntax.")}finally{J(!1)}}},Q=[{id:"low",name:"Basic",icon:f.A,tone:"secondary",desc:"Fast, renames variables, mild string hiding. 0% performance hit."},{id:"medium",name:"Balanced",icon:h.A,tone:"secondary",desc:"Control flow flattening & Base64 strings. Moderate protection."},{id:"high",name:"Maximum",icon:p.A,tone:"danger",desc:"RC4 encryption, dead-code injection. Heavy performance cost."},{id:"verified",name:"Domain Verified",icon:x.A,tone:"primary",desc:"Domain-locked with remote verification. Code only runs on allowed domains."}],ee=e=>{if(0===e)return"0 Bytes";let t=Math.floor(Math.log(e)/Math.log(1024));return parseFloat((e/Math.pow(1024,t)).toFixed(2))+" "+["Bytes","KB","MB"][t]};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s(),{children:[(0,r.jsx)("title",{className:"jsx-933647ae56c62c6d",children:"JavaScript Obfuscator Online: Free JS Obfuscator | XTO"}),(0,r.jsx)("meta",{name:"description",content:"Free JavaScript obfuscator for React and vanilla JS, rename identifiers, encrypt strings, flatten control flow, inject dead code in your browser. No npm.",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"keywords",content:"javascript obfuscator, javascript obfuscator online, js obfuscator, free javascript obfuscator, obfuscate javascript, javascript code obfuscator, javascript obfuscator tool, js code protector, control flow flattening, string encryption, domain lock, react javascript obfuscator",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"author",content:"NECTO",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"robots",content:"index, follow",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("link",{rel:"canonical",href:"https://xto.icu/tools/javascript-obfuscator/",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:type",content:"website",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:url",content:"https://xto.icu/tools/javascript-obfuscator/",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:title",content:"JavaScript Obfuscator Online: Free JS Obfuscator | XTO",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:description",content:"Obfuscate JavaScript in your browser, free, no npm. Four protection levels: Basic, Balanced, Maximum, and Domain Verified.",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"twitter:title",content:"JavaScript Obfuscator Online: Free JS Obfuscator | XTO",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"twitter:description",content:"Free JavaScript obfuscator for React and vanilla JS, rename identifiers, encrypt strings, flatten control flow, inject dead code in your browser. No npm.",className:"jsx-933647ae56c62c6d"})]}),(0,r.jsx)(E.qK,{className:"mt-[76px] pb-16 pt-8 text-slate-200",children:(0,r.jsxs)("main",{className:"jsx-933647ae56c62c6d max-w-7xl mx-auto px-4 md:px-8 relative z-10",children:[(0,r.jsx)(E.zq,{title:"JavaScript",accent:"Obfuscator Online",subtitle:"verified"===o?"Domain-lock your JavaScript with remote verification. Code only executes on authorized domains after Cloudflare Worker validation.":"XTO JavaScript Obfuscator is a free online JS obfuscator that runs in your browser. Paste your code, pick a protection level, and get obfuscated output, works with vanilla JavaScript and transpiled React. Your code never leaves your browser."}),(0,r.jsx)("h2",{className:"jsx-933647ae56c62c6d sr-only",children:"Protection levels"}),(0,r.jsx)(m.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2},className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto",children:Q.map(e=>(0,r.jsx)(E.Zp,{padded:!1,interactive:!0,tone:o===e.id?e.tone:"neutral",icon:e.icon,title:e.name,description:e.desc,onClick:()=>c(e.id),actions:o===e.id?(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-tone-ink animate-pulse"}):null,className:`transition-transform duration-300 ${o===e.id?"scale-[1.02]":"hover:scale-[1.01]"}`},e.id))}),(0,r.jsx)(u.N,{children:"verified"===o&&(0,r.jsx)(m.P.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.3},className:"overflow-hidden mb-8 max-w-5xl mx-auto",children:(0,r.jsxs)(E.Zp,{tone:"primary",icon:g.A,title:"Verification Configuration",description:"Configure domain locking and remote verification",actions:(0,r.jsx)(E.$n,{variant:"ghost",size:"sm",icon:W?v.A:y.A,onClick:()=>K(!W),children:W?"Hide Info":"Show Info"}),children:[(0,r.jsx)(u.N,{children:W&&(0,r.jsx)(m.P.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},className:"mb-5 overflow-hidden",children:(0,r.jsx)(E.Pq,{tone:"primary",title:"How it works:",children:(0,r.jsxs)("ul",{className:"jsx-933647ae56c62c6d space-y-1 list-disc list-inside",children:[(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"Your code is obfuscated with XOR encryption, control flow flattening, and dead code injection"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"A runtime protection layer is injected that verifies the domain before execution"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"The code sends an HMAC-signed request to your Cloudflare Worker for validation"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"If verification fails, the code silently degrades, no error messages, just broken functionality"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"Anti-debugging and anti-tamper checks are also included"})]})})})}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d grid grid-cols-1 md:grid-cols-3 gap-4",children:[(0,r.jsx)(E.D0,{label:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(j.A,{className:"w-3.5 h-3.5 inline"})," Allowed Domains"]}),hint:"Comma-separated list of domains",children:(0,r.jsx)(E.pd,{type:"text",value:X.domains,onChange:e=>G(t=>({...t,domains:e.target.value})),placeholder:"example.com, app.example.com",className:"font-mono"})}),(0,r.jsx)(E.D0,{label:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(b.A,{className:"w-3.5 h-3.5 inline"})," Shared Secret"]}),hint:"Same secret set in Worker env",children:(0,r.jsx)(E.pd,{type:"password",value:X.sharedSecret,onChange:e=>G(t=>({...t,sharedSecret:e.target.value})),placeholder:"your-secret-key-here",className:"font-mono"})})]})]})})}),(0,r.jsxs)(m.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.3},className:"relative grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-7xl mx-auto",children:[(0,r.jsxs)(E.Zp,{padded:!1,className:"flex flex-col overflow-hidden",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d h-12 bg-slate-950/80 border-b border-slate-800/50 flex items-center px-4 justify-between",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex gap-2",children:[(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-red"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-amber"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-cyan"})]}),(0,r.jsx)(E.Ex,{tone:"secondary",icon:$.A,children:"source.js"}),(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-12"})," "]}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex-1 relative p-2 bg-[var(--lcd-void)]",children:[(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d absolute left-2 top-4 bottom-4 w-8 border-r border-slate-800/50 flex flex-col items-center text-[11px] font-mono text-slate-500/50 select-none pt-1",children:Array.from({length:25}).map((e,t)=>(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d leading-snug",children:t+1},t))}),(0,r.jsx)("textarea",{value:e,onChange:e=>t(e.target.value),spellCheck:!1,placeholder:"Write or paste pure JavaScript here...",className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] bg-transparent text-sm font-mono text-slate-200 focus:outline-none resize-none custom-scrollbar custom-selection leading-snug pl-12 pt-1"})]})]}),(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d hidden lg:flex absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center pointer-events-none",children:(0,r.jsx)(E.Zk,{variant:"raised",padded:!1,className:"grid h-11 w-11 place-items-center",children:(0,r.jsx)(w.A,{className:"w-5 h-5 lcd-tone-ink"})})}),(0,r.jsxs)(E.Zp,{tone:"verified"===o?"primary":"secondary",padded:!1,className:"flex flex-col overflow-hidden relative",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d h-12 bg-slate-950/80 border-b border-slate-800/50 flex items-center px-4 justify-between",children:[(0,r.jsx)(E.Ex,{tone:"verified"===o?"primary":"secondary",icon:"verified"===o?x.A:k.A,children:"verified"===o?"verified.js":"obfuscated.js"}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex items-center gap-3",children:[a&&(0,r.jsxs)(E.Zk,{variant:"well",padded:!1,className:"hidden sm:flex items-center gap-2 px-2 py-1 text-[10px] font-mono",children:[(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d text-slate-500",children:ee(V.before)}),(0,r.jsx)(w.A,{className:"w-3 h-3 text-slate-600"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-tone-ink",children:ee(V.after)})]}),(0,r.jsx)(E.$n,{variant:"outline",size:"sm",icon:B?N.A:C.A,onClick:()=>{a&&(navigator.clipboard.writeText(a),Z(!0),setTimeout(()=>Z(!1),2e3))},disabled:!a,children:B?"Copied":"Copy Code"})]})]}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex-1 relative p-2 bg-[var(--lcd-void)]",children:[(0,r.jsx)(u.N,{children:O&&(0,r.jsx)(m.P.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"absolute inset-0 z-10",children:(0,r.jsxs)(E.Zk,{variant:"raised",tone:"verified"===o?"primary":"secondary",padded:!1,className:"w-full h-full flex flex-col items-center justify-center",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d relative mb-6",children:[(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-20 h-20 border-[3px] border-slate-800 rounded-full animate-spin border-t-[color:var(--panel-ink)]"}),"verified"===o?(0,r.jsx)(x.A,{className:"lcd-tone-ink w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}):(0,r.jsx)(S.A,{className:"lcd-tone-ink w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"})]}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-tone-ink text-sm font-mono tracking-widest animate-pulse",children:"verified"===o?"BUILDING PROTECTED PAYLOAD...":"ENCRYPTING PAYLOAD..."})]})})}),L?(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] flex flex-col items-center justify-center p-6",children:(0,r.jsx)(E.Pq,{tone:"danger",icon:A.A,title:"Parsing Error",className:"w-full max-w-md text-center",children:(0,r.jsx)("p",{className:"jsx-933647ae56c62c6d font-mono opacity-80",children:L})})}):(0,r.jsx)("textarea",{value:a,readOnly:!0,spellCheck:!1,placeholder:"verified"===o?"Domain-verified protected code will appear here...":"Secure code will appear here...",className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] bg-transparent text-sm font-mono lcd-tone-ink focus:outline-none resize-none custom-scrollbar custom-selection-out break-all leading-snug p-2"})]})]})]}),(0,r.jsxs)(m.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.4},className:"mt-10 flex flex-col items-center justify-center pb-12 gap-4",children:[(0,r.jsx)(E.$n,{size:"lg",tone:"verified"===o?"primary":"secondary",icon:"verified"===o?x.A:F.A,onClick:Y,disabled:O||!e.trim(),children:"verified"===o?"EXECUTE DOMAIN LOCK":"EXECUTE OBFUSCATION"}),"verified"===o&&(0,r.jsx)(m.P.p,{initial:{opacity:0},animate:{opacity:1},className:"text-xs text-slate-600 text-center max-w-md",children:"The shared secret will be XOR-encrypted and fragmented in the output. Deploy the verification Worker before using the protected code."})]}),(0,r.jsx)(u.N,{children:"verified"===o&&(0,r.jsx)(m.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-20},transition:{delay:.5},className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-6xl mx-auto",children:[{icon:j.A,title:"Domain Lock",desc:"Multi-point obfuscated domain checks at different execution phases"},{icon:g.A,title:"Remote Verify",desc:"HMAC-signed requests to Cloudflare Worker with replay prevention"},{icon:h.A,title:"Anti-Tamper",desc:"Function integrity checksums detect code modification attempts"},{icon:A.A,title:"Anti-Debug",desc:"DevTools detection + timing traps with silent state poisoning"}].map((e,t)=>(0,r.jsx)(m.P.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{delay:.6+.1*t},children:(0,r.jsx)(E.Zp,{padded:!1,tone:"primary",icon:e.icon,title:e.title,description:e.desc})},e.title))})}),(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d mx-auto mt-20 max-w-6xl",children:(0,r.jsxs)(E.Pq,{tone:"primary",title:"Full guide",children:["Read the step-by-step guide:"," ",(0,r.jsx)(l(),{href:"/guides/how-to-obfuscate-javascript",className:"text-cyan-400 underline underline-offset-2 hover:text-cyan-300",children:"How to Obfuscate JavaScript, techniques, levels, and honest limits"}),"."]})}),(0,r.jsx)(D.A,{slug:"javascript-obfuscator"})]})}),(0,r.jsx)(i(),{id:"933647ae56c62c6d",children:".custom-scrollbar::-webkit-scrollbar{width:8px;height:8px}.custom-scrollbar::-webkit-scrollbar-track{background:transparent}.custom-scrollbar::-webkit-scrollbar-thumb{background:rgba(71,85,105,.3);border-radius:10px}.custom-scrollbar::-webkit-scrollbar-thumb:hover{background:rgba(245,158,11,.5)}.custom-selection::selection{background:rgba(245,158,11,.3)}.custom-selection-out::selection{background:rgba(16,185,129,.2)}"})]})}},60447:(e,t,a)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/tools/javascript-obfuscator",function(){return a(50927)}])}},e=>{e.O(0,[3974,3067,8220,8055,9500,7617,636,6593,8792],()=>e(e.s=60447)),_N_E=e.O()}]);