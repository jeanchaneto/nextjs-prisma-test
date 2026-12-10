// Point de contrôle pour l'infra : 200 si la base répond et que la table
// Todo existe (migrations appliquées), 503 sinon.
import { connection } from 'next/server';
import { getDb } from '@/prisma/db';

export async function GET() {
  // Toujours exécutée à la requête, jamais pré-rendue au build.
  await connection();
  try {
    await getDb().orm.Todo.select('id').limit(1).all();
    return Response.json({ status: 'ok', database: 'up' });
  } catch (error) {
    console.error('[health] base de données injoignable', error);
    return Response.json({ status: 'error', database: 'down' }, { status: 503 });
  }
}
