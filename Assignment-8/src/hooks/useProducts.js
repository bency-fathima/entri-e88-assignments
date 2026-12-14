import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError("Could not load products.");
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  return { products, loading, error };
}
