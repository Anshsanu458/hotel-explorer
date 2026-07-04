import HotelCard from './HotelCard.jsx'
import SkeletonCard from './SkeletonCard.jsx'

export default function HotelGrid({ hotels, loading, error, onOpen, onRetry }) {
  if (error) {
    return (
      <div className="state-panel state-panel--error">
        <h3>Couldn't load hotels</h3>
        <p>{error}</p>
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="hotel-grid" id="hotels">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (hotels.length === 0) {
    return (
      <div className="state-panel">
        <h3>No stays match those filters</h3>
        <p>Try widening your price range or clearing a filter.</p>
      </div>
    )
  }

  return (
    <div className="hotel-grid" id="hotels">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} onOpen={onOpen} />
      ))}
    </div>
  )
}
