import { useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { PAYMENT_INFO, CATEGORY_INFO } from '../data/products';
import { IndianRupee, ShoppingCart, TrendingUp, Package, Clock } from 'lucide-react';

export default function Dashboard() {
  const { state } = useApp();
  const today = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todayOrders = state.orders.filter(o => o.date === today);
    const totalRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
    const cashRevenue = todayOrders.filter(o => o.paymentMethod === 'cash').reduce((s, o) => s + o.total, 0);
    const upiRevenue = totalRevenue - cashRevenue;
    const totalOrders = todayOrders.length;
    const avgOrderValue = totalOrders ? totalRevenue / totalOrders : 0;

    // Category breakdown
    const categoryBreakdown = {};
    todayOrders.forEach(o => {
      o.items.forEach(item => {
        const cat = item.category || 'sweets';
        if (!categoryBreakdown[cat]) categoryBreakdown[cat] = 0;
        categoryBreakdown[cat] += item.price * item.qty;
      });
    });

    // Payment breakdown
    const paymentBreakdown = {};
    todayOrders.forEach(o => {
      const method = o.paymentMethod || 'cash';
      if (!paymentBreakdown[method]) paymentBreakdown[method] = { count: 0, total: 0 };
      paymentBreakdown[method].count++;
      paymentBreakdown[method].total += o.total;
    });

    // Recent orders (last 10)
    const recentOrders = todayOrders.slice(0, 10);

    return { totalRevenue, cashRevenue, upiRevenue, totalOrders, avgOrderValue, categoryBreakdown, paymentBreakdown, recentOrders };
  }, [state.orders, today]);

  const formatCurrency = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="badge badge-success" style={{ fontSize: '0.85rem', padding: '8px 16px' }}>
          🟢 Shop Open
        </div>
      </div>

      <div className="page-body">
        {/* Stat Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(232,137,12,0.15)', color: 'var(--saffron)' }}>
              <IndianRupee size={22} />
            </div>
            <div className="stat-info">
              <h4>Today's Revenue</h4>
              <div className="stat-value">{formatCurrency(stats.totalRevenue)}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--info)' }}>
              <ShoppingCart size={22} />
            </div>
            <div className="stat-info">
              <h4>Total Orders</h4>
              <div className="stat-value">{stats.totalOrders}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)', color: 'var(--success)' }}>
              <TrendingUp size={22} />
            </div>
            <div className="stat-info">
              <h4>Cash Collection</h4>
              <div className="stat-value">{formatCurrency(stats.cashRevenue)}</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}>
              <Package size={22} />
            </div>
            <div className="stat-info">
              <h4>UPI Collection</h4>
              <div className="stat-value">{formatCurrency(stats.upiRevenue)}</div>
            </div>
          </div>
        </div>

        <div className="grid-2">
          {/* Payment Breakdown */}
          <div className="card">
            <div className="card-header">
              <h3>💳 Payment Breakdown</h3>
            </div>
            {Object.keys(stats.paymentBreakdown).length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No transactions today</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {Object.entries(stats.paymentBreakdown).map(([method, data]) => {
                  const info = PAYMENT_INFO[method] || { name: method, color: '#888' };
                  const pct = stats.totalRevenue ? (data.total / stats.totalRevenue * 100) : 0;
                  return (
                    <div key={method}>
                      <div className="flex-between" style={{ marginBottom: 6 }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{info.name}</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{formatCurrency(data.total)}</span>
                      </div>
                      <div style={{ height: 6, background: 'var(--bg-input)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: info.color, borderRadius: 3, transition: 'width 0.5s' }} />
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{data.count} orders · {pct.toFixed(1)}%</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Category Breakdown */}
          <div className="card">
            <div className="card-header">
              <h3>📊 Category Sales</h3>
            </div>
            {Object.keys(stats.categoryBreakdown).length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No sales today</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {Object.entries(stats.categoryBreakdown).map(([cat, total]) => {
                  const info = CATEGORY_INFO[cat] || { name: cat, icon: '📦', color: '#888' };
                  const pct = stats.totalRevenue ? (total / stats.totalRevenue * 100) : 0;
                  return (
                    <div key={cat}>
                      <div className="flex-between" style={{ marginBottom: 6 }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{info.icon} {info.name}</span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{formatCurrency(total)}</span>
                      </div>
                      <div style={{ height: 6, background: 'var(--bg-input)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${pct}%`, background: info.color, borderRadius: 3, transition: 'width 0.5s' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card" style={{ marginTop: 24 }}>
          <div className="card-header">
            <h3><Clock size={16} style={{ display: 'inline', marginRight: 8 }} />Recent Orders</h3>
          </div>
          {stats.recentOrders.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🛒</div>
              <h3>No orders today</h3>
              <p>Start taking orders from the Billing page</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Payment</th>
                    <th>Amount</th>
                    <th>Time</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map(order => (
                    <tr key={order.id}>
                      <td style={{ fontWeight: 600, fontFamily: 'var(--font-primary)' }}>{order.id.slice(-6)}</td>
                      <td>{order.customerName}</td>
                      <td>{order.items.length} items</td>
                      <td>
                        <span className={`badge badge-${order.paymentMethod === 'cash' ? 'success' : 'info'}`}>
                          {(PAYMENT_INFO[order.paymentMethod] || { name: order.paymentMethod }).name}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--saffron)' }}>{formatCurrency(order.total)}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {new Date(order.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </td>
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
