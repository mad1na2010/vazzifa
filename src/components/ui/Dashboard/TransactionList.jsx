import React from 'react';
import { Trash2 } from 'lucide-react';

export const TransactionList = ({ items, onDelete }) => {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-full">
      <h3 className="font-bold text-lg mb-6 text-slate-800">Oxirgi amallar</h3>
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        {items.length === 0 && <p className="text-slate-400 text-center py-10">Hali ma'lumot yo'q</p>}
        {items.map((item) => (
          <div key={item.id} className="group flex justify-between items-center p-3 hover:bg-slate-50 rounded-2xl transition">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${item.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              <div>
                <p className="font-medium text-slate-800 text-sm">{item.title}</p>
                <p className="text-xs text-slate-400">{item.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${item.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {item.type === 'income' ? '+' : '-'}${item.amount}
              </span>
              <button onClick={() => onDelete(item.id)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};