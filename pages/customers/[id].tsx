import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type Customer = {
  id: number;
  name: string;
  status: string;
};

export default function CustomerDetails() {
  const router = useRouter();
  const { id } = router.query;

  const [customer, setCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    if (!id) return;

    async function load() {
      const res = await fetch(`/api/customers?id=${id}`);
      const data = await res.json();
      setCustomer(data);
    }

    load();
  }, [id]);

  if (!customer) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Customer Details</h2>

      <div className="bg-white shadow rounded-xl p-6">

        <p className="mb-4">
          <strong>ID:</strong> {customer.id}
        </p>

        <p className="mb-4">
          <strong>Name:</strong> {customer.name}
        </p>

        <p className="mb-4">
          <strong>Status:</strong>{" "}
          <span
            className={`px-3 py-1 rounded text-sm ${
              customer.status === "active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {customer.status}
          </span>
        </p>

      </div>
    </div>
  );
}
