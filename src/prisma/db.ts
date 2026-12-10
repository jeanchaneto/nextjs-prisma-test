// Client Prisma 8 unique, côté serveur uniquement.
import 'server-only';
import mariadb from '@prisma/orm-mariadb/runtime';
import { contractFromJson } from '@prisma/orm-mariadb/static';
import type { Contract } from './contract.d';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL est absente : voir .env (local) ou les variables de la plateforme.');
  }
  return mariadb({
    contract,
    url,
    // Petit pool volontairement (10 par défaut).
    poolOptions: { max: 5 },
  });
}

// En développement, le rechargement à chaud ré-évalue ce module : on garde
// l'instance sur globalThis pour ne pas ouvrir un nouveau pool à chaque fois.
const globalForDb = globalThis as unknown as { __todoDb?: ReturnType<typeof createDb> };

// Création à la première utilisation (et non à l'import) : `next build` peut
// ainsi tourner sans DATABASE_URL, par exemple dans le Dockerfile.
export function getDb() {
  return (globalForDb.__todoDb ??= createDb());
}
