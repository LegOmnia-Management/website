/**
 * Dernières publications affichées en bas de la page d'accueil.
 *
 * - Article : repris automatiquement de pages/blog/ArticlesList.jsx
 *   (le premier de la liste est le plus récent).
 * - Webinaire, communiqué, ressource : renseigner l'entrée ci-dessous dès
 *   qu'une première publication existe ; tant qu'elle vaut `null`, la carte
 *   la carte n'est pas affichée.
 *
 * Forme d'une entrée :
 *   {
 *     title: { fr: '...', en: '...' },
 *     text:  { fr: '...', en: '...' },          // résumé court
 *     date:  { fr: '12 novembre 2026', en: '12 November 2026' },
 *     href:  '/blog/webinaires',                // chemin FR interne, ou URL https://
 *     img:   importedImage,                     // optionnel
 *   }
 */
import CommuniqueCndj from '../assets/img/blog/communique-cndj.webp';
import WebinaireLancement from '../assets/img/blog/webinaire-lancement.webp';

export const latestWebinar = {
    title: {
        fr: 'LegOmnia se lance en direct le 13 janvier 2027 : assistez à la démonstration',
        en: 'LegOmnia launches live on 13 January 2027: join the demo',
    },
    text: {
        fr: 'Mercredi 13 janvier 2027 à 16 h (heure de Paris), en ligne : démonstration en direct et réponses à vos questions. Inscription gratuite.',
        en: 'Wednesday 13 January 2027 at 4 p.m. (Paris time), online: live demo and answers to your questions. Free registration.',
    },
    date: { fr: '23 décembre 2026', en: '23 December 2026' },
    href: '/blog/articles/webinaire-lancement-legomnia-13-janvier-2027',
    img: WebinaireLancement,
};

export const latestPressRelease = {
    title: {
        fr: 'Le CNDJ et LegOmnia s’associent pour la valorisation numérique de la jurisprudence ivoirienne',
        en: 'Côte d’Ivoire’s CNDJ and LegOmnia partner to bring Ivorian case law into the digital age',
    },
    text: {
        fr: 'Le CNDJ et LegOmnia ont signé à Abidjan un accord de partenariat : trente ans de jurisprudence ivoirienne bientôt structurés et consultables.',
        en: 'The CNDJ and LegOmnia have signed a partnership agreement in Abidjan: thirty years of Ivorian case law soon structured and searchable.',
    },
    date: { fr: '21 décembre 2026', en: '21 December 2026' },
    href: '/blog/articles/partenariat-legomnia-cndj-jurisprudence-ivoirienne',
    img: CommuniqueCndj,
};
export const latestResource = null;

/**
 * Bandeau d'annonce affiché au-dessus du menu, sur la page d'accueil.
 * Mettre `null` pour le retirer. `id` sert à mémoriser la fermeture :
 * le changer pour réafficher le bandeau aux visiteurs qui l'ont fermé.
 */
export const announcement = {
    id: 'partenariat-cndj-2026-12',
    label: { fr: 'Nouveau partenariat', en: 'New partnership' },
    text: {
        fr: 'LegOmnia et le CNDJ s’associent pour la valorisation numérique de la jurisprudence ivoirienne',
        en: 'LegOmnia and Côte d’Ivoire’s CNDJ partner to bring Ivorian case law into the digital age',
    },
    cta: { fr: 'Lire le communiqué', en: 'Read the release' },
    href: '/blog/articles/partenariat-legomnia-cndj-jurisprudence-ivoirienne',
};
