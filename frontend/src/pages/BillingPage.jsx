import { useState, useMemo } from 'react';
import { useApp } from '../store/AppContext';
import { PRODUCTS, CATEGORIES, CATEGORY_INFO, PAYMENT_METHODS, PAYMENT_INFO, ALL_PRODUCTS } from '../data/products';
import { Search, X, Minus, Plus, Trash2 } from 'lucide-react';

export default function BillingPage() {
  const { state, dispatch } = useApp();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES.SWEETS);
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.CASH);
  const [customerName, setCustomerName] = useState('');
  const [showReceipt, setShowReceipt] = useState(null);

  const filteredProducts = useMemo(() => {
    if (searchQuery.trim()) {
      return ALL_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nameTE.includes(searchQuery)
      );
    }
    return (PRODUCTS[activeCategory] || []).map(p => ({ ...p, category: activeCategory }));
  }, [activeCategory, searchQuery]);

  const cartTotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = state.cart.length;

  const formatCurrency = (n) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  const handlePlaceOrder = () => {
    if (state.cart.length === 0) return;
    dispatch({
      type: 'PLACE_ORDER',
      paymentMethod,
      customerName: customerName.trim() || 'Walk-in',
      orderType: 'walkin',
    });
    setShowReceipt({
      items: [...state.cart],
      total: cartTotal,
      paymentMethod,
      customerName: customerName.trim() || 'Walk-in',
      time: new Date(),
    });
    setCustomerName('');
    dispatch({ type: 'SHOW_TOAST', message: 'Order placed successfully! ✅' });
  };

  const getStep = (unit) => (unit === 'kg' ? 0.25 : 1);

  return (
    <>
      <div className="page-header">
        <h1>🧾 Billing / POS</h1>
        <div className="flex-gap">
          <span className="badge badge-info">{cartCount} items in cart</span>
        </div>
      </div>

      <div className="pos-layout">
        {/* Product Selection */}
        <div className="pos-products">
          {/* Search */}
          <div className="search-box" style={{ marginBottom: 16 }}>
            <Search size={18} />
            <input
              className="input"
              type="text"
              placeholder="Search items (English or Telugu)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="pos-search"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          {!searchQuery && (
            <div className="category-tabs">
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
          )}

          {/* Product Grid */}
          <div className="product-grid">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => dispatch({ type: 'ADD_TO_CART', product })}
              >
                <div className="product-name">{product.name}</div>
                <div className="product-name-te">{product.nameTE}</div>
                <div className="product-price">{formatCurrency(product.price)}</div>
                <div className="product-unit">per {product.unit}</div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No items found</h3>
              <p>Try a different search term</p>
            </div>
          )}
        </div>

        {/* Cart */}
        <div className="pos-cart">
          <div className="pos-cart-header">
            <div className="flex-between">
              <h3 style={{ fontFamily: 'var(--font-primary)' }}>🛒 Cart</h3>
              {cartCount > 0 && (
                <button className="btn btn-sm btn-secondary" onClick={() => dispatch({ type: 'CLEAR_CART' })}>
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="pos-cart-items">
            {state.cart.length === 0 ? (
              <div className="empty-state">
                <div className="icon">🛒</div>
                <h3>Cart is empty</h3>
                <p>Click items to add</p>
              </div>
            ) : (
              state.cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <div className="name">{item.name}</div>
                    <div className="price-unit">{formatCurrency(item.price)}/{item.unit}</div>
                  </div>
                  <div className="cart-qty">
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - getStep(item.unit) })}>
                      <Minus size={14} />
                    </button>
                    <span className="qty">
                      {item.unit === 'kg' ? `${item.qty}kg` : item.qty}
                    </span>
                    <button onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + getStep(item.unit) })}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="cart-item-total">{formatCurrency(item.price * item.qty)}</div>
                  <button className="cart-remove" onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: item.id })}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>

          {cartCount > 0 && (
            <div className="pos-cart-footer">
              {/* Customer name */}
              <input
                className="input"
                placeholder="Customer name (optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                style={{ marginBottom: 12, fontSize: '0.85rem' }}
              />

              {/* Payment Methods */}
              <div className="payment-methods">
                {Object.entries(PAYMENT_INFO).map(([key, info]) => (
                  <button
                    key={key}
                    className={`payment-method ${paymentMethod === key ? 'selected' : ''}`}
                    onClick={() => setPaymentMethod(key)}
                  >
                    {info.icon} {info.name}
                  </button>
                ))}
              </div>

              {/* Totals */}
              <div className="cart-total-row">
                <span>Items</span>
                <span>{cartCount}</span>
              </div>
              <div className="cart-total-row grand">
                <span>Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>

              <button className="btn btn-primary btn-lg" onClick={handlePlaceOrder} style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
                Place Order — {formatCurrency(cartTotal)}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && (
        <div className="modal-overlay" onClick={() => setShowReceipt(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 360 }}>
            <div className="receipt">
              <div className="receipt-header">
                <h3>🍬 Kwality Sweets</h3>
                <p style={{ fontSize: '0.7rem', margin: '4px 0' }}>Since 30 Years of Trust</p>
                <p style={{ fontSize: '0.7rem' }}>
                  {showReceipt.time.toLocaleDateString('en-IN')} {showReceipt.time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <p style={{ fontSize: '0.7rem' }}>Customer: {showReceipt.customerName}</p>
              </div>
              <div className="receipt-items">
                {showReceipt.items.map((item, i) => (
                  <div className="receipt-row" key={i}>
                    <span>{item.name} x{item.unit === 'kg' ? `${item.qty}kg` : item.qty}</span>
                    <span>₹{(item.price * item.qty).toFixed(0)}</span>
                  </div>
                ))}
              </div>
              <div className="receipt-row receipt-total">
                <span>TOTAL</span>
                <span>₹{showReceipt.total.toFixed(0)}</span>
              </div>
              <div className="receipt-row" style={{ fontSize: '0.7rem' }}>
                <span>Payment</span>
                <span>{(PAYMENT_INFO[showReceipt.paymentMethod] || {}).name}</span>
              </div>
              <p style={{ textAlign: 'center', marginTop: 12, fontSize: '0.7rem' }}>Thank you! Visit again 🙏</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setShowReceipt(null)} style={{ width: '100%', justifyContent: 'center', marginTop: 16 }}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
