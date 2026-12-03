import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
const routes = ['', 'research/', 'research/optimization/', 'research/benchmarking/', 'research/auditory-modelling/', 'software/', 'publications/', 'about/'];
const mime = { '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.wav':'audio/wav', '.pdf':'application/pdf', '.bib':'application/x-bibtex' };
const data = ref => `data:${mime[path.extname(ref)] || 'application/octet-stream'};base64,${fs.readFileSync(path.join(root,ref)).toString('base64')}`;
const pages = {};
for (const route of routes) {
  let html = fs.readFileSync(path.join(root,route,'index.html'),'utf8');
  html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, tag => { const ref = tag.match(/href="([^"]+)"/)?.[1]; return ref?.startsWith('/') ? `<style>${fs.readFileSync(path.join(root,ref),'utf8')}</style>` : tag; });
  html = html.replace(/<script\b([^>]*)src="(\/_astro\/[^"?]+\.js)"([^>]*)><\/script>/g, (_,before,ref,after) => `<script${before}${after}>${fs.readFileSync(path.join(root,ref),'utf8')}</script>`);
  html = html.replace(/\b(src|href)="(\/(?:images\/[^"#?]+|audio\/[^"#?]+|cv\/[^"#?]+|favicon\.svg|publications\.bib))"/g, (_,attr,ref) => `${attr}="${data(ref)}"${attr==='href' && /\.(pdf|bib)$/.test(ref) ? ` download="${path.basename(ref)}"` : ''}`);
  html = html.replace(/<a\b([^>]*href="https?:[^>]+)>/g, '<a$1 target="_blank" rel="noopener noreferrer">');
  const bridge = `<script>document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var href=a.getAttribute('href');if(href&&href.startsWith('/')){e.preventDefault();parent.postMessage({type:'site-navigation',path:href},'*');}});<\/script>`;
  pages['/'+route] = html.replace('</body>',bridge+'</body>');
}
const serialized = JSON.stringify(pages).replace(/</g,'\\u003c');
const result = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Jacob de Nobel — website preview</title><style>html,body{margin:0;height:100%;background:#f8fafb}iframe{display:block;width:100%;height:100%;border:0}</style></head><body><iframe title="Jacob de Nobel’s personal website" id="site"></iframe><script>const pages=${serialized};const frame=document.getElementById('site');function show(){const target=location.hash.slice(1)||'/';const at=target.indexOf('#');const route=at<0?target:target.slice(0,at);const anchor=at<0?'':target.slice(at+1);frame.onload=()=>{if(anchor)frame.contentDocument.getElementById(anchor)?.scrollIntoView();};frame.srcdoc=pages[route]||pages['/'];}addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.data?.type!=='site-navigation')return;const target=e.data.path;if(typeof target==='string'&&pages[target.split('#')[0]])location.hash=target;});addEventListener('hashchange',show);show();<\/script></body></html>`;
const output = path.resolve(process.argv[2] || 'website-preview.html');
fs.writeFileSync(output,result);
console.log(`Portable preview written: ${output} (${Buffer.byteLength(result)} bytes)`);
