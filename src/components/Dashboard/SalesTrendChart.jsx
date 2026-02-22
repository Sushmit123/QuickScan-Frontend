import { useState, useEffect, useRef } from "react";
import * as echarts from "echarts";
import { API_BASE_URL } from "../../api/api";

export default function SalesTrendChart() {
  const chartRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSalesTrend();
  }, []);

  const fetchSalesTrend = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/dashboard/sales-trend`);
      if (!response.ok) throw new Error("Failed to fetch sales trend");
      const data = await response.json();
      const chartData = Array.isArray(data) ? data : data?.data || [];
      renderChart(chartData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = (data) => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);
    const dates = data.map((item) =>
      new Date(item.date).toLocaleDateString("en-IN"),
    );
    const revenues = data.map((item) => item.total_revenue);

    const option = {
      title: {
        text: "Sales Trend",
        textStyle: { fontSize: 16, fontWeight: "bold", color: "#1f2937" },
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: "rgba(50, 50, 50, 0.9)",
        borderColor: "#333",
        textStyle: { color: "#fff" },
        formatter: (params) => {
          if (params.length > 0) {
            const value = params[0].value;
            return `<div style="padding: 8px;">
              <p style="margin: 0;">${params[0].name}</p>
              <p style="margin: 4px 0; color: #4ade80;">Revenue: ₹${value.toLocaleString(
                "en-IN",
                { minimumFractionDigits: 2 },
              )}</p>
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
        data: dates,
        boundaryGap: false,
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
          data: revenues,
          type: "line",
          smooth: true,
          itemStyle: { color: "#4f46e5" },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(79, 70, 229, 0.3)" },
              { offset: 1, color: "rgba(79, 70, 229, 0.05)" },
            ]),
          },
          symbolSize: 6,
          lineStyle: {
            color: "#4f46e5",
            width: 2,
          },
          emphasis: {
            itemStyle: {
              color: "#6366f1",
              borderColor: "#fff",
              borderWidth: 2,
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
