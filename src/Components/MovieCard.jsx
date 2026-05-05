// React Router Link component for navigation to movie details page
import { Link } from "react-router-dom"

function MovieCard({ movie }) {

  return (
    // Main card container for each movie
    <div className="movie-card">

      {/* Movie poster image */}
      <img
        alt={movie.Title} // accessibility: image alt text
        // If poster is not available (N/A), show fallback image
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
      />

      {/* Movie title */}
      <h3>{movie.Title}</h3>

      {/* Movie release year */}
      <p>{movie.Year}</p>

      {/* Navigation link to single movie details page using dynamic route */}
      <Link to={`/movie/${movie.imdbID}`}>
        Details
      </Link>

    </div>
  )
}

// Exporting MovieCard component
export default MovieCard