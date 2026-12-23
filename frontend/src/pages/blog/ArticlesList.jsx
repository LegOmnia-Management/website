import Art1 from '../../assets/img/blog/article1.webp';
import Art2 from '../../assets/img/blog/article2.webp';
import Art3 from '../../assets/img/blog/article3.webp';
import Art4 from '../../assets/img/blog/article4.webp';
import Art5 from '../../assets/img/blog/article5.webp';
import Art6 from '../../assets/img/blog/article6.webp';
import Art8 from '../../assets/img/blog/article8.webp';
import Art2Illus1 from '../../assets/img/blog/article2_illustration1.png';
import Art3Illus1 from '../../assets/img/blog/article3_illustration1.png';
import Art3Illus2 from '../../assets/img/blog/article3_illustration2.png';
import ArtCndj from '../../assets/img/blog/communique-cndj.webp';
import ArtCndjEn from '../../assets/img/blog/communique-cndj-en.webp';
import ArtWebinaire from '../../assets/img/blog/webinaire-lancement.webp';
import { chronoRobotiqueSvg } from './chronoRobotique';
import { chronoEspaceSvg } from './chronoEspace';

export const articles = [
    {
        id: 9,
        // Webinaire : affiché dans « Webinaires », pas dans la liste des articles du blog
        webinar: true,
        img: ArtWebinaire,
        ogImage: '/og/webinaire-lancement.jpg',
        alt: 'Panneau d’affichage à New York, de nuit : « Webinaire de lancement LegOmnia, mercredi 13 janvier 2027, 16h heure de Paris, en ligne, inscription gratuite »',
        altEn: 'Billboard in New York at night announcing the LegOmnia launch webinar: Wednesday 13 January 2027, 4 p.m. Paris time, online, free registration',
        lang: 'fr',
        category: [{
            name: 'Webinaire',
            nameEn: 'Webinar',
            class: 'legaltech'
        }],
        title: 'LegOmnia se lance en direct le 13 janvier 2027 : assistez à la démonstration',
        titleEn: 'LegOmnia launches live on 13 January 2027: join the demo',
        slug: 'webinaire-lancement-legomnia-13-janvier-2027',
        seoTitle: 'Webinaire de lancement LegOmnia : 13 janvier 2027, 16 h',
        seoTitleEn: 'LegOmnia launch webinar: 13 January 2027, 4 p.m. Paris',
        seoDescription: 'Découvrez en direct l’intelligence artificielle juridique de l’Afrique francophone. Webinaire gratuit, en ligne, le mercredi 13 janvier 2027 à 16 h (Paris).',
        seoDescriptionEn: 'See the legal AI for French-speaking Africa live. Free online webinar on Wednesday 13 January 2027 at 4 p.m. Paris time.',
        recap: 'Le mercredi 13 janvier 2027 à 16 h (heure de Paris), LegOmnia lance officiellement sa plateforme d’intelligence artificielle juridique dédiée à l’Afrique francophone. Un webinaire gratuit permettra de la voir à l’œuvre et de poser vos questions.',
        recapEn: 'On Wednesday 13 January 2027 at 4 p.m. (Paris time), LegOmnia officially launches its legal AI platform for French-speaking Africa. A free webinar lets you see it at work and ask your questions.',
        author: 'LegOmnia',
        date: '23 décembre 2026',
        dateEn: '23 December 2026',
        isoDate: '2026-12-23',
        keywords: 'webinaire, LegOmnia, lancement, intelligence artificielle juridique, OHADA, droit africain, legaltech, Afrique francophone',
        time: '2 min'
    },
    {
        id: 8,
        series: 'Série « Nouvelles frontières du droit » · Volet 2/4 : New Space',
        seriesIntro: 'Deuxième volet de notre série « Nouvelles frontières du droit » : quatre articles, un par technologie (robotique, New Space, intelligence artificielle, cybersécurité).',
        img: Art8,
        imgPosition: 'center 45%',
        ogImage: '/og/droit-espace-afrique.jpg',
        alt: 'Illustration « Droit de l’espace en Afrique » : carte de l’Afrique avec un satellite, une balance de la justice, une réunion d’États et une antenne parabolique',
        lang: 'fr',
        category: [{
            name: 'IA & Souveraineté Numérique',
            nameEn: 'AI & Digital Sovereignty',
            class: 'ia'
        }, {
            name: 'Droit de l’espace',
            nameEn: 'Space law',
            class: 'droit'
        }],
        title: 'L’Afrique écrit son droit de l’espace',
        slug: 'afrique-droit-de-l-espace-new-space',
        seoTitle: 'Droit de l’espace en Afrique : lois spatiales et New Space',
        seoDescription: 'Traités de l’ONU, Agence spatiale africaine, lois nationales, mission de Malindi, projet de loi sud-africain : comment l’Afrique écrit son droit de l’espace.',
        recap: 'En novembre 2026, seize États africains se sont réunis au Kenya pour transposer le droit international de l’espace dans leurs législations. Tour d’horizon des traités, des lois nationales et des chantiers ouverts.',
        author: 'Jean-Patrick Bertaud',
        date: '21 décembre 2026',
        dateEn: '21 December 2026',
        isoDate: '2026-12-21',
        keywords: 'droit de l’espace, droit spatial, Afrique, New Space, Agence spatiale africaine, UNOOSA, Traité de 1967, loi spatiale, Côte d’Ivoire, Sénégal, accords Artemis',
        time: '9 min'
    },
    {
        id: 7,
        // Communiqué de presse : affiché dans « Actualité et Presse » et « Partenaires »,
        // pas dans la liste des articles du blog
        press: true,
        partner: true,
        img: ArtCndj,
        imgEn: ArtCndjEn,
        ogImage: '/og/partenariat-cndj.jpg',
        ogImageEn: '/og/partenariat-cndj-en.jpg',
        alt: 'Annonce de partenariat : logo LegOmnia, X, logo du Centre National de Documentation Juridique (CNDJ)',
        altEn: 'Partnership announcement: LegOmnia logo, X, logo of the National Centre for Legal Documentation (CNDJ)',
        lang: 'fr',
        category: [{
            name: 'Communiqué de presse',
            nameEn: 'Press release',
            class: 'legaltech'
        }, {
            name: 'Partenariat',
            nameEn: 'Partnership',
            class: 'droit'
        }],
        title: 'Le CNDJ et LegOmnia s’associent pour la valorisation numérique de la jurisprudence ivoirienne',
        titleEn: 'Côte d’Ivoire’s CNDJ and LegOmnia partner to bring Ivorian case law into the digital age',
        slug: 'partenariat-legomnia-cndj-jurisprudence-ivoirienne',
        seoTitle: 'Partenariat LegOmnia × CNDJ : la jurisprudence ivoirienne numérisée',
        seoTitleEn: 'LegOmnia × CNDJ partnership: Ivorian case law goes digital',
        seoDescription: 'Le Centre National de Documentation Juridique de Côte d’Ivoire et LegOmnia signent à Abidjan un accord pour structurer et rendre consultable la jurisprudence ivoirienne.',
        seoDescriptionEn: 'Côte d’Ivoire’s National Centre for Legal Documentation and LegOmnia sign an agreement in Abidjan to structure Ivorian case law and make it searchable.',
        recap: 'Le CNDJ et LegOmnia ont signé à Abidjan un accord de partenariat pour la valorisation numérique de la jurisprudence ivoirienne : plusieurs centaines de milliers de décisions, plus de 22 juridictions, trente ans de fonds documentaire.',
        recapEn: 'The CNDJ and LegOmnia have signed a partnership agreement in Abidjan for the digital enhancement of Ivorian case law: several hundred thousand decisions, more than 22 courts, thirty years of records.',
        author: 'LegOmnia',
        date: '21 décembre 2026',
        dateEn: '21 December 2026',
        isoDate: '2026-12-21',
        keywords: 'CNDJ, Centre National de Documentation Juridique, Côte d’Ivoire, jurisprudence ivoirienne, partenariat, souveraineté numérique, LegOmnia, OHADA',
        time: '3 min'
    },
    {
        id: 6,
        series: 'Série « Nouvelles frontières du droit » · Volet 1/4 : robotique',
        seriesIntro: 'Cet article ouvre notre série « Nouvelles frontières du droit » : quatre articles, un par technologie (robotique, New Space, intelligence artificielle, cybersécurité).',
        img: Art6,
        imgPosition: 'center 45%',
        ogImage: '/og/robotique-afrique.jpg',
        alt: 'Illustration : carte de l’Afrique avec un drone médical, un robot humanoïde, un robot chirurgical, une balance de la justice et les logos de l’Union africaine et de l’OHADA',
        lang: 'fr',
        category: [{
            name: 'IA & Souveraineté Numérique',
            nameEn: 'AI & Digital Sovereignty',
            class: 'ia'
        }, {
            name: 'Droit de la robotique',
            nameEn: 'Robotics law',
            class: 'droit'
        }],
        title: 'L’Afrique écrit le droit de ses robots',
        slug: 'afrique-droit-robotique-drones-humanoides',
        seoTitle: 'Droit de la robotique en Afrique : drones, humanoïdes et IA',
        seoDescription: 'Drones, robots humanoïdes, IA militaire : quelles règles encadrent la robotique en Afrique ? Textes nationaux, OHADA, Union africaine et 14 jalons juridiques.',
        recap: 'Drones médicaux, robots chirurgicaux, humanoïdes : les robots arrivent en Afrique plus vite que les règles. Tour d’horizon des textes nationaux, de l’OHADA et de l’Union africaine, et des chantiers à ouvrir.',
        author: 'Jean-Patrick Bertaud',
        date: '11 décembre 2026',
        dateEn: '11 December 2026',
        isoDate: '2026-12-11',
        keywords: 'droit de la robotique, Afrique, drones, réglementation des drones, robots humanoïdes, intelligence artificielle, OHADA, Union africaine, armes autonomes, règlement machines',
        time: '14 min'
    },
    {
        id: 5,
        img: Art5,
        imgPosition: 'center 25%',
        ogImage: '/og/ohada-33-ans.jpg',
        alt: 'Allégorie de la justice africaine, les yeux bandés et couronnée de lauriers, devant la carte de l’Afrique : 33 ans de l’OHADA',
        lang: 'fr',
        category: [{
            name: 'Droit des affaires OHADA',
            nameEn: 'OHADA business law',
            class: 'droit'
        }, {
            name: 'LegalTech',
            class: 'legaltech'
        }],
        title: 'OHADA, d’hier à aujourd’hui : 33 ans de défis juridiques',
        slug: 'ohada-33-ans-histoire-defis-droit-des-affaires',
        seoTitle: 'OHADA : 33 ans de droit des affaires en Afrique (1993-2026)',
        seoDescription: 'Traité de Port-Louis, Actes uniformes, CCJA, arbitrage, adhésion du Burundi : retour sur 33 ans d’OHADA, ses défis et le rôle du numérique et de l’IA.',
        recap: 'Le 17 octobre 1993, quatorze États africains signaient à Port-Louis un traité audacieux. Trente-trois ans plus tard, l’OHADA réunit 17 États, onze Actes uniformes et une Cour commune.',
        author: 'LegOmnia',
        date: '17 octobre 2026',
        dateEn: '17 October 2026',
        isoDate: '2026-10-17',
        keywords: 'OHADA, CCJA, Actes uniformes, arbitrage OHADA, droit des affaires, Traité de Port-Louis, Afrique francophone',
        time: '19 min'
    },
    {
        id: 1,
        img: Art1,
        alt: 'Intellectual Property and Data Protection',
        lang: 'en',
        category: [{
            name: 'Legaltech',
            class: 'legaltech'
        }, {
            name: 'Domaine sectoriel',
            nameEn: 'Industry sector',
            class: 'sectoriel'
        }],
        title: 'Intellectual Property and Data Protection : Strategic Foundations of Digital Innovation in Africa',
        slug: 'intellectual-property-and-data-protection',
        recap: 'The African digital ecosystem is experiencing unprecedented growth, raising crucial issues regarding intellectual property.',
        author: 'LegOmnia',
        date: '2026-01-14',
        time: '2 min'
    },
    {
        id: 2,
        img: Art2,
        alt: 'Afrique francophone',
        altEn: 'French-speaking Africa',
        lang: 'fr',
        category: [{
            name: 'IA & Souveraineté Numérique',
            nameEn: 'AI & Digital Sovereignty',
            class: 'ia'
        }],
        title: 'LegOmnia : quand l’intelligence artificielle met le droit au service du développement durable en Afrique francophone',
        titleEn: 'LegOmnia: when artificial intelligence puts law at the service of sustainable development in French-speaking Africa',
        slug: 'quand-l-intelligence-artificielle-met-le-droit-au-service-du-developpement-durable-en-afrique-francophone',
        recap: 'Il existe une injustice silencieuse qui traverse l’Afrique francophone depuis des décennies : l’accès au droit.',
        recapEn: 'A silent injustice has run through French-speaking Africa for decades: access to law.',
        author: 'LegOmnia',
        date: '27 février 2026',
        dateEn: '27 February 2026',
        time: '5 min'
    },
    {
        id: 3,
        img: Art3,
        alt: 'Documents archivés',
        altEn: 'Archived documents',
        lang: 'fr',
        category: [{
            name: 'IA & Souveraineté Numérique',
            nameEn: 'AI & Digital Sovereignty',
            class: 'ia'
        },
        {
            name: 'LegalTech',
            class: 'legaltech'
        },
        {
            name: 'Domaine sectoriel',
            nameEn: 'Industry sector',
            class: 'sectoriel'
        }],
        title: 'Gestion Électronique des Documents',
        titleEn: 'Electronic Document Management',
        slug: 'gestion-electronique-des-documents',
        recap: 'Dans un monde où le volume de données ne cesse de croître, la Gestion Électronique des Documents (GED) s’est imposée comme un pilier stratégique pour les entreprises et les administrations.',
        recapEn: 'In a world where the volume of data keeps growing, Electronic Document Management (EDM) has become a strategic pillar for companies and public administrations.',
        author: 'LegOmnia',
        date: '2026-02-24',
        time: '5 min'
    },
    {
        id: 4,
        img: Art4,
        alt: 'LegOmnia application',
        lang: 'en',
        category: [{
            name: 'LegalTech',
            class: 'legaltech'
        },
        {
            name: 'Domaine sectoriel',
            nameEn: 'Industry sector',
            class: 'sectoriel'
        }],
        title: 'LegOmnia : The AI Platform Revolutionizing Access to Law in Francophone Africa',
        slug: 'the-ai-platform-revolutionizing-access-to-lawlin-francophone-africa',
        recap: 'Picture an entrepreneur in Abidjan trying to register a business but unable to locate the applicable regulations.',
        author: 'LegOmnia',
        date: '2026-02-18',
        time: '6 min'
    }
];

/**
 * Champs d'un article dans la langue du site : les champs `xxxEn` sont
 * utilisés sur le site anglais s'ils existent, sinon le champ d'origine.
 */
export const localizeArticle = (article, lang) => {
    if (!article || lang !== 'en') return article;
    return {
        ...article,
        title: article.titleEn || article.title,
        recap: article.recapEn || article.recap,
        alt: article.altEn || article.alt,
        img: article.imgEn || article.img,
        ogImage: article.ogImageEn || article.ogImage,
        seoTitle: article.seoTitleEn || (article.titleEn ? article.titleEn : article.seoTitle),
        seoDescription: article.seoDescriptionEn || (article.recapEn ? article.recapEn : article.seoDescription),
        date: article.dateEn || article.date,
        lang: article.titleEn ? 'en' : article.lang,
        category: article.category.map(cat => ({ ...cat, name: cat.nameEn || cat.name })),
    };
};

export const localizeContent = (content, lang) =>
    content && lang === 'en' && content.htmlEn ? { ...content, html: content.htmlEn } : content;

export const articlesContent = [
    {
        id: 9,
        slug: 'webinaire-lancement-legomnia-13-janvier-2027',
        html: (
            <>
                <p><strong>Inscription gratuite :</strong> <a href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">https://my.demio.com/ref/MA04Nn3j5lVC2YMG</a></p>
                <p><a className="ui__btn" href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">S’inscrire au webinaire</a></p>
                <h2>Le droit existe, encore faut-il le trouver</h2>
                <p>Un avocat d’Abidjan prépare ses conclusions. Il lui faut l’acte uniforme applicable, le texte national qui le complète et les décisions qui l’interprètent. Ces sources existent, mais elles sont dispersées, souvent sur papier et rarement reliées entre elles.</p>
                <p>Pour les praticiens, ce sont des heures de recherche. Pour les entreprises qui investissent sur le continent, c’est une incertitude de plus.</p>
                <p>LegOmnia réunit dans un même environnement les textes OHADA, les droits nationaux, la jurisprudence et les journaux officiels. Son assistant, Omnia, répond aux questions posées en langage naturel et renvoie aux articles, arrêts et textes sur lesquels il s’appuie. Omnia ne devine pas. Il cite.</p>
                <h2>Au programme</h2>
                <ul>
                    <li><strong>Rechercher</strong> : poser une question en langage naturel ou par mots-clés, et obtenir les textes les plus pertinents.</li>
                    <li><strong>Lire une décision dans son contexte</strong> : retrouver son cadre légal, les articles cités et une analyse.</li>
                    <li><strong>Analyser un document</strong> : résumer un contrat, un code ou une décision, et en extraire les droits et les obligations.</li>
                    <li><strong>Construire un dossier</strong> : structurer une argumentation à partir de vos documents et de la jurisprudence.</li>
                    <li><strong>Échanger</strong> : poser vos questions en direct.</li>
                </ul>
                <h2>À qui s’adresse ce webinaire ?</h2>
                <ul>
                    <li>Avocats, notaires et magistrats</li>
                    <li>Juristes d’entreprise et directions juridiques</li>
                    <li>Enseignants, chercheurs et étudiants en droit</li>
                    <li>Institutions, administrations et investisseurs actifs en Afrique</li>
                </ul>
                <h2>Une technologie au service de la souveraineté juridique</h2>
                <p>LegOmnia travaille aussi avec les institutions. En Côte d’Ivoire, le Centre National de Documentation Juridique (CNDJ) et LegOmnia ont signé <a href="/blog/articles/partenariat-legomnia-cndj-jurisprudence-ivoirienne">un accord de partenariat</a> pour la valorisation numérique de la jurisprudence ivoirienne. Le CNDJ conserve la pleine maîtrise de ses données.</p>
                <p className="detail__quote">« Cette signature marque une étape décisive. Elle démontre qu’innovation et souveraineté numérique vont de pair. »</p>
                <p className="detail__signature">— Jean-Patrick Bertaud, cofondateur et président de LegOmnia</p>
                <p>La même approche guide l’accompagnement des États : numériser la jurisprudence, les textes et les archives juridiques avec des solutions souveraines et locales.</p>
                <h2>Informations pratiques</h2>
                <ul>
                    <li><strong>Date</strong> : mercredi 13 janvier 2027</li>
                    <li><strong>16 h</strong> : Paris, Brazzaville, Cotonou, Kinshasa, Libreville, N’Djamena, Niamey, Yaoundé</li>
                    <li><strong>15 h (GMT)</strong> : Abidjan, Bamako, Conakry, Dakar, Lomé, Ouagadougou</li>
                    <li><strong>Format</strong> : en ligne, inscription gratuite</li>
                    <li><strong>Contact</strong> : <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></li>
                </ul>
                <p><strong>Inscription :</strong> <a href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">https://my.demio.com/ref/MA04Nn3j5lVC2YMG</a></p>
                <p><a className="ui__btn" href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">Réserver ma place</a></p>
            </>
        ),
        htmlEn: (
            <>
                <p><strong>Free registration:</strong> <a href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">https://my.demio.com/ref/MA04Nn3j5lVC2YMG</a></p>
                <p><a className="ui__btn" href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">Register for the webinar</a></p>
                <h2>The law exists. Finding it is another matter</h2>
                <p>A lawyer in Abidjan is preparing a brief. It takes the applicable OHADA Uniform Act, the national legislation that supplements it and the decisions that interpret it. These sources exist, but they are scattered, often on paper and rarely linked to one another.</p>
                <p>For practitioners, that means hours of research. For companies investing on the continent, it is one more uncertainty.</p>
                <p>LegOmnia brings OHADA texts, national laws, case law and official gazettes together in one place. Its assistant, Omnia, answers questions asked in natural language and points to the articles, rulings and texts it relies on. Omnia does not guess. It cites.</p>
                <h2>On the programme</h2>
                <ul>
                    <li><strong>Search</strong>: ask a question in natural language or by keyword, and get the most relevant texts.</li>
                    <li><strong>Read a decision in context</strong>: see its legal framework, the articles cited and an analysis.</li>
                    <li><strong>Analyse a document</strong>: summarise a contract, a code or a decision, and extract its rights and obligations.</li>
                    <li><strong>Build a case</strong>: structure an argument from your own documents and from case law.</li>
                    <li><strong>Discuss</strong>: ask your questions live.</li>
                </ul>
                <h2>Who is this webinar for?</h2>
                <ul>
                    <li>Lawyers, notaries and judges</li>
                    <li>In-house counsel and legal departments</li>
                    <li>Law teachers, researchers and students</li>
                    <li>Institutions, public administrations and investors active in Africa</li>
                </ul>
                <h2>Technology at the service of legal sovereignty</h2>
                <p>LegOmnia also works with institutions. In Côte d’Ivoire, the National Centre for Legal Documentation (CNDJ) and LegOmnia have signed <a href="/en/blog/articles/partenariat-legomnia-cndj-jurisprudence-ivoirienne">a partnership agreement</a> for the digital enhancement of Ivorian case law. The CNDJ retains full control of its data.</p>
                <p className="detail__quote">“This signing marks a decisive milestone. It shows that innovation and digital sovereignty go hand in hand.”</p>
                <p className="detail__signature">— Jean-Patrick Bertaud, co-founder and Chairman of LegOmnia</p>
                <p>The same approach guides our work with governments: digitising case law, legislation and legal archives with sovereign, local solutions.</p>
                <h2>Practical information</h2>
                <ul>
                    <li><strong>Date</strong>: Wednesday 13 January 2027</li>
                    <li><strong>4 p.m.</strong>: Paris, Brazzaville, Cotonou, Kinshasa, Libreville, N’Djamena, Niamey, Yaoundé</li>
                    <li><strong>3 p.m. (GMT)</strong>: Abidjan, Bamako, Conakry, Dakar, Lomé, Ouagadougou</li>
                    <li><strong>Format</strong>: online, free registration</li>
                    <li><strong>Contact</strong>: <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></li>
                </ul>
                <p><strong>Registration:</strong> <a href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">https://my.demio.com/ref/MA04Nn3j5lVC2YMG</a></p>
                <p><a className="ui__btn" href="https://my.demio.com/ref/MA04Nn3j5lVC2YMG" target="_blank" rel="noopener noreferrer">Reserve my seat</a></p>
            </>
        ),
    },
    {
        id: 8,
        slug: 'afrique-droit-de-l-espace-new-space',
        html: (
            <>
                <p><i>En novembre 2026, seize États africains se sont réunis au Kenya pour transposer le droit international de l’espace dans leurs législations nationales. Quelques jours plus tôt, l’Afrique du Sud publiait un projet de loi destiné à remplacer son texte de 1993. Le continent n’écrit plus seulement son avenir spatial en orbite : il l’écrit désormais dans ses lois.</i></p>
                <p>Il y a un an, j’avais l’honneur d’assister à la Conférence des Ambassadeurs africains de Paris, organisée par Africa Press et consacrée au New Space et aux perspectives africaines. Aux côtés de Son Excellence Emile Ngoy Kasongo, ambassadeur de la République démocratique du Congo, de Son Excellence Alaa Youssef, ambassadeur d’Égypte, et de juristes spécialisés, nous appelions à poser sans attendre les fondations d’un cadre juridique robuste et visionnaire pour les activités spatiales africaines.</p>
                <p>Douze mois plus tard, le mouvement s’est nettement accéléré. L’Agence spatiale africaine est opérationnelle, la Côte d’Ivoire vient de tenir ses premiers États généraux du secteur spatial et les Nations unies multiplient les missions de conseil juridique sur le continent. Le constat de 2025 demeure pourtant entier : sans droit, il n’y a pas de souveraineté spatiale.</p>
                <h2>Un cadre international en mutation</h2>
                <p>Le <a href="https://en.wikipedia.org/wiki/Outer_Space_Treaty" target="_blank" rel="noopener noreferrer">Traité sur l’espace extra-atmosphérique</a> de 1967 compte aujourd’hui 118 États parties. Il pose le principe de non-appropriation de l’espace et rend chaque État responsable des activités spatiales menées depuis son territoire, y compris par des acteurs privés. Quatre traités l’ont complété entre 1968 et 1979 : sauvetage des astronautes, responsabilité pour dommages, immatriculation des objets spatiaux et accord sur la Lune.</p>
                <p>Ce cadre a été pensé pour des États, à une époque où seules deux puissances lançaient des satellites. L’ère du New Space le bouscule. Des opérateurs privés comme SpaceX ou Blue Origin redessinent l’accès à l’orbite, et de nouveaux instruments non contraignants s’installent à côté des traités de l’ONU. Les <a href="https://spaceinafrica.com/2026/04/29/morocco-becomes-africas-fifth-artemis-signatory/" target="_blank" rel="noopener noreferrer">accords Artemis</a>, promus par les États-Unis, comptaient cinq signataires africains en avril 2026 avec l’adhésion du Maroc. La <a href="https://www.aip.ci/electionpresidentielle2025/article.php?id=425427" target="_blank" rel="noopener noreferrer">Côte d’Ivoire</a> les a rejoints en septembre 2026, comme 75e pays signataire.</p>
                <p>L’engagement africain dans le droit international de l’espace reste pourtant incomplet. Selon <a href="https://spacehubs.africa/insights/african-states-and-international-space-treaties/" target="_blank" rel="noopener noreferrer">SpaceHubs Africa</a>, sur les 18 États africains qui exploitent des satellites, 13 n’ont pas ratifié la Convention sur l’immatriculation et 9 ne sont pas parties au Traité de 1967. Ce sont pourtant les deux instruments qui rendent un État comptable de ce qu’il place en orbite.</p>
                <p>Au niveau national, les lois spatiales se comptent sur les doigts d’une main : l’Afrique du Sud dès 1993, le Nigeria en 2010, l’Égypte en 2018 pour son agence spatiale, l’Algérie en 2019. La majorité des États ne disposent pas encore d’un cadre structuré, pour trois raisons principales :</p>
                <ul>
                <li>une capacité technologique spatiale encore limitée dans de nombreux pays ;</li>
                <li>une connaissance insuffisante du droit spatial et des engagements internationaux ;</li>
                <li>une offre de formation spécialisée encore rare, malgré l’essor de programmes au Nigeria, en Égypte, en Afrique du Sud, au Kenya et au Maroc.</li>
                </ul>
                <h2>Chronologie : du traité de 1967 aux États généraux de Yamoussoukro</h2>
                <figure className="detail__chrono">
                    <div dangerouslySetInnerHTML={{ __html: chronoEspaceSvg }} />
                    <figcaption>Chronologie du droit spatial africain, 14 jalons de 1967 à 2026. Cliquez sur une vignette marquée ↗ pour ouvrir la source.</figcaption>
                </figure>
                <p>Dix des quatorze jalons datent de 2016 ou après : le droit spatial africain s’écrit maintenant, et son rythme s’accélère depuis l’automne 2026.</p>
                <h2>L’urgence d’un cadre juridique structuré</h2>
                <p>Un secteur spatial viable ne se développe pas sans un cadre législatif robuste et harmonisé. La directrice du Bureau des affaires spatiales des Nations unies (UNOOSA), Aarti Holla-Maini, le résume ainsi : le droit spatial « n’a rien d’abstrait », car il détermine si un pays peut participer à l’économie spatiale à égalité avec les autres (<a href="https://spaceinafrica.com/2026/06/09/unoosa-and-the-italian-space-agency-join-forces-to-strengthen-space-law-across-africa/" target="_blank" rel="noopener noreferrer">UNOOSA et ASI, juin 2026</a>).</p>
                <p>C’est l’objet de la <a href="https://spaceinafrica.com/2026/11/10/kenya-hosts-regional-space-law-technical-mission-for-africa/" target="_blank" rel="noopener noreferrer">mission régionale de conseil en droit spatial</a> tenue du 10 au 13 novembre 2026 au centre spatial Luigi Broglio de Malindi, au Kenya. Organisée par l’UNOOSA, l’Agence spatiale italienne et l’Agence spatiale kenyane, elle a réuni des représentants de 16 pays africains autour d’une question : comment traduire les principes internationaux en lois et en institutions nationales. Les travaux ont porté sur la législation spatiale, les licences, la responsabilité, la gestion du spectre et l’usage durable de l’espace (<a href="https://africa.com/apo/africa-charts-a-common-path-towards-responsible-space-governance-1" target="_blank" rel="noopener noreferrer">ministère kenyan de la Défense</a>).</p>
                <p>L’Afrique du Sud en offre une illustration concrète. Le 30 octobre 2026, elle a publié le <a href="https://spaceinafrica.com/2026/10/30/south-africa-proposes-new-space-industry-bill-to-replace-1993-act/" target="_blank" rel="noopener noreferrer">projet de loi sur la régulation de l’industrie spatiale</a>, appelé à remplacer le Space Affairs Act de 1993. Le texte crée un bureau national des activités spatiales et prévoit un régime d’infractions et de sanctions ; il est soumis à consultation publique pendant 60 jours.</p>
                <p>Quatre priorités se dégagent pour les États africains :</p>
                <ol type="1">
                <li><strong>Moderniser les références internationales.</strong> Les traités des années 1960 et 1970 ignorent largement la privatisation, la militarisation et la gestion des débris. L’Afrique doit prendre part à leur révision plutôt que la subir.</li>
                <li><strong>Encadrer les opérateurs.</strong> Autorisation et licences, immatriculation des objets lancés, normes de fabrication et contrôles de qualité des infrastructures spatiales.</li>
                <li><strong>Créer un environnement fiscal attractif.</strong>
                    <ul>
                    <li>crédits d’impôt pour l’investissement dans les infrastructures spatiales ;</li>
                    <li>exonérations ciblées pour attirer les entreprises privées ;</li>
                    <li>contribution environnementale sur les débris pour encourager une gestion durable de l’orbite.</li>
                    </ul>
                </li>
                <li><strong>Organiser la responsabilité et l’indemnisation.</strong> Qui répond lorsqu’un satellite africain endommage un bien d’un autre État ? Comment indemniser un pays sur le territoire duquel retombent des débris ?</li>
                </ol>
                <p>Sans ces ajustements, l’Afrique risque de rester en marge de la gouvernance spatiale mondiale, sans influence sur les règles qui façonneront l’exploration de demain.</p>
                <h2>New Space : des technologies accessibles, des budgets en hausse</h2>
                <p>Le New Space rompt avec le modèle des grands programmes étatiques. En démocratisant les technologies, il permet aux pays émergents, dont les États africains, de bâtir des programmes spatiaux à un coût maîtrisé :</p>
                <ul>
                <li><strong>des satellites abordables</strong> : grâce à la miniaturisation, un CubeSat se construit et se lance pour quelques centaines de milliers de dollars, là où il en fallait des centaines de millions ;</li>
                <li><strong>des lanceurs partagés</strong> : les offres de SpaceX, Rocket Lab ou Blue Origin permettent de mutualiser les lancements et d’abaisser les barrières financières ;</li>
                <li><strong>des applications directes pour le continent</strong> : suivi agricole et forestier, gestion des catastrophes, connectivité des zones reculées, surveillance des frontières, gestion des ressources en eau.</li>
                </ul>
                <p>Les chiffres confirment l’élan. Depuis le lancement de Nilesat-101 par l’Égypte en 1998, <a href="https://adf-magazine.com/fr/?p=131967" target="_blank" rel="noopener noreferrer">19 pays africains ont placé 67 satellites en orbite</a>. En janvier 2026, l’Algérie a lancé <a href="https://spaceinafrica.com/?p=142301" target="_blank" rel="noopener noreferrer">ALSAT-3A et ALSAT-3B</a>, et le Sénégal a passé le relais de GaindeSat-1A à <a href="https://fr.allafrica.com/stories/202603130295.html" target="_blank" rel="noopener noreferrer">GaindeSat-1B</a>. Les gouvernements africains ont inscrit environ 13,7 milliards de rands au budget du spatial en 2026, contre 10,3 milliards l’année précédente (<a href="https://www.itnewsafrica.com/events/after-world-space-week/" target="_blank" rel="noopener noreferrer">Space in Africa, via ITNewsAfrica</a>).</p>
                <p>Les partenariats se multiplient aussi. Le 28 octobre 2026, la Tanzanie a signé avec Roscosmos un mémorandum qui prévoit la création d’une agence spatiale nationale et un premier satellite d’observation en mars 2027 (<a href="https://www.capmad.com/article/tanzanie-une-industrie-spatiale-en-construction-avec-moscou" target="_blank" rel="noopener noreferrer">Capmad</a>). Chaque nouveau satellite, chaque nouvel accord appelle un cadre juridique : immatriculation, licences, responsabilité, propriété des données.</p>
                <p>L’Afrique ne doit pas être seulement consommatrice de technologies spatiales. Elle doit développer ses propres capacités de fabrication, d’exploitation et de régulation pour garantir son autonomie.</p>
                <h2>Formation et gouvernance : l’Afrique francophone entre en scène</h2>
                <p>L’Agence spatiale africaine (AfSA), que nous appelions de nos vœux il y a un an, est désormais une réalité. Prévue par la politique spatiale africaine de 2016 et instituée par un statut adopté en 2018, elle a été <a href="https://satnews.com/2025/04/23/esa-welcomes-inauguration-of-the-african-space-agency/" target="_blank" rel="noopener noreferrer">officiellement inaugurée au Caire en avril 2025</a>. Elle réunit les 55 États membres de l’Union africaine et peut désormais jouer pleinement son rôle :</p>
                <ul>
                <li>faciliter l’harmonisation des législations nationales ;</li>
                <li>encourager la coopération entre puissances spatiales confirmées et pays débutants ;</li>
                <li>porter la voix du continent dans les négociations internationales.</li>
                </ul>
                <p>La formation progresse également. Pretoria a accueilli en mai 2026 la première <a href="https://www.mcgill.ca/iasl/node/1459" target="_blank" rel="noopener noreferrer">Africa Space Law &amp; Policy Conference</a>. L’université kenyane de Strathmore a remporté en 2025 et en 2026 les manches africaines du concours de plaidoirie Manfred Lachs en droit spatial. À Rabat, le Centre régional africain des sciences et technologies de l’espace en langue française (CRASTE-LF) forme des juristes et ingénieurs francophones.</p>
                <p>L’Afrique francophone, longtemps en retrait, s’affirme désormais :</p>
                <ul>
                <li><strong>en Côte d’Ivoire</strong>, l’Agence spatiale de Côte d’Ivoire (ASCI), créée par le <a href="https://www.koaci.com/article/2026/12/01/cote-divoire/technologie/cote-divoire-lespace-a-portee-de-main-abidjan-trace-sa-feuille-de-route-spatiale-jusquen-2030_203213.html" target="_blank" rel="noopener noreferrer">décret n° 2025-370 du 4 juin 2025</a>, est dirigée depuis août 2026 par Tidiane Ouattara. Du 30 novembre au 3 décembre 2026, Yamoussoukro a accueilli les <a href="https://www.aip.ci/cote-divoire-aip-le-gouvernement-mise-sur-la-formation-et-la-recherche-pour-developper-le-secteur-spatial/" target="_blank" rel="noopener noreferrer">premiers États généraux du secteur spatial</a>, chargés de dresser un diagnostic et d’élaborer une feuille de route alignée sur le Plan national de développement 2026-2030 ;</li>
                <li><strong>au Sénégal</strong>, l’Agence sénégalaise d’études spatiales (ASES), créée par le décret n° 2023-254, pilote le programme GaindeSat et ambitionne de construire ses satellites sur place. Dakar accueillera en 2027 la <a href="https://spaceinafrica.com/2026/10/12/dakar-to-host-the-2027-edition-of-the-newspace-africa-conference/" target="_blank" rel="noopener noreferrer">NewSpace Africa Conference</a>, principal rendez-vous du secteur ;</li>
                <li><strong>au Gabon</strong>, l’agence AGEOS a co-organisé avec l’AfSA l’édition 2026 de cette même conférence.</li>
                </ul>
                <p>L’Afrique ne doit pas seulement réglementer l’espace : elle doit former ses propres juristes, ingénieurs et chercheurs pour peser sur les décisions stratégiques. Les traités des années 1960 et 1970 seront inévitablement révisés ; le continent doit être acteur de cette refonte, et non spectateur.</p>
                <h2>Conclusion : écrire le droit spatial, puis le rendre accessible</h2>
                <p>L’Afrique ne doit pas se contenter de suivre l’évolution du secteur spatial mondial : elle doit en devenir un acteur influent. Trois axes restent essentiels :</p>
                <ol type="1">
                <li>structurer un cadre législatif national et continental solide ;</li>
                <li>développer des infrastructures spatiales autonomes et investir dans la formation ;</li>
                <li>saisir les opportunités du New Space pour innover et gagner en souveraineté.</li>
                </ol>
                <p>Un quatrième enjeu s’impose avec la multiplication des textes : leur accessibilité. Lois spatiales, décrets de création d’agences, stratégies nationales, instruments de l’Union africaine, accords bilatéraux : ces normes restent dispersées entre journaux officiels, sites ministériels et dépôts internationaux. Pour un investisseur, un opérateur ou un juriste, comparer le régime de licence algérien au futur régime sud-africain, ou suivre la mise en œuvre du décret ivoirien, relève encore du parcours d’obstacles.</p>
                <p>C’est précisément la mission de LegOmnia : rendre le droit africain accessible, structuré et comparable, d’un pays à l’autre. Le droit de l’espace sera l’un des grands chantiers juridiques de la décennie ; il doit être connu pour être appliqué.</p>
                <p>Comme le rappelait Nelson Mandela, « l’éducation est l’arme la plus puissante pour changer le monde ». L’Afrique dispose de l’expertise, du droit et de la vision nécessaires pour façonner l’avenir du spatial mondial.</p>
                <p><strong>Jean-Patrick Bertaud</strong>, Président-directeur général, LegOmnia</p>
                <h2>Sources</h2>
                <ul>
                <li><a href="https://spaceinafrica.com/2026/11/10/kenya-hosts-regional-space-law-technical-mission-for-africa/" target="_blank" rel="noopener noreferrer">Kenya Hosts Regional Space Law Technical Mission for Africa</a>, Space in Africa, 10 novembre 2026</li>
                <li><a href="https://africa.com/apo/africa-charts-a-common-path-towards-responsible-space-governance-1" target="_blank" rel="noopener noreferrer">Africa Charts a Common Path Towards Responsible Space Governance</a>, ministère kenyan de la Défense, 12 novembre 2026</li>
                <li><a href="https://spaceinafrica.com/2026/10/30/south-africa-proposes-new-space-industry-bill-to-replace-1993-act/" target="_blank" rel="noopener noreferrer">South Africa Proposes New Space Industry Bill to Replace 1993 Act</a>, Space in Africa, 30 octobre 2026</li>
                <li><a href="https://spaceinafrica.com/2026/06/09/unoosa-and-the-italian-space-agency-join-forces-to-strengthen-space-law-across-africa/" target="_blank" rel="noopener noreferrer">UNOOSA and the Italian Space Agency Join Forces to Strengthen Space Law Across Africa</a>, Space in Africa, 9 juin 2026</li>
                <li><a href="https://asal.dz/wp-content/uploads/2022/02/Law-19-06-FR.pdf" target="_blank" rel="noopener noreferrer">Loi n° 19-06 du 17 juillet 2019 relative aux activités spatiales</a>, Journal officiel de la République algérienne</li>
                <li><a href="https://www.unoosa.org/documents/pdf/spacelaw/national/NASRDA_ACT_2010.pdf" target="_blank" rel="noopener noreferrer">National Space Research and Development Agency Act, 2010</a>, Nigeria</li>
                <li><a href="https://africanlii.org/akn/aa-au/act/statute/2018/african-space-agency/eng@2018-01-29" target="_blank" rel="noopener noreferrer">Statut de l’Agence spatiale africaine</a>, Union africaine, 29 janvier 2018</li>
                <li><a href="https://au.int/en/pressreleases/20160131-3" target="_blank" rel="noopener noreferrer">Adoption de la politique et de la stratégie spatiales africaines</a>, Union africaine, 31 janvier 2016</li>
                <li><a href="https://spaceinafrica.com/list-of-space-agencies-in-africa/" target="_blank" rel="noopener noreferrer">Agence spatiale égyptienne, loi n° 3 de 2018</a>, Space in Africa</li>
                <li><a href="https://www.seneweb.com/news/Video/l-rsquo-ases-et-promethee-earth-intellig_n_431583.html" target="_blank" rel="noopener noreferrer">Création de l’ASES, décret n° 2023-254</a>, Seneweb</li>
                <li><a href="https://www.koaci.com/article/2026/12/01/cote-divoire/technologie/cote-divoire-lespace-a-portee-de-main-abidjan-trace-sa-feuille-de-route-spatiale-jusquen-2030_203213.html" target="_blank" rel="noopener noreferrer">Côte d’Ivoire : Abidjan trace sa feuille de route spatiale jusqu’en 2030</a>, Koaci, 1er décembre 2026</li>
                <li><a href="https://www.aip.ci/cote-divoire-aip-le-gouvernement-mise-sur-la-formation-et-la-recherche-pour-developper-le-secteur-spatial/" target="_blank" rel="noopener noreferrer">Le gouvernement mise sur la formation et la recherche pour développer le secteur spatial</a>, AIP, 30 novembre 2026</li>
                <li><a href="https://www.aip.ci/electionpresidentielle2025/article.php?id=425427" target="_blank" rel="noopener noreferrer">La Côte d’Ivoire devient le 75e pays signataire des accords Artemis</a>, AIP, 2 octobre 2026</li>
                <li><a href="https://spacehubs.africa/insights/african-states-and-international-space-treaties/" target="_blank" rel="noopener noreferrer">African States and International Space Treaties</a>, SpaceHubs Africa</li>
                <li><a href="https://satnews.com/2025/04/23/esa-welcomes-inauguration-of-the-african-space-agency/" target="_blank" rel="noopener noreferrer">ESA welcomes inauguration of the African Space Agency</a>, SatNews, 23 avril 2025</li>
                <li><a href="https://spaceinafrica.com/2026/10/12/dakar-to-host-the-2027-edition-of-the-newspace-africa-conference/" target="_blank" rel="noopener noreferrer">Dakar to Host the 2027 Edition of the NewSpace Africa Conference</a>, Space in Africa, 12 octobre 2026</li>
                <li><a href="https://en.wikipedia.org/wiki/Outer_Space_Treaty" target="_blank" rel="noopener noreferrer">Outer Space Treaty</a>, Wikipedia (état des ratifications)</li>
                </ul>
            </>
        ),
    },
    {
        id: 7,
        slug: 'partenariat-legomnia-cndj-jurisprudence-ivoirienne',
        html: (
            <>
                <p><strong>Abidjan, novembre 2026.</strong> Le Centre National de Documentation Juridique (CNDJ) de Côte d’Ivoire, placé sous la tutelle du ministère de la Justice et des Droits de l’Homme, et LegOmnia, legaltech spécialisée dans l’intelligence artificielle appliquée à la recherche juridique en Afrique francophone, ont signé à Abidjan un accord de partenariat pour la valorisation numérique de la jurisprudence ivoirienne. Cet accord porte sur la structuration et la valorisation numériques des décisions de justice ivoiriennes, au service d’un accès élargi au droit et d’une sécurité juridique renforcée dans l’espace OHADA.</p>
                <p>La signature s’est tenue au siège du CNDJ, à Cocody, en présence de M. Bamba Nanourou, Magistrat Hors-Hiérarchie, Directeur général du CNDJ, et de M. Jean-Patrick Bertaud, cofondateur, Président de LegOmnia, ainsi que de M. Aboubacar Sanogo, Directeur technique du CNDJ, M. Konan Enselme Kouamé, Chef du Service Juridique et Gestionnaire du Patrimoine du CNDJ, et M. Nicaise Bidi, Chef du Département des Ressources Humaines du CNDJ.</p>
                <h2>Un partenariat fondé sur la souveraineté des données</h2>
                <p>L’accord organise la répartition des rôles entre les deux partenaires, dans le plein respect de la souveraineté numérique de l’État ivoirien :</p>
                <ul>
                    <li><strong>le CNDJ conserve la pleine maîtrise de ses données</strong> : la protection des données personnelles des justiciables est assurée en amont, sur le territoire national ;</li>
                    <li><strong>LegOmnia apporte son expertise technologique</strong> pour structurer, enrichir et rendre la jurisprudence consultable avec un moteur de recherche performant ;</li>
                    <li><strong>les deux partenaires conviennent d’un référentiel commun de qualité</strong>, afin de garantir la fiabilité et l’homogénéité de la base jurisprudentielle constituée.</li>
                </ul>
                <p>Ce partenariat s’appuie sur la richesse du fonds documentaire du CNDJ, constitué depuis trente ans au plus près des juridictions ivoiriennes, qui rassemble plusieurs centaines de milliers de décisions de justice couvrant plus de 22 juridictions. Sa structuration numérique lui donnera une visibilité nouvelle, au service de l’ensemble de la communauté juridique.</p>
                <p>Il permettra de rendre progressivement accessible, sous une forme structurée et protégée, la jurisprudence ivoirienne aux magistrats, avocats, juristes d’entreprise, universitaires et citoyens. Il contribue à la sécurité juridique, à la transparence de l’action judiciaire et à l’amélioration du climat des affaires.</p>
                <h2>Déclarations</h2>
                <p className="detail__quote">« Ce partenariat avec LegOmnia constitue une avancée importante dans la dynamique de modernisation du Centre National de Documentation Juridique. Il traduit notre volonté de mobiliser les opportunités offertes par l’intelligence artificielle au service du traitement, de la valorisation et de la diffusion de l’information juridique. À travers cette collaboration, nous entendons renforcer l’accessibilité et l’exploitation de notre patrimoine jurisprudentiel, tout en veillant au respect des exigences de protection des données à caractère personnel. Cette initiative participe ainsi à notre ambition de faire du CNDJ un acteur de référence de l’innovation documentaire et de l’accès au droit en Côte d’Ivoire et dans l’espace francophone. »</p>
                <p className="detail__signature">— Bamba Nanourou, Directeur général du CNDJ</p>
                <p className="detail__quote">« Cette signature marque une étape décisive. Elle démontre qu’innovation et souveraineté numérique vont de pair. Nous sommes fiers d’accompagner le CNDJ dans sa mission d’accès au droit. En valorisant son fonds jurisprudentiel, ce partenariat enrichit significativement notre base et conforte notre ambition de bâtir, avec les institutions, une référence de l’information juridique en Afrique francophone. »</p>
                <p className="detail__signature">— Jean-Patrick Bertaud, cofondateur, Président-Directeur général de LegOmnia</p>
                <h2>À propos du CNDJ</h2>
                <p>Créé en 1995, le Centre National de Documentation Juridique est un établissement public placé sous la tutelle du ministère de la Justice et des Droits de l’Homme de Côte d’Ivoire. Il a pour mission de collecter, conserver et diffuser l’information juridique nationale : législation, réglementation et jurisprudence.</p>
                <h2>À propos de LegOmnia</h2>
                <p>LegOmnia est la plateforme d’intelligence artificielle de recherche juridique dédiée à l’Afrique francophone. Elle centralise les données juridiques de 17 pays (OHADA, UEMOA, CEDEAO, CEMAC, UA) au service des professionnels du droit et des entreprises. LegOmnia accompagne également les États dans la numérisation, la structuration et la diffusion sécurisée de leurs décisions de justice, dans le respect de leur souveraineté numérique. Implantée à Paris et New York.</p>
                <p><strong>Contact presse</strong> : Jean-Patrick Bertaud, Président, <a href="mailto:jp.bertaud@legomnia.com">jp.bertaud@legomnia.com</a><br/>
                <strong>Contact général</strong> : <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></p>
                <p><a href="/presse/communique-partenariat-legomnia-cndj.pdf" target="_blank" rel="noopener noreferrer">Télécharger le communiqué de presse (PDF)</a> · <a href="/contact">Demander une démo</a></p>
            </>
        ),
        htmlEn: (
            <>
                <p><strong>Abidjan, November 2026.</strong> Côte d’Ivoire’s National Centre for Legal Documentation (Centre National de Documentation Juridique, CNDJ), which operates under the authority of the Ministry of Justice and Human Rights, and LegOmnia, a legal tech company specialising in artificial intelligence for legal research in French-speaking Africa, have signed a partnership agreement in Abidjan for the digital enhancement of Ivorian case law. The agreement covers the digital structuring and enhancement of Ivorian court decisions, to broaden access to the law and strengthen legal certainty across the OHADA region.</p>
                <p>The signing took place at the CNDJ’s headquarters in Cocody, in the presence of Mr Bamba Nanourou, Magistrat Hors-Hiérarchie (senior judge of the highest grade) and Director General of the CNDJ, and Mr Jean-Patrick Bertaud, co-founder and Chairman of LegOmnia, together with Mr Aboubacar Sanogo, Technical Director of the CNDJ, Mr Konan Enselme Kouamé, Head of Legal Affairs and Asset Manager of the CNDJ, and Mr Nicaise Bidi, Head of Human Resources of the CNDJ.</p>
                <h2>A partnership built on data sovereignty</h2>
                <p>The agreement sets out each partner’s role, in full respect of the digital sovereignty of the Ivorian State:</p>
                <ul>
                    <li><strong>the CNDJ retains full control of its data</strong>: the personal data of litigants is protected upstream, within national territory;</li>
                    <li><strong>LegOmnia contributes its technological expertise</strong> to structure and enrich the case law and make it searchable through a powerful search engine;</li>
                    <li><strong>the two partners agree on a shared quality framework</strong>, to ensure the reliability and consistency of the resulting case-law database.</li>
                </ul>
                <p>The partnership builds on the wealth of the CNDJ’s collection, assembled over thirty years in close contact with the Ivorian courts, which brings together several hundred thousand court decisions from more than 22 courts. Digital structuring will give this collection new visibility, for the benefit of the whole legal community.</p>
                <p>Ivorian case law will gradually become accessible, in a structured and protected form, to judges, lawyers, in-house counsel, academics and citizens. The partnership contributes to legal certainty, to the transparency of the justice system and to a better business climate.</p>
                <h2>Statements</h2>
                <p className="detail__quote">“This partnership with LegOmnia marks an important step forward in the modernisation of the National Centre for Legal Documentation. It reflects our determination to harness the opportunities offered by artificial intelligence for the processing, enhancement and dissemination of legal information. Through this collaboration, we intend to improve the accessibility and use of our case-law heritage, while ensuring compliance with personal data protection requirements. This initiative is part of our ambition to make the CNDJ a leading player in documentary innovation and access to law in Côte d’Ivoire and across the French-speaking world.”</p>
                <p className="detail__signature">— Bamba Nanourou, Director General of the CNDJ</p>
                <p className="detail__quote">“This signing marks a decisive milestone. It shows that innovation and digital sovereignty go hand in hand. We are proud to support the CNDJ in its mission to provide access to law. By bringing its case-law collection to life, this partnership significantly enriches our database and reinforces our ambition to build, together with institutions, a benchmark for legal information in French-speaking Africa.”</p>
                <p className="detail__signature">— Jean-Patrick Bertaud, co-founder, Chairman and CEO of LegOmnia</p>
                <h2>About the CNDJ</h2>
                <p>Established in 1995, the National Centre for Legal Documentation (CNDJ) is a public institution under the authority of the Ministry of Justice and Human Rights of Côte d’Ivoire. Its mission is to collect, preserve and disseminate national legal information: legislation, regulations and case law.</p>
                <h2>About LegOmnia</h2>
                <p>LegOmnia is the AI-powered legal research platform dedicated to French-speaking Africa. It brings together legal data from 17 countries (OHADA, WAEMU, ECOWAS, CEMAC, AU) for legal professionals and businesses. LegOmnia also supports governments in digitising, structuring and securely publishing their court decisions, in full respect of their digital sovereignty. Offices in Paris and New York.</p>
                <p><strong>Press contact</strong>: Jean-Patrick Bertaud, Chairman, <a href="mailto:jp.bertaud@legomnia.com">jp.bertaud@legomnia.com</a><br/>
                <strong>General enquiries</strong>: <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></p>
                <p><a href="/presse/press-release-legomnia-cndj-partnership.pdf" target="_blank" rel="noopener noreferrer">Download the press release (PDF)</a> · <a href="/en/contact">Request a demo</a></p>
            </>
        ),
    },
    {
        id: 6,
        slug: 'afrique-droit-robotique-drones-humanoides',
        html: (
            <>
                <p><i>Le 2 novembre 2026, le Cameroun a fixé <a href="https://app.beta.legomnia.com/document/6af2dee35ea0d5e361046c55" target="_blank" rel="noopener noreferrer">par arrêté</a> les règles d’exploitation des drones civils. Trois semaines plus tard, la conférence de Genève sur les armes autonomes se refermait <a href="https://www.jurist.org/news/2026/11/un-arms-conference-falls-short-of-treaty-mandate-on-autonomous-weapons-due-to-us-and-russia-opposition/" target="_blank" rel="noopener noreferrer">sans mandat de négociation d’un traité</a>. Des airs aux usines, les robots arrivent en Afrique plus vite que les règles qui doivent les encadrer.</i></p>
                <p>La robotique s’installe en Afrique plus vite qu’on ne le croit. Des drones livrent du sang au Rwanda depuis <a href="https://www.weforum.org/stories/2019/01/what-the-world-can-learn-from-rwandas-approach-to-drones/" target="_blank" rel="noopener noreferrer">2016</a> et des produits de santé en <a href="https://semafor.com/article/09/22/2026/zipline-inks-eight-year-cte-divoire-deal-to-expand-drone-delivery" target="_blank" rel="noopener noreferrer">Côte d’Ivoire</a>. Des robots chirurgicaux opèrent en <a href="https://www.wearetech.africa/fr/fils/actualites/tech/robotique-medicale-en-afrique-un-marche-en-croissance-malgre-les-obstacles" target="_blank" rel="noopener noreferrer">Afrique du Sud et au Maroc</a>. Des humanoïdes ont été présentés à <a href="https://innovtechafrica.cm/afrique-laudace-technologique-prend-forme-omeife-le-robot-humanoidepolyglotte-qui-redefinit-le-futur/" target="_blank" rel="noopener noreferrer">Abuja</a> et dans un <a href="https://telquel.ma/2026/02/06/tesla-presente-au-maroc-le-cybertruck-et-le-robot-humanoide-optimus_1974330" target="_blank" rel="noopener noreferrer">centre commercial de Casablanca</a>. Les machines autonomes ne relèvent plus de la science-fiction sur le continent.</p>
                <p>Le droit, lui, avance en ordre dispersé. Les drones disposent désormais de régimes nationaux, souvent récents. Les robots terrestres, humanoïdes et industriels n’ont presque aucun texte propre. Ils relèvent du droit commun : vente, responsabilité civile, données personnelles, droit du travail. Le constat s’impose : sans droit lisible, il n’y a ni investissement durable, ni confiance du public, ni souveraineté technologique.</p>
                <h2>Un cadre juridique éclaté</h2>
                <p>Il n’existe pas de « droit de la robotique » africain. Il existe un empilement de règles venues de l’aviation civile, du droit des contrats, de la protection des données et du droit international humanitaire.</p>
                <p>Les drones sont les mieux couverts, parce qu’ils volent. L’article 8 de la <a href="https://treaties.un.org/doc/Publication/UNTS/Volume%2015/volume-15-II-102-French.pdf" target="_blank" rel="noopener noreferrer">Convention de Chicago</a> de 1944 soumet déjà les aéronefs sans pilote à l’autorisation spéciale de l’État survolé, et chaque autorité nationale de l’aviation civile décline ce principe. Le Rwanda a été le premier pays au monde à appliquer à tous les drones une <a href="https://www.weforum.org/stories/2019/01/what-the-world-can-learn-from-rwandas-approach-to-drones/" target="_blank" rel="noopener noreferrer">réglementation fondée sur la performance</a> : l’État fixe le niveau de sécurité, l’opérateur démontre comment il l’atteint. La Côte d’Ivoire a suivi en 2019 avec le <a href="https://app.beta.legomnia.com/document/69e5255f9e5373089fda65a5%3A012" target="_blank" rel="noopener noreferrer">RACI 3009</a>, règlement aéronautique sur les aéronefs civils télépilotés, et le Bénin a inscrit en 2024 dans son <a href="https://app.beta.legomnia.com/document/6ae3fa7d51b8753457584d6b" target="_blank" rel="noopener noreferrer">code de l’aviation civile</a> l’interdiction de survol sans autorisation pour les aéronefs pouvant voler sans pilote.</p>
                <p>2026 marque une accélération nette :</p>
                <ul>
                <li><strong>au Mali</strong>, le <a href="https://app.beta.legomnia.com/document/6ae69d7ff811f8602da725f5%3A006" target="_blank" rel="noopener noreferrer">décret n° 2026-0092 du 25 février 2026</a> classe les drones civils en catégories ouverte, spécifique et certifiée, et soumet leur exploitation à une autorisation du ministre chargé des Forces armées ;</li>
                <li><strong>au Nigeria</strong>, l’autorité de l’aviation civile a ouvert en mai 2026 un <a href="https://peopleofinternet.com/articles/nigeria-s-new-drone-portal-digitises-an-approval-regime-that.html" target="_blank" rel="noopener noreferrer">portail numérique d’enregistrement</a> ; tout drone de plus de 250 grammes doit être enregistré, après un contrôle du conseiller à la sécurité nationale ;</li>
                <li><strong>au Cameroun</strong>, l’<a href="https://app.beta.legomnia.com/document/6af2dee35ea0d5e361046c55" target="_blank" rel="noopener noreferrer">arrêté n° 157/PM du 2 novembre 2026</a> couvre les drones de 250 grammes à 150 kilogrammes et tous ceux qui portent une caméra ; il impose enregistrement, licence de télépilote et assurance de responsabilité civile pour le travail aérien ;</li>
                <li><strong>au Kenya</strong>, les députés examinaient encore le 3 décembre 2026 <a href="https://www.kenyans.co.ke/news/130007-kenya-reviews-new-civil-aviation-rules-drone-operations-exemptions-and-appeals" target="_blank" rel="noopener noreferrer">36 règlements révisés de l’aviation civile</a>, dont les règles sur les drones ; le dispositif prévoit des peines pouvant aller jusqu’à trois ans de prison ;</li>
                <li><strong>en Afrique du Sud</strong>, les amendements attendus sur les licences de télépilotes restaient <a href="https://africanpilot.africa/south-africas-drone-sector-waits-for-long-delayed-regulatory-changes/" target="_blank" rel="noopener noreferrer">en attente de promulgation</a> en août 2026.</li>
                </ul>
                <p>Pour les robots qui ne volent pas, le paysage est presque vide. Aucun État africain n’a adopté de loi spécifique sur l’intelligence artificielle : les textes en vigueur sont des stratégies et des politiques, non contraignantes (<a href="https://aipolicytracker.org/ai-regulation-africa" target="_blank" rel="noopener noreferrer">AI Policy Tracker</a>). Le Kenya est le plus avancé, avec un <a href="https://su-plus.strathmore.edu/entities/publication/36ad28d9-c229-4749-b2c0-c539a3a3437b" target="_blank" rel="noopener noreferrer">projet de loi sur l’IA</a> déposé au Sénat le 19 février 2026, fondé sur une approche par les risques.</p>
                <h2>Chronologie : de la Convention de Chicago à l’arrêté camerounais</h2>
                <figure className="detail__chrono">
                                    <div dangerouslySetInnerHTML={{ __html: chronoRobotiqueSvg }} />
                                    <figcaption>Chronologie du droit africain de la robotique, 14 jalons de 1944 à 2026. Cliquez sur une vignette pour ouvrir le texte dans LegOmnia ou la source.</figcaption>
                                </figure>
                <p>Huit des quatorze jalons datent de 2023 ou après, dont quatre de la seule année 2026 : le droit africain de la robotique s’écrit maintenant.</p>
                <h2>Drones : de la poche de sang au champ de bataille</h2>
                <p>L’Afrique est devenue un laboratoire mondial du drone utile. En octobre 2016, Zipline livrait sa première poche de sang à un hôpital rwandais (<a href="https://www.weforum.org/stories/2019/01/what-the-world-can-learn-from-rwandas-approach-to-drones/" target="_blank" rel="noopener noreferrer">Forum économique mondial</a>). Dix ans plus tard, l’entreprise opère au Rwanda, au Ghana et au Nigeria, et s’étend en Côte d’Ivoire (<a href="https://fr.allafrica.com/stories/202611220007.html" target="_blank" rel="noopener noreferrer">allAfrica</a>). En septembre 2026, Abidjan a signé avec elle un <a href="https://semafor.com/article/09/22/2026/zipline-inks-eight-year-cte-divoire-deal-to-expand-drone-delivery" target="_blank" rel="noopener noreferrer">contrat de huit ans</a> pour neuf nouveaux centres, qui pourrait couvrir environ 12 millions de personnes ; l’État paie l’exploitation et les infrastructures sont financées par une subvention américaine de 150 millions de dollars. En novembre, Zipline a annoncé viser <a href="https://fr.allafrica.com/stories/202611220007.html" target="_blank" rel="noopener noreferrer">au moins 20 centres en deux ans</a> sur le continent.</p>
                <p>Les usages dépassent la santé. Au Rwanda, une <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13051676/" target="_blank" rel="noopener noreferrer">étude publiée en mars 2026</a> dans <i>Frontiers in Veterinary Science</i> par des chercheurs de Zipline fait état d’une hausse du taux de réussite des inséminations artificielles porcines, déclaré par les agents de santé animale, de 48,8 % à 74,8 % après l’arrivée de la livraison de semence par drone. Selon <a href="https://www.capmad.com/post/in-africa-drone-delivery-is-a-logistics-bet-rather-than-an-immediate-revolution" target="_blank" rel="noopener noreferrer">Capmad</a>, des drones transportent des produits médicaux dans au moins une douzaine de pays, surtout en Afrique subsaharienne, et des entreprises de neuf pays africains fabriquent des drones militaires.</p>
                <p>Chaque usage pose une question juridique distincte :</p>
                <ol type="1">
                <li><strong>La sécurité aérienne.</strong> Les vols hors vue du télépilote et au-dessus des zones habitées exigent des autorisations spécifiques. Les autorités ont d’abord ouvert des corridors médicaux avant d’étendre ces régimes (<a href="https://www.capmad.com/post/in-africa-drone-delivery-is-a-logistics-bet-rather-than-an-immediate-revolution" target="_blank" rel="noopener noreferrer">Capmad</a>).</li>
                <li><strong>La responsabilité envers les tiers.</strong> Qui répond lorsqu’un drone tombe sur une maison ? En Guinée, le <a href="https://app.beta.legomnia.com/document/6ae3c684437f5b0f40598264" target="_blank" rel="noopener noreferrer">code de l’aviation civile</a> rend l’exploitant d’un aéronef responsable de plein droit des dommages causés aux personnes et aux biens à la surface. L’arrêté camerounais de 2026 impose une assurance de responsabilité civile au travail aérien.</li>
                <li><strong>La vie privée.</strong> Un drone équipé d’une caméra collecte des images de personnes. Le décret malien définit expressément l’atteinte à la vie privée ; l’arrêté camerounais réserve le vol de loisir dans un espace privé « sous réserve du respect de la vie privée ».</li>
                <li><strong>La sanction pénale.</strong> Le Togo a intégré les drones à son <a href="https://app.beta.legomnia.com/document/6ae7f953f811f8602def2468%3A000" target="_blank" rel="noopener noreferrer">code pénal de 2015</a> : faire voler sans immatriculation ou hors des règles de sécurité un « drone ou tout engin téléguidé » est puni de trois à six mois d’emprisonnement et de 500 000 à 5 millions de francs CFA d’amende, ou de l’une de ces deux peines (article 989).</li>
                <li><strong>L’usage militaire.</strong> Le 21 novembre 2026, la conférence d’examen de la Convention sur certaines armes classiques s’est clôturée à Genève <a href="https://www.jurist.org/news/2026/11/un-arms-conference-falls-short-of-treaty-mandate-on-autonomous-weapons-due-to-us-and-russia-opposition/" target="_blank" rel="noopener noreferrer">sans mandat de négociation d’un traité</a> sur les armes autonomes ; les experts ont deux ans, 2027 et 2028, pour « élaborer » un instrument dont la nature reste ouverte.</li>
                </ol>
                <p>Sur ce dernier point, l’Afrique a pris position tôt. En avril 2024, les États de la CEDEAO ont adopté le <a href="https://docs-library.unoda.org/General_Assembly_First_Committee_-Seventy-Ninth_session_(2024)/78-241-Sierra_Leone-EN.pdf" target="_blank" rel="noopener noreferrer">communiqué de Freetown</a>, qui appelle à un instrument juridiquement contraignant. En avril 2026, le Conseil de paix et de sécurité de l’Union africaine a demandé des cadres de régulation de l’IA conformes au droit international humanitaire et aux <a href="https://fr.allafrica.com/stories/202604190023.html" target="_blank" rel="noopener noreferrer">« principes de contrôle humain efficace »</a>.</p>
                <h2>Humanoïdes, robots médicaux et industriels : le droit commun en première ligne</h2>
                <p>Les robots terrestres arrivent par plusieurs portes. Au Nigeria, la start-up Uniccon Group a développé <a href="https://innovtechafrica.cm/afrique-laudace-technologique-prend-forme-omeife-le-robot-humanoidepolyglotte-qui-redefinit-le-futur/" target="_blank" rel="noopener noreferrer">Omeife</a>, un humanoïde qui parle jusqu’à neuf langues, dont le yoruba, le haoussa, le kiswahili et le français. Le 6 février 2026, Tesla présentait pour la première fois sur le continent son humanoïde <a href="https://telquel.ma/2026/02/06/tesla-presente-au-maroc-le-cybertruck-et-le-robot-humanoide-optimus_1974330" target="_blank" rel="noopener noreferrer">Optimus</a>, à Casablanca. Dans les hôpitaux, l’Afrique du Sud compte plus de 600 interventions assistées par robot dans le secteur public, et le Maroc a réalisé une prostatectomie à distance entre Casablanca et Shanghai (<a href="https://www.wearetech.africa/fr/fils/actualites/tech/robotique-medicale-en-afrique-un-marche-en-croissance-malgre-les-obstacles" target="_blank" rel="noopener noreferrer">We Are Tech</a>).</p>
                <p>Aucun de ces robots ne relève d’un statut juridique propre. Ils sont, en droit, des biens. Trois corps de règles s’appliquent donc déjà.</p>
                <p><strong>Le contrat et la conformité.</strong> Entre professionnels de l’espace OHADA, la vente d’un robot relève de l’<a href="https://app.beta.legomnia.com/document/69c18d7686a3b493c88dc8bf" target="_blank" rel="noopener noreferrer">Acte uniforme portant sur le droit commercial général</a>. L’acheteur doit dénoncer un défaut de conformité apparent dans le mois de la livraison (article 258) et agir dans l’année pour un défaut caché (article 259). La CCJA l’a rappelé en 2021 à propos d’équipements GPS : une facture pro forma ne suffit pas à fonder une garantie contractuelle (<a href="https://app.beta.legomnia.com/document/69fefbb7a29bf8919bc22af6" target="_blank" rel="noopener noreferrer">arrêt n° 132/2021</a>). Pour un robot dont le comportement dépend de mises à jour logicielles, ces délais courts posent question : un défaut peut apparaître deux ans après la livraison, à la suite d’un nouveau logiciel.</p>
                <p><strong>La responsabilité envers les victimes.</strong> Dans la plupart des pays francophones, l’article 1384 du code civil hérité de 1804, tel que l’a interprété la jurisprudence, rend le gardien d’une chose responsable du dommage qu’elle cause. Ce régime fonctionne pour une tondeuse. Il devient incertain pour un robot qui apprend : le gardien est-il l’exploitant, le fabricant, l’éditeur du logiciel ou celui qui a entraîné le modèle ? Aucun texte africain ne tranche encore cette question.</p>
                <p><strong>Les données personnelles.</strong> Un humanoïde d’accueil ou un robot de soin filme, écoute et enregistre. Il est soumis aux lois de protection des données, comme la <a href="https://app.beta.legomnia.com/document/69e4fafd9e5373089fda6214%3A000" target="_blank" rel="noopener noreferrer">loi ivoirienne n° 2013-450</a>. Son article 25 interdit qu’une décision administrative ou privée appréciant un comportement humain ait pour seul fondement un traitement automatisé qui établit le profil de l’intéressé. Cette règle, écrite en 2013, vise déjà les systèmes autonomes de demain.</p>
                <p><strong>La sécurité avant la mise sur le marché.</strong> C’est le corps de règles qui manque. L’Union européenne l’a écrit avec le <a href="https://eur-lex.europa.eu/eli/reg/2023/1230/oj" target="_blank" rel="noopener noreferrer">règlement (UE) 2023/1230 sur les machines</a>, adopté le 14 juin 2023 et applicable à partir du 20 janvier 2027. Il remplace la directive « machines » de 2006. Il impose des exigences essentielles de sécurité, une évaluation de la conformité et le marquage CE, et vise pour la première fois les machines au comportement auto-évolutif, les robots qui partagent l’espace des humains et la cybersécurité. Aucun texte africain n’en est l’équivalent. Les codes du travail interdisent de vendre ou d’utiliser des machines dangereuses pour les travailleurs, comme l’<a href="https://app.beta.legomnia.com/document/6ae3c669437f5b0f4059822f" target="_blank" rel="noopener noreferrer">article 231.17 du code du travail guinéen</a>, sans organiser de régime de conformité. La <a href="https://app.beta.legomnia.com/document/69db5a759e5373089fda2483" target="_blank" rel="noopener noreferrer">directive CEMAC de 2019 sur la protection des consommateurs</a> permet d’édicter des « réglementations techniques particulières » sur ce modèle (article 107), mais aucune n’a été prise pour les machines.</p>
                <p>Reste la question du travail. L’automatisation des entrepôts, des mines et des services touchera des emplois que les codes du travail africains n’ont pas été pensés pour encadrer. Le projet de loi kenyan sur l’IA prévoit des obligations de protection des travailleurs ; c’est une piste que d’autres législateurs gagneraient à étudier.</p>
                <p>Enfin, la frontière entre civil et militaire s’estompe. Un humanoïde conçu pour la logistique ou l’inspection peut changer de rôle avec une mise à jour logicielle ou de nouveaux capteurs. <a href="https://africanarguments.org/2026/09/chinas-humanoid-robots-a-new-test-for-african-technology-sovereignty/" target="_blank" rel="noopener noreferrer">Fundi Skweyiya-Gushu</a>, chercheuse en gouvernance de l’IA et ancienne administratrice d’Armscor, l’agence sud-africaine d’acquisition d’armement, recommande en septembre 2026 que les États africains évaluent ce double usage dès l’achat et sur toute la durée de vie de ces robots, et qu’ils se dotent de capacités de test et d’audit, au besoin à l’échelle régionale.</p>
                <h2>Union africaine, OHADA : vers un cadre commun</h2>
                <p>Le continent dispose déjà de fondations communes. La <a href="https://eucyberdirect.eu/blog/africa-s-cybersecurity-treaty-enters-into-force" target="_blank" rel="noopener noreferrer">Convention de Malabo</a> sur la cybersécurité et la protection des données personnelles est entrée en vigueur le 8 juin 2023, après la quinzième ratification, celle de la Mauritanie. En juillet 2024, l’Union africaine a adopté sa <a href="https://au.int/sites/default/files/documents/44004-doc-FR_Strategie_Continentale_sur_lIntelligence_Artificielle_3.pdf" target="_blank" rel="noopener noreferrer">stratégie continentale sur l’intelligence artificielle</a>, qui pose les principes d’une IA centrée sur l’humain et appelle à harmoniser les régulations. En avril 2026, son Conseil de paix et de sécurité a demandé une position africaine commune sur l’IA, la paix et la sécurité.</p>
                <p>Ces textes restent des cadres généraux. Ils ne disent rien de l’homologation d’un robot, de l’assurance d’un drone ou du partage de responsabilité entre fabricant et exploitant.</p>
                <p>L’OHADA pourrait jouer ici un rôle décisif. Ses 17 États membres appliquent déjà le même droit de la vente commerciale, des sûretés et des sociétés. Une réflexion sur les contrats portant sur des systèmes autonomes permettrait d’éviter que chaque État invente ses propres réponses : garanties logicielles, durée de la garantie de conformité pour les biens mis à jour à distance, location et maintenance de robots, clauses de responsabilité.</p>
                <p>Cinq priorités se dégagent pour les législateurs africains :</p>
                <ol type="1">
                <li><strong>Harmoniser les régimes drones.</strong> Enregistrement, catégories de risque, reconnaissance mutuelle des licences de télépilotes : un opérateur qui livre des médicaments ne devrait pas affronter un régime différent à chaque frontière.</li>
                <li><strong>Clarifier la responsabilité.</strong> Définir qui répond du dommage causé par un robot autonome, et rendre l’assurance obligatoire pour les usages à risque.</li>
                <li><strong>Protéger les données et les personnes.</strong>
                <ul>
                <li>appliquer pleinement les lois de protection des données aux robots qui filment et écoutent ;</li>
                <li>garantir une intervention humaine dans les décisions qui affectent les personnes ;</li>
                <li>anticiper la transition des métiers automatisés.</li>
                </ul></li>
                <li><strong>Contrôler le double usage.</strong> Évaluer les robots civils sur toute leur durée de vie et soutenir, à Genève, un instrument contraignant sur les armes autonomes.</li>
                <li><strong>Encadrer la mise sur le marché.</strong> Adopter, à l’échelle régionale, une réglementation des machines et des robots fixant des exigences essentielles de sécurité et une procédure de conformité, en s’inspirant de l’<a href="https://app.beta.legomnia.com/document/69db5a759e5373089fda2483" target="_blank" rel="noopener noreferrer">article 107 de la directive CEMAC du 22 mars 2019 sur la protection des consommateurs</a> et du <a href="https://eur-lex.europa.eu/eli/reg/2023/1230/oj" target="_blank" rel="noopener noreferrer">règlement européen de 2023</a>.</li>
                </ol>
                <p>Sans ces ajustements, l’Afrique importera les robots et, avec eux, les règles écrites ailleurs.</p>
                <h2>Conclusion : écrire le droit des robots, puis le rendre accessible</h2>
                <p>L’Afrique n’a pas à choisir entre l’innovation et la régulation. Le Rwanda l’a montré : une règle claire et adaptée attire les opérateurs au lieu de les faire fuir. Trois axes restent essentiels :</p>
                <ol type="1">
                <li>compléter et harmoniser les régimes nationaux de drones ;</li>
                <li>adapter le droit commun, contrats, responsabilité et données, aux machines autonomes ;</li>
                <li>porter une voix africaine commune dans les négociations sur l’IA militaire.</li>
                </ol>
                <p>Un quatrième enjeu s’impose avec la multiplication des textes : leur accessibilité. Décret malien, arrêté camerounais, règlement ivoirien, code pénal togolais, Actes uniformes OHADA, lois de protection des données : ces normes sont dispersées entre journaux officiels, sites d’autorités de l’aviation civile et dépôts régionaux. Pour un opérateur de drones qui veut travailler dans trois pays, les comparer relève encore du parcours d’obstacles.</p>
                <p>C’est précisément la mission de LegOmnia : rendre le droit africain accessible, structuré et comparable, d’un pays à l’autre. Tous les textes nationaux et OHADA cités dans cet article sont consultables dans notre base. Au-delà de ces sources, <a href="https://app.beta.legomnia.com" target="_blank" rel="noopener noreferrer">l’application LegOmnia</a> permet de parcourir un vaste référentiel réglementaire et jurisprudentiel de l’Afrique francophone : lois, codes et décrets nationaux, Actes uniformes OHADA, textes de l’UEMOA, de la CEMAC et de la CEDEAO, décisions de la CCJA et des juridictions nationales, journaux officiels. Le droit de la robotique sera l’un des grands chantiers juridiques de la décennie ; il doit être connu pour être appliqué.</p>
                <p>Comme le disait Kwame Nkrumah, « nous ne regardons ni vers l’Est ni vers l’Ouest, nous regardons vers l’avant ». Les robots arrivent ; à l’Afrique d’écrire les règles qui les serviront.</p>
                <p><strong>Jean-Patrick Bertaud</strong>, Président-directeur général, LegOmnia, avec l’assistance rédactionnelle de l’IA</p>
                <h2>Sources</h2>
                <ul>
                <li><a href="https://app.beta.legomnia.com/document/6af2dee35ea0d5e361046c55" target="_blank" rel="noopener noreferrer">Arrêté n° 157/PM du 2 novembre 2026 fixant les règles d’exploitation des systèmes d’aéronefs télépilotés à des fins civiles</a>, Cameroun, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/6ae69d7ff811f8602da725f5%3A006" target="_blank" rel="noopener noreferrer">Décret n° 2026-0092/PT-RM du 25 février 2026 relatif à la réglementation des drones civils et leurs accessoires</a>, Mali, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/69e5255f9e5373089fda65a5%3A012" target="_blank" rel="noopener noreferrer">Arrêté n° 0058/MT/CAB du 6 août 2019 portant approbation du RACI 3009</a>, Côte d’Ivoire, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/6ae3fa7d51b8753457584d6b" target="_blank" rel="noopener noreferrer">Loi n° 2024-29 du 15 juillet 2024 portant code de l’aviation civile et commerciale</a>, Bénin, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/6ae3c684437f5b0f40598264" target="_blank" rel="noopener noreferrer">Loi n° L/2018/048/AN du 15 mai 2018 portant amendement du code de l’aviation civile</a>, Guinée, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/6ae7f953f811f8602def2468%3A000" target="_blank" rel="noopener noreferrer">Loi n° 2015-010 du 24 novembre 2015 portant nouveau code pénal</a>, Togo, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/69c18d7686a3b493c88dc8bf" target="_blank" rel="noopener noreferrer">Acte uniforme révisé portant sur le droit commercial général</a>, OHADA, 15 décembre 2010, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/69fefbb7a29bf8919bc22af6" target="_blank" rel="noopener noreferrer">CCJA, arrêt n° 132/2021 du 24 juin 2021</a>, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/69e4fafd9e5373089fda6214%3A000" target="_blank" rel="noopener noreferrer">Loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel</a>, Côte d’Ivoire, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/6ae3c669437f5b0f4059822f" target="_blank" rel="noopener noreferrer">Loi n° L/2014/072/CNT du 10 janvier 2014 portant code du travail</a>, Guinée, base LegOmnia</li>
                <li><a href="https://app.beta.legomnia.com/document/69db5a759e5373089fda2483" target="_blank" rel="noopener noreferrer">Directive n° 02/19-UEAC-639-CM-33 du 22 mars 2019 harmonisant la protection des consommateurs au sein de la CEMAC</a>, CEMAC, base LegOmnia</li>
                <li><a href="https://eur-lex.europa.eu/eli/reg/2023/1230/oj" target="_blank" rel="noopener noreferrer">Règlement (UE) 2023/1230 du Parlement européen et du Conseil du 14 juin 2023 sur les machines</a>, Journal officiel de l’Union européenne, 29 juin 2023</li>
                <li><a href="https://treaties.un.org/doc/Publication/UNTS/Volume%2015/volume-15-II-102-French.pdf" target="_blank" rel="noopener noreferrer">Convention relative à l’aviation civile internationale</a>, Chicago, 7 décembre 1944, Recueil des traités des Nations unies</li>
                <li><a href="https://au.int/sites/default/files/documents/44004-doc-FR_Strategie_Continentale_sur_lIntelligence_Artificielle_3.pdf" target="_blank" rel="noopener noreferrer">Stratégie continentale sur l’intelligence artificielle</a>, Union africaine, juillet 2024</li>
                <li><a href="https://fr.allafrica.com/stories/202604190023.html" target="_blank" rel="noopener noreferrer">Communiqué de la 1339e réunion du CPS, « Intelligence artificielle : gouvernance, paix et sécurité »</a>, Union africaine, 16 avril 2026, texte publié par allAfrica</li>
                <li><a href="https://eucyberdirect.eu/blog/africa-s-cybersecurity-treaty-enters-into-force" target="_blank" rel="noopener noreferrer">Africa’s cybersecurity treaty enters into force</a>, EU Cyber Direct (Convention de Malabo)</li>
                <li><a href="https://docs-library.unoda.org/General_Assembly_First_Committee_-Seventy-Ninth_session_(2024)/78-241-Sierra_Leone-EN.pdf" target="_blank" rel="noopener noreferrer">Communiqué de Freetown du 18 avril 2024, reproduit dans la contribution officielle du gouvernement de Sierra Leone au rapport du Secrétaire général de l’ONU (résolution 78/241)</a>, Bureau des affaires de désarmement des Nations unies, 2024</li>
                <li><a href="https://www.jurist.org/news/2026/11/un-arms-conference-falls-short-of-treaty-mandate-on-autonomous-weapons-due-to-us-and-russia-opposition/" target="_blank" rel="noopener noreferrer">UN arms conference falls short of treaty mandate on autonomous weapons</a>, JURIST, 22 novembre 2026</li>
                <li><a href="https://www.kenyans.co.ke/news/130007-kenya-reviews-new-civil-aviation-rules-drone-operations-exemptions-and-appeals" target="_blank" rel="noopener noreferrer">Kenya Reviews New Civil Aviation Rules on Drone Operations, Exemptions and Appeals</a>, Kenyans.co.ke, 4 décembre 2026</li>
                <li><a href="https://peopleofinternet.com/articles/nigeria-s-new-drone-portal-digitises-an-approval-regime-that.html" target="_blank" rel="noopener noreferrer">Nigeria’s New Drone Portal Digitises an Approval Regime</a>, People of Internet, 20 juin 2026</li>
                <li><a href="https://africanpilot.africa/south-africas-drone-sector-waits-for-long-delayed-regulatory-changes/" target="_blank" rel="noopener noreferrer">South Africa’s Drone Sector Waits for Long-Delayed Regulatory Changes</a>, African Pilot, 10 août 2026</li>
                <li><a href="https://www.weforum.org/stories/2019/01/what-the-world-can-learn-from-rwandas-approach-to-drones/" target="_blank" rel="noopener noreferrer">What the world can learn from Rwanda’s approach to drones</a>, Forum économique mondial, janvier 2019</li>
                <li><a href="https://semafor.com/article/09/22/2026/zipline-inks-eight-year-cte-divoire-deal-to-expand-drone-delivery" target="_blank" rel="noopener noreferrer">Zipline inks Côte d’Ivoire deal to expand drone delivery</a>, Semafor, 22 septembre 2026</li>
                <li><a href="https://fr.allafrica.com/stories/202611220007.html" target="_blank" rel="noopener noreferrer">Zipline recrute un cadre d’Uber pour diriger son expansion sur le continent</a>, allAfrica, 21 novembre 2026</li>
                <li><a href="https://www.capmad.com/post/in-africa-drone-delivery-is-a-logistics-bet-rather-than-an-immediate-revolution" target="_blank" rel="noopener noreferrer">In Africa, drone delivery is a logistics bet rather than an immediate revolution</a>, Capmad, 15 septembre 2026</li>
                <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13051676/" target="_blank" rel="noopener noreferrer">From sky to sow: assessing the impact of drone-enabled semen delivery on pig fertility outcomes in rural Rwanda</a>, Frontiers in Veterinary Science, 23 mars 2026</li>
                <li><a href="https://su-plus.strathmore.edu/entities/publication/36ad28d9-c229-4749-b2c0-c539a3a3437b" target="_blank" rel="noopener noreferrer">Kenya’s Artificial Intelligence Bill, 2026</a>, Université de Strathmore, juin 2026</li>
                <li><a href="https://aipolicytracker.org/ai-regulation-africa" target="_blank" rel="noopener noreferrer">AI Regulation in Africa 2026: Country-by-Country Tracker</a>, AI Policy Tracker</li>
                <li><a href="https://africanarguments.org/2026/09/chinas-humanoid-robots-a-new-test-for-african-technology-sovereignty/" target="_blank" rel="noopener noreferrer">China’s Humanoid Robots: A New Test for African Technology Sovereignty</a>, African Arguments, 23 septembre 2026</li>
                <li><a href="https://telquel.ma/2026/02/06/tesla-presente-au-maroc-le-cybertruck-et-le-robot-humanoide-optimus_1974330" target="_blank" rel="noopener noreferrer">Tesla présente au Maroc le Cybertruck et le robot humanoïde Optimus</a>, TelQuel, 6 février 2026</li>
                <li><a href="https://innovtechafrica.cm/afrique-laudace-technologique-prend-forme-omeife-le-robot-humanoidepolyglotte-qui-redefinit-le-futur/" target="_blank" rel="noopener noreferrer">OmeiFe, le robot humanoïde polyglotte</a>, Innovatech Africa, 19 mars 2026</li>
                <li><a href="https://www.wearetech.africa/fr/fils/actualites/tech/robotique-medicale-en-afrique-un-marche-en-croissance-malgre-les-obstacles" target="_blank" rel="noopener noreferrer">Robotique médicale en Afrique : un marché en croissance malgré les obstacles</a>, We Are Tech, 27 février 2026</li>
                </ul>
            </>
        ),
    },
    {
        id: 5,
        slug: 'ohada-33-ans-histoire-defis-droit-des-affaires',
        html: (
            <>
                <p>
                    Au début des années 1990, l'investisseur qui s'intéressait à l'Afrique francophone découvrait un paysage juridique éclaté. Les textes hérités de l'époque coloniale coexistaient avec des législations nationales divergentes, souvent mal diffusées. Les juridictions, faute de moyens, rendaient des décisions parfois contradictoires. L'insécurité juridique et judiciaire était régulièrement citée comme l'un des premiers freins à l'investissement.
                </p>
                <p>
                    C'est à ce constat que répond l'OHADA. Son ambition tient en une idée simple et radicale : un même droit des affaires, appliqué de la même manière, de Dakar à Kinshasa.
                </p>
                <h2>
                    1993, Port-Louis : la naissance d'une ambition
                </h2>
                <p>
                    Le Traité relatif à l'harmonisation du droit des affaires en Afrique est signé le 17 octobre 1993 à Port-Louis, à l'île Maurice. Le projet avait été préparé lors de réunions à Libreville, en juillet 1993, puis amendé à Abidjan en septembre. Le Sénégal en est l'État dépositaire.
                </p>
                <p>
                    Quatorze États, unis par l'usage du français et pour la plupart par la zone franc, signent le texte fondateur. Le Sénégal ouvre le bal des ratifications dès juin 1994. Le Traité entre en vigueur le 18 septembre 1995 dans un premier groupe de sept pays : Sénégal, Centrafrique, Mali, Comores, Burkina Faso, Bénin et Niger. Les autres suivent au fil de leurs ratifications.
                </p>
                <p>
                    Son père spirituel, le juriste sénégalais Kéba Mbaye, résumait volontiers la philosophie du projet : l'OHADA a une origine africaine et sa raison d'être est économique. Le préambule du Traité le confirme. Il vise un droit des affaires « harmonisé, simple, moderne et adapté », appliqué avec diligence pour garantir la sécurité juridique et encourager l'investissement.
                </p>
                <p>
                    La méthode retenue est inédite. Plutôt que de rapprocher des lois nationales, les États acceptent de se doter de textes communs, directement applicables chez eux sans transposition : les Actes uniformes. Et pour en garantir une lecture identique partout, ils créent une juridiction supranationale, siégeant à Abidjan.
                </p>
                <h2>
                    Un espace qui s'élargit, de 14 à 17 États
                </h2>
                <p>
                    L'OHADA s'est voulue ouverte dès l'origine. L'article 53 du Traité permet l'adhésion de tout État membre de l'Union africaine, et même d'États tiers invités du commun accord des membres. Cette ouverture a rapidement dépassé la seule sphère francophone.
                </p>
                <div className="detail__table">
                <table>
                    <thead>
                        <tr><th>Date d'entrée en vigueur</th><th>État</th><th>Ce que cela change</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>18 septembre 1995</td><td>Sept premiers États</td><td>Naissance juridique de l'OHADA</td></tr>
                        <tr><td>20 février 1996</td><td>Guinée-Bissau</td><td>Premier État lusophone de l'organisation</td></tr>
                        <tr><td>5 avril 1998</td><td>Gabon</td><td>Entrée en vigueur en Afrique centrale</td></tr>
                        <tr><td>17 juillet 1999</td><td>Congo</td><td>Ratification achevée après plusieurs années</td></tr>
                        <tr><td>13 août 1999</td><td>Guinée équatoriale</td><td>Premier État hispanophone de l'organisation</td></tr>
                        <tr><td>21 novembre 2000</td><td>Guinée</td><td>L'espace se complète en Afrique de l'Ouest</td></tr>
                        <tr><td>12 septembre 2012</td><td>République démocratique du Congo</td><td>Le plus vaste pays de l'espace rejoint l'OHADA, qui atteint 17 États</td></tr>
                    </tbody>
                </table>
                </div>
                <p>
                    L'adhésion de la RDC est le tournant majeur de cette histoire. Avec elle, l'espace OHADA change d'échelle : il compte aujourd'hui plus de 275 millions d'habitants, selon l'UNIDA. Kinshasa a déposé son instrument d'adhésion le 13 juillet 2012, avec l'ambition affichée d'assainir son climat des affaires.
                </p>
                <p>
                    La dimension multilingue s'est imposée avec ces adhésions. Le français, l'anglais, l'espagnol et le portugais sont désormais les quatre langues de travail. Le Cameroun anglophone, la Guinée équatoriale et la Guinée-Bissau en ont fait une nécessité pratique.
                </p>
                <p>
                    Depuis 2012, aucune nouvelle adhésion n'est intervenue. Mais plusieurs pays, au premier rang desquels le Burundi et Madagascar, frappent aujourd'hui à la porte.
                </p>
                <h2>
                    Les Actes uniformes : l'architecture d'un droit commun
                </h2>
                <p>
                    Les Actes uniformes sont le cœur battant de l'OHADA. Adoptés par le Conseil des ministres de la Justice et des Finances, ils s'appliquent directement dans tous les États membres, sans loi de transposition. En 2026, onze Actes uniformes sont en vigueur.
                </p>
                <p>
                    <strong>La première génération (1997-2003) : poser les fondations.</strong> Le 17 avril 1997 sont adoptés les trois premiers textes : droit commercial général, sociétés commerciales et GIE, sûretés. Suivent en 1998 les procédures de recouvrement et voies d'exécution, ainsi que les procédures collectives. L'arbitrage arrive en 1999, la comptabilité en 2000, le transport de marchandises par route en 2003.
                </p>
                <p>
                    <strong>La deuxième génération (2010-2017) : moderniser.</strong> Après quinze ans de pratique, l'OHADA révise ses textes fondateurs :
                </p>
                <ul>
                    <li><strong>2010 :</strong> nouveaux Actes sur le droit commercial général, qui crée le statut de l'entreprenant pour accompagner la sortie de l'informel, et sur les sûretés, qui institue l'agent des sûretés. Un Acte sur les sociétés coopératives voit aussi le jour.</li>
                    <li><strong>2014 :</strong> le droit des sociétés est refondu et accueille la société par actions simplifiée (SAS), très attendue des investisseurs.</li>
                    <li><strong>2015 :</strong> les procédures collectives sont réformées, avec la conciliation, des procédures simplifiées pour les petites entreprises et un statut des mandataires judiciaires.</li>
                    <li><strong>2017 :</strong> l'année des grandes réformes. Le droit comptable devient l'AUDCIF, avec le SYSCOHADA révisé. L'Acte sur l'arbitrage et le Règlement d'arbitrage de la CCJA sont révisés, et un Acte uniforme sur la médiation est adopté le 23 novembre.</li>
                </ul>
                <p>
                    <strong>La troisième génération (depuis 2022) : élargir et consolider.</strong> Le 22 décembre 2022 à Niamey, un Acte uniforme sur le système comptable des entités à but non lucratif étend le droit OHADA au monde associatif. Le 17 octobre 2023 à Kinshasa, jour du trentième anniversaire, le Conseil des ministres adopte un nouvel Acte sur les procédures simplifiées de recouvrement et les voies d'exécution. Entré en vigueur le 16 février 2024, il refond un texte de 1998 au contentieux abondant.
                </p>
                <p>
                    Ce rythme illustre la philosophie de l'organisation : un droit vivant, évalué et corrigé à la lumière de la pratique. Les États de l'OHADA ont d'ailleurs souvent figuré parmi les réformateurs remarqués des classements internationaux du climat des affaires.
                </p>
                <h2>
                    La CCJA, clé de voûte du système
                </h2>
                <p>
                    Sans juge commun, un droit commun finit toujours par se fragmenter. La Cour commune de justice et d'arbitrage (CCJA), installée à Abidjan, est la réponse de l'OHADA à ce risque. L'UNIDA la présente comme l'unique expérience réussie de transfert de souveraineté judiciaire au monde.
                </p>
                <p>
                    Ses pouvoirs sont considérables. Elle juge en cassation les décisions rendues en dernier ressort par les juridictions nationales en application des Actes uniformes. Surtout, lorsqu'elle casse, elle évoque : elle tranche elle-même le fond du litige, sans renvoi devant un juge national. Elle rend aussi des avis consultatifs à la demande des États ou des juridictions, et administre un centre d'arbitrage.
                </p>
                <h3>
                    Des décisions qui ont fait le droit OHADA
                </h3>
                <p>
                    <strong>L'avis du 30 avril 2001 : la supranationalité affirmée.</strong> Saisie par la Côte d'Ivoire, la CCJA livre la lecture de référence de l'article 10 du Traité. Les Actes uniformes s'appliquent directement et priment sur le droit interne, antérieur comme postérieur. Sauf dérogation prévue par les Actes eux-mêmes, toute disposition nationale contraire est abrogée, et toute disposition future contraire interdite. Cet avis reste, vingt-cinq ans après, la pierre angulaire du système (CCJA, avis n° 1/2001/EP du 30 avril 2001).
                </p>
                <p>
                    <strong>L'avis du 16 février 2017 : le législateur national encadré.</strong> Interrogée sur la compatibilité de la loi ivoirienne n° 2015-903 du 30 décembre 2015 avec l'Acte uniforme sur les sociétés commerciales, la Cour pose une règle nette. Dans les matières couvertes par le droit OHADA, seules sont admises les dispositions nationales que les Actes uniformes autorisent. La logique unificatrice est réaffirmée, dans le prolongement des avis de 1999, 2001 et 2012 (CCJA, avis n° 002/2017 du 16 février 2017).
                </p>
                <p>
                    <strong>Le dialogue, parfois tendu, avec les cours suprêmes nationales.</strong> L'article 18 du Traité ouvre un recours en annulation lorsqu'une juridiction suprême nationale statue en méconnaissance de la compétence de la CCJA. La Cour a retenu sa compétence sur ce fondement à plusieurs reprises. Les doubles pourvois restent une réalité : dans une affaire guinéenne, une même décision avait été attaquée en 2007 devant la Cour de cassation de Guinée et devant la CCJA, qui a statué en 2015 puis en 2017 (CCJA, 1re ch., 27 avril 2017). Ces frictions rappellent que l'intégration judiciaire demande une vigilance constante.
                </p>
                <p>
                    <strong>Une jurisprudence au service des praticiens.</strong> Au fil des années, la Cour a forgé une jurisprudence abondante, notamment sur l'injonction de payer et les saisies. Elle juge par exemple de façon constante que le président de la juridiction est compétent pour les difficultés d'exécution, sur le fondement de l'article 49 de l'Acte uniforme sur les voies d'exécution. Ce contentieux du quotidien a directement nourri la réforme adoptée à Kinshasa en 2023.
                </p>
                <p>
                    Le défi principal de la CCJA reste son engorgement et ses délais. Le Conseil des ministres réuni à Lomé le 27 juillet 2026 a d'ailleurs procédé à l'élection de nouveaux juges pour renforcer la Cour (communiqué final de la 61e session).
                </p>
                <h2>
                    L'arbitrage OHADA : un pari réussi, des épreuves fondatrices
                </h2>
                <p>
                    L'arbitrage était l'une des promesses du Traité de Port-Louis. Pour rassurer les investisseurs, l'OHADA leur offre un mode de règlement des litiges rapide, confidentiel et exécutoire dans tout l'espace.
                </p>
                <p>
                    Le système repose sur deux piliers adoptés le 11 mars 1999. L'Acte uniforme relatif au droit de l'arbitrage constitue le droit commun de l'arbitrage dans les États membres. Le Règlement d'arbitrage de la CCJA organise un arbitrage institutionnel original. La Cour y joue un double rôle : elle administre les procédures, puis contrôle les sentences rendues sous son égide.
                </p>
                <p>
                    La réforme du 23 novembre 2017 a modernisé l'ensemble. Elle renforce la transparence, la célérité et l'efficacité des procédures, et accueille l'arbitrage fondé sur un traité d'investissement. Elle s'accompagne de l'Acte uniforme sur la médiation, qui dote l'espace d'un cadre commun pour le règlement amiable.
                </p>
                <h3>
                    L'affaire Getma contre Guinée : l'épreuve du feu
                </h3>
                <p>
                    C'est l'affaire qui a fait connaître la CCJA au monde de l'arbitrage international. Le litige oppose la société Getma International à la République de Guinée, à propos d'une concession portuaire à Conakry.
                </p>
                <ol>
                    <li>Après la résiliation par la Guinée, fin 2010, d'une concession de 25 ans sur le port de Conakry, Getma engage un arbitrage CCJA. Le tribunal lui accorde environ 39 millions d'euros, plus intérêts, par une sentence signée au printemps 2014.</li>
                    <li>Mais en cours de procédure, les arbitres avaient réclamé une augmentation de leurs honoraires au-delà du barème de la CCJA. La Cour avait refusé à plusieurs reprises, et le tribunal avait poursuivi en obtenant un complément d'une partie.</li>
                    <li>Le 19 novembre 2015, la CCJA annule la sentence à l'unanimité, pour violation de ses règles impératives sur les honoraires.</li>
                    <li>Getma tente alors de faire exécuter la sentence aux États-Unis. En juin 2016, un tribunal fédéral de Washington refuse.</li>
                    <li>En juillet 2017, la Cour d'appel fédérale du circuit de Washington confirme. Elle reconnaît la CCJA comme une autorité compétente au sens de la Convention de New York.</li>
                </ol>
                <p>
                    <strong>Une saga largement couverte.</strong> L'affaire a dépassé le cercle des spécialistes africains, jusqu'aux juridictions américaines, qui ont refusé l'exécution d'une sentence d'environ 42 millions de dollars. La saga a connu des prolongements devant la Cour de cassation française et dans un arbitrage parallèle devant le CIRDI.
                </p>
                <p>
                    La portée de cette saga est considérable. L'affaire a démontré que l'arbitrage CCJA n'est pas un arbitrage de seconde zone. Ses règles s'imposent aux arbitres eux-mêmes, et ses décisions sont respectées par les juridictions les plus exigeantes du monde.
                </p>
                <p>
                    Le chantier reste néanmoins ouvert. En 2023, le Conseil des ministres a demandé d'optimiser le centre d'arbitrage de la CCJA afin qu'il dégage davantage de ressources propres. Attirer les grands contentieux, encore souvent portés devant les places de Paris, Londres ou Genève, demeure un objectif stratégique.
                </p>
                <h2>
                    Les autres moments qui ont façonné l'OHADA
                </h2>
                <p>
                    <strong>Québec, 17 octobre 2008 : la refondation institutionnelle.</strong> Quinze ans jour pour jour après Port-Louis, le Traité est révisé au Canada. La réforme crée la Conférence des chefs d'État et de gouvernement, qui donne une impulsion politique au plus haut niveau. Elle rattache l'École régionale supérieure de la magistrature (ERSUMA), basée à Porto-Novo, au Secrétariat permanent. Elle confie l'adoption du budget au Conseil des ministres et consacre l'anglais, l'espagnol et le portugais comme langues de travail aux côtés du français.
                </p>
                <p>
                    <strong>L'ERSUMA et la formation des acteurs.</strong> Un droit commun suppose des juges, des avocats, des greffiers et des huissiers formés aux mêmes règles. L'ERSUMA forme et perfectionne ces professionnels, et conduit des recherches en droit des affaires. À l'échelle nationale, les Commissions nationales OHADA servent de relais pour l'élaboration et la diffusion des textes.
                </p>
                <p>
                    <strong>Une communauté vivante.</strong> Le droit OHADA est aussi porté par la société civile : clubs OHADA universitaires, associations professionnelles, revues spécialisées. Le Concours international Génies en herbe OHADA a tenu sa 17e édition à Lomé en septembre 2026, remportée par le Bénin pour la quatrième année consécutive.
                </p>
                <p>
                    <strong>Kinshasa, 17 octobre 2023 : un trentième anniversaire réformateur.</strong> Réuni dans la capitale congolaise, le Conseil des ministres adopte le nouvel Acte uniforme sur les voies d'exécution. Il demande aussi au Secrétariat permanent d'organiser l'examen des propositions d'amendement du Traité.
                </p>
                <p>
                    <strong>2025-2026 : l'heure de la gouvernance.</strong> Le 12 septembre 2025, le Conseil des ministres se dote d'un règlement codifiant son fonctionnement. Le 8 mai 2026 à Lomé, les ministres des Finances se réunissent en session spéciale, la première depuis dix-sept ans, pour traiter du financement durable de l'organisation. Le 27 juillet 2026, la 61e session du Conseil des ministres adopte un nouveau Règlement financier et une Charte d'audit interne, et élit de nouveaux juges à la CCJA. La présidence togolaise a rappelé à cette occasion que les réalisations des institutions dépassent largement la modicité de leurs moyens, et appelé les États à honorer leurs contributions.
                </p>
                <h2>
                    Les défis d'aujourd'hui, l'horizon numérique de demain
                </h2>
                <p>
                    À 33 ans, l'OHADA a gagné la bataille de la norme. Le défi qui s'ouvre est celui de l'effectivité : un droit commun n'a de valeur que s'il est connu, accessible et appliqué partout de la même façon.
                </p>
                <p>
                    Quatre chantiers dominent.
                </p>
                <ul>
                    <li><strong>Le financement.</strong> La soutenabilité financière des institutions est revenue au premier plan en 2026, preuve qu'une ambition commune exige des moyens communs.</li>
                    <li><strong>Les délais de justice.</strong> La CCJA comme les juridictions nationales doivent traiter un contentieux croissant, alors que la célérité est la première attente des entreprises.</li>
                    <li><strong>L'informel.</strong> Le statut de l'entreprenant a ouvert une voie, mais la formalisation des petites activités reste un chantier de long terme.</li>
                    <li><strong>L'accès au droit.</strong> Textes, jurisprudence de la CCJA et décisions nationales restent inégalement diffusés, et rarement dans les quatre langues de l'organisation. Le Secrétariat permanent s'est fixé l'objectif de traduire l'ensemble des Actes uniformes et, à terme, la jurisprudence de la CCJA.</li>
                </ul>
                <p>
                    <strong>L'élargissement, un chantier relancé.</strong> Après quatorze ans sans nouvelle adhésion, la question d'un 18e État membre est de nouveau d'actualité.
                </p>
                <p>
                    Le <strong>Burundi</strong> est le candidat le plus avancé. En mai 2024, le Secrétaire permanent de l'OHADA s'est rendu à Bujumbura pour encourager la démarche (ABP). Les 27 et 28 mai 2025, un atelier national réuni à Gitega a validé une étude de faisabilité commandée par le ministère de la Justice (Iwacu). En novembre 2025, un ouvrage collectif de quarante experts, <i>OHADA Burundi : perspectives stratégiques et convergences juridiques</i>, a été présenté à Paris. Un colloque organisé à Bujumbura en 2026 a conclu que la place du pays était à l'OHADA (Jimbere). La décision relève désormais de la volonté politique de Gitega.
                </p>
                <p>
                    <strong>Madagascar</strong> est régulièrement cité comme candidat naturel, en raison de la proximité de son droit des affaires avec le modèle OHADA. Le débat académique s'y structure, avec le lancement d'une collection d'ouvrages « Madagascar-OHADA » consacrée au droit comparé. Aucune procédure formelle d'adhésion n'a toutefois été engagée à ce jour.
                </p>
                <p>
                    Au-delà, l'enjeu est de séduire des États non francophones, notamment en Afrique de l'Est et australe. L'adhésion de la RDC, membre de la Communauté d'Afrique de l'Est, et la pratique des quatre langues de travail sont des atouts. Le modèle inspire aussi au-delà du continent, comme en témoigne le projet OHADAC d'harmonisation du droit des affaires dans la Caraïbe (VeilleMag).
                </p>
                <p>
                    Chaque adhésion pose les mêmes questions pratiques : former les magistrats et les avocats, adapter le droit national, traduire les textes et intégrer la jurisprudence. Autant de défis où l'accès numérique au droit OHADA peut faire gagner des années.
                </p>
                <h3>
                    Le numérique, nouvelle frontière de l'harmonisation
                </h3>
                <p>
                    L'OHADA a déjà engagé l'informatisation du Registre du commerce et du crédit mobilier, pour rendre l'information sur les entreprises et les sûretés accessible en temps réel. L'étape suivante concerne la donnée juridique elle-même : numériser les décisions, les structurer, les rendre interrogeables.
                </p>
                <p>
                    C'est ici que l'intelligence artificielle et les legaltech africaines ont un rôle à jouer, à l'image de <a href="https://www.legomnia.com">LegOmnia</a>, plateforme d'IA de recherche juridique dédiée à l'Afrique francophone, et de son produit <a href="https://www.legomnia.com/produits/omnia">Omnia</a>. Ces outils permettent de centraliser les textes et la jurisprudence de l'espace, d'y effectuer des recherches contextuelles en quelques secondes et d'analyser des documents juridiques. Ils peuvent surtout réduire le coût de l'information juridique, encore réservée à une minorité de professionnels.
                </p>
                <p>
                    Cette transition pose aussi des questions neuves. La publication massive de décisions de justice impose une anonymisation rigoureuse, pour protéger l'identité, la situation familiale ou le genre des justiciables, mais aussi les magistrats. Elle soulève enfin un enjeu de souveraineté numérique : les États doivent garder la maîtrise de leurs données judiciaires.
                </p>
                <p>
                    C'est le sens de l'initiative <a href="https://www.legomnia.com">LegOmnia</a>. Avec <a href="https://www.legomnia.com/produits/omnia">Omnia</a>, la plateforme centralise les données juridiques de 17 pays d'Afrique francophone et propose une recherche juridique alimentée par l'IA. Elle accompagne aussi les États dans la numérisation, l'anonymisation et la diffusion sécurisée de leurs décisions, au sein de bases souveraines et interopérables. L'objectif rejoint celui de Port-Louis : faire du droit des affaires un levier de confiance et de développement, accessible à tous.
                </p>
                <h2>
                    Conclusion : trente-trois ans, et l'essentiel devant soi
                </h2>
                <p>
                    En trente-trois ans, l'OHADA a accompli ce que beaucoup jugeaient impossible. Dix-sept États souverains partagent un même droit des affaires, interprété par une même Cour, dans quatre langues. Peu d'expériences d'intégration juridique dans le monde peuvent revendiquer un tel bilan.
                </p>
                <p>
                    Les défis n'en sont pas moins réels : financement, délais, diffusion du droit, élargissement. Mais l'histoire de l'OHADA est celle d'une organisation qui a toujours su se réformer. Après la génération de la norme puis celle de la modernisation, s'ouvre peut-être celle de l'accès : un droit OHADA numérique, ouvert et protecteur, à la portée de chaque entrepreneur et de chaque citoyen.
                </p>
                <p>
                    Port-Louis avait posé les fondations. Il appartient désormais aux institutions, aux praticiens et aux innovateurs africains d'écrire, ensemble, le prochain chapitre.
                </p>
                <h2>
                    Sources
                </h2>
                <ul>
                    <li>Avis CCJA n° 1/2001/EP du 30 avril 2001</li>
                    <li>CCJA, avis n° 002/2017 du 16 février 2017</li>
                    <li>Règlement du Conseil des ministres du 12 septembre 2025</li>
                    <li>Communiqué final de la 61e session du Conseil des ministres, OHADA.org</li>
                    <li>« Lomé au cœur de la relance de l'OHADA », ministère des Finances du Togo</li>
                    <li>Getma International v. Republic of Guinea, arrêt de la Cour d'appel du circuit de D.C., 7 juillet 2017</li>
                    <li>« Le Burundi s'apprête à rejoindre les 17 États membres de l'OHADA », ABP</li>
                    <li>« Le Burundi explore son adhésion à l'OHADA », Iwacu</li>
                    <li>« Adhésion à l'OHADA : le Burundi face à un choix stratégique », Jimbere</li>
                    <li>« OHADA : un modèle africain qui s'étend », VeilleMag</li>
                </ul>
            </>
        ),
    },
    {
        id: 1,
        slug: 'intellectual-property-and-data-protection',
        html: (
            <>
                <p>
                    The African digital ecosystem is experiencing unprecedented growth, raising crucial issues regarding intellectual property. Between accelerated technological innovation and evolving legal frameworks, the continent faces specific challenges that demand strategic responses.
                </p>
                <p>
                    Furthermore, analysis of CCJA reports, OAPI statistics, ARTCI decisions, and strategic documents from technology companies reveals a consistent pattern: when an organization seeks to digitize complex processes and make them accessible to hundreds of thousands of users, <strong>two major legal issues systematically arise</strong>. On one side, intellectual property; on the other, personal data protection.
                </p>
                <p>
                    Unfortunately, the majority of entrepreneurs perceive these two dimensions as secondary administrative constraints to be addressed later. <i>This perception constitutes a major strategic error</i>. These two legal frameworks represent, on the contrary, <strong>the most powerful instruments available to any organization handling databases in Africa.</strong>
                </p>
                <h2>
                    Intellectual Property: Strategic Protection of Intangible Assets
                </h2>
                <p>
                    When an organization develops a digital platform, it immediately generates a considerable quantity of intangible assets whose value may exceed that of physical infrastructure. Specifically, trade name, logo, and slogan constitute a trademark that must be filed with OAPI within the first months of activity. <a href="https://www.ohada.org/" target="_blank">https://www.ohada.org/</a>
                </p>
                <p>
                    OAPI system offers remarkable advantages: through a single filing, it provides protection in <strong>17 member states</strong> for a period of ten years renewable, with registration fees of approximately 360,000 FCFA since the 2022 tariff reduction.
                </p>
                <p>
                    However, the risk of not proceeding with this filing quickly is very real. Documented cases demonstrate that a competitor can anticipate and file a promising trade name, thus forcing the initial company to modify its identity at the most critical moment of its development, resulting in <strong>loss of reputation and tensions with investors.</strong>
                </p>
                <p>
                    <i>Morever, the database frequently constitutes 80% of the real value of a digital company</i>. In several OHADA member states, particularly in Côte d’Ivoire, Senegal, Burkina Faso, and Mali, jurisdictions are beginning to apply a <strong>sui generis database right</strong> inspired by European Directive 96/9/EC. Notably, this right protects the substantial investment devoted to obtaining, verifying, or presenting the content of a database, independent of any originality. Additionnally, the protection extends over fifteen years, renewable with each substantial update.
                </p>
                <p>
                    For platforms handling legal content, OHADA Uniform Acts, regulations, and judgments officially published by the CCJA belong to the public domain. However, doctrinal commentaries, specialized journals, private commercial databases, and paid contract templates remain protected by copyright for <strong>seventy years after the author’s death.</strong> African jurisdictions no longer hesitate to impose sanctions for infringement, parasitism, or unfair competition.
                </p>
                <h2>
                    Personal Data Protection: An Issue of Trust and Compliance
                </h2>
                <p>
                    Digital platforms handling personal information do not manage trivial data. When a user downloads a document or asks a question about a professional situation, they entrust information likely to reveal their family, financial, medical, or criminal situation. <i>These data are classified as sensitive in virtually all current African legislations</i>. A leak or negligence can result in <strong>irreparable reputational harm, heavy administrative sanctions, and definitive loss of trust.</strong>
                </p>
                <p>
                    Currently, in 2025, more than forty African countries have legislation on personal data protection, very largely inspired by the European GDPR. However, the effective application of these texts remains uneven. Morocco, Côte d’Ivoire, Senegal, Ghana, Mauritius, and Kenya have functional regulatory authorities that are beginning to impose <strong>significant sanctions that can reach 2% of global turnover.</strong>
                </p>
                <p>
                    Best practices are based on the principle of <strong>privacy by design</strong> : integrating data protection from the system’s design stage, not after commercial launch. This approach requires end-to-end encryption of communications, anonymization when technically possible, minimization of collected data, and obtaining clear and granular user consent.
                </p>
                <h2>
                    Compliance as a Competitive Advantage
                </h2>
                <p>
                    In Africa, in 2025, <i>simultaneous compliance regarding intellectual property and data protection represents the most powerful commercial argument available to a digital organization</i>. When a company can publicly display its OAPI registration number, specify that its data is hosted in a state with an effective regulatory authority, and demonstrate the legal protection of its database, it no longer needs to detail its technical functionalities at length.
                </p>
                <p>
                    <strong>Furthermore, compliance creates a barrier to entry that competitors cannot quickly overcome.</strong> A trademark filing, a protected database, a defensive patent on an algorithm require months, even years. This incompressible delay constitutes a strategic moat: <i>a sustainable and difficult-to-replicate competitive advantage</i>.
                </p>
                <h2>
                    Lessons from Observed Failures
                </h2>
                <p>
                    Unfortunatelly, the analysis of African technology company failures between 2021 and 2024 reveals valuable lessons. According to a study published in The Better Africa report, <strong>54.20% of African startups created between 2010 and 2018 ceased operations.</strong> The highest closure rates were observed in Ethiopia (75%), Rwanda (75%), and Ghana (73.91%).
                </p>
                <p>
                    Virtually all disappeared companies had a promising idea, quality technical interfaces, and, for some, hundreds of thousands of users. <i>Their common point: the absence of serious protection of their trademark and data</i>. An infringement, a data leak, a copy made by a better legally structured competitor, and everything collapses.
                </p>
                <h2>
                    Practical Recommendations
                </h2>
                <p>
                    Therefore, if you are developing a digital enterprise project, proceed in the following order : <br/>
                    <strong>- First step :</strong> File your trademark. Register your trade name, logo, and key patents with OAPI.<br/>
                    <strong>- Second step :</strong> Secure your data. Implement computer security measures compliant with regulatory requirements.<br/>
                    <strong>- Third step :</strong> Protect your foundation. Identify your first passionate users, structure your founding team, and ensure solid financial health.<br/>
                    <strong>- Fourth step :</strong> Accelerate. Pursue massive fundraising, large-scale recruitment, and aggressive marketing campaigns.
                </p>
                <p>
                    <i>This sequence is crucial</i>. Accelerating on fragile foundations constitutes the most efficient way to quickly lose considerable capital.
                </p>
                <h2>
                    Conclusion
                </h2>
                <p>
                    In conclusion, intellectual property and personal data protection do not constitute obstacles to the African digital revolution. <strong>They are, on the contrary, its indispensable foundations.</strong> It is through them that African digital organizations will cease to be mere ephemeral applications to become true institutions of trust, anchored in durability.
                </p>
                <p>
                    <em>The legal and digital Africa of tomorrow will not be built despite regulatory rigor. It will be built thanks to the rigor imposed from day one.</em>
                </p>
                <p>
                    At LegOmnia, we have witnessed firsthand how organizations that prioritize legal compliance from their inception create sustainable competitive advantages. Our experience in building Africa’s first AI-powered legal research platform has confirmed that <strong>intellectual property protection and data security are not administrative burdens, but strategic assets</strong> that enable long-term success in the African digital ecosystem.
                </p>
                <hr/>
                <p>
                    <i>This analysis reflects insights gathered from our work supporting digital transformation across francophone Africa, building on research conducted by Marcy Foucard, student at HEAD Paris, business, compliance & IP law</i> and trainee at LegOmnia.
                </p>
            </>
        )
    },
    {
        id: 2,
        slug: 'quand-l-intelligence-artificielle-met-le-droit-au-service-du-developpement-durable-en-afrique-francophone',
        // version anglaise (affichée sur le site /en)
        htmlEn: (
            <>
                <p>
                    A silent injustice has run through French-speaking Africa for decades: access to law. Not law as an ideal, but law in its everyday reality — court decisions, applicable texts, the case law that determines the rights of citizens, businesses and families.<br/>
                    This information exists. But it is buried in paper archives, scattered across courts that do not communicate with one another, and out of reach for most people.
                </p>
                <p>
                    This is precisely the challenge LegOmnia has set out to solve.
                </p>
                <h2>
                    An AI platform serving a sovereign legal infrastructure
                </h2>
                <p>
                    LegOmnia is an AI-powered SaaS legal research platform covering 17 French-speaking African countries. It aggregates legal data from the OHADA, WAEMU, ECOWAS, CEMAC and African Union regional frameworks and makes it accessible through a contextual search engine, an interactive legal chatbot and automated document analysis tools.
                </p>
                <p>
                    But LegOmnia does not only serve legal professionals. The platform also supports African states in digitizing, anonymizing and securely publishing their court decisions, enabling them to build sovereign, structured and interoperable legal databases over which they retain full control.
                </p>
                <p>
                    This dual approach — commercial on one side, institutional on the other — is no accident. It reflects a deep conviction: the digital transformation of law cannot be left to market forces alone. It must be driven by states and designed in the interest of all citizens.
                </p>
                <h2>
                    SDG 16: Peace, justice and strong institutions — the heart of our mission
                </h2>
                <p>
                    Sustainable Development Goal 16 calls for promoting peaceful and inclusive societies, providing access to justice for all, and building effective, accountable and transparent institutions at all levels.<br/>
                    LegOmnia embodies this goal in every one of its features.
                </p>
                <p>
                    When a Court of Appeal decision remains locked away in an inaccessible court registry, it does not contribute to building the rule of law: it weakens it. By making case law accessible, verifiable and analyzable, LegOmnia strengthens judicial transparency, reduces arbitrariness and creates the conditions for more predictable and fairer justice.<br/>
                    For governments, it is also a tool against corruption: when decisions are public and searchable, abuses become harder to conceal.
                </p>
                <h2>
                    SDG 9: Innovation and resilient infrastructure
                </h2>
                <p>
                    To this end, LegOmnia deploys a range of cutting-edge technologies: natural language processing (NLP), large language models (LLMs), named entity recognition (NER) for anonymization, optical character recognition (OCR) for digitizing paper archives, and interoperable cloud architectures.<br/>
                    These technologies are not an end in themselves: they serve a sustainable public infrastructure over which African states are sovereign.
                </p>
                <h2>
                    SDG 10: Reduced inequalities
                </h2>
                <p>
                    Asymmetry of legal information is one of the deepest forms of inequality. A large international law firm has the resources to access the legal information it needs. A small entrepreneur in Burkina Faso, a craftsman in Cameroon, a law student in Lomé: they do not.
                </p>
                <p>
                    LegOmnia structurally narrows this gap. Thanks to a subscription model priced by profile — individual, law firm, company, university — and an interface that works in natural language, the platform democratizes access to a resource that nonetheless determines everyone's rights and opportunities.
                </p>
                <h2>
                    SDG 5: Gender equality
                </h2>
                <p>
                    This goal may be the least obvious at first glance, but it is one of the most concrete in our approach.
                </p>
                <p>
                    Court decisions contain sensitive data: names, gender, family situation, address, community affiliation. Publishing them without anonymization primarily exposes women — in cases of domestic violence, divorce or inheritance — to real risks of stigmatization, discrimination and even danger.<br/>
                    LegOmnia integrates enhanced anonymization technology that systematically protects this data before any publication or sharing.
                </p>
                <p>
                    By making open justice possible without sacrificing the protection of vulnerable people, LegOmnia reconciles two values too often set against each other: transparency and safety.
                </p>
                <h2>
                    SDG 17: Partnerships for the goals
                </h2>
                <p>
                    <img src={Art2Illus1} alt="LegOmnia illustration" loading="lazy"/>
                    No transformation of this scale can be achieved alone. LegOmnia is designed as a multi-stakeholder partnership tool: African governments, international donors (World Bank, UNDP, AfDB, European Union), regional organizations, universities and the private sector.
                </p>
                <p>
                    Our B2G institutional partnership model makes it possible to roll out large-scale national digitization programs while guaranteeing states' sovereignty over their data. This is the condition for development that truly belongs to those it is meant to serve.
                </p>
                <h2>
                    A vision: making law a public good accessible to all
                </h2>
                <p>
                    Beyond indicators and targets, LegOmnia carries a simple but ambitious vision: law must be a public good. Not a privilege reserved for those who can afford the right law firms or the right databases. Not an opacity maintained at the expense of the most vulnerable citizens.
                </p>
                <p>
                    Artificial intelligence now gives us the tools to make this vision a reality at an unprecedented scale and speed. We still have to choose to put them at the service of the common good — and that is the choice LegOmnia has made from day one.
                </p>
                <hr/>
                <p>
                    <i>LegOmnia is available to discuss the collaboration arrangements needed to implement national or regional digital transformation programs.</i><br/>
                    Contact: <a href="mailto:contact@legomnia.com">contact@legomnia.com</a>
                </p>
            </>
        ),
        html: (
            <>
                <p>
                    Il existe une injustice silencieuse qui traverse l’Afrique francophone depuis des décennies : l’accès au droit. Non pas le droit en tant qu’idéal, mais le droit dans sa réalité quotidienne, les décisions de justice, les textes applicables, la jurisprudence qui détermine les droits des citoyens, des entreprises, des familles.<br/>
                    Cette information existe. Mais elle est enfouie dans des archives papier, éparpillée entre des juridictions qui ne communiquent pas, inaccessible au plus grand nombre.
                </p>
                <p>
                    C’est précisément ce défi que LegOmnia s’est donné pour mission de résoudre.
                </p>
                <h2>
                    Une plateforme IA au service d’une infrastructure juridique souveraine
                </h2>
                <p>
                    LegOmnia est une plateforme SaaS de recherche juridique alimentée par l’intelligence artificielle, couvrant 17 pays d’Afrique francophone. Elle agrège les données juridiques issues des cadres régionaux OHADA, UEMOA, CEDEAO, CEMAC et Union Africaine, et les rend accessibles à travers un moteur de recherche contextuel, un chatbot juridique interactif et des outils d’analyse automatisée de documents.
                </p>
                <p>
                    Mais LegOmnia ne se limite pas à servir les professionnels du droit. La plateforme accompagne simultanément les États africains dans la numérisation, l’anonymisation et la diffusion sécurisée de leurs décisions de justice leur permettant de bâtir des bases de données juridiques souveraines, structurées et interopérables, dont ils gardent l’entière maîtrise.
                </p>
                <p>
                    Cette double approche : commerciale d’un côté, institutionnelle de l’autre, n’est pas un hasard. Elle traduit une conviction profonde : la transformation numérique du droit ne peut pas être laissée aux seules forces du marché. Elle doit être portée par les États et conçue dans l’intérêt de tous les citoyens.
                </p>
                <h2>
                    ODD 16 : Justice, paix et institutions efficaces, le cœur de notre mission
                </h2>
                <p>
                    L’Objectif de Développement Durable 16 appelle à promouvoir des sociétés pacifiques et inclusives, à garantir l’accès de tous à la justice, et à bâtir des institutions efficaces, responsables et transparentes à tous les niveaux.<br/>
                    LegOmnia incarne cet objectif dans chacune de ses fonctionnalités.
                </p>
                <p>
                    Quand une décision de Cour d’appel reste enfermée dans un greffe inaccessible, elle ne contribue pas à la construction de l’État de droit : elle l’affaiblit. En rendant la jurisprudence accessible, vérifiable et analysable, LegOmnia renforce la transparence judiciaire, réduit l’arbitraire, et crée les conditions d’une justice plus prévisible et plus équitable.<br/>
                    Pour les gouvernements, c’est aussi un outil de lutte contre la corruption : quand les décisions sont publiques et consultables, les dérives deviennent plus difficiles à dissimuler.
                </p>
                <h2>
                    ODD 9 : Innovation et infrastructure résiliente
                </h2>
                <p>
                    LegOmnia déploie pour cela un ensemble de technologies de pointe : traitement automatique du langage naturel (NLP), grands modèles de langage (LLM), reconnaissance d’entités nommées (NER) pour l’anonymisation, reconnaissance optique de caractères (OCR) pour la numérisation des archives papier, et architectures cloud interopérables.<br/>
                    Ces technologies ne sont pas une fin en elles-mêmes : elles sont au service d’une infrastructure publique durable, dont les États africains sont les souverains.
                </p>
                <h2>
                    ODD 10 : Réduction des inégalités
                </h2>
                <p>
                    L’asymétrie d’information juridique est l’une des formes les plus profondes d’inégalité. Un grand cabinet international dispose des ressources pour accéder à l’information juridique dont il a besoin. Un petit entrepreneur au Burkina Faso, un artisan au Cameroun, un étudiant en droit à Lomé : non.
                </p>
                <p>
                    LegOmnia réduit structurellement cet écart. Grâce à un modèle d’abonnement tarifé selon les profils : individuel, cabinet, entreprise, université et à une interface accessible en langage naturel, la plateforme démocratise l’accès à une ressource qui détermine pourtant les droits et les chances de chacun.
                </p>
                <h2>
                    ODD 5 : Égalité entre les sexes
                </h2>
                <p>
                    Cet objectif est peut-être le moins évident à première vue, mais il est l’un des plus concrets dans notre approche.
                </p>
                <p>
                    Les décisions judiciaires contiennent des données sensibles : noms, genre, situation familiale, adresse, appartenance communautaire. Leur diffusion non anonymisée expose en priorité les femmes dans des affaires de violence conjugale, de divorce, de succession à des risques réels de stigmatisation, de discrimination, voire de danger.<br/>
                    LegOmnia intègre une technologie d’anonymisation renforcée qui protège systématiquement ces données avant toute publication ou partage.
                </p>
                <p>
                    En rendant possible une justice ouverte sans sacrifier la protection des personnes vulnérables, LegOmnia réconcilie deux valeurs trop souvent opposées : la transparence et la sécurité.
                </p>
                <h2>
                    ODD 17 : Partenariats pour la réalisation des objectifs
                </h2>
                <p>
                    <img src={Art2Illus1} alt="Illustration LegOmnia" loading="lazy"/>
                    Aucune transformation de cette ampleur ne peut se faire seule. LegOmnia est conçu comme un outil de partenariat multi-acteurs : gouvernements africains, bailleurs de fonds internationaux (Banque Mondiale, PNUD, BAD, Union Européenne), organisations régionales, universités, secteur privé.
                </p>
                <p>
                    Notre modèle B2G partenariats institutionnels permet de déployer des programmes nationaux de digitalisation à grande échelle, tout en garantissant la souveraineté des États sur leurs données. C’est la condition d’un développement qui appartient vraiment à ceux qu’il est censé servir.
                </p>
                <h2>
                    Une vision : faire du droit un bien public accessible à tous
                </h2>
                <p>
                    Au-delà des indicateurs et des objectifs, LegOmnia porte une vision simple mais ambitieuse : le droit doit être un bien public. Pas un privilège réservé à ceux qui peuvent se payer les bons cabinets ou les bonnes bases de données. Pas une opacité entretenue au détriment des citoyens les plus vulnérables.
                </p>
                <p>
                    L’intelligence artificielle nous donne aujourd’hui les outils pour concrétiser cette vision à une échelle et une vitesse inédites. Encore faut-il choisir de les mettre au service du bien commun, c’est le choix que LegOmnia a fait depuis le premier jour.
                </p>
                <hr/>
                <p>
                    <i>LegOmnia se tient à disposition pour étudier les modalités de collaboration nécessaires à la mise en œuvre de programmes nationaux ou régionaux de transformation digitale.</i><br/>
                    Contact : <a href="mailto:contact@legomnia.com">contact@legomnia.com</a>
                </p>
            </>
        )
    },
    {
        id: 3,
        slug: 'gestion-electronique-des-documents',
        // version anglaise (affichée sur le site /en)
        htmlEn: (
            <>
                <h2>Introduction</h2>
                <p>
                    In a world where the volume of data keeps growing, Electronic Document Management (EDM) has become a strategic pillar for companies and public administrations. It refers to all the techniques, tools and processes used to manage the complete life cycle of a digital document: from its creation to its archiving, including its distribution, retrieval and controlled destruction.
                </p>
                <p>
                    Faced with the explosion of document flows, EDM is no longer a simple IT tool but a genuine lever for organizational performance, regulatory compliance and digital transformation.
                </p>
                <h2>
                    What is EDM?
                </h2>
                <p>
                    EDM (known in French as GED – Gestion Électronique des Documents) covers all the technologies used to digitize, classify, store, search and share documents within an organization. It applies both to born-digital documents (emails, Office files, PDFs) and to physical documents digitized with a scanner.
                </p>
                <h3>
                    The core components
                </h3>
                <p>
                    <img src={Art3Illus1} alt="LegOmnia illustration" loading="lazy"/>
                    - <strong>Capture and digitization: </strong>turning paper documents into usable digital files.<br/>
                    - <strong>Indexing: </strong>assigning metadata (date, author, type, keywords) to make documents easier to find.<br/>
                    - <strong>Secure storage: </strong>keeping documents in centralized repositories or in the cloud.<br/>
                    - <strong>Search and retrieval: </strong>fast, targeted access by keyword, filter or full-text search.<br/>
                    - <strong>Access rights management: </strong>granular control of permissions according to user profiles.<br/>
                    - <strong>Document workflow: </strong>automation of approval and signature circuits.<br/>
                    - <strong>Archiving and traceability: </strong>legal retention and a complete audit trail.
                </p>
                <p>
                    <strong><i>To learn more about our EDM solution, contact: <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></i></strong>
                </p>
                <h2>
                    The benefits of EDM
                </h2>
                <h3>
                    Productivity gains
                </h3>
                <p>
                    Searching for documents accounts on average for 30 to 40% of an employee's working time. With EDM, this time is cut dramatically: a document is found in seconds with a simple query. Approval circuits are automated, duplicates disappear and collaboration becomes smoother, even remotely.
                </p>
                <h3>
                    Cost reduction
                </h3>
                <p>
                    Going paperless drastically reduces the costs of printing, physical storage, postage and paper archive management. According to several studies, a company saves on average several thousand euros per employee per year by adopting an effective EDM solution.
                </p>
                <h3>
                    Security and regulatory compliance
                </h3>
                <p>
                    Companies are subject to numerous legal obligations regarding document retention (GDPR, commercial code, tax obligations, etc.). EDM guarantees the integrity of documents, the traceability of access and changes, and compliance with legal retention periods. Inspections and audits therefore become simpler and more reliable.
                </p>
                <h3>
                    Business continuity and resilience
                </h3>
                <p>
                    In the event of a disaster (fire, flood, theft), documents that have been digitized and backed up in the cloud remain accessible. Disaster recovery plans (DRPs) increasingly rely on robust EDM solutions to ensure business continuity.
                </p>
                <h2>
                    How does an EDM system work?
                </h2>
                <h3>
                    The document life cycle
                </h3>
                <p>
                    Every document goes through several stages in an EDM system:<br/>
                    - <strong>Creation or capture: </strong>direct entry, scanning, import from email or a business application.<br/>
                    - <strong>Classification: </strong>filing in a logical folder structure and indexing with metadata.<br/>
                    - <strong>Distribution and collaboration: </strong>secure sharing, co-editing, comments and version management.<br/>
                    - <strong>Approval: </strong>electronic signature and approval workflow.<br/>
                    - <strong>Archiving: </strong>transfer to an archive space with timestamping and sealing.<br/>
                    - <strong>Destruction: </strong>secure deletion at the end of the legal retention period.<br/>
                </p>
                <h3>
                    OCR and artificial intelligence
                </h3>
                <p>
                    Modern solutions include Optical Character Recognition (OCR) to make scanned documents searchable and indexable. Artificial intelligence goes even further, enabling automatic document classification, smart data extraction (invoices, contracts) and the detection of anomalies or duplicates.
                </p>
                <h2>
                    The main EDM solutions on the market
                </h2>
                <p>
                    The EDM market is rich and varied, with solutions suited to organizations of all sizes:<br/>
                    - <strong>Microsoft SharePoint: </strong>Microsoft's collaborative platform, widely used in large companies.<br/>
                    - <strong>Alfresco: </strong>a robust open-source solution suited to complex environments.<br/>
                    - <strong>M-Files: </strong>an innovative solution based on metadata rather than folders.<br/>
                    - <strong>DocuWare: </strong>a cloud solution recognized for invoice and HR management.<br/>
                    - <strong>Zeendoc: </strong>a 100% cloud French solution popular with SMEs.<br/>
                    - <strong>Nuxeo: </strong>an API-oriented enterprise content management platform.<br/>
                </p>
                <h2>
                    Implementing EDM: the key steps
                </h2>
                <p>
                    Deploying an EDM solution is a structuring project that requires a methodical approach. Here are the main steps to follow to ensure the project's success:
                </p>
                <h3>
                    1. Audit and requirements gathering
                </h3>
                <p>
                    First and foremost, it is essential to map existing document flows, identify pain points and precisely define the expected objectives (time savings, compliance, collaboration, etc.). This audit involves business departments, the IT department and senior management.
                </p>
                <h3>
                    2. Choosing the solution
                </h3>
                <p>
                    The choice of solution must take into account the size of the organization, the integrations required with existing systems (ERP, CRM, email), the deployment model (on-premise, cloud, hybrid) and the available budget.
                </p>
                <h3>
                    3. Filing plan and document repository
                </h3>
                <p>
                    Creating a consistent filing plan is a critical and often underestimated step. Poor classification leads to an unusable EDM system. Document categories, associated metadata, naming rules and retention periods all need to be defined.
                </p>
                <h3>
                    4. Migration and configuration
                </h3>
                <p>
                    Migrating existing documents to the new solution must be carefully planned. Access rights, workflows and retention rules are configured in collaboration with business teams.
                </p>
                <h3>
                    5. Training and change management
                </h3>
                <p>
                    User adoption is the decisive success factor in an EDM project. Training tailored to each profile, the appointment of internal champions and regular communication are essential to overcome resistance to change.
                </p>
                <h2>
                    Current challenges and issues
                </h2>
                <h3>
                    Cybersecurity
                </h3>
                <p>
                    EDM systems concentrate sensitive data and are prime targets for cyberattacks. Data encryption, multi-factor authentication (MFA) and regular backups are essential measures to protect the organization's document assets.
                </p>
                <h3>
                    Interoperability
                </h3>
                <p>
                    <img src={Art3Illus2} alt="LegOmnia illustration" loading="lazy"/>
                    Effective EDM must integrate seamlessly with the entire information system: ERP, CRM, email and collaboration tools. Architectures based on standardized APIs (REST, CMIS) make these interconnections easier and ensure a smooth user experience.
                </p>
                <h3>
                    Artificial intelligence and automation
                </h3>
                <p>
                    Integrating AI into EDM solutions opens up new possibilities: automatic recognition of document types, structured data extraction, filing suggestions, and detection of contracts due for renewal or non-compliant documents. These features turn EDM into a genuine smart assistant for business teams.
                </p>
                <h2>
                    Conclusion
                </h2>
                <p>
                    Electronic Document Management is much more than a simple digital filing tool. It is a strategic infrastructure at the heart of organizations' digital transformation. By streamlining document flows, ensuring regulatory compliance and freeing employees from low-value tasks, EDM directly contributes to a company's competitiveness and agility.
                </p>
                <p>
                    At a time when remote work, regulatory dematerialization and remote collaboration have become the norm, investing in an effective EDM solution is no longer optional but a strategic necessity for any organization that wants to remain efficient, secure and compliant with the demands of the digital world.
                </p>
            </>
        ),
        html: (
            <>
                <h2>Introduction</h2>
                <p>
                    Dans un monde où le volume de données ne cesse de croître, la Gestion Électronique des Documents (GED) s’est imposée comme un pilier stratégique pour les entreprises et les administrations. Elle désigne l’ensemble des techniques, outils et processus permettant de gérer le cycle de vie complet d’un document numérique : de sa création à son archivage, en passant par sa diffusion, sa recherche et sa destruction contrôlée.
                </p>
                <p>
                    Face à l’explosion des flux documentaires, la GED n’est plus un simple outil informatique, mais un véritable levier de performance organisationnelle, de conformité réglementaire et de transformation digitale.
                </p>
                <h2>
                    Qu’est-ce que la GED ?
                </h2>
                <p>
                    La GED (ou EDM en anglais – Electronic Document Management) englobe toutes les technologies permettant de numériser, classer, stocker, rechercher et partager des documents au sein d’une organisation. Elle couvre aussi bien les documents nativement numériques (emails, fichiers Office, PDF) que les documents physiques numérisés via scanner.
                </p>
                <h3>
                    Les composantes fondamentales
                </h3>
                <p>
                    <img src={Art3Illus1} alt="Illustration LegOmnia" loading="lazy"/>
                    - <strong>Capture et numérisation : </strong>transformation des documents papier en fichiers numériques exploitables.<br/>
                    - <strong>Indexation : </strong>attribution de métadonnées (date, auteur, type, mots-clés) pour faciliter la recherche.<br/>
                    - <strong>Stockage sécurisé : </strong>conservation des documents dans des référentiels centralisés ou dans le cloud.<br/>
                    - <strong>Recherche et consultation : </strong>accès rapide et ciblé par mots-clés, filtres ou recherche plein texte.<br/>
                    - <strong>Gestion des droits d’accès : </strong>contrôle granulaire des permissions selon les profils utilisateurs.<br/>
                    - <strong>Workflow documentaire : </strong>automatisation des circuits de validation et de signatures.<br/>
                    - <strong>Archivage et traçabilité : </strong>conservation légale et piste d’audit complète.
                </p>
                <p>
                    <strong><i>Pour en savoir plus sur notre solution de GED, contactez : <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></i></strong>
                </p>
                <h2>
                    Les avantages de la GED
                </h2>
                <h3>
                    Gains de productivité
                </h3>
                <p>
                    La recherche documentaire représente en moyenne 30 à 40 % du temps de travail d’un collaborateur. Grâce à la GED, ce temps est considérablement réduit : un document est retrouvé en quelques secondes via une simple requête. Les circuits de validation s’automatisent, les doublons disparaissent et la collaboration est fluidifiée, même à distance.
                </p>
                <h3>
                    Réduction des coûts
                </h3>
                <p>
                    La dématérialisation réduit drastiquement les coûts liés à l’impression, au stockage physique, à l’envoi postal et à la gestion des archives papier. Selon plusieurs études, une entreprise économise en moyenne plusieurs milliers d’euros par an et par collaborateur en adoptant une solution GED performante.
                </p>
                <h3>
                    Sécurité et conformité réglementaire
                </h3>
                <p>
                    Les entreprises sont soumises à de nombreuses obligations légales en matière de conservation documentaire (RGPD, Code du commerce, obligations fiscales…). La GED garantit l’intégrité des documents, la traçabilité des accès et modifications, ainsi que le respect des durées légales de conservation. Les contrôles et audits deviennent ainsi plus simples et plus fiables.
                </p>
                <h3>
                    Continuité d’activité et résilience
                </h3>
                <p>
                    En cas de sinistre (incendie, inondation, vol), les documents dématérialisés et sauvegardés dans le cloud restent accessibles. Les plans de reprise d’activité (PRA) s’appuient de plus en plus sur des solutions GED robustes pour garantir la continuité des opérations.
                </p>
                <h2>
                    Comment fonctionne un système GED ?
                </h2>
                <h3>
                    Le cycle de vie du document
                </h3>
                <p>
                    Tout document passe par plusieurs étapes dans un système GED :<br/>
                    - <strong>Création ou capture : </strong>saisie directe, numérisation, import depuis une messagerie ou une application métier.<br/>
                    - <strong>Classification : </strong>rangement dans une arborescence logique et indexation par métadonnées.<br/>
                    - <strong>Diffusion et collaboration : </strong>partage sécurisé, co-édition, commentaires et gestion de versions.<br/>
                    - <strong>Validation : </strong>workflow de signature électronique et approbation.<br/>
                    - <strong>Archivage : </strong>transfert vers un espace d’archivage avec horodatage et scellement.<br/>
                    - <strong>Destruction : </strong>suppression sécurisée à l’issue de la durée légale de conservation.<br/>
                </p>
                <h3>      
                    OCR et intelligence artificielle
                </h3>
                <p>
                    Les solutions modernes intègrent la Reconnaissance Optique de Caractères (OCR) pour rendre les documents numérisés consultables et indexables. L’Intelligence Artificielle va encore plus loin en permettant la classification automatique des documents, l’extraction intelligente de données (factures, contrats) et la détection d’anomalies ou de doublons.
                </p>
                <h2>      
                    Les principales solutions GED du marché
                </h2>
                <p>
                    Le marché de la GED est riche et varié, avec des solutions adaptées à toutes les tailles d’organisations :<br/>
                    - <strong>Microsoft SharePoint : </strong>plateforme collaborative de Microsoft, très répandue dans les grandes entreprises.<br/>
                    - <strong>Alfresco : </strong>solution open source robuste, adaptée aux environnements complexes.<br/>
                    - <strong>M-Files : </strong>solution innovante basée sur les métadonnées plutôt que sur les dossiers.<br/>
                    - <strong>DocuWare : </strong>solution cloud reconnue pour la gestion de la facturation et des RH.<br/>
                    - <strong>Zeendoc : </strong>solution française 100 % cloud, appréciée des PME.<br/>
                    - <strong>Nuxeo : </strong>plateforme de gestion de contenu d’entreprise orientée API.<br/>
                </p>
                <h2>
                    Mettre en place une GED : les étapes clés
                </h2>
                <p>
                    Déployer une solution GED est un projet structurant qui nécessite une approche méthodique. Voici les principales étapes à respecter pour garantir le succès du projet :
                </p>
                <h3>
                    1. Audit et expression des besoins
                </h3>
                <p>
                    Avant toute chose, il est indispensable de cartographier les flux documentaires existants, d’identifier les points de friction et de définir précisément les objectifs attendus (gain de temps, conformité, collaboration…). Cet audit implique les directions métiers, la DSI et la direction générale.
                </p>
                <h3> 
                    2. Choix de la solution
                </h3>
                <p>
                    Le choix de la solution doit tenir compte de la taille de l’organisation, des intégrations nécessaires avec les systèmes existants (ERP, CRM, messagerie), du modèle de déploiement (on-premise, cloud, hybride) et du budget disponible.
                </p>
                <h3> 
                    3. Plan de classement et référentiel documentaire
                </h3>
                <p>
                    La création d’un plan de classement cohérent est une étape critique souvent sous-estimée. Un mauvais classement conduit à une GED inutilisable. Il convient de définir les catégories de documents, les métadonnées associées, les règles de nommage et les durées de conservation.
                </p>
                <h3> 
                    4. Migration et paramétrage
                </h3>
                <p>
                    La migration des documents existants vers la nouvelle solution doit être planifiée avec soin. Le paramétrage des droits d’accès, des workflows et des règles de rétention est réalisé en collaboration avec les équipes métiers.
                </p>
                <h3>  
                    5. Formation et conduite du changement
                </h3>
                <p>
                    L’adoption par les utilisateurs est le facteur décisif de réussite d’un projet GED. Des formations adaptées à chaque profil, la désignation de référents internes et une communication régulière sont essentielles pour surmonter les résistances au changement.
                </p>
                <h2>
                    Les défis et enjeux actuels
                </h2>
                <h3>
                    La cybersécurité
                </h3>
                <p>
                    Les systèmes GED concentrent des données sensibles et constituent des cibles privilégiées pour les cyberattaques. Le chiffrement des données, l’authentification forte (MFA) et les sauvegardes régulières sont des mesures indispensables pour protéger le patrimoine documentaire de l’organisation.
                </p>
                <h3>
                    L’interopérabilité
                </h3>
                <p>
                    <img src={Art3Illus2} alt="Illustration LegOmnia" loading="lazy"/>
                    Une GED efficace doit s’intégrer harmonieusement avec l’ensemble du système d’information : ERP, CRM, messagerie, outils collaboratifs. Les architectures basées sur des API standardisées (REST, CMIS) facilitent ces interconnexions et garantissent une expérience utilisateur fluide.
                </p>
                <h3>
                    L’intelligence artificielle et l’automatisation
                </h3>
                <p>
                    L’intégration de l’IA dans les solutions GED ouvre de nouvelles perspectives : reconnaissance automatique des types de documents, extraction de données structurées, suggestion de classement, détection de contrats à renouveler ou de documents non conformes. Ces fonctionnalités transforment la GED en véritable assistant intelligent au service des métiers.
                </p>
                <h2>
                    Conclusion
                </h2>
                <p>
                    La Gestion Électronique des Documents est bien plus qu’un simple outil de classement numérique. C’est une infrastructure stratégique au cœur de la transformation digitale des organisations. En rationalisant les flux documentaires, en garantissant la conformité réglementaire et en libérant les collaborateurs des tâches à faible valeur ajoutée, la GED contribue directement à la compétitivité et à l’agilité de l’entreprise.
                </p>
                <p>
                    À l’heure où le télétravail, la dématérialisation réglementaire et la collaboration à distance sont devenus la norme, investir dans une solution GED performante n’est plus une option, mais une nécessité stratégique pour toute organisation souhaitant rester performante, sécurisée et conforme aux exigences du monde numérique.
                </p>
            </>
       )
    },
    {
        id: 4,
        slug: 'the-ai-platform-revolutionizing-access-to-lawlin-francophone-africa',
        html: (
            <>
                <h2>
                    The Legal Information Gap Is Holding Africa Back
                </h2>
                <p>
                    Picture an entrepreneur in Abidjan trying to register a business but unable to locate the applicable regulations. Or a judge in Dakar searching for relevant case law to support a ruling, only to face fragmented archives and non-digitized records. This is the daily reality for millions of legal professionals and citizens across francophone Africa.
                </p>
                <p>
                    Access to legal information remains a privilege. Scattered archives, missing texts, and unstructured documentation create a climate of legal uncertainty that discourages investment, weakens institutions, and undermines citizens’ trust in the justice system.
                </p>
                <p>
                    <strong>LegOmnia was built to change that.</strong>
                </p>
                <h2>
                    What Is LegOmnia ?
                </h2>
                <p>
                    LegOmnia is an AI-powered legal platform designed specifically for francophone Africa. It centralizes legal texts, case law, decrees, and judicial decisions into a single, intelligent, and searchable interface covering the OHADA, ECOWAS, and CEMAC frameworks that govern the legal landscape of the continent.
                </p>
                <p>
                    The mission is clear: democratize access to law, giving every lawyer, notary, magistrate, judge, and legal professional the tools they need to work faster, smarter, and more confidently.
                </p>
                <p>
                    <em>Learn more about the OHADA Uniform Acts on the <a href="https://www.ohada.com/" target="_blank">official OHADA website</a></em>
                </p>
                <h2>
                    Key Features
                </h2>
                <p>
                    <strong>Smart Legal Search</strong> Find any law, regulation, or court decision in seconds with AI-powered search that understands context, not just keywords.
                </p>
                <p>
                    <strong>AI Legal Assistant</strong> Ask legal questions in plain language and receive structured, sourced answers, available 24/7.
                </p>
                <p>
                    <strong>Document Analyzer (Doc Analyseur)</strong> Upload a contract or legal document and get an instant AI-generated summary highlighting key clauses, obligations, and risk points. Built with security and confidentiality at its core: <i>your data stays yours.</i>
                </p>
                <p>
                    <strong>Memo & Report Generation</strong> Automatically generate legal memos and summaries from documents, saving hours of manual drafting work.
                </p>
                <p>
                    <em>Explore how AI is reshaping the legal profession : <a href="https://law.stanford.edu/codex-the-stanford-center-for-legal-informatics/" target="_blank">Stanford CodeX — Legal Tech Report</a></em>
                </p>
                <h2>
                    Built for Trust: Data Sovereignty and Ethics
                </h2>
                <p>
                    One of LegOmnia’s defining commitments is <strong>digital sovereignty</strong>. African states and legal institutions retain full control over their data. The platform is designed to comply with national data protection frameworks as well as regional requirements across OHADA and ECOWAS jurisdictions.
                </p>
                <p>
                    Sensitive judicial documents are handled with enhanced anonymization protocols, protecting the identities of parties involved in legal proceedings and, in some contexts, the safety of judicial actors themselves.
                </p>
                <p>
                    This is not just a legal tech product. It is an <strong>ethical AI platform</strong>, built with the specific cultural, institutional, and legal realities of the African continent in mind.
                </p>
                <h2>
                    Who Is LegOmnia For ?
                </h2>
                <p>
                    - <strong>Lawyers and barristers</strong> looking to reduce research time and focus on strategy
                    - <strong>Notaries and magistrates</strong> who need fast, reliable access to relevant legal texts
                    - <strong>In-house legal teams</strong> managing contracts and regulatory compliance
                    - <strong>Law schools and legal researchers</strong> seeking a comprehensive academic resource
                    - <strong>African governments and institutions</strong> modernizing their legal information systems
                </p>
                <h2>
                    Simple. Efficient. Transformative.
                </h2>
                <p>
                    The legal profession in francophone Africa deserves tools that match its ambitions. LegOmnia delivers clarity, precision, and confidence, in every search, every document analysis, every case.
                </p>
                <p>
                    <strong>Less time searching. More time practicing.</strong>
                </p>
                <hr></hr>
                <p>
                    <i>Want to learn more or join the waitlist ? <a href="mailto:contact@legomnia.com">contact@legomnia.com</a></i>
                </p>
            </>
        )
    }
];