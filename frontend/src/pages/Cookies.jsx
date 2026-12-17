import { Link } from 'react-router-dom';

import HeroBg from '../components/HeroBg';
import SEOHead from '../components/SEOHead';
import useLang from '../i18n/useLang';

const Cookies = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            {/* noindex tant que la page n'a pas de contenu (absente du sitemap) */}
            <SEOHead
                title={tr("Politique cookies", "Cookie policy")}
                description={tr("Politique cookies de LegOmnia : page bientôt disponible.", "LegOmnia cookie policy: page coming soon.")}
                canonical="/cookies"
                noIndex={true}
            />

            {/* Hero */}
            <section className="hero" 
                style={{
                    height: "calc(100vh - 400px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "3rem"
                }}>
                <HeroBg />
                <div className="container hero__container">
                    <div className="hero__title">
                        <h1 className='main-title'>
                            Page <em className='highlight'>{tr("bientôt disponible", "coming soon")}</em>
                        </h1>
                    </div>
                    <div className="hero__actions">
                        <Link className='ui__btn' to={lp("/")}>{tr("Retour à l'accueil", "Back to home")}</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Cookies;