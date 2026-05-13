'use client';

import { useState, useRef } from 'react';
import { Priority } from '@/types/todo';

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: 'high', label: '高', color: 'text-red-500' },
  { value: 'medium', label: '中', color: 'text-amber-500' },
  { value: 'low', label: '低', color: 'text-blue-400' },
];

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText('');
    inputRef.current?.focus();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border-b border-slate-100">
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="新しいタスクを入力..."
        autoFocus
        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition-all text-slate-800 placeholder-slate-400 text-sm mb-2"
      />
      <div className="flex gap-2">
        <select
          value={priority}
          onChange={e => setPriority(e.target.value as Priority)}
          className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-400 outline-none text-sm bg-white cursor-pointer text-slate-700"
        >
          {priorities.map(p => (
            <option key={p.value} value={p.value}>
              優先度:{p.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={!text.trim()}
          className="flex-1 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-medium text-sm"
        >
          追加
        </button>
      </div>
    </form>
  );
}
