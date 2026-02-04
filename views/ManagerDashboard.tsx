
import React from 'react';
import { useStore } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SaleStatus } from '../types';

const ManagerDashboard: React.FC = () => {
  const { sales, drinks } = useStore();

  const confirmedSales = sales.filter(s => s.status === SaleStatus.CONFIRMED);
  const totalRev = confirmedSales.reduce((acc, s) => acc + s.totalCents, 0);
  const salesTodayCount = confirmedSales.length;

  const chartData = drinks
    .map(d => ({
      name: d.name,
      stock: d.stockQuantity,
      fill: d.stockQuantity < 10 ? '#ef4444' : '#8b5cf6'
    }))
    .slice(0, 10);

  const lowStockDrinks = drinks.filter(d => d.stockQuantity < 10);

  const StatCard = ({ label, value, sub, color }: any) => (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
      <span className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">{label}</span>
      <span className={`text-3xl font-black ${color} tracking-tighter`}>{value}</span>
      <span className="text-slate-400 text-[10px] font-bold mt-2 uppercase">{sub}</span>
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-6 space-y-8 bg-slate-50 hide-scrollbar">
      <header className="flex flex-col gap-2">
        <h2 className="text-3xl font-black text-slate-800 tracking-tighter uppercase">Rapport du Jour</h2>
        <p className="text-slate-400 font-bold">Voici les chiffres actuels du maquis</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          label="Chiffre d'Affaire" 
          value={`${(totalRev / 100).toLocaleString()} FCFA`} 
          sub="Ventes confirmées aujourd'hui"
          color="text-violet-600"
        />
        <StatCard 
          label="Ventes effectuées" 
          value={salesTodayCount} 
          sub="Nombre de tickets validés"
          color="text-slate-800"
        />
        <StatCard 
          label="Alertes Stock" 
          value={lowStockDrinks.length} 
          sub="Articles en stock faible"
          color={lowStockDrinks.length > 0 ? 'text-red-500' : 'text-green-500'}
        />
        <StatCard 
          label="Produits Actifs" 
          value={drinks.length} 
          sub="Total catalogue boissons"
          color="text-slate-800"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Niveaux de Stock</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                <YAxis fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                   itemStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="stock" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-6">Articles à Commander</h3>
          <div className="flex-1 space-y-3">
            {lowStockDrinks.length === 0 ? (
               <div className="h-full flex items-center justify-center text-slate-400 font-bold italic">Stock impeccable ✅</div>
            ) : (
              lowStockDrinks.map(d => (
                <div key={d.id} className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100">
                  <div className="flex items-center gap-3">
                    <img src={d.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold text-slate-800 uppercase text-sm">{d.name}</p>
                      <p className="text-xs text-red-500 font-black">{d.stockQuantity} restants</p>
                    </div>
                  </div>
                  <button className="bg-white text-red-500 font-bold text-xs px-4 py-2 rounded-xl shadow-sm hover:bg-red-500 hover:text-white transition-all uppercase">Commander</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
