function Hero() {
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
      </div>

      <div className="hero-player-wrap">
        <video
          className="hero-video"
          src="/hero-sample.mp4"
          controls
          preload="metadata"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  )
}

export default Hero
