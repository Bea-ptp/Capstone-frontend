import apiClient from "./apiClient";

// GET all spices
export function getSpices() {
  return apiClient.get("/spices");
}

// GET one spice by ID
export function getSpice(id) {
  return apiClient.get(`/spices/${id}`);
}

// CREATE a spice
export function createSpice(data) {
  return apiClient.post("/spices", data);
}

// UPDATE a spice
export function updateSpice(id, data) {
  return apiClient.put(`/spices/${id}`, data);
}

// DELETE a spice
export function deleteSpice(id) {
  return apiClient.delete(`/spices/${id}`);
}