import { Link, NavLink } from 'react-router-dom'
import { useWatchlist } from '../context/useWatchlist'

function Navbar() {
  const { watchlist } = useWatchlist()

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">S</span>
          <span className="brand-text">
            Stream<span>Vibe</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              `nav-link nav-watchlist ${isActive ? 'active' : ''}`
            }
          >
            My Watchlist
            <span
              className="watchlist-badge"
              aria-label={`Watchlist count: ${watchlist.length}`}
            >
              {watchlist.length}
            </span>
          </NavLink>
          <Link to="/#catalog" className="nav-link">
            Browse
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
