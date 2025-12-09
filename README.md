# Site Web - Infirmière à Domicile Mélanie

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38bdf8?style=for-the-badge&logo=tailwind-css)
![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react)

**Site web professionnel pour une infirmière libérale à domicile à Beaumont (63110)**

[🌐 Site en ligne](https://infirmiere-beaumont.com/) | [📋 Résumé du projet](./RESUME_PROJET.md)

</div>

---

## 📋 Description

Site vitrine professionnel développé pour **Mélanie**, infirmière libérale à domicile à Beaumont (63110). Le site présente ses services de soins infirmiers à domicile, sa zone d'intervention, ses valeurs professionnelles et facilite la prise de contact avec les patients potentiels.

### 🎯 Objectifs du site

- ✅ Améliorer la visibilité locale en ligne
- ✅ Établir la crédibilité et la confiance
- ✅ Présenter les services de manière claire et professionnelle
- ✅ Faciliter la prise de contact (appel téléphonique)
- ✅ Optimiser le référencement local ("infirmière Beaumont", "infirmière à domicile")

---

## ✨ Fonctionnalités principales

- **Section Hero** : Accroche visuelle avec call-to-action direct vers le contact
- **À propos** : Présentation personnelle mettant en avant la vocation et les valeurs
- **Services** : Présentation détaillée de 8 services (injections, pansements, perfusions, prélèvements, soins post-opératoires, aide au nursing, surveillance des constantes)
- **Zone d'intervention** : Carte Google Maps interactive montrant la zone de couverture (Beaumont uniquement)
- **Témoignages** : Carrousel interactif avec 4 témoignages de patients satisfaits
- **Contact** : Informations claires sur les modalités de prise de rendez-vous (uniquement par téléphone), numéro cliquable, horaires d'appel
- **Navigation responsive** : Menu adaptatif pour mobile, tablette et desktop
- **Animations fluides** : Transitions élégantes avec Framer Motion
- **SEO optimisé** : Métadonnées complètes pour le référencement local
- **Conformité professionnelle** : Respect de la déontologie (article R.4312-37 CSP)

---

## 🛠️ Technologies utilisées

### Core
- **[Next.js 14](https://nextjs.org/)** - Framework React avec App Router
- **[React 18.2](https://react.dev/)** - Bibliothèque UI
- **[TypeScript 5.0](https://www.typescriptlang.org/)** - Typage statique

### Styling & UI
- **[Tailwind CSS 3.3](https://tailwindcss.com/)** - Framework CSS utilitaire
- **[Framer Motion 10.16](https://www.framer.com/motion/)** - Bibliothèque d'animations
- **[React Icons 4.11](https://react-icons.github.io/react-icons/)** - Bibliothèque d'icônes

### Build & Deploy
- **Export statique** - Génération de fichiers HTML/CSS/JS statiques
- **Optimisation automatique** - Images, CSS et JS minifiés

---

## 📁 Structure du projet

```
infirmiere/
├── app/
│   ├── layout.tsx          # Layout principal avec métadonnées SEO
│   ├── page.tsx            # Page d'accueil (composants assemblés)
│   └── globals.css         # Styles globaux et configuration Tailwind
│
├── components/
│   ├── Header.tsx           # Navigation avec menu responsive
│   ├── Hero.tsx             # Section hero avec call-to-action
│   ├── About.tsx            # Section à propos avec photo et compétences
│   ├── Services.tsx         # Grille des 8 services avec icônes
│   ├── InterventionZone.tsx # Zone d'intervention avec Google Maps
│   ├── Testimonials.tsx     # Carrousel de témoignages interactif
│   ├── Contact.tsx          # Section contact avec numéro et horaires
│   └── Footer.tsx           # Pied de page avec mentions légales
│
├── public/
│   ├── logo.png             # Logo professionnel
│   └── melanie.jpeg         # Photo portrait
│
├── next.config.js           # Configuration Next.js (export statique)
├── tailwind.config.js       # Configuration Tailwind (couleurs, polices)
├── tsconfig.json            # Configuration TypeScript
├── package.json             # Dépendances et scripts
└── README.md                # Ce fichier
```

---

## 🚀 Installation et développement

### Prérequis

- **Node.js** 18+ et **npm** (ou yarn/pnpm)
- Un éditeur de code (VS Code recommandé)

### Installation

```bash
# Cloner le projet (ou télécharger le ZIP)
git clone <repository-url>
cd infirmiere

# Installer les dépendances
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

Les modifications sont rechargées automatiquement grâce au Hot Module Replacement (HMR).

### Autres commandes

```bash
# Linter le code
npm run lint

# Build de production (génère le dossier .next)
npm run build

# Démarrer le serveur de production (après build)
npm start
```

---

## 📦 Export statique pour déploiement

Le projet est configuré pour générer un site statique prêt à être déployé sur n'importe quel hébergeur FTP (comme Nuxit).

### Générer l'export

```bash
npm run export
```

Cette commande va :
1. Compiler le projet Next.js
2. Générer tous les fichiers statiques dans le dossier `/out`
3. Optimiser les assets (CSS, JS, images)
4. Créer des fichiers HTML statiques pour chaque route

### Contenu du dossier `/out`

Après l'export, le dossier `/out` contiendra :
- ✅ Fichiers HTML statiques (`index.html`, etc.)
- ✅ CSS et JS optimisés et minifiés
- ✅ Images optimisées (`logo.png`, `melanie.jpeg`)
- ✅ Favicon (`logo.png`)
- ✅ Tous les assets nécessaires

**Note** : Le dossier `/out` est généré à chaque export et peut être supprimé/recréé sans problème.

---

## 🌐 Déploiement sur Nuxit via FTP

### Préparation

1. **Générer l'export statique** :
   ```bash
   npm run export
   ```

2. **Ouvrir FileZilla** (ou tout client FTP) et vous connecter à votre serveur FTP Nuxit :
   - **Hôte** : `ftp.nuxit.com` (ou l'adresse fournie par Nuxit)
   - **Port** : `21` (ou `22` pour SFTP)
   - **Identifiant** : Votre identifiant Nuxit
   - **Mot de passe** : Votre mot de passe Nuxit

### Upload des fichiers

1. **Dans FileZilla**, naviguer vers la racine de votre site (généralement `public_html` ou `www`)

2. **Dans votre explorateur local**, ouvrir le dossier `/out` généré

3. **Sélectionner TOUS les fichiers et dossiers** à l'intérieur de `/out` :
   - `_next/` (dossier)
   - `index.html`
   - Tous les autres fichiers

4. **Glisser-déposer** ces fichiers dans la racine FTP de FileZilla

5. **Attendre la fin du transfert** (peut prendre quelques minutes selon la taille)

### Vérification

- Le site devrait être accessible immédiatement sur votre domaine
- Tous les chemins sont relatifs, donc pas besoin de configuration supplémentaire
- Les images et assets devraient se charger correctement

### Mise à jour du site

Pour mettre à jour le site après des modifications :

1. Modifier le code localement
2. Tester avec `npm run dev`
3. Exécuter `npm run export`
4. Uploader le nouveau contenu de `/out` via FileZilla (écraser les anciens fichiers)

---

## 🔧 Configuration DNS et SSL

### Configuration DNS

1. **Dans votre panneau Nuxit**, accéder à la gestion DNS de votre domaine
2. **Configurer les enregistrements** :
   - **Type A** : `@` → IP du serveur Nuxit
   - **Type CNAME** : `www` → votre domaine principal
3. **Attendre la propagation DNS** (généralement 24-48h, mais souvent plus rapide)

### Certificat SSL

Nuxit propose généralement un certificat SSL gratuit (Let's Encrypt) :

1. **Dans le panneau Nuxit**, activer SSL/HTTPS pour votre domaine
2. **Sélectionner "Let's Encrypt"** (gratuit et automatique)
3. **Attendre la génération du certificat** (quelques minutes)
4. **Forcer HTTPS** : Rediriger automatiquement HTTP → HTTPS (option dans le panneau)

**Résultat** : Votre site sera accessible en `https://infirmiere-beaumont.com/` avec un cadenas vert.

---

## ✏️ Personnalisation du contenu

### Modifier les coordonnées

**Numéro de téléphone** :
- `components/Contact.tsx` (ligne 38)
- `components/Footer.tsx` (ligne 19)
- `components/Hero.tsx` (lien vers #contact)

**Adresse** :
- `components/InterventionZone.tsx` (lignes 42-43)
- `components/Footer.tsx` (lignes 28-29)

### Modifier les services

Éditer le tableau `services` dans `components/Services.tsx` (lignes 22-63) :

```typescript
const services: Service[] = [
  {
    icon: FiDroplet,
    title: 'Votre service',
    description: 'Description détaillée du service',
  },
  // Ajouter/modifier d'autres services...
]
```

### Modifier les témoignages

Éditer le tableau `testimonials` dans `components/Testimonials.tsx` (lignes 14-35) :

```typescript
const testimonials: Testimonial[] = [
  {
    text: 'Texte du témoignage',
    author: 'Nom du patient',
    age: 'XX ans',
  },
  // Ajouter/modifier d'autres témoignages...
]
```

### Modifier les images

1. **Logo** : Remplacer `public/logo.png` (garder le même nom)
2. **Photo portrait** : Remplacer `public/melanie.jpeg` (garder le même nom)
3. **Favicon** : Remplacer `logo.ico` à la racine

**Format recommandé** :
- Logo : PNG transparent, 200x200px minimum
- Photo : JPG/PNG, 500x500px minimum (carré)
- Optimiser les images avant l'upload (réduire la taille)

### Modifier la carte Google Maps

Dans `components/InterventionZone.tsx` (ligne 55), remplacer l'URL de l'iframe :

1. Aller sur [Google Maps](https://www.google.com/maps)
2. Rechercher l'adresse (ex: "40 Rue du Montant, 63110 Beaumont")
3. Cliquer sur "Partager" → "Intégrer une carte"
4. Copier le code `<iframe>` et extraire l'URL `src`
5. Remplacer dans le composant

### Modifier les métadonnées SEO

Dans `app/layout.tsx` (lignes 19-35), modifier :
- `title` : Titre de la page
- `description` : Description pour les moteurs de recherche
- `keywords` : Mots-clés locaux
- `openGraph` : Métadonnées pour les réseaux sociaux

### Modifier les couleurs

Dans `tailwind.config.js` (lignes 10-40), modifier les couleurs du thème :
- `teal` : Couleur principale (bleu lagon)
- `corail` : Couleur d'accent
- `beige` : Couleur de fond

---

## 🎨 Design et identité visuelle

### Palette de couleurs

- **Bleu lagon** (`#0CA8A7`) : Couleur principale, inspire confiance
- **Beige clair** (`#F7F5F2`) : Couleur de fond, douceur
- **Corail** (`#F77F76`) : Couleur d'accent, chaleur humaine

### Typographie

- **Roboto** : Police principale pour le texte (lisibilité optimale)
- **Montserrat** : Police pour les titres (moderne et professionnelle)

### Style

- Design moderne et épuré
- Interface rassurante adaptée au secteur de la santé
- Animations subtiles et professionnelles
- Responsive mobile-first

---

## 🔍 Optimisation SEO

Le site est optimisé pour le référencement local avec :

- ✅ Métadonnées complètes dans `app/layout.tsx`
- ✅ Structure HTML sémantique (balises `<section>`, `<article>`, etc.)
- ✅ Images optimisées avec attributs `alt` descriptifs
- ✅ Contenu riche en mots-clés locaux ("infirmière Beaumont", "infirmière à domicile 63110")
- ✅ URLs propres et descriptives
- ✅ Temps de chargement optimisé (site statique)

---

## ⚖️ Conformité professionnelle

Le site respecte la déontologie professionnelle des infirmiers :

- ✅ Pas de superlatifs commerciaux
- ✅ Mention de conformité aux règles professionnelles (article R.4312-37 CSP)
- ✅ Informations factuelles et neutres
- ✅ Présentation informative (non publicitaire)
- ✅ Mentions légales et politique de confidentialité RGPD

---

## 🐛 Dépannage

### Le site ne se charge pas après le déploiement

- Vérifier que tous les fichiers du dossier `/out` ont été uploadés
- Vérifier que `index.html` est bien à la racine du serveur FTP
- Vérifier les permissions des fichiers (644 pour les fichiers, 755 pour les dossiers)

### Les images ne s'affichent pas

- Vérifier que les images dans `public/` sont bien présentes dans `/out`
- Vérifier les chemins relatifs (ne pas utiliser de chemins absolus)
- Vérifier que les noms de fichiers correspondent exactement (sensible à la casse)

### Les styles ne s'appliquent pas

- Vérifier que le dossier `_next/` a bien été uploadé
- Vérifier que les fichiers CSS sont présents dans `_next/static/css/`
- Vider le cache du navigateur (Ctrl+F5 ou Cmd+Shift+R)

### Erreur lors de l'export

- Vérifier que toutes les dépendances sont installées (`npm install`)
- Vérifier qu'il n'y a pas d'erreurs TypeScript (`npm run lint`)
- Vérifier la configuration dans `next.config.js`

---

## 📝 Notes techniques

### Export statique

Le projet utilise `output: 'export'` dans `next.config.js`, ce qui signifie :
- ✅ Pas besoin de Node.js côté serveur
- ✅ Compatible avec tous les hébergeurs statiques (Nuxit, Netlify, Vercel, etc.)
- ✅ Tous les chemins sont relatifs (pas de configuration de basePath)
- ✅ Images non optimisées par Next.js (nécessaire pour l'export statique)

### Performance

- Site statique = chargement ultra-rapide
- CSS et JS minifiés automatiquement
- Images optimisées manuellement avant l'upload
- Pas de dépendances serveur = pas de latence

---

## 👤 Auteur

**Youssef Laidouni**

Développeur web spécialisé en création de sites vitrines professionnels.

---

## 📄 Licence

Propriétaire - Mélanie (Infirmière Libérale à Domicile)

Ce projet est la propriété de Mélanie et ne peut être reproduit sans autorisation.

---

## 🔗 Liens utiles

- [Site en ligne](https://infirmiere-beaumont.com/)
- [Résumé du projet](./RESUME_PROJET.md)
- [Guide d'export détaillé](./EXPORT.md)
- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)

---

<div align="center">

**Développé avec ❤️ par Youssef Laidouni**

</div>
