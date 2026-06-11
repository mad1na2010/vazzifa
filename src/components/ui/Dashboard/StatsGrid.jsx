import React from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const StatsGrid = ({ income, expense, balance }) => {
  const cards = [
    { title: 'Umumiy Balans', value: balance, icon: <Wallet />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Jami Kirim', value: income, icon: <ArrowUpRight />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: 'Jami Chiqim', value: expense, icon: <ArrowDownRight />, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, i) => (
        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className={`p-4 rounded-2xl ${card.bg} ${card.color}`}>{card.icon}</div>
          <div>
            <p className="text-slate-500 text-sm">{card.title}</p>
            <p className="text-2xl font-bold text-slate-800">
              ${card.value.toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};