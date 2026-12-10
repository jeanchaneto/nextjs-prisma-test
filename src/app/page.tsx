import { Suspense } from 'react';
import { AddTodoForm } from '@/components/add-todo-form';
import { TodoList } from '@/components/todo-list';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 p-6">
      <Card>
        <CardHeader>
          <CardTitle>Liste de tâches</CardTitle>
          <CardDescription>Application de test Next.js + Prisma — données fictives.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <AddTodoForm />
          <Suspense fallback={<p className="py-6 text-center text-sm text-muted-foreground">Chargement…</p>}>
            <TodoList />
          </Suspense>
        </CardContent>
      </Card>
    </main>
  );
}
