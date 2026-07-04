export default function Hero({ searchInput, onSearchInput, resultCount, loading }) {
  return (
    <section className="hero">
      <div className="hero__text">
        <p className="hero__eyebrow">500 stays across 12 Indian cities</p>
        <h1 className="hero__title">
          Find a room that <span className="hero__title-accent">feels like the trip</span>, not just a bed
        </h1>
        <p className="hero__subtitle">
          Search by hotel name or city, then narrow things down by price and rating.
        </p>
      </div>

      <div className="hero__search">
        <label htmlFor="hotel-search" className="sr-only">
          Search hotels by name or city
        </label>
        <span className="hero__search-icon" aria-hidden="true">⌕</span>
        <input
          id="hotel-search"
          type="text"
          placeholder="Try “Jaipur” or “Hotel Bliss”…"
          value={searchInput}
          onChange={(e) => onSearchInput(e.target.value)}
          autoComplete="off"
        />
        <span className="hero__search-count">
          {loading ? 'Searching…' : `${resultCount} stays`}
        </span>
      </div>
    </section>
  )
}
