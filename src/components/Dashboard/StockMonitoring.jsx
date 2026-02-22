import { useState, useEffect } from "react";
import { AlertTriangle, Package, TrendingDown } from "lucide-react";
import { API_BASE_URL } from "../../api/api";

export default function StockMonitoring() {
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [outOfStockProducts, setOutOfStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStockData();
  }, []);

  const fetchStockData = async () => {
    try {
      setLoading(true);
      const [lowRes, outRes] = await Promise.all([
        fetch(`${API_BASE_URL}/dashboard/low-stock-products`),
        fetch(`${API_BASE_URL}/dashboard/out-of-stock-products`),
      ]);

      if (!lowRes.ok || !outRes.ok)
        throw new Error("Failed to fetch stock data");

      const lowData = await lowRes.json();
      const outData = await outRes.json();

      // Safely extract arrays from response
      const lowProducts = Array.isArray(lowData)
        ? lowData
        : lowData?.products || [];
      const outProducts = Array.isArray(outData)
        ? outData
        : outData?.products || [];

      setLowStockProducts(lowProducts);
      setOutOfStockProducts(outProducts);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Stock monitoring error:", err);
      // Mock data for development
      setLowStockProducts([
        { id: "p1", name: "Product A", quantity: 3 },
        { id: "p2", name: "Product B", quantity: 5 },
        { id: "p3", name: "Product C", quantity: 7 },
        { id: "p4", name: "Product D", quantity: 9 },
      ]);
      setOutOfStockProducts([
        { id: "p10", name: "Product X" },
        { id: "p11", name: "Product Y" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Stock Monitoring</h2>
        <button
          onClick={fetchStockData}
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

      {loading ? (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600 font-semibold">
              Loading stock data...
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Low Stock Products */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  Low Stock Products
                </h3>
                <p className="text-sm text-gray-600">Qty &lt; 10</p>
              </div>
              <div className="ml-auto bg-yellow-100 px-4 py-2 rounded-lg">
                <p className="text-2xl font-bold text-yellow-600">
                  {lowStockProducts.length}
                </p>
              </div>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-gray-300 mb-2" />
                <p className="text-gray-500 text-center">
                  No low stock products
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">ID: {product.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-yellow-600">
                        {product.quantity}
                      </p>
                      <p className="text-xs text-gray-600">units left</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Out of Stock Products */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-red-100 p-3 rounded-lg">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  Out of Stock
                </h3>
                <p className="text-sm text-gray-600">Qty = 0</p>
              </div>
              <div className="ml-auto bg-red-100 px-4 py-2 rounded-lg">
                <p className="text-2xl font-bold text-red-600">
                  {outOfStockProducts.length}
                </p>
              </div>
            </div>

            {outOfStockProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-gray-300 mb-2" />
                <p className="text-gray-500 text-center">
                  All products in stock!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {outOfStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-4 bg-red-50 border-l-4 border-red-400 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">ID: {product.id}</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                        OUT OF STOCK
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
