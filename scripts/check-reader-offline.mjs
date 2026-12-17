import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const scope='https://localhost/teduh/', events={},files=new Map();
const file=url=>fs.readFileSync('public/'+new URL(url).pathname);
const cache={addAll:async requests=>requests.forEach(req=>files.set(req.url,new Response(file(req.url)))),match:async k=>files.get(k)?.clone()};
const caches={open:async()=>cache,keys:async()=>[],delete:async()=>true};
const self={registration:{scope},addEventListener:(k,v)=>events[k]=v,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
vm.runInNewContext(file(scope+'sw.js').toString(),{URL,Response,Request,fetch:async()=>{throw Error('offline')},caches,self});
let pending;
const waitUntil=p=>pending=p;
for(const event of ['install','activate']){events[event]({waitUntil});await pending}
for(const f of ['index.html','keluarga.js','app.js','style.css','doa-quran.js','doa-nabi.js']){
 let answer;
 events.fetch({request:new Request(scope+f),waitUntil,respondWith:p=>answer=p});
 assert.equal(await (await answer).text(),file(scope+f).toString());
}
let ok;
events.message({ports:[{postMessage:m=>ok=m.ok}],data:{type:'cache-library'},waitUntil});
await pending;
assert(ok&&files.has(scope+'pustaka/fase-13.json'));
console.log('Offline fallback and 13 phases OK',files.size);
for (let phase=1;phase<=13;phase++){
 const url=scope+'pustaka/fase-'+phase+'.json';
 let response;
 events.fetch({request:new Request(url),waitUntil,respondWith:p=>response=p});
 assert.equal(await (await response).text(),file(url).toString());
}
console.log('PASS: offline copies match all 13 generated readings');
const previous=new Map(files);
files.clear();
caches.keys=async()=>['doa-teduh-reader-10'];
caches.open=async key=>key==='doa-teduh-reader-10'?{match:async url=>previous.get(url)}:cache;
events.install({waitUntil});await pending;
assert.equal(files.size,previous.size);
console.log('PASS: a full download survives service worker upgrade');
