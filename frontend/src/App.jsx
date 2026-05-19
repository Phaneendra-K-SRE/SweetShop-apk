import { useState } from 'react';
import { useApp } from './store/AppContext';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import BillingPage from './pages/BillingPage';
import InventoryPage from './pages/InventoryPage';
import OrdersPage from './pages/OrdersPage';
import ProductsPage from './pages/ProductsPage';
import ReportsPage from './pages/ReportsPage';
import {
  LayoutDashboard, Receipt, Package, ClipboardList, ShoppingBag,
  BarChart3, LogOut, Menu, X
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'billing', label: 'Billing / POS', icon: Receipt },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
  { id: 'products', label: 'Products', icon: ShoppingBag },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const PAGE_MAP = {
  dashboard: Dashboard,
  billing: BillingPage,
  inventory: InventoryPage,
  orders: OrdersPage,
  products: ProductsPage,
  reports: ReportsPage,
};

export default function App() {
  const { state, dispatch } = useApp();
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!state.isAuthenticated) {
    return <LoginPage />;
  }

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  return (
    <div className="app-layout">
      {/* Mobile menu button */}
      <button
        className="btn btn-icon btn-secondary"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{
          position: 'fixed', top: 16, left: 16, zIndex: 200,
          display: 'none',
        }}
        id="mobile-menu-btn"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">🍬</div>
          <div>
            <h2>Kwality Sweets</h2>
            <small>Shop Management</small>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                onClick={() => { setActivePage(item.id); setSidebarOpen(false); }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            className="nav-item"
            onClick={() => {
              dispatch({ type: 'LOGOUT' });
              dispatch({ type: 'SHOW_TOAST', message: 'Logged out successfully', toastType: 'success' });
            }}
            style={{ color: 'var(--danger)' }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <PageComponent />
      </main>

      {/* Toast */}
      {state.toast && (
        <div className={`toast ${state.toast.type}`}>
          {state.toast.type === 'success' ? '✅' : '❌'} {state.toast.message}
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          #mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
