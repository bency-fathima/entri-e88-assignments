

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://fakestoreapi.com",
});

// Map a backend product to the shape the UI uses
const normalize = (p) => ({
  id: p.id ?? p._id,
  title: p.title ?? p.name,
  price: Number(p.price),
  description: p.description,
  category: p.category,
  image: p.image ?? p.imageUrl,
});

export const fetchProducts = async () => {
  const { data } = await api.get("/products");
  return data.map(normalize);
};

export const fetchProduct = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return normalize(data);
};