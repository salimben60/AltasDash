import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Orders from './components/Orders';
import Menu from './components/Menu';
import Expenses from './components/Expenses';

type Page = 'overview' | 'orders' | 'menu' | 'expenses';

const titles: Record<Page, string> = {
  overview: 'Dashboard Overview',
  orders: 'Orders & Sales',
  menu: 'Menu & Inventory',
  expenses: 'Expenses & Profit',
};

export default function App() {
  const [page, setPage] = useState<Page>('overview');

  return (
    <div className="app">
      <Sidebar active={page} onNav={setPage} />
      <div className="main">
        <div className="topbar">
          <span className="topbar-title">{titles[page]}</span>
          <div className="topbar-right">
            <span className="date-badge">Sun, May 18 2026</span>
            <div className="status-dot" />
            <span className="open-label">Open</span>
          </div>
        </div>

        {page === 'overview' && <Overview />}
        {page === 'orders' && <Orders />}
        {page === 'menu' && <Menu />}
        {page === 'expenses' && <Expenses />}
      </div>
    </div>
  );
}
