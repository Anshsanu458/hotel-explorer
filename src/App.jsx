import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CityChips from './components/CityChips.jsx'
import Filters from './components/Filters.jsx'
import HotelGrid from './components/HotelGrid.jsx'
import HotelModal from './components/HotelModal.jsx'
import Toast from './components/Toast.jsx'
import { fetchHotels } from './api.js'
import { CITIES, debounce } from './utils.js'
import './App.css'

export default function App() {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [activeCity, setActiveCity] = useState('')
  const [priceBucket, setPriceBucket] = useState('')
  const [minRating, setMinRating] = useState('')
  const [sortBy, setSortBy] = useState('')

  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedHotel, setSelectedHotel] = useState(null)
  const [toastMessage, setToastMessage] = useState('')
  const [requestId, setRequestId] = useState(0)

  const debouncedSetSearch = useMemo(() => debounce(setDebouncedSearch, 350), [])

  useEffect(() => {
    debouncedSetSearch(searchInput.trim())
  }, [searchInput, debouncedSetSearch])

  const [minPrice, maxPrice] = useMemo(() => {
    if (!priceBucket) return [undefined, undefined]
    const [min, max] = priceBucket.split('-')
    return [min, max]
  }, [priceBucket])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchHotels({
      search: debouncedSearch || undefined,
      location: activeCity || undefined,
      min_price: minPrice,
      max_price: maxPrice,
      min_rating: minRating || undefined,
      order_by: sortBy || undefined,
      limit: 60,
    })
      .then((data) => {
        if (cancelled) return
        setHotels(data)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err.message || 'Something went wrong while fetching hotels.')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [debouncedSearch, activeCity, minPrice, maxPrice, minRating, sortBy, requestId])

  const hasActiveFilters = Boolean(activeCity || priceBucket || minRating || sortBy || searchInput)

  function handleResetFilters() {
    setSearchInput('')
    setDebouncedSearch('')
    setActiveCity('')
    setPriceBucket('')
    setMinRating('')
    setSortBy('')
  }

  function handleBook(hotel) {
    setSelectedHotel(null)
    setToastMessage(`${hotel.name} is booked — confirmation sent to your inbox.`)
  }

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero
          searchInput={searchInput}
          onSearchInput={setSearchInput}
          resultCount={hotels.length}
          loading={loading}
        />

        <div className="app__controls">
          <CityChips cities={CITIES} activeCity={activeCity} onSelect={setActiveCity} />
          <Filters
            priceBucket={priceBucket}
            onPriceBucketChange={setPriceBucket}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            onReset={handleResetFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <HotelGrid
          hotels={hotels}
          loading={loading}
          error={error}
          onOpen={setSelectedHotel}
          onRetry={() => setRequestId((n) => n + 1)}
        />
      </main>

      <footer className="app-footer">
        <p>Ratna Stays · A student project built on the Demo Hotels API</p>
      </footer>

      <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} onBook={handleBook} />
      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  )
}
