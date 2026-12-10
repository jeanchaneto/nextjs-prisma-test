import { connection } from 'next/server';
import { getDb } from '@/prisma/db';
import { TodoItem } from '@/components/todo-item';

const dateFormat = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'short',
  timeStyle: 'short',
  timeZone: 'Europe/Paris',
});

export async function TodoList() {
  // Lecture en base à chaque requête : jamais pré-rendue au build.
  await connection();

  const todos = await getDb().orm.Todo.orderBy((todo) => todo.createdAt.desc()).all();

  if (todos.length === 0) {
    return <p className="py-6 text-center text-sm text-muted-foreground">Aucune tâche pour le moment.</p>;
  }

  return (
    <ul className="divide-y">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={{
            id: todo.id,
            title: todo.title,
            done: todo.done,
            priority: todo.priority,
            createdAtLabel: dateFormat.format(todo.createdAt),
          }}
        />
      ))}
    </ul>
  );
}
