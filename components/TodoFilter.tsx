'use client';

import { Filter } from '@/types/todo';

interface Props {
  filter: Filter;
  onChange: (filter: Filter) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

const tabs: { value: Filter; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'active', label: '未完了' },
  { value: 'completed', label: '完了済み' },
];

export default function TodoFilter({ filter, onChange, activeCount, completedCount, totalCount }: Props) {
  const counts: Record<Filter, number> = {
    all: totalCount,
    active: activeCount,
    completed: completedCount,
  };

  return (
    <div className="flex border-b border-slate-100">
      {tabs.map(({ value, label }) => {
        const isActive = filter === value;
        const count = counts[value];
        return (
          <button
            key={value}
            onClick={() => onChange(value)}
            className={`relative flex-1 py-2.5 text-sm font-medium transition-colors ${
              isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {label}
            {count > 0 && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-indigo-100 text-indigo-600'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {count}
              </span>
            )}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
