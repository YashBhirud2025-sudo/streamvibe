import { useRef, useState } from 'react'

function Hero() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const handleTogglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused || video.ended) {
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const handleToggleMute = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <span className="hero-badge">Featured Original</span>
        <h1 className="hero-title">Neon Horizon</h1>
        <p className="hero-description">
          When a deep-space relay picks up an impossible signal from Earth&apos;s
          own past, a small orbital crew races against time to decode the
          message before the solar storm hits.
        </p>
        <div className="hero-meta">
          <span>2025</span>
          <span>Sci-Fi</span>
          <span>★ 8.9</span>
        </div>

        <div className="hero-controls">
          <button
            type="button"
            className="hero-control-btn primary"
            onClick={handleTogglePlay}
          >
            {isPlaying ? '⏸ Pause Trailer' : '▶ Play Trailer'}
          </button>
          <button
            type="button"
            className="hero-control-btn"
            onClick={handleToggleMute}
          >
            {isMuted ? '🔇 Unmute' : '🔊 Mute'}
          </button>
        </div>
      </div>

      <div className="hero-player-wrap">
        <video
          ref={videoRef}
          className="hero-video"
          src="/hero-sample.mp4"
          controls
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onVolumeChange={() => {
            if (videoRef.current) {
              setIsMuted(videoRef.current.muted)
            }
          }}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  )
}

export default Hero
