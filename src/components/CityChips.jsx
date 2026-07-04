export default function CityChips({ cities, activeCity, onSelect }) {
  return (
    <div className="city-strip" role="tablist" aria-label="Filter by city">
      <button
        type="button"
        role="tab"
        aria-selected={activeCity === ''}
        className={`city-tag ${activeCity === '' ? 'city-tag--active' : ''}`}
        onClick={() => onSelect('')}
      >
        <span className="city-tag__hole" aria-hidden="true" />
        All cities
      </button>
      {cities.map((city) => (
        <button
          key={city}
          type="button"
          role="tab"
          aria-selected={activeCity === city}
          className={`city-tag ${activeCity === city ? 'city-tag--active' : ''}`}
          onClick={() => onSelect(city)}
        >
          <span className="city-tag__hole" aria-hidden="true" />
          {city}
        </button>
      ))}
    </div>
  )
}
