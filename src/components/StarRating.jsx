function StarRating({ rating, onRate, showName }) {
  return (
    <div
      className="star-rating"
      role="group"
      aria-label={`Rate ${showName || 'show'}`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= rating
        return (
          <button
            key={star}
            type="button"
            className={`star-btn ${isFilled ? 'filled' : ''}`}
            onClick={() => onRate(star)}
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={isFilled}
          >
            ★
          </button>
        )
      })}
      {rating > 0 && <span className="star-value">{rating}/5</span>}
    </div>
  )
}

export default StarRating
