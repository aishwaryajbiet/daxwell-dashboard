import { useEffect, useState } from "react";
import Link from "next/link";
type Customer = {
  id: number;
  name: string ;
  status: "active" | "inactive";
};
type Props={
  customers:Customer[];

};

export default function CustomerList({customers}:Props) {
  const [list, setList] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // Fetch API
useEffect(() => {
  async function loadData() {
    setLoading(true);
    const res = await fetch("/api/customers");
    const data = await res.json();
    setList(data);
    setLoading(false);
  }
  loadData();
}, []);


  // 🔥 Show spinner while loading
  if (loading) {
    return (
      <div className="p-6 bg-white rounded-xl shadow mt-10 text-center">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading customers...</p>
      </div>
    );
  }

  // 🔥 Filtering logic (INSIDE component)
  const filteredCustomers = customers.filter((cust) => {
    const matchesSearch = cust.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ? true : cust.status === filter;

    return matchesSearch && matchesFilter;
  });

  // 🔥 Main return (ONLY ONE)
  return (
    <div className="mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Customers</h2>

      {/* Search + Filter UI */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <input
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-lg w-full md:w-1/2"
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded-lg w-full md:w-40"
        >
          <option value="all">All Customers</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </select>
      </div>

      {/* Customer List */}
      <ul className="space-y-3">
        {filteredCustomers.map((cust) => (
          <li
            key={cust.id}
            className="p-4 bg-gray-50 rounded-lg border hover:bg-gray-100 transition"
          >
            <Link href={`/customers/${cust.id}`}>
              <span className="cursor-pointer hover:underline text-blue-600 font-medium">
                {cust.name}
              </span>
            </Link>

            <span
              className={`ml-3 px-2 py-1 text-sm rounded ${
                cust.status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {cust.status}
            </span>
          </li>
        ))}
      </ul>

      {filteredCustomers.length === 0 && (
        <p className="text-gray-500 text-center mt-4">
          No customers found.
        </p>
      )}
    </div>
  );
}
