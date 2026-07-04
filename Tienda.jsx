import { DATABASES } from '../data/mockData';
import { SyncDot } from '../components/ui';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '⌂' },
  { id: 'tienda', label: 'Tienda & Inventario', icon: '🏪' },
  { id: 'rh', label: 'Finanzas & RH', icon: '💼' },
  { id: 'personal', label: 'Finanzas Personales', icon: '💰' },
  { id: 'notas', label: 'Notas', icon: '📝' },
];

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static z-40 top-0 left-0 h-full w-64 bg-surface border-r border-border-soft flex flex-col
        transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="h-16 flex items-center gap-2 px-5 border-b border-border-soft">
          <div className="w-7 h-7 rounded-md bg-accent/20 flex items-center justify-center text-accent font-display font-bold text-sm">
            D
          </div>
          <span className="font-display font-semibold text-sm tracking-tight">Dashboard Centralizado</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius)] text-sm font-medium transition-colors
                ${active === item.id
                  ? 'bg-accent/15 text-accent'
                  : 'text-text-secondary hover:bg-surface-2 hover:text-text-primary'}`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-border-soft space-y-2.5">
          <Eyebrow>Fuentes conectadas</Eyebrow>
          {DATABASES.map((db) => (
            <div key={db.id} className="flex items-center gap-2 text-xs text-text-secondary">
              <SyncDot color={db.color} size={7} />
              <span className="truncate">{db.nombre}</span>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
}

function Eyebrow({ children }) {
  return <p className="text-[10px] uppercase tracking-[0.5px] text-text-muted font-medium mb-1">{children}</p>;
}
