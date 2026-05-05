// React hooks import:
// useState -> state management (movies, loading)
// useEffect -> component mount pe API call
// useRef -> input field ko directly access karne ke liye
import { useState, useEffect, useRef } from "react"

// Component to display list of movies (cards)
import MovieList from "../Components/MovieList"

function Home() {

  // State to store fetched movies list
  const [movies, setMovies] = useState([])

  // State to handle loading UI while API request is in progress
  const [loading, setLoading] = useState(false)

  // Reference for search input field (uncontrolled input)
  const inputRef = useRef()

  // Function to fetch movies from OMDB API based on search query
  const fetchMovies = async (query) => {

    // Start loading before API request
    setLoading(true)

    // Fetch data from OMDB API using search query
    const res = await fetch(
      `http://www.omdbapi.com/?apikey=9236f6af&s=${query}`
    )

    // Convert response into JSON format
    const data = await res.json()

    // Update movies state (fallback empty array if no results)
    setMovies(data.Search || [])

    // Stop loading after data is received
    setLoading(false)
  }

  // useEffect runs only once when component loads (initial render)
  // Default movies show "Avengers"
  useEffect(() => {
    fetchMovies("Avengers")
  }, [])

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault() // prevent page reload

    // Get input value from ref and remove extra spaces
    const query = inputRef.current.value.trim()

    // If query is not empty, fetch movies
    if (query) fetchMovies(query)
  }

  return (
    <div>

      {/* Main Home section */}
      <div className="home">

        {/* Search form */}
        <form onSubmit={handleSearch}>
          <input
            ref={inputRef}
            className="searchInput"
            placeholder="Search for a movie..."
          />

          <button type="submit">
            Search 🔎
          </button>
        </form>

        {/* Conditional rendering:
            - If loading true → show loading text
            - Else show movie list */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <MovieList movies={movies} />
        )}

      </div>

    </div>
  )
}

export default Home