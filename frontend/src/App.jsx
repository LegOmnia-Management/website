import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';

import ScrollToTop from './components/ScrollToTop';
import LangSync from './components/LangSync';

import Cgu from './pages/Cgu';
import Confidentialite from './pages/Confidentialite';
import Cookies from './pages/Cookies';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Geode from './pages/Geode';
import Juridictions from './pages/Juridictions';
import Jurisprudence from './pages/Jurisprudence';
import CountryPage from './pages/CountryPage';
import NotFound from './pages/NotFound';
import KitMarque from './pages/KitMarque';
import Home from './pages/Home';
import MentionsLegales from './pages/MentionsLegales';
import Omnia from './pages/Omnia';
import Omniscan from './pages/Omniscan';
import Transformation from './pages/Transformation';
import UseCases from './pages/UseCases';
import Waitlist from './pages/Waitlist';

import Articles from './pages/blog/Articles';
import Article from './pages/blog/ArticleDetail';
import Ressources from './pages/blog/Ressources';
import Webinaires from './pages/blog/Webinaires';
import Newsletter from './pages/blog/Newsletter';

import Header from './components/Header';
import Footer from './components/Footer';
import WaitlistPopup from './components/WaitlistPopup';

import { ROUTES, LANGS } from './i18n/routes';

import './assets/styles/general.css';
import './assets/styles/motion.css';

import { initPageProgress } from './motion/legomnia-motion';

// Chaque page est déclarée une fois et servie dans les deux langues
// (chemins définis dans i18n/routes.js)
const PAGES = [
    // Home
    { route: ROUTES.home, element: <Home/> },

    // Produits
    { route: ROUTES.omnia, element: <Omnia/> },
    { route: ROUTES.transformation, element: <Transformation/> },
    { route: ROUTES.geode, element: <Geode/> },
    { route: ROUTES.omniscan, element: <Omniscan/> },
    { route: ROUTES.useCases, element: <UseCases/> },

    // Autres
    { route: ROUTES.cgu, element: <Cgu/> },
    { route: ROUTES.confidentialite, element: <Confidentialite/> },
    { route: ROUTES.cookies, element: <Cookies/> },
    { route: ROUTES.contact, element: <Contact/> },
    { route: ROUTES.faq, element: <Faq/> },
    { route: ROUTES.juridictions, element: <Juridictions/> },
    { route: ROUTES.jurisprudence, element: <Jurisprudence/> },
    { route: { fr: `${ROUTES.juridictions.fr}/:slug`, en: `${ROUTES.juridictions.en}/:slug` }, element: <CountryPage/> },
    { route: ROUTES.waitlist, element: <Waitlist/> },
    { route: ROUTES.mentionsLegales, element: <MentionsLegales/> },

    // Blog
    { route: ROUTES.articles, element: <Articles/> },
    { route: { fr: `${ROUTES.articles.fr}/:slug`, en: `${ROUTES.articles.en}/:slug` }, element: <Article/> },
    { route: ROUTES.ressources, element: <Ressources/> },
    { route: ROUTES.webinaires, element: <Webinaires/> },
    { route: ROUTES.newsletter, element: <Newsletter/> },
];

function App() {

    // barre de progression de lecture + en-tête translucide au défilement
    useEffect(() => initPageProgress(), []);

    return (
        <BrowserRouter>
        <ScrollToTop />
        <LangSync />
            <Header/>

            <Routes>
                {PAGES.flatMap(({ route, element }) =>
                    LANGS.map((lang) => (
                        <Route key={route[lang]} path={route[lang]} element={element}></Route>
                    ))
                )}
                {/* Page non listée (hors menu, footer et sitemap) : noindex */}
                <Route path="/kit-marque-9x4q" element={<KitMarque/>} />
                <Route path="/en/kit-marque-9x4q" element={<KitMarque/>} />
                {/* Toute autre URL : page 404 en noindex (évite les « soft 404 » indexées) */}
                <Route path="*" element={<NotFound/>} />
            </Routes>

            <Footer/>
            <WaitlistPopup/>
        </BrowserRouter>
    )
}

export default App
