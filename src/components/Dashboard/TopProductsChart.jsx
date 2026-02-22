import { useState, useEffect, useRef } from "react";
import * as echarts from "echarts";
import { API_BASE_URL } from "../../api/api";

export default function TopProductsChart() {
  const chartRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTopProducts();
  }, []);

  const fetchTopProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${API_BASE_URL}/dashboard/top-selling-products`,
      );
      if (!response.ok) throw new Error("Failed to fetch top products");
      const data = await response.json();
      const chartData = Array.isArray(data) ? data : data?.products || [];
      renderChart(chartData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = (products) => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);
    const names = products.map((p) => p.name);
    const sold = products.map((p) => p.total_sold);

    const colors = [
      "#ef4444",
      "#f97316",
      "#eab308",
      "#84cc16",
      "#22c55e",
      "#10b981",
      "#14b8a6",
    ];

    const option = {
      title: {
        text: "Top Selling Products",
        textStyle: { fontSize: 16, fontWeight: "bold", color: "#1f2937" },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "rgba(50, 50, 50, 0.9)",
        borderColor: "#333",
        textStyle: { color: "#fff" },
        formatter: (params) => {
          if (params.length > 0) {
            const value = params[0].value;
            return `<div style="padding: 8px;">
              <p style="margin: 0;">${params[0].name}</p>
              <p style="margin: 4px 0; color: #60a5fa;">Sold: ${value} units</p>
            </div>`;
          }
        },
      },
      grid: {
        left: "3%",
        right: "3%",
        bottom: "10%",
        top: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: names,
        axisLine: { lineStyle: { color: "#d1d5db" } },
        axisLabel: { color: "#6b7280", fontSize: 12 },
      },
      yAxis: {
        type: "value",
        axisLine: { lineStyle: { color: "#d1d5db" } },
        axisLabel: { color: "#6b7280", fontSize: 12 },
        splitLine: { lineStyle: { color: "#e5e7eb" } },
      },
      series: [
        {
          data: sold,
          type: "bar",
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#f97316" },
              { offset: 1, color: "#ea580c" },
            ]),
          },
          borderRadius: [8, 8, 0, 0],
          label: {
            show: true,
            position: "top",
            color: "#1f2937",
            fontSize: 11,
            fontWeight: "bold",
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "#fdba74" },
                { offset: 1, color: "#f97316" },
              ]),
            },
          },
        },
      ],
    };

    chart.setOption(option);

    // Handle resize
    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {error && (
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 rounded mb-4 text-sm">
          Using mock data - API connection issue
        </div>
      )}
      {loading ? (
        <div className="h-96 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600 text-sm">Loading chart...</p>
          </div>
        </div>
      ) : (
        <div ref={chartRef} style={{ height: "400px" }} />
      )}
    </div>
  );
}
