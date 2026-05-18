import { useState } from 'react';
import { Plus, Search, AlertTriangle } from 'lucide-react';
import { menuItems } from '../data/mockData';

function stockClass(stock: number) {
  if (stock === 0) return 'stock-out';
  if (stock < 10) return 'stock-low';
  return 'stock-good';
}

function stockLabel(stock: number) {
  if (stock === 0) return 'Out of stock';
  if (stock < 10) return `Low (${stock})`;
  return `${stock}`;
}

const categories = ['All', ...Array.from(new Set(menuItems.map(i => i.category)))];

export default function Menu() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = menuItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || item.category === category;
    return matchSearch && matchCat;
  });

  const outOfStock = menuItems.filter(i => i.stock === 0).length;
  const lowStock = menuItems.filter(i => i.stock > 0 && i.stock < 10).length;
  const avgMargin = menuItems.reduce((s, i) => s + ((i.price - i.cost) / i.price) * 100, 0) / menuItems.length;

  return (
    <div className="content">
      <div className="kpi-grid">
        <div className="kpi-card green">
          <div className="kpi-top"><span className="kpi-label">Total Items</span></div>
          <div className="kpi-value">{menuItems.length}</div>
          <div className="kpi-change neutral" style={{ color: 'var(--text-secondary)' }}>Active menu items</div>
        </div>
        <div className="kpi-card orange">
          <div className="kpi-top"><span className="kpi-label">Avg Margin</span></div>
          <div className="kpi-value">{avgMargin.toFixed(0)}%</div>
          <div className="kpi-change up" style={{ color: 'var(--green)' }}>Healthy range</div>
        </div>
        <div className="kpi-card" style={{ borderTop: '3px solid var(--yellow)' }}>
          <div className="kpi-top"><span className="kpi-label">Low Stock</span></div>
          <div className="kpi-value" style={{ color: 'var(--yellow)' }}>{lowStock}</div>
          <div className="kpi-change" style={{ color: 'var(--yellow)' }}><AlertTriangle size={12} /> Needs restock soon</div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-top"><span className="kpi-label">Out of Stock</span></div>
          <div className="kpi-value" style={{ color: 'var(--red)' }}>{outOfStock}</div>
          <div className="kpi-change down"><AlertTriangle size={12} /> Off the menu</div>
        </div>
      </div>

      <div className="card">
        <div className="page-actions" style={{ marginBottom: 16 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              className="search-input"
              style={{ paddingLeft: 30, width: '100%' }}
              placeholder="Search menu items…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {categories.map(c => (
              <button
                key={c}
                className={`btn ${category === c ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '6px 12px', fontSize: 12 }}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <button className="btn btn-primary" style={{ marginLeft: 'auto' }}>
            <Plus size={14} /> Add Item
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Food Cost</th>
                <th>Margin</th>
                <th>Stock</th>
                <th>Sold Today</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => {
                const margin = ((item.price - item.cost) / item.price) * 100;
                return (
                  <tr key={item.id}>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td><span className="badge badge-gray">{item.category}</span></td>
                    <td style={{ fontWeight: 700 }}>${item.price.toFixed(2)}</td>
                    <td style={{ color: 'var(--text-secondary)' }}>${item.cost.toFixed(2)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="progress-bar" style={{ width: 60 }}>
                          <div className="progress-fill" style={{ width: `${margin}%`, background: margin > 60 ? 'var(--green)' : margin > 40 ? 'var(--accent)' : 'var(--red)' }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{margin.toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className={stockClass(item.stock)}>{stockLabel(item.stock)}</td>
                    <td style={{ color: item.soldToday > 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                      {item.soldToday > 0 ? item.soldToday : '—'}
                    </td>
                    <td>
                      <span className={`badge ${item.status === 'active' ? 'badge-green' : 'badge-red'}`}>
                        {item.status === 'active' ? 'Active' : 'Off menu'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
