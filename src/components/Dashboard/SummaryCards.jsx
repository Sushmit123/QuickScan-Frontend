import { useState, useEffect } from "react";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  AlertTriangle,
  DollarSign,
  Calendar,
} from "lucide-react";
import { API_BASE_URL } from "../../api/api";

export default function SummaryCards() {
  const [summary, setSummary] = useState({
    total_revenue: 0,
    total_orders: 0,
    total_products: 0,
    low_stock_count: 0,
    today_revenue: 0,
    out_of_stock_count: 0,
    inventory_value: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/dashboard/summary`);
      if (!response.ok) throw new Error("Failed to fetch summary");
      const data = await response.json();
      setSummary(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      // Set mock data for development
      setSummary({
        total_revenue: 45000.5,
        total_orders: 125,
        total_products: 50,
        low_stock_count: 8,
        today_revenue: 2300.75,
        out_of_stock_count: 2,
        inventory_value: 75000.0,
      });
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${summary.total_revenue?.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: DollarSign,
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      desc: "All time",
    },
    {
      title: "Today Revenue",
      value: `₹${summary.today_revenue?.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: Calendar,
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      desc: "Today's sales",
    },
    {
      title: "Total Orders",
      value: summary.total_orders?.toString() || "0",
      icon: ShoppingCart,
      gradient: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      desc: "Bills generated",
    },
    {
      title: "Total Products",
      value: summary.total_products?.toString() || "0",
      icon: Package,
      gradient: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      desc: "In inventory",
    },
    {
      title: "Low Stock Products",
      value: summary.low_stock_count?.toString() || "0",
      icon: AlertTriangle,
      gradient: "from-yellow-500 to-yellow-600",
      bgColor: "bg-yellow-50",
      desc: "Qty < 10",
    },
    {
      title: "Out of Stock",
      value: summary.out_of_stock_count?.toString() || "0",
      icon: TrendingUp,
      gradient: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      desc: "Qty = 0",
    },
    {
      title: "Inventory Value",
      value: `₹${summary.inventory_value?.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: DollarSign,
      gradient: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      desc: "Total value",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Summary</h2>
        <button
          onClick={fetchSummary}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold text-sm"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded">
          <p className="text-sm">Using mock data - API connection issue</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className={`${card.bgColor} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 border-transparent hover:border-indigo-500`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-gray-600 text-sm font-medium mb-1">
                    {card.title}
                  </p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {loading ? (
                      <span className="inline-block w-20 h-6 bg-gray-300 rounded animate-pulse"></span>
                    ) : (
                      card.value
                    )}
                  </h3>
                  <p className="text-xs text-gray-500">{card.desc}</p>
                </div>
                <div
                  className={`bg-gradient-to-br ${card.gradient} p-3 rounded-lg text-white`}
                >
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
