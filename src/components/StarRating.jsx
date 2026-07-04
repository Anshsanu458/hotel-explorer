export default function StarRating({ rating = 0, size = 14 }) {
  const rounded = Math.round(rating * 2) / 2

  return (
    <span className="star-rating" style={{ fontSize: size }} aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        let symbol = '☆'
        if (rounded >= n) symbol = '★'
        else if (rounded >= n - 0.5) symbol = '⯪'
        return (
          <span key={n} className={symbol === '☆' ? 'star star--empty' : 'star star--filled'}>
            {symbol}
          </span>
        )
      })}
      <span className="star-rating__value">{rating.toFixed(1)}</span>
    </span>
  )
}
