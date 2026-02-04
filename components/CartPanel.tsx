
import React from 'react';
import { CartItem } from '../types';

interface CartPanelProps {
  items: CartItem[];
  onRemove: (drinkId: string) => void;
  onUpdateQty: (drinkId: string, delta: number) => void;
  onValidate: () => void;
}

const CartPanel: React.FC<CartPanelProps> = ({ items, onRemove, onUpdateQty, onValidate }) => {
  const total = items.reduce((acc, item) => acc + (item.drink.priceCents * item.quantity), 0);

  return (
    <div className="bg-white h-full flex flex-col shadow-2xl border-l border-slate-100">
      <div className="p-6 border-b border-slate-50 flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-800">TICKET EN COURS</h2>
        <span className="bg-violet-100 text-violet-700 font-bold px-3 py-1 rounded-full text-sm">
          {items.length} articles
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 hide-scrollbar">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50 space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center">
               <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
               </svg>
            </div>
            <p className="font-bold">Ticket vide</p>
          </div>
        ) : (
          items.map(item => (
            <div key={item.drink.id} className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl group relative">
              <img src={item.drink.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-800 truncate uppercase text-sm">{item.drink.name}</h4>
                <p className="text-xs text-slate-500 font-medium">
                    {(item.drink.priceCents / 100).toFixed(0)} FCFA x {item.quantity}
                </p>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow-sm border border-slate-100 p-1">
                <button 
                  onClick={() => onUpdateQty(item.drink.id, -1)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-violet-600 font-bold"
                >−</button>
                <span className="w-8 text-center font-black text-slate-700">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQty(item.drink.id, 1)}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-violet-600 font-bold"
                >+</button>
              </div>
              <button 
                onClick={() => onRemove(item.drink.id)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 text-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >×</button>
            </div>
          ))
        )}
      </div>

      <div className="p-6 bg-slate-50 border-t border-slate-100 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-slate-500 font-bold text-lg uppercase">Total à payer</span>
          <span className="text-3xl font-black text-violet-600">{(total / 100).toFixed(0)} <small className="text-sm font-bold">FCFA</small></span>
        </div>
        
        <button 
          onClick={onValidate}
          disabled={items.length === 0}
          className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
            items.length === 0 
              ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
              : 'bg-green-500 text-white shadow-green-200 hover:bg-green-600'
          }`}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
          VALIDER LA VENTE
        </button>
      </div>
    </div>
  );
};

export default CartPanel;
