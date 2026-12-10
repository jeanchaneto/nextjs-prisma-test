// Données de départ fictives : npm run db:seed
// Prisma 8 n'a pas de commande `prisma db seed` : c'est un script ordinaire.
import 'dotenv/config';
import mariadb from '@prisma/orm-mariadb/runtime';
import { contractFromJson } from '@prisma/orm-mariadb/static';
import type { Contract } from '../src/prisma/contract.d';
import contractJson from '../src/prisma/contract.json' with { type: 'json' };

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL est absente.');

const db = mariadb({ contract: contractFromJson<Contract>(contractJson), url });

const existing = await db.orm.Todo.select('id').limit(1).all();
if (existing.length > 0) {
  console.log('La table Todo contient déjà des données : rien à faire.');
} else {
  await db.orm.Todo.create({ title: 'Lire le README', priority: 'HIGH', done: true });
  await db.orm.Todo.create({ title: 'Déployer l’image Docker sur la plateforme', priority: 'MEDIUM' });
  await db.orm.Todo.create({ title: 'Vérifier /api/health derrière le proxy', priority: 'LOW' });
  console.log('3 tâches fictives créées.');
}

// Sans close(), le pool garde le processus ouvert.
await db.close();
