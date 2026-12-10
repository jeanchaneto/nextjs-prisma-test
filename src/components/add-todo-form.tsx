'use client';

import { useActionState } from 'react';
import { createTodo, type ActionState } from '@/app/actions';
import { FormErrors } from '@/components/form-errors';
import { SelectPriority } from '@/components/select-priority';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const initialState: ActionState = { ok: true };

export function AddTodoForm() {
  const [state, formAction, pending] = useActionState(createTodo, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Input name="title" placeholder="Nouvelle tâche…" aria-label="Titre de la tâche" />
        <SelectPriority />
        <Button type="submit" disabled={pending}>
          Ajouter
        </Button>
      </div>
      <FormErrors errors={state.errors} />
    </form>
  );
}
