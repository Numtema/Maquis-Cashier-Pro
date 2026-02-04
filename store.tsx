
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Drink, Sale, SaleStatus, UserRole, 
  MovementType, StockMovement, SaleItem 
} from './types';

interface AppState {
  currentUser: User | null;
  drinks: Drink[];
  sales: Sale[];
  movements: StockMovement[];
  login: (phone: string, role: UserRole) => void;
  logout: () => void;
  createSale: (items: { drinkId: string; quantity: number }[]) => string;
  cancelSale: (saleId: string) => void;
  correctSale: (saleId: string, newItems: { drinkId: string; quantity: number }[]) => void;
  addStock: (drinkId: string, quantity: number, reason: string) => void;
  upsertDrink: (drink: Partial<Drink>) => void;
  deleteDrink: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const INITIAL_DRINKS: Drink[] = [
  { id: '1', name: 'Coca 50cl', imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 1000, stockQuantity: 45, isActive: true },
  { id: '2', name: 'Fanta Orange', imageUrl: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 1000, stockQuantity: 30, isActive: true },
  { id: '3', name: 'Beaufort', imageUrl: 'https://images.unsplash.com/photo-1584225065152-4a1454aa3d4e?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 1500, stockQuantity: 20, isActive: true },
  { id: '4', name: 'Guinness', imageUrl: 'https://images.unsplash.com/photo-1597075687490-8f973327d20a?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 2000, stockQuantity: 12, isActive: true },
  { id: '5', name: 'Eau Minérale', imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf3d?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 500, stockQuantity: 60, isActive: true },
  { id: '6', name: 'Heineken', imageUrl: 'https://images.unsplash.com/photo-1618885472119-ca13b0f55b1a?q=80&w=400&h=400&auto=format&fit=crop', priceCents: 1800, stockQuantity: 18, isActive: true },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [drinks, setDrinks] = useState<Drink[]>(INITIAL_DRINKS);
  const [sales, setSales] = useState<Sale[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);

  const login = (phone: string, role: UserRole) => {
    setCurrentUser({
      id: role === UserRole.MANAGER ? 'mgr-1' : 'sell-1',
      name: role === UserRole.MANAGER ? 'Directeur Gérant' : 'Awa Kassière',
      role,
      phone,
      passwordHash: 'hashed'
    });
  };

  const logout = () => setCurrentUser(null);

  const createSale = (cartItems: { drinkId: string; quantity: number }[]) => {
    if (!currentUser) throw new Error('Not logged in');
    const saleId = Math.random().toString(36).substr(2, 9);
    let totalCents = 0;
    
    const newSaleItems: SaleItem[] = cartItems.map(item => {
      const drink = drinks.find(d => d.id === item.drinkId)!;
      const lineCents = drink.priceCents * item.quantity;
      totalCents += lineCents;
      return {
        id: Math.random().toString(36).substr(2, 9),
        saleId,
        drinkId: drink.id,
        drinkName: drink.name,
        unitCents: drink.priceCents,
        quantity: item.quantity,
        lineCents
      };
    });

    const newSale: Sale = {
      id: saleId,
      soldBy: currentUser.id,
      totalCents,
      status: SaleStatus.CONFIRMED,
      createdAt: new Date().toISOString(),
      items: newSaleItems
    };

    setSales(prev => [newSale, ...prev]);
    setDrinks(prev => prev.map(d => {
      const soldItem = cartItems.find(ci => ci.drinkId === d.id);
      return soldItem ? { ...d, stockQuantity: d.stockQuantity - soldItem.quantity } : d;
    }));

    const newMovements: StockMovement[] = cartItems.map(item => ({
      id: Math.random().toString(36).substr(2, 9),
      drinkId: item.drinkId,
      type: MovementType.OUT,
      quantity: item.quantity,
      reason: 'Vente #' + saleId,
      saleId,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString()
    }));
    setMovements(prev => [...newMovements, ...prev]);

    return saleId;
  };

  const cancelSale = (saleId: string) => {
    if (!currentUser || currentUser.role !== UserRole.MANAGER) return;
    setSales(prev => prev.map(s => {
      if (s.id === saleId && s.status === SaleStatus.CONFIRMED) {
        setDrinks(dPrev => dPrev.map(d => {
          const item = s.items.find(si => si.drinkId === d.id);
          return item ? { ...d, stockQuantity: d.stockQuantity + item.quantity } : d;
        }));
        const cancelMovements: StockMovement[] = s.items.map(item => ({
          id: Math.random().toString(36).substr(2, 9),
          drinkId: item.drinkId,
          type: MovementType.IN,
          quantity: item.quantity,
          reason: 'Annulation vente #' + saleId,
          saleId,
          createdBy: currentUser.id,
          createdAt: new Date().toISOString()
        }));
        setMovements(mPrev => [...cancelMovements, ...mPrev]);
        return { ...s, status: SaleStatus.CANCELED, canceledAt: new Date().toISOString(), canceledBy: currentUser.id };
      }
      return s;
    }));
  };

  const correctSale = (saleId: string, newItems: { drinkId: string; quantity: number }[]) => {
    cancelSale(saleId);
    createSale(newItems);
  };

  const addStock = (drinkId: string, quantity: number, reason: string) => {
    if (!currentUser) return;
    setDrinks(prev => prev.map(d => d.id === drinkId ? { ...d, stockQuantity: d.stockQuantity + quantity } : d));
    setMovements(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      drinkId,
      type: MovementType.IN,
      quantity,
      reason,
      createdBy: currentUser.id,
      createdAt: new Date().toISOString()
    }, ...prev]);
  };

  const upsertDrink = (drinkData: Partial<Drink>) => {
    if (drinkData.id) {
      setDrinks(prev => prev.map(d => d.id === drinkData.id ? { ...d, ...drinkData } as Drink : d));
    } else {
      const newDrink: Drink = {
        id: Math.random().toString(36).substr(2, 9),
        name: drinkData.name || 'Nouveau Produit',
        imageUrl: drinkData.imageUrl || 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?q=80&w=400&h=400&auto=format&fit=crop',
        priceCents: drinkData.priceCents || 0,
        stockQuantity: drinkData.stockQuantity || 0,
        isActive: true,
      };
      setDrinks(prev => [...prev, newDrink]);
    }
  };

  const deleteDrink = (id: string) => {
      setDrinks(prev => prev.map(d => d.id === id ? {...d, isActive: false} : d));
  };

  return (
    <AppContext.Provider value={{
      currentUser, drinks, sales, movements, 
      login, logout, createSale, cancelSale, correctSale, addStock, upsertDrink, deleteDrink
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useStore must be used within AppProvider');
  return context;
};
