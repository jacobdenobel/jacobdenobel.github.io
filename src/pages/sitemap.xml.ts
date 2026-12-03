export const GET = () => {
  const paths = ['', 'research/', 'research/optimization/', 'research/benchmarking/', 'research/auditory-modelling/', 'software/', 'publications/', 'about/'];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<url><loc>https://jacobdenobel.github.io/${path}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
