import React from "react";
import { ArrowUp, ArrowDown, GripVertical } from "lucide-react";

const ReorderList = ({ items, onReorder, renderItem, keyExtractor = (item) => item.id }) => {
  const moveUp = (index) => {
    if (index === 0) return;
    const newItems = [...items];
    const temp = newItems[index - 1];
    newItems[index - 1] = newItems[index];
    newItems[index] = temp;
    onReorder(newItems);
  };

  const moveDown = (index) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[index + 1];
    newItems[index + 1] = newItems[index];
    newItems[index] = temp;
    onReorder(newItems);
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={keyExtractor(item)}
          className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all group"
        >
          {/* Index & Reorder Controls */}
          <div className="flex items-center gap-1 shrink-0 text-slate-500">
            <span className="w-6 text-center text-xs font-bold text-slate-400">
              #{index + 1}
            </span>
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => moveUp(index)}
                disabled={index === 0}
                className="p-1 hover:bg-slate-800 hover:text-white rounded disabled:opacity-20 transition-colors"
                title="Pindah ke atas"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => moveDown(index)}
                disabled={index === items.length - 1}
                className="p-1 hover:bg-slate-800 hover:text-white rounded disabled:opacity-20 transition-colors"
                title="Pindah ke bawah"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Item Content */}
          <div className="flex-1 min-w-0">
            {renderItem ? renderItem(item, index) : <span>{item.title || item.name}</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReorderList;

