import StarRating from './StarRating.jsx'
import { formatPrice, extractHighlights } from '../utils.js'

export default function HotelCard({ hotel, onOpen }) {
  const highlights = extractHighlights(hotel.description).slice(0, 2)

  return (
    <article className="hotel-card">
      <button
        type="button"
        className="hotel-card__media"
        onClick={() => onOpen(hotel)}
        aria-label={`View details for ${hotel.name}`}
      >
        <img src={hotel.thumbnail} alt="" loading="lazy" />
        <span className="hotel-card__price-tag">
          <span className="hotel-card__price-tag-notch" aria-hidden="true" />
          {formatPrice(hotel.price)}
          <span className="hotel-card__price-tag-suffix">/night</span>
        </span>
      </button>

      <div className="hotel-card__body">
        <div className="hotel-card__heading">
          <h3>{hotel.name}</h3>
          <StarRating rating={hotel.rating} />
        </div>
        <p className="hotel-card__location">
          <span aria-hidden="true">📍</span> {hotel.location}
        </p>

        {highlights.length > 0 && (
          <ul className="hotel-card__highlights">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}

        <button type="button" className="hotel-card__cta" onClick={() => onOpen(hotel)}>
          View details
        </button>
      </div>
    </article>
  )
}
