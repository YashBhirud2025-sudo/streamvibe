function Navbar({ watchlistCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">S</span>
          <span className="brand-text">
            Stream<span>Vibe</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#top" className="nav-link active">
            Home
          </a>
          <a href="#watchlist" className="nav-link nav-watchlist">
            My Watchlist
            <span className="watchlist-badge" aria-label={`Watchlist count: ${watchlistCount}`}>
              {watchlistCount}
            </span>
          </a>
          <a href="#catalog" className="nav-link">
            Browse
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
