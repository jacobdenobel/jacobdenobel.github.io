import { Cite } from '@citation-js/core';
import '@citation-js/plugin-bibtex';
import bibtex from '../data/publications.bib?raw';
import notes from '../data/publication-notes.json';

const rawEntries = new Map([...bibtex.matchAll(/@(\w+)\s*\{\s*([^,]+),[\s\S]*?(?=\n@|$)/g)].map(m => [m[2].trim().toLowerCase(), m[0].trim()]));
const clean = (s: string = '') => s.replace(/<[^>]+>/g, '').replace(/[{}]/g, '').replace(/\\&/g, '&').replace(/---/g, '—').replace(/--/g, '–');
const categories: Record<string, string> = { journal: 'Journal article', conference: 'Conference paper', preprint: 'Preprint', tutorial: 'Tutorial', data: 'Data & code' };

export const publications = new Cite(bibtex).data.map((entry: any) => {
  const id = String(entry.id).toLowerCase();
  const raw = rawEntries.get(id) || '';
  const keyword = raw.match(/keywords\s*=\s*\{([^}]+)\}/i)?.[1]?.trim() || 'conference';
  const meta = (notes as any)[id] || {};
  const topics = meta.topics || (keyword === 'tutorial' ? ['Benchmarking'] : keyword === 'data' ? ['Research data'] : /cochlear|nerve|neurovoc|spikes/i.test(entry.title) ? ['Auditory modelling'] : /screening|genomics|visualizations/i.test(entry.title) ? ['Applications'] : /benchmark|ioh/i.test(entry.title) ? ['Benchmarking'] : ['Optimization']);
  return {
    id, title: clean(entry.title), year: Number(entry.issued?.['date-parts']?.[0]?.[0] || 0),
    authors: (entry.author || []).map((a: any) => clean(a.literal || [a.given, a['non-dropping-particle'], a.family].filter(Boolean).join(' '))),
    venue: clean(entry['container-title'] || (keyword === 'preprint' ? 'arXiv' : keyword === 'data' ? 'Zenodo' : '')),
    doi: entry.DOI || '', url: entry.DOI ? `https://doi.org/${entry.DOI}` : entry.URL || '',
    category: categories[keyword] || 'Publication', topics, raw, ...meta,
  };
}).sort((a: any, b: any) => b.year - a.year || a.title.localeCompare(b.title));

export const bibliography = bibtex;
export const selectedPublications = publications.filter((p: any) => p.selected).slice(0, 5);
