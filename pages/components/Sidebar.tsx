import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen bg-gray-100 border-r p-6 space-y-6 fixed">
      <h2 className="text-2xl font-bold">Daxwell</h2>

      <nav className="space-y-4">

        {/* Dashboard */}
        <Link
          href="/"
          className={`block text-lg ${
            pathname === "/" ? "text-gray-400 pointer-events-none" : "hover:text-blue-600"
          }`}
        >
          Dashboard
        </Link>

        {/* Customers */}
        <Link
          href="/customers"
          className={`block text-lg ${
            pathname === "/customers"
              ? "text-gray-400 pointer-events-none"
              : "hover:text-blue-600"
          }`}
        >
          Customers
        </Link>

        {/* Reports */}
        <Link
          href="/reports"
          className={`block text-lg ${
            pathname === "/reports"
              ? "text-gray-400 pointer-events-none"
              : "hover:text-blue-600"
          }`}
        >
          Reports
        </Link>

        {/* Settings */}
        <Link
          href="/settings"
          className={`block text-lg ${
            pathname === "/settings"
              ? "text-gray-400 pointer-events-none"
              : "hover:text-blue-600"
          }`}
        >
          Settings
        </Link>

      </nav>
    </div>
  );
}
