
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useStore } from './store';
import { UserRole } from './types';
import Layout from './components/Layout';
import SellerPOS from './views/SellerPOS';
import ManagerDashboard from './views/ManagerDashboard';
import ManagerHistory from './views/ManagerHistory';
import ManagerProducts from './views/ManagerProducts';
import ManagerStock from './views/ManagerStock';

const LoginView: React.FC = () => {
  const { login } = useStore();
  const [role, setRole] = useState<UserRole>(UserRole.SELLER);
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(phone || '0000', role);
  };

  return (
    <div className="min-h-screen bg-violet-600 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl p-8 sm:p-12 animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 bg-violet-100 rounded-3xl flex items-center justify-center text-violet-600 text-4xl font-black italic shadow-inner mb-4">M</div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase text-center">Maquis Cashier</h1>
          <p className="text-slate-400 font-bold uppercase text-sm mt-1">Gérez votre bar avec style</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-slate-50 p-1.5 rounded-2xl flex gap-1 border border-slate-100">
            <button
              type="button"
              onClick={() => setRole(UserRole.SELLER)}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${role === UserRole.SELLER ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400'}`}
            >Vendeur</button>
            <button
              type="button"
              onClick={() => setRole(UserRole.MANAGER)}
              className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${role === UserRole.MANAGER ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400'}`}
            >Manager</button>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Numéro de téléphone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01 02 03 04 05"
              className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mot de Passe</label>
            <input
              type="password"
              placeholder="••••••"
              className="w-full bg-slate-50 border-2 border-slate-50 focus:border-violet-500 rounded-2xl px-5 py-4 font-bold text-slate-800 transition-all outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-violet-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-violet-100 active:scale-95 transition-all mt-4 tracking-tighter"
          >
            SE CONNECTER
          </button>
        </form>

        <p className="mt-8 text-center text-slate-400 text-xs font-bold uppercase tracking-tight">Besoin d'aide ? Contactez l'admin</p>
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
  const { currentUser } = useStore();
  const [activeTab, setActiveTab] = useState(currentUser?.role === UserRole.MANAGER ? 'dashboard' : 'pos');

  if (!currentUser) return <LoginView />;

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'pos' && <SellerPOS />}
      {activeTab === 'dashboard' && <ManagerDashboard />}
      {activeTab === 'history' && <ManagerHistory />}
      {activeTab === 'drinks' && <ManagerProducts />}
      {activeTab === 'stock' && <ManagerStock />}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
};

export default App;
