
import { useState, useEffect } from "react";
import axios from "axios";

function useRecipes(query) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dataQuery, setDataQuery] = useState("");

  useEffect(() => {
    const searchQuery = query.trim();

    if (!searchQuery) {
      return;
    }

    const controller = new AbortController();

    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        let url;

        if (searchQuery.startsWith("category:")) {
          const category = searchQuery.replace("category:", "");

          url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`;
        } else {
          url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchQuery)}`;
        }

        const response = await axios.get(url, {
          signal: controller.signal
        });

        setData(response.data.meals || []);
        setDataQuery(searchQuery);

      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Failed to fetch recipes. Please try again.");
          setData([]);
          setDataQuery(searchQuery);
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchRecipes();

    return () => {
      controller.abort();
    };

  }, [query]);

  const hasQuery = query.trim() !== "";

  return {
    data: hasQuery && dataQuery === query.trim() ? data : [],
    loading: hasQuery && loading,
    error: hasQuery ? error : ""
  };
}

export default useRecipes;
