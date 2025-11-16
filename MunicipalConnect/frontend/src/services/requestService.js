import apiClient from "./apiClient";

export const fetchRequests = (filter = {}) =>
  apiClient.get("/requests", { params: filter });

export const fetchRequestById = (id) => apiClient.get(`/requests/${id}`);

export const createRequest = (formData) =>
  apiClient.post("/requests", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateRequestStatus = (id, status, message = "") =>
  apiClient.put(`/requests/${id}/status`, { status, message });
