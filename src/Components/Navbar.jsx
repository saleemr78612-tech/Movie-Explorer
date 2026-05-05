// Link component for client-side navigation without page reload
import { Link } from "react-router-dom"

function Navbar() {

  return (
    // Navbar wrapper
    <div>

      {/* Navigation bar section */}
      <nav className="navbar">

        {/* Logo section - clicking it redirects to home page */}
        <Link className="logo" to="/">
          <h2>🎬 Movie Explorer</h2>
        </Link>

        {/* Home link for navigation back to homepage */}
        <Link to="/">
          Home
        </Link>

      </nav>

    </div>
  )
}

// Exporting Navbar component
export default Navbar