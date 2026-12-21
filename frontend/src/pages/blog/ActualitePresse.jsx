import { Link } from 'react-router-dom';

import HeroBg from '../../components/HeroBg';
import useLang from '../../i18n/useLang';
import SEOHead from '../../components/SEOHead';

// Page de dépôt des communiqués de presse et actualités de LegOmnia.
// Ajouter les communiqués ici (ou les brancher sur data/publications.js).
const ActualitePresse = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            <SEOHead
                title={tr("Actualité et Presse | LegOmnia", "News and Press | LegOmnia")}
                description={tr("Communiqués de presse et actualités de LegOmnia.", "LegOmnia press releases and news.")}
                canonical="/blog/actualite-presse"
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
                            {tr("Actualité ", "News ")}<em className='highlight'>{tr("et Presse", "and Press")}</em>
                        </h1>
                        <p>{tr("Les communiqués de presse de LegOmnia seront publiés ici.", "LegOmnia press releases will be published here.")}</p>
                    </div>
                    <div className="hero__actions">
                        <Link className='ui__btn' to={lp("/")}>{tr("Retour à l'accueil", "Back to home")}</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ActualitePresse;
