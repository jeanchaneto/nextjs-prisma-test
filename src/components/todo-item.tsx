'use client';

import { useActionState, useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import { deleteTodo, toggleTodo, updateTodo, type ActionState } from '@/app/actions';
import { FormErrors } from '@/components/form-errors';
import { SelectPriority } from '@/components/select-priority';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PRIORITY_LABELS, type TodoRow } from '@/lib/todo-schemas';

export type TodoItemData = Pick<TodoRow, 'id' | 'title' | 'done' | 'priority'> & {
  createdAtLabel: string;
};

const initialState: ActionState = { ok: true };

export function TodoItem({ todo }: { todo: TodoItemData }) {
  const [editing, setEditing] = useState(false);
  const [state, formAction, pending] = useActionState(
    async (prev: ActionState, formData: FormData) => {
      const next = await updateTodo(prev, formData);
      if (next.ok) setEditing(false);
      return next;
    },
    initialState,
  );

  if (editing) {
    return (
      <li className="flex flex-col gap-2 py-3">
        <form action={formAction} className="flex gap-2">
          <input type="hidden" name="id" value={todo.id} />
          <Input name="title" defaultValue={todo.title} aria-label="Titre de la tâche" autoFocus />
          <SelectPriority defaultValue={todo.priority} />
          <Button type="submit" size="sm" disabled={pending}>
            Enregistrer
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Annuler"
            onClick={() => setEditing(false)}
          >
            <X />
          </Button>
        </form>
        <FormErrors errors={state.errors} />
      </li>
    );
  }

  return (
    <li className="flex items-center gap-3 py-3">
      <form action={toggleTodo}>
        <input type="hidden" name="id" value={todo.id} />
        <input type="hidden" name="done" value={String(!todo.done)} />
        <Button
          type="submit"
          size="icon"
          variant={todo.done ? 'default' : 'outline'}
          role="checkbox"
          aria-checked={todo.done}
          aria-label={todo.done ? 'Marquer comme à faire' : 'Marquer comme terminée'}
        >
          {todo.done ? <Check /> : null}
        </Button>
      </form>

      <div className="min-w-0 flex-1">
        <p className={todo.done ? 'truncate text-muted-foreground line-through' : 'truncate'}>
          {todo.title}
        </p>
        <p className="text-xs text-muted-foreground">Créée le {todo.createdAtLabel}</p>
      </div>

      <Badge variant={todo.priority === 'HIGH' ? 'destructive' : 'secondary'}>
        {PRIORITY_LABELS[todo.priority]}
      </Badge>

      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Modifier"
        onClick={() => setEditing(true)}
      >
        <Pencil />
      </Button>

      <form action={deleteTodo}>
        <input type="hidden" name="id" value={todo.id} />
        <Button type="submit" size="icon" variant="ghost" aria-label="Supprimer">
          <Trash2 />
        </Button>
      </form>
    </li>
  );
}
