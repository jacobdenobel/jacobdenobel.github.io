import { bibliography } from '../lib/publications';
export const GET = () => new Response(bibliography, { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
