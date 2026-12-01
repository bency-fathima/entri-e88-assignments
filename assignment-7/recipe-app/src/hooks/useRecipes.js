import { useState, useEffect } from "react";
import axios from "axios";

const useRecipes = (query) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!query || !query.trim()) {
            setData([]);
            return;
        }

        const fetchRecipes = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await axios.get(
                    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
                );
                setData(res.data.meals || []);
            } catch (err) {
                setError("Failed to fetch recipes. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [query]);

    return { data, loading, error };
};

export default useRecipes;