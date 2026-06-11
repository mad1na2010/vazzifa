import React, { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { StatsGrid } from './components/Dashboard/StatsGrid';
import { TransactionList } from './components/Dashboard/TransactionList';
import { Plus } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useLocalStorage('zen_data', []);
  const [formData, setFormData] = useState({ title: '', amount: '', type: 'expense', category: 'Oziq-ovqat' });

  // useMemo - Performance uchun (Faqat tranzaksiya o'zgarganda hisoblaydi)
  const stats = useMemo(() => {
    return transactions.reduce((acc, t) => {
      const val = Number(t.amount);
      if (t.type === 'income') acc.income += val;
      else acc.expense += val;
      acc.balance = acc.income - acc.expense;
      return acc;
    }, { income: 0, expense: 0, balance: 0 });
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;
    
    const newTx = { ...formData, id: Date.now(), amount: Number(formData.amount), date: new Date().toLocaleDateString() };
    setTransactions([...transactions, newTx]);
    setFormData({ title: '', amount: '', type: 'expense', category: 'Oziq-ovqat' });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-10 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-black text-indigo-600 italic">ZEN <span className="text-slate-800">FINANCE</span></h1>
        </header>

        <StatsGrid {...stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Forma Qismi */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-fit">
            <h3 className="font-bold mb-6">Yangi operatsiya</h3>
            <form onSubmit={addTransaction} className="space-y-4">
              <input 
                type="text" placeholder="Nomi" className="w-full p-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-indigo-500 transition"
                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
              />
              <input 
                type="number" placeholder="Summa" className="w-full p-3 bg-slate-50 rounded-xl outline-none border border-transparent focus:border-indigo-500 transition"
                value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})}
              />
              <select 
                className="w-full p-3 bg-slate-50 rounded-xl outline-none"
                value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
              >
                <option value="expense">Chiqim</option>
                <option value="income">Kirim</option>
              </select>
              <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
                <Plus size={20}/> Qo'shish
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <TransactionList items={transactions} onDelete={deleteTransaction} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;