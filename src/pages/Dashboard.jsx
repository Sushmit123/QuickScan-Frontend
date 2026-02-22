import { useState } from "react";
import { TrendingUp, Package } from "lucide-react";
import SummaryCards from "../components/Dashboard/SummaryCards";
import SalesTrendChart from "../components/Dashboard/SalesTrendChart";
import TopProductsChart from "../components/Dashboard/TopProductsChart";
import RevenueCharts from "../components/Dashboard/RevenueCharts";
import StockMonitoring from "../components/Dashboard/StockMonitoring";
import { RxDashboard } from "react-icons/rx";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="px-8 py-4 flex items-center space-x-4">
          <div className="bg-purple-100 p-3 rounded-xl">
            <RxDashboard size={28} className="text-purple-700" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 text-sm">
              Real-time sales, inventory and analytics
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-8 py-8">
        {/* Tabs LEFT aligned */}
        <div className="flex gap-4 mb-10">
          <button
            onClick={() => setActiveSection("overview")}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              activeSection === "overview"
                ? "bg-purple-700 text-white shadow-md"
                : "bg-white border border-gray-300 text-gray-700 hover:border-purple-600"
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setActiveSection("charts")}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              activeSection === "charts"
                ? "bg-purple-700 text-white shadow-md"
                : "bg-white border border-gray-300 text-gray-700 hover:border-purple-600"
            }`}
          >
            Charts
          </button>

          <button
            onClick={() => setActiveSection("inventory")}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              activeSection === "inventory"
                ? "bg-purple-700 text-white shadow-md"
                : "bg-white border border-gray-300 text-gray-700 hover:border-purple-600"
            }`}
          >
            Inventory
          </button>
        </div>

        {/* Sections */}
        {activeSection === "overview" && <SummaryCards />}

        {activeSection === "charts" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <SalesTrendChart />
              <TopProductsChart />
            </div>
            <RevenueCharts />
          </div>
        )}

        {activeSection === "inventory" && <StockMonitoring />}
      </main>
    </div>
  );
}
