'use server';

// Server Actions : toutes les écritures passent par ici.
// Chaque action valide ses entrées avec Zod avant de toucher la base.
import { refresh } from 'next/cache';
import { z } from 'zod';
import { getDb } from '@/prisma/db';
import {
  createTodoSchema,
  deleteTodoSchema,
  toggleTodoSchema,
  updateTodoSchema,
} from '@/lib/todo-schemas';

export type ActionState = { ok: boolean; errors?: string[] };

function invalid(error: z.ZodError): ActionState {
  return { ok: false, errors: error.issues.map((issue) => issue.message) };
}

export async function createTodo(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = createTodoSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);

  await getDb().orm.Todo.create(parsed.data);
  refresh();
  return { ok: true };
}

export async function updateTodo(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = updateTodoSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error);

  const { id, ...data } = parsed.data;
  await getDb().orm.Todo.where({ id }).update(data);
  refresh();
  return { ok: true };
}

export async function toggleTodo(formData: FormData): Promise<void> {
  const { id, done } = toggleTodoSchema.parse(Object.fromEntries(formData));
  await getDb().orm.Todo.where({ id }).update({ done });
  refresh();
}

export async function deleteTodo(formData: FormData): Promise<void> {
  const { id } = deleteTodoSchema.parse(Object.fromEntries(formData));
  await getDb().orm.Todo.where({ id }).delete();
  refresh();
}
