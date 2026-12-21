import { Link } from 'react-router-dom';

import HeroBg from '../../components/HeroBg';
import useLang from '../../i18n/useLang';
import SEOHead from '../../components/SEOHead';

// Page de dépôt des communications de partenariats de LegOmnia.
const Partenaires = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            <SEOHead
                title={tr("Partenaires | LegOmnia", "Partners | LegOmnia")}
                description={tr("Les partenariats de LegOmnia.", "LegOmnia partnerships.")}
                canonical="/blog/partenaires"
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
                            {tr("Nos ", "Our ")}<em className='highlight'>{tr("partenaires", "partners")}</em>
                        </h1>
                        <p>{tr("Les communications de nos partenariats seront publiées ici.", "Our partnership announcements will be published here.")}</p>
                    </div>
                    <div className="hero__actions">
                        <Link className='ui__btn' to={lp("/")}>{tr("Retour à l'accueil", "Back to home")}</Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Partenaires;
