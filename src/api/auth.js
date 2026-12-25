import apiClient from "./axios";

export async function registerUser(credentials) {
  const response = await apiClient.post("/auth/register", credentials);
  return response.data.data;
}

export async function loginUser(credentials) {
  const response = await apiClient.post("/auth/login", credentials);
  return response.data.data;
}

export async function getDemoStatus() {
  const response = await apiClient.get("/auth/demo");
  return response.data.data;
}

export async function loginDemo() {
  const response = await apiClient.post("/auth/demo");
  return response.data.data;
}

export async function updateMyName(name) {
  const response = await apiClient.put("/users/me", { name });
  return response.data.data;
}

export async function updateMyPassword(currentPassword, newPassword) {
  const response = await apiClient.put("/users/me/password", {
    currentPassword,
    newPassword,
  });
  return response.data.data;
}

export async function logOut() {
  const response = await apiClient.post("/auth/logout");
  return response.data.data;
}

export async function getMe() {
  const response = await apiClient.get("/users/me");
  return response.data.data;
}
