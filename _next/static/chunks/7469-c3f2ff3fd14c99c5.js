"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7469],{2734:(e,a,t)=>{t.d(a,{hs:()=>c,qi:()=>p,yQ:()=>h});let r=new Set(["ai-image-generator","blockchain-message","browser-fingerprint","deepseek-usage","device-bridge","docker-builder","docker-visualizer","encrypt-decrypt","hash-generator","image-token-calculator","javascript-obfuscator","key-forge","log-reader","p2p-chat","p2p-file-drop","prompt-lab","secret-split","url-shortener","web-ide"]),n=new Set(["encrypt","decrypt","hash","analyze","obfuscate","connect","send","build","visualize","run","load","shorten","generate","parse","calculate","verify","split","combine"]),o=new Set(["copy","download","share","open"]),i=new Set(["validation","network","crypto","other"]),l=/^[a-z][a-z0-9_]{0,39}$/,s=/^[a-z][a-z0-9_]{0,29}$/;function u(e,a){if(!window["ga-disable-G-0Y3FKS660Y"]&&"function"==typeof window.gtag&&"string"==typeof e&&l.test(e))try{window.gtag("event",e,function(e){let a={};if(!e||"object"!=typeof e||Array.isArray(e))return a;let t=Object.keys(e);for(let r=0;r<t.length;r+=1){let n=t[r];if(!s.test(n))continue;let o=e[n];"string"==typeof o?o.length<=60&&(a[n]=o):"number"==typeof o?Number.isFinite(o)&&(a[n]=o):"boolean"==typeof o&&(a[n]=o)}return a}(a))}catch{}}function c(e,a){r.has(e)&&n.has(a)&&u("tool_use",{tool:e,action:a})}function h(e,a){r.has(e)&&o.has(a)&&u("tool_export",{tool:e,kind:a})}function p(e,a,t){r.has(e)&&n.has(a)&&u("tool_error",{tool:e,action:a,code:i.has(t)?t:"other"})}},55022:(e,a,t)=>{t.d(a,{BS:()=>y,Dk:()=>r.D,EA:()=>M,J3:()=>s,O5:()=>m,QR:()=>j,Qw:()=>h,XH:()=>x,a3:()=>f,bk:()=>k,kK:()=>O,ki:()=>w,mD:()=>U,mE:()=>i,pU:()=>p,q9:()=>A,qU:()=>g,sj:()=>q,t0:()=>u});var r=t(71126);function n(e){let a;if(!(e>0))throw Error("randomInt: maxExclusive must be > 0");let t=Math.floor(0x100000000/e)*e,r=new Uint32Array(1);do crypto.getRandomValues(r),a=r[0];while(a>=t);return a%e}function o(e){return e[n(e.length)]}let i={lower:"abcdefghijklmnopqrstuvwxyz",upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",digits:"0123456789",symbols:"!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"},l="0O1lI|`'\"",s={base62:{label:"Base62: A-Z a-z 0-9",chars:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"},base58:{label:"Base58, no 0 O I l",chars:"ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789"},base64url:{label:"Base64url: URL-safe",chars:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"},hex:{label:"Hex, 0-9 a-f",chars:"0123456789abcdef"}};function u(e,a=!1){let t=e.map(e=>i[e]||"").join("");return a?[...t].filter(e=>!l.includes(e)).join(""):t}let c=Math.log10(2);function h(e,a){return e&&a?e*Math.log2(a):0}function p(e){return e*c}let d={0:"⁰",1:"\xb9",2:"\xb2",3:"\xb3",4:"⁴",5:"⁵",6:"⁶",7:"⁷",8:"⁸",9:"⁹","-":"⁻"};function g(e){if(Number.isNaN(e))return"n/a";if(!Number.isFinite(e))return e>0?"∞":"n/a";if(e>=0&&e<4)return Math.round(Math.pow(10,e)).toLocaleString("en-US");let a=Math.floor(e),t=Math.pow(10,e-a),r=String(a).split("").map(e=>d[e]||e).join("");return`${t.toFixed(+(t<9.95))} \xd7 10${r}`}let m=[{id:"online-10",group:"Online",label:"Login, strict rate limit",rate:10,assumption:"10 attempts/sec, assumption, not a benchmark"},{id:"online-1000",group:"Online",label:"Login, loose rate limit",rate:1e3,assumption:"1,000 attempts/sec, assumption"},{id:"online-open",group:"Online",label:"Unthrottled endpoint (distributed)",rate:1e4,assumption:"10⁴ attempts/sec from many sources, assumption"},{id:"bcrypt12",group:"Offline",label:"bcrypt cost 12 (1 GPU)",rate:1700,assumption:"derived: 2.13 \xd7 10⁵ H/s @ cost 5 \xf7 2⁷ (hashcat, RTX 4090)"},{id:"sha256",group:"Offline",label:"Unsalted SHA-256 (1 GPU)",rate:22e9,assumption:"hashcat v7.0.0, RTX 4090: 22.1 GH/s"},{id:"md5",group:"Offline",label:"Unsalted MD5 (1 GPU)",rate:16e10,assumption:"hashcat v7.0.0, RTX 4090: 163.4 GH/s"}],b=[{one:"second",many:"seconds",log10:0},{one:"minute",many:"minutes",log10:Math.log10(60)},{one:"hour",many:"hours",log10:Math.log10(3600)},{one:"day",many:"days",log10:Math.log10(86400)},{one:"year",many:"years",log10:Math.log10(0x1e187e0)}];function f(e){if(!Number.isFinite(e))return{text:"∞",comparison:null};if(e<0)return{text:"< 1 second",comparison:null};let a=b[0];for(let t of b)e>=t.log10&&(a=t);let t=e-a.log10,r=Math.round(Math.pow(10,t)),n=t<4?`${r.toLocaleString("en-US")} ${1===r?a.one:a.many}`:`${g(t)} ${a.many}`,o=e-b[4].log10;return{text:n,comparison:"years"===a.many&&Math.pow(10,o)>138e8?`${g(o-Math.log10(138e8))} \xd7 the age of the universe`:null}}function y(e,a,t=.5){return e&&a?e*c-Math.log10(a)+Math.log10(t):-1/0}function k({length:e=20,sets:a=["lower","upper","digits","symbols"],excludeAmbiguous:t=!1,guarantee:r=!0}){let s=a.filter(e=>i[e]);if(!s.length)return"";let u=s.map(e=>{let a=i[e];return t?[...a].filter(e=>!l.includes(e)).join(""):a}),c=u.join(""),h=[];if(r)for(let e of u)e.length&&h.push(o(e));for(;h.length<e;)h.push(o(c));return(function(e){let a=e.slice();for(let e=a.length-1;e>0;e--){let t=n(e+1);[a[e],a[t]]=[a[t],a[e]]}return a})(h).slice(0,e).join("")}function w({words:e=5,separator:a="-",capitalize:t=!1,digits:r=0}){let o=[];for(let a=0;a<e;a++)o.push(A[n(A.length)]);let i=o.join(a);return t&&(i=i.charAt(0).toUpperCase()+i.slice(1)),r>0&&(i+=String(n(Math.pow(10,r))).padStart(r,"0")),i}let v=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let t=a;for(let e=0;e<8;e++)t=1&t?0xedb88320^t>>>1:t>>>1;e[a]=t>>>0}return e})();function j(e){let a=0xffffffff;for(let t=0;t<e.length;t++)a=v[(a^e.charCodeAt(t))&255]^a>>>8;return(0xffffffff^a)>>>0}function x({prefix:e="",bodyLength:a=32,alphabet:t="base62",group:r=0,checksum:n=!1}){let i=(s[t]||s.base62).chars,l="";for(let e=0;e<a;e++)l+=o(i);let u="";n&&(u=j(l).toString(36).padStart(7,"0").slice(-4));let c=e+l+u;if(!r)return c;let h=c.slice(e.length).replace(RegExp(`(.{${r}})(?=.)`,"g"),"$1-");return e+h}function M({bodyLength:e,alphabet:a,checksum:t=!1}){return h(e,(s[a]||s.base62).chars.length)+(t?Math.log2(1679616):0)}function z(e){return e.replace(/[0]/g,"o").replace(/[1|!]/g,"l").replace(/[3]/g,"e").replace(/[4@]/g,"a").replace(/[5$]/g,"s").replace(/[7]/g,"t").replace(/[8]/g,"b")}let $=["qwertyuiop","asdfghjkl","zxcvbnm","1234567890"],S="abcdefghijklmnopqrstuvwxyz0123456789";function q(e){let a=0;return/[a-z]/.test(e)&&(a+=26),/[A-Z]/.test(e)&&(a+=26),/[0-9]/.test(e)&&(a+=10),/[^a-zA-Z0-9]/.test(e)&&(a+=32),a||1}function U(e){let a=[];if(!e)return{bits:0,source:"estimate",alphabetSize:0,findings:a};let t=q(e),r=function(e){for(let a of[e.toLowerCase().replace(/[\s\-_.]+/g,"").replace(/\d+$/,""),z(e.toLowerCase()).replace(/[\s\-_.]+/g,"")]){let e=function(e,a=3){let t=[],r=0;for(;r<e.length;){let n=null;for(let t of A)t.length<a||t.length>e.length-r||e.startsWith(t,r)&&(!n||t.length>n.length)&&(n=t);if(!n)return null;t.push(n),r+=n.length}return t.length>=2?t:null}(a);if(e)return e}return null}(e);if(r){let n=(e.match(/\d/g)||[]).length;return a.push({id:"passphrase",label:`${r.length} dictionary words: ${r.join(" + ")}`,chars:e.length}),n&&a.push({id:"digits",label:`${n} digit${1===n?"":"s"}`,chars:n}),{bits:r.length*Math.log2(A.length)+n*Math.log2(10),source:"estimate",alphabetSize:t,findings:a}}let n=z(e.toLowerCase()),o=Math.log2(t),i=Array(e.length).fill(null),l=(e,t,r,n)=>{for(let a=e;a<e+t;a++)if(null!==i[a])return!1;for(let a=e;a<e+t;a++)i[a]=r/t;return a.push({...n,chars:t}),!0},s=function(e){let a=null;for(let t of A)t.length<4||t.length>e.length||e.includes(t)&&(!a||t.length>a.length)&&(a=t);return a}(n);s&&l(n.indexOf(s),s.length,Math.log2(A.length),{id:"dictionary",label:`dictionary word: "${s}"`});for(let a=0;a<e.length;a++){if(null!==i[a])continue;let t=function(e,a){let t=0;for(let r of $)for(let n=0;n<r.length;n++){let o=0;for(;a+o<e.length&&n+o<r.length&&e[a+o]===r[n+o];)o++;o>t&&(t=o)}return t>=4?t:0}(n,a);if(t&&l(a,t,3,{id:"keyboard",label:`keyboard walk: "${e.slice(a,a+t)}"`}))continue;let r=function(e,a){let t=0;for(let r of[1,-1]){let n=1;for(;n<26;){let t=S.indexOf(e[a+n-1]),o=S.indexOf(e[a+n]);if(-1===t||-1===o||o-t!==r)break;n++}n>t&&(t=n)}return t>=3?t:0}(n,a);if(r&&l(a,r,2,{id:"sequence",label:`ascending/descending run: "${e.slice(a,a+r)}"`}))continue;let o=function(e,a){let t=1;for(;a+t<e.length&&e[a+t]===e[a];)t++;return t>=3?t:0}(n,a);if(o){l(a,o,Math.log2(10),{id:"repeat",label:`${o} identical characters in a row`});continue}let s=e.slice(a).match(/^(19|20)\d{2}/);s&&l(a,4,Math.log2(200),{id:"year",label:`year: ${s[0]}`})}let u=0;for(let a=0;a<e.length;a++)u+=null===i[a]?o:i[a];return{bits:Math.max(u,Math.log2(t)),source:"estimate",alphabetSize:t,findings:a}}let A=[...new Set(`
password qwerty qwertyuiop asdfgh zxcvbn letmein welcome admin administrator root guest
monkey dragon master shadow sunshine princess football baseball basketball soccer iloveyou
trustno1 superman batman spiderman starwars whatever freedom computer internet samsung google
facebook twitter secret hunter ninja samurai pirate wizard knight castle sword shield
arrow magic potion phoenix unicorn griffin thunder lightning storm blizzard tornado tsunami
volcano eclipse comet meteor galaxy nebula cosmos planet saturn jupiter mercury venus mars
pluto orbit rocket shuttle astronaut satellite gravity quantum atom molecule electron photon
laser magnet plasma fusion reactor engine turbine piston diesel petrol bicycle motorcycle scooter
truck tractor train railway airport airline pilot captain sailor anchor harbor lighthouse
island beach desert jungle forest mountain valley canyon glacier iceberg ocean river
waterfall lake lagoon coral dolphin whale shark octopus penguin turtle rabbit hamster
squirrel raccoon otter beaver badger fox wolf coyote lynx jaguar leopard
cheetah panther tiger lion elephant giraffe zebra rhino hippo camel llama
alpaca donkey pony stallion falcon eagle hawk owl raven crow sparrow
robin finch parrot flamingo pelican stork crane heron swan goose duckling
chicken rooster turkey pheasant quail pigeon seagull albatross apple orange banana
grape cherry peach apricot mango papaya pineapple watermelon strawberry blueberry raspberry
blackberry cranberry lemon lime coconut almond walnut peanut cashew pistachio
hazelnut chestnut coffee espresso cappuccino latte mocha chocolate caramel vanilla cinnamon
nutmeg ginger pepper sugar honey syrup pancake waffle muffin cookie biscuit
brownie cupcake donut bagel croissant bread butter cheese yogurt pudding noodle
dumpling samosa taco burrito burger pizza pasta spaghetti lasagna risotto sushi
ramen curry soup salad omelette bacon sausage steak salmon tuna shrimp
lobster oyster avocado tomato potato carrot broccoli spinach cabbage lettuce cucumber
pumpkin radish onion garlic mushroom corn wheat barley rice quinoa lentil
garden flower rose tulip daisy lily orchid lotus jasmine lavender sunflower
dandelion cactus bamboo willow maple cedar pine birch aspen redwood sequoia
blossom petal pollen nectar honeycomb beehive butterfly dragonfly ladybug beetle spider
scorpion mantis cricket grasshopper firefly moth caterpillar cocoon anthill termite
hornet wasp bee key keyboard monitor laptop desktop server router switch
firewall network protocol socket packet binary hexcode cipher encrypt decrypt hashcode
salt token session cookie cache buffer daemon kernel shell terminal console
command script function variable array object string integer boolean loop stack
queue tree graph algorithm compiler debugger runtime bytecode memory storage disk
driver firmware hardware software cloud cluster docker kubernetes container image
volume ingress gateway proxy tunnel bridge subnet port domain hostname endpoint
request response header payload webhook api sdk sayang cinta kasih rahasia indonesia jakarta
bandung surabaya semarang yogyakarta medan makassar bali lombok sumatra borneo sulawesi papua
nusantara merdeka semangat keluarga sahabat teman saudara sekolah kampus kantor guru
dosen murid mahasiswa buku pena kertas meja kursi pintu jendela rumah
dapur kamar taman jalan pasar toko warung nasi sate rendang bakso
soto kerupuk tempe tahu sambal kelapa pisang mangga rambutan durian
salak jambu jeruk semangka pepaya singkong jagung padi sawah kebun
hutan gunung pantai laut sungai danau pulau langit awan hujan
panas dingin angin badai bulan bintang matahari senja fajar malam
pagi siang sore minggu hari jam menit detik merah kuning
hijau biru putih hitam ungu jingga emas perak tembaga besi
kayu batu pasir tanah air api udara cahaya gelap terang
besar kecil tinggi rendah panjang pendek cepat lambat kuat lemah
baru lama muda tua baik buruk benar salah suka duka
bahagia sedih marah takut berani sabar jujur adil bijak pintar
rajin sehat sakit kaya ramai sepi indah cantik manis pahit
asin asam pedas michael jennifer jessica daniel thomas andrew joshua ashley
amanda nicole matthew christopher anthony stephanie brian kevin rachel melissa patrick
samantha nathan victoria alexander rebecca gabriel emily lauren brandon justin
olivia sophia isabella charlotte amelia harper evelyn abigail elijah lucas
mason logan ethan jacob noah liam william james henry sebastian
jack owen leo adam david joseph samuel benjamin agus budi
dewi sari putra putri rizky fitri ahmad siti wahyu nurul
bagus ayu dimas rina yudi taufik hendra lina sinta rudi
wati susi bayu galih ratna yuni arif iwan dedi eko
fajar gita hana irfan joko karina lukman mira nanda prasetyo
surya umar vina wawan yanti zaki january february march april may june
july august september october november december monday tuesday wednesday thursday friday saturday
sunday winter spring summer autumn season holiday vacation weekend birthday anniversary
wedding party festival concert guitar piano violin drum trumpet flute
saxophone orchestra melody rhythm harmony chorus singer dancer artist painter sculptor
writer poet novel poetry story legend myth fable riddle puzzle
mystery adventure journey quest treasure fortune destiny courage honor loyalty
wisdom patience kindness humble honest gentle brave fearless curious clever
bright silent whisper echo shadow mirror crystal diamond emerald sapphire ruby
pearl amber opal topaz quartz granite marble copper bronze platinum silver
silky velvet cotton linen wool leather paper canvas inkbrush
`.trim().split(/\s+/).map(e=>e.toLowerCase()))],O=Math.log2(A.length)},71126:(e,a,t)=>{t.d(a,{D:()=>r});async function r(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.position="fixed",a.style.top="-1000px",a.style.opacity="0",document.body.appendChild(a),a.select();let t=!1;try{t=document.execCommand("copy")}catch{t=!1}return document.body.removeChild(a),t}}}]);