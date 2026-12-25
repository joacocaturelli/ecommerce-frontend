import apiClient from "./axios";

export async function getSummary() {
  const response = await apiClient.get("/admin/summary");
  return response.data.data;
}

export async function getUsers() {
  const response = await apiClient.get("/users");
  return response.data.data;
}

export async function createUser(user) {
  const response = await apiClient.post("/users", user);
  return response.data.data;
}

export async function updateUser(userId, changes) {
  const response = await apiClient.put(`/users/${userId}`, changes);
  return response.data.data;
}

export async function deleteUser(userId) {
  const response = await apiClient.delete(`/users/${userId}`);
  return response.data.data;
}

export async function getAllReviews() {
  const response = await apiClient.get("/admin/reviews");
  return response.data.data;
}

export async function deleteReviewById(reviewId) {
  const response = await apiClient.delete(`/admin/reviews/${reviewId}`);
  return response.data.data;
}

export async function getAllOrders() {
  const response = await apiClient.get("/admin/orders");
  return response.data.data;
}

export async function getAnyOrder(orderId) {
  const response = await apiClient.get(`/admin/orders/${orderId}`);
  return response.data.data;
}

export async function cancelOrder(orderId) {
  const response = await apiClient.put(`/admin/orders/${orderId}/cancel`);
  return response.data.data;
}
