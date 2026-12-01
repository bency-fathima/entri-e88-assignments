
import React, {useState, useEffect} from 'react'
import api from '../API/ApiInstance'


export default function useRecipes(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
         if(!url) return;

        let cancelled = false;

        async function fetchData() {
             setLoading(true)
            setError(null)
            try {
                const response = await api.get(`/search.php?s=${url}`)

                console.log("API response:", response.data)
                if(!cancelled) {
                    setData(response.data)
                }

            } catch(err) {
                 if (!cancelled) {
                    setError(err.message)
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }
        fetchData()

        return () => {
            cancelled = true
        }
    }, [url])

    return {data, error, loading}
}



