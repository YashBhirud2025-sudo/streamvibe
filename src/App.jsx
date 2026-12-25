import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import shows from './data/shows'
import './App.css'

function App() {
  const trendingShows = shows.filter((show) => show.trending)
  const comedyShows = shows.filter((show) => show.genre === 'Comedy')
  const sciFiShows = shows.filter((show) => show.genre === 'Sci-Fi')

  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Hero />
        <div className="rows-container">
          <ShowRow id="trending" title="Trending Now" shows={trendingShows} />
          <ShowRow id="comedy" title="Comedy" shows={comedyShows} />
          <ShowRow id="sci-fi" title="Sci-Fi" shows={sciFiShows} />
        </div>
      </main>
    </div>
  )
}

export default App
