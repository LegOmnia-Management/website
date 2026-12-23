import { Link } from 'react-router-dom';

import '../assets/styles/blog.css';

import { articles, localizeArticle } from '../pages/blog/ArticlesList';
import useLang from '../i18n/useLang';

/**
 * Cartes des communiqués (articles marqués `press: true` dans ArticlesList.jsx),
 * ou des webinaires (`webinar: true`) avec `type="webinar"`.
 * `filter` permet de n'afficher qu'une partie, par ex. les partenariats.
 */
const PressList = ({ type = 'press', filter = () => true }) => {
    const { lang, lp } = useLang();
    const items = articles.filter(a => a[type] && filter(a)).map(a => localizeArticle(a, lang));

    return (
        <section className="articles__content">
            <div className="container">
                <div className="articles__content--list">
                    {items.map(article => (
                        <Link to={lp(`/blog/articles/${article.slug}`)} className='articles__card--link' key={article.id}>
                            <article className='articles__card' lang={article.lang}>
                                <img className="articles__card--img" src={article.img} alt={article.alt} style={article.imgPosition ? { objectPosition: article.imgPosition } : undefined} />
                                <div className="articles__card--content">
                                    <header className="articles__card--header">
                                        <p className="card__header--categories">
                                            {article.category.map((cat, index) => (
                                                <span className={`card__header--category ${cat.class}`} key={index}>{cat.name}</span>
                                            ))}
                                        </p>
                                        <h3 className="card__header--title">{article.title}</h3>
                                    </header>
                                    <p className="card__text">{article.recap}</p>
                                    <footer className="articles__card--footer">
                                        <p className="card__footer--author">{article.author}</p>
                                        <p className="card__footer--date">{article.date}</p>
                                        <p className="card__footer--time">{article.time}</p>
                                    </footer>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PressList;
