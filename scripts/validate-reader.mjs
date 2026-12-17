import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const dir=process.argv[2]||join(process.cwd(),'public','teduh');
const file=name=>readFileSync(join(dir,name),'utf8');
const assert=(condition,message)=>{if(!condition)throw Error(message)};

const raw=file('data.js').trim();
assert(raw.startsWith('window.DOA_DATA=') && raw.endsWith(';'),'Missing/invalid prayer data');
const data=JSON.parse(raw.slice('window.DOA_DATA='.length,-1));
assert(data.chapters?.length===13,'13 phases must be retained');
assert(data.meta?.uniqueAsma===99,'99 unique Asmaul Husna must be retained');
assert(data.meta?.asmaSections===101,'Original 101 Asmaul Husna reading sections must be retained');
assert(data.meta?.paragraphBlocks===7578,'Original 7578 content blocks must be retained');
assert(data.chapters.reduce((sum,c)=>sum+(c.sections?.length||0),0)===126,'Original 126 reading sections must be retained');
assert(data.chapters.every(x=>x.sections?.length>0),'An empty phase was generated');

const context={window:{}};
for(const script of ['manuscript-index.js','extras.js','doa-nabi.js','doa-quran.js','guide.js','salat.js','keluarga.js','nama.js','hajat.js','munajat99.js']){
  vm.runInNewContext(file(script),context,{timeout:1500,filename:script});
}
assert(context.window.DOA_EXTRAS?.items?.length===38,'38 curated prayers must be retained');
const personal=context.window.DOA_EXTRAS.items.find(x=>x.id==='pilihan-pribadi-ringkas');
assert(personal && personal.meaning?.length>400 && !personal.meaning.includes('Impor File Pribadi'),
  'Original personal munajat must be present, not a placeholder');
assert(context.window.DOA_SALAT?.short?.length===9,'9 short post-salat steps must be retained');
assert(context.window.DOA_SALAT?.full?.length===19,'19 full post-salat steps must be retained');
const nabi=context.window.DOA_NABI.items;
assert(nabi.length===38,'Expected the 38 researched hadith entries');
const quran=context.window.DOA_QURAN;
assert(quran.length===8&&quran.every(x=>x.kind==='Al-Qur’an'&&x.url.startsWith('https://quran.com/')),'The eight Quranic prayers must show their sources');
assert([...nabi,...quran].every(x=>x.arabic&&x.latin&&x.meaning&&x.when&&x.reference&&x.url.startsWith('https://')),'A new prayer is missing its text or source');
const added=context.window.DOA_TAMBAHAN;
assert(added.length===22 && added.every(x=>x.title && x.meaning && x.kind && x.reference && x.when && (x.arabic && x.latin || x.kind==='Doa susunan pribadi')), 'Family entries incomplete');
assert(added.filter(x=>/^(Hadis|Adaptasi|Al-Qur)/.test(x.kind)).every(x=>x.url.startsWith('https://')), 'Source link missing');
const ids=[...context.window.DOA_EXTRAS.items,...nabi,...quran,...added,...context.window.DOA_HAJAT].map(x=>x.id);
assert(new Set(ids).size===ids.length,'Duplicate curated prayer IDs detected');

for(const script of ['app.js','sw.js']){
  new vm.Script(file(script),{filename:script});
}
const html=file('index.html');
const order=['manuscript-index.js','extras.js','doa-nabi.js','doa-quran.js','guide.js','salat.js','keluarga.js','nama.js','hajat.js','app.js'];
assert(!html.includes('src="./data.js"')&&!html.includes('src="./munajat99.js"'),'The homepage eagerly loads the long manuscript');
let last=-1;
for(const name of order){
  const pos=html.indexOf('src="./'+name+'"');
  assert(pos>last,'Missing or out-of-order asset: '+name);
  last=pos;
}
for(const name of ['manifest.webmanifest','icon.svg','style.css','masjid-fajar.webp','masjid-fajar-mobile.webp','noto-naskh-arabic.woff2','OFL-noto-naskh-arabic.txt']){
  assert(existsSync(join(dir,name)),'Missing '+name);
}
const sw=file('sw.js');
for(const name of [...order,'index.html','manifest.webmanifest','icon.svg','style.css','masjid-fajar.webp','masjid-fajar-mobile.webp','noto-naskh-arabic.woff2','munajat99.js']){
  assert(sw.includes("'"+name+"'"),'Missing offline asset: '+name);
}
const phases=context.window.DOA_MANUSCRIPT_INDEX;
assert(phases.length===data.chapters.length,'The lightweight index lost phases');
for(const [index,chapter] of data.chapters.entries()){
  const phase=phases[index];
  assert(phase.number===chapter.number&&phase.sections.length===chapter.sections.length,'Phase index is incomplete');
  assert(JSON.stringify(JSON.parse(file('pustaka/fase-'+chapter.number+'.json')))===JSON.stringify(chapter.sections),'Splitting must preserve every original reading block');
  assert(phase.sections.every((section,i)=>section.id===chapter.sections[i].id&&section.blockCount===chapter.sections[i].blocks.length&&!section.blocks),'Missing lightweight metadata');
}
const deploy=JSON.parse(readFileSync(join(process.cwd(),'public','deploy-meta.json'),'utf8'));
assert(deploy.commit && deploy.app==='Doa Teduh','Missing deployment SHA metadata');
console.log('PASS: full personal library — 13 phases, 99 names/101 Asma, 126 sections, 7578 blocks, 38 curated prayers, and 9/19 salat steps');

/* Exercise the full reader without network or browser dependencies. */
const originalClosing=data.chapters.find(c=>c.number===13).sections.find(s=>s.id==='asma-99');
const start=originalClosing.blocks.findIndex(b=>b.text==='Paragraf Doa Penutup Fase 13 - Penyerahan Diri Sepenuhnya');
const end=originalClosing.blocks.findIndex((b,i)=>i>start&&b.text==="Aamiin, aamiin, aamiin, ya Rabbal 'Aalamiin.");
const expected=originalClosing.blocks.slice(start,end+1);
assert(start>=0&&end>start&&expected.length===92,'Original long munajat must retain all 92 blocks');
assert(expected.filter(b=>b.type==='arabic').length===27,'Original 27 Arabic blocks missing');
assert(expected.filter(b=>b.type==='latin').length===27,'Original 27 Latin blocks missing');
async function renderTest(hash,preferences=null,positions={},requests=[],fail=false){
  const root={innerHTML:'',textContent:'',addEventListener(){}};
  const { DOA_MUNAJAT_99: expansion, ...eager }=context.window;
  const win={...eager,addEventListener(){},scrollTo(){}};
  const doc={
    getElementById(id){return id==='app'?root:null},
    createElement(){return {remove(){}}},
    head:{appendChild(script){requests.push(script.src);win.DOA_MUNAJAT_99=expansion;script.onload()}},
    documentElement:{dataset:{}},body:{style:{setProperty(){}},classList:{toggle(){}}},title:'',
  };
  const fetch=async path=>{
    requests.push(path);
    return {ok:!fail,json:async()=>JSON.parse(file(path))};
  };
  await vm.runInNewContext(file('app.js'),{fetch,window:win,document:doc,localStorage:{getItem(key){return JSON.stringify(key==='doa-teduh-reader-panels-v1'?positions:preferences)},setItem(){}},navigator:{},location:{hash,protocol:'https:'}},{timeout:5000,filename:'app.js'});
  return root.innerHTML;
}
const homeRequests=[];
const homeOutput=await renderTest('',null,{},homeRequests);
assert(homeOutput.includes('data-id="doa-pribadi-99"')&&homeOutput.includes('Doa Pribadi'),'Home shortcut missing');
assert(!homeRequests.length,'Loading the homepage must make no requests for the manuscript');
const longRequests=[];
const longOutput=await renderTest('#baca/doa-pribadi-panjang',null,{},longRequests);
assert(longRequests.join()==='./pustaka/fase-13.json','The personal closing should fetch only phase 13');
const failed=await renderTest('#baca/doa-pribadi-panjang',null,{},[],true);
assert(failed.includes('data-action="reader-retry"'),'A failed prayer download must offer a retry');
assert(longOutput.includes('Doa Pribadi')&&longOutput.includes('9 hajat utama'),'Direct reader missing');
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const b of expected)assert(longOutput.includes(escapeText(b.text)),'A source paragraph was lost from the long reader');
console.log('PASS: original long personal munajat, 92 source blocks, all Arabic/Latin/Indonesian text rendered; home shortcut and direct reading URL work');

const expansion=context.window.DOA_MUNAJAT_99;
assert(expansion.items.length===99&&expansion.groups.length===13,'Expected 99 individual prayers in 13 groups');
assert(expansion.items.every((x,i)=>x.number===i+1&&x.text.length>80),'Missing or invalid Asma meaning prayer');
assert(new Set(expansion.items.map(x=>x.text)).size===99,'Duplicate munajat paragraphs');
const expandedRequests=[];
const expandedOutput=await renderTest('#baca/doa-pribadi-99',null,{},expandedRequests);
assert(expandedRequests.join()==='./pustaka/fase-13.json,./munajat99.js','The expanded prayer should fetch only the closing and the 99 additions');
assert(expandedOutput.includes('Doa Pribadi')&&expandedOutput.includes('99 unsur Asmaul Husna'),'Expanded reader missing');
for(const item of expansion.items)assert(expandedOutput.includes(escapeText(item.text)),'An expanded prayer is not rendered: '+item.number);
for(const b of expected)assert(expandedOutput.includes(escapeText(b.text)),'Original closing was lost from extended reader');
assert(expandedOutput.includes('data-id="doa-pribadi-panjang"'),'Original reading shortcut missing');
console.log('PASS: 99 complete original Indonesian additions, 13 groups, all 92 original closing blocks, original reader link and extended reader route');

const shortOutput=await renderTest('#ringkas/pilihan-pribadi-ringkas');
for(const output of [shortOutput,longOutput,expandedOutput]){
 assert(output.includes('personal-mode-options'),'Shared personal selector missing');
 for(const id of ['pilihan-pribadi-ringkas','doa-pribadi-panjang','doa-pribadi-99'])assert(output.includes('data-id="'+id+'"'),'Missing mode '+id);
 assert(!output.includes('338 bagian')&&!output.includes('92 bagian'),'Technical block counts should not appear');
}
assert(shortOutput.includes(escapeText(personal.meaning)),'Short personal prayer missing');
const dailyPersonal=await renderTest('#doa-pilihan/pribadi');
assert((dailyPersonal.match(/class="quick-card card personal-library-card"/g)||[]).length===1,'Personal category must have one entry');
assert(!dailyPersonal.includes('data-id="doa-pribadi-panjang"')&&!dailyPersonal.includes('data-id="pilihan-pribadi-ringkas"'),'Duplicate personal cards in category');
console.log('PASS: single personal library entry and 3 shared reading modes; all texts preserved');

const nabiLibrary=await renderTest('#doa-nabi');
assert(nabiLibrary.includes('Doa Nabi ﷺ')&&nabiLibrary.includes('name="nabi-topics"'),'Prophetic prayer library is missing');
assert(nabiLibrary.includes('id="nabi-query"')&&nabiLibrary.includes('id="nabi-search-status"'),'In-library search must be accessible');
assert(!nabiLibrary.includes('data-id="doa-pribadi-99"'),'Personal prayer should remain outside the prophetic prayer library');
assert(!nabiLibrary.includes('data-accordion open'),'Topic panels must start collapsed');
const debtLibrary=await renderTest('#doa-nabi/utang');
assert(debtLibrary.includes('id="nabi-topics-utang" class="accordion card" data-accordion open'),'Direct debt topic must open');
const debtIds=['nabi-utang-uhud','kur-rezeki-halal','nabi-utang-sebelum-tidur','nabi-utang-kecemasan','nabi-utang-dosa'];
assert(debtIds.every(id=>debtLibrary.includes('data-id="'+id+'"')),'Debt topic is incomplete');
const uhud=await renderTest('#ringkas/nabi-utang-uhud');
assert(uhud.includes('مَالِكَ الْمُلْكِ')&&uhud.includes('hasan menurut Al-Albani')&&uhud.includes('Shahih At-Targhib 1821'),'The Uhud narration must preserve its text and grading');
const sir=await renderTest('#ringkas/kur-rezeki-halal');
assert(sir.includes('Gunung Ṣīr')&&sir.includes('tirmidhi:3563'),'The distinct Tirmidhi narration must remain accessible');
assert((expandedOutput.match(/name="reader-sections"/g)||[]).length>=13,'The long personal prayer needs collapsible sections');
for(const [mode,count] of [['short',9],['full',19]]){
  const salat=await renderTest('#setelah-salat',{salatMode:mode});
  assert(['muslim:591','muslim:592a','quran.com/113','quran.com/114'].every(ref=>salat.includes(ref)), 'Missing salat references '+mode);
  assert((salat.match(new RegExp('name="salat-'+mode+'"','g'))||[]).length===count,'Post-salat disclosures missing for '+mode);
}
const asmaLibrary=await renderTest('#jelajah',{explore:'asma'});
assert((asmaLibrary.match(/class="name-card"/g)||[]).length===101,'The Asmaul Husna library lost a card');
assert((asmaLibrary.match(/name="asma-ranges"/g)||[]).length===13,'Asmaul Husna should be grouped by phase');
console.log('PASS: 38 added hadith entries, 5 debt prayers, and compact personal, Asmaul Husna and post-salat reading.');

const resume=await renderTest('',{last:'doa-pribadi-panjang'},{'doa-pribadi-panjang':'reader-part-7'});
assert(resume.includes('data-action="resume-read"')&&resume.includes('Lanjutkan bagian'),'Saved reader section must be reachable from home');
assert(longOutput.includes('data-action="reader-next-part"')&&longOutput.includes('data-action="reader-index"'),'Navigation between long reader sections is missing');
console.log('PASS: in-library search and navigation to saved reading sections.');

const quranLibrary=await renderTest('#doa-quran');
assert(quranLibrary.includes('Doa Al-Qur’an')&&quranLibrary.includes('id="quran-query"'),'Quran collection search is missing');
assert(quranLibrary.includes('data-id="quran-syukur-keturunan"')&&!quranLibrary.includes('data-id="nabi-utang-uhud"'),'Quran library should contain Quranic prayers');
assert(nabiLibrary.includes('data-id="nabi-ibadah-qunut-witir"')&&!nabiLibrary.includes('data-id="quran-syukur-keturunan"'),'Hadith and Quran library membership is inconsistent');
assert(homeOutput.includes('id="home-search"')&&homeOutput.includes('src="./masjid-fajar.webp"')&&homeOutput.includes('srcset="./masjid-fajar-mobile.webp"'),'Home search or responsive artwork is missing');
const family=await renderTest('#doa-pilihan/keluarga');
assert(family.includes('data-id="quran-zakariya-keturunan"')&&!family.includes('data-id="nabi-utang-uhud"'),'Family topic is missing or shows unrelated results');
assert(!family.includes('data-id="pilihan-ilmu"')&&!family.includes('data-id="pilihan-teguh-iman"'),'Study and iman readings must sit in their own topics');
const dailyLibrary=await renderTest('#doa-pilihan');
const topicArea=dailyLibrary.slice(dailyLibrary.indexOf('class="topic-groups"'),dailyLibrary.indexOf('class="daily-moments"'));
const groupedIds=[...topicArea.matchAll(/data-id="([^"]+)"/g)].map(match=>match[1]);
assert(groupedIds.length===ids.length&&new Set(groupedIds).size===ids.length,'Every curated prayer must appear once in the topic directory');
assert(ids.every(id=>groupedIds.includes(id==='pilihan-pribadi-ringkas'?'doa-pribadi-99':id)),'A curated prayer was lost from the grouped directory');
assert(['hajat','ibadah','keseharian','pribadi'].every(id=>dailyLibrary.includes('id="daily-topics-group-'+id+'"')),'The four topic groups must have jumping headings');
assert(!quranLibrary.includes('id="quran-topics-utang"'),'The Quran collection must hide topics without entries');
const provision=await renderTest('#doa-pilihan/rezeki');
assert(provision.indexOf('data-id="quran-musa-rezeki"')>=0&&provision.indexOf('data-id="quran-musa-rezeki"')<provision.indexOf('data-id="pilihan-ilmu"'),'Musa’s prayer must lead the provision topic');
assert(provision.includes('data-topic="utang"')&&!provision.includes('data-id="kur-rezeki-halal"'),'Provision must link to the debt topic without duplicating its card');
const musa=await renderTest('#ringkas/quran-musa-rezeki');
assert(musa.includes('https://quran.com/28/24')&&musa.includes('data-action="reading-context"'),'Direct reading and reference shortcut are missing');
assert(musa.includes('Rabbi innī limā anzalta ilayya min khairin faqīr.')&&musa.includes('fa qāla (فَقَالَ')&&musa.includes('suatu kebaikan (rezeki) yang Engkau turunkan kepadaku'),'Musa’s prayer text, verse context or translation is missing');
console.log('PASS: 130 readings grouped once, four topic sections, Musa’s prayer and the provision and debt routes.');
for (const [hash,count] of [['#zelin',18],['#doa-umum',43]]) {
 const page=await renderTest(hash);
 const links=[...page.matchAll(/class="family-row card"[^>]*data-id="([^"]+)"/g)].map(m=>m[1]);
 assert(links.length===count && new Set(links).size===count && links.every(id=>ids.includes(id)),hash+' links are incomplete');
 if(hash==='#zelin')assert(page.includes('Zeraline Khanzaira Fayyazka')&&page.includes('Makna nama'),'Missing name story');
}
for(const x of added){
 const page=await renderTest('#ringkas/'+x.id);
 assert(page.includes(escapeText(x.meaning))&&page.includes(escapeText(x.reference)),'Missing reading '+x.id);
 if(!x.kind.startsWith('Hadis'))assert(!page.includes('DOA NABI ﷺ'),'Wrong attribution '+x.id);
}
assert(file('sw.js').includes("'keluarga.js'"),'Missing offline family data');
console.log('PASS: Zelin, general prayers, sources and reader routes.');

// Exercise navigation through the actual event handlers with a small browser stub.
{
 const events={}, stored=new Map(), location={hash:'',protocol:'https:'};
 const root={addEventListener(k,cb){events[k]=cb}};
 const history={state:null,replaceState(s){this.state=s},pushState(s,_,hash){this.state=s;location.hash=hash},go(n){this.delta=n}};
 const win={...context.window,history,addEventListener(){},scrollTo(){}};
 const doc={getElementById(id){return id==='app'?root:id==='home-query'?{value:'Zelin'}:null},querySelector(){},createElement(){return {remove(){}}},
  documentElement:{dataset:{}},body:{appendChild(){},style:{setProperty(){}},classList:{toggle(){}}}};
 const localStorage={getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)};
 await vm.runInNewContext(file('app.js'),{window:win,document:doc,location,history,navigator:{},localStorage,setTimeout(){}},{timeout:5000});
 const click=(action,params={})=>events.click({target:{closest:s=>s==='[data-action]'?{dataset:{action,...params}}:null}});
 click('nav',{target:'zelin'});
 assert(location.hash==='#zelin','Family navigation failed');
 click('quickread',{id:'anak-jauh'});
 assert(root.innerHTML.includes('data-id="anak-orang-tua"'),'Family order lost');
 click('save');
 assert(JSON.parse(stored.get('doa-teduh-state-v2')).saved.includes('anak-jauh'),'Bookmark missing');
 click('quickread',{id:'anak-orang-tua'});
 click('return');
 assert(history.delta===-2,'Reading history lost');
 click('nav',{target:'home'});
 events.submit({target:{id:'home-search'},preventDefault(){}});
 assert(root.innerHTML.includes('data-id="anak-cinta"'),'Family search failed');
 console.log('PASS: family search, navigation, bookmark and return history.');
}

const names=context.window.NAMA_ZELIN;
const story=await renderTest('#nama-zelin'), calls=await renderTest('#sapaan-zelin');
assert(names.parts.length===3 && names.parts.map(p=>p.name).join(' ')===names.full,'Incomplete family name');
assert(names.parts.every(p=>story.includes(p.name)&&p.sources.every(([,url])=>url.startsWith('https://')&&story.includes(escapeText(url)))),'Missing name references');
assert(story.includes(names.prayer)&&story.includes('data-action="z-copy"')&&story.includes('Zeraḥ')&&story.includes('أَزْكَىٰ'),'Missing story or prayer');
assert(new Set(names.calls.map(([name])=>name)).size===11 && names.calls.every(([name])=>calls.includes('<dt>'+name+'</dt>')),'Missing nicknames');
assert(calls.includes('data-target="sapaan" aria-current="page"') && story.includes('data-target="nama" aria-current="page"'),'Missing active tab');
console.log('PASS: three names, 11 nicknames, source links and prayer.');

const more=context.window.DOA_HAJAT;
const general=await renderTest('#doa-umum');
const plainArabic=s=>s.normalize('NFKD').replace(/[^ء-ي]/g,'');
const previous=[...context.window.DOA_EXTRAS.items,...nabi,...quran,...added];
const seen=new Set(previous.map(x=>plainArabic(x.arabic||'')));
assert(more.length===24 && more.filter(x=>x.kind==='Al-Qur’an').length===16,'Source count changed');
assert((general.match(/name="hajat-list"/g)||[]).length===10,'Hajat categories missing');
for(const x of more){
 const arabic=plainArabic(x.arabic);
 assert(arabic&&!seen.has(arabic)&&x.title&&x.meaning&&x.latin&&x.when&&x.reference,'Incomplete or duplicate text '+x.id);
 seen.add(arabic);
 const source=x.kind==='Al-Qur’an'?quranLibrary:nabiLibrary;
 const target='data-id="'+x.id+'"';
 assert(general.includes(target)&&source.includes(target),'Missing hajat or source entry '+x.id);
 assert((await renderTest('#ringkas/'+x.id)).includes(escapeText(x.url)),'No reference '+x.id);
}
console.log('PASS: 24 new prayers, 10 groups and links to every new source.');

const reviewed=[...previous,...more].map(x=>({...x,...context.window.DOA_NABI.updates[x.id]}));
const sections=new Map(data.chapters.flatMap(c=>c.sections).map(s=>[s.id,s.blocks]));
const transliterations=[...sections.values()].flat().filter(b=>b.type==='latin');
for(const [id,blocks] of sections){
 const latin=blocks.filter(b=>b.type==='latin').map(b=>b.text).join(' ');
 assert(!/[łẻ]/u.test(latin),'Unexpected character in transliteration '+id);
 if(id==='asma-26'||id==='asma-27') assert(latin.includes("namlatis-sawdā'i")&&latin.includes("ṣakhratiṣ-ṣammā'i"),'Check the black ant passage in '+id);
 if(id==='asma-84') assert(latin.includes('tumallik qalbiya'),'Check kāf in Mālik al-Mulk');
 if(id==='asma-67') assert(!latin.includes('mukhlisīn'),'Check ṣād in al-Aḥad');
}
for(const entry of [...reviewed,...transliterations]){
 assert(!/\bant\b/i.test(entry.latin||entry.text||''),'Write anta in full in '+(entry.id||entry.text));
}
const goodCharacter=reviewed.find(x=>x.id==='nabi-akhlak-baik');
assert((plainArabic(goodCharacter.arabic).match(/الاانت/g)||[]).length===2 &&
 (goodCharacter.latin.match(/illā anta\b/g)||[]).length===2 &&
 goodCharacter.url==='https://sunnah.com/muslim:771a','Check both endings in Muslim 771a');
assert(sections.get('asma-32')[87].text.includes('771a'),'Adaptation source missing');
assert(sections.get('fase-7-pengantar')[72].text.includes('[17]: 96'),'Check witness verse');
const three=reviewed.find(x=>x.id==='kur-tiga-qul');
assert((three.latin.match(/Bismillāh/g)||[]).length===3 && (three.meaning.match(/Dengan nama Allah/g)||[]).length===3,'Missing basmalah');
assert((await renderTest('#ringkas/pilihan-istighfar-salam')).includes('muslim:592a'),'Second source missing');
console.log('PASS: checked endings in',reviewed.length,'entries and',transliterations.length,'Latin blocks, plus selected sources and basmalahs.');
// Compare the actual reading surfaces, including lazy-loaded chapters.
const byId=new Map(reviewed.map(x=>[x.id,x]));
const salatIds=new Set([...byId.keys(),...context.window.DOA_SALAT.custom.map(x=>x.id)]);
for(const mode of ['short','full']){
 for(const [flow,steps] of Object.entries(context.window.DOA_GUIDE.flows)){
  assert(steps[mode].every(id=>byId.has(id)),'Missing step in '+flow+' '+mode);
 }
 assert(context.window.DOA_SALAT[mode].every(id=>salatIds.has(id)),'Missing post-salat reading');
}
for(const x of [...reviewed,...context.window.DOA_SALAT.custom]){
 assert(x.meaning&&x.reference&&(!x.arabic||x.latin),'Incomplete entry '+x.id);
 if(x.kind.startsWith('Hadis')||x.kind==='Al-Qur’an')assert(x.url?.startsWith('https://'),'Missing source '+x.id);
 if(!byId.has(x.id))continue;
 const html=await renderTest('#ringkas/'+x.id);
 for(const url of [x.url,...(x.links||[]).map(pair=>pair[1])].filter(Boolean)){
  assert(html.includes('href="'+escapeText(url)+'"'),'Missing reference link in '+x.id+' '+url);
 }
}
const readings=[
 ['asma-16',59,'nabi-utang-kecemasan','bukhari:6369'],
 ['asma-64',90,'kur-ilmu-fajar','ibnmajah:925'],
 ['asma-56',83,'nabi-pagi-tasbih-juwairiyah','muslim:2726a'],
 ...[['asma-8',40],['asma-40',72],['fase-9-pengantar',114],['asma-72',47],['fase-13-pengantar',189],['asma-99',67]].map(([id,index])=>[id,index,'adab-sayyidul-istighfar','bukhari:6306'])
];
for(const [section,index,id,url] of readings){
 const blocks=sections.get(section);
 const entry=byId.get(id);
 const texts=blocks.slice(index,index+5).filter(b=>b.type!=='label').map(b=>b.text);
 assert(entry&&texts[0]===entry.arabic,'Arabic changed for '+id+' in '+section);
 // Earlier chapters sometimes put the translation directly after the Arabic.
 if(texts[1]!==entry.meaning){
  assert(texts[1]===entry.latin&&texts[2]===entry.meaning,'Latin or translation changed for '+id+' in '+section);
 }
 assert(entry.url.endsWith(url),'Mismatched source for '+id);
}
let sourcesChecked=0, linked=0;
for(const [id,blocks] of sections){
 const sources=blocks.filter(x=>x.type==='source');
 if(!sources.length)continue;
 const html=await renderTest('#baca/'+id);
 const renderedLabels=html.match(/<div class="entry source"[^>]*>.*?<\/div>/gs)||[];
 linked+=renderedLabels.filter(label=>label.includes('href="https://')).length;
 for(const b of sources){
  assert(html.includes(escapeText(b.text)), 'Source not rendered in '+id+' '+b.text);
  assert(!/(?:5081|1518|Bukhari (?:no\. )?1162)\b/.test(b.text),'Review superseded attribution in '+id);
  sourcesChecked++;
 }
}
for(const [id,link] of [['asma-72','bukhari:1166'],['asma-56','muslim:594a'],['asma-64','ibnmajah:925'],['asma-24','quran.com/9/129'],['asma-32','muslim:2722'],['asma-5','muslim:592a']]){
 assert((await renderTest('#baca/'+id)).includes(link),'Missing source link '+id+' '+link);
}
assert(linked===sourcesChecked-2,"Only the personal prayer and the unconfirmed attribution lack links");
console.log('PASS: checked',sourcesChecked,'source labels,',linked,'with links, short reading links, both guide lengths and repeated readings.');
if(process.env.GITHUB_ACTIONS==='true' && process.env.GITHUB_WORKFLOW==='Doa Teduh CI'){
 await import('./check-reader-offline.mjs');
 await import('./check-family-ui.mjs');
}
