// Schémas Zod des formulaires, rattachés aux types générés par Prisma.
//
// `TodoRow` vient de contract.d.ts (généré par `prisma contract emit`).
// Chaque schéma se termine par `satisfies z.ZodType<...>` : si un champ est
// renommé, supprimé ou change de type dans contract.prisma, `npm run build`
// échoue ici tant que le schéma Zod n'est pas mis à jour.
import { z } from 'zod';
import type { Scalars } from '@prisma/orm-mariadb/family-contract/types';
import type { Models } from '@/prisma/contract';

export type TodoRow = Scalars<Models.Todo>;
export type Priority = TodoRow['priority'];

// `satisfies` garantit que la liste couvre exactement les valeurs de l'enum SQL.
export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const satisfies readonly Priority[];
type MissingPriority = Exclude<Priority, (typeof PRIORITIES)[number]>;
// Erreur de compilation si une valeur de l'enum manque dans PRIORITIES.
const allPrioritiesListed: MissingPriority extends never ? true : never = true;
void allPrioritiesListed;

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: 'Basse',
  MEDIUM: 'Normale',
  HIGH: 'Haute',
};

const id = z.coerce.number().int().positive();

// Règles métier : les types ne les vérifient pas, elles restent écrites ici.
// 191 = taille de la colonne `title` (varchar(191)) créée par la migration init.
const title = z
  .string()
  .trim()
  .min(1, 'Le titre est obligatoire.')
  .max(191, 'Le titre ne doit pas dépasser 191 caractères.');

const priority = z.enum(PRIORITIES, { error: 'Priorité inconnue.' });

export const createTodoSchema = z.object({ title, priority }) satisfies z.ZodType<
  Pick<TodoRow, 'title' | 'priority'>
>;

export const updateTodoSchema = z.object({ id, title, priority }) satisfies z.ZodType<
  Pick<TodoRow, 'id' | 'title' | 'priority'>
>;

export const toggleTodoSchema = z.object({
  id,
  done: z.enum(['true', 'false']).transform((v) => v === 'true'),
}) satisfies z.ZodType<Pick<TodoRow, 'id' | 'done'>>;

export const deleteTodoSchema = z.object({ id }) satisfies z.ZodType<Pick<TodoRow, 'id'>>;
