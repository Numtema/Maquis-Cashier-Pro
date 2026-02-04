
import React from 'react';
import { Drink } from '../types';

interface DrinkGridProps {
  drinks: Drink[];
  onSelect: (drink: Drink) => void;
}

const DrinkGrid: React.FC<DrinkGridProps> = ({ drinks, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4 overflow-y-auto max-h-[calc(100vh-200px)] hide-scrollbar">
      {drinks.map((drink) => (
        <button
          key={drink.id}
          onClick={() => onSelect(drink)}
          disabled={drink.stockQuantity <= 0}
          className={`relative flex flex-col items-center bg-white rounded-2xl shadow-sm border-2 overflow-hidden transition-all active:scale-95 ${
            drink.stockQuantity <= 0 
              ? 'opacity-50 grayscale border-slate-200 cursor-not-allowed' 
              : 'border-transparent hover:border-violet-500 hover:shadow-md'
          }`}
        >
          <div className="w-full aspect-square relative overflow-hidden bg-slate-100">
            <img 
              src={drink.imageUrl} 
              alt={drink.name} 
              className="w-full h-full object-cover"
            />
            {drink.stockQuantity <= 0 && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-bold text-sm uppercase px-3 py-1 bg-red-600 rounded-full">Rupture</span>
              </div>
            )}
            {drink.stockQuantity > 0 && drink.stockQuantity < 10 && (
                <div className="absolute top-2 right-2">
                    <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {drink.stockQuantity} restants
                    </span>
                </div>
            )}
          </div>
          <div className="p-3 w-full text-center">
            <h3 className="font-bold text-slate-800 text-sm truncate uppercase">{drink.name}</h3>
            <p className="text-violet-600 font-extrabold text-lg">{(drink.priceCents / 100).toFixed(0)} FCFA</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default DrinkGrid;
