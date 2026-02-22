import AddProduct from "../components/AddProduct";
import { FiPackage } from "react-icons/fi";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="px-8 py-4 flex items-center space-x-4">
          <div className="bg-purple-100 p-3 rounded-xl">
            <FiPackage size={28} className="text-purple-700" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Products Management
            </h1>
            <p className="text-gray-500 text-sm">
              Add, edit and manage your product inventory with barcode support
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full  py-2 px-2">
        {/* Card Container */}
        <div className="bg-white ">
          <AddProduct />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-purple-900">QuickScan POS</span>{" "}
            – Smart Billing & Inventory Management System
          </p>
        </div>
      </footer>
    </div>
  );
}
