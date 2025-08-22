# Scripts et Commandes Utiles

## 🚀 Développement

### Démarrer le serveur de développement
```bash
npm run dev
```
Le site sera accessible sur http://localhost:3000

### Construire pour la production
```bash
npm run build
```

### Lancer en mode production
```bash
npm start
```

### Linter le code
```bash
npm run lint
```

## 📦 Gestion des dépendances

### Installer les dépendances
```bash
npm install
```

### Ajouter une nouvelle dépendance
```bash
npm install nom-du-package
```

### Ajouter une dépendance de développement
```bash
npm install --save-dev nom-du-package
```

### Mettre à jour les dépendances
```bash
npm update
```

## 🔧 Maintenance

### Nettoyer le cache Next.js
```bash
rm -rf .next
```

### Nettoyer les modules node
```bash
rm -rf node_modules
npm install
```

### Vérifier les vulnérabilités
```bash
npm audit
```

### Corriger automatiquement les vulnérabilités
```bash
npm audit fix
```

## 📊 Analyse du bundle

### Analyser la taille du bundle
```bash
npm run build
npx @next/bundle-analyzer
```

## 🚀 Déploiement

### Déployer sur Vercel
```bash
npm install -g vercel
vercel
```

### Déployer sur Netlify
```bash
npm run build
# Puis uploader le dossier .next
```

## 🧪 Tests

### Lancer les tests (si configurés)
```bash
npm test
```

### Lancer les tests en mode watch
```bash
npm run test:watch
```

## 📝 Utilitaires

### Vérifier la version de Node.js
```bash
node --version
```

### Vérifier la version de npm
```bash
npm --version
```

### Vérifier les scripts disponibles
```bash
npm run
```

## 🔍 Debug

### Mode debug Next.js
```bash
DEBUG=* npm run dev
```

### Vérifier les erreurs de build
```bash
npm run build 2>&1 | tee build.log
```

## 📱 Responsive Testing

### Ouvrir les outils de développement
- Chrome DevTools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Tester différentes tailles d'écran

### Tailles d'écran à tester
- Mobile: 375px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

## 🎨 Tailwind CSS

### Générer les classes CSS
```bash
# Les classes sont générées automatiquement
# Vérifier que tailwind.config.js est correct
```

### Purger les classes non utilisées
```bash
# Automatique en production avec npm run build
```

## ⚡ Performance

### Vérifier les performances
```bash
npm run build
npx lighthouse http://localhost:3000
```

### Optimiser les images
```bash
# Utiliser next/image pour l'optimisation automatique
# Convertir en WebP si possible
```

---

**Note**: Assurez-vous d'être dans le répertoire racine du projet (`agence_chine`) avant d'exécuter ces commandes. 