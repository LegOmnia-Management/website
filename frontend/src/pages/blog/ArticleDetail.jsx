import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import '../../assets/styles/general.css';
import '../../assets/styles/blog.css';

import { articles, articlesContent, localizeArticle, localizeContent } from './ArticlesList';

import HeroBg from '../../components/HeroBg';
import SEOHead from '../../components/SEOHead';
import useLang from '../../i18n/useLang';

const ArticleDetail = () => {

    // recup slug article en cours
    const { slug } = useParams();
    const { lang, lp, tr } = useLang();
    const [isPortrait, setIsPortrait] = useState(false);
    const coverRef = useRef(null);
    const checkPortrait = (img) => setIsPortrait(img.naturalHeight > img.naturalWidth * 0.75);

    // image déjà en cache : onLoad a pu se déclencher avant React
    useEffect(() => {
        const img = coverRef.current;
        if (img?.complete && img.naturalWidth) checkPortrait(img);
    }, [slug]);

    // recup article en cours (dans la langue du site si une traduction existe)
    const rawArticle = articles.find(a => a.slug === slug);
    const article = localizeArticle(rawArticle, lang);
    // Version anglaise sans traduction : la page affiche le texte français, on la retire de l'index (contenu dupliqué)
    const untranslatedEn = lang === 'en' && rawArticle && rawArticle.lang !== 'en' && !rawArticle.titleEn;
    const content = localizeContent(articlesContent.find(c => c.slug === slug), lang);

    // communiqué de presse : rattaché à « Actualité et Presse », navigation entre communiqués
    const isPress = !!rawArticle?.press;
    // webinaire : rattaché à la rubrique « Webinaires »
    const isWebinar = !!rawArticle?.webinar;
    const parentPath = isPress ? "/blog/actualite-presse" : isWebinar ? "/blog/webinaires" : "/blog/articles";
    const parentName = isPress ? tr("Actualité et Presse", "News and Press") : isWebinar ? tr("Webinaires", "Webinars") : "Articles";
    const siblings = articles.filter(a => !!a.press === isPress && !!a.webinar === isWebinar);

    // recup index article en cours
    const currentIndex = siblings.findIndex(a => a.slug === slug);

    // recup article precedent
    const previousArticle = currentIndex > 0
        ? siblings[currentIndex - 1]
        : null;

    // recup article suivant
    const nextArticle = currentIndex > -1 && currentIndex < siblings.length - 1
        ? siblings[currentIndex + 1]
        : null;
    
    // article introuvable -> redirection vers la liste
    if (!article) {
        return <Navigate to={lp("/blog/articles")} replace />;
    }

    return (
        <main className="main detailArticle">

            <SEOHead
                title={article.seoTitle || article.title}
                description={article.seoDescription || article.recap}
                canonical={`/blog/articles/${article.slug}`}
                ogImage={article.ogImage || article.img}
                ogType="article"
                contentLang={article.lang}
                noIndex={untranslatedEn}
            />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": tr("Accueil", "Home"), "item": `https://www.legomnia.com${lp("/")}` },
                            { "@type": "ListItem", "position": 2, "name": parentName, "item": `https://www.legomnia.com${lp(parentPath)}` },
                            { "@type": "ListItem", "position": 3, "name": article.title, "item": `https://www.legomnia.com${lp(`/blog/articles/${article.slug}`)}` }
                        ]
                    })
                }}
            />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": isPress ? "NewsArticle" : "BlogPosting",
                        "headline": article.title,
                        "description": article.seoDescription || article.recap,
                        "image": article.img,
                        ...(article.isoDate && { "datePublished": article.isoDate, "dateModified": article.isoDate }),
                        ...(article.keywords && { "keywords": article.keywords }),
                        "inLanguage": article.lang,
                        "author": {
                            "@type": article.author === 'LegOmnia' ? "Organization" : "Person",
                            "name": article.author
                        },
                        "publisher": {
                            "@type": "Organization",
                            "name": "LegOmnia",
                            "logo": {
                                "@type": "ImageObject",
                                "url": "https://www.legomnia.com/favicon.svg"
                            }
                        },
                        "mainEntityOfPage": {
                            "@type": "WebPage",
                            "@id": `https://www.legomnia.com${lp(`/blog/articles/${article.slug}`)}`
                        }
                    })
                }}
            />

            {/* Hero */}
            <section className="hero">
                <HeroBg />
                <div className="container container__hero">

                    {/* Breadcrumb */}
                    <section className="breadcrumb">
                        <nav aria-label={tr("Fil d'Ariane", "Breadcrumb")}>
                            <Link to={lp("/")}>{tr("Accueil", "Home")}</Link> {'>'} <Link to={lp(parentPath)}>{parentName}</Link> {'>'} <span>{article.title}</span>
                        </nav>
                    </section>
                
                    <Link to={lp(parentPath)} className="detail__backLink">{isPress ? tr("Retour aux communiqués", "Back to press releases") : isWebinar ? tr("Retour aux webinaires", "Back to webinars") : tr("Retour à la liste des articles", "Back to all articles")}</Link>
                    <div className="detail__head">
                        <p className="detail__head--label">
                            {article.category.map((cat, index) => (
                                <span className={`detail__head--category ${cat.class}`} key={index}>{cat.name}</span>
                            ))}
                        </p>
                        {article.series && <p className="detail__head--series">{article.series}</p>}
                        <h1>{article.title}</h1>
                    </div>

                    {/* Illustration pleine largeur ; un visuel vertical est centré sur un fond flouté */}
                    <figure className={`detail__cover${isPortrait ? ' is-portrait' : ''}`} style={{ '--cover': `url(${article.img})` }}>
                        <img
                            src={article.img}
                            alt={article.alt}
                            loading="eager"
                            fetchpriority="high"
                            style={!isPortrait && article.imgPosition ? { objectPosition: article.imgPosition } : undefined}
                            ref={coverRef}
                            onLoad={(e) => checkPortrait(e.currentTarget)}
                        />
                    </figure>

                    <div className="detail__intro">
                        <dl className="detail__meta">
                            <div><dt>{tr("Catégorie", "Category")}</dt><dd>{article.category.map(c => c.name).join(' · ')}</dd></div>
                            <div><dt>{tr("Publié le", "Published")}</dt><dd>{article.date}</dd></div>
                            <div><dt>{tr("Auteur", "Author")}</dt><dd>{article.author}</dd></div>
                            {article.time && <div><dt>{tr("Lecture", "Reading time")}</dt><dd>{article.time}</dd></div>}
                        </dl>
                        <div className="detail__lead">
                            <p className="detail__lead--resume">{article.recap}</p>
                            {article.seriesIntro && <p className="detail__lead--seriesIntro">{article.seriesIntro}</p>}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contenu article */}
            <section className="detail__content">

                <div className="container">
                    {content && (
                        <div className="detail__content--text">
                            {content.html}
                        </div>
                    )}
                </div>
            </section>

            {/* Navigation */}
            <section className="detail__nav">
                <div className="container">
                    {previousArticle && (
                        <Link
                            to={lp(`/blog/articles/${previousArticle.slug}`)}
                            className="detail__previous"
                        >
                            {isPress ? tr("Communiqué précédent", "Previous release") : tr("Article précédent", "Previous article")}
                        </Link>
                        )}

                        {nextArticle && (
                        <Link
                            to={lp(`/blog/articles/${nextArticle.slug}`)}
                            className="detail__next"
                        >
                            {isPress ? tr("Communiqué suivant", "Next release") : tr("Article suivant", "Next article")}
                        </Link>
                        )}
                </div>
            </section>
        </main>
    );
};

export default ArticleDetail;
