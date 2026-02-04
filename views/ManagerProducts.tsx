
import React, { useState } from 'react';
import { useStore } from '../store';
import { Drink } from '../types';

const ManagerProducts: React.FC = () => {
  const { drinks, upsertDrink, deleteDrink } = useStore();
  const [editingDrink, setEditingDrink] = useState<Partial<Drink> | null>(null);

  const activeDrinks = drinks.filter(d => d.isActive);

  const exportToCSV = () => {
    if (activeDrinks.length === 0) return;

    const headers = ["ID", "Nom", "Prix (FCFA)", "Stock Actuel"];
    const rows = activeDrinks.map(drink => [
      drink.id,
      drink.name,
      (drink.priceCents / 100).toFixed(0),
      drink.stockQuantity
    ]);

    const csvContent = [
      headers.join(";"),
      ...rows.map(row => row.join(";"))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `catalogue_produits_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDrink) {
      upsertDrink(editingDrink);
      setEditingDrink(null);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <header className="p-6 border-b border-slate-200 bg-white flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Catalogue Boissons</h2>
          <p className="text-slate-400 text-xs font-bold uppercase">Gérer vos produits et tarifs</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={exportToCSV}
            className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-black text-sm uppercase hover:bg-slate-200 active:scale-95 transition-all"
          >
            Exporter CSV
          </button>
          <button 
            onClick={() => setEditingDrink({ name: '', priceCents: 1000, stockQuantity: 0 })}
            className="bg-violet-600 text-white px-6 py-3 rounded-2xl font-black text-sm uppercase shadow-xl shadow-violet-100 flex items-center gap-2 active:scale-95 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
            Nouveau Produit
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 hide-scrollbar">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeDrinks.map(drink => (
            <div key={drink.id} className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="relative aspect-square">
                <img src={drink.imageUrl} className="w-full h-full object-cover" alt={drink.name} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button 
                    onClick={() => setEditingDrink(drink)}
                    className="p-3 bg-white text-violet-600 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button 
                    onClick={() => { if(confirm('Désactiver ce produit ?')) deleteDrink(drink.id); }}
                    className="p-3 bg-white text-red-500 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="font-black text-slate-800 uppercase text-lg">{drink.name}</h3>
                <p className="text-violet-600 font-black text-xl">{(drink.priceCents / 100).toLocaleString()} FCFA</p>
                <div className="mt-4 inline-flex items-center gap-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                  <span className={`w-2 h-2 rounded-full ${drink.stockQuantity < 10 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{drink.stockQuantity} en stock</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingDrink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">
                  {editingDrink.id ? 'Modifier Produit' : 'Nouveau Produit'}
                </h2>
                <button onClick={() => setEditingDrink(null)} className="text-slate-400 hover:text-slate-600">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom de la boisson</label>
                  <input
                    type="text"
                    required
                    value={editingDrink.name}
                    onChange={e => setEditingDrink({...editingDrink, name: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
                    placeholder="ex: Beaufort Lager 33cl"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Prix de vente (FCFA)</label>
                    <input
                      type="number"
                      required
                      value={editingDrink.priceCents ? editingDrink.priceCents / 100 : ''}
                      onChange={e => setEditingDrink({...editingDrink, priceCents: Number(e.target.value) * 100})}
                      className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Stock Initial</label>
                    <input
                      type="number"
                      required
                      disabled={!!editingDrink.id}
                      value={editingDrink.stockQuantity}
                      onChange={e => setEditingDrink({...editingDrink, stockQuantity: Number(e.target.value)})}
                      className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">URL de l'image</label>
                  <input
                    type="text"
                    value={editingDrink.imageUrl}
                    onChange={e => setEditingDrink({...editingDrink, imageUrl: e.target.value})}
                    className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
                    placeholder="Lien vers une image..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-violet-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl shadow-violet-100 active:scale-95 transition-all mt-4 tracking-tighter"
                >
                  ENREGISTRER LE PRODUIT
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerProducts;
