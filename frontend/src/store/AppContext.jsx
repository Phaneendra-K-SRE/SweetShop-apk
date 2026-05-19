import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

// Load from localStorage
const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch { return fallback; }
};

const initialState = {
  isAuthenticated: loadState('ks_auth', false),
  cart: [],
  orders: loadState('ks_orders', []),
  inventory: loadState('ks_inventory', {}),
  dailyReceipts: loadState('ks_receipts', {}),
  toast: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, isAuthenticated: false, cart: [] };

    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.product.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(i =>
            i.id === action.product.id
              ? { ...i, qty: +(i.qty + (action.qty || (i.unit === 'kg' ? 0.25 : 1))).toFixed(3) }
              : i
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.product, qty: action.qty || (action.product.unit === 'kg' ? 0.5 : 1) }],
      };
    }

    case 'UPDATE_QTY': {
      const newQty = +action.qty.toFixed(3);
      if (newQty <= 0) {
        return { ...state, cart: state.cart.filter(i => i.id !== action.id) };
      }
      return {
        ...state,
        cart: state.cart.map(i => i.id === action.id ? { ...i, qty: newQty } : i),
      };
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.id) };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'PLACE_ORDER': {
      const order = {
        id: 'ORD-' + Date.now(),
        items: [...state.cart],
        total: state.cart.reduce((s, i) => s + i.price * i.qty, 0),
        paymentMethod: action.paymentMethod,
        customerName: action.customerName || 'Walk-in',
        timestamp: new Date().toISOString(),
        date: new Date().toISOString().split('T')[0],
        type: action.orderType || 'walkin',
      };
      return { ...state, orders: [order, ...state.orders], cart: [] };
    }

    case 'UPDATE_INVENTORY': {
      const today = new Date().toISOString().split('T')[0];
      const key = `${today}_${action.productId}`;
      return {
        ...state,
        inventory: { ...state.inventory, [key]: action.quantity },
      };
    }

    case 'SAVE_DAILY_RECEIPT': {
      const today = new Date().toISOString().split('T')[0];
      return {
        ...state,
        dailyReceipts: {
          ...state.dailyReceipts,
          [today]: { ...state.dailyReceipts[today], ...action.receipt, savedAt: new Date().toISOString() },
        },
      };
    }

    case 'SHOW_TOAST':
      return { ...state, toast: { message: action.message, type: action.toastType || 'success' } };

    case 'HIDE_TOAST':
      return { ...state, toast: null };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('ks_auth', JSON.stringify(state.isAuthenticated));
  }, [state.isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('ks_orders', JSON.stringify(state.orders));
  }, [state.orders]);

  useEffect(() => {
    localStorage.setItem('ks_inventory', JSON.stringify(state.inventory));
  }, [state.inventory]);

  useEffect(() => {
    localStorage.setItem('ks_receipts', JSON.stringify(state.dailyReceipts));
  }, [state.dailyReceipts]);

  // Auto-hide toast
  useEffect(() => {
    if (state.toast) {
      const t = setTimeout(() => dispatch({ type: 'HIDE_TOAST' }), 3000);
      return () => clearTimeout(t);
    }
  }, [state.toast]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
