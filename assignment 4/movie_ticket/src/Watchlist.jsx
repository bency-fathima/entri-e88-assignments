import React from 'react'

const Watchlist = ({ watchlist, onRemove }) => {
  return (
    <div className="watchlist">
      <h2>My Watchlist ({watchlist.length})</h2>

      {watchlist.length === 0 ? (
        <p>No movies in watchlist yet</p>
      ) : (
        watchlist.map((movie) => (
          <div key={movie.id} className="watchlist-item">
            <span>{movie.title} ({movie.year}) - {movie.genre}</span>
            <button onClick={() => onRemove(movie.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  )
}

export default Watchlist
