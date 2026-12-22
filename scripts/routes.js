import { navigation, pages } from '../src/content/navigation.js';
import { projects } from '../src/content/projects.js';
import { site, ui } from '../src/content/site.js';

const ORIGIN = 'https://theocelebi.github.io';

const fr = (value) => (value && typeof value === 'object' ? value.fr : value);

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Toutes les pages du site hors accueil, avec leur titre et leur description. */
function listRoutes() {
  return [
    ...pages.map((page) => ({
      path: `${page.key}/`,
      title: `${fr(page.title)} — ${site.name}`,
      description: fr(page.description),
    })),
    ...projects.map((project) => ({
      path: `projets/${project.slug}/`,
      title: `${fr(project.title)} — ${site.name}`,
      description: fr(project.tagline),
    })),
  ];
}

// Remplace une balise du modèle ; échoue si elle a disparu, pour ne pas publier de page incomplète.
function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Balise introuvable dans index.html : ${pattern}`);
  }
  return html.replace(pattern, () => replacement);
}

function renderPage(template, { path, title, description, index = true }) {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const url = `${ORIGIN}/${path}`;

  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`);
  html = replaceOnce(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${safeDescription}" />`);
  html = replaceOnce(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${safeTitle}" />`);
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${safeDescription}" />`,
  );
  html = replaceOnce(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  return replaceOnce(
    html,
    /<link\s+rel="canonical"[^>]*>/,
    index ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
  );
}

/**
 * Extension Vite : à la compilation, écrit une page HTML par route avec son propre titre,
 * sa description et ses balises de partage, plus la page 404 et le plan du site.
 */
export function staticRoutes() {
  return {
    name: 'static-routes',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const template = String(bundle['index.html'].source);
      const routes = listRoutes();

      for (const route of routes) {
        this.emitFile({ type: 'asset', fileName: `${route.path}index.html`, source: renderPage(template, route) });
      }

      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: renderPage(template, {
          path: '',
          title: `${fr(navigation.notFoundTitle)} — ${site.name}`,
          description: fr(navigation.notFoundDescription) ?? fr(ui.meta.description),
          index: false,
        }),
      });

      const urls = ['', ...routes.map((route) => route.path)];
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${ORIGIN}/${path}</loc></url>`).join('\n')}
</urlset>
`,
      });
    },
  };
}
