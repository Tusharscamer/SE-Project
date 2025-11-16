import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold">
        🏛️ e-Governance
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
        <Link to="/requests" className="hover:text-gray-200">Requests</Link>
        <Link to="/contact" className="hover:text-gray-200">Contact</Link>

        <Link
          to="/login"
          className="bg-white text-blue-700 px-3 py-1 rounded-lg font-semibold hover:bg-gray-100"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
