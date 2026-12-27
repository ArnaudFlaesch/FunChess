# FunChess

[![Node.js CI](https://github.com/ArnaudFlaesch/FunChess/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/ArnaudFlaesch/FunChess/actions/workflows/ci.yml)

Jeu d'échecs à deux joueurs codé en programmation fonctionnelle, avec [Elm](https://elm-lang.org/) pour le front-end et Node.js/Express pour le back-end.

## Prérequis

- [Node.js](https://nodejs.org/) 26

Le compilateur Elm et elm-format sont installés avec les dépendances npm : aucune installation globale n'est nécessaire.

## Installation

```shell
npm install
```

## Lancer le jeu

```shell
npm start
```

Cette commande compile le client Elm puis démarre le serveur. Ouvrez ensuite <http://localhost:1337> dans deux onglets : le premier joue les blancs, le second joue l'or.

Pour jouer, cliquez sur une de vos pièces : les cases où elle peut aller s'entourent de rouge. Cliquez ensuite sur la case d'arrivée. La partie se termine quand un roi est pris.

Pour une nouvelle partie, redémarrez le serveur.

## Commandes

| Commande              | Rôle                                                        |
| --------------------- | ----------------------------------------------------------- |
| `npm run build`       | Compile le client Elm dans `elm.js`                         |
| `npm start`           | Compile le client puis démarre le serveur                   |
| `npm test`            | Lance les tests du serveur (Mocha)                          |
| `npm run code:check`  | Vérifie le formatage des fichiers non Elm (Prettier)        |
| `npm run code:format` | Formate les fichiers non Elm (Prettier)                     |
| `npm run elm:check`   | Vérifie le formatage des modules Elm de `src/` (elm-format) |
| `npm run elm:format`  | Formate les modules Elm de `src/` (elm-format)              |

L'intégration continue (GitHub Actions) vérifie le formatage, compile le client et lance les tests à chaque pull request et à chaque push sur `master`.

## Architecture

- **Client** (`src/`) : application Elm 0.19 qui affiche l'échiquier et calcule les déplacements possibles. `index.html` charge le client et relie ses ports au WebSocket.
- **Serveur** (`server.js`) : Express sert le client et l'état initial de la partie (`GET /start`) sur le port 1337. Un serveur WebSocket (port 2337, chemin `/movePawn`) reçoit chaque coup et diffuse le nouvel état aux deux joueurs.
- **Tests** (`test/`) : tests Mocha du serveur.
- **Images** (`images/`) : cases de l'échiquier et pièces des deux joueurs.
