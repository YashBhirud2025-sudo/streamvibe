function Navbar() {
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
          <a href="#trending" className="nav-link">
            Trending
          </a>
          <a href="#comedy" className="nav-link">
            Comedy
          </a>
          <a href="#sci-fi" className="nav-link">
            Sci-Fi
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
