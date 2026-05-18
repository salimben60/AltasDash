import { LayoutDashboard, ShoppingBag, UtensilsCrossed, DollarSign, Settings } from 'lucide-react';

type Page = 'overview' | 'orders' | 'menu' | 'expenses';

interface SidebarProps {
  active: Page;
  onNav: (p: Page) => void;
}

export default function Sidebar({ active, onNav }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="truck-name">🫒 Oliva Mediterranean</div>
        <div className="truck-tag">Food Truck Dashboard</div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <span className="nav-label">Main</span>
          <button className={`nav-item ${active === 'overview' ? 'active' : ''}`} onClick={() => onNav('overview')}>
            <LayoutDashboard size={15} /> Overview
          </button>
          <button className={`nav-item ${active === 'orders' ? 'active' : ''}`} onClick={() => onNav('orders')}>
            <ShoppingBag size={15} /> Orders & Sales
          </button>
        </div>

        <div className="nav-section">
          <span className="nav-label">Manage</span>
          <button className={`nav-item ${active === 'menu' ? 'active' : ''}`} onClick={() => onNav('menu')}>
            <UtensilsCrossed size={15} /> Menu & Inventory
          </button>
          <button className={`nav-item ${active === 'expenses' ? 'active' : ''}`} onClick={() => onNav('expenses')}>
            <DollarSign size={15} /> Expenses & Profit
          </button>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item">
          <Settings size={15} /> Settings
        </button>
      </div>
    </aside>
  );
}
