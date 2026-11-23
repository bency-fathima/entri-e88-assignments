import React, { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'
import Watchlist from './Watchlist'
import './App.css'

const App = () => {
  const [movies, setMovies] = useState([])
  const [watchlist, setWatchlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedGenre, setSelectedGenre] = useState("All")

  // useEffect + Axios - Fetch movies
  useEffect(() => {
    axios.get('/movies.json')
      .then((response) => {
        setMovies(response.data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }, [])

  // Add - Duplicate prevention
  const addToWatchlist = (movie) => {
    const alreadyAdded = watchlist.find((item) => item.id === movie.id)
    if (!alreadyAdded) {
      setWatchlist([...watchlist, movie])
    }
  }

  // Remove
  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter((movie) => movie.id !== id))
  }

  // Genre Filter
  const genres = ["All", ...new Set(movies.map((movie) => movie.genre))]

  const filteredMovies = selectedGenre === "All"
    ? movies
    : movies.filter((movie) => movie.genre === selectedGenre)

  // Loading Spinner
  if (loading) {
    return <h2 className="loading">Loading movies... 🎬</h2>
  }

  return (
    <div className="container">
      <h1>🎬 Movie Watchlist</h1>

      {/* Genre Filter Buttons */}
      <div className="filters">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={selectedGenre === genre ? "active" : ""}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Movie Cards + Conditional Rendering */}
      <div className="movie-list">
        {filteredMovies.length === 0 ? (
          <h3>No movies found</h3>
        ) : (
          filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              title={movie.title}
              genre={movie.genre}
              year={movie.year}
              rating={movie.rating}
              isAdded={watchlist.some((item) => item.id === movie.id)}
              onAdd={() => addToWatchlist(movie)}
            />
          ))
        )}
      </div>

      <Watchlist watchlist={watchlist} onRemove={removeFromWatchlist} />
    </div>
  )
}

export default App