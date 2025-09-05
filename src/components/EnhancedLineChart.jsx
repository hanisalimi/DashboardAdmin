import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { TrendingUp, Users } from "lucide-react"; // optional icons

const data = [
  { name: "Jan", uv: 400, pv: 2400 },
  { name: "Feb", uv: 300, pv: 1398 },
  { name: "Mar", uv: 200, pv: 9800 },
  { name: "Apr", uv: 278, pv: 3908 },
  { name: "May", uv: 189, pv: 4800 },
  { name: "Jun", uv: 239, pv: 3800 },
  { name: "Jul", uv: 349, pv: 4300 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
        <p className="font-bold text-sm mb-2">{label}</p>
        {payload.map((item) => (
          <div key={item.dataKey} className="flex items-center text-sm mb-1">
            <span
              className="inline-block w-3 h-3 rounded-full mr-2"
              style={{ backgroundColor: item.color }}
            ></span>
            <span className="font-medium">{item.name}:</span>
            <span className="ml-1">{item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const EnhancedLineChart = () => (
  <div className="w-full h-96 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg">
    <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
      <TrendingUp size={20} className="text-blue-500" />
      User Activity Overview
    </h2>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="name"
          stroke="#9ca3af"
          tick={{ fontSize: 12, fontWeight: 500 }}
        />
        <YAxis
          stroke="#9ca3af"
          tick={{ fontSize: 12, fontWeight: 500 }}
          allowDecimals={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          verticalAlign="top"
          align="right"
          iconType="circle"
          wrapperStyle={{
            fontSize: 12,
            fontWeight: 500,
            marginBottom: "20px",
          }}
        />
        <Line
          type="monotone"
          dataKey="uv"
          name="Active Users"
          stroke="#3b82f6"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 7 }}
        />
        <Line
          type="monotone"
          dataKey="pv"
          name="Page Views"
          stroke="#10b981"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default EnhancedLineChart;
