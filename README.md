# Next.js Prisma Test

Une simple application de liste de tâches (todo) pour tester **Next.js** et **Prisma** avec une base **MariaDB**. Toutes les données sont fictives, il n'y a pas d'authentification.

- **Application** : Next.js 16 (App Router, TypeScript)
- **Accès aux données** : Prisma 8 (version candidate, versions épinglées dans `package.json`)
- **Base** : MariaDB, dans Docker en local

## Prérequis

- **Docker** (Docker Desktop sur Mac et Windows)
- **Node.js 22.18 ou plus récent** et npm
- Les ports **3308** (MariaDB locale) et **3000** (application) libres

Les commandes sont identiques sur macOS, Linux et Windows.

## Faire tourner le projet en local

### 1. Installer les dépendances

```bash
npm install
```

### 2. Démarrer MariaDB dans Docker

```bash
docker compose up -d
```

Crée le conteneur `todo-poc-db` (port 3308) avec une base vide `todo_poc`. Il est prêt quand `docker compose ps` affiche `healthy`.

### 3. Créer les tables

```bash
npm run db:migrate
```

### 4. Insérer 3 tâches d'exemple (facultatif)

```bash
npm run db:seed
```

### 5. Lancer l'application

```bash
npm run dev
```

Ouvrir <http://localhost:3000>.

### Arrêter

`Ctrl+C` pour l'application, puis :

```bash
docker compose down
```

Les données sont conservées. Pour les effacer aussi : `docker compose down -v`.

## Configuration

Aucune configuration n'est nécessaire en local : le fichier `.env` est **commité volontairement** et ne contient que des valeurs factices de développement. Il ne doit jamais recevoir d'identifiants de recette ou de production.

| Variable           | Valeur locale                                   | Rôle                                                          |
| ------------------ | ----------------------------------------------- | ------------------------------------------------------------- |
| `DATABASE_URL`     | `mysql://root:localdev@localhost:3308/todo_poc` | Connexion de l'application à la base                          |
| `DB_ROOT_PASSWORD` | `localdev`                                      | Mot de passe root de la MariaDB locale (`docker-compose.yml`) |

## Consulter la base

Interface web (Prisma Studio) sur <http://localhost:5555> :

```bash
npm run db:studio
```

Ou en ligne de commande (mot de passe : `localdev`) :

```bash
docker compose exec db mariadb -u root -p todo_poc
```

## Pour le déploiement

Le projet utilise **MariaDB** (protocole MySQL) — **à confirmer** avec l'équipe infra. Un seul point d'attention : Prisma 8 demande **MariaDB 10.11 ou plus récent**.

Ce dont l'application a besoin :

- la variable d'environnement `DATABASE_URL`, fournie par la plateforme (le `.env` n'entre pas dans l'image Docker) ;
- les migrations appliquées avant le démarrage : `npx prisma db migrate` ;
- un point de contrôle : `GET /api/health` répond `200` si la base est joignable, `503` sinon.

Un `Dockerfile` (Node 22) est fourni comme point de départ : `docker build -t nextjs-prisma-test .` produit l'image de l'application, écoutant sur le port 3000.

Documentation officielle de Next.js :

- [Déployer une application Next.js](https://nextjs.org/docs/app/getting-started/deploying) — les modes possibles (serveur Node, conteneur Docker)
- [Guide d'auto-hébergement](https://nextjs.org/docs/app/guides/self-hosting) — proxy inverse, cache, variables d'environnement, plusieurs instances
- [Option `output: 'standalone'`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) — le mode de build utilisé par le `Dockerfile`

## Modifier le schéma

Le schéma de la base est décrit dans `src/prisma/contract.prisma`. Après une modification :

```bash
npm run db:emit
```

```bash
npm run db:plan -- --name nom_du_changement
```

```bash
npm run db:migrate
```

La première commande régénère les types TypeScript, la deuxième crée la migration (dossier `migrations/`, à commiter), la troisième l'applique à la base locale. Si la validation des formulaires (`src/lib/todo-schemas.ts`) ne correspond plus au schéma, `npm run build` échoue et indique où.
