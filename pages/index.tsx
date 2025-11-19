import { useEffect, useState } from "react";
import SummaryCard from "./components/SummaryCard";
import SalesChart from "./components/SalesChart";
import CustomerList from "./components/CustomerList";

type Customer = {
  id: number;
  name: string;
  status: "active" | "inactive";
};

type ReportData = {
  total: number;
  active: number;
  inactive: number;
  recent: Customer[];
};

export default function Dashboard() {
  const [report, setReport] = useState<ReportData | null>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/reports");
      const data = await res.json();
      setReport(data);
    }
    load();
  }, []);

  if (!report) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Customer Insights Dashboard</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard title="Total Customers" value={report.total} />
        <SummaryCard title="Active" value={report.active} />
        <SummaryCard title="Inactive" value={report.inactive} />
      </div>

      {/* Sales Trend Chart */}
      <SalesChart />

      {/* Recent Customers */}
      <div className="mt-10 bg-white shadow rounded-xl p-6">
        <h3 className="text-xl font-bold mb-4">Recently Added</h3>
        <CustomerList customers={report.recent} />
      </div>
    </div>
  );
}
