# Résa

Résa est une application web de réservation des salles du campus.

## Prérequis

| Outil                                                                 | Version                                   | Pourquoi                                          |
| --------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------- |
| [Git](https://git-scm.com/)                                           | récente                                   | cloner le dépôt                                   |
| [Docker](https://docs.docker.com/get-docker/) + Docker Compose **v2** | Compose v2 (`docker compose`, sans tiret) | lancer l'application et PostgreSQL                |
| [Node.js](https://nodejs.org/)                                        | **26** (voir `.nvmrc`)                    | hooks Git (Lab 2) et développement hors conteneur |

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
Le port 3000 (application) ou 5432 (PostgreSQL) est déjà pris par un autre programme. Change `PORT` ou `PGPORT` dans ton `.env`, puis relance.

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

## Contribuer

On ne pousse jamais directement sur `main` : chaque modification part d'un ticket et passe par une pull request.

1. **Une branche par ticket**, créée depuis `main` à jour, nommée `type/numero-description` :

   ```bash
   git switch main
   git pull
   git switch -c fix/11-injection-sql
   ```

2. **Des messages de commit au format [Conventional Commits](https://www.conventionalcommits.org/fr/)** : `type: description`, par exemple `feat: ajouter la recherche` ou `fix: corriger le chevauchement`. Types courants : `feat`, `fix`, `docs`, `chore`, `refactor`, `test`.
3. **Une pull request par ticket**, avec `Closes #n` dans la description, relue et approuvée par un·e coéquipier·e, puis fusionnée en **squash merge**.
4. **Les hooks Git sont installés par `npm install`** (script `prepare`, avec Husky) :
   - `commit-msg` : commitlint refuse un message qui ne respecte pas Conventional Commits ;
   - `pre-commit` : refuse tout `.env`, puis lint-staged lance ESLint, Prettier et secretlint sur les fichiers indexés.

Commandes utiles : `npm run lint` (vérifier le code) et `npm run format` (formater tout le projet).

## Équipe
