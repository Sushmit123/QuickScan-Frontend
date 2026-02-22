import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Product endpoints
export const getProductByBarcode = (barcode) =>
  api.get(`/products/${barcode}`);

export const getAllProducts = () =>
  api.get(`/products`);

export const addProduct = (product) =>
  api.post(`/products`, product);

export const updateProduct = (id, product) =>
  api.put(`/products/${id}`, product);

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);

// Billing endpoint
export const checkout = (checkoutData) =>
  api.post(`/billing/checkout`, checkoutData);

export default api;
