(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7277],{52513:(e,t,s)=>{"use strict";s.r(t),s.d(t,{default:()=>el});var a=s(37876),i=s(77328),n=s.n(i),r=s(48230),l=s.n(r),c=s(14232),o=s(18847),d=s.n(o),m=s(89425),x=s(45467),p=s(81397),h=s(17554),u=s(72699),b=s(35549),f=s(14802),g=s(67467),j=s(12560),w=s(66198),v=s(54214),y=s(71579),N=s(43695),k=s(76920),S=s(27774),C=s(55305),A=s(16755),E=s(19114),$=s(91850),T=s(44303),D=s(88309),I=s(49389),L=s(23279),P=s(10086),z=s(39973),R=s(84341),O=s(90660),W=s(88545),F=s(77469),M=s(30143),H=s(55128),J=s(90558),_=s(77518),B=s(33711);let U={vanilla:{label:"Vanilla JS",icon:"\uD83D\uDFE8",desc:"Pure HTML, CSS, and JavaScript",packages:[],files:[{id:"index.html",name:"index.html",type:"html",content:`<!DOCTYPE html>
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
console.log('Tailwind project loaded!');`}]}},Y=(e,t)=>{let s=e.find(e=>"html"===e.type&&("index.html"===e.name||e.name.endsWith("/index.html")))||e.find(e=>"html"===e.type);if(!s){let s=e.filter(e=>"css"===e.type),a=e.filter(e=>"javascript"===e.type),i=s.map(e=>`<style>/* ${e.name} */
${e.content}</style>`).join("\n"),n=a.map(e=>`<script type="module">/* ${e.name} */
${e.content}</script>`).join("\n"),r=t.map(e=>e.css?`<link rel="stylesheet" href="${e.url}">`:`<script src="${e.url}"></script>`).join("\n");return`<!DOCTYPE html><html><head>${r}${i}</head><body>${n}</body></html>`}let a=s.content,i=t.map(e=>e.css?`<link rel="stylesheet" href="${e.url}">`:`<script src="${e.url}"></script>`).join("\n    ");a=(a=(a=(a=a.replace(/(<link[^>]+href=["'])([^"']+\.css)(["'][^>]*>)/g,(t,s,a)=>{let i=e.find(e=>e.name===a);return i?`<style>/* ${i.name} */
${i.content}</style>`:t})).replace(/<script([^>]*)\stype=["']text\/babel["']([^>]*)\ssrc=["']([^"']+)["']([^>]*)><\/script>/g,(t,s,a,i,n)=>{let r=e.find(e=>e.name===i);return r?`<script type="text/babel">/* ${r.name} */
${r.content}</script>`:t})).replace(/<script([^>]*)\stype=["']module["']([^>]*)\ssrc=["']([^"']+)["']([^>]*)><\/script>/g,(t,s,a,i,n)=>{let r=e.find(e=>e.name===i);return r?`<script type="module">/* ${r.name} */
${r.content}</script>`:t})).replace(/<script\s+src=["']([^"']+)["'][^>]*><\/script>/g,(t,s)=>{let a=e.find(e=>e.name===s);return a?`<script>/* ${a.name} */
${a.content}</script>`:t}),i&&(a=a.replace("</head>",`    ${i}
  </head>`));let n=`<script>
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
  </script>`;return a.replace("<head>","<head>\n"+n)};var V=s(42643),K=s(99951),X=s(92699),G=s(7780);let Q="necto-ide-workspace",Z=[{id:"full",label:"Full",icon:V.A,width:"100%"},{id:"desktop",label:"1024",icon:K.A,width:"1024px"},{id:"tablet",label:"768",icon:X.A,width:"768px"},{id:"mobile",label:"375",icon:G.A,width:"375px"}],q=e=>{let t=e.split(".").pop().toLowerCase();return["html","htm"].includes(t)?"html":"css"===t?"css":["js","mjs","jsx","ts","tsx"].includes(t)?"javascript":"text"};var ee=s(27617);let et=null,es=null;try{let e=s(84666);et=e.abbreviationTracker,es=e.expandAbbreviation}catch(e){}let ea=d()(()=>s.e(3673).then(s.bind(s,23673)).then(e=>e.default),{loadableGenerated:{webpack:()=>[null]},ssr:!1,loading:()=>(0,a.jsx)("div",{className:"flex-1 bg-[#1e1e1e] animate-pulse"})}),ei={html:[(0,F.qy)()],css:[(0,M.AH)()],javascript:[(0,H.Q2)({jsx:!0,typescript:!1})],text:[]},en=({type:e,className:t="w-4 h-4"})=>"html"===e?(0,a.jsx)(m.A,{className:`${t} text-orange-400`}):"css"===e?(0,a.jsx)(x.A,{className:`${t} text-blue-400`}):"javascript"===e?(0,a.jsx)(m.A,{className:`${t} text-yellow-400`}):(0,a.jsx)(p.A,{className:`${t} text-slate-400`}),er=[{id:"files",icon:h.A,label:"Explorer"},{id:"search",icon:u.A,label:"Search"},{id:"extensions",icon:b.A,label:"Extensions"},{id:"settings",icon:f.A,label:"Settings"}];function el(){let[e,t]=(0,c.useState)(!1),[i,r]=(0,c.useState)(U.vanilla.files),[o,d]=(0,c.useState)(["index.html","style.css","app.js"]),[m,x]=(0,c.useState)("index.html"),[p,h]=(0,c.useState)([]),[b,f]=(0,c.useState)([]),[F,M]=(0,c.useState)(""),[H,V]=(0,c.useState)(!1),[K,X]=(0,c.useState)(!1),[G,el]=(0,c.useState)(!1),[ec,eo]=(0,c.useState)(!0),[ed,em]=(0,c.useState)(!1),[ex,ep]=(0,c.useState)(""),[eh,eu]=(0,c.useState)([]),[eb,ef]=(0,c.useState)(!1),[eg,ej]=(0,c.useState)(""),[ew,ev]=(0,c.useState)(!1),[ey,eN]=(0,c.useState)(!1),[ek,eS]=(0,c.useState)(""),[eC,eA]=(0,c.useState)({}),[eE,e$]=(0,c.useState)(null),[eT,eD]=(0,c.useState)(""),[eI,eL]=(0,c.useState)("split"),[eP,ez]=(0,c.useState)("full"),[eR,eO]=(0,c.useState)("files"),[eW,eF]=(0,c.useState)(""),eM=(0,c.useRef)(null),eH=(0,c.useRef)(null);(0,c.useEffect)(()=>{t(!0)},[]),(0,c.useEffect)(()=>{if(e)try{let e=localStorage.getItem(Q);if(e){let{files:t,packages:s,openTabs:a}=JSON.parse(e);t?.length&&(r(t),x(t[0].id)),s?.length&&h(s),a?.length&&d(a)}}catch(e){}},[e]);let eJ=(0,c.useCallback)(()=>{try{localStorage.setItem(Q,JSON.stringify({files:i,packages:p,openTabs:o}))}catch(e){}},[i,p,o]);(0,c.useEffect)(()=>{let e=e=>{(e.ctrlKey||e.metaKey)&&"s"===e.key&&(e.preventDefault(),eJ())};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[eJ]),(0,c.useEffect)(()=>{let e=e=>{if(eH.current&&e.source===eH.current.contentWindow&&e.data?.type==="console"){let t=Array.isArray(e.data.args)?e.data.args.slice(0,10).map(e=>String(e).slice(0,2e3)):[];f(s=>[...s.slice(-200),{method:String(e.data.method||"log"),args:t,time:new Date().toLocaleTimeString()}]),H||V(!0)}};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)},[H]),(0,c.useEffect)(()=>{eM.current?.scrollIntoView({behavior:"smooth"})},[b]),(0,c.useEffect)(()=>{let e=setTimeout(()=>M(Y(i,p)),600);return()=>clearTimeout(e)},[i,p]);let e_=i.find(e=>e.id===m)||i[0],eB=e=>{x(e),o.includes(e)||d(t=>[...t,e])},eU=()=>{eT.trim()&&r(e=>e.map(e=>e.id===eE?{...e,name:eT.trim(),type:q(eT.trim())}:e)),e$(null)},eY=async()=>{if(ex.trim()){ef(!0),eu([]);try{let e=await fetch(`https://api.cdnjs.com/libraries?search=${encodeURIComponent(ex)}&fields=filename,description,version&limit=10`),t=await e.json();eu(t.results||[])}catch{eu([])}finally{ef(!1)}}},eV=async()=>{let e=new(await Promise.all([s.e(8220),s.e(7524)]).then(s.t.bind(s,27524,23))).default;i.forEach(t=>e.file(t.name,t.content));let t=await e.generateAsync({type:"blob"}),a=document.createElement("a");a.href=URL.createObjectURL(t),a.download="necto-project.zip",a.click()},eK=(0,c.useCallback)(e=>{let t=ei[e]||[],s=[...t,J.w4.of([B.Yc])];return et&&es&&("html"===e||"css"===e)?[...t,et("css"===e?{syntax:"css"}:void 0),_.Nb.highest(J.w4.of([{key:"Tab",run:es}])),J.w4.of([B.Yc])]:s},[]),eX={log:"text-slate-300",warn:"text-amber-400",error:"text-rose-400",info:"text-blue-400"},eG=(0,a.jsxs)(n(),{children:[(0,a.jsx)("title",{children:"Web IDE | necto (xto)"}),(0,a.jsx)("meta",{name:"description",content:"Browser-based Web IDE with multi-file editing, CDN packages, live preview, and console."}),(0,a.jsx)("link",{rel:"canonical",href:"https://xto.icu/tools/web-ide/"}),(0,a.jsx)("meta",{property:"og:title",content:"Web IDE | necto (xto)"}),(0,a.jsx)("meta",{property:"og:description",content:"A client-side Web IDE with multi-file editing, CDN packages, live preview, and a console, nothing is uploaded."}),(0,a.jsx)("meta",{property:"og:url",content:"https://xto.icu/tools/web-ide/"}),(0,a.jsx)("meta",{property:"og:type",content:"website"}),(0,a.jsx)("meta",{name:"twitter:title",content:"Web IDE | necto (xto)"}),(0,a.jsx)("meta",{name:"twitter:description",content:"A client-side Web IDE with multi-file editing, CDN packages, live preview, and a console, nothing is uploaded."})]});if(!e)return(0,a.jsxs)(a.Fragment,{children:[eG,(0,a.jsxs)("main",{className:"flex items-center justify-center h-screen bg-[#1e1e1e]",children:[(0,a.jsx)("h1",{className:"sr-only",children:"Web IDE: Online HTML, CSS & JavaScript Editor"}),(0,a.jsx)("p",{className:"sr-only",children:"XTO Web IDE is a client-side HTML, CSS, and JavaScript editor with multi-file editing, live preview, a console, and CDN package search via cdnjs, code stays in your browser and is never uploaded."}),(0,a.jsxs)("div",{className:"flex flex-col items-center gap-4",children:[(0,a.jsx)(g.A,{className:"w-8 h-8 text-[#007acc] animate-spin"}),(0,a.jsx)("span",{className:"text-sm text-slate-500",children:"Loading IDE..."})]})]}),(0,a.jsx)("div",{className:"sr-only",children:(0,a.jsx)(ee.A,{slug:"web-ide"})})]});let eQ=Z.find(e=>e.id===eP)||Z[0],eZ=(e,t=!1)=>{if(e.name.endsWith(".gitkeep"))return null;let s=m===e.id,n=t?e.name.split("/").pop():e.name;return(0,a.jsxs)("div",{onClick:()=>eB(e.id),className:`group flex items-center gap-2 ${t?"pl-8 pr-3 py-1.5":"px-3 py-2"} cursor-pointer text-xs transition-colors ${s?"bg-[#37373d] text-[#cccccc]":"text-[#999] hover:bg-[#2a2d2e] hover:text-[#ccc]"}`,children:[(0,a.jsx)(en,{type:e.type,className:"w-3.5 h-3.5 shrink-0"}),eE===e.id?(0,a.jsx)("input",{autoFocus:!0,value:eT,onChange:e=>eD(e.target.value),onBlur:eU,onKeyDown:e=>{"Enter"===e.key&&eU(),"Escape"===e.key&&e$(null)},className:"flex-1 min-w-0 bg-[#3c3c3c] border border-[#007acc] rounded px-1 text-xs text-[#ccc] outline-none select-text",onClick:e=>e.stopPropagation()}):(0,a.jsx)("span",{className:"flex-1 min-w-0 truncate",onDoubleClick:t=>{t.stopPropagation(),e$(e.id),eD(n)},children:n}),(0,a.jsx)("button",{onClick:t=>{var s;t.stopPropagation(),s=e.id,i.length<=1||(r(e=>{let t=e.filter(e=>e.id!==s);return m===s&&x(t[0]?.id),t}),d(e=>e.filter(e=>e!==s)))},"aria-label":`Delete ${n}`,title:`Delete ${n}`,className:"opacity-0 group-hover:opacity-100 text-[#555] hover:text-[#f44747] transition-all shrink-0 inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,a.jsx)(j.A,{className:"w-3 h-3","aria-hidden":"true"})})]},e.id)},eq=eW.trim()?i.filter(e=>!e.name.endsWith(".gitkeep")).flatMap(e=>{let t=e.content.split("\n").map((e,t)=>({line:t+1,text:e})).filter(e=>e.text.toLowerCase().includes(eW.toLowerCase()));return t.length?[{file:e,matches:t}]:[]}):[];return(0,a.jsxs)(a.Fragment,{children:[eG,(0,a.jsxs)("main",{className:`flex flex-col bg-[#1e1e1e] text-[#cccccc] select-none ${ed?"fixed inset-0 z-[100]":"h-screen"}`,children:[(0,a.jsx)("h1",{className:"sr-only",children:"Web IDE: Online HTML, CSS & JavaScript Editor"}),(0,a.jsx)("p",{className:"sr-only",children:"XTO Web IDE is a client-side HTML, CSS, and JavaScript editor with multi-file editing, live preview, a console, and CDN package search via cdnjs, code stays in your browser and is never uploaded."}),(0,a.jsx)("div",{className:"sr-only",children:(0,a.jsx)(ee.A,{slug:"web-ide"})}),(0,a.jsxs)("header",{className:"flex items-center justify-between bg-[#3c3c3c] h-11 sm:h-9 px-3 shrink-0 z-30 border-b border-[#1e1e1e]",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[!ed&&(0,a.jsx)(l(),{href:"/tools",className:"text-[#999] hover:text-white transition-colors",title:"Back to Tools",children:(0,a.jsx)(w.A,{className:"w-4 h-4"})}),(0,a.jsxs)("div",{className:"flex items-center gap-1.5 text-sm",children:[(0,a.jsx)("span",{className:"text-[#ccc] font-medium",children:"necto"}),(0,a.jsx)("span",{className:"text-[#75beff] font-bold",children:"IDE"}),(0,a.jsx)("span",{className:"text-[#b0b0b0] text-xs ml-1",children:"Web Code Editor"})]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-1",children:[(0,a.jsxs)("button",{onClick:()=>X(!K),"aria-label":"Templates",title:"Templates",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] max-md:justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors flex items-center gap-1",children:[(0,a.jsx)(v.A,{className:"w-3 h-3 text-[#cca700]","aria-hidden":"true"}),(0,a.jsx)("span",{className:"hidden sm:inline",children:"Templates"})]}),(0,a.jsxs)("button",{onClick:eV,"aria-label":"Export project as ZIP",title:"Export project as ZIP",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] max-md:justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors flex items-center gap-1",children:[(0,a.jsx)(y.A,{className:"w-3 h-3","aria-hidden":"true"}),(0,a.jsx)("span",{className:"hidden sm:inline",children:"Export"})]}),(0,a.jsx)("button",{onClick:()=>{confirm("Reset to starter files?")&&(r(U.vanilla.files),h([]),d(["index.html","style.css","app.js"]),x("index.html"),localStorage.removeItem(Q))},"aria-label":"Reset to starter files",title:"Reset to starter files",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] inline-flex items-center justify-center text-[11px] text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors",children:(0,a.jsx)(N.A,{className:"w-3 h-3","aria-hidden":"true"})}),(0,a.jsx)("button",{onClick:()=>em(!ed),"aria-label":ed?"Exit fullscreen":"Enter fullscreen",title:ed?"Exit fullscreen":"Enter fullscreen",className:"px-2 py-1 max-md:min-h-[44px] max-md:min-w-[44px] inline-flex items-center justify-center text-[#c6c6c6] hover:text-white hover:bg-[#505050] rounded transition-colors",children:ed?(0,a.jsx)(k.A,{className:"w-3.5 h-3.5","aria-hidden":"true"}):(0,a.jsx)(S.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),K&&(0,a.jsx)("div",{className:"shrink-0 bg-[#252526] border-b border-[#3c3c3c] z-20",children:(0,a.jsxs)("div",{className:"p-4 max-w-4xl mx-auto",children:[(0,a.jsxs)("div",{className:"flex items-center justify-between mb-3",children:[(0,a.jsxs)("h2",{className:"text-sm font-bold text-[#ccc] flex items-center gap-2",children:[(0,a.jsx)(v.A,{className:"w-4 h-4 text-[#cca700]"})," Quick Start Templates"]}),(0,a.jsx)("button",{onClick:()=>X(!1),"aria-label":"Close templates",title:"Close templates",className:"text-[#555] hover:text-white inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,a.jsx)(C.A,{className:"w-4 h-4","aria-hidden":"true"})})]}),(0,a.jsx)("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2",children:Object.entries(U).map(([e,t])=>(0,a.jsxs)("button",{onClick:()=>{let s;confirm(`Load "${t.label}" template? Current files will be replaced.`)&&(r((s=U[e]).files),h(s.packages),d(s.files.filter(e=>!e.name.endsWith(".gitkeep")).map(e=>e.id)),x(s.files[0].id),f([]),X(!1),localStorage.removeItem(Q))},className:"group p-3 bg-[#2d2d2d] hover:bg-[#3c3c3c] border border-[#3c3c3c] hover:border-[#007acc] rounded text-left transition-all",children:[(0,a.jsx)("div",{className:"text-xl mb-1",children:t.icon}),(0,a.jsx)("p",{className:"text-xs font-bold text-[#ccc] group-hover:text-white",children:t.label}),(0,a.jsx)("p",{className:"text-[10px] text-[#777] mt-0.5",children:t.desc})]},e))})]})}),(0,a.jsxs)("div",{className:"flex-1 flex overflow-hidden min-h-0",children:[(0,a.jsxs)("div",{className:"w-12 shrink-0 flex flex-col items-center bg-[#2c2c2c] border-r border-[#1e1e1e] pt-2 gap-0 z-10",children:[er.map(e=>{let t=e.icon,s=eR===e.id;return(0,a.jsx)("button",{onClick:()=>{eR===e.id&&"settings"!==e.id&&"extensions"!==e.id?eo(!ec):(eO(e.id),"extensions"===e.id?el(!0):"settings"===e.id&&X(!0),eo(!0))},"aria-label":e.label,title:e.label,className:`relative w-12 h-12 flex items-center justify-center transition-colors ${s&&ec?"text-white border-l-2 border-l-[#007acc] bg-[#1e1e1e]":"text-[#858585] hover:text-white hover:bg-[#3c3c3c]"}`,children:(0,a.jsx)(t,{className:"w-5 h-5","aria-hidden":"true"})},e.id)}),(0,a.jsx)("div",{className:"flex-1"}),(0,a.jsxs)("div",{className:"flex flex-col items-center pb-2 gap-0",children:[(0,a.jsx)("button",{onClick:()=>V(!H),"aria-label":"Toggle Console",title:"Toggle Console",className:`w-12 h-12 flex items-center justify-center transition-colors ${H?"text-white border-l-2 border-l-[#007acc] bg-[#1e1e1e]":"text-[#858585] hover:text-white hover:bg-[#3c3c3c]"}`,children:(0,a.jsx)(A.A,{className:"w-5 h-5","aria-hidden":"true"})}),(0,a.jsx)("button",{onClick:eJ,"aria-label":"Save All (Ctrl+S)",title:"Save All (Ctrl+S)",className:"w-12 h-12 flex items-center justify-center text-[#858585] hover:text-white hover:bg-[#3c3c3c] transition-colors",children:(0,a.jsx)(E.A,{className:"w-5 h-5","aria-hidden":"true"})})]})]}),ec&&(0,a.jsxs)("aside",{className:"w-56 shrink-0 flex flex-col bg-[#252526] border-r border-[#1e1e1e]",children:[(0,a.jsxs)("div",{className:"flex items-center justify-between px-4 h-9 border-b border-[#3c3c3c]",children:[(0,a.jsxs)("span",{className:"text-[11px] font-semibold text-[#bbb] uppercase tracking-wider",children:["files"===eR&&"Explorer","search"===eR&&"Search","extensions"===eR&&"Packages","settings"===eR&&"Templates"]}),"files"===eR&&(0,a.jsxs)("div",{className:"flex items-center gap-1",children:[(0,a.jsx)("button",{onClick:()=>{eN(!0),ev(!1)},className:"p-0.5 rounded text-[#777] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"New folder",title:"New folder",children:(0,a.jsx)($.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})}),(0,a.jsx)("button",{onClick:()=>{ev(!0),eN(!1)},className:"p-0.5 rounded text-[#777] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"New file",title:"New file",children:(0,a.jsx)(T.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),"files"===eR&&(0,a.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[ey&&(0,a.jsx)("div",{className:"px-3 py-1 bg-[#2d2d2d]",children:(0,a.jsx)("input",{autoFocus:!0,value:ek,onChange:e=>eS(e.target.value),onKeyDown:e=>{"Enter"===e.key&&(()=>{if(!ek.trim())return;let e=ek.trim();r(t=>[...t,{id:`${Date.now()}-${e}/.gitkeep`,name:`${e}/.gitkeep`,type:"text",content:""}]),eA(t=>({...t,[e]:!0})),eS(""),eN(!1)})(),"Escape"===e.key&&eN(!1)},placeholder:"folder name",className:"w-full px-2 py-1 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] focus:outline-none select-text"})}),ew&&(0,a.jsx)("div",{className:"px-3 py-1 bg-[#2d2d2d]",children:(0,a.jsx)("input",{autoFocus:!0,value:eg,onChange:e=>ej(e.target.value),onKeyDown:e=>{"Enter"===e.key&&((e="")=>{if(!eg.trim())return;let t=e?`${e}/${eg.trim()}`:eg.trim(),s=q(t),a={id:`${Date.now()}-${t}`,name:t,type:s,content:""};r(e=>[...e,a]),eB(a.id),ej(""),ev(!1)})(),"Escape"===e.key&&ev(!1)},placeholder:"filename.html",className:"w-full px-2 py-1 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] focus:outline-none select-text"})}),(0,a.jsx)("div",{className:"py-1",children:(()=>{let e,t,{folders:s,rootFiles:n}=(e={},t=[],i.forEach(s=>{let a=s.name.split("/");if(a.length>1){let t=a[0];(e[t]||=[]).push(s)}else t.push(s)}),{folders:e,rootFiles:t});return(0,a.jsxs)(a.Fragment,{children:[Object.entries(s).map(([e,t])=>(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{onClick:()=>eA(t=>({...t,[e]:!t[e]})),className:"group flex items-center gap-1.5 px-3 py-1.5 cursor-pointer text-xs text-[#999] hover:bg-[#2a2d2e] hover:text-[#ccc] transition-colors",children:[eC[e]?(0,a.jsx)(D.A,{className:"w-3 h-3 text-[#777]"}):(0,a.jsx)(I.A,{className:"w-3 h-3 text-[#777]"}),(0,a.jsx)(L.A,{className:"w-3.5 h-3.5 text-[#dcad5a] shrink-0"}),(0,a.jsx)("span",{className:"flex-1 truncate font-medium",children:e})]}),eC[e]&&t.map(e=>eZ(e,!0))]},e)),n.map(e=>eZ(e,!1))]})})()})]}),"search"===eR&&(0,a.jsxs)("div",{className:"flex-1 overflow-y-auto",children:[(0,a.jsx)("div",{className:"p-3",children:(0,a.jsx)("input",{value:eW,onChange:e=>eF(e.target.value),placeholder:"Search files...",className:"w-full px-2.5 py-1.5 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] placeholder-[#777] focus:outline-none select-text"})}),eq.length>0&&(0,a.jsxs)("div",{className:"text-xs",children:[(0,a.jsxs)("p",{className:"px-3 py-1 text-[#777]",children:[eq.reduce((e,t)=>e+t.matches.length,0)," results"]}),eq.map(({file:e,matches:t})=>(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"px-3 py-1.5 text-[#bbb] flex items-center gap-1.5",children:[(0,a.jsx)(en,{type:e.type,className:"w-3 h-3"}),(0,a.jsx)("span",{className:"truncate",children:e.name}),(0,a.jsx)("span",{className:"text-[#777] ml-auto",children:t.length})]}),t.slice(0,5).map((t,s)=>(0,a.jsxs)("div",{onClick:()=>(t.line,void(eB(e.id),eO("files"),eF(""))),className:"px-6 py-1 cursor-pointer hover:bg-[#2a2d2e] text-[#999] truncate",children:[(0,a.jsxs)("span",{className:"text-[#555] mr-2",children:["L",t.line]}),(0,a.jsx)("span",{children:function(e,t){if(!t)return e;let s=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return e.split(RegExp(`(${s})`,"gi")).map((e,t)=>t%2==1?(0,a.jsx)("span",{className:"text-[#e2c08d]",children:e},t):e)}(t.text,eW)})]},s))]},e.id))]}),eW.trim()&&0===eq.length&&(0,a.jsx)("p",{className:"px-3 text-xs text-[#777]",children:"No results found"})]}),"extensions"===eR&&(0,a.jsxs)("div",{className:"flex-1 overflow-y-auto p-3",children:[(0,a.jsxs)("div",{className:"flex gap-2 mb-3",children:[(0,a.jsx)("input",{value:ex,onChange:e=>ep(e.target.value),onKeyDown:e=>"Enter"===e.key&&eY(),placeholder:"Search cdnjs...",className:"flex-1 px-2.5 py-1.5 text-xs bg-[#3c3c3c] border border-[#0e639c] rounded text-[#ccc] placeholder-[#777] focus:outline-none select-text"}),(0,a.jsx)("button",{onClick:eY,"aria-label":eb?"Searching cdnjs":"Search cdnjs",title:eb?"Searching cdnjs":"Search cdnjs",className:"px-2.5 py-1.5 bg-[#0e639c] hover:bg-[#1177bb] rounded text-white transition-colors text-xs",children:eb?(0,a.jsx)(g.A,{className:"w-3 h-3 animate-spin","aria-hidden":"true"}):(0,a.jsx)(u.A,{className:"w-3 h-3","aria-hidden":"true"})})]}),eh.length>0&&(0,a.jsx)("div",{className:"space-y-1 mb-3",children:eh.map(e=>(0,a.jsxs)("div",{className:"flex items-center justify-between p-2 bg-[#2d2d2d] rounded border border-[#3c3c3c]",children:[(0,a.jsxs)("div",{className:"min-w-0",children:[(0,a.jsx)("span",{className:"text-xs font-semibold text-[#ccc]",children:e.name}),(0,a.jsxs)("span",{className:"ml-1.5 text-[10px] text-[#777]",children:["v",e.version]})]}),p.find(t=>t.name===e.name)?(0,a.jsx)(P.A,{className:"w-3.5 h-3.5 text-[#4ec9b0] shrink-0"}):(0,a.jsx)("button",{onClick:()=>{let t;return t=`https://cdnjs.cloudflare.com/ajax/libs/${e.name}/${e.version}/${e.filename}`,void(!p.find(e=>e.url===t)&&h(s=>[...s,{name:e.name,version:e.version,url:t,css:e.filename.endsWith(".css")}]))},className:"px-2 py-0.5 text-[10px] font-semibold bg-[#0e639c] hover:bg-[#1177bb] text-white rounded transition-colors shrink-0",children:"Add"})]},e.name))}),p.length>0&&(0,a.jsxs)("div",{children:[(0,a.jsx)("p",{className:"text-[10px] text-[#777] uppercase tracking-wider mb-1.5",children:"Installed"}),(0,a.jsx)("div",{className:"flex flex-wrap gap-1.5",children:p.map(e=>(0,a.jsxs)("span",{className:"flex items-center gap-1 px-2 py-0.5 bg-[#2d2d2d] border border-[#3c3c3c] text-[#4ec9b0] text-[10px] rounded",children:[e.name,"@",e.version,(0,a.jsx)("button",{onClick:()=>h(t=>t.filter(t=>t.url!==e.url)),"aria-label":`Remove ${e.name}`,title:`Remove ${e.name}`,className:"hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:(0,a.jsx)(C.A,{className:"w-2.5 h-2.5","aria-hidden":"true"})})]},e.url))})]})]})]}),(0,a.jsxs)("div",{className:"flex-1 flex flex-col md:flex-row min-w-0 overflow-hidden",children:["preview"!==eI&&(0,a.jsxs)("div",{className:`flex flex-col min-h-0 border-b md:border-b-0 md:border-r border-[#252526] ${"editor"===eI?"flex-1":"flex-1 md:w-1/2"}`,children:[(0,a.jsx)("div",{className:"flex items-center bg-[#252526] overflow-x-auto shrink-0",style:{minHeight:"35px"},children:0===o.length?(0,a.jsx)("div",{className:"px-3 py-1.5 text-xs text-[#555]",children:"No open files"}):o.map((e,t)=>{let s=i.find(t=>t.id===e);if(!s)return null;let n=m===e;return(0,a.jsxs)("div",{onClick:()=>x(e),className:`group flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 text-xs whitespace-nowrap border-r border-[#1e1e1e] cursor-pointer transition-colors ${n?"bg-[#1e1e1e] text-[#ccc]":"bg-[#2d2d2d] text-[#a8a8a8] hover:text-white"}`,style:n?{borderBottom:"1px solid #1e1e1e",marginBottom:"-1px"}:{borderBottom:"1px solid #252526"},children:[(0,a.jsx)(en,{type:s.type,className:"w-3 h-3"}),(0,a.jsx)("span",{children:s.name.split("/").pop()}),(0,a.jsx)("button",{onClick:t=>{t?.stopPropagation(),d(t=>{let s=t.filter(t=>t!==e);return 0===s.length?t:(m===e&&x(s[s.length-1]),s)})},"aria-label":`Close ${s.name.split("/").pop()} tab`,title:`Close ${s.name.split("/").pop()} tab`,className:`ml-1 p-0.5 rounded transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px] ${n?"text-[#777] hover:text-white hover:bg-[#3c3c3c]":"text-transparent group-hover:text-[#777] hover:!text-white"}`,children:(0,a.jsx)(C.A,{className:"w-3 h-3","aria-hidden":"true"})})]},e)})}),(0,a.jsx)("div",{className:"flex-1 overflow-auto bg-[#1e1e1e] min-h-0",children:e_&&(0,a.jsx)(ea,{value:e_.content,height:"100%",theme:"dark",extensions:eK(e_.type),onChange:e=>{r(t=>t.map(t=>t.id===m?{...t,content:e}:t))},className:"h-full text-[13px]",basicSetup:{lineNumbers:!0,foldGutter:!0,highlightActiveLine:!0,highlightSelectionMatches:!0,autocompletion:!0,closeBrackets:!0,indentOnInput:!0,tabSize:2}},e_.id)}),(0,a.jsxs)("div",{className:`border-t border-[#252526] bg-[#1e1e1e] transition-all ${H?"h-44":"h-8"}`,children:[(0,a.jsxs)("div",{className:"flex items-center justify-between min-h-8 px-3 cursor-pointer bg-[#252526]",onClick:()=>V(!H),children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)(A.A,{className:"w-3.5 h-3.5 text-[#777]"}),(0,a.jsx)("span",{className:"text-xs font-semibold text-[#999] uppercase tracking-wider",children:"Console"}),b.filter(e=>"error"===e.method).length>0&&(0,a.jsxs)("span",{className:"px-1.5 py-0.5 text-[10px] rounded bg-[#5a1d1d] text-[#f48771]",children:[b.filter(e=>"error"===e.method).length," errors"]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)("button",{onClick:e=>{e.stopPropagation(),f([])},className:"text-xs text-[#a8a8a8] hover:text-white transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]",children:"Clear"}),(0,a.jsx)(D.A,{className:`w-3.5 h-3.5 text-[#777] transition-transform ${H?"":"-rotate-90"}`})]})]}),H&&(0,a.jsxs)("div",{className:"h-36 overflow-y-auto px-3 py-1 font-mono text-xs space-y-0.5 bg-[#1e1e1e]",children:[0===b.length&&(0,a.jsx)("p",{className:"text-[#555] text-xs pt-1",children:"No output yet."}),b.map((e,t)=>(0,a.jsxs)("div",{className:`flex gap-2 ${eX[e.method]||"text-slate-300"}`,children:[(0,a.jsx)("span",{className:"text-[#555] shrink-0 text-[10px]",children:e.time}),(0,a.jsxs)("span",{className:"text-[#555] w-10 shrink-0 text-[10px]",children:["[",e.method,"]"]}),(0,a.jsx)("span",{className:"break-all",children:e.args.join(" ")})]},t)),(0,a.jsx)("div",{ref:eM})]})]})]}),"editor"!==eI&&(0,a.jsxs)("div",{className:`flex flex-col min-h-0 bg-white ${"preview"===eI?"flex-1":"flex-1 md:w-1/2"}`,children:[(0,a.jsxs)("div",{className:"flex items-center justify-between h-11 sm:h-9 px-3 bg-[#f3f3f3] border-b border-[#e0e0e0] shrink-0",children:[(0,a.jsxs)("div",{className:"flex gap-1.5",children:[(0,a.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#ed6a5e]"}),(0,a.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#f5bd4f]"}),(0,a.jsx)("div",{className:"w-2.5 h-2.5 rounded-full bg-[#61c454]"})]}),(0,a.jsxs)("div",{className:"flex items-center gap-1",children:[(0,a.jsx)("div",{className:"hidden sm:flex items-center gap-1 bg-[#e0e0e0] p-0.5 rounded",children:Z.map(e=>{let t=e.icon;return(0,a.jsx)("button",{onClick:()=>ez(e.id),"aria-label":"full"===e.id?"Full width preview":`Preview width ${e.width}`,title:"full"===e.id?"Full width preview":`Preview width ${e.width}`,className:`flex items-center gap-1 px-1.5 py-0.5 text-[10px] rounded transition-colors ${eP===e.id?"bg-white text-[#333] shadow-sm":"text-[#777] hover:text-[#555]"}`,children:(0,a.jsx)(t,{className:"w-3 h-3","aria-hidden":"true"})},e.id)})}),(0,a.jsx)("button",{onClick:()=>eL("editor"),className:"p-1 text-[#777] hover:text-[#333] rounded transition-colors inline-flex items-center justify-center max-md:min-h-[44px] max-md:min-w-[44px]","aria-label":"Close Preview",title:"Close Preview",children:(0,a.jsx)(C.A,{className:"w-3.5 h-3.5","aria-hidden":"true"})})]})]}),(0,a.jsx)("div",{className:"flex-1 overflow-auto flex justify-center bg-[#e0e0e0]",children:(0,a.jsx)("iframe",{srcDoc:F,title:"live-preview",width:"1024",height:"768",sandbox:"allow-scripts allow-modals allow-forms",className:"border-none bg-white",style:{width:eQ.width,maxWidth:"100%",height:"100%",boxShadow:"full"!==eP?"0 0 20px rgba(0,0,0,0.12)":"none",borderRadius:"full"!==eP?"8px":"0",margin:"full"!==eP?"12px auto":"0"}},F.length%1e3)})]})]})]}),(0,a.jsxs)("footer",{className:"min-h-[44px] sm:h-6 sm:min-h-0 shrink-0 flex items-center justify-between px-3 bg-[#007acc] text-white text-[12px] z-10",children:[(0,a.jsxs)("div",{className:"flex items-center gap-4",children:[(0,a.jsx)("button",{onClick:()=>eo(!ec),"aria-label":ec?"Hide sidebar":"Show sidebar",title:ec?"Hide sidebar":"Show sidebar",className:"flex items-center justify-center gap-1 hover:bg-[#1a8ad4] h-6 px-1 max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",children:ec?(0,a.jsx)(z.A,{className:"w-3 h-3","aria-hidden":"true"}):(0,a.jsx)(R.A,{className:"w-3 h-3","aria-hidden":"true"})}),(0,a.jsxs)("div",{className:"flex items-center gap-1",children:[(0,a.jsx)(O.A,{className:"w-3 h-3"}),(0,a.jsx)("span",{children:"main"})]}),(0,a.jsxs)("button",{onClick:()=>{M(""),setTimeout(()=>M(Y(i,p)),50)},className:"flex items-center justify-center gap-1 hover:bg-[#1a8ad4] h-6 px-1 max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",children:[(0,a.jsx)(W.A,{className:"w-3 h-3"}),(0,a.jsx)("span",{children:"Refresh Preview"})]})]}),(0,a.jsxs)("div",{className:"flex items-center gap-4",children:[(0,a.jsxs)("button",{onClick:()=>eL(e=>"split"===e?"editor":"editor"===e?"preview":"split"),className:"hover:bg-[#1a8ad4] h-6 px-1 flex items-center justify-center gap-1 cursor-pointer max-md:min-h-[44px] max-md:min-w-[44px] transition-colors",title:"Toggle layout",children:[(0,a.jsx)(z.A,{className:"w-3 h-3"}),(0,a.jsx)("span",{className:"capitalize",children:eI})]}),(0,a.jsx)("span",{className:"hover:bg-[#1a8ad4] h-6 px-1 flex items-center",children:e_?.name||"No file"}),(0,a.jsx)("span",{className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",children:"UTF-8"}),(0,a.jsx)("span",{className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",children:e_?.type==="html"?"HTML":e_?.type==="css"?"CSS":e_?.type==="javascript"?"JavaScript":"Plain Text"}),(0,a.jsxs)("button",{type:"button",className:"hidden sm:flex items-center hover:bg-[#1a8ad4] h-6 px-1",onClick:eJ,children:[(0,a.jsx)(E.A,{className:"w-3 h-3 mr-1"}),"Saved"]})]})]})]})]})}},91033:(e,t,s)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/tools/web-ide",function(){return s(52513)}])}},e=>{e.O(0,[6212,6428,3067,8420,4421,9500,7617,636,6593,8792],()=>e(e.s=91033)),_N_E=e.O()}]);