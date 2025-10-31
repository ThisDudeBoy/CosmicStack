# 🌟 CosmicStack

Stack cosmique pour des sites stellaires - Template universel avec Astro, Vue, React, Tailwind CSS et Sanity CMS.

<div align="center">
  
```
🚀 Astro 5.x  •  ⚡ Vue 3  •  ⚛️ React 18  •  🎨 Tailwind CSS  •  📝 Sanity CMS
```

</div>

## ✨ Fonctionnalités

- ⚡ **Performance optimale** - Sites statiques ultra-rapides avec Astro
- 🎨 **Design moderne** - Interface utilisateur avec Tailwind CSS
- 🧩 **Multi-framework** - Composants Vue 3 et React 18 dans la même application
- 📝 **CMS Headless** - Intégration Sanity pour la gestion de contenu
- 🔧 **TypeScript** - Support complet TypeScript avec type-checking
- 📱 **Responsive** - Design adaptatif pour tous les appareils
- 🎯 **SEO optimisé** - Meta tags, sitemap et RSS feed
- 🌟 **Composants interactifs** - Îles d'interactivité avec hydratation sélective
- 🔄 **Hot Reload** - Développement rapide avec rechargement automatique
- 🚢 **Déployment facile** - Prêt pour Vercel, Netlify, et GitHub Pages

## 📁 Structure du Projet

```text
├── public/                    # Assets statiques
├── src/
│   ├── components/           # Composants Astro, Vue et React
│   │   ├── react/           # Composants React (BlogCard.tsx)
│   │   └── vue/             # Composants Vue (InteractiveCard.vue)
│   ├── content/             # Collections de contenu (Markdown)
│   │   └── blog/           # Articles de blog
│   ├── layouts/            # Layouts de page
│   │   ├── Layout.astro    # Layout principal
│   │   └── BlogPost.astro  # Layout article
│   ├── lib/                # Utilitaires et configuration
│   │   └── sanity.ts       # Configuration Sanity
│   ├── pages/              # Pages et routes
│   │   ├── index.astro     # Page d'accueil
│   │   └── blog/           # Pages blog
│   └── styles/             # Styles globaux
│       └── global.css      # Styles Tailwind
├── sanity/                 # Configuration Sanity Studio
│   ├── schemas/           # Schémas de contenu
│   │   ├── post.ts        # Schéma article
│   │   ├── author.ts      # Schéma auteur
│   │   └── category.ts    # Schéma catégorie
│   └── sanity.config.ts   # Configuration Studio
├── .vscode/               # Configuration VS Code
│   ├── extensions.json    # Extensions recommandées
│   └── tasks.json        # Tâches de développement
├── astro.config.mjs       # Configuration Astro
├── tailwind.config.js     # Configuration Tailwind
└── tsconfig.json         # Configuration TypeScript
```

## 🧩 Stack Technique

- **Framework**: [Astro](https://astro.build/) 5.x - Générateur de sites statiques
- **UI Frameworks**: 
  - [Vue 3](https://vuejs.org/) avec Composition API
  - [React 18](https://react.dev/) avec hooks
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) 4.x
- **CMS**: [Sanity.io](https://sanity.io/) - Headless CMS
- **Language**: [TypeScript](https://typescriptlang.org/) - Type safety
- **Icons**: [Lucide React](https://lucide.dev/) - Icônes modernes
- **Deployment**: [Vercel](https://vercel.com/) ready

## 🚀 Démarrage Rapide

### Prerequisites

- Node.js 18+ 
- npm ou yarn
- Compte Sanity (optionnel)

### Installation

1. **Cloner le repository**
```bash
git clone https://github.com/ThisDudeBoy/CosmicStack.git
cd CosmicStack
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer Sanity (optionnel)**
```bash
# Créer un nouveau projet Sanity
npm create sanity@latest

# Copier le Project ID dans src/lib/sanity.ts
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

5. **Ouvrir dans le navigateur**
```
http://localhost:4321
```

## 🧞 Commandes

Toutes les commandes sont exécutées depuis la racine du projet :

| Commande                    | Action                                            |
| :-------------------------- | :------------------------------------------------ |
| `npm install`               | Installer les dépendances                         |
| `npm run dev`               | Serveur de développement sur `localhost:4321`    |
| `npm run build`             | Build production dans `./dist/`                  |
| `npm run preview`           | Prévisualiser le build localement                |
| `npm run astro ...`         | Commandes CLI Astro (`astro add`, `astro check`) |
| `npm run sanity:dev`        | Lancer Sanity Studio en développement            |
| `npm run sanity:build`      | Build Sanity Studio                               |
| `npm run sanity:deploy`     | Déployer Sanity Studio                           |

## 🎨 Personnalisation

### Thème et Couleurs

Modifiez les couleurs dans `tailwind.config.js` :

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... autres nuances
        }
      }
    }
  }
}
```

### Composants

#### Composants Vue
Créez des composants dans `src/components/vue/` :

```vue
<template>
  <div class="my-component">
    <!-- Votre template -->
  </div>
</template>

<script setup lang="ts">
// Votre logique
</script>
```

#### Composants React
Créez des composants dans `src/components/react/` :

```tsx
interface Props {
  title: string
}

export default function MyComponent({ title }: Props) {
  return (
    <div className="my-component">
      {title}
    </div>
  )
}
```

### Configuration Sanity

1. **Créer un projet Sanity**
```bash
npm create sanity@latest
```

2. **Configurer les schémas**
Modifiez les schémas dans `sanity/schemas/`

3. **Mettre à jour la configuration**
```typescript
// src/lib/sanity.ts
export const client = createClient({
  projectId: 'YOUR_PROJECT_ID',
  dataset: 'production',
  // ...
})
```

## 📦 Déploiement

### Vercel

1. **Push sur GitHub**
```bash
git push origin main
```

2. **Connecter à Vercel**
- Aller sur [vercel.com](https://vercel.com)
- Importer le repository depuis [ThisDudeBoy/astro-modern-blog](https://github.com/ThisDudeBoy/astro-modern-blog)
- Déployer automatiquement

### Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `dist`

### GitHub Pages

```bash
npm run build
# Déployer le contenu de ./dist/
```

## 🛠️ Développement

### Structure des Composants

- **Astro Components** (`.astro`) : Pour le contenu statique et les layouts
- **Vue Components** (`.vue`) : Pour l'interactivité côté client
- **React Components** (`.tsx`) : Pour l'interactivité côté client

### Îles d'Interactivité

Utilisez les directives Astro pour contrôler l'hydratation :

```astro
<!-- Hydratation immédiate -->
<MyComponent client:load />

<!-- Hydratation au scroll -->
<MyComponent client:visible />

<!-- Hydratation à l'inactivité -->
<MyComponent client:idle />
```

### VS Code

Extensions recommandées (automatiquement suggérées) :
- Astro
- Vue - Official  
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features

## 🤝 Contribution

1. Fork le projet depuis [ThisDudeBoy/CosmicStack](https://github.com/ThisDudeBoy/CosmicStack)
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changes (`git commit -m 'Add some AmazingFeature'`)
4. Push la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- [Astro](https://astro.build/) pour le framework révolutionnaire
- [Tailwind CSS](https://tailwindcss.com/) pour le système de design
- [Sanity](https://sanity.io/) pour le CMS flexible
- [Bear Blog](https://github.com/HermanMartinus/bearblog/) pour l'inspiration

## 📞 Support

- 📫 Email: [mininowze@gmail.com](mailto:mininowze@gmail.com)
- 🐛 Issues: [GitHub Issues](https://github.com/ThisDudeBoy/CosmicStack/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/ThisDudeBoy/CosmicStack/discussions)
- 🎮 Discord: [Rejoindre le serveur](https://discord.gg/q6T3bX2ZFG)

---

**⭐ Si ce projet vous aide, n'hésitez pas à lui donner une étoile !**