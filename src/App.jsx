import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import ShowPage from './pages/ShowPage'
import { normalizeShow } from './utils/tvmaze'
import './App.css'

const GENRES = ['All', 'Drama', 'Comedy', 'Sci-Fi', 'Action']

function matchesGenre(show, selectedGenre) {
  if (selectedGenre === 'All') return true
  const target =
    selectedGenre === 'Sci-Fi' ? 'Science-Fiction' : selectedGenre
  return show.genres.includes(target)
}

function App() {
  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedGenre, setSelectedGenre] = useState('All')
  const [watchlist, setWatchlist] = useState([])

  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchShows() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch('https://api.tvmaze.com/shows', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to fetch shows (status ${response.status}).`)
        }

        const data = await response.json()
        const normalized = Array.isArray(data)
          ? data.slice(0, 40).map(normalizeShow)
          : []
        setShows(normalized)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load shows from TVMaze.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchShows()

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const trimmed = searchQuery.trim()
    if (!trimmed) {
      return undefined
    }

    const controller = new AbortController()

    async function fetchSearchResults() {
      setSearchLoading(true)
      setSearchError(null)

      try {
        const response = await fetch(
          `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error(`Search failed (status ${response.status}).`)
        }

        const data = await response.json()
        const normalized = Array.isArray(data)
          ? data.map((item) => normalizeShow(item.show))
          : []
        setSearchResults(normalized)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setSearchError(err.message || 'Search request failed.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchLoading(false)
        }
      }
    }

    fetchSearchResults()

    return () => controller.abort()
  }, [searchQuery])

  const handleToggleWatchlist = (show) => {
    setWatchlist((prev) =>
      prev.some((item) => item.id === show.id)
        ? prev.filter((item) => item.id !== show.id)
        : [...prev, show],
    )
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchInput.trim()
    if (!trimmed) {
      setSearchResults([])
      setSearchError(null)
    }
    setSearchQuery(trimmed)
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setSearchQuery('')
    setSearchResults([])
    setSearchError(null)
  }

  const topRatedShows = shows.filter(
    (show) => show.rating !== 'N/A' && Number(show.rating) >= 8.0,
  )
  const dramaShows = shows.filter((show) => matchesGenre(show, 'Drama'))
  const comedyShows = shows.filter((show) => matchesGenre(show, 'Comedy'))
  const sciFiShows = shows.filter((show) => matchesGenre(show, 'Sci-Fi'))
  const filteredShows = shows.filter((show) => matchesGenre(show, selectedGenre))

  const homeElement = (
    <main className="main-content">
      <Hero />

      <section className="search-section" aria-label="Search TV shows">
        <form className="search-form" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            className="search-input"
            placeholder="Search TVMaze shows (e.g. Breaking Bad, Friends, Dark)..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            aria-label="Search TV shows"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClearSearch}
            >
              Clear
            </button>
          )}
        </form>

        {searchQuery && (
          <div className="search-results-wrap">
            {searchLoading ? (
              <div className="status-banner" role="status">
                Searching for &ldquo;{searchQuery}&rdquo;...
              </div>
            ) : searchError ? (
              <div className="status-banner status-error" role="alert">
                {searchError}
              </div>
            ) : (
              <ShowRow
                id="search-results"
                title={`Search Results for "${searchQuery}"`}
                shows={searchResults}
                emptyMessage={`No shows found matching "${searchQuery}". Try another title.`}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            )}
          </div>
        )}
      </section>

      <div className="rows-container">
        <ShowRow
          id="watchlist"
          title="My Watchlist"
          shows={watchlist}
          emptyMessage="Your watchlist is empty. Click 'Add to Watchlist' on any show to save it here."
          watchlist={watchlist}
          onToggleWatchlist={handleToggleWatchlist}
        />

        <section className="genre-filter-section" id="catalog">
          <div className="genre-filter-header">
            <h2 className="genre-filter-heading">Browse TVMaze Catalog</h2>
            <div
              className="genre-buttons"
              role="group"
              aria-label="Filter shows by genre"
            >
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="status-banner" role="status">
              Loading shows from TVMaze...
            </div>
          ) : error ? (
            <div className="status-banner status-error" role="alert">
              {error}
            </div>
          ) : selectedGenre === 'All' ? (
            <div className="rows-container">
              <ShowRow
                id="top-rated"
                title="Top Rated on TVMaze"
                shows={topRatedShows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="drama"
                title="Drama"
                shows={dramaShows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="comedy"
                title="Comedy"
                shows={comedyShows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
              <ShowRow
                id="sci-fi"
                title="Sci-Fi"
                shows={sciFiShows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
              />
            </div>
          ) : (
            <ShowRow
              id={`genre-${selectedGenre.toLowerCase()}`}
              title={`${selectedGenre} Shows`}
              shows={filteredShows}
              emptyMessage={`No ${selectedGenre} shows found in this batch.`}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}
        </section>
      </div>
    </main>
  )

  return (
    <div className="app">
      <Navbar watchlistCount={watchlist.length} />

      <Routes>
        <Route path="/" element={homeElement} />
        <Route
          path="/show/:id"
          element={
            <ShowPage
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          }
        />
      </Routes>
    </div>
  )
}

export default App
