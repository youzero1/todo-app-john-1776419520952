'use client';

import { FilterType } from '@/app/page';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeTodoCount: number;
  completedTodoCount: number;
  onClearCompleted: () => void;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  completedTodoCount,
  onClearCompleted,
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              filter === f.value
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedTodoCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-gray-400 hover:text-red-400 transition font-medium"
        >
          Clear completed ({completedTodoCount})
        </button>
      )}
    </div>
  );
}
