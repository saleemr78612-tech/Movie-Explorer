// useParams hook se URL se dynamic movie ID extract karte hain
import { useParams } from 'react-router-dom'

// React hooks for state and lifecycle management
import { useEffect, useState } from 'react'

function MovieDetails() {

  // Extracting movie ID from URL (e.g. /movie/tt123456)
  const { id } = useParams()

  // State to store selected movie details
  const [movie, setMovie] = useState(null)

  // useEffect runs when component loads or ID changes
  useEffect(() => {

    // Async function to fetch single movie details from OMDB API
    async function getMovie() {

      const res = await fetch(
        `http://www.omdbapi.com/?apikey=9236f6af&i=${id}`
      )

      // Convert response into JSON format
      const data = await res.json()

      // Debugging: log current movie ID in console
      console.log(`ID: ${id}`)

      // Store movie data in state
      setMovie(data)
    }

    // Call function
    getMovie()

  }, [id]) // dependency array ensures re-run when ID changes

  // Loading state: if movie data not yet loaded
  if (!movie) return <p>Loading...</p>

  return (

    // Movie details container
    <div className="movie-detail">

      {/* Movie title */}
      <h2>{movie.Title}</h2>

      {/* Movie poster image */}
      <img alt={movie.Title} src={movie.Poster} />

      {/* Movie genre information */}
      <p>
        <strong>Genre:</strong> {movie.Genre}
      </p>

      {/* Release date */}
      <p>
        <strong>Released:</strong> {movie.Released}
      </p>

      {/* Movie plot description */}
      <p>
        <strong>Plot:</strong> {movie.Plot}
      </p>

    </div>
  )
}

// Exporting MovieDetails component
export default MovieDetails