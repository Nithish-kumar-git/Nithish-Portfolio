import { defineConfig } from 'vite';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { studies } from './src/studies.js';
import { renderStudy, studyKeys, studyUrl } from './src/case-template.js';

const site = 'https://nithish-portfolio-seven.vercel.app';
// Browser toolbar colour. Same values as the light [data-tone] grounds in styles.css.
const tones = { finora: '#dcebe2', fwms: '#e0e7f3', rag: '#e3e9de', chit: '#dfe5e9', budget: '#dcebee', upi: '#e6e4f0' };
const template = resolve(import.meta.dirname, 'case-template.html');

function fillTemplate(html, key) {
  const { name, summary } = studies[key];
  const values = {
    title: `${name} case study — Nithish Kumar V`,
    key,
    tone: tones[key],
    name,
    description: summary,
    url: site + studyUrl(key),
    image: `${site}/images/og-${key}.jpg`,
    study: renderStudy(key),
  };
  return html.replace(/\{\{(\w+)\}\}/g, (_, field) => values[field]);
}

/* Writes one page per project to /work/<project>/, plus the sitemap. */
function caseStudyPages() {
  return {
    name: 'case-study-pages',
    enforce: 'post',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const { pathname } = new URL(request.url, 'http://localhost');
        const key = studyKeys.find((study) => studyUrl(study) === pathname);
        if (!key) return next();
        try {
          const html = await server.transformIndexHtml(pathname, fillTemplate(await readFile(template, 'utf8'), key));
          response.setHeader('Content-Type', 'text/html; charset=utf-8');
          response.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
    generateBundle(_, bundle) {
      const page = bundle['case-template.html'];
      delete bundle['case-template.html'];
      studyKeys.forEach((key) => {
        this.emitFile({ type: 'asset', fileName: `work/${key}/index.html`, source: fillTemplate(String(page.source), key) });
      });
      const urls = [`${site}/`, ...studyKeys.map((key) => site + studyUrl(key))];
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [caseStudyPages()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        caseStudy: template,
      },
    },
  },
});
