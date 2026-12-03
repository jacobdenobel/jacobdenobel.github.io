import fs from 'node:fs';
import path from 'node:path';

const root=path.resolve('dist');
const routes=['','research/','research/optimization/','research/benchmarking/','research/auditory-modelling/','software/','publications/','about/'];
const mime={'.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.wav':'audio/wav','.pdf':'application/pdf','.bib':'application/x-bibtex'};
const data=ref=>'data:'+(mime[path.extname(ref)]||'application/octet-stream')+';base64,'+fs.readFileSync(path.join(root,ref)).toString('base64');

function navigationBridge(){
  document.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if(!link)return;
    const href=link.getAttribute('href');
    if(href?.startsWith('/')){event.preventDefault();parent.postMessage({type:'site-navigation',path:href},'*');}
  });
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='site-anchor')return;
    if(typeof event.data.anchor==='string'&&event.data.anchor)document.getElementById(event.data.anchor)?.scrollIntoView();
  });
}

const pages={};
for(const route of routes){
  let html=fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  html=html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g,tag=>{
    const ref=tag.match(/href="([^"]+)"/)?.[1];
    return ref?.startsWith('/')?'<style>'+fs.readFileSync(path.join(root,ref),'utf8')+'</style>':tag;
  });
  html=html.replace(/<script\b([^>]*)src="(\/_astro\/[^"?]+\.js)"([^>]*)><\/script>/g,(_,before,ref,after)=>'<script'+before+after+'>'+fs.readFileSync(path.join(root,ref),'utf8')+'</script>');
  html=html.replace(/\b(src|href)="(\/(?:images\/[^"#?]+|audio\/[^"#?]+|cv\/[^"#?]+|favicon\.svg|publications\.bib))"/g,(_,attr,ref)=>attr+'="'+data(ref)+'"'+(attr==='href'&&/\.(pdf|bib)$/.test(ref)?' download="'+path.basename(ref)+'"':''));
  html=html.replace(/<a\b([^>]*href="https?:[^>]+)>/g,'<a$1 target="_blank" rel="noopener noreferrer">');
  html=html.replace(/\sdownload(?=[\s>])/g,'');
  const bridge='<script>('+navigationBridge.toString()+')();</script>';
  pages['/'+route]=html.replace('</body>',bridge+'</body>');
}

function themePreview(){
  const frame=document.getElementById('site');
  const descriptions={academic:'White background, serif text, and a compact sidebar.',technical:'Dark background, monospace headings, and a horizontal layout.',personal:'A larger portrait, softer colours, and a more informal layout.'};
  let theme='academic',target='/';
  const buttons=[...document.querySelectorAll('[data-theme-choice]')];
  function show(){
    let value=location.hash.slice(1);
    try{value=decodeURIComponent(value);}catch{value='';}
    const separator=value.indexOf('|');
    const choice=separator<0?'academic':value.slice(0,separator);
    theme=Object.hasOwn(descriptions,choice)?choice:'academic';
    target=separator<0?(value||'/'):(value.slice(separator+1)||'/');
    const hash=target.indexOf('#'),route=hash<0?target:target.slice(0,hash),anchor=hash<0?'':target.slice(hash+1);
    if(!Object.hasOwn(pages,route)){target='/';return showDefault();}
    buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.themeChoice===theme)));
    document.getElementById('theme-description').textContent=descriptions[theme];
    document.documentElement.dataset.selectedTheme=theme;
    frame.onload=()=>frame.contentWindow?.postMessage({type:'site-anchor',anchor},'*');
    frame.srcdoc=pages[route].replace(/data-theme="[^"]+"/,'data-theme="'+theme+'"');
  }
  function showDefault(){location.hash='academic|/';}
  buttons.forEach(button=>button.addEventListener('click',()=>{location.hash=button.dataset.themeChoice+'|'+target;}));
  addEventListener('message',event=>{
    if(event.source!==frame.contentWindow||event.data?.type!=='site-navigation')return;
    const next=event.data.path;
    if(typeof next==='string'&&Object.hasOwn(pages,next.split('#')[0]))location.hash=theme+'|'+next;
  });
  addEventListener('hashchange',show);
  show();
}

const serialized=JSON.stringify(pages).replace(/</g,'\\u003c');
const result='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jacob de Nobel — compare website themes</title><style>html,body{margin:0;height:100%;background:#fff;font-family:system-ui,sans-serif;color:#23282c}body{display:flex;flex-direction:column}.preview-controls{flex:none;padding:10px 20px;border-bottom:1px solid #d5d9dd;background:#f8f9fa}.preview-options{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.preview-options strong{font-size:14px;font-weight:500;margin-right:8px}.preview-options button{font:14px system-ui,sans-serif;cursor:pointer;background:white;color:#30383d;border:1px solid #c5cdd1;border-radius:3px;padding:8px 12px;min-height:36px}.preview-options button[aria-pressed="true"]{background:#30383d;color:white;border-color:#30383d}.preview-options button:focus-visible{outline:2px solid #477a97;outline-offset:3px}#theme-description{font-size:13px;line-height:1.5;margin:6px 0 0;color:#58626a}iframe{display:block;width:100%;flex:1;min-height:0;border:0}@media(max-width:450px){.preview-controls{padding:10px 14px}.preview-options strong{width:100%;margin-bottom:2px}}</style></head><body><header class="preview-controls"><div class="preview-options" role="group" aria-label="Compare website themes"><strong>Compare themes</strong><button type="button" data-theme-choice="academic" aria-pressed="true">Academic</button><button type="button" data-theme-choice="technical" aria-pressed="false">Technical</button><button type="button" data-theme-choice="personal" aria-pressed="false">Personal</button></div><p id="theme-description" role="status" aria-live="polite"></p></header><iframe title="Jacob de Nobel website preview" id="site"></iframe><script>const pages='+serialized+';('+themePreview.toString()+')();</script></body></html>';
const output=path.resolve(process.argv[2]||'website-theme-comparison.html');
fs.writeFileSync(output,result);
console.log('Three-theme comparison exported: '+output+' ('+Buffer.byteLength(result)+' bytes)');
