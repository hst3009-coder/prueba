import { useState } from 'react';
import Sidebar from './layout/Sidebar';
import Header from './layout/Header';
import Dashboard from './pages/Dashboard';
import Tienda from './pages/Tienda';
import FinanzasRH from './pages/FinanzasRH';
import FinanzasPersonal from './pages/FinanzasPersonal';
import Notas from './pages/Notas';

export default function App() {
  const [active, setActive] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

  const handleNavigate = (id) => {
    setActive(id);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-bg text-text-primary">
      <Sidebar active={active} onNavigate={handleNavigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header active={active} onMenuClick={() => setSidebarOpen(true)} search={search} onSearch={setSearch} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {active === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          {active === 'tienda' && <Tienda />}
          {active === 'rh' && <FinanzasRH />}
          {active === 'personal' && <FinanzasPersonal />}
          {active === 'notas' && <Notas />}
        </main>
      </div>
    </div>
  );
}
