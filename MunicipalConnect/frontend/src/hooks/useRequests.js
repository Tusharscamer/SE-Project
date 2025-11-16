import { useState, useEffect } from "react";
import axios from "axios";

export default function useRequests(filter = {}) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem("token");
        const params = new URLSearchParams(filter).toString();
        const res = await axios.get(`/api/requests?${params}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequests(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, [JSON.stringify(filter)]);

  return { requests, loading };
}
