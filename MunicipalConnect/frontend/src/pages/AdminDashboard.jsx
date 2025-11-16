import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DashboardCard from "../components/DashboardCard";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/reports/kpis", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Admin Dashboard</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard title="Total Requests" value={stats.totalRequests || 0} />
            <DashboardCard title="Pending Requests" value={stats.pendingRequests || 0} />
            <DashboardCard title="Resolved Requests" value={stats.resolvedRequests || 0} />
            <DashboardCard title="Departments" value={stats.totalDepartments || 0} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
