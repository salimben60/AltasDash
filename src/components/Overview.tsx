import { TrendingUp, TrendingDown, ShoppingBag, DollarSign, BarChart2, Percent } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid, Cell
} from 'recharts';
import { kpis, dailyRevenue, topSellers, foodCostByCategory } from '../data/mockData';

function KpiCard({ label, value, change, icon, color }: {
  label: string; value: string; change: number; icon: React.ReactNode; color: string;
}) {
  const up = change >= 0;
  return (
    <div className={`kpi-card ${color}`}>
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        <div className={`kpi-icon-wrap ${color}`}>{icon}</div>
      </div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-change ${up ? 'up' : 'down'}`}>
        {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {up ? '+' : ''}{change}% vs yesterday
      </div>
    </div>
  );
}

const COLORS = ['#e8703a', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Overview() {
  return (
    <div className="content">
      <div className="kpi-grid">
        <KpiCard label="Today's Revenue" value={`$${kpis.todayRevenue.toLocaleString()}`} change={kpis.todayRevenueChange} icon={<DollarSign size={16} />} color="orange" />
        <KpiCard label="Today's Orders" value={String(kpis.todayOrders)} change={kpis.todayOrdersChange} icon={<ShoppingBag size={16} />} color="blue" />
        <KpiCard label="Food Cost %" value={`${kpis.foodCostPct}%`} change={kpis.foodCostChange} icon={<Percent size={16} />} color="green" />
        <KpiCard label="Net Profit (week)" value={`$${kpis.netProfit.toLocaleString()}`} change={kpis.netProfitChange} icon={<BarChart2 size={16} />} color="red" />
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue This Week</div>
              <div className="card-subtitle">Daily revenue trend</div>
            </div>
            <span className="chip chip-green">↑ 8.2% vs last week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={dailyRevenue} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e8703a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#e8703a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip formatter={((v: number) => [`$${v}`, 'Revenue']) as never} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#e8703a" strokeWidth={2.5} fill="url(#revGrad)" dot={{ fill: '#e8703a', r: 3 }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Food Cost by Category</div>
              <div className="card-subtitle">Cost as % of sales</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={foodCostByCategory} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 60]} />
              <Tooltip formatter={((v: number) => [`${v}%`, 'Food Cost']) as never} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="costPct" radius={[5, 5, 0, 0]}>
                {foodCostByCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Orders by Hour</div>
              <div className="card-subtitle">Today's order volume</div>
            </div>
            <span className="chip chip-orange">Peak: 12–1 PM</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={[
              { hour: '10AM', orders: 8 }, { hour: '11AM', orders: 18 }, { hour: '12PM', orders: 31 },
              { hour: '1PM', orders: 27 }, { hour: '2PM', orders: 14 }, { hour: '3PM', orders: 9 },
            ]} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Bar dataKey="orders" fill="#e8703a" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Top Sellers Today</div>
              <div className="card-subtitle">By units sold</div>
            </div>
          </div>
          {topSellers.map((item, i) => (
            <div key={item.id} className="top-item">
              <div className={`top-item-rank ${i === 0 ? 'gold' : ''}`}>{i + 1}</div>
              <div className="top-item-info">
                <div className="top-item-name">{item.name}</div>
                <div className="top-item-sold">{item.soldToday} sold</div>
                <div className="progress-bar" style={{ marginTop: 5 }}>
                  <div className="progress-fill" style={{ width: `${(item.soldToday / topSellers[0].soldToday) * 100}%`, background: i === 0 ? '#f59e0b' : '#e8703a' }} />
                </div>
              </div>
              <div className="top-item-revenue">${item.revenue.toFixed(0)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
