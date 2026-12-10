import { PRIORITIES, PRIORITY_LABELS, type Priority } from '@/lib/todo-schemas';

export function SelectPriority({ defaultValue = 'MEDIUM' }: { defaultValue?: Priority }) {
  return (
    <select
      name="priority"
      aria-label="Priorité"
      defaultValue={defaultValue}
      className="h-8 rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {PRIORITIES.map((value) => (
        <option key={value} value={value}>
          {PRIORITY_LABELS[value]}
        </option>
      ))}
    </select>
  );
}
