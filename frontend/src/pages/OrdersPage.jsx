import { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { PAYMENT_INFO } from '../data/products';
import { Search, Filter, Eye } from 'lucide-react';

export default function OrdersPage() {
  const { state } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDate, setFilterDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterPayment, setFilterPayment] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = useMemo(() => {
    return state.orders.filter(o => {
      if (filterDate && o.date !== filterDate) return false;
      if (filterPayment !== 'all' && o.paymentMethod !== filterPayment) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q);
      }
      return true;
    });
  }, [state.orders, filterDate, filterPayment, searchQuery]);

  const totalFiltered = filteredOrders.reduce((s, o) => s + o.total, 0);
  const formatCurrency = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  return (
    <>
      <div className="page-header">
        <h1>📋 Orders</h1>
        <span className="badge badge-info">{filteredOrders.length} orders · {formatCurrency(totalFiltered)}</span>
      </div>

      <div className="page-body">
        {/* Filters */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="flex-gap" style={{ flexWrap: 'wrap', gap: 16 }}>
            <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
              <Search size={18} />
              <input className="input" placeholder="Search by order ID or customer..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>
            <div className="input-group" style={{ width: 180 }}>
              <label>Date</label>
              <input type="date" className="input" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
            </div>
            <div className="input-group" style={{ width: 160 }}>
              <label>Payment</label>
              <select className="input" value={filterPayment} onChange={e => setFilterPayment(e.target.value)}>
                <option value="all">All Methods</option>
                {Object.entries(PAYMENT_INFO).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="card">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📋</div>
              <h3>No orders found</h3>
              <p>Try changing filters or date</p>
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
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(order => (
                    <tr key={order.id}>
                      <td style={{ fontWeight: 600, fontFamily: 'var(--font-primary)' }}>{order.id.slice(-8)}</td>
                      <td>{order.customerName}</td>
                      <td>{order.items.length} items</td>
                      <td>
                        <span className={`badge badge-${order.paymentMethod === 'cash' ? 'success' : 'info'}`}>
                          {(PAYMENT_INFO[order.paymentMethod] || {}).name || order.paymentMethod}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--saffron)' }}>{formatCurrency(order.total)}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {new Date(order.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td>
                        <button className="btn btn-sm btn-secondary" onClick={() => setSelectedOrder(order)}>
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>Order Details — {selectedOrder.id.slice(-8)}</h2>
            <div style={{ marginBottom: 16 }}>
              <p><strong>Customer:</strong> {selectedOrder.customerName}</p>
              <p><strong>Date:</strong> {new Date(selectedOrder.timestamp).toLocaleString('en-IN')}</p>
              <p><strong>Payment:</strong> {(PAYMENT_INFO[selectedOrder.paymentMethod] || {}).name}</p>
            </div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
                <tbody>
                  {selectedOrder.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.name}</td>
                      <td>{item.unit === 'kg' ? `${item.qty}kg` : item.qty}</td>
                      <td>₹{item.price}</td>
                      <td style={{ fontWeight: 600 }}>₹{(item.price * item.qty).toFixed(0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="cart-total-row grand" style={{ marginTop: 16 }}>
              <span>Total</span>
              <span>{formatCurrency(selectedOrder.total)}</span>
            </div>
            <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)} style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
