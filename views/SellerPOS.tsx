
import React, { useState } from 'react';
import { useStore } from '../store';
import { Drink, CartItem } from '../types';
import DrinkGrid from '../components/DrinkGrid';
import QuantityModal from '../components/QuantityModal';
import CartPanel from '../components/CartPanel';

const SellerPOS: React.FC = () => {
  const { drinks, createSale } = useStore();
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredDrinks = drinks.filter(d => 
    d.isActive && d.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (quantity: number) => {
    if (!selectedDrink) return;
    
    setCart(prev => {
      const existing = prev.find(item => item.drink.id === selectedDrink.id);
      if (existing) {
        return prev.map(item => 
          item.drink.id === selectedDrink.id 
            ? { ...item, quantity: Math.min(item.quantity + quantity, selectedDrink.stockQuantity) } 
            : item
        );
      }
      return [...prev, { drink: selectedDrink, quantity }];
    });
    
    setSelectedDrink(null);
  };

  const updateCartQty = (drinkId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.drink.id === drinkId) {
        const newQty = Math.max(1, Math.min(item.quantity + delta, item.drink.stockQuantity));
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (drinkId: string) => {
    setCart(prev => prev.filter(item => item.drink.id !== drinkId));
  };

  const handleValidate = () => {
    try {
      createSale(cart.map(i => ({ drinkId: i.drink.id, quantity: i.quantity })));
      setCart([]);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (err) {
      alert('Erreur: stock insuffisant!');
    }
  };

  return (
    <div className="flex h-full relative">
      <div className="flex-1 flex flex-col bg-slate-50">
        <div className="p-4 bg-white border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="RECHERCHER UNE BOISSON..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-100 border-none rounded-2xl font-bold text-slate-800 focus:ring-2 focus:ring-violet-500 uppercase transition-all"
            />
          </div>
          <button 
             onClick={() => setSearch('')}
             className="p-4 bg-slate-100 text-slate-400 rounded-2xl hover:text-violet-600 font-black"
          >✕</button>
        </div>

        <DrinkGrid drinks={filteredDrinks} onSelect={setSelectedDrink} />
      </div>

      <div className="w-80 lg:w-96 hidden md:block">
        <CartPanel 
          items={cart} 
          onRemove={removeFromCart} 
          onUpdateQty={updateCartQty} 
          onValidate={handleValidate} 
        />
      </div>

      {/* Floating Cart Button for Mobile */}
      {cart.length > 0 && (
        <button 
          onClick={() => {}} // Handle mobile cart drawer later
          className="md:hidden fixed bottom-24 right-6 w-16 h-16 bg-violet-600 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <span className="absolute -top-1 -right-1 bg-red-500 text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
            {cart.length}
          </span>
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>
      )}

      {selectedDrink && (
        <QuantityModal 
          drink={selectedDrink} 
          onClose={() => setSelectedDrink(null)} 
          onAdd={addToCart} 
        />
      )}

      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <div className="bg-green-500 text-white px-8 py-6 rounded-3xl shadow-2xl flex flex-col items-center gap-2 animate-in zoom-in duration-300">
             <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
             </div>
             <span className="text-2xl font-black uppercase tracking-tighter">Vente Réussie !</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerPOS;
