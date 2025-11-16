
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../context/AuthContext";
import * as authService from "../services/authService";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setAuthUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      console.log({ name, email, phone, password });
      const data = await authService.register({ name, email, phone, password });
      // Expecting backend to return { token } or { token: '...' }
      const token = data?.token || data?.accessToken || null;
      if (!token) {
        // If backend returns user object instead, try to handle that case
        // but normally token should be returned on successful registration
        console.warn("No token returned by register endpoint:", data);
      } else {
        localStorage.setItem("token", token);
      }

      // If backend doesn't return full user, try to fetch it inside AuthContext
      // We'll set the user if backend returned it directly (data.user)
      if (data?.user) {
        setAuthUser(data.user);
      }

      // Navigate to dashboard / home after successful registration
      navigate("/");
    } catch (err) {
      // Prefer API provided message, fall back to generic
      const message = err?.response?.data?.message || err?.message || "Registration failed";
      setError(message);
      console.error("Register error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-semibold mb-4">Create an account</h2>

          {error && (
            <div className="bg-red-100 text-red-800 p-2 mb-4 rounded">{error}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <label className="block mb-2">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border p-2 mb-3 rounded"
            />

            <label className="block mb-2">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              className="w-full border p-2 mb-3 rounded"
            />

            <label className="block mb-2">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border p-2 mb-3 rounded"
            />

            <label className="block mb-2">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              className="w-full border p-2 mb-4 rounded"
            />

            <button
              type="submit"
              className="bg-blue-700 text-white py-2 rounded font-semibold hover:bg-blue-800 w-full"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

