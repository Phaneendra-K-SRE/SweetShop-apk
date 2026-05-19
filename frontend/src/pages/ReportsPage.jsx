import { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { PAYMENT_INFO, CATEGORY_INFO } from '../data/products';
import { Calendar, Download } from 'lucide-react';

export default function ReportsPage() {
  const { state } = useApp();
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);

  const report = useMemo(() => {
    const dayOrders = state.orders.filter(o => o.date === reportDate);
    const totalRevenue = dayOrders.reduce((s, o) => s + o.total, 0);
    const totalOrders = dayOrders.length;

    const byPayment = {};
    dayOrders.forEach(o => {
      const m = o.paymentMethod || 'cash';
      if (!byPayment[m]) byPayment[m] = { count: 0, total: 0 };
      byPayment[m].count++;
      byPayment[m].total += o.total;
    });

    const byCategory = {};
    dayOrders.forEach(o => {
      o.items.forEach(item => {
        const cat = item.category || 'sweets';
        if (!byCategory[cat]) byCategory[cat] = { count: 0, total: 0 };
        byCategory[cat].count += item.qty;
        byCategory[cat].total += item.price * item.qty;
      });
    });

    // Top selling items
    const itemSales = {};
    dayOrders.forEach(o => {
      o.items.forEach(item => {
        if (!itemSales[item.id]) itemSales[item.id] = { name: item.name, qty: 0, revenue: 0 };
        itemSales[item.id].qty += item.qty;
        itemSales[item.id].revenue += item.price * item.qty;
      });
    });
    const topItems = Object.values(itemSales).sort((a, b) => b.revenue - a.revenue).slice(0, 10);

    return { totalRevenue, totalOrders, byPayment, byCategory, topItems };
  }, [state.orders, reportDate]);

  const formatCurrency = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <>
      <div className="page-header">
        <h1>📊 Daily Report</h1>
        <div className="flex-gap">
          <Calendar size={18} style={{ color: 'var(--text-muted)' }} />
          <input type="date" className="input" value={reportDate} onChange={e => setReportDate(e.target.value)} style={{ width: 180 }} />
        </div>
      </div>

      <div className="page-body">
        {/* Summary Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(232,137,12,0.15)', color: 'var(--saffron)' }}>💰</div>
            <div className="stat-info">
              <h4>Total Revenue</h4>
              <div className="stat-value">{formatCurrency(report.totalRevenue)}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--info)' }}>🧾</div>
            <div className="stat-info">
              <h4>Total Orders</h4>
              <div className="stat-value">{report.totalOrders}</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)', color: 'var(--success)' }}>📈</div>
            <div className="stat-info">
              <h4>Avg Order Value</h4>
              <div className="stat-value">{report.totalOrders ? formatCurrency(report.totalRevenue / report.totalOrders) : '₹0'}</div>
            </div>
          </div>
        </div>

        <div className="grid-2">
          {/* Payment Summary */}
          <div className="card">
            <div className="card-header"><h3>💳 Payment Summary</h3></div>
            {Object.keys(report.byPayment).length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No data for this date</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Method</th><th>Orders</th><th>Amount</th></tr></thead>
                  <tbody>
                    {Object.entries(report.byPayment).map(([method, data]) => (
                      <tr key={method}>
                        <td style={{ fontWeight: 600 }}>{(PAYMENT_INFO[method] || {}).name || method}</td>
                        <td>{data.count}</td>
                        <td style={{ fontWeight: 700, color: 'var(--saffron)' }}>{formatCurrency(data.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Category Summary */}
          <div className="card">
            <div className="card-header"><h3>📦 Category Summary</h3></div>
            {Object.keys(report.byCategory).length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No data for this date</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Category</th><th>Qty Sold</th><th>Revenue</th></tr></thead>
                  <tbody>
                    {Object.entries(report.byCategory).map(([cat, data]) => {
                      const info = CATEGORY_INFO[cat] || { icon: '📦', name: cat };
                      return (
                        <tr key={cat}>
                          <td style={{ fontWeight: 600 }}>{info.icon} {info.name}</td>
                          <td>{data.count}</td>
                          <td style={{ fontWeight: 700, color: 'var(--saffron)' }}>{formatCurrency(data.total)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="card" style={{ marginTop: 24 }}>
          <div className="card-header"><h3>🏆 Top Selling Items</h3></div>
          {report.topItems.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📊</div>
              <h3>No sales data</h3>
              <p>No orders placed on this date</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead><tr><th>#</th><th>Item</th><th>Qty Sold</th><th>Revenue</th></tr></thead>
                <tbody>
                  {report.topItems.map((item, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 700, color: i < 3 ? 'var(--saffron)' : 'var(--text-muted)' }}>
                        {i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}
                      </td>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
                      <td>{item.qty}</td>
                      <td style={{ fontWeight: 700, color: 'var(--saffron)' }}>{formatCurrency(item.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
