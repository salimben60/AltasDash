import { CreditCard, Banknote, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { recentOrders, dailyRevenue } from '../data/mockData';

const statusBadge: Record<string, string> = {
  completed: 'badge-green',
  pending: 'badge-yellow',
  cancelled: 'badge-red',
};

export default function Orders() {
  const totalToday = recentOrders.reduce((s, o) => s + o.total, 0);
  const avgOrder = totalToday / recentOrders.length;
  const cardOrders = recentOrders.filter(o => o.payMethod === 'card').length;
  const cashOrders = recentOrders.filter(o => o.payMethod === 'cash').length;

  return (
    <div className="content">
      <div className="kpi-grid">
        <div className="kpi-card blue">
          <div className="kpi-top">
            <span className="kpi-label">Orders Today</span>
            <div className="kpi-icon-wrap blue"><TrendingUp size={16} /></div>
          </div>
          <div className="kpi-value">87</div>
          <div className="kpi-change up"><TrendingUp size={12} />+5 vs yesterday</div>
        </div>
        <div className="kpi-card orange">
          <div className="kpi-top">
            <span className="kpi-label">Total Revenue</span>
            <div className="kpi-icon-wrap orange"><CreditCard size={16} /></div>
          </div>
          <div className="kpi-value">$1,340</div>
          <div className="kpi-change up"><TrendingUp size={12} />+8.2%</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-top">
            <span className="kpi-label">Avg Order Value</span>
            <div className="kpi-icon-wrap green"><Banknote size={16} /></div>
          </div>
          <div className="kpi-value">${avgOrder.toFixed(2)}</div>
          <div className="kpi-change neutral" style={{ color: 'var(--text-secondary)' }}>—</div>
        </div>
        <div className="kpi-card red" style={{ '--card-accent': 'var(--blue)' } as React.CSSProperties}>
          <div className="kpi-top">
            <span className="kpi-label">Card vs Cash</span>
            <div className="kpi-icon-wrap blue"><CreditCard size={16} /></div>
          </div>
          <div className="kpi-value">{Math.round((cardOrders / recentOrders.length) * 100)}%</div>
          <div className="kpi-change neutral" style={{ color: 'var(--text-secondary)' }}>{cardOrders} card · {cashOrders} cash</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Weekly Revenue</div>
              <div className="card-subtitle">Orders & revenue per day this week</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={dailyRevenue} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip formatter={((v: number) => [`$${v}`, 'Revenue']) as never} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="revenue" fill="#e8703a" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Payment Methods</div>
              <div className="card-subtitle">Today's breakdown</div>
            </div>
          </div>
          <div style={{ padding: '8px 0' }}>
            {[
              { label: 'Credit / Debit Card', pct: 68, color: '#3b82f6' },
              { label: 'Cash', pct: 25, color: '#10b981' },
              { label: 'Mobile Pay', pct: 7, color: '#e8703a' },
            ].map(m => (
              <div key={m.label} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{m.label}</span>
                  <span style={{ fontWeight: 700 }}>{m.pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${m.pct}%`, background: m.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Recent Orders</div>
            <div className="card-subtitle">Today's transaction history</div>
          </div>
          <span className="chip chip-gray">{recentOrders.length} shown</span>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Time</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 700, fontFamily: 'monospace', fontSize: 12 }}>{order.id}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{order.time}</td>
                  <td style={{ maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {order.items.join(', ')}
                  </td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {order.payMethod === 'card' ? <CreditCard size={12} /> : <Banknote size={12} />}
                      <span style={{ textTransform: 'capitalize' }}>{order.payMethod}</span>
                    </span>
                  </td>
                  <td style={{ fontWeight: 700 }}>${order.total.toFixed(2)}</td>
                  <td><span className={`badge ${statusBadge[order.status]}`}>{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
