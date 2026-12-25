(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7277],{2734:(e,t,s)=>{"use strict";s.d(t,{hs:()=>d,qi:()=>x,yQ:()=>m});let n=new Set(["ai-image-generator","blockchain-message","browser-fingerprint","deepseek-usage","device-bridge","docker-builder","docker-visualizer","encrypt-decrypt","hash-generator","image-token-calculator","javascript-obfuscator","key-forge","log-reader","p2p-chat","p2p-file-drop","prompt-lab","secret-split","url-shortener","web-ide"]),a=new Set(["encrypt","decrypt","hash","analyze","obfuscate","connect","send","build","visualize","run","load","shorten","generate","parse","calculate","verify","split","combine"]),i=new Set(["copy","download","share","open"]),r=new Set(["validation","network","crypto","other"]),l=/^[a-z][a-z0-9_]{0,39}$/,c=/^[a-z][a-z0-9_]{0,29}$/;function o(e,t){if(!window["ga-disable-G-0Y3FKS660Y"]&&"function"==typeof window.gtag&&"string"==typeof e&&l.test(e))try{window.gtag("event",e,function(e){let t={};if(!e||"object"!=typeof e||Array.isArray(e))return t;let s=Object.keys(e);for(let n=0;n<s.length;n+=1){let a=s[n];if(!c.test(a))continue;let i=e[a];"string"==typeof i?i.length<=60&&(t[a]=i):"number"==typeof i?Number.isFinite(i)&&(t[a]=i):"boolean"==typeof i&&(t[a]=i)}return t}(t))}catch{}}function d(e,t){n.has(e)&&a.has(t)&&o("tool_use",{tool:e,action:t})}function m(e,t){n.has(e)&&i.has(t)&&o("tool_export",{tool:e,kind:t})}function x(e,t,s){n.has(e)&&a.has(t)&&o("tool_error",{tool:e,action:t,code:r.has(s)?s:"other"})}},52513:(e,t,s)=>{"use strict";s.r(t),s.d(t,{default:()=>eo});var n=s(37876),a=s(77328),i=s.n(a),r=s(48230),l=s.n(r),c=s(14232),o=s(18847),d=s.n(o),m=s(89425),x=s(45467),p=s(81397),h=s(17554),u=s(72699),f=s(35549),b=s(14802),g=s(67467),j=s(12560),w=s(66198),v=s(54214),y=s(71579),N=s(43695),k=s(76920),S=s(27774),C=s(55305),A=s(16755),E=s(19114),$=s(91850),T=s(44303),D=s(88309),I=s(49389),z=s(23279),L=s(10086),P=s(39973),R=s(84341),O=s(90660),W=s(88545),_=s(77469),F=s(30143),J=s(55128),M=s(90558),H=s(77518),B=s(33711);let Y={vanilla:{label:"Vanilla JS",icon:"\uD83D\uDFE8",desc:"Pure HTML, CSS, and JavaScript",packages:[],files:[{id:"index.html",name:"index.html",type:"html",content:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My App</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="app">
    <h1>Hello World <span>.</span></h1>
    <p>Start building your app!</p>
    <button id="btn">Click me</button>
    <div id="output"></div>
  </div>
  <script src="app.js"></script>
</body>
</html>`},{id:"style.css",name:"style.css",type:"css",content:`*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  font-family: system-ui, sans-serif;
  color: #e2e8f0;
}

.app {
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 1.5rem;
  max-width: 500px;
  width: 100%;
}

h1 { margin: 0 0 .5rem; font-size: 2.5rem; font-weight: 900; }
h1 span { color: #fb7185; }
p  { color: #94a3b8; margin: 0 0 2rem; }

button {
  padding: .75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: .75rem;
  background: linear-gradient(135deg, #fb7185, #818cf8);
  color: #fff;
  cursor: pointer;
  transition: opacity .2s, transform .2s;
}
button:hover { opacity: .85; transform: translateY(-2px); }

#output {
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(0,0,0,.3);
  border-radius: .5rem;
  color: #34d399;
  font-family: monospace;
  font-size: .875rem;
  min-height: 2rem;
  white-space: pre-wrap;
}`},{id:"app.js",name:"app.js",type:"javascript",content:`const btn = document.getElementById('btn');
const output = document.getElementById('output');

btn.addEventListener('click', () => {
  output.textContent = '🎉 Hello from Vanilla JS!';
});`}]},react:{label:"React",icon:"⚛️",desc:"React 18 with JSX via Babel CDN",packages:[{name:"react",version:"18",url:"https://unpkg.com/react@18/umd/react.development.js",css:!1},{name:"react-dom",version:"18",url:"https://unpkg.com/react-dom@18/umd/react-dom.development.js",css:!1},{name:"babel-standalone",version:"7",url:"https://unpkg.com/@babel/standalone/babel.min.js",css:!1}],files:[{id:"index.html",name:"index.html",type:"html",content:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>React App</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div id="root"></div>
  <script type="text/babel" src="App.jsx"></script>
</body>
</html>`},{id:"App.jsx",name:"App.jsx",type:"javascript",content:`const { useState } = React;

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="app">
      <h1>React App ⚛️</h1>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`},{id:"style.css",name:"style.css",type:"css",content:`*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  font-family: system-ui, sans-serif;
  color: #e2e8f0;
}

.app {
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 1.5rem;
}

h1 { margin: 0 0 1rem; font-size: 2rem; }
p  { font-size: 1.5rem; color: #94a3b8; }

button {
  margin-top: 1rem;
  padding: .75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: .75rem;
  background: linear-gradient(135deg, #61dafb, #818cf8);
  color: #fff;
  cursor: pointer;
}
button:hover { opacity: .85; }`}]},vue:{label:"Vue 3",icon:"\uD83D\uDC9A",desc:"Vue 3 via CDN",packages:[{name:"vue",version:"3",url:"https://unpkg.com/vue@3/dist/vue.global.js",css:!1}],files:[{id:"index.html",name:"index.html",type:"html",content:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vue App</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div id="app">
    <h1>Vue 3 App 💚</h1>
    <p>Counter: {{ count }}</p>
    <button @click="count++">Increment</button>
  </div>
  <script src="main.js"></script>
</body>
</html>`},{id:"main.js",name:"main.js",type:"javascript",content:`const { createApp, ref } = Vue;

createApp({
  setup() {
    const count = ref(0);
    return { count };
  }
}).mount('#app');`},{id:"style.css",name:"style.css",type:"css",content:`*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f172a;
  font-family: system-ui, sans-serif;
  color: #e2e8f0;
}

#app {
  text-align: center;
  padding: 3rem 2rem;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 1.5rem;
}

h1 { margin: 0 0 1rem; font-size: 2rem; }
p  { font-size: 1.5rem; color: #94a3b8; }

button {
  margin-top: 1rem;
  padding: .75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: .75rem;
  background: linear-gradient(135deg, #42b883, #35495e);
  color: #fff;
  cursor: pointer;
}
button:hover { opacity: .85; }`}]},tailwind:{label:"Tailwind CSS",icon:"\uD83C\uDF0A",desc:"HTML + Tailwind CSS CDN",packages:[{name:"tailwindcss",version:"cdn",url:"https://cdn.tailwindcss.com",css:!1}],files:[{id:"index.html",name:"index.html",type:"html",content:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tailwind Project</title>
</head>
<body class="min-h-screen bg-slate-900 text-white flex items-center justify-center font-sans">
  <div class="text-center p-8 bg-white/5 border border-white/10 rounded-3xl max-w-lg">
    <h1 class="text-4xl font-black mb-2">Tailwind CSS 🌊</h1>
    <p class="text-slate-400 mb-8">Start building beautiful UIs with utility classes.</p>
    <div class="grid grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white font-semibold">Card 1</div>
      <div class="p-4 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white font-semibold">Card 2</div>
      <div class="p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white font-semibold col-span-2">Card 3</div>
    </div>
    <button class="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-colors">
      Get Started →
    </button>
  </div>
  <script src="app.js"></script>
</body>
</html>`},{id:"app.js",name:"app.js",type:"javascript",content:`// Your JavaScript here
console.log('Tailwind project loaded!');`}]}},U=(e,t)=>{let s=e.find(e=>"html"===e.type&&("index.html"===e.name||e.name.endsWith("/index.html")))||e.find(e=>"html"===e.type);if(!s){let s=e.filter(e=>"css"===e.type),n=e.filter(e=>"javascript"===e.type),a=s.map(e=>`<style>/* ${e.name} */
${e.content}</style>`).join("\n"),i=n.map(e=>`<script type="module">/* ${e.name} */
${e.content}</script>`).join("\n"),r=t.map(e=>e.css?`<link rel="stylesheet" href="${e.url}">`:`<script src="${e.url}"></script>`).join("\n");return`<!DOCTYPE html><html><head>${r}${a}</head><body>${i}</body></html>`}let n=s.content,a=t.map(e=>e.css?`<link rel="stylesheet" href="${e.url}">`:`<script src="${e.url}"></script>`).join("\n    ");n=(n=(n=(n=n.replace(/(<link[^>]+href=["'])([^"']+\.css)(["'][^>]*>)/g,(t,s,n)=>{let a=e.find(e=>e.name===n);return a?`<style>/* ${a.name} */
${a.content}</style>`:t})).replace(/<script([^>]*)\stype=["']text\/babel["']([^>]*)\ssrc=["']([^"']+)["']([^>]*)><\/script>/g,(t,s,n,a,i)=>{let r=e.find(e=>e.name===a);return r?`<script type="text/babel">/* ${r.name} */
${r.content}</script>`:t})).replace(/<script([^>]*)\stype=["']module["']([^>]*)\ssrc=["']([^"']+)["']([^>]*)><\/script>/g,(t,s,n,a,i)=>{let r=e.find(e=>e.name===a);return r?`<script type="module">/* ${r.name} */
${r.content}</script>`:t})).replace(/<script\s+src=["']([^"']+)["'][^>]*><\/script>/g,(t,s)=>{let n=e.find(e=>e.name===s);return n?`<script>/* ${n.name} */
${n.content}</script>`:t}),a&&(n=n.replace("</head>",`    ${a}
  </head>`));let i=`<script>
    (function() {
      var orig = { log: console.log, warn: console.warn, error: console.error, info: console.info };
      ['log','warn','error','info'].forEach(function(method) {
        console[method] = function() {
          var args = Array.prototype.slice.call(arguments);
          orig[method].apply(console, args);
          window.parent.postMessage({ type: 'console', method: method, args: args.slice(0, 10).map(function(a) {
            var s;
            try { s = typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a); } catch(e) { s = String(a); }
            return s.slice(0, 2000);
          }) }, '*');
        };
      });
      window.addEventListener('error', function(e) {
        if (e.message === 'Script error.' && e.lineno === 0) return;
        window.parent.postMessage({ type: 'console', method: 'error', args: [String(e.message + ' (line ' + e.lineno + ')').slice(0, 2000)] }, '*');
      });
      window.addEventListener('unhandledrejection', function(e) {
        window.parent.postMessage({ type: 'console', method: 'error', args: [String('Unhandled rejection: ' + e.reason).slice(0, 2000)] }, '*');
      });
    })();
  </script>`;return n.replace("<head>","<head>\n"+i)};var V=s(42643),K=s(99951),X=s(92699),G=s(7780);let Q="necto-ide-workspace",q=[{id:"full",label:"Full",icon:V.A,width:"100%"},{id:"desktop",label:"1024",icon:K.A,width:"1024px"},{id:"tablet",label:"768",icon:X.A,width:"768px"},{id:"mobile",label:"375",icon:G.A,width:"375px"}],Z=e=>{let t=e.split(".").pop().toLowerCase();return["html","htm"].includes(t)?"html":"css"===t?"css":["js","mjs","jsx","ts","tsx"].includes(t)?"javascript":"text"};var ee=s(27617),et=s(2734);let es=null,en=null;try{let e=s(84666);es=e.abbreviationTracker,en=e.expandAbbreviation}catch(e){}let ea=d()(()=>s.e(3673).then(s.bind(s,23673)).then(e=>e.default),{loadableGenerated:{webpack:()=>[null]},ssr:!1,loading:()=>(0,n.jsx)("div",{className:"flex-1 bg-[#1e1e1e] animate-pulse"})}),ei={html:[(0,_.qy)()],css:[(0,F.AH)()],javascript:[(0,J.Q2)({jsx:!0,typescript:!1})],text:[]},er=({type:e,className:t="w-4 h-4"})=>"html"===e?(0,n.jsx)(m.A,{className:`${t} text-orange-400`}):"css"===e?(0,n.jsx)(x.A,{className:`${t} text-blue-400`}):"javascript"===e?(0,n.jsx)(m.A,{className:`${t} text-yellow-400`}):(0,n.jsx)(p.A,{className:`${t} text-slate-400`}),el=[{id:"files",icon:h.A,label:"Explorer"},{id:"search",icon:u.A,label:"Search"},{id:"extensions",icon:f.A,label:"Extensions"},{id:"settings",icon:b.A,label:"Settings"}];function ec(e,t){return JSON.stringify([e.map(e=>[e.name,e.content]),t])}function eo(){let[e,t]=(0,c.useState)(!1),[a,r]=(0,c.useState)(Y.vanilla.files),[o,d]=(0,c.useState)(["index.html","style.css","app.js"]),[m,x]=(0,c.useState)("index.html"),[p,h]=(0,c.useState)([]),[f,b]=(0,c.useState)([]),[_,F]=(0,c.useState)(""),[J,V]=(0,c.useState)(!1),[K,X]=(0,c.useState)(!1),[G,eo]=(0,c.useState)(!1),[ed,em]=(0,c.useState)(!0),[ex,ep]=(0,c.useState)(!1),[eh,eu]=(0,c.useState)(""),[ef,eb]=(0,c.useState)([]),[eg,ej]=(0,c.useState)(!1),[ew,ev]=(0,c.useState)(""),[ey,eN]=(0,c.useState)(!1),[ek,eS]=(0,c.useState)(!1),[eC,eA]=(0,c.useState)(""),[eE,e$]=(0,c.useState)({}),[eT,eD]=(0,c.useState)(null),[eI,ez]=(0,c.useState)(""),[eL,eP]=(0,c.useState)("split"),[eR,eO]=(0,c.useState)("full"),[eW,e_]=(0,c.useState)("files"),[eF,eJ]=(0,c.useState)(""),eM=(0,c.useRef)(null),eH=(0,c.useRef)(null),eB=(0,c.useRef)(null);null===eB.current&&(eB.current=ec(a,p));let eY=(0,c.useRef)(null),eU=(0,c.useRef)(null);(0,c.useEffect)(()=>()=>clearTimeout(eU.current),[]),(0,c.useEffect)(()=>{t(!0)},[]),(0,c.useEffect)(()=>{if(e)try{let e=localStorage.getItem(Q);if(e){let{files:t,packages:s,openTabs:n}=JSON.parse(e);t?.length&&(r(t),x(t[0].id)),s?.length&&h(s),n?.length&&d(n),(t?.length||s?.length)&&(eB.current=ec(t?.length?t:a,s?.length?s:p))}}catch(e){}},[e]);let eV=(0,c.useCallback)(()=>{try{localStorage.setItem(Q,JSON.stringify({files:a,packages:p,openTabs:o}))}catch(e){}},[a,p,o]);(0,c.useEffect)(()=>{let e=e=>{(e.ctrlKey||e.metaKey)&&"s"===e.key&&(e.preventDefault(),eV())};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[eV]),(0,c.useEffect)(()=>{let e=e=>{if(eH.current&&e.source===eH.current.contentWindow&&e.data?.type==="console"){let t=Array.isArray(e.data.args)?e.data.args.slice(0,10).map(e=>String(e).slice(0,2e3)):[];b(s=>[...s.slice(-200),{method:String(e.data.method||"log"),args:t,time:new Date().toLocaleTimeString()}]),J||V(!0)}};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)},[J]),(0,c.useEffect)(()=>{eM.current?.scrollIntoView({behavior:"smooth"})},[f]),(0,c.useEffect)(()=>{let e=setTimeout(()=>{eY.current=null,F(U(a,p)),ec(a,p)!==eB.current&&(0,et.hs)("web-ide","run")},600);return eY.current=e,()=>{clearTimeout(e),eY.current===e&&(eY.current=null)}},[a,p]);let eK=a.find(e=>e.id===m)||a[0],eX=e=>{x(e),o.includes(e)||d(t=>[...t,e])},eG=()=>{eI.trim()&&r(e=>e.map(e=>e.id===eT?{...e,name:eI.trim(),type:Z(eI.trim())}:e)),eD(null)},eQ=async()=>{if(eh.trim()){ej(!0),eb([]);try{let e=await fetch(`https://api.cdnjs.com/libraries?search=${encodeURIComponent(eh)}&fields=filename,description,version&limit=10`),t=await e.json();eb(t.results||[])}catch{eb([])}finally{ej(!1)}}},eq=async()=>{try{let e=new(await Promise.all([s.e(8220),s.e(7524)]).then(s.t.bind(s,27524,23))).default;a.forEach(t=>e.file(t.name,t.content));let t=await e.generateAsync({type:"blob"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download="necto-project.zip",n.click(),(0,et.yQ)("web-ide","download")}catch{(0,et.qi)("web-ide","run","other")}},eZ=(0,c.useCallback)(e=>{let t=ei[e]||[],s=[...t,M.w4.of([B.Yc])];return es&&en&&("html"===e||"css"===e)?[...t,es("css"===e?{syntax:"css"}:void 0),H.Nb.highest(M.w4.of([{key:"Tab",run:en}])),M.w4.of([B.Yc])]:s},[]),e0={log:"text-slate-300",warn:"text-amber-400",error:"text-rose-400",info:"text-blue-400"},e1=(0,n.jsxs)(i(),{children:[(0,n.jsx)("title",{children:"Web IDE | necto (xto)"}),(0,n.jsx)("meta",{name:"description",content:"Browser-based Web IDE with multi-file editing, CDN packages, live preview, and console."}),(0,n.jsx)("link",{rel:"canonical",href:"https://xto.icu/tools/web-ide/"}),(0,n.jsx)("meta",{property:"og:title",content:"Web IDE | necto (xto)"}),(0,n.jsx)("meta",{property:"og:description",content:"A client-side Web IDE with multi-file editing, CDN packages, live preview, and a console, nothing is uploaded."}),(0,n.jsx)("meta",{property:"og:url",content:"https://xto.icu/tools/web-ide/"}),(0,n.jsx)("meta",{property:"og:type",content:"website"}),(0,n.jsx)("meta",{name:"twitter:title",content:"Web IDE | necto (xto)"}),(0,n.jsx)("meta",{name:"twitter:description",content:"A client-side Web IDE with multi-file editing, CDN packages, live preview, and a console, nothing is uploaded."})]});if(!e)return(0,n.jsxs)(n.Fragment,{children:[e1,(0,n.jsxs)("main",{className:"flex items-center justify-center h-screen bg-[#1e1e1e]",children:[(0,n.jsx)("h1",{className:"sr-only",children:"Web IDE: Online HTML, CSS & JavaScript Editor"}),(0,n.jsx)("p",{className:"sr-only",children:"XTO Web IDE is a client-side HTML, CSS, and JavaScript editor with multi-file editing, live preview, a console, and CDN package search via cdnjs, code stays in your browser and is never uploaded."}),(0,n.jsxs)("div",{className:"flex flex-col items-center gap-4",children:[(0,n.jsx)(g.A,{className:"w-8 h-8 text-[#007acc] animate-spin"}),(0,n.jsx)("span",{className:"text-sm text-slate-500",children:"Loading IDE..."})]})]}),(0,n.jsx)("div",{className:"sr-only",children:(0,n.jsx)(ee.A,{slug:"web-ide"})})]});let e5=q.find(e=>e.id===eR)||q[0],e3=(e,t=!1)=>{if(e.name.endsWith(".gitkeep"))return null;let s=m===e.id,i=t?e.name.split("/").pop():e.name;return(0,n.jsxs)("div",{onClick:()=>eX(e.id),className:`group flex items-center gap-2 ${t?"pl-8 pr-3 py-1.5":"px-3 py-2"} cursor-pointer text-xs transition-colors ${s?"bg-[#37373d] text-[#cccccc]":"text-[#999] hover:bg-[#2a2d2e] hover:text-[#ccc]"}`,children:[(0,n.jsx)(er,{type:e.type,className:"w-3.5 h-3.5 shrink-0"}),eT===e.id?(0,n.jsx)("input",{autoFocus:!0,value:eI,onChange:e=>ez(e.target.value),onBlur:eG,onKeyDown:e=>{"Enter"===e.key&&eG(),"Escape"===e.key&&eD(null)},className:"flex-1 min-w-0 bg-[#3c3c3c] border border-[#007acc] rounded px-1 text-xs text-[#ccc] outline-none select-text",onClick:e=>e.stopPropagation()}):(0,n.jsx)("span",{className:"flex-1 min-w-0 truncate",onDoubleClick:t=>{t.stopPropagation(),eD(e.id),ez(i)},children:i}),(0,n.jsx)("button",{onClick:t=>{var s;t.stopPropagation(),s=e.id,a.length<=1||(r(e=>{let t=e.filter(e=>e.id!==s);return m===s&&x(t[0]?.id),t}),d(e=>e.filter(e=>e!==s)))},"aria-label":`Delete ${i}`,title:`Delete ${i}`,className:"opacity-0 group-hover:opacity-100 text-[#555] hover:text-[#f44747] transition-all shrink-0 inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,n.jsx)(j.A,{className:"w-3 h-3","aria-hidden":"true"})})]},e.id)},e2=eF.trim()?a.filter(e=>!e.name.endsWith(".gitkeep")).flatMap(e=>{let t=e.content.split("\n").map((e,t)=>({line:t+1,text:e})).filter(e=>e.text.toLowerCase().includes(eF.toLowerCase()));return t.length?[{file:e,matches:t}]:[]}):[];return(0,n.jsxs)(n.Fragment,{children:[e1,(0,n.jsxs)("main",{className:`flex flex-col bg-[#1e1e1e] text-[#cccccc] select-none ${ex?"fixed inset-0 z-[100]":"h-screen"}`,children:[(0,n.jsx)("h1",{className:"sr-only",children:"Web IDE: Online HTML, CSS & JavaScript Editor"}),(0,n.jsx)("p",{className:"sr-only",children:"XTO Web IDE is a client-side HTML, CSS, and JavaScript editor with multi-file editing, live preview, a console, and CDN package search via cdnjs, code stays in your browser and is never uploaded."}),(0,n.jsx)("div",{className:"sr-only",children:(0,n.jsx)(ee.A,{slug:"web-ide"})}),(0,n.jsxs)("header",{className:"flex items-center justify-between bg-[#3c3c3c] h-11 sm:h-9 px-3 shrink-0 z-30 border-b border-[#1e1e1e]",children:[(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[!ex&&(0,n.jsx)(l(),{href:"/tools",className:"text-[#999] hover:text-white transition-colors",title:"Back to Tools",children:(0,n.jsx)(w.A,{className:"w-4 h-4"})}),(0,n.jsxs)("div",{className:"flex items-center gap-1.5 text-sm",children:[(0,n.jsx)("span",{className:"text-[#ccc] font-medium",children:"necto"}),(0,n.jsx)("span",{className:"text-[#75beff] font-bold",children:"IDE"}),(0,n.jsx)("span",{className:"text-[#b0b0b0] text-xs ml-1",children:"Web Code Editor"})]})]}),(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsxs)("button",{onClick:()=>X(!K),"aria-label":"Templates",title:"Templates",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] max-md:justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors flex items-center gap-1",children:[(0,n.jsx)(v.A,{className:"w-3 h-3 text-[#cca700]","aria-hidden":"true"}),(0,n.jsx)("span",{className:"hidden sm:inline",children:"Templates"})]}),(0,n.jsxs)("button",{onClick:eq,"aria-label":"Export project as ZIP",title:"Export project as ZIP",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] max-md:justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors flex items-center gap-1",children:[(0,n.jsx)(y.A,{className:"w-3 h-3","aria-hidden":"true"}),(0,n.jsx)("span",{className:"hidden sm:inline",children:"Export"})]}),(0,n.jsx)("button",{onClick:()=>{confirm("Reset to starter files?")&&(r(Y.vanilla.files),h([]),d(["index.html","style.css","app.js"]),x("index.html"),localStorage.removeItem(Q))},"aria-label":"Reset to starter files",title:"Reset to starter files",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] inline-flex items-center justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors",children:(0,n.jsx)(N.A,{className:"w-3 h-3","aria-hidden":"true"})}),(0,n.jsx)("button",{onClick:()=>ep(!ex),"aria-label":ex?"Exit fullscreen":"Enter fullscreen",title:ex?"Exit fullscreen":"Enter fullscreen",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] inline-flex items-center justify-center text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors",children:ex?(0,n.jsx)(k.A,{className:"w-3.5 h-3.5","aria-hidden":"true"}):(0,n.jsx)(S.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),K&&(0,n.jsx)("div",{className:"shrink-0 bg-[#252526] border-b border-[#3c3c3c] z-20",children:(0,n.jsxs)("div",{className:"p-4 max-w-4xl mx-auto",children:[(0,n.jsxs)("div",{className:"flex items-center justify-between mb-3",children:[(0,n.jsxs)("h2",{className:"text-sm font-bold text-[#ccc] flex items-center gap-2",children:[(0,n.jsx)(v.A,{className:"w-4 h-4 text-[#cca700]"})," Quick Start Templates"]}),(0,n.jsx)("button",{onClick:()=>X(!1),"aria-label":"Close templates",title:"Close templates",className:"text-[#555] hover:text-white inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,n.jsx)(C.A,{className:"w-4 h-4","aria-hidden":"true"})})]}),(0,n.jsx)("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:Object.entries(Y).map(([e,t])=>(0,n.jsxs)("button",{onClick:()=>{let s;confirm(`Load "${t.label}" template? Current files will be replaced.`)&&(r((s=Y[e]).files),h(s.packages),d(s.files.filter(e=>!e.name.endsWith(".gitkeep")).map(e=>e.id)),x(s.files[0].id),b([]),X(!1),localStorage.removeItem(Q))},className:"group p-3 bg-[#2d2d2d] hover:bg-[#3c3c3c] border border-[#3c3c3c] hover:border-[#007acc] rounded text-left transition-all",children:[(0,n.jsx)("div",{className:"text-xl mb-1",children:t.icon}),(0,n.jsx)("p",{className:"text-xs font-bold text-[#ccc] group-hover:text-white",children:t.label}),(0,n.jsx)("p",{className:"text-[10px] text-[#777] mt-0.5",children:t.desc})]},e))})]})}),(0,n.jsxs)("div",{className:"flex-1 flex overflow-hidden min-h-0",children:[(0,n.jsxs)("div",{className:"w-12 shrink-0 flex flex-col items-center bg-[#2c2c2c] border-r border-[#1e1e1e] pt-2 gap-0 z-10",children:[el.map(e=>{let t=e.icon,s=eW===e.id;return(0,n.jsx)("button",{onClick:()=>{eW===e.id&&"settings"!==e.id&&"extensions"!==e.id?em(!ed):(e_(e.id),"extensions"===e.id?eo(!0):"settings"===e.id&&X(!0),em(!0))},"aria-label":e.label,title:e.label,className:`relative w-12 h-12 flex items-center justify-center transition-colors ${s&&ed?"text-white border-l-2 border-l-[#007acc] bg-[#1e1e1e]":"text-[#858585] hover:text-white hover:bg-[#3c3c3c]"}`,children:(0,n.jsx)(t,{className:"w-5 h-5","aria-hidden":"true"})},e.id)}),(0,n.jsx)("div",{className:"flex-1"}),(0,n.jsxs)("div",{className:"flex flex-col items-center pb-2 gap-0",children:[(0,n.jsx)("button",{onClick:()=>V(!J),"aria-label":"Toggle Console",title:"Toggle Console",className:`w-12 h-12 flex items-center justify-center transition-colors ${J?"text-white border-l-2 border-l-[#007acc] bg-[#1e1e1e]":"text-[#858585] hover:text-white hover:bg-[#3c3c3c]"}`,children:(0,n.jsx)(A.A,{className:"w-5 h-5","aria-hidden":"true"})}),(0,n.jsx)("button",{onClick:eV,"aria-label":"Save All (Ctrl+S)",title:"Save All (Ctrl+S)",className:"w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white hover:bg-[#3c3c3c] transition-colors",children:(0,n.jsx)(E.A,{className:"w-5 h-5","aria-hidden":"true"})})]})]}),ed&&(0,n.jsxs)("aside",{className:"w-56 shrink-0 flex flex-col bg-[#252526] border-r border-[#1e1e1e]",children:[(0,n.jsxs)("div",{className:"flex items-center justify-between px-4 h-9 border-b border-[#3c3c3c]",children:[(0,n.jsxs)("span",{className:"text-[11px] font-semibold text-[#bbb] uppercase tracking-wider",children:["files"===eW&&"Explorer","search"===eW&&"Search","extensions"===eW&&"Packages","settings"===eW&&"Templates"]}),"files"===eW&&(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)("button",{onClick:()=>{eS(!0),eN(!1)},className:"p-0.5 rounded text-[#777] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"New folder",title:"New folder",children:(0,n.jsx)($.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})}),(0,n.jsx)("button",{onClick:()=>{eN(!0),eS(!1)},className:"p-0.5 rounded text-[#777] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"New file",title:"New file",children:(0,n.jsx)(T.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),"files"===eW&&(0,n.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[ek&&(0,n.jsx)("div",{className:"px-3 py-1 bg-[#2d2d2d]",children:(0,n.jsx)("input",{autoFocus:!0,value:eC,onChange:e=>eA(e.target.value),onKeyDown:e=>{"Enter"===e.key&&(()=>{if(!eC.trim())return;let e=eC.trim();r(t=>[...t,{id:`${Date.now()}-${e}/.gitkeep`,name:`${e}/.gitkeep`,type:"text",content:""}]),e$(t=>({...t,[e]:!0})),eA(""),eS(!1)})(),"Escape"===e.key&&eS(!1)},placeholder:"folder name",className:"w-full px-2 py-1 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] focus:outline-none select-text"})}),ey&&(0,n.jsx)("div",{className:"px-3 py-1 bg-[#2d2d2d]",children:(0,n.jsx)("input",{autoFocus:!0,value:ew,onChange:e=>ev(e.target.value),onKeyDown:e=>{"Enter"===e.key&&((e="")=>{if(!ew.trim())return;let t=e?`${e}/${ew.trim()}`:ew.trim(),s=Z(t),n={id:`${Date.now()}-${t}`,name:t,type:s,content:""};r(e=>[...e,n]),eX(n.id),ev(""),eN(!1)})(),"Escape"===e.key&&eN(!1)},placeholder:"filename.html",className:"w-full px-2 py-1 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] focus:outline-none select-text"})}),(0,n.jsx)("div",{className:"py-1",children:(()=>{let e,t,{folders:s,rootFiles:i}=(e={},t=[],a.forEach(s=>{let n=s.name.split("/");if(n.length>1){let t=n[0];(e[t]||=[]).push(s)}else t.push(s)}),{folders:e,rootFiles:t});return(0,n.jsxs)(n.Fragment,{children:[Object.entries(s).map(([e,t])=>(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{onClick:()=>e$(t=>({...t,[e]:!t[e]})),className:"group flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-xs text-[#999] hover:bg-[#2a2d2e] hover:text-[#ccc] transition-colors",children:[eE[e]?(0,n.jsx)(D.A,{className:"w-3 h-3 text-[#777]"}):(0,n.jsx)(I.A,{className:"w-3 h-3 text-[#777]"}),(0,n.jsx)(z.A,{className:"w-3.5 h-3.5 text-[#dcad5a] shrink-0"}),(0,n.jsx)("span",{className:"flex-1 truncate font-medium",children:e})]}),eE[e]&&t.map(e=>e3(e,!0))]},e)),i.map(e=>e3(e,!1))]})})()})]}),"search"===eW&&(0,n.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,n.jsx)("div",{className:"p-3",children:(0,n.jsx)("input",{value:eF,onChange:e=>eJ(e.target.value),placeholder:"Search files...",className:"w-full px-2.5 py-1.5 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] placeholder-[#777] focus:outline-none select-text"})}),e2.length>0&&(0,n.jsxs)("div",{className:"text-xs",children:[(0,n.jsxs)("p",{className:"px-3 py-1 text-[#777]",children:[e2.reduce((e,t)=>e+t.matches.length,0)," results"]}),e2.map(({file:e,matches:t})=>(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{className:"px-3 py-1.5 text-[#bbb] flex items-center gap-1.5",children:[(0,n.jsx)(er,{type:e.type,className:"w-3 h-3"}),(0,n.jsx)("span",{className:"truncate",children:e.name}),(0,n.jsx)("span",{className:"text-[#777] ml-auto",children:t.length})]}),t.slice(0,5).map((t,s)=>(0,n.jsxs)("div",{onClick:()=>(t.line,void(eX(e.id),e_("files"),eJ(""))),className:"px-6 py-1 cursor-pointer hover:bg-[#2a2d2e] text-[#999] truncate",children:[(0,n.jsxs)("span",{className:"text-[#555] mr-2",children:["L",t.line]}),(0,n.jsx)("span",{children:function(e,t){if(!t)return e;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return e.split(RegExp(`(${s})`,"gi")).map((e,t)=>t%2==1?(0,n.jsx)("span",{className:"text-[#e2c08d]",children:e},t):e)}(t.text,eF)})]},s))]},e.id))]}),eF.trim()&&0===e2.length&&(0,n.jsx)("p",{className:"px-3 text-xs text-[#777]",children:"No results found"})]}),"extensions"===eW&&(0,n.jsxs)("div",{className:"flex-1 overflow-y-auto p-3",children:[(0,n.jsxs)("div",{className:"flex gap-2 mb-3",children:[(0,n.jsx)("input",{value:eh,onChange:e=>eu(e.target.value),onKeyDown:e=>"Enter"===e.key&&eQ(),placeholder:"Search cdnjs...",className:"flex-1 px-2.5 py-1.5 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] placeholder-[#777] focus:outline-none select-text"}),(0,n.jsx)("button",{onClick:eQ,"aria-label":eg?"Searching cdnjs":"Search cdnjs",title:eg?"Searching cdnjs":"Search cdnjs",className:"px-2.5 py-1.5 bg-[#0e639c] hover:bg-[#1177bb] rounded text-white transition-colors text-xs",children:eg?(0,n.jsx)(g.A,{className:"w-3 h-3 animate-spin","aria-hidden":"true"}):(0,n.jsx)(u.A,{className:"w-3 h-3","aria-hidden":"true"})})]}),ef.length>0&&(0,n.jsx)("div",{className:"space-y-1 mb-3",children:ef.map(e=>(0,n.jsxs)("div",{className:"flex items-center justify-between p-2 bg-[#2d2d2d] rounded border border-[#3c3c3c]",children:[(0,n.jsxs)("div",{className:"min-w-0",children:[(0,n.jsx)("span",{className:"text-xs font-semibold text-[#ccc]",children:e.name}),(0,n.jsxs)("span",{className:"ml-1.5 text-[10px] text-[#777]",children:["v",e.version]})]}),p.find(t=>t.name===e.name)?(0,n.jsx)(L.A,{className:"w-3.5 h-3.5 text-[#4ec9b0] shrink-0"}):(0,n.jsx)("button",{onClick:()=>{let t;return t=`https://cdnjs.cloudflare.com/ajax/libs/${e.name}/${e.version}/${e.filename}`,void(!p.find(e=>e.url===t)&&h(s=>[...s,{name:e.name,version:e.version,url:t,css:e.filename.endsWith(".css")}]))},className:"px-2 py-0.5 text-[10px] font-semibold bg-[#0e639c] hover:bg-[#1177bb] text-white rounded transition-colors shrink-0",children:"Add"})]},e.name))}),p.length>0&&(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{className:"text-[10px] text-[#777] uppercase tracking-wider mb-1.5",children:"Installed"}),(0,n.jsx)("div",{className:"flex flex-wrap gap-1.5",children:p.map(e=>(0,n.jsxs)("span",{className:"flex items-center gap-1 px-2 py-0.5 bg-[#2d2d2d] border border-[#3c3c3c] text-[#4ec9b0] text-[10px] rounded",children:[e.name,"@",e.version,(0,n.jsx)("button",{onClick:()=>h(t=>t.filter(t=>t.url!==e.url)),"aria-label":`Remove ${e.name}`,title:`Remove ${e.name}`,className:"hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,n.jsx)(C.A,{className:"w-2.5 h-2.5","aria-hidden":"true"})})]},e.url))})]})]})]}),(0,n.jsxs)("div",{className:"flex-1 flex flex-col md:flex-row min-w-0 overflow-hidden",children:["preview"!==eL&&(0,n.jsxs)("div",{className:`flex flex-col min-h-0 border-b md:border-b-0 md:border-r border-[#252526] ${"editor"===eL?"flex-1":"flex-1 md:w-1/2"}`,children:[(0,n.jsx)("div",{className:"flex items-center bg-[#252526] overflow-x-auto shrink-0",style:{minHeight:"35px"},children:0===o.length?(0,n.jsx)("div",{className:"px-3 py-1.5 text-xs text-[#555]",children:"No open files"}):o.map((e,t)=>{let s=a.find(t=>t.id===e);if(!s)return null;let i=m===e;return(0,n.jsxs)("div",{onClick:()=>x(e),className:`group flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 text-xs whitespace-nowrap border-r border-[#1e1e1e] cursor-pointer transition-colors ${i?"bg-[#1e1e1e] text-[#ccc]":"bg-[#2d2d2d] text-[#a8a8a8] hover:text-white"}`,style:i?{borderBottom:"1px solid #1e1e1e",marginBottom:"-1px"}:{borderBottom:"1px solid #252526"},children:[(0,n.jsx)(er,{type:s.type,className:"w-3 h-3"}),(0,n.jsx)("span",{children:s.name.split("/").pop()}),(0,n.jsx)("button",{onClick:t=>{t?.stopPropagation(),d(t=>{let s=t.filter(t=>t!==e);return 0===s.length?t:(m===e&&x(s[s.length-1]),s)})},"aria-label":`Close ${s.name.split("/").pop()} tab`,title:`Close ${s.name.split("/").pop()} tab`,className:`ml-1 p-0.5 rounded transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px] ${i?"text-[#777] hover:text-white hover:bg-[#3c3c3c]":"text-transparent group-hover:text-[#777] hover:!text-white"}`,children:(0,n.jsx)(C.A,{className:"w-3 h-3","aria-hidden":"true"})})]},e)})}),(0,n.jsx)("div",{className:"flex-1 overflow-auto bg-[#1e1e1e] min-h-0",children:eK&&(0,n.jsx)(ea,{value:eK.content,height:"100%",theme:"dark",extensions:eZ(eK.type),onChange:e=>{r(t=>t.map(t=>t.id===m?{...t,content:e}:t))},className:"h-full text-[13px]",basicSetup:{lineNumbers:!0,foldGutter:!0,highlightActiveLine:!0,highlightSelectionMatches:!0,autocompletion:!0,closeBrackets:!0,indentOnInput:!0,tabSize:2}},eK.id)}),(0,n.jsxs)("div",{className:`border-t border-[#252526] bg-[#1e1e1e] transition-all ${J?"h-44":"h-8"}`,children:[(0,n.jsxs)("div",{className:"flex items-center justify-between min-h-8 px-3 cursor-pointer bg-[#252526]",onClick:()=>V(!J),children:[(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[(0,n.jsx)(A.A,{className:"w-3.5 h-3.5 text-[#777]"}),(0,n.jsx)("span",{className:"text-xs font-semibold text-[#999] uppercase tracking-wider",children:"Console"}),f.filter(e=>"error"===e.method).length>0&&(0,n.jsxs)("span",{className:"px-1.5 py-0.5 text-[10px] rounded bg-[#5a1d1d] text-[#f48771]",children:[f.filter(e=>"error"===e.method).length," errors"]})]}),(0,n.jsxs)("div",{className:"flex items-center gap-2",children:[(0,n.jsx)("button",{onClick:e=>{e.stopPropagation(),b([])},className:"text-xs text-[#a8a8a8] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:"Clear"}),(0,n.jsx)(D.A,{className:`w-3.5 h-3.5 text-[#777] transition-transform ${J?"":"-rotate-90"}`})]})]}),J&&(0,n.jsxs)("div",{className:"h-36 overflow-y-auto px-3 py-1 font-mono text-xs space-y-0.5 bg-[#1e1e1e]",children:[0===f.length&&(0,n.jsx)("p",{className:"text-[#555] text-xs pt-1",children:"No output yet."}),f.map((e,t)=>(0,n.jsxs)("div",{className:`flex gap-2 ${e0[e.method]||"text-slate-300"}`,children:[(0,n.jsx)("span",{className:"text-[#555] shrink-0 text-[10px]",children:e.time}),(0,n.jsxs)("span",{className:"text-[#555] w-10 shrink-0 text-[10px]",children:["[",e.method,"]"]}),(0,n.jsx)("span",{className:"break-all",children:e.args.join(" ")})]},t)),(0,n.jsx)("div",{ref:eM})]})]})]}),"editor"!==eL&&(0,n.jsxs)("div",{className:`flex flex-col min-h-0 bg-white ${"preview"===eL?"flex-1":"flex-1 md:w-1/2"}`,children:[(0,n.jsxs)("div",{className:"flex items-center justify-between h-11 sm:h-9 px-3 bg-[#f3f3f3] border-b border-[#e0e0e0] shrink-0",children:[(0,n.jsxs)("div",{className:"flex gap-1.5",children:[(0,n.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#ed6a5e]"}),(0,n.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#f5bd4f]"}),(0,n.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#61c454]"})]}),(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)("div",{className:"hidden sm:flex items-center gap-1 bg-[#e0e0e0] p-0.5 rounded",children:q.map(e=>{let t=e.icon;return(0,n.jsx)("button",{onClick:()=>eO(e.id),"aria-label":"full"===e.id?"Full width preview":`Preview width ${e.width}`,title:"full"===e.id?"Full width preview":`Preview width ${e.width}`,className:`flex items-center gap-1 px-1.5 py-0.5 text-[10px] rounded transition-colors ${eR===e.id?"bg-white text-[#333] shadow-sm":"text-[#777] hover:text-[#555]"}`,children:(0,n.jsx)(t,{className:"w-3 h-3","aria-hidden":"true"})},e.id)})}),(0,n.jsx)("button",{onClick:()=>eP("editor"),className:"p-1 text-[#777] hover:text-[#333] rounded transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"Close Preview",title:"Close Preview",children:(0,n.jsx)(C.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),(0,n.jsx)("div",{className:"flex-1 overflow-auto flex justify-center bg-[#e0e0e0]",children:(0,n.jsx)("iframe",{srcDoc:_,title:"live-preview",width:"1024",height:"768",sandbox:"allow-scripts allow-modals allow-forms",className:"border-none bg-white",style:{width:e5.width,maxWidth:"100%",height:"100%",boxShadow:"full"!==eR?"0 0 20px rgba(0,0,0,0.12)":"none",borderRadius:"full"!==eR?"8px":"0",margin:"full"!==eR?"12px auto":"0"}},_.length%1e3)})]})]})]}),(0,n.jsxs)("footer",{className:"min-h-[44px] sm:h-6 sm:min-h-0 shrink-0 flex items-center justify-between px-3 bg-[#007acc] text-white text-[12px] z-10",children:[(0,n.jsxs)("div",{className:"flex items-center gap-4",children:[(0,n.jsx)("button",{onClick:()=>em(!ed),"aria-label":ed?"Hide sidebar":"Show sidebar",title:ed?"Hide sidebar":"Show sidebar",className:"flex items-center justify-center gap-1 hover:bg-[#1a8ad4] h-6 px-1 max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",children:ed?(0,n.jsx)(P.A,{className:"w-3 h-3","aria-hidden":"true"}):(0,n.jsx)(R.A,{className:"w-3 h-3","aria-hidden":"true"})}),(0,n.jsxs)("div",{className:"flex items-center gap-1",children:[(0,n.jsx)(O.A,{className:"w-3 h-3"}),(0,n.jsx)("span",{children:"main"})]}),(0,n.jsxs)("button",{onClick:()=>{clearTimeout(eY.current),eY.current=null,clearTimeout(eU.current),F(""),eU.current=setTimeout(()=>{eU.current=null,F(U(a,p)),(0,et.hs)("web-ide","run")},50)},className:"flex items-center justify-center gap-1 hover:bg-[#1a8ad4] h-6 px-1 max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",children:[(0,n.jsx)(W.A,{className:"w-3 h-3"}),(0,n.jsx)("span",{children:"Refresh Preview"})]})]}),(0,n.jsxs)("div",{className:"flex items-center gap-4",children:[(0,n.jsxs)("button",{onClick:()=>eP(e=>"split"===e?"editor":"editor"===e?"preview":"split"),className:"hover:bg-[#1a8ad4] h-6 px-1 flex items-center justify-center gap-1 cursor-pointer max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",title:"Toggle layout",children:[(0,n.jsx)(P.A,{className:"w-3 h-3"}),(0,n.jsx)("span",{className:"capitalize",children:eL})]}),(0,n.jsx)("span",{className:"hover:bg-[#1a8ad4] h-6 px-1 flex items-center",children:eK?.name||"No file"}),(0,n.jsx)("span",{className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",children:"UTF-8"}),(0,n.jsx)("span",{className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",children:eK?.type==="html"?"HTML":eK?.type==="css"?"CSS":eK?.type==="javascript"?"JavaScript":"Plain Text"}),(0,n.jsxs)("button",{type:"button",className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",onClick:eV,children:[(0,n.jsx)(E.A,{className:"w-3 h-3 mr-1"}),"Saved"]})]})]})]})]})}},91033:(e,t,s)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/tools/web-ide",function(){return s(52513)}])}},e=>{e.O(0,[6212,6428,3067,8420,4421,9500,7617,636,6593,8792],()=>e(e.s=91033)),_N_E=e.O()}]);