// Run a self-contained browser check without publishing test pages or installing dependencies.
import {readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const chrome=['/usr/bin/google-chrome','/opt/google/chrome/chrome'].find(existsSync);
const dir=join(process.cwd(),'public','teduh');
const file=name=>readFileSync(join(dir,name),'utf8');

function exercise(){
  const check=(ok,reason)=>{if(!ok) throw Error(reason)};
  const get=selector=>document.querySelector(selector);
  const click=selector=>{
    const el=get(selector);
    check(el,'Missing '+selector);
    el.click();
  };
  try {
    const width=innerWidth;
    const fit=()=>check(document.documentElement.scrollWidth<=width+1,'Overflow on '+location.hash+' at '+width);
    fit();
    click('.family-home[data-target="umum"]');
    check(document.querySelectorAll('#hajat-list details').length===10,'Hajat groups');
    click('#hajat-0 summary');
    fit();
    const query=get('#hajat-query');
    for(const term of ['akhlak','orang tua','kerja','مَسَّنِيَ','rabbanā taqabbal','angin']){
      query.value=term;
      query.dispatchEvent(new Event('input',{bubbles:true}));
      check(get('.hajat-results .family-row'),'Search '+term);
      fit();
    }
    click('[data-id="nabi-angin"]');
    check(get('a[href="https://sunnah.com/muslim:899b"]'),'Source for wind');
    fit();
    click('[data-target="home"]');
    click('.family-home[data-target="zelin"]');
    check(document.querySelectorAll('.family-row').length===18,'Prayer list');
    fit();
    click('.z-tab[data-target="nama"]');
    check(location.hash==='#nama-zelin','Name route');
    check(get('.z-tab').getBoundingClientRect().height>=44,'Tap size');
    fit();
    for(const summary of document.querySelectorAll('.z-trace summary')){
      summary.click();
      check(summary.parentElement.open,'Details');
      fit();
    }
    click('[data-action="theme"]');
    check(document.documentElement.dataset.theme==='dark','Dark theme');
    fit();
    click('.z-tab[data-target="sapaan"]');
    check(document.querySelectorAll('.z-call').length===11,'Nickname list');
    fit();
    click('.z-tab[data-target="zelin"]');
    click('[data-id="anak-cinta"]');
    check(get('[lang="ar"]'),'Arabic text');
    fit();
    parent.postMessage('PASS '+width,'*');
  } catch(e) {
    parent.postMessage('FAIL '+e.message,'*');
  }
}

if(!chrome){
  console.log('SKIP: Google Chrome is unavailable for responsive testing.');
}else{
 const temp=mkdtempSync(join(tmpdir(),'teduh-'));
 try{
  const html=file('index.html').replace(/<link [^>]*>/g,'')
    .replace('</head>',()=>'<style>'+file('style.css')+'</style></head>')
    .replace(/<script defer src="\.\/([\w.-]+)"><\/script>/g,(_,path)=>
      '<script defer src="data:text/javascript;base64,'+Buffer.from(file(path)).toString('base64')+'"></script>')
    .replace('</body>',()=>'<script>addEventListener("load",'+exercise.toString()+')</script></body>');
  const path=join(temp,'check.html');

  for(const width of [320,390,768,1280]){
    // Frame width is independent of the platform's minimum outer window size.
    writeFileSync(join(temp,'reader.html'),html);
    writeFileSync(path,`<!doctype html><title>Loading</title><script>addEventListener('message',e=>{if(e.source===frames[0])document.title=e.data})</script><iframe style="border:0;width:${width}px;height:820px" src="reader.html"></iframe>`);
    const result=spawnSync(chrome,['--headless','--disable-gpu','--no-first-run','--no-default-browser-check',
      '--user-data-dir='+join(temp,'profile-'+width),'--window-size='+width+',900','--virtual-time-budget=2000','--dump-dom',pathToFileURL(path).href],
      {timeout:20000,encoding:'utf8',maxBuffer:8e6});
    const title=result.stdout?.match(/<title>([^<]+)<\/title>/)?.[1];
    if(title!=='PASS '+width)throw Error('Chrome '+width+': '+(title||result.error?.message||result.stderr?.slice(-350)));
    console.log('PASS: Chrome viewport '+title.slice(5)+'px, hajat groups and search, Zelin routes, dark theme, tap size and horizontal fit');
  }
 }finally{rmSync(temp,{recursive:true,force:true})}
}
