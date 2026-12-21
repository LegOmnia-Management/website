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

    // recup article en cours (dans la langue du site si une traduction existe)
    const rawArticle = articles.find(a => a.slug === slug);
    const article = localizeArticle(rawArticle, lang);
    // Version anglaise sans traduction : la page affiche le texte français, on la retire de l'index (contenu dupliqué)
    const untranslatedEn = lang === 'en' && rawArticle && rawArticle.lang !== 'en' && !rawArticle.titleEn;
    const content = localizeContent(articlesContent.find(c => c.slug === slug), lang);

    // communiqué de presse : rattaché à « Actualité et Presse », navigation entre communiqués
    const isPress = !!rawArticle?.press;
    const parentPath = isPress ? "/blog/actualite-presse" : "/blog/articles";
    const parentName = isPress ? tr("Actualité et Presse", "News and Press") : "Articles";
    const siblings = articles.filter(a => !!a.press === isPress);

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
                
                    <Link to={lp(parentPath)} className="detail__backLink">{isPress ? tr("Retour aux communiqués", "Back to press releases") : tr("Retour à la liste des articles", "Back to all articles")}</Link>
                    <header className="detail__header">
                        <img className="" src={article.img} alt={article.alt} loading="eager" fetchpriority="high" />
                        <div>
                            <p>
                                {
                                    article.category.map((cat, index) => (
                                        <span className={`detail__header--category ${cat.class}`} key={index}>{cat.name}</span>
                                    ))
                                }
                            </p>
                            {article.series && <p className="detail__header--series">{article.series}</p>}
                            <h1>{article.title}</h1>
                            <p className="detail__header--resume">{article.recap}</p>
                            {article.seriesIntro && <p className="detail__header--seriesIntro">{article.seriesIntro}</p>}
                            <p className="detail__header--footer">
                                <span className="card__footer--author">{article.author}</span>
                                <span className="card__footer--date">{article.date}</span>
                                <span className="card__footer--time">{article.time}</span>
                            </p>
                        </div>
                    </header>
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
