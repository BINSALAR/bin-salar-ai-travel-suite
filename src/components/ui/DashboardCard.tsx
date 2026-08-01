type DashboardCardProps = {
  title: string;
  value: string;
  icon: string;
};

export default function DashboardCard({
  title,
  value,
  icon,
}: DashboardCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="text-3xl">
        {icon}
      </div>

      <h3 className="mt-4 text-gray-600">
        {title}
      </h3>

      <p className="mt-2 text-3xl font-bold text-gray-900">
        {value}
      </p>
    </div>
  );
}