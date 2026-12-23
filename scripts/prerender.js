/**
 * Dernière étape de « npm run build » : écrit le HTML complet de chaque page, en français et
 * en anglais, plus la page 404 et le plan du site. Le contenu est donc lisible sans JavaScript,
 * et GitHub Pages répond directement à chaque adresse.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { navigation, pages } from '../src/content/navigation.js';
import { projects } from '../src/content/projects.js';
import { site, ui } from '../src/content/site.js';
import { pageHref, projectHref } from '../src/hooks/useRoute.js';

const ORIGIN = 'https://theocelebi.github.io';
const LANGS = ['fr', 'en'];
const LOCALES = { fr: 'fr_FR', en: 'en_US' };

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const serverDir = join(root, 'dist-ssr');

const text = (value, lang) => (value && typeof value === 'object' ? value[lang] : value);

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Image de partage d'un projet ; sans image dédiée, celle du site. */
function shareImage(slug, title) {
  const file = `partage/${slug}.jpg`;
  return existsSync(join(dist, file)) ? { src: `/${file}`, alt: title } : null;
}

/** Toutes les pages du site : `href(lang)` donne l'adresse dans chaque langue. */
function listRoutes() {
  return [
    {
      href: (lang) => pageHref('accueil', lang),
      accent: 'accueil',
      title: (lang) => text(ui.meta.title, lang),
      description: (lang) => text(ui.meta.description, lang),
    },
    ...pages.map((page) => ({
      href: (lang) => pageHref(page.key, lang),
      accent: page.key,
      title: (lang) => `${text(page.title, lang)} — ${site.name}`,
      description: (lang) => text(page.description, lang),
    })),
    ...projects.map((project) => ({
      href: (lang) => projectHref(project.slug, lang),
      accent: 'projets',
      title: (lang) => `${text(project.title, lang)} — ${site.name}`,
      description: (lang) => text(project.tagline, lang),
      image: (lang) => shareImage(project.slug, text(project.title, lang)),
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

const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`;
const metaPattern = (attribute, name) => new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`);

function renderPage(template, render, { route, lang, notFound = false }) {
  const path = notFound ? '/404' : route.href(lang);
  const url = ORIGIN + path;
  const title = route.title(lang);
  const description = route.description(lang);
  const image = route.image?.(lang);

  let html = replaceOnce(
    template,
    /<html[^>]*>/,
    `<html lang="${lang}" data-theme="light" data-accent="${route.accent}">`,
  );
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);

  const values = [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:locale', LOCALES[lang]],
    ...(image
      ? [
          ['property', 'og:image', ORIGIN + image.src],
          ['property', 'og:image:alt', image.alt],
        ]
      : []),
  ];
  for (const [attribute, name, content] of values) {
    html = replaceOnce(html, metaPattern(attribute, name), meta(attribute, name, content));
  }

  // Chaque page indique son adresse de référence et sa version dans l'autre langue.
  const links = notFound
    ? '<meta name="robots" content="noindex" />'
    : [
        `<link rel="canonical" href="${url}" />`,
        ...LANGS.map((code) => `<link rel="alternate" hreflang="${code}" href="${ORIGIN}${route.href(code)}" />`),
        `<link rel="alternate" hreflang="x-default" href="${ORIGIN}${route.href('fr')}" />`,
      ].join('\n    ');
  html = replaceOnce(html, /<link\s+rel="canonical"[^>]*>/, links);

  return replaceOnce(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"${notFound ? ' data-not-found' : ''}>${render(path)}</div>`,
  );
}

function write(file, content) {
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

const { render } = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const routes = listRoutes();

for (const route of routes) {
  for (const lang of LANGS) {
    write(join(route.href(lang), 'index.html'), renderPage(template, render, { route, lang }));
  }
}

write(
  '404.html',
  renderPage(template, render, {
    notFound: true,
    lang: 'fr',
    route: {
      accent: 'accueil',
      title: (lang) => `${text(navigation.notFoundTitle, lang)} — ${site.name}`,
      description: (lang) => text(navigation.notFoundDescription, lang),
    },
  }),
);

const alternates = (route) =>
  LANGS.map(
    (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${ORIGIN}${route.href(lang)}" />`,
  ).join('\n');

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .flatMap((route) =>
    LANGS.map((lang) => `  <url>\n    <loc>${ORIGIN}${route.href(lang)}</loc>\n${alternates(route)}\n  </url>`),
  )
  .join('\n')}
</urlset>
`,
);

rmSync(serverDir, { recursive: true, force: true });
console.log(`${routes.length * LANGS.length} pages écrites, plus la page 404 et le plan du site.`);
