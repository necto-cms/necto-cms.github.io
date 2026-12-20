(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9160],{50927:(e,t,a)=>{"use strict";a.r(t),a.d(t,{default:()=>Z});var r=a(37876),n=a(69609),i=a.n(n),o=a(77328),s=a.n(o),c=a(14232),l=a(21598),d=a(75784),m=a(54214),u=a(10458),f=a(16840),h=a(6011),p=a(9527),x=a(14644),g=a(85052),y=a(88309),v=a(64404),j=a(42763),b=a(43006),$=a(10707),w=a(12058),N=a(38417),k=a(174),C=a(44028),A=a(87775),S=a(77921),F=a(68824),E=a.n(F),P=a(59500);function O(e){let t=new Uint32Array(1);return crypto.getRandomValues(t),t[0]%e}function T(e){let t=new Uint8Array(e);return crypto.getRandomValues(t),[...t].map(e=>e.toString(16).padStart(2,"0")).join("")}function D(){return"_0x"+T(3)}function _(e){return e[O(e.length)]}function R(e){return new Set(["break","case","catch","continue","debugger","default","delete","do","else","finally","for","function","if","in","instanceof","new","return","switch","this","throw","try","typeof","var","void","while","with","let","const","class","export","import","yield","async","await","true","false","null","undefined","console","window","document","Math","Date","Array","Object","String","Number","Boolean","RegExp","Error","JSON","Promise","Map","Set","Symbol","Proxy","Reflect","parseInt","parseFloat","isNaN","isFinite","encodeURIComponent","decodeURIComponent","setTimeout","setInterval","clearTimeout","clearInterval","fetch","Response","Request","Headers","URL","URLSearchParams","crypto","location","navigator","performance","alert","confirm","prompt","eval","arguments","prototype","constructor","length","toString","valueOf","hasOwnProperty","call","apply","bind","push","pop","shift","unshift","splice","slice","map","filter","reduce","forEach","find","indexOf","includes","join","split","replace","match","test","keys","values","entries","from","of","assign","freeze","log","warn","error","info","then","catch","resolve","reject","all","race","TextEncoder","TextDecoder","Uint8Array","ArrayBuffer","atob","btoa","self","globalThis","Infinity","NaN","charAt","charCodeAt","fromCharCode","substring","substr","trim","padStart","padEnd","startsWith","endsWith","toLowerCase","toUpperCase","repeat","concat"]).has(e)}function M(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function z(e){let t=new Uint8Array(e);return crypto.getRandomValues(t),[...t].map(e=>e.toString(16).padStart(2,"0")).join("")}function I(){return"_0x"+z(3)}function U(e,t){let a=[];for(let r=0;r<e.length;r++)a.push((e.charCodeAt(r)^t.charCodeAt(r%t.length)).toString(16).padStart(2,"0"));return a.join("")}async function B(e,t){let{appId:a,allowedDomains:r,workerUrl:n,sharedSecret:i}=t,o={xorDec:I(),domChk1:I(),domChk2:I(),domChk3:I(),domChkResult:I(),domParts:[],verifyFn:I(),hmacFn:I(),execGate:I(),execPayload:I(),antiDebug:I(),integrityChk:I(),mainBootstrap:I(),validFlag:I(),statePoisoner:I(),timerVar:I(),keyFragments:[]},s=z(8),c=z(8),l=z(8),d=Math.ceil(i.length/3),m=[i.substring(0,d),i.substring(d,2*d),i.substring(2*d)],u=[U(m[0],s),U(m[1],c),U(m[2],l)];o.keyFragments=[{enc:u[0],key:s,varName:I()},{enc:u[1],key:c,varName:I()},{enc:u[2],key:l,varName:I()}];let f=z(6),h=r.map(e=>({enc:U(e.toLowerCase().replace(/^www\./,""),f),varName:I()})),p=z(6),x=U(n,p),g=I();return`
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
`.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\r?\n/g," ").replace(/\s{2,}/g," ").replace(/\s*([{}();,])\s*/g,"$1").replace(/\b(return|var|let|const|function|typeof|instanceof|delete|void|throw|finally|async|await)([ \t]*[a-zA-Z_$])/g,(e,t,a)=>t+" "+a.trim()).replace(/;{2,}/g,";")}function Z(){let[e,t]=(0,c.useState)('// Paste your JavaScript code here\nfunction initiateCore() {\n  const secretKey = "XYZ-8899";\n  console.log("Core initiated with:", secretKey);\n  return true;\n}\n\ninitiateCore();'),[a,n]=(0,c.useState)(""),[o,F]=(0,c.useState)("medium"),[z,I]=(0,c.useState)(!1),[U,Z]=(0,c.useState)(!1),[J,L]=(0,c.useState)(""),[V,q]=(0,c.useState)({before:0,after:0}),[G,H]=(0,c.useState)({domains:"",sharedSecret:""}),[X,W]=(0,c.useState)(!1),K=async()=>{if(e.trim()){I(!0),L(""),await new Promise(e=>setTimeout(e,400));try{let t="";if("verified"===o){if(!G.domains.trim())throw Error("At least one allowed domain is required for Domain Verified mode.");if(!G.sharedSecret.trim())throw Error("Shared secret is required for Domain Verified mode.");let a=G.domains.split(",").map(e=>e.trim()).filter(Boolean),r="https://xto.icu/js-ob",n=crypto.randomUUID();try{let e=await fetch(`${r}/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({appId:n,domains:a,secret:G.sharedSecret})});if(!e.ok){let t=await e.text();throw Error(`Server returned ${e.status}: ${t}`)}}catch(e){throw Error(`Registration failed: ${e.message}`)}let i=function(e,t={}){let{encryptStrings:a=!0,flattenFlow:r=!0,deadCode:n=!0,indirection:i=!0}=t,o=e.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm,"$1"),s="";if(a){let e=function(e){let t,a=D(),r=[];for(let e=0;e<4;e++)r.push(T(8));let n=/(?<!\\)(['"])((?:(?!\1|\\).|\\.)*)\1/g,i=[];for(;null!==(t=n.exec(e));){let e=t[0],n=t[2];if(n.length<2||n.includes("\\n")||n.includes("\\t")||/[^\x00-\x7E]/.test(n)||!n.trim())continue;let o=_(r),s=function(e,t){let a=[];for(let r=0;r<e.length;r++)a.push(e.charCodeAt(r)^t.charCodeAt(r%t.length));return a.map(e=>e.toString(16).padStart(2,"0")).join("")}(n,o);i.push({start:t.index,end:t.index+e.length,replacement:`${a}('${s}','${o}')`})}let o=e;for(let e=i.length-1;e>=0;e--){let t=i[e];o=o.substring(0,t.start)+t.replacement+o.substring(t.end)}return{code:o,preamble:`function ${a}(h,k){var r='';for(var i=0;i<h.length;i+=2){r+=String.fromCharCode(parseInt(h.substr(i,2),16)^k.charCodeAt((i/2)%k.length));}return r;}`}}(o);o=e.code,s+=e.preamble}return o=function(e){let t,a=/\b(?:var|let|const|function)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g,r=new Set;for(;null!==(t=a.exec(e));){let e=t[1];!R(e)&&e.length>1&&r.add(e)}let n=/function\s*[a-zA-Z_$]*\s*\(([^)]*)\)/g;for(;null!==(t=n.exec(e));)t[1].split(",").map(e=>e.trim()).filter(Boolean).forEach(e=>{let t=e.replace(/\s*=.*$/,"").trim();t&&!R(t)&&t.length>1&&r.add(t)});let i={};r.forEach(e=>{i[e]=D()});let o=e;return Object.entries(i).forEach(([e,t])=>{let a=RegExp(`\\b${M(e)}\\b`,"g");o=o.replace(a,t)}),o}(o),r&&(o=function(e){let t,a=/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(([^)]*)\)\s*\{/g,r=e,n=[];for(;null!==(t=a.exec(e));){let a=t.index+t[0].length,r=1,i=a;for(;i<e.length&&r>0;)"{"===e[i]&&r++,"}"===e[i]&&r--,i++;if(0!==r)continue;let o=e.substring(a,i-1).trim();if(o.length<20)continue;let s=function(e){let t=[],a="",r=0,n=!1,i="";for(let o=0;o<e.length;o++){let s=e[o];if(n){a+=s,s===i&&"\\"!==e[o-1]&&(n=!1);continue}if('"'===s||"'"===s){n=!0,i=s,a+=s;continue}"{"===s&&r++,"}"===s&&r--,";"===s&&0===r?(a.trim()&&t.push(a.trim()),a=""):a+=s}return a.trim()&&t.push(a.trim()),t}(o);if(s.length<2)continue;let c=D(),l=[],d=[];for(let e=0;e<s.length;e++){let t=O(9e3)+1e3;l.push({num:t,code:s[e]}),d.push(t)}let m=O(9e3)+1e3,u="";l.forEach((e,t)=>{let a=t<l.length-1?d[t+1]:m;u+=`case ${e.num}:${e.code};${c}=${a};break;`}),u+=`case ${m}:return;`;let f=`var ${c}=${d[0]};while(true){switch(${c}){${u}default:return;}}`;n.push({start:a,end:i-1,replacement:f})}for(let e=n.length-1;e>=0;e--){let t=n[e];r=r.substring(0,t.start)+t.replacement+r.substring(t.end)}return r}(o)),n&&(o=function(e){let t=[()=>{let e=D(),t=O(9999);return`if(false){var ${e}=${t};${e}+=${O(100)};console.log(${e});}`},()=>{let e=D(),t=D();return`function ${e}(${t}){if(typeof ${t}==='undefined')return ${O(999)};return ${t}^${O(255)};}`},()=>{let e=D(),t=D();return`var ${e}=${O(9999)},${t}=${O(9999)};if(${e}>${t}+${O(99999)+99999}){${e}=${t};}`},()=>{let e=D(),t=Array.from({length:3},()=>O(255));return`var ${e}=[${t.join(",")}];if(${e}.length>${O(99)+100}){${e}.reverse();}`},()=>{let e=D();return`try{var ${e}=void 0;if(${e}!=null){${e}(${O(999)});}}catch(e){}`}],a=e.split(";"),r=Math.max(2,Math.floor(.15*a.length));for(let e=0;e<r;e++){let e=O(a.length),r=_(t)();a.splice(e,0,r)}return a.join(";")}(o)),i&&(o=function(e){let t,a=/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g,r=new Set;for(;null!==(t=a.exec(e));){let e=t[1];!R(e)&&e.length>2&&r.add(e)}if(0===r.size)return e;let n=D(),i={},o=0;r.forEach(e=>{i[e]=o++});let s=Object.entries(i).map(([e,t])=>`${t}:${e}`).join(","),c=`var ${n}={${s}};`,l=e;return Object.entries(i).forEach(([e,t])=>{let a=RegExp(`(?<!function\\s)\\b${M(e)}\\s*\\(`,"g");l=l.replace(a,`${n}[${t}](`)}),c+l}(o)),(s+";"+o).replace(/\r?\n/g," ").replace(/\s{2,}/g," ").replace(/\s*([{}();,])/g,"$1").replace(/([{}();,])\s*/g,"$1").replace(/\b(return|var|let|const|function|typeof|instanceof|delete|void|throw|finally|async|await)([ \t]*[a-zA-Z_$])/g,(e,t,a)=>t+" "+a.trim()).replace(/;{2,}/g,";")}(e,{encryptStrings:!0,flattenFlow:!0,deadCode:!0,indirection:!0});t=await B(i,{appId:n,allowedDomains:a,workerUrl:r.replace(/\/+$/,""),sharedSecret:G.sharedSecret})}else{let a={};"low"===o?a={compact:!0,controlFlowFlattening:!1,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:[],stringArrayThreshold:.75}:"medium"===o?a={compact:!0,controlFlowFlattening:!0,controlFlowFlatteningThreshold:.75,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:["base64"],stringArrayThreshold:.75}:"high"===o&&(a={compact:!0,controlFlowFlattening:!0,controlFlowFlatteningThreshold:1,deadCodeInjection:!0,deadCodeInjectionThreshold:.4,identifierNamesGenerator:"hexadecimal",stringArray:!0,stringArrayEncoding:["rc4"],stringArrayThreshold:1,transformObjectKeys:!0,unicodeEscapeSequence:!0}),t=E().obfuscate(e,a).getObfuscatedCode()}n(t),q({before:new Blob([e]).size,after:new Blob([t]).size})}catch(e){console.error(e),L(e.message||"Failed to obfuscate code. Please check your syntax.")}finally{I(!1)}}},Y=[{id:"low",name:"Basic",icon:m.A,tone:"secondary",desc:"Fast, renames variables, mild string hiding. 0% performance hit."},{id:"medium",name:"Balanced",icon:u.A,tone:"secondary",desc:"Control flow flattening & Base64 strings. Moderate protection."},{id:"high",name:"Maximum",icon:f.A,tone:"danger",desc:"RC4 encryption, dead-code injection. Heavy performance cost."},{id:"verified",name:"Domain Verified",icon:h.A,tone:"primary",desc:"Domain-locked with remote verification. Code only runs on allowed domains."}],Q=e=>{if(0===e)return"0 Bytes";let t=Math.floor(Math.log(e)/Math.log(1024));return parseFloat((e/Math.pow(1024,t)).toFixed(2))+" "+["Bytes","KB","MB"][t]};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s(),{children:[(0,r.jsx)("title",{className:"jsx-933647ae56c62c6d",children:"Advanced JavaScript Obfuscator | NECTO Tools"}),(0,r.jsx)("meta",{name:"description",content:"Obfuscate JavaScript with XOR string encryption, identifier renaming, control-flow flattening, and dead-code injection — all in your browser.",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"keywords",content:"javascript obfuscator, obfuscate js, protect javascript code, js code protector, js minifier",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"author",content:"NECTO",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"robots",content:"index, follow",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("link",{rel:"canonical",href:"https://xto.icu/tools/javascript-obfuscator/",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:type",content:"website",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:url",content:"https://xto.icu/tools/javascript-obfuscator/",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:title",content:"Advanced JavaScript Obfuscator - NECTO Tools",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{property:"og:description",content:"Secure your JavaScript code from theft and reverse engineering with our advanced JS Obfuscator.",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"twitter:title",content:"Advanced JavaScript Obfuscator | NECTO Tools",className:"jsx-933647ae56c62c6d"}),(0,r.jsx)("meta",{name:"twitter:description",content:"Obfuscate JavaScript with XOR string encryption, identifier renaming, control-flow flattening, and dead-code injection — all in your browser.",className:"jsx-933647ae56c62c6d"})]}),(0,r.jsx)(P.qK,{className:"mt-[76px] pb-16 pt-8 text-slate-200",children:(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d max-w-7xl mx-auto px-4 md:px-8 relative z-10",children:[(0,r.jsx)(P.zq,{badge:"verified"===o?"Domain-Verified Protection":"Client-Side Security",badgeIcon:"verified"===o?h.A:p.A,badgeTone:"verified"===o?"primary":"secondary",title:"JS",accent:"Obfuscator Pro",subtitle:"verified"===o?"Domain-lock your JavaScript with remote verification. Code only executes on authorized domains after Cloudflare Worker validation.":"Transform your readable JavaScript into unreadable garble to protect your intellectual property from reverse engineering."}),(0,r.jsx)(l.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.2},className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 max-w-6xl mx-auto",children:Y.map(e=>(0,r.jsx)(P.Zp,{padded:!1,interactive:!0,tone:o===e.id?e.tone:"neutral",icon:e.icon,title:e.name,description:e.desc,onClick:()=>F(e.id),actions:o===e.id?(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-tone-ink animate-pulse"}):null,className:`transition-transform duration-300 ${o===e.id?"scale-[1.02]":"hover:scale-[1.01]"}`},e.id))}),(0,r.jsx)(d.N,{children:"verified"===o&&(0,r.jsx)(l.P.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.3},className:"overflow-hidden mb-8 max-w-5xl mx-auto",children:(0,r.jsxs)(P.Zp,{tone:"primary",icon:x.A,title:"Verification Configuration",description:"Configure domain locking and remote verification",actions:(0,r.jsx)(P.$n,{variant:"ghost",size:"sm",icon:X?g.A:y.A,onClick:()=>W(!X),children:X?"Hide Info":"Show Info"}),children:[(0,r.jsx)(d.N,{children:X&&(0,r.jsx)(l.P.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},className:"mb-5 overflow-hidden",children:(0,r.jsx)(P.Pq,{tone:"primary",title:"How it works:",children:(0,r.jsxs)("ul",{className:"jsx-933647ae56c62c6d space-y-1 list-disc list-inside",children:[(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"Your code is obfuscated with XOR encryption, control flow flattening, and dead code injection"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"A runtime protection layer is injected that verifies the domain before execution"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"The code sends an HMAC-signed request to your Cloudflare Worker for validation"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"If verification fails, the code silently degrades — no error messages, just broken functionality"}),(0,r.jsx)("li",{className:"jsx-933647ae56c62c6d",children:"Anti-debugging and anti-tamper checks are also included"})]})})})}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d grid grid-cols-1 md:grid-cols-3 gap-4",children:[(0,r.jsx)(P.D0,{label:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(v.A,{className:"w-3.5 h-3.5 inline"})," Allowed Domains"]}),hint:"Comma-separated list of domains",children:(0,r.jsx)(P.pd,{type:"text",value:G.domains,onChange:e=>H(t=>({...t,domains:e.target.value})),placeholder:"example.com, app.example.com",className:"font-mono"})}),(0,r.jsx)(P.D0,{label:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(j.A,{className:"w-3.5 h-3.5 inline"})," Shared Secret"]}),hint:"Same secret set in Worker env",children:(0,r.jsx)(P.pd,{type:"password",value:G.sharedSecret,onChange:e=>H(t=>({...t,sharedSecret:e.target.value})),placeholder:"your-secret-key-here",className:"font-mono"})})]})]})})}),(0,r.jsxs)(l.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.3},className:"grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-7xl mx-auto",children:[(0,r.jsxs)(P.Zp,{padded:!1,className:"flex flex-col overflow-hidden",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d h-12 bg-slate-950/80 border-b border-slate-800/50 flex items-center px-4 justify-between",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex gap-2",children:[(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-red"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-amber"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-led lcd-bloom-cyan"})]}),(0,r.jsx)(P.Ex,{tone:"secondary",icon:b.A,children:"source.js"}),(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-12"})," "]}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex-1 relative p-2 bg-[var(--lcd-void)]",children:[(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d absolute left-2 top-4 bottom-4 w-8 border-r border-slate-800/50 flex flex-col items-center text-[11px] font-mono text-slate-700/50 select-none pt-1",children:Array.from({length:25}).map((e,t)=>(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d leading-snug",children:t+1},t))}),(0,r.jsx)("textarea",{value:e,onChange:e=>t(e.target.value),spellCheck:!1,placeholder:"Write or paste pure JavaScript here...",className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] bg-transparent text-sm font-mono text-slate-200 focus:outline-none resize-none custom-scrollbar custom-selection leading-snug pl-12 pt-1"})]})]}),(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d hidden lg:flex absolute left-1/2 top-[60%] -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center pointer-events-none",children:(0,r.jsx)(P.Zk,{variant:"raised",padded:!1,className:"grid h-11 w-11 place-items-center",children:(0,r.jsx)($.A,{className:"w-5 h-5 lcd-tone-ink"})})}),(0,r.jsxs)(P.Zp,{tone:"verified"===o?"primary":"secondary",padded:!1,className:"flex flex-col overflow-hidden relative",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d h-12 bg-slate-950/80 border-b border-slate-800/50 flex items-center px-4 justify-between",children:[(0,r.jsx)(P.Ex,{tone:"verified"===o?"primary":"secondary",icon:"verified"===o?h.A:w.A,children:"verified"===o?"verified.js":"obfuscated.js"}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex items-center gap-3",children:[a&&(0,r.jsxs)(P.Zk,{variant:"well",padded:!1,className:"hidden sm:flex items-center gap-2 px-2 py-1 text-[10px] font-mono",children:[(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d text-slate-500",children:Q(V.before)}),(0,r.jsx)($.A,{className:"w-3 h-3 text-slate-600"}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-tone-ink",children:Q(V.after)})]}),(0,r.jsx)(P.$n,{variant:"outline",size:"sm",icon:U?N.A:k.A,onClick:()=>{a&&(navigator.clipboard.writeText(a),Z(!0),setTimeout(()=>Z(!1),2e3))},disabled:!a,children:U?"Copied":"Copy Code"})]})]}),(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d flex-1 relative p-2 bg-[var(--lcd-void)]",children:[(0,r.jsx)(d.N,{children:z&&(0,r.jsx)(l.P.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"absolute inset-0 z-10",children:(0,r.jsxs)(P.Zk,{variant:"raised",tone:"verified"===o?"primary":"secondary",padded:!1,className:"w-full h-full flex flex-col items-center justify-center",children:[(0,r.jsxs)("div",{className:"jsx-933647ae56c62c6d relative mb-6",children:[(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-20 h-20 border-[3px] border-slate-800 rounded-full animate-spin border-t-[color:var(--panel-ink)]"}),"verified"===o?(0,r.jsx)(h.A,{className:"lcd-tone-ink w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}):(0,r.jsx)(C.A,{className:"lcd-tone-ink w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"})]}),(0,r.jsx)("span",{className:"jsx-933647ae56c62c6d lcd-tone-ink text-sm font-mono tracking-widest animate-pulse",children:"verified"===o?"BUILDING PROTECTED PAYLOAD...":"ENCRYPTING PAYLOAD..."})]})})}),J?(0,r.jsx)("div",{className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] flex flex-col items-center justify-center p-6",children:(0,r.jsx)(P.Pq,{tone:"danger",icon:A.A,title:"Parsing Error",className:"w-full max-w-md text-center",children:(0,r.jsx)("p",{className:"jsx-933647ae56c62c6d font-mono opacity-80",children:J})})}):(0,r.jsx)("textarea",{value:a,readOnly:!0,spellCheck:!1,placeholder:"verified"===o?"Domain-verified protected code will appear here...":"Secure code will appear here...",className:"jsx-933647ae56c62c6d w-full h-full min-h-[400px] bg-transparent text-sm font-mono lcd-tone-ink focus:outline-none resize-none custom-scrollbar custom-selection-out break-all leading-snug p-2"})]})]})]}),(0,r.jsxs)(l.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.4},className:"mt-10 flex flex-col items-center justify-center pb-12 gap-4",children:[(0,r.jsx)(P.$n,{size:"lg",tone:"verified"===o?"primary":"secondary",icon:"verified"===o?h.A:S.A,onClick:K,disabled:z||!e.trim(),children:"verified"===o?"EXECUTE DOMAIN LOCK":"EXECUTE OBFUSCATION"}),"verified"===o&&(0,r.jsx)(l.P.p,{initial:{opacity:0},animate:{opacity:1},className:"text-xs text-slate-600 text-center max-w-md",children:"The shared secret will be XOR-encrypted and fragmented in the output. Deploy the verification Worker before using the protected code."})]}),(0,r.jsx)(d.N,{children:"verified"===o&&(0,r.jsx)(l.P.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},exit:{opacity:0,y:-20},transition:{delay:.5},className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-6xl mx-auto",children:[{icon:v.A,title:"Domain Lock",desc:"Multi-point obfuscated domain checks at different execution phases"},{icon:x.A,title:"Remote Verify",desc:"HMAC-signed requests to Cloudflare Worker with replay prevention"},{icon:u.A,title:"Anti-Tamper",desc:"Function integrity checksums detect code modification attempts"},{icon:A.A,title:"Anti-Debug",desc:"DevTools detection + timing traps with silent state poisoning"}].map((e,t)=>(0,r.jsx)(l.P.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{delay:.6+.1*t},children:(0,r.jsx)(P.Zp,{padded:!1,tone:"primary",icon:e.icon,title:e.title,description:e.desc})},e.title))})})]})}),(0,r.jsx)(i(),{id:"933647ae56c62c6d",children:".custom-scrollbar::-webkit-scrollbar{width:8px;height:8px}.custom-scrollbar::-webkit-scrollbar-track{background:transparent}.custom-scrollbar::-webkit-scrollbar-thumb{background:rgba(71,85,105,.3);border-radius:10px}.custom-scrollbar::-webkit-scrollbar-thumb:hover{background:rgba(245,158,11,.5)}.custom-selection::selection{background:rgba(245,158,11,.3)}.custom-selection-out::selection{background:rgba(16,185,129,.2)}"})]})}},60447:(e,t,a)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/tools/javascript-obfuscator",function(){return a(50927)}])}},e=>{e.O(0,[3974,8220,9396,9500,636,6593,8792],()=>e(e.s=60447)),_N_E=e.O()}]);