import React, { useState } from 'react';
import AdminDashboard from './components/admin/AdminDashboard';
import Storefront from './components/Storefront';

type AppView = 'storefront' | 'admin';

export default function App() {
  const [view, setView] = useState<AppView>('storefront');

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="sticky top-0 z-[70] border-b border-stone-200 bg-white/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Lumina Essence</p>
            <p className="text-sm text-stone-600">Alternancia rapida entre vitrine e painel administrador</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-stone-100 p-1">
            <button
              onClick={() => setView('storefront')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                view === 'storefront' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Vitrine
            </button>
            <button
              onClick={() => setView('admin')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                view === 'admin' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Administrador
            </button>
          </div>
        </div>
      </div>

      {view === 'storefront' ? <Storefront /> : <AdminDashboard />}
    </div>
  );
}
