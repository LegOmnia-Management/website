# Schéma de la base de données — Legomnia

Base de données **MongoDB**, gérée via **Mongoose**.

---

## Collection : `contacts`

Stocke les demandes envoyées depuis le formulaire de contact du site (`/contact`).

Modèle Mongoose : `backend/models/Contact.js`

### Champs

| Champ | Type | Obligatoire | Contraintes | Description |
|-------|------|-------------|-------------|--------------|
| `_id` | ObjectId | auto | généré par MongoDB | Identifiant unique du document |
| `firstName` | String | ✅* | 2 à 50 caractères, trim | Prénom du contact |
| `lastName` | String | ✅* | 2 à 50 caractères, trim | Nom du contact |
| `email` | String | ✅ | format email, trim, minuscules | Adresse e-mail du contact |
| `phone` | String | ✅ | format `+?[0-9 ]{7,20}`, trim | Numéro de téléphone |
| `company` | String | ❌ | max 100 caractères, trim, `null` par défaut | Entreprise du contact |
| `subject` | String | ✅ | une des 5 valeurs ci-dessous | Sujet de la demande |
| `message` | String | ✅ | min 10 caractères, trim | Contenu du message |
| `cguAccepted` | String | ✅ | — | Valeur `"on"` confirmant l'acceptation des CGU |
| `cguAcceptedAt` | Date | ❌ | défaut : date de création | Date d'acceptation des CGU |
| `createdAt` | Date | auto | généré par `timestamps: true` | Date de création du document |
| `updatedAt` | Date | auto | généré par `timestamps: true` | Date de dernière modification |

### Valeurs possibles pour `subject`

- `Demande d'information`
- `Demande de démo`
- `Partenariat`
- `Support technique`
- `Autre`

### Exemple de document

```json
{
  "_id": "665f1a2b3c4d5e6f7a8b9c0d",
  "firstName": "Jeanne",
  "lastName": "Dupont",
  "email": "jeanne.dupont@exemple.com",
  "phone": "+33 6 12 34 56 78",
  "company": "Cabinet Dupont & Associés",
  "subject": "Demande de démo",
  "message": "Bonjour, je souhaiterais obtenir une démonstration de l'outil Omnia.",
  "cguAccepted": "on",
  "cguAcceptedAt": "2026-06-15T14:05:00.000Z",
  "createdAt": "2026-06-15T14:05:00.000Z",
  "updatedAt": "2026-06-15T14:05:00.000Z"
}
```

---

## Collection : `webinar_registrations`

Inscriptions au webinaire (modèle `backend/models/WebinarRegistration.js`). Une fiche n'est créée **qu'après confirmation du code reçu par e-mail** (double facteur), ce qui évite de remplir la base avec des adresses factices.

| Champ | Type | Requis | Contraintes | Description |
|-------|------|--------|-------------|-------------|
| `email` | String | ✅ | format email, minuscules, **unique** | Adresse confirmée |
| `verifiedAt` | Date | ✅ | | Date de confirmation du code |
| `source` | String | ❌ | `"popup"` par défaut | Origine de l'inscription |
| `createdAt` / `updatedAt` | Date | auto | | Horodatage (timestamps) |

---

## Collection : `webinar_verifications`

Codes de confirmation en attente (modèle `backend/models/WebinarVerification.js`). Aucune donnée personnelle hors e-mail. Le code n'est jamais stocké en clair (`codeHash`). Index TTL sur `cleanupAt` : la fiche disparaît 1 h après le dernier envoi ; elle conserve le compteur anti-spam jusqu'à cette échéance. La fiche est supprimée dès que le code est validé.

| Champ | Type | Description |
|-------|------|-------------|
| `email` | String | Adresse en attente de confirmation (**unique**) |
| `codeHash` | String | HMAC-SHA256 du code, lié à l'adresse |
| `codeExpiresAt` | Date | Fin de validité du code (10 minutes) |
| `attempts` | Number | Essais échoués sur ce code (blocage à 5) |
| `lastSentAt` | Date | Dernier envoi (délai minimum d'une minute) |
| `windowStart` / `sentInWindow` | Date / Number | Fenêtre horaire et nombre d'envois (5 max) |
| `cleanupAt` | Date | Échéance de purge automatique (TTL) |

---

## Collection : `waitlists`

Stocke les inscriptions à la liste d'attente (`/liste-attente` et pop-up affichée à l'arrivée sur le site, modèle `backend/models/Waitlist.js`).

La pop-up (`POST /api/waitlist/quick`) ne demande que l'e-mail : les champs marqués ✅* ne sont obligatoires que pour `source: "page"`. Si une adresse inscrite via la pop-up remplit ensuite le formulaire complet, sa fiche est complétée (`source` passe à `page`).

| Champ | Type | Requis | Contraintes | Description |
|-------|------|--------|-------------|-------------|
| `firstName` | String | ✅* | 2 à 50 caractères, trim | Prénom |
| `lastName` | String | ✅* | 2 à 50 caractères, trim | Nom |
| `email` | String | ✅ | format email, minuscules, **unique** | Adresse e-mail |
| `organization` | String | ❌ | max 100 caractères, `null` par défaut | Cabinet, entreprise, institution |
| `profile` | String | ✅* | valeur de `WAITLIST_PROFILES` | Profil (Avocat, Magistrat, Étudiant…) |
| `country` | String | ✅* | max 60 caractères | Pays |
| `products` | [String] | ❌ | valeurs de `WAITLIST_PRODUCTS` | Produits d'intérêt (Omnia, Géode, Omniscan) |
| `consentAccepted` | Boolean | ✅ | | Consentement à la politique de confidentialité |
| `consentAcceptedAt` | Date | ❌ | `Date.now` par défaut | Date du consentement |
| `newsletter` | Boolean | ❌ | `false` par défaut | Opt-in actualités |
| `source` | String | ❌ | `page` ou `popup`, `page` par défaut | Origine de l'inscription |
| `createdAt` / `updatedAt` | Date | auto | | Timestamps Mongoose |

---

## Validation

La validation se fait à deux niveaux :

1. **Backend (Express-validator)** — `backend/validators/contact.validator.js`, appliquée avant la création du document (règles identiques à celles du schéma Mongoose : longueur, format e-mail, format téléphone, sujet dans la liste, CGU acceptées).
2. **Base de données (Mongoose)** — le schéma applique une seconde fois ces contraintes (`required`, `minlength`, `maxlength`, `match`, `enum`) comme garde-fou final.

> Le champ `website` (honeypot anti-spam) est envoyé par le frontend mais **n'est jamais stocké** en base — il est extrait du `req.body` côté contrôleur avant la création du document.

---

## Index

Aucun index personnalisé n'est défini actuellement (en dehors de l'`_id` natif de MongoDB). À envisager si le volume de données augmente :

- Index sur `email` (recherche de doublons / historique par contact)
- Index sur `createdAt` (tri des demandes les plus récentes)

---

## Évolutions futures

Cette base ne contient pour l'instant qu'une seule collection (`contacts`). Si de nouvelles fonctionnalités sont ajoutées (comptes utilisateurs, articles de blog, etc.), créer un nouveau modèle dans `backend/models/` et l'exporter dans `backend/models/index.js`, puis documenter le schéma correspondant dans ce fichier.
