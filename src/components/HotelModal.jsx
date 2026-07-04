import { useEffect, useState } from 'react'
import StarRating from './StarRating.jsx'
import { formatPrice, extractHighlights } from '../utils.js'

export default function HotelModal({ hotel, onClose, onBook }) {
  const [activePhoto, setActivePhoto] = useState(0)

  useEffect(() => {
    setActivePhoto(0)
  }, [hotel])

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!hotel) return null

  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail]
  const highlights = extractHighlights(hotel.description)

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close dialog">
          ✕
        </button>

        <div className="modal__gallery">
          <img className="modal__gallery-main" src={photos[activePhoto]} alt={`${hotel.name} view ${activePhoto + 1}`} />
          {photos.length > 1 && (
            <div className="modal__gallery-thumbs">
              {photos.slice(0, 8).map((photo, i) => (
                <button
                  key={photo + i}
                  type="button"
                  className={`modal__gallery-thumb ${i === activePhoto ? 'modal__gallery-thumb--active' : ''}`}
                  onClick={() => setActivePhoto(i)}
                  aria-label={`Show photo ${i + 1}`}
                >
                  <img src={photo} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal__content">
          <div className="modal__heading">
            <h2 id="modal-title">{hotel.name}</h2>
            <StarRating rating={hotel.rating} size={16} />
          </div>
          <p className="modal__location">
            <span aria-hidden="true">📍</span> {hotel.location}
          </p>

          {highlights.length > 0 && (
            <ul className="modal__highlights">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          <p className="modal__description">{hotel.description}</p>

          <div className="modal__footer">
            <div className="modal__price">
              <span className="modal__price-value">{formatPrice(hotel.price)}</span>
              <span className="modal__price-suffix">per night</span>
            </div>
            <button type="button" className="modal__book" onClick={() => onBook(hotel)}>
              Book now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
