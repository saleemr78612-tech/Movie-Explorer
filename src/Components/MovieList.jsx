// React Router Link import (NOTE: currently unused in this file, can be removed if not needed)
import { Link } from "react-router-dom"

// Component to display individual movie card
import MovieCard from "./MovieCard"

function MovieList({ movies }) {

  // If no movies are found, show fallback message
  if (movies.length === 0) {
    return <p>No movies found</p>
  }

  return (
    <div className="movie-list">

      {/* Loop through movies array and render each movie as a MovieCard */}
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}   // unique key for React rendering optimization
          movie={movie}        // passing movie data as props to MovieCard
        />
      ))}

    </div>
  )
}

// Exporting MovieList component
export default MovieList