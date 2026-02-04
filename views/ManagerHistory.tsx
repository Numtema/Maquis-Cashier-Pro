
import React from 'react';
import { useStore } from '../store';
import { SaleStatus } from '../types';

const ManagerHistory: React.FC = () => {
  const { sales, cancelSale } = useStore();

  const exportToCSV = () => {
    if (sales.length === 0) return;

    const headers = ["ID Vente", "Date", "Statut", "Articles", "Total (FCFA)"];
    const rows = sales.map(sale => [
      sale.id,
      new Date(sale.createdAt).toLocaleString(),
      sale.status === SaleStatus.CONFIRMED ? "CONFIRME" : "ANNULE",
      sale.items.map(item => `${item.quantity}x ${item.drinkName}`).join(" | "),
      (sale.totalCents / 100).toFixed(0)
    ]);

    const csvContent = [
      headers.join(";"),
      ...rows.map(row => row.join(";"))
    ].join("\n");

    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `ventes_maquis_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <header className="p-6 border-b border-slate-200 bg-white flex justify-between items-center">
         <div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Historique des Ventes</h2>
            <p className="text-slate-400 text-xs font-bold uppercase">Journal d'activité complet</p>
         </div>
         <div className="flex gap-2">
            <button className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl font-bold text-sm uppercase">Filtre</button>
            <button 
              onClick={exportToCSV}
              className="bg-violet-600 text-white px-4 py-2 rounded-xl font-bold text-sm uppercase shadow-lg shadow-violet-100 active:scale-95 transition-all"
            >
              Exporter CSV
            </button>
         </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 hide-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sales.map(sale => (
            <div 
              key={sale.id} 
              className={`bg-white rounded-3xl p-6 shadow-sm border border-slate-100 relative overflow-hidden transition-all ${
                sale.status === SaleStatus.CANCELED ? 'opacity-60 bg-slate-50 border-dashed' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">N° {sale.id}</span>
                   <span className="text-xs font-bold text-slate-500">
                    {new Date(sale.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • 
                    {new Date(sale.createdAt).toLocaleDateString()}
                   </span>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  sale.status === SaleStatus.CONFIRMED ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}>
                  {sale.status === SaleStatus.CONFIRMED ? 'Confirmé' : 'Annulé'}
                </div>
              </div>

              <div className="space-y-2 mb-6 border-t border-slate-50 pt-4">
                {sale.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600 font-medium uppercase">{item.quantity}x {item.drinkName}</span>
                    <span className="text-slate-800 font-bold">{(item.lineCents / 100).toFixed(0)} F</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">Total</p>
                  <p className="text-2xl font-black text-violet-600 tracking-tighter">{(sale.totalCents / 100).toLocaleString()} <small className="text-[10px] font-bold">FCFA</small></p>
                </div>
                {sale.status === SaleStatus.CONFIRMED && (
                  <button 
                    onClick={() => { if(confirm('Annuler cette vente ?')) cancelSale(sale.id); }}
                    className="text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl font-bold text-[10px] uppercase border border-red-100 transition-colors"
                  >
                    Annuler
                  </button>
                )}
              </div>
              
              {sale.status === SaleStatus.CANCELED && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="border-4 border-red-500 text-red-500 font-black text-4xl uppercase -rotate-12 px-4 py-1 opacity-20">ANNULÉE</div>
                  </div>
              )}
            </div>
          ))}
          
          {sales.length === 0 && (
            <div className="col-span-full h-64 flex flex-col items-center justify-center text-slate-300">
               <svg className="w-20 h-20 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 17v-2m3 2v-4m3 2v-6m-9 9h12a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
               <p className="font-bold text-lg">Aucune vente enregistrée</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManagerHistory;
