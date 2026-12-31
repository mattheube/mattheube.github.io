const cache='flowvault-vfv10branches';
const files=["./FlowVault-Lecteur.zip","./app192.svg","./app512.png","./atelier.css","./icon.svg","./index.html","./manifest.webmanifest","./module-E3YPMMI7.js","./module-JQX27TEC.js","./module-VWKP6XAA.js","./module-YYXZM2WG.js","./module-ZNPRGBKL.js","./orbit.webp","./ort-wasm-simd-threaded.mjs","./studio.js","./text.woff2","./logos/chatgpt.svg","./logos/claude-code.svg","./logos/claude.svg","./logos/codex.svg","./logos/cursor.svg","./logos/discord.svg","./logos/gemini.svg","./logos/google.svg","./logos/grok.svg","./logos/vscode.svg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('flowvault-v')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),root=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const k='./'+u.pathname.slice(root.pathname.length);
 if(!files.includes(k)&&k!=='./')return;
 if(u.searchParams.has('v')&&cache!=='flowvault-v'+u.searchParams.get('v'))return;
 if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).catch(()=>caches.open(cache).then(c=>c.match('./index.html'))));
 e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)));
});
