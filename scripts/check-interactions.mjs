import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const assets = fs.readdirSync('dist/_astro').filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join('dist/_astro',f),'utf8'));
for (const page of ['dist/index.html','dist/publications/index.html']) assets.push(...[...fs.readFileSync(page,'utf8').matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]));
function clientScript(fragment) {
  const script = assets.find(s => s.includes(fragment));
  assert.ok(script, `Compiled client script containing ${fragment}`);
  return script.replace(/export\s*\{[^}]*\};?\s*$/, '');
}
const { document, window } = parseHTML(fs.readFileSync('dist/publications/index.html','utf8'));
let clipboard = '';
vm.runInNewContext(clientScript('pub-search'), { document, navigator: { clipboard: { writeText: async s => { clipboard = s; } } }, setTimeout });
const search = document.querySelector('#pub-search'), type = document.querySelector('#pub-type'), topic = document.querySelector('#pub-topic');
const visible = () => [...document.querySelectorAll('[data-publication]')].filter(p => !p.hidden);
const trigger = () => search.dispatchEvent(new window.Event('input', { bubbles: true }));
function choose(select, value) { [...select.querySelectorAll('option')].forEach(o => o.removeAttribute('selected')); select.querySelectorAll('option').forEach(o => {if(o.getAttribute('value') === value || o.textContent === value) o.setAttribute('selected','');}); }
choose(type,''); choose(topic,''); search.value=''; trigger();
assert.equal(visible().length,36);
search.value='NeuroVoc'; trigger(); assert.equal(visible().length,1);
search.value=''; choose(type,'Journal article'); trigger(); assert.equal(visible().length,9);
choose(topic,'Auditory modelling'); trigger(); assert.equal(visible().length,3);
search.value='not-a-real-paper-xyz'; trigger(); assert.equal(visible().length,0); assert.equal(document.querySelector('#no-results').hidden,false);
search.value=''; choose(type,''); choose(topic,''); document.querySelector('form').dispatchEvent(new window.Event('reset')); await new Promise(resolve=>setTimeout(resolve,10)); assert.equal(visible().length,36);
document.querySelector('.copy-bib').click(); await new Promise(resolve=>setTimeout(resolve,0)); assert.match(clipboard,/^@/);
search.value='sampling low discrepancy'; trigger(); assert.equal(visible().length,1); assert.ok(visible()[0].textContent.includes('Best Paper Award'));

console.log('Passed: compiled publication search, type/topic filters, empty results, reset, and citation copying.');
