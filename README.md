# Sucord

**Extension Discord moderne, propre et performante.**

Sucord est une extension navigateur (Manifest V3) conçue pour améliorer l’expérience Discord web avec une architecture claire, un focus sur la performance et la privacy.

> Projet indépendant. Ce n’est **pas** un fork de Vencord.

## Fonctionnalités actuelles (v0.1.0)

- ✅ Architecture Manifest V3 propre
- ✅ Injection au `document_start`
- ✅ Protection basique contre le tracking Discord (science, sentry…)
- ✅ Indicateur visuel discret en bas à droite
- ✅ Popup de configuration (activer/désactiver, indicateur, tracking)
- ✅ Communication propre background ↔ content script
- ✅ Stockage des paramètres via `chrome.storage`

## Installation (développement)

1. Clone le repo :
   ```bash
   git clone https://github.com/jbouzeau7-max/Sucord-Web.git
   cd Sucord-Web
   ```

2. Ouvre Chrome / Edge / Brave → `chrome://extensions`

3. Active le **Mode développeur**

4. Clique sur **Charger l’extension non empaquetée**

5. Sélectionne le dossier `Sucord-Web`

6. Va sur [discord.com](https://discord.com) → tu devrais voir le badge vert **Sucord** en bas à droite.

## Structure du projet

```
Sucord-Web/
├── manifest.json              # Configuration Manifest V3
├── background/
│   └── service-worker.js      # Service worker (settings, messaging)
├── content/
│   └── content.js             # Script injecté dans Discord
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js               # Interface de configuration
├── assets/                    # Icônes (à ajouter)
└── README.md
```

## Roadmap (prochaines étapes)

- [ ] Icônes propres
- [ ] Système de plugins léger et moderne
- [ ] Éditeur CSS / thèmes
- [ ] Meilleure protection privacy
- [ ] Support Firefox
- [ ] Amélioration de la stabilité sur les mises à jour Discord

## Licence

MIT (pour l’instant)

---

Fait avec ❤️ pour avoir une base propre et évolutive.
