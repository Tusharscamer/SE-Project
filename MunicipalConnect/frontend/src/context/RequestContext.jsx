import { createContext, useState, useEffect } from "react";
import apiClient from "../services/apiClient";

export const RequestContext = createContext();

export function RequestProvider({ children }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async (filter = {}) => {
    setLoading(true);
    try {
      const res = await apiClient.get("/requests", { params: filter });
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  const addRequest = (newRequest) => {
    setRequests((prev) => [newRequest, ...prev]);
  };

  const updateRequest = (updated) => {
    setRequests((prev) =>
      prev.map((req) => (req._id === updated._id ? updated : req))
    );
  };

  return (
    <RequestContext.Provider
      value={{ requests, loading, fetchRequests, addRequest, updateRequest }}
    >
      {children}
    </RequestContext.Provider>
  );
}
