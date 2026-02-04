
import React, { useState } from 'react';
import { Drink } from '../types';

interface QuantityModalProps {
  drink: Drink;
  onClose: () => void;
  onAdd: (quantity: number) => void;
}

const QuantityModal: React.FC<QuantityModalProps> = ({ drink, onClose, onAdd }) => {
  const [qty, setQty] = useState(1);

  const increment = () => {
    if (qty < drink.stockQuantity) setQty(prev => prev + 1);
  };
  
  const decrement = () => {
    if (qty > 1) setQty(prev => prev - 1);
  };

  const quickSelect = [1, 2, 3, 4, 5, 10, 12, 24];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <img src={drink.imageUrl} className="w-16 h-16 rounded-xl object-cover shadow-sm" />
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 uppercase">{drink.name}</h2>
              <p className="text-slate-500 font-medium">Stock disponible: {drink.stockQuantity}</p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={decrement}
              className="w-16 h-16 flex items-center justify-center bg-slate-100 rounded-2xl active:bg-slate-200 transition-colors"
            >
              <span className="text-3xl font-bold text-slate-600">−</span>
            </button>
            <div className="text-6xl font-black text-violet-600 px-8">{qty}</div>
            <button 
              onClick={increment}
              className="w-16 h-16 flex items-center justify-center bg-slate-100 rounded-2xl active:bg-slate-200 transition-colors"
            >
              <span className="text-3xl font-bold text-slate-600">+</span>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-8">
            {quickSelect.map(n => (
              <button
                key={n}
                onClick={() => n <= drink.stockQuantity && setQty(n)}
                className={`py-3 rounded-xl font-bold transition-all ${
                  qty === n ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600'
                } ${n > drink.stockQuantity ? 'opacity-30 cursor-not-allowed' : 'active:scale-95'}`}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="flex gap-4">
            <button 
              onClick={onClose}
              className="flex-1 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-2xl transition-colors"
            >
              Annuler
            </button>
            <button 
              onClick={() => onAdd(qty)}
              className="flex-[2] py-4 bg-violet-600 text-white font-black rounded-2xl shadow-lg shadow-violet-200 active:scale-95 transition-all"
            >
              AJOUTER AU TICKET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuantityModal;
