
import React from 'react';
import { useStore } from '../store';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { currentUser, logout } = useStore();

  const isManager = currentUser?.role === UserRole.MANAGER;

  const NavItem = ({ id, label, icon, isDanger = false }: any) => (
    <button
      onClick={() => isDanger ? logout() : setActiveTab(id)}
      className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all ${
        activeTab === id && !isDanger
          ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' 
          : isDanger ? 'text-red-400 hover:bg-red-50' : 'text-slate-400 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center text-white font-black text-xl italic shadow-md">M</div>
          <div>
            <h1 className="font-extrabold text-slate-800 text-sm leading-tight uppercase">Maquis Cashier</h1>
            <p className="text-slate-400 text-xs font-bold uppercase">{currentUser?.name}</p>
          </div>
        </div>

        <div className="hidden md:flex bg-slate-100 p-1 rounded-2xl gap-1">
          {!isManager && <NavItem id="pos" label="Caisse" icon={<BoxIcon />} />}
          {isManager && (
            <>
              <NavItem id="dashboard" label="Stats" icon={<ChartIcon />} />
              <NavItem id="drinks" label="Produits" icon={<BottleIcon />} />
              <NavItem id="stock" label="Stock" icon={<WarehouseIcon />} />
              <NavItem id="history" label="Historique" icon={<ClockIcon />} />
            </>
          )}
        </div>

        <button onClick={logout} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
        </button>
      </header>

      {/* Main Area */}
      <main className="flex-1 overflow-hidden">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden bg-white border-t border-slate-100 px-4 py-2 flex items-center justify-around z-30">
        {!isManager ? (
           <NavItem id="pos" label="Caisse" icon={<BoxIcon />} />
        ) : (
          <>
            <NavItem id="dashboard" label="Stats" icon={<ChartIcon />} />
            <NavItem id="drinks" label="Produits" icon={<BottleIcon />} />
            <NavItem id="stock" label="Stock" icon={<WarehouseIcon />} />
            <NavItem id="history" label="Ventes" icon={<ClockIcon />} />
          </>
        )}
      </nav>
    </div>
  );
};

// Icons (Lucide-like simplified SVG)
const BoxIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
const ChartIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const BottleIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>;
const WarehouseIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const ClockIcon = () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;

export default Layout;
