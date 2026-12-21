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
export const latestWebinar = null;
import CommuniqueCndj from '../assets/img/blog/communique-cndj.webp';

export const latestPressRelease = {
    title: {
        fr: 'Le CNDJ et LegOmnia s’associent pour la valorisation numérique de la jurisprudence ivoirienne',
        en: 'Côte d’Ivoire’s CNDJ and LegOmnia partner to bring Ivorian case law into the digital age',
    },
    text: {
        fr: 'Un accord signé à Abidjan ouvre la phase opérationnelle du partenariat : trente ans de jurisprudence ivoirienne bientôt structurés et consultables.',
        en: 'An agreement signed in Abidjan launches the operational phase of the partnership: thirty years of Ivorian case law soon structured and searchable.',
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
