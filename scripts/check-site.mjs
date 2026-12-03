import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist');
assert.ok(fs.existsSync(path.join(root, 'index.html')), 'Build the site before running checks.');
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const files = walk(root), htmlFiles = files.filter(f => f.endsWith('.html'));
const resolveTarget = pathname => {
  const candidate = path.join(root, decodeURIComponent(pathname));
  return fs.existsSync(candidate) && fs.statSync(candidate).isDirectory() ? path.join(candidate, 'index.html') : candidate;
};
let links = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(html.includes('lang="en"'), `${file}: document language`);
  assert.match(html, /<title>[^<]+<\/title>/, `${file}: title`);
  assert.match(html, /name="description"/, `${file}: description`);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${file}: one main heading`);
  assert.match(html, /id="main"/, `${file}: skip-link target`);
  assert.ok(!html.includes('\ufffd'), `${file}: corrupted text`);
  assert.ok(!html.includes('data-optimizer'), `${file}: interactive optimizer removed`);
  const relative = '/' + path.relative(root, file).split(path.sep).join('/');
  const base = new URL(relative, 'https://jacobdenobel.github.io');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `${file}: duplicate element IDs`);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const ref = match[1].replace(/&amp;/g, '&');
    if (/^(?:data:|mailto:|tel:)/.test(ref)) continue;
    const url = new URL(ref, base);
    if (url.origin !== base.origin) continue;
    links++;
    const target = resolveTarget(url.pathname);
    assert.ok(fs.existsSync(target), `${file}: missing internal target ${ref}`);
    if (url.hash && target.endsWith('.html')) {
      const targetHtml = target === file ? html : fs.readFileSync(target, 'utf8');
      assert.ok(targetHtml.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${file}: missing anchor ${ref}`);
    }
  }
}
const pub = fs.readFileSync(path.join(root, 'publications/index.html'), 'utf8');
const bibliography = fs.readFileSync('src/data/publications.bib', 'utf8');
const expected = [...bibliography.matchAll(/@\w+\s*\{/g)].length;
assert.equal((pub.match(/data-publication(?:\s|>)/g) || []).length, expected, 'Every BibTeX entry has a publication');
assert.equal((pub.match(/class="copy-bib"/g) || []).length, expected, 'Every publication has a citation');
assert.ok(pub.includes('Best Paper Award'), 'Best-paper annotation is visible');
for (const file of ['choice-original.wav', 'choice-electrical-hearing.wav']) {
  const bytes = fs.readFileSync(path.join(root, 'audio', file));
  assert.equal(bytes.subarray(0, 4).toString(), 'RIFF');
  assert.equal(bytes.subarray(8, 12).toString(), 'WAVE');
}
for (const file of ['jacob-de-nobel-academic-cv.pdf', 'jacob-de-nobel-short-cv.pdf']) assert.equal(fs.readFileSync(path.join(root, 'cv', file)).subarray(0, 4).toString(), '%PDF');
console.log(`Passed: ${htmlFiles.length} pages, ${links} internal links/assets, ${expected} publications with citations, audio, and CVs.`);
