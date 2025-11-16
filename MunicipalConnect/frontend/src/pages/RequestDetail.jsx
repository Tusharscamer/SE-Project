import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";

export default function RequestDetail() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`/api/requests/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequest(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!request) return <p>Request not found</p>;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Request Details</h2>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p><strong>Service Type:</strong> {request.serviceType}</p>
          <p><strong>Description:</strong> {request.description}</p>
          <p><strong>Status:</strong> {request.status}</p>
          <p><strong>Priority:</strong> {request.priority}</p>
          {request.attachmentUrl && (
            <p>
              <strong>Attachment:</strong>{" "}
              <a href={request.attachmentUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                View File
              </a>
            </p>
          )}
          <h3 className="mt-4 font-semibold">History</h3>
          <ul className="list-disc pl-6">
            {request.history.map((h, i) => (
              <li key={i}>
                <strong>{h.status}</strong> by {h.by?.name || "User"} - {new Date(h.createdAt).toLocaleString()}
                {h.message && ` (${h.message})`}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
