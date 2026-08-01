import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import DashboardCard from "../components/ui/DashboardCard";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <main className="flex-1 p-8">

        <Header />

        <section>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-gray-600">
            Manage your travel business from one powerful platform.
          </p>
        </section>


        <div className="grid md:grid-cols-4 gap-6 mt-8">

          <DashboardCard
            title="Travel Packages"
            value="12"
            icon="📦"
          />

          <DashboardCard
            title="Customers"
            value="250"
            icon="👥"
          />

          <DashboardCard
            title="Trips Booked"
            value="45"
            icon="✈️"
          />

          <DashboardCard
            title="Revenue"
            value="$12,500"
            icon="💰"
          />

        </div>


      </main>

    </div>
  );
}