import { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Search recipes by name -> { data, loading, error }
export function useRecipes(query) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setData([]);
      setError(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    axios
      .get(`${BASE_URL}/search.php`, { params: { s: query }, signal: controller.signal })
      .then((res) => setData(res.data.meals || []))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError(err.message || "Something went wrong");
        setData([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query]);

  return { data, loading, error };
}

// Fetch a single recipe by id -> { data, loading, error }
export function useRecipe(id) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    axios
      .get(`${BASE_URL}/lookup.php`, { params: { i: id }, signal: controller.signal })
      .then((res) => setData(res.data.meals ? res.data.meals[0] : null))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError(err.message || "Something went wrong");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return { data, loading, error };
}
