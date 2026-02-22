import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  NavLink,
  useLocation,
} from "react-router-dom";
import { Menu, X, BarChart3, Package, ShoppingCart } from "lucide-react";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import BillingPage from "./pages/BillingPage";
import ProductsPage from "./pages/ProductsPage";
import logoImg from "./assets/logo2.png";

function AppContent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative w-64 h-screen bg-white transition-transform duration-300 z-40 shadow-lg`}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-purple-200 flex items-center justify-center">
          <img
            src={logoImg}
            alt="QuickScan POS"
            className="h-9 w-auto object-contain"
          />
        </div>

        {/* Navigation */}
        <nav className="p-6 space-y-4">
          <NavLink
            to="/products"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                isActive
                  ? "bg-purple-900 text-white"
                  : "text-purple-900 hover:bg-purple-100"
              }`
            }
          >
            <Package className="h-5 w-5" />
            <span>Add / Edit Product</span>
          </NavLink>

          <NavLink
            to="/billing"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                isActive
                  ? "bg-purple-900 text-white"
                  : "text-purple-900 hover:bg-purple-100"
              }`
            }
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Billing</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            onClick={() => setIsSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg font-semibold transition-all ${
                isActive
                  ? "bg-purple-900 text-white"
                  : "text-purple-900 hover:bg-purple-100"
              }`
            }
          >
            <BarChart3 className="h-5 w-5" />
            <span>Dashboard</span>
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-purple-900 text-sm text-purple-900">
          © 2026 QuickScan POS
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="border-b px-6 py-4 flex items-center justify-between lg:hidden bg-white">
          <div className="flex items-center space-x-2">
            <img
              src={logoImg}
              alt="QuickScan POS"
              className="h-10 w-auto object-contain"
            />
            <h1 className="text-xl font-bold text-white">QuickScan POS</h1>
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-purple-900"
          >
            {isSidebarOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-white">
          <Routes>
            <Route path="/" element={<Navigate to="/products" />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/billing" element={<BillingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Navigate to="/products" />} />
          </Routes>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
