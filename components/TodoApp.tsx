'use client';

import { useState, useEffect, useMemo } from 'react';
import { Todo, Filter, Priority } from '@/types/todo';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFilter from './TodoFilter';

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('todos');
      if (saved) setTodos(JSON.parse(saved));
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = (text: string, priority: Priority) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
      priority,
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const updateTodo = (id: string, text: string) => {
    setTodos(prev =>
      prev.map(todo => todo.id === id ? { ...todo, text } : todo)
    );
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  if (!isLoaded) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <TodoInput onAdd={addTodo} />
      <TodoFilter
        filter={filter}
        onChange={setFilter}
        activeCount={activeCount}
        completedCount={completedCount}
        totalCount={todos.length}
      />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onUpdate={updateTodo}
      />
      {todos.length > 0 && (
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <span>
            残り <strong className="text-indigo-600">{activeCount}</strong> 件
          </span>
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-red-400 hover:text-red-600 transition-colors text-sm"
            >
              完了済みを削除 ({completedCount})
            </button>
          )}
        </div>
      )}
    </div>
  );
}
