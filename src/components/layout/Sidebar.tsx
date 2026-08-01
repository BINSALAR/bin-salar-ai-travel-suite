import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-blue-950 text-white p-6">

      <h2 className="text-2xl font-bold mb-10">
        BIN SALAR AI
      </h2>

      <nav className="space-y-3">

        <Link
          href="/"
          className="block bg-blue-800 rounded-lg p-3 hover:bg-blue-700"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/customers"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          👥 Customers
        </Link>

        <Link
          href="/packages"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          📦 Travel Packages
        </Link>

        <Link
          href="/flights"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          ✈️ Flights
        </Link>

        <Link
          href="/hotels"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          🏨 Hotels
        </Link>

        <Link
          href="/visa"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          🛂 Visa Management
        </Link>

        <Link
          href="/ai-quotes"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          🤖 AI Umrah Quotes
        </Link>

        <Link
          href="/settings"
          className="block hover:bg-blue-800 rounded-lg p-3"
        >
          ⚙️ Settings
        </Link>

      </nav>

    </aside>
  );
}