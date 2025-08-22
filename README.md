# Mandarin Global Travel & Education

Un site web moderne et professionnel pour une agence de voyage et d'études en Chine, développé avec Next.js 14, TypeScript, Tailwind CSS et Framer Motion.

## 🚀 Fonctionnalités

### Page d'accueil
- **Hero Banner** : Image de fond avec appel à l'action
- **Services** : Présentation des 4 services principaux (Études, Voyages, Bourses, Assistance visa)
- **Témoignages** : Avis d'étudiants et touristes satisfaits
- **FAQ interactive** : Questions avec réponses qui s'affichent au clic

### Pages principales
- **Étudier en Chine** : Programmes, bourses, processus d'admission
- **Voyager en Chine** : Circuits, destinations, services touristiques
- **À propos** : Mission, vision, équipe, histoire de l'agence
- **Contact** : Formulaire de contact, informations, WhatsApp direct
- **FAQ** : Questions fréquentes et assistant virtuel

### Design et UX
- **Responsive** : Optimisé pour tous les appareils
- **Thème chinois** : Couleurs rouge, blanc, doré
- **Animations** : Framer Motion pour scroll et hover
- **Moderne** : Interface élégante et professionnelle

## 🛠️ Technologies utilisées

- **Next.js 14** : Framework React avec App Router
- **TypeScript** : Typage statique pour la robustesse
- **Tailwind CSS** : Framework CSS utilitaire
- **Framer Motion** : Animations et transitions
- **Lucide React** : Icônes modernes et cohérentes

## 📁 Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx          # Page d'accueil
│   ├── etudier/          # Page Étudier en Chine
│   ├── voyager/          # Page Voyager en Chine
│   ├── a-propos/         # Page À propos
│   ├── contact/          # Page Contact
│   ├── faq/              # Page FAQ
│   ├── layout.tsx        # Layout principal
│   └── globals.css       # Styles globaux
├── components/            # Composants réutilisables
│   ├── Header.tsx        # Navigation et header
│   ├── HeroBanner.tsx    # Bannière principale
│   ├── Services.tsx      # Section services
│   ├── Testimonials.tsx  # Témoignages clients
│   ├── FAQ.tsx           # FAQ avec chatbot
│   └── Footer.tsx        # Pied de page
```

## 🚀 Installation et démarrage

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone [url-du-repo]
cd agence_chine

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Construire pour la production
npm run build

# Lancer en mode production
npm start
```

### Variables d'environnement
Créez un fichier `.env.local` à la racine :
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `tailwind.config.js` :
- `chinese-red` : Rouge chinois (#DC143C)
- `chinese-gold` : Or chinois (#FFD700)
- `chinese-dark` : Noir profond (#1a1a1a)

### Images
- Remplacez les URLs Unsplash par vos propres images
- Optimisez les images pour le web
- Utilisez des formats modernes (WebP, AVIF)

### Contenu
- Modifiez les textes dans les composants
- Ajoutez vos propres témoignages
- Personnalisez la base de données FAQ

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px  
- **Desktop** : > 1024px

## 🔧 Fonctionnalités spéciales

### FAQ Interactive
- Questions fréquentes organisées par thème
- Réponses qui s'affichent au clic (effet accordéon)
- Animations fluides avec Framer Motion
- Interface intuitive et moderne

### Animations
- Animations au scroll avec Framer Motion
- Transitions hover sur les cartes
- Effets de parallaxe sur le hero
- Animations des boutons et icônes

## 📊 Performance

- **Lazy loading** des composants
- **Optimisation des images** Next.js
- **Code splitting** automatique
- **SEO optimisé** avec métadonnées

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm install -g vercel
vercel
```

### Autres plateformes
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche feature
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation

---

**Mandarin Global Travel & Education** - Votre partenaire de confiance pour la Chine 🇨🇳
