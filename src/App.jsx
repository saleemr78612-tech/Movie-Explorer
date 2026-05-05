// Importing React Router components for routing setup
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Global CSS file import
import './App.css'

// Navbar component (visible on all pages)
import Navbar from './Components/Navbar'

// Home page component (shows movie list + search)
import Home from './Pages/Home'

// MovieDetails page component (shows single movie full details)
import MovieDetails from './Pages/MovieDetails'

function App() {

  return (
    // BrowserRouter wraps the entire app to enable routing
    <BrowserRouter>

      {/* Navbar stays fixed on all routes */}
      <Navbar />

      {/* Routes define different pages of the application */}
      <Routes>

        {/* Home route - displays all movies and search functionality */}
        <Route path='/' element={<Home />} />

        {/* Dynamic route - shows details of selected movie using ID */}
        <Route path='/movie/:id' element={<MovieDetails />} />

      </Routes>

    </BrowserRouter>
  )
}

// Exporting App component as default
export default App