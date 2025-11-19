import { useEffect, useState } from "react";
import Link from "next/link";

type Customer = {
  id: number;
  name: string;
  status: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/customers");
      const data = await res.json();
      setCustomers(data);
    }
    load();
  }, []);

  if (!customers.length) return <p className="p-6">Loading customers...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Customers</h2>

      <div className="bg-white shadow rounded-xl p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">ID</th>
              <th className="py-2">Name</th>
              <th className="py-2">Status</th>
              <th className="py-2"></th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="py-3">{c.id}</td>
                <td>{c.name}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded text-sm ${
                      c.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>

                <td>
                  <a
                    href={`/customers/${c.id}`}
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
