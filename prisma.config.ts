// Configuration de la CLI Prisma 8 (contrat, connexion, migrations).
// La CLI ne charge pas .env toute seule : c'est le rôle de cet import.
import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-mariadb/config';
import { definePrismaConfig } from 'prisma/config';

export default definePrismaConfig({
  orm: ormConfig({
    // Source de vérité du schéma. `prisma contract emit` génère à côté
    // contract.json et contract.d.ts (ne pas les modifier à la main).
    contract: './src/prisma/contract.prisma',
    db: {
      connection: process.env['DATABASE_URL']!,
    },
    migrations: { dir: 'migrations' },
  }),
});
