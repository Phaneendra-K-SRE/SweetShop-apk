import { useState } from 'react';
import { useApp } from '../store/AppContext';
import { PRODUCTS, CATEGORIES, CATEGORY_INFO } from '../data/products';
import { Package, Save, Search } from 'lucide-react';

export default function InventoryPage() {
  const { state, dispatch } = useApp();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.SWEETS);
  const [searchQuery, setSearchQuery] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const getQty = (productId) => {
    const key = `${today}_${productId}`;
    return state.inventory[key] || '';
  };

  const setQty = (productId, value) => {
    dispatch({ type: 'UPDATE_INVENTORY', productId, quantity: value });
  };

  const products = PRODUCTS[activeCategory] || [];
  const filtered = searchQuery
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.nameTE.includes(searchQuery))
    : products;

  const totalReceived = Object.entries(state.inventory)
    .filter(([key]) => key.startsWith(today))
    .reduce((count, [, val]) => count + (val ? 1 : 0), 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>📦 Inventory - Kharkhana Receipt</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Record daily stock received from Kharkhana
          </p>
        </div>
        <div className="flex-gap">
          <span className="badge badge-success">{totalReceived} items logged today</span>
        </div>
      </div>

      <div className="page-body">
        <div className="flex-gap" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
          <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
            <Search size={18} />
            <input
              className="input"
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(CATEGORY_INFO).map(([key, info]) => (
              <button
                key={key}
                className={`category-tab ${activeCategory === key ? 'active' : ''}`}
                onClick={() => setActiveCategory(key)}
              >
                {info.icon} {info.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>
              <Package size={16} style={{ display: 'inline', marginRight: 8 }} />
              {CATEGORY_INFO[activeCategory]?.icon} {CATEGORY_INFO[activeCategory]?.name} — Stock Received Today ({today})
            </h3>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Telugu</th>
                  <th>Unit</th>
                  <th>Price/Unit</th>
                  <th>Qty Received</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(product => {
                  const qty = getQty(product.id);
                  const value = qty ? product.price * parseFloat(qty) : 0;
                  return (
                    <tr key={product.id}>
                      <td style={{ fontWeight: 600 }}>{product.name}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{product.nameTE}</td>
                      <td>{product.unit}</td>
                      <td>₹{product.price}</td>
                      <td>
                        <input
                          type="number"
                          className="inventory-input"
                          value={qty}
                          onChange={(e) => setQty(product.id, e.target.value)}
                          placeholder="0"
                          min="0"
                          step={product.unit === 'kg' ? '0.5' : '1'}
                        />
                      </td>
                      <td style={{ fontWeight: 600, color: value ? 'var(--saffron)' : 'var(--text-muted)' }}>
                        {value ? `₹${value.toLocaleString('en-IN')}` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No items found</h3>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
