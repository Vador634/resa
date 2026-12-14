# Résa

Résa est une application web de réservation des salles du campus.

## Prérequis

| Outil | Version | Pourquoi |
| --- | --- | --- |
| [Git](https://git-scm.com/) | récente | cloner le dépôt |
| [Docker](https://docs.docker.com/get-docker/) + Docker Compose **v2** | Compose v2 (`docker compose`, sans tiret) | lancer l'application et PostgreSQL |
| [Node.js](https://nodejs.org/) | **26** (voir `.nvmrc`) | hooks Git (Lab 2) et développement hors conteneur |

Pour vérifier :

```bash
git --version
docker compose version
node --version
```

## Démarrer en 3 commandes

```bash
git clone https://github.com/Vador634/resa.git && cd resa
cp .env.example .env
docker compose up --build
```

Puis ouvrir <http://localhost:3000>.

> Remplace `PGPASSWORD=change-me` dans ton `.env` par un vrai mot de passe **avant** le premier `docker compose up` : la base est créée avec ce mot de passe.

## Développer sans reconstruire l'image

L'application tourne sur ta machine (rechargement automatique), seule la base reste dans Docker :

```bash
nvm use               # passe à la version de Node du .nvmrc
npm ci                # installe les dépendances exactes du package-lock.json
docker compose up -d db
npm run dev
```

## Dépannage

**« port is already allocated » / « address already in use »**
Le port 3000 (application) ou 5433 (PostgreSQL, valeur de `.env.example`) est déjà pris par un autre programme. Change `PORT` ou `PGPORT` dans ton `.env`, puis relance.

> Le port par défaut est 5433 et non 5432 pour ne pas entrer en conflit avec un PostgreSQL déjà installé sur ta machine.
> Si tu as créé ton `.env` avant ce changement, il contient encore `PGPORT=5432` : mets-le à jour.

**La base ne contient pas les bonnes tables ou données**
`db/init.sql` ne s'exécute **que sur un volume vide**, au tout premier démarrage. Pour repartir d'une base neuve :

```bash
docker compose down -v
docker compose up --build
```

> ⚠️ `-v` supprime le volume : toutes les données de la base sont perdues.

**« password authentication failed for user "resa" »**
Tu as changé `PGPASSWORD` dans `.env` après le premier démarrage : la base garde l'ancien mot de passe. Réinitialise-la avec `docker compose down -v`.

**Linux : « permission denied while trying to connect to the Docker daemon socket »**
Ton utilisateur n'est pas dans le groupe `docker` :

```bash
sudo usermod -aG docker $USER
```

Puis déconnecte-toi et reconnecte-toi (ou lance `newgrp docker`).

**`Variable manquante : ...` au démarrage**
Une variable de `.env.example` manque dans ton `.env`. Compare les deux fichiers.

**`Error: Cannot find module ...`**
Les dépendances ne sont pas installées : lance `npm ci` (après `nvm use`).

## Équipe
