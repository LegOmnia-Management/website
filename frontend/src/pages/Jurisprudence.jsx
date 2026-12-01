import { Link } from 'react-router-dom';

import HeroBg from '../components/HeroBg';
import useLang from '../i18n/useLang';
import SEOHead from '../components/SEOHead';
import { BASE_URL } from '../data/siteMeta';
import { ROUTES } from '../i18n/routes';
import { countryPagePath } from '../data/countryPages';
import { JURISDICTIONS } from '../data/juridictions';

import '../assets/styles/jurisdiction.css';

// Page thématique : répond aux recherches « jurisprudence Afrique »,
// « jurisprudence OHADA », « jurisprudence CCJA ». Le texte doit rester factuel :
// LegOmnia n'annonce que la couverture réellement disponible (voir juridictions).
const Jurisprudence = () => {
    const { lang, lp, tr } = useLang();

    const url = `${BASE_URL}${lp(ROUTES.jurisprudence.fr)}`;

    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': url,
                url,
                name: tr('Jurisprudence OHADA et Afrique francophone', 'OHADA and French-speaking African case law'),
                inLanguage: lang,
                about: { '@type': 'Thing', name: 'Jurisprudence OHADA' },
                publisher: { '@type': 'Organization', name: 'LegOmnia', url: BASE_URL },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: tr('Accueil', 'Home'), item: `${BASE_URL}${lp('/')}` },
                    { '@type': 'ListItem', position: 2, name: tr('Jurisprudence', 'Case law'), item: url },
                ],
            },
        ],
    };

    return (
        <main className="main jurisdiction">
            <SEOHead
                title={tr('Jurisprudence OHADA et Afrique francophone', 'OHADA and French-speaking African case law')}
                description={tr(
                    "Jurisprudence OHADA et africaine francophone : CCJA, cours suprêmes et juridictions nationales. Recherchez les décisions par question juridique avec LegOmnia.",
                    'OHADA and French-speaking African case law: CCJA, supreme courts and national courts. Search decisions by legal question with LegOmnia.'
                )}
                canonical={ROUTES.jurisprudence.fr}
                structuredData={structuredData}
            />

            {/* Hero */}
            <section className="hero jurisdiction__hero">
                <HeroBg />
                <div className="container hero__container">
                    <div className="hero__title">
                        <p className="jurisdiction__eyebrow">
                            {tr("Droit de l'Afrique francophone · CCJA · juridictions nationales", 'French-speaking Africa · CCJA · national courts')}
                        </p>
                        <h1 className="main-title">
                            {tr('Jurisprudence', 'Case law')}{' '}
                            <em className="highlight">{tr('OHADA et Afrique francophone', 'OHADA and French-speaking Africa')}</em>
                        </h1>
                        <p className="jurisdiction__intro">
                            {tr(
                                "Les décisions des juridictions africaines précisent le sens des textes, comblent leurs silences et orientent la pratique des avocats, juristes et entreprises. LegOmnia structure cette jurisprudence pour la rendre recherchable par question juridique, pays par pays.",
                                'Decisions of African courts clarify the meaning of legal texts, fill their gaps and guide the practice of lawyers, legal teams and businesses. LegOmnia structures this case law so it can be searched by legal question, country by country.'
                            )}
                        </p>
                    </div>
                </div>
            </section>

            <section className="container jurisdiction__section" aria-labelledby="ccja-title">
                <h2 id="ccja-title" className="title__h2">
                    {tr('La jurisprudence de la CCJA', 'CCJA case law')}
                </h2>
                <p>
                    {tr(
                        "La Cour commune de justice et d'arbitrage (CCJA), dont le siège est à Abidjan, est la juridiction de cassation de l'OHADA. Elle veille à l'application uniforme des Actes uniformes dans les États membres : droit commercial général, droit des sociétés, sûretés, procédures collectives, voies d'exécution.",
                        'The Common Court of Justice and Arbitration (CCJA), seated in Abidjan, is the supreme court of OHADA. It ensures that the Uniform Acts are applied uniformly across member states: general commercial law, company law, security interests, insolvency proceedings and enforcement procedures.'
                    )}
                </p>
                <p>
                    {tr(
                        "Ses décisions éclairent l'interprétation des Actes uniformes dans les dix-sept États de l'espace OHADA, ce qui fait de sa jurisprudence une référence commune pour toute la zone.",
                        'Its decisions clarify how the Uniform Acts are interpreted in the seventeen OHADA member states, which makes its case law a shared reference for the whole area.'
                    )}
                </p>
            </section>

            <section className="container jurisdiction__section" aria-labelledby="nationales-title">
                <h2 id="nationales-title" className="title__h2">
                    {tr('Les juridictions nationales', 'National courts')}
                </h2>
                <p>
                    {tr(
                        "Pour les matières qui relèvent encore du droit national, et pour l'application quotidienne des textes, les cours et tribunaux de chaque État rendent des décisions déterminantes. Elles sont souvent moins diffusées que celles de la CCJA, et c'est précisément ce que LegOmnia cherche à rendre accessible.",
                        'For matters still governed by national law, and for the day-to-day application of texts, the courts of each state issue decisive rulings. They are often less widely published than CCJA decisions, which is exactly what LegOmnia aims to make accessible.'
                    )}
                </p>
            </section>

            <section className="container jurisdiction__section" aria-labelledby="methode-title">
                <h2 id="methode-title" className="title__h2">
                    {tr('Comment rechercher une décision', 'How to search for a decision')}
                </h2>
                <ul>
                    <li>
                        {tr(
                            "Partez de la question juridique (« résiliation d'un bail commercial », « injonction de payer ») plutôt que du nom de la juridiction.",
                            'Start from the legal question (for example "termination of a commercial lease" or "payment order") rather than from the name of the court.'
                        )}
                    </li>
                    <li>
                        {tr(
                            "Vérifiez la juridiction, la date et le pays de chaque décision avant de l'invoquer.",
                            'Check the court, date and country of each decision before relying on it.'
                        )}
                    </li>
                    <li>
                        {tr(
                            "Remontez aux textes cités (Acte uniforme, article, loi nationale) pour situer la décision dans son cadre.",
                            'Trace back the texts cited (Uniform Act, article, national law) to place the decision in its legal framework.'
                        )}
                    </li>
                    <li>
                        {tr(
                            "Comparez les solutions de plusieurs pays de l'espace OHADA pour mesurer l'homogénéité de la règle.",
                            'Compare solutions from several OHADA countries to assess how consistent a rule is across the area.'
                        )}
                    </li>
                </ul>
            </section>

            <section className="container jurisdiction__section" aria-labelledby="pays-title">
                <h2 id="pays-title" className="title__h2">
                    {tr('Jurisprudence par pays', 'Case law by country')}
                </h2>
                <ul>
                    {Object.entries(JURISDICTIONS).map(([iso, country]) => (
                        <li key={iso}>
                            <Link to={countryPagePath(iso, lang)}>{country.name[lang]}</Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="container jurisdiction__section">
                <div className="jurisdiction__cta">
                    <h2 className="title__h2">
                        {tr('Où en est la couverture ?', 'Where does coverage stand?')}
                    </h2>
                    <p>
                        {tr(
                            "La couverture s'enrichit pays par pays. Chaque fiche juridiction indique le socle disponible et les textes en cours d'intégration.",
                            'Coverage grows country by country. Each jurisdiction page shows the material available and the texts still being integrated.'
                        )}
                    </p>
                    <div className="jurisdiction__actions">
                        <Link className="ui__btn" to={lp(ROUTES.juridictions.fr)}>
                            {tr('Voir les juridictions', 'View jurisdictions')}
                        </Link>
                        <Link className="ui__btn" to={lp('/produits/omnia')}>
                            {tr('Découvrir OMNIA', 'Discover OMNIA')}
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Jurisprudence;
