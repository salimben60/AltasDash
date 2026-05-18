import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { expenses, weeklyRevenue } from '../data/mockData';

const PIE_COLORS = ['#e8703a', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

const weeklyExpenses = [
  { week: 'W1', expenses: 2150, revenue: 6820 },
  { week: 'W2', expenses: 2310, revenue: 7410 },
  { week: 'W3', expenses: 2080, revenue: 6950 },
  { week: 'W4', expenses: 2242, revenue: 8510 },
];

export default function Expenses() {
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const weekRevenue = weeklyRevenue[weeklyRevenue.length - 1].revenue;
  const grossProfit = weekRevenue - totalExpenses;
  const profitMargin = ((grossProfit / weekRevenue) * 100).toFixed(1);

  const pieData = expenses.filter(e => e.amount > 0).map(e => ({ name: e.category, value: e.amount }));

  return (
    <div className="content">
      <div className="kpi-grid">
        <div className="kpi-card orange">
          <div className="kpi-top"><span className="kpi-label">Weekly Revenue</span></div>
          <div className="kpi-value">${weekRevenue.toLocaleString()}</div>
          <div className="kpi-change up"><TrendingUp size={12} />+22.5% vs W3</div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-top"><span className="kpi-label">Total Expenses</span></div>
          <div className="kpi-value">${totalExpenses.toLocaleString()}</div>
          <div className="kpi-change neutral" style={{ color: 'var(--text-secondary)' }}>This week</div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-top"><span className="kpi-label">Gross Profit</span></div>
          <div className="kpi-value">${grossProfit.toLocaleString()}</div>
          <div className="kpi-change up"><TrendingUp size={12} />Strong week</div>
        </div>
        <div className="kpi-card blue">
          <div className="kpi-top"><span className="kpi-label">Profit Margin</span></div>
          <div className="kpi-value">{profitMargin}%</div>
          <div className="kpi-change up"><TrendingUp size={12} />Target: 55%+</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Revenue vs Expenses</div>
              <div className="card-subtitle">Weekly comparison (last 4 weeks)</div>
            </div>
            <span className="chip chip-green">W4 best week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyExpenses} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip formatter={((v: number, name: string) => [`$${v}`, name === 'revenue' ? 'Revenue' : 'Expenses']) as never} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#revGrad2)" />
              <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} fill="url(#expGrad)" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Expense Breakdown</div>
              <div className="card-subtitle">This week</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={((v: number) => [`$${v}`, 'Amount']) as never} contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Expense Ledger</div>
            <div className="card-subtitle">All expense categories this week</div>
          </div>
          <span className="chip chip-gray">Week of May 12–18</span>
        </div>

        {expenses.map((exp, i) => {
          const pct = totalExpenses > 0 ? (exp.amount / totalExpenses) * 100 : 0;
          return (
            <div key={exp.id} className="expense-row">
              <div className="expense-left">
                <div className="expense-icon" style={{ background: exp.color }}>{exp.icon}</div>
                <div>
                  <div className="expense-name">{exp.category}</div>
                  <div className="expense-desc">{exp.amount > 0 ? `${pct.toFixed(0)}% of total expenses` : 'No expense this week'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div className="progress-bar" style={{ width: 80 }}>
                  <div className="progress-fill" style={{ width: `${pct}%`, background: PIE_COLORS[i % PIE_COLORS.length] }} />
                </div>
                <div style={{ textAlign: 'right', minWidth: 70 }}>
                  <div className="expense-amount" style={{ color: exp.amount > 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {exp.amount > 0 ? `$${exp.amount.toLocaleString()}` : '$0'}
                  </div>
                  <div style={{ fontSize: 11, marginTop: 2 }}>
                    {exp.trend > 0 ? (
                      <span style={{ color: 'var(--red)', display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
                        <TrendingUp size={10} />+{exp.trend}%
                      </span>
                    ) : exp.trend < 0 ? (
                      <span style={{ color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
                        <TrendingDown size={10} />{exp.trend}%
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'flex-end' }}>
                        <Minus size={10} />No change
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="profit-summary">
          <div className="profit-item">
            <div className="profit-item-label">Total Revenue</div>
            <div className="profit-item-value" style={{ color: 'var(--green)' }}>${weekRevenue.toLocaleString()}</div>
          </div>
          <div className="profit-item">
            <div className="profit-item-label">Total Expenses</div>
            <div className="profit-item-value" style={{ color: 'var(--red)' }}>−${totalExpenses.toLocaleString()}</div>
          </div>
          <div className="profit-item" style={{ gridColumn: '1 / -1', background: 'var(--green-light)', borderColor: 'var(--green)' }}>
            <div className="profit-item-label">Net Profit</div>
            <div className="profit-item-value" style={{ color: 'var(--green)' }}>${grossProfit.toLocaleString()} <span style={{ fontSize: 13, fontWeight: 500 }}>({profitMargin}% margin)</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
