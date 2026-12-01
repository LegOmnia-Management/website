import { Link } from 'react-router-dom';

import HeroBg from '../components/HeroBg';
import SEOHead from '../components/SEOHead';
import useLang from '../i18n/useLang';

// Affichée pour toute URL inconnue. noindex : Google la retire de l'index
// au lieu de la considérer comme une page de contenu.
const NotFound = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            <SEOHead
                title={tr('Page introuvable', 'Page not found')}
                description={tr(
                    "Cette page n'existe pas ou a été déplacée. Retournez à l'accueil LegOmnia ou consultez nos juridictions.",
                    'This page does not exist or has moved. Go back to the LegOmnia home page or browse our jurisdictions.'
                )}
                noIndex={true}
            />

            <section className="hero">
                <HeroBg />
                <div className="container hero__container">
                    <div className="hero__title">
                        <h1 className="main-title">
                            404 <em className="highlight">{tr('page introuvable', 'page not found')}</em>
                        </h1>
                    </div>
                    <div className="hero__actions">
                        <Link className="ui__btn" to={lp('/')}>{tr("Retour à l'accueil", 'Back to home')}</Link>
                        <Link className="ui__btn" to={lp('/juridictions')}>{tr('Juridictions', 'Jurisdictions')}</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default NotFound;
