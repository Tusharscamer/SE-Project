export default function DashboardCard({ title, value, icon, color }) {
  return (
    <div
      className={`flex items-center justify-between bg-white shadow-md rounded-xl p-5 border-l-4 ${color}`}
    >
      <div>
        <h3 className="text-gray-600 text-sm uppercase tracking-wide">{title}</h3>
        <p className="text-2xl font-semibold text-gray-900 mt-1">{value}</p>
      </div>
      <div className="text-3xl opacity-80">{icon}</div>
    </div>
  );
}
