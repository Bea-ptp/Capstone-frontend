import apiClient from "./apiClient.js";

// REGISTER
export async function registerUser(name, email, password, country) {
  const response = await apiClient.post("/auth/register", {
    name,
    email,
    password,
    country,
  });

  return response.data;

}

// LOGIN
export async function loginUser(email, password) {
  const response = await apiClient.post("/auth/login", {
    email,
    password,
  });

  return response.data;
}

// GET CURRENT USER
export async function getCurrentUser() {
  const response = await apiClient.get("/auth/me");
  return response.data;
}

// LOGOUT
export async function logoutUser() {
  const response = await apiClient.post("/auth/logout");
  return response.data;
}