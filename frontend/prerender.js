/**
 * prerender.js
 *
 * Génère une version HTML statique de chaque route (contenu + meta tags
 * injectés par react-helmet-async) à partir du build Vite déjà buildé.
 *
 * Usage (projet en "type": "module") :
 *   1. npm run build          (génère le dossier dist/)
 *   2. node prerender.js      (lance ce script, ou npm run build:prerender)
 *
 * Ce script :
 *   - démarre un petit serveur statique local qui sert dist/
 *   - ouvre chaque route avec Puppeteer (Chrome headless)
 *   - attend que React + Helmet aient fini de rendre
 *   - sauvegarde le HTML final dans dist/<route>/index.html
 *
 * Express n'a ensuite qu'à servir dist/ tel quel : pour une requête sur
 * /contact, il trouvera dist/contact/index.html au lieu de retomber sur
 * le dist/index.html vide (SPA fallback).
 */

import puppeteer from 'puppeteer';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import { localizePath } from './src/i18n/routes.js';
import { COUNTRY_PAGES, JURISDICTION_BASE } from './src/data/countryPages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DIST_DIR = path.resolve(__dirname, 'dist');
const PORT = 4173;
const BASE_URL = `http://localhost:${PORT}`;
const PRISTINE_INDEX = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

// ArticlesList.jsx contient du JSX, non importable côté Node : on y lit les
// slugs en texte, pour qu'un nouvel article soit prérendu sans rien ajouter ici.
const ARTICLE_SLUGS = [...new Set(
    [...fs.readFileSync(path.join(__dirname, 'src/pages/blog/ArticlesList.jsx'), 'utf-8')
        .matchAll(/^\s*slug:\s*['"]([^'"]+)['"]/gm)].map((m) => m[1])
)];
if (ARTICLE_SLUGS.length === 0) {
    throw new Error('Aucun slug trouvé dans ArticlesList.jsx');
}

// Chemin volontairement inconnu : React y affiche NotFound.jsx.
// Le résultat devient dist/404.html, servi par nginx avec un vrai statut 404.
const NOT_FOUND_ROUTE = '/__404';

// Routes statiques connues à l'avance (y compris le blog, pour l'instant
// composé uniquement de pages statiques — pas besoin de fetch API tant
// que ce n'est pas dynamique)
const STATIC_ROUTES = [
    '/',                                                  // Home.jsx
    '/contact',                                           // Contact.jsx
    '/faq',                                                // Faq.jsx
    '/juridictions',                                       // Juridictions.jsx
    '/jurisprudence',                                      // Jurisprudence.jsx
    '/liste-attente',                                      // Waitlist.jsx
    '/produits/omnia',                                     // Omnia.jsx
    '/produits/transformation-digitale/geode',             // Geode.jsx
    '/produits/transformation-digitale/omniscan',          // Omniscan.jsx
    '/produits/transformation-digitale/presentation',      // Transformation.jsx
    '/produits/use-cases',                                 // UseCases.jsx
    '/blog/articles',                                      // blog/Articles.jsx
    '/blog/ressources',                                    // blog/Ressources.jsx
    '/blog/webinaires',                                    // blog/Webinaires.jsx
    '/blog/newsletter',                                    // blog/Newsletter.jsx
    '/blog/actualite-presse',                              // blog/ActualitePresse.jsx
    '/blog/partenaires',                                   // blog/Partenaires.jsx
    '/cgu',                                                // Cgu.jsx
    '/confidentialite',                                    // Confidentialite.jsx
    // Pages en noindex : prérendues quand même, sinon nginx répondrait 404
    '/cookies',                                            // Cookies.jsx
    '/mentions-legales',                                   // MentionsLegales.jsx

    // Pages détail articles (slugs lus dans ArticlesList.jsx)
    ...ARTICLE_SLUGS.map((slug) => `/blog/articles/${slug}`),

    // Pages pays (CountryPage.jsx), générées depuis src/data/countryPages.js
    ...Object.values(COUNTRY_PAGES).map(({ fr }) => `${JURISDICTION_BASE.fr}${fr}`),
];

// Chaque route existe aussi en anglais (préfixe /en, chemins traduits :
// voir src/i18n/routes.js)
const ALL_ROUTES = STATIC_ROUTES.flatMap((route) => [route, localizePath(route, 'en')]);

function startStaticServer() {
    return new Promise((resolve) => {
        const app = express();
        app.use(express.static(DIST_DIR));
        // Fallback SPA pour que Puppeteer puisse charger n'importe quelle route
        app.get('/*splat', (req, res) => {
            res.send(PRISTINE_INDEX);
        });
        const server = app.listen(PORT, () => resolve(server));
    });
}

async function prerenderRoute(browser, route) {
    const page = await browser.newPage();
    const url = `${BASE_URL}${route}`;

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

    // Laisse une marge pour que react-helmet-async ait fini d'écrire le <head>
    await page.waitForSelector('title');

    // index.html contient un aperçu par défaut (og:image, twitter:card) que
    // SEOHead ajoute à nouveau, page par page. LinkedIn et Facebook lisent la
    // première balise trouvée : on retire les doublons par défaut pour que
    // l'image propre à la page soit seule.
    await page.evaluate(() => {
        for (const key of ['property="og:image"', 'name="twitter:card"']) {
            const tags = [...document.head.querySelectorAll(`meta[${key}]`)];
            tags.slice(0, -1).forEach((tag) => tag.remove());
        }
    });

    const html = await page.content();
    await page.close();

    const outDir = route === '/' ? path.join(DIST_DIR, '__home_tmp') : path.join(DIST_DIR, route);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');

    console.log(`✅ ${route} → ${path.join(outDir, 'index.html')}`);
}

async function main() {
    if (!fs.existsSync(DIST_DIR)) {
        console.error('❌ dist/ introuvable. Lance "npm run build" avant ce script.');
        process.exit(1);
    }

    const server = await startStaticServer();
    const browser = await puppeteer.launch({
        headless: 'new',
        executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const routes = ALL_ROUTES;

    console.log(`🔧 Prerendering de ${routes.length} route(s)...`);

    // Une route non prérendue répondrait 404 en production : on réessaie une
    // fois, puis on fait échouer le build plutôt que de déployer une page absente.
    const failed = [];
    for (const route of [...routes, NOT_FOUND_ROUTE]) {
        try {
            await prerenderRoute(browser, route);
        } catch (err) {
            console.warn(`⚠️ Nouvel essai sur ${route} :`, err.message);
            try {
                await prerenderRoute(browser, route);
            } catch (retryErr) {
                console.error(`❌ Échec sur ${route} :`, retryErr.message);
                failed.push(route);
            }
        }
    }

    if (failed.length > 0) {
        console.error(`❌ ${failed.length} route(s) non prérendue(s) : ${failed.join(', ')}`);
        process.exit(1);
    }

    fs.renameSync(
        path.join(DIST_DIR, NOT_FOUND_ROUTE, 'index.html'),
        path.join(DIST_DIR, '404.html')
    );
    fs.rmSync(path.join(DIST_DIR, NOT_FOUND_ROUTE), { recursive: true, force: true });

    fs.copyFileSync(
        path.join(DIST_DIR, '__home_tmp', 'index.html'),
        path.join(DIST_DIR, 'index.html')
    );

    fs.rmSync(path.join(DIST_DIR, '__home_tmp'), {
        recursive: true,
        force: true,
    });

    await browser.close();
    server.close();

    console.log('🎉 Prerendering terminé.');
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
