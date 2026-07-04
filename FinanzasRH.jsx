import { useEffect, useState } from 'react';
import { timeAgo } from '../lib/format';

const TITLES = {
  dashboard: 'Dashboard',
  tienda: 'Tienda & Inventario',
  rh: 'Finanzas & RH',
  personal: 'Finanzas Personales',
  notas: 'Notas',
};

export default function Header({ active, onMenuClick, search, onSearch }) {
  const [lastSync, setLastSync] = useState(Date.now());
  const [, forceTick] = useState(0);

  useEffect(() => {
    const syncInterval = setInterval(() => setLastSync(Date.now()), 15000);
    const tickInterval = setInterval(() => forceTick((n) => n + 1), 1000);
    return () => {
      clearInterval(syncInterval);
      clearInterval(tickInterval);
    };
  }, []);

  return (
    <header className="h-16 border-b border-border-soft bg-bg/80 backdrop-blur flex items-center gap-4 px-4 lg:px-6 sticky top-0 z-20">
      <button
        onClick={onMenuClick}
        className="lg:hidden text-text-secondary hover:text-text-primary text-xl leading-none"
        aria-label="Abrir menú"
      >
        ☰
      </button>

      <h1 className="font-display font-semibold text-base hidden sm:block">{TITLES[active]}</h1>

      <div className="flex-1 max-w-sm ml-auto lg:ml-4">
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Buscar en todas las fuentes…"
          className="w-full bg-surface border border-border-soft rounded-[var(--radius)] px-3 py-1.5 text-sm
            text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <div className="hidden md:flex items-center gap-1.5 text-[11px] text-text-muted">
        <span className="w-1.5 h-1.5 rounded-full bg-positive" />
        sincronizado {timeAgo(lastSync)}
      </div>

      <div className="flex items-center gap-2 pl-3 border-l border-border-soft">
        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-semibold">
          HF
        </div>
        <button className="text-text-muted hover:text-negative text-sm" title="Cerrar sesión">
          ⏻
        </button>
      </div>
    </header>
  );
}
