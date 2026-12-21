import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import '../assets/styles/announcementBar.css';

import useLang from '../i18n/useLang';
import { ROUTES } from '../i18n/routes';
import { announcement } from '../data/publications';
import LogoCndj from '../assets/img/logos/cndj.webp';

const STORAGE_KEY = 'lg-announcement-closed';

/** Bandeau fin au-dessus du menu, affiché uniquement sur la page d'accueil (FR et EN). */
const AnnouncementBar = () => {
    const { pathname } = useLocation();
    const { lang, lp, tr } = useLang();
    const [closed, setClosed] = useState(() => {
        try {
            return announcement && localStorage.getItem(STORAGE_KEY) === announcement.id;
        } catch {
            return false;
        }
    });

    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const isHome = path === ROUTES.home.fr || path === ROUTES.home.en;
    if (!announcement || !isHome || closed) return null;

    const pick = (field) => field?.[lang] ?? field?.fr;
    const close = () => {
        setClosed(true);
        try {
            localStorage.setItem(STORAGE_KEY, announcement.id);
        } catch {
            // stockage indisponible : le bandeau reviendra au prochain chargement
        }
    };

    return (
        <aside className="announceBar" aria-label={pick(announcement.label)}>
            <Link className="announceBar__link" to={lp(announcement.href)}>
                <span className="announceBar__logo"><img src={LogoCndj} alt="CNDJ" width="120" height="63" /></span>
                <span className="announceBar__body">
                    <span className="announceBar__label">{pick(announcement.label)}</span>
                    <span className="announceBar__text">{pick(announcement.text)}</span>
                </span>
                <span className="announceBar__cta">{pick(announcement.cta)} <span aria-hidden="true">→</span></span>
            </Link>
            <button type="button" className="announceBar__close" onClick={close} aria-label={tr("Fermer l'annonce", "Close announcement")}>×</button>
        </aside>
    );
};

export default AnnouncementBar;
