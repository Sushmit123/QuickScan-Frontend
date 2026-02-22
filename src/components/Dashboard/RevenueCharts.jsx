import { useState, useEffect, useRef } from "react";
import * as echarts from "echarts";
import { API_BASE_URL } from "../../api/api";

export default function RevenueCharts() {
  const chartRefDay = useRef(null);
  const chartRefMonth = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRevenueData();
  }, []);

  const fetchRevenueData = async () => {
    try {
      setLoading(true);
      const [dayRes, monthRes] = await Promise.all([
        fetch(`${API_BASE_URL}/dashboard/revenue-by-day`),
        fetch(`${API_BASE_URL}/dashboard/revenue-by-month`),
      ]);

      if (!dayRes.ok || !monthRes.ok)
        throw new Error("Failed to fetch revenue data");

      const dayData = await dayRes.json();
      const monthData = await monthRes.json();

      const dayChartData = Array.isArray(dayData)
        ? dayData
        : dayData?.data || [];
      const monthChartData = Array.isArray(monthData)
        ? monthData
        : monthData?.data || [];

      renderDayChart(dayChartData);
      renderMonthChart(monthChartData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderDayChart = (data) => {
    if (!chartRefDay.current) return;

    const chart = echarts.init(chartRefDay.current);
    const days = data.map((item) =>
      new Date(item.day).toLocaleDateString("en-IN"),
    );
    const revenues = data.map((item) => item.revenue);

    const option = {
      title: {
        text: "Revenue by Day",
        textStyle: { fontSize: 16, fontWeight: "bold", color: "#1f2937" },
        left: "center",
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
              <p style="margin: 4px 0; color: #60a5fa;">₹${value.toLocaleString(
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
        data: days,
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
          type: "bar",
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#3b82f6" },
              { offset: 1, color: "#1d4ed8" },
            ]),
          },
          borderRadius: [8, 8, 0, 0],
          label: {
            show: true,
            position: "top",
            color: "#1f2937",
            fontSize: 11,
            fontWeight: "bold",
            formatter: (params) => `₹${(params.value / 1000).toFixed(1)}k`,
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "#60a5fa" },
                { offset: 1, color: "#3b82f6" },
              ]),
            },
          },
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  };

  const renderMonthChart = (data) => {
    if (!chartRefMonth.current) return;

    const chart = echarts.init(chartRefMonth.current);
    const months = data.map((item) => {
      const date = new Date(item.month);
      return date.toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      });
    });
    const revenues = data.map((item) => item.revenue);

    const option = {
      title: {
        text: "Revenue by Month",
        textStyle: { fontSize: 16, fontWeight: "bold", color: "#1f2937" },
        left: "center",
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
              <p style="margin: 4px 0; color: #a855f7;">₹${value.toLocaleString(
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
        data: months,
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
          type: "bar",
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#a855f7" },
              { offset: 1, color: "#7c3aed" },
            ]),
          },
          borderRadius: [8, 8, 0, 0],
          label: {
            show: true,
            position: "top",
            color: "#1f2937",
            fontSize: 11,
            fontWeight: "bold",
            formatter: (params) => `₹${(params.value / 1000).toFixed(1)}k`,
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "#d8b4fe" },
                { offset: 1, color: "#a855f7" },
              ]),
            },
          },
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue by Day Chart */}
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
                <p className="mt-2 text-gray-600 text-sm">Loading charts...</p>
              </div>
            </div>
          ) : (
            <div ref={chartRefDay} style={{ height: "400px" }} />
          )}
        </div>

        {/* Revenue by Month Chart */}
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
                <p className="mt-2 text-gray-600 text-sm">Loading charts...</p>
              </div>
            </div>
          ) : (
            <div ref={chartRefMonth} style={{ height: "400px" }} />
          )}
        </div>
      </div>
    </div>
  );
}
