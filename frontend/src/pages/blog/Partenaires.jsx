import { Link } from 'react-router-dom';

import HeroBg from '../../components/HeroBg';
import useLang from '../../i18n/useLang';
import SEOHead from '../../components/SEOHead';
import PressList from '../../components/PressList';

// Page de dépôt des communications de partenariats de LegOmnia.
const Partenaires = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            <SEOHead
                title={tr("Partenaires | LegOmnia", "Partners | LegOmnia")}
                description={tr("Les partenariats de LegOmnia.", "LegOmnia partnerships.")}
                canonical="/blog/partenaires"
            />

            {/* Hero */}
            <section className="hero"
                style={{
                    minHeight: "40vh",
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
                        <p>{tr("Les annonces de partenariats de LegOmnia avec les institutions juridiques.", "LegOmnia's partnership announcements with legal institutions.")}</p>
                    </div>
                    <div className="hero__actions">
                        <Link className='ui__btn' to={lp("/")}>{tr("Retour à l'accueil", "Back to home")}</Link>
                    </div>
                </div>
            </section>

            <PressList filter={a => a.partner} />
        </main>
    );
};

export default Partenaires;
