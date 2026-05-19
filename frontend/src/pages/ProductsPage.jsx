import { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { PRODUCTS, CATEGORY_INFO, CATEGORIES } from '../data/products';
import { Search } from 'lucide-react';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.SWEETS);
  const [searchQuery, setSearchQuery] = useState('');

  const products = PRODUCTS[activeCategory] || [];
  const filtered = searchQuery
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.nameTE.includes(searchQuery))
    : products;

  return (
    <>
      <div className="page-header">
        <h1>🍬 Product Catalog</h1>
        <span className="badge badge-warning">{filtered.length} items</span>
      </div>

      <div className="page-body">
        <div className="flex-gap" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
          <div className="search-box" style={{ flex: 1, minWidth: 200 }}>
            <Search size={18} />
            <input className="input" placeholder="Search products..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(CATEGORY_INFO).map(([key, info]) => (
              <button key={key} className={`category-tab ${activeCategory === key ? 'active' : ''}`} onClick={() => setActiveCategory(key)}>
                {info.icon} {info.name}
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item Name</th>
                  <th>Telugu Name</th>
                  <th>Unit</th>
                  <th>Price (₹)</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product, idx) => (
                  <tr key={product.id}>
                    <td style={{ color: 'var(--text-muted)' }}>{idx + 1}</td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{product.nameTE}</td>
                    <td>
                      <span className="badge badge-info">{product.unit}</span>
                    </td>
                    <td style={{ fontWeight: 700, color: 'var(--saffron)', fontFamily: 'var(--font-primary)', fontSize: '1rem' }}>
                      ₹{product.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
