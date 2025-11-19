import { useEffect, useState } from "react";

type ReportData = {
  total: number;
  active: number;
  inactive: number;
  recent: {
    id: number;
    name: string;
    status: string;
  }[];
};

export default function Reports() {
  const [report, setReport] = useState<ReportData | null>(null);

  useEffect(() => {
    fetch("/api/reports")
      .then((res) => res.json())
      .then((data) => setReport(data));
  }, []);

  if (!report) return <p className="p-6">Loading reports...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Reports</h2>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white shadow rounded-xl text-center">
          <h3 className="text-gray-500">Total Customers</h3>
          <p className="text-3xl font-bold">{report.total}</p>
        </div>

        <div className="p-6 bg-white shadow rounded-xl text-center">
          <h3 className="text-gray-500">Active</h3>
          <p className="text-3xl font-bold text-green-600">{report.active}</p>
        </div>

        <div className="p-6 bg-white shadow rounded-xl text-center">
          <h3 className="text-gray-500">Inactive</h3>
          <p className="text-3xl font-bold text-red-600">{report.inactive}</p>
        </div>
      </div>

      {/* Recent */}
      <div className="mt-10 bg-white p-6 shadow rounded-xl">
        <h3 className="text-xl font-bold mb-4">Recently Added</h3>

        <ul className="divide-y">
          {report.recent.map((c) => (
            <li key={c.id} className="py-3 flex justify-between">
              <span>{c.name}</span>
              <span
                className={`px-2 py-1 rounded text-sm ${
                  c.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {c.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
