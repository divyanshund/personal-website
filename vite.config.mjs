import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const pages = ['', 'eyecandy', 'whosdiv', 'bantr', 'dunzo-track'];
const navigation = new URL('./src/components/navigation.html', import.meta.url);
const badge = new URL('./src/components/framer-badge.html', import.meta.url);

const pagesBasePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/$/, '');
const base = `${pagesBasePath}/`;

function prefixPageUrls(html) {
  if (base === '/') return html;

  return html
    .replace(/\b(href|src|data-animation)="\/(?!\/)([^"]*)"/g, (attribute, name, path) => {
      if (`/${path}`.startsWith(base)) return attribute;
      const isPage = name === 'href' && path && pages.includes(path);
      return `${name}="${base}${path}${isPage ? '/' : ''}"`;
    })
    .replaceAll('url(/assets/', `url(${base}assets/`);
}

function portfolioTemplates() {
  function routeToIndex(req, _res, next) {
    const url = new URL(req.url, 'http://localhost');
    const route = url.pathname.slice(1).replace(/\/$/, '');
    if (route && pages.includes(route)) req.url = `/${route}/index.html${url.search}`;
    next();
  }

  return {
    name: 'portfolio-templates',
    configureServer(server) {
      server.middlewares.use(routeToIndex);
    },
    configurePreviewServer(server) {
      server.middlewares.use(routeToIndex);
    },
    transformIndexHtml(html, context) {
      const page = '/' + context.path.replace(/\/?index\.html$/, '').replace(/^\//, '');
      const menu = readFileSync(navigation, 'utf8')
        .replace(`href="${page}"`, `href="${page}" aria-current="page"`)
        .trimEnd();

      const rendered = html
        .replace('<!-- portfolio-navigation -->', menu)
        .replace('<!-- portfolio-badge -->', readFileSync(badge, 'utf8').trimEnd());

      return prefixPageUrls(rendered);
    },
    handleHotUpdate({ file, server }) {
      if (file === fileURLToPath(navigation) || file === fileURLToPath(badge)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

export default defineConfig({
  base,
  build: {
    outDir: 'dist/client',
    rollupOptions: {
      input: pages.map((page) => fileURLToPath(new URL(`${page ? page + '/' : ''}index.html`, import.meta.url))),
    },
  },
  server: {
    allowedHosts: ['terminal.local'],
  },
  plugins: [portfolioTemplates()],
});
