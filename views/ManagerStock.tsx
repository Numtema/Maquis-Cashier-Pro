
import React, { useState } from 'react';
import { useStore } from '../store';
import { MovementType } from '../types';

const ManagerStock: React.FC = () => {
  const { drinks, movements, addStock } = useStore();
  const [selectedDrinkId, setSelectedDrinkId] = useState('');
  const [amount, setAmount] = useState<number>(0);
  const [reason, setReason] = useState('Arrivage Brasseries');

  const activeDrinks = drinks.filter(d => d.isActive);

  const exportMovementsToCSV = () => {
    if (movements.length === 0) return;

    const headers = ["ID", "Produit", "Type", "Quantité", "Motif", "Date"];
    const rows = movements.map(m => {
      const drink = drinks.find(d => d.id === m.drinkId);
      return [
        m.id,
        drink?.name || "Inconnu",
        m.type === MovementType.IN ? "ENTREE" : "SORTIE",
        m.quantity,
        m.reason,
        new Date(m.createdAt).toLocaleString()
      ];
    });

    const csvContent = [
      headers.join(";"),
      ...rows.map(row => row.join(";"))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `mouvements_stock_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDrinkId || amount <= 0) return;
    addStock(selectedDrinkId, amount, reason);
    setAmount(0);
    alert('Stock mis à jour avec succès !');
  };

  return (
    <div className="h-full flex flex-col md:flex-row bg-slate-50 overflow-hidden">
      <div className="flex-1 p-6 overflow-y-auto space-y-8 hide-scrollbar">
        <header className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Entrées de Stock</h2>
            <p className="text-slate-400 text-xs font-bold uppercase">Enregistrer les nouveaux arrivages</p>
          </div>
          <button 
            onClick={exportMovementsToCSV}
            className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl font-bold text-xs uppercase hover:bg-slate-200 active:scale-95 transition-all"
          >
            Exporter Historique
          </button>
        </header>

        <form onSubmit={handleAddStock} className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Choisir la Boisson</label>
              <select 
                value={selectedDrinkId} 
                onChange={e => setSelectedDrinkId(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none appearance-none"
              >
                <option value="">-- Sélectionner --</option>
                {activeDrinks.map(d => (
                  <option key={d.id} value={d.id}>{d.name.toUpperCase()} (Restant: {d.stockQuantity})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Quantité à ajouter</label>
              <input
                type="number"
                value={amount || ''}
                onChange={e => setAmount(Number(e.target.value))}
                placeholder="ex: 24"
                className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Motif / Justificatif</label>
            <input
              type="text"
              value={reason}
              onChange={e => setReason(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-green-500 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-green-100 active:scale-95 transition-all mt-4 tracking-tighter"
          >
            VALIDER L'ARRIVAGE
          </button>
        </form>

        <section className="space-y-4">
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter">État actuel des Casiers</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {activeDrinks.map(d => (
              <div key={d.id} className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center gap-3">
                 <img src={d.imageUrl} className="w-10 h-10 rounded-xl object-cover" />
                 <div>
                    <p className="text-[10px] font-black text-slate-800 uppercase truncate">{d.name}</p>
                    <p className={`text-sm font-black ${d.stockQuantity < 10 ? 'text-red-500' : 'text-green-500'}`}>{d.stockQuantity} unités</p>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="w-full md:w-96 bg-white border-l border-slate-100 flex flex-col">
        <div className="p-6 border-b border-slate-50">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Historique Mouvements</h3>
          <p className="text-slate-400 text-[10px] font-bold uppercase">Entrées et sorties récentes</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
          {movements.map(m => {
            const drink = drinks.find(d => d.id === m.drinkId);
            return (
              <div key={m.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${m.type === MovementType.IN ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
                   {m.type === MovementType.IN ? '+' : '-'}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 truncate text-xs uppercase">{drink?.name || 'Inconnu'}</h4>
                  <p className="text-[10px] text-slate-500 font-medium italic">{m.reason}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-700">{m.quantity}</p>
                  <p className="text-[8px] font-bold text-slate-400">{new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ManagerStock;
