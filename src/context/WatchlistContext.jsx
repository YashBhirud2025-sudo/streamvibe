import { createContext, useEffect, useState } from 'react'

export const WatchlistContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => readStorage('watchlist', []))
  const [ratings, setRatings] = useState(() => readStorage('ratings', {}))

  useEffect(() => {
    try {
      localStorage.setItem('watchlist', JSON.stringify(watchlist))
    } catch {
      // Ignore storage quota errors
    }
  }, [watchlist])

  useEffect(() => {
    try {
      localStorage.setItem('ratings', JSON.stringify(ratings))
    } catch {
      // Ignore storage quota errors
    }
  }, [ratings])

  const isInWatchlist = (showId) =>
    watchlist.some((item) => item.id === showId)

  const addToWatchlist = (show) => {
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === show.id)) {
        return prev
      }
      return [...prev, show]
    })
  }

  const removeFromWatchlist = (showId) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== showId))
  }

  const toggleWatchlist = (show) => {
    if (isInWatchlist(show.id)) {
      removeFromWatchlist(show.id)
    } else {
      addToWatchlist(show)
    }
  }

  const setShowRating = (showId, value) => {
    setRatings((prev) => ({
      ...prev,
      [showId]: value,
    }))
  }

  const getShowRating = (showId) => ratings[showId] || 0

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        toggleWatchlist,
        isInWatchlist,
        ratings,
        setShowRating,
        getShowRating,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  )
}

