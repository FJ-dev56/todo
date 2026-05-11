import { Todo } from '@/types/todo';
import TodoItem from './TodoItem';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete, onUpdate }: Props) {
  if (todos.length === 0) {
    return (
      <div className="py-16 text-center text-slate-400">
        <div className="text-5xl mb-3">✓</div>
        <p className="text-sm">タスクがありません</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 max-h-[28rem] overflow-y-auto">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
