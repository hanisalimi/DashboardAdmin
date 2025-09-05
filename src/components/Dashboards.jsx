import React from "react";
import EnhancedLineChart from "./EnhancedLineChart";

export default function Dashboard() {
  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <EnhancedLineChart />
    </main>
  );
}
