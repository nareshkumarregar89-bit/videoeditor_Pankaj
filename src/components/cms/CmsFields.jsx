import React from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react';

export function TextField({ label, value, onChange, placeholder = '', type = 'text' }) {
  return (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 text-xs focus:bg-white focus:border-zinc-950 outline-none"
      />
    </div>
  );
}

export function TextAreaField({ label, value, onChange, rows = 3, placeholder = '' }) {
  return (
    <div>
      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 text-xs focus:bg-white focus:border-zinc-950 outline-none resize-y"
      />
    </div>
  );
}

export function StringListEditor({ label, items = [], onChange, addLabel = 'Add Item', multiline = false }) {
  const updateItem = (idx, nextVal) => {
    const next = [...items];
    next[idx] = nextVal;
    onChange(next);
  };

  const removeItem = (idx) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => {
    onChange([...items, '']);
  };

  return (
    <div className="space-y-2 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">
          {label} ({items.length})
        </label>
        <button
          type="button"
          onClick={addItem}
          className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-black text-white text-[11px] font-bold inline-flex items-center gap-1"
        >
          <Plus className="w-3 h-3 text-amber-400" />
          {addLabel}
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                rows={2}
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:border-zinc-950 outline-none resize-y"
              />
            ) : (
              <input
                type="text"
                value={item}
                onChange={(e) => updateItem(idx, e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 focus:border-zinc-950 outline-none"
              />
            )}
            <button
              type="button"
              onClick={() => removeItem(idx)}
              className="p-2 rounded-xl bg-white border border-zinc-200 hover:bg-red-50 hover:border-red-200 text-zinc-500 hover:text-red-700"
              title="Remove"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ObjectListEditor({
  label,
  items = [],
  onChange,
  createEmptyItem,
  renderItem,
  addLabel = 'Add Item',
}) {
  const moveItem = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const updateItem = (idx, patch) => {
    const next = items.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChange(next);
  };

  const removeItem = (idx) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => {
    onChange([...items, createEmptyItem()]);
  };

  return (
    <div className="space-y-3 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">
          {label} ({items.length})
        </label>
        <button
          type="button"
          onClick={addItem}
          className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-black text-white text-[11px] font-bold inline-flex items-center gap-1"
        >
          <Plus className="w-3.5 h-3.5 text-amber-400" />
          {addLabel}
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={item.id || idx} className="p-3.5 rounded-xl bg-white border border-zinc-200 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
              <span className="text-[11px] font-mono font-bold text-zinc-500">
                #{idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-800 disabled:opacity-30"
                  title="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-800 disabled:opacity-30"
                  title="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-red-600"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {renderItem(item, (patch) => updateItem(idx, patch), idx)}
          </div>
        ))}
      </div>
    </div>
  );
}
