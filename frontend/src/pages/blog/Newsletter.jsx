import { Fragment } from 'react';
import { Link } from 'react-router-dom';

import HeroBg from '../../components/HeroBg';
import useLang from '../../i18n/useLang';
import SEOHead from '../../components/SEOHead';

import './Newsletter.css';

import NewsletterBanniere from '../../assets/img/divers/newsletter-banniere.webp';

// Formulaire d'abonnement hébergé par Brevo
const SUBSCRIBE_URL = "https://4e427ef9.sibforms.com/serve/MUIFAPDN2gwe8jwDZl0aGcie0B3uC75gy81BpmfTjDjaZMl4l2UDQ8V4pBMHQXkv0K7ztKLUiG_HuSCfjUcynsor_GEADxz8vheB2F4VXt163RpFmARqeijLgEAbkHwWxMeoMv8ak1CAky9tyI9raej5kIGw3aH0E8OFjKfzh7-4S9YrHzGadwd6vcFG3tbZPAndWrX4aDMLkOxzpQ==";

// Éditions de la newsletter : la page de chaque édition est une page statique (public/newsletter/...)
const EDITIONS = [
    {
        id: 'numero-9',
        number: '9',
        href: '/newsletter/numero-9/',
        date: { fr: 'Semaine du 20 au 27 décembre 2026', en: 'Week of 20 to 27 December 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Code général des impôts du Sénégal rejeté en commission, budgets 2027 du Cameroun, du Togo et du Burkina Faso, nouvelle loi minière en Guinée équatoriale, nucléaire civil et AES : onze sujets de la semaine, sourcés.",
            en: "Senegal's tax code sent back to committee, 2027 budgets in Cameroon, Togo and Burkina Faso, a new mining law in Equatorial Guinea, civil nuclear energy and the AES: eleven stories of the week, sourced.",
        },
    },
    {
        id: 'numero-8',
        number: '8',
        href: '/newsletter/numero-8/',
        date: { fr: 'Semaine du 13 au 21 décembre 2026', en: 'Week of 13 to 21 December 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "CEPICI recréé et Code électoral en Côte d'Ivoire, budgets 2027 du Sénégal et du Congo, copropriété au Gabon et décision commentée de la Cour suprême ivoirienne : onze sujets de la semaine, sourcés.",
            en: "CEPICI relaunched and a draft electoral code in Côte d'Ivoire, 2027 budgets in Senegal and Congo, co-ownership law in Gabon and an annotated Ivorian Supreme Court ruling: eleven stories of the week, sourced.",
        },
    },
    {
        id: 'numero-7',
        number: '7',
        href: '/newsletter/numero-7/',
        date: { fr: 'Semaine du 6 au 13 décembre 2026', en: 'Week of 6 to 13 December 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Code général des impôts du Sénégal, budgets 2027 du Cameroun et de la RDC, permis minier au Congo, corridor ferroviaire et OHADA : douze sujets de la semaine, sourcés.",
            en: "Senegal's new tax code, 2027 budgets in Cameroon and DR Congo, a mining permit in Congo, a rail corridor and OHADA: twelve stories of the week, sourced.",
        },
    },
    {
        id: 'numero-6',
        number: '6',
        href: '/newsletter/numero-6/',
        date: { fr: 'Semaine du 29 novembre au 6 décembre 2026', en: 'Week of 29 November to 6 December 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Code pénal ivoirien, budget 2027 du Cameroun, sanctions bancaires et fonds souverains : Abidjan, Cotonou, Ouagadougou, Yaoundé, Rabat, Niamey et N'Djamena. Seize sujets de la semaine, sourcés.",
            en: "Criminal code, 2027 budget, banking sanctions and sovereign funds: Abidjan, Cotonou, Ouagadougou, Yaoundé, Rabat, Niamey and N'Djamena. Sixteen stories of the week, sourced.",
        },
    },
    {
        id: 'numero-5',
        number: '5',
        href: '/newsletter/numero-5/',
        date: { fr: 'Semaine du 22 au 29 novembre 2026', en: 'Week of 22 to 29 November 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Procédure pénale, budgets 2027 et charte des investissements : Abidjan, Lomé, Dakar, Brazzaville et Tunis. Dix-neuf sujets de la semaine, sourcés.",
            en: "Criminal procedure, 2027 budgets and the investment charter: Abidjan, Lomé, Dakar, Brazzaville and Tunis. Nineteen stories of the week, sourced.",
        },
    },
    {
        id: 'numero-4',
        number: '4',
        href: '/newsletter/numero-4/',
        date: { fr: 'Semaine du 15 au 23 novembre 2026', en: 'Week of 15 to 23 November 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Budgets, mines et gaz au premier plan : Dakar, Abidjan, Conakry, Ouagadougou, Libreville et Cotonou. Dix sujets de la semaine, sourcés.",
            en: "Budgets, mining and gas in the spotlight: Dakar, Abidjan, Conakry, Ouagadougou, Libreville and Cotonou. Ten stories of the week, sourced.",
        },
    },
    {
        id: 'numero-3',
        number: '3',
        href: '/newsletter/numero-3/',
        date: { fr: 'Semaine du 8 au 15 novembre 2026', en: 'Week of 8 to 15 November 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Budgets et urnes au premier plan : Abidjan et Dakar, la RDC, le Cameroun, Siguiri, l'OHADA et PI-SPI. Huit sujets de la semaine, sourcés.",
            en: "Budgets and elections in the spotlight: Abidjan and Dakar, the DRC, Cameroon, Siguiri, OHADA and PI-SPI. Eight stories of the week, sourced.",
        },
    },
    {
        id: 'numero-2',
        number: '2',
        href: '/newsletter/numero-2/',
        date: { fr: 'Semaine du 2 au 9 novembre 2026', en: 'Week of 2 to 9 November 2026' },
        title: {
            fr: "La Revue de Presse Juridique d'Afrique Francophone",
            en: "The Legal Press Review of French-speaking Africa",
        },
        intro: {
            fr: "Après les annonces, les décrets : l'État s'installe en opérateur économique. Dix autres sujets de la semaine, sourcés.",
            en: "After the announcements, the decrees: the State steps in as an economic operator. Ten other stories of the week, sourced.",
        },
    },
];

const Newsletter = () => {
    const { lp, tr } = useLang();

    return (
        <main className="main">
            <SEOHead
                title={tr("Newsletter juridique Afrique francophone | LegOmnia", "Legal newsletter for French-speaking Africa | LegOmnia")}
                description={tr(
                    "La revue de presse juridique hebdomadaire de LegOmnia : l'actualité du droit en Afrique francophone, sourcée et vérifiée.",
                    "LegOmnia's weekly legal press review: the news of law in French-speaking Africa, sourced and checked."
                )}
                canonical="/blog/newsletter"
            />

            {/* Hero */}
            <section className="hero nl-hero">
                <HeroBg />
                <div className="container hero__container">
                    <div className="hero__title">
                        <h1 className='main-title'>
                            Newsletter <em className='highlight'>{tr("juridique", "legal")}</em>
                        </h1>
                        <p>
                            {tr(
                                "Chaque semaine, les textes, décisions et réformes de l'Afrique francophone, sourcés et vérifiés.",
                                "Every week, the texts, decisions and reforms of French-speaking Africa, sourced and checked."
                            )}
                        </p>
                    </div>
                </div>
            </section>

            {/* Éditions */}
            <section className="container nl-list">
                {EDITIONS.map((edition) => (
                    <Fragment key={edition.id}>
                    <div className="nl-banner">
                        <img src={NewsletterBanniere} alt={tr("Illustration de la newsletter juridique LegOmnia", "Illustration of the LegOmnia legal newsletter")} />
                    </div>
                    <article className="nl-card">
                        <div className="nl-card__cover">
                            <p className="nl-card__issue">
                                n°{edition.number}
                            </p>
                        </div>

                        <div className="nl-card__body">
                            <p className="nl-card__date">{tr(edition.date.fr, edition.date.en)}</p>
                            <h2 className="nl-card__title">{tr(edition.title.fr, edition.title.en)}</h2>
                            <p className="nl-card__intro">{tr(edition.intro.fr, edition.intro.en)}</p>
                            <a className='ui__btn nl-card__btn' href={edition.href}>{tr("Lire l'édition", "Read the issue")}</a>
                        </div>
                    </article>
                    </Fragment>
                ))}

                {/* Abonnement */}
                <section className="nl-subscribe">
                    <h2>{tr("Recevoir la newsletter", "Get the newsletter")}</h2>
                    <p>
                        {tr(
                            "Une fois par semaine, les textes et décisions de l'Afrique francophone, directement dans votre boîte mail.",
                            "Once a week, the texts and decisions of French-speaking Africa, straight to your inbox."
                        )}
                    </p>
                    <a className='ui__btn' href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
                        {tr("S'abonner", "Subscribe")}
                    </a>
                </section>

                <p className="nl-back">
                    <Link to={lp("/")}>{tr("Retour à l'accueil", "Back to home")}</Link>
                </p>
            </section>
        </main>
    );
};

export default Newsletter;
