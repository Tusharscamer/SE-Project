import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Welcome to MunicipalConnect
        </h1>
        <p className="text-gray-700 mb-8">
          Submit requests, track municipal services, and stay updated with city administration.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-white text-blue-700 border border-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
          >
            Register
          </Link>
        </div>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Submit Requests</h2>
            <p className="text-gray-600 text-sm">Report potholes, streetlights, water issues, and more directly to the city.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Track Requests</h2>
            <p className="text-gray-600 text-sm">Check the status of your requests and get notified about updates.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">Dashboard & Analytics</h2>
            <p className="text-gray-600 text-sm">View city-wide service metrics and department performance.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
