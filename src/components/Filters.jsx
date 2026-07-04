const SORT_OPTIONS = [
  { value: '', label: 'Recommended' },
  { value: 'price', label: 'Price: low to high' },
  { value: '-price', label: 'Price: high to low' },
  { value: '-rating', label: 'Rating: high to low' },
  { value: 'rating', label: 'Rating: low to high' },
]

const PRICE_BUCKETS = [
  { value: '', label: 'Any price' },
  { value: '0-3000', label: 'Under ₹3,000' },
  { value: '3000-6000', label: '₹3,000 – ₹6,000' },
  { value: '6000-9000', label: '₹6,000 – ₹9,000' },
  { value: '9000-999999', label: '₹9,000+' },
]

const RATING_OPTIONS = [
  { value: '', label: 'Any rating' },
  { value: '4.5', label: '4.5+ Exceptional' },
  { value: '4', label: '4.0+ Excellent' },
  { value: '3', label: '3.0+ Good' },
]

export default function Filters({
  priceBucket,
  onPriceBucketChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortByChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <div className="filters">
      <div className="filters__group">
        <label htmlFor="price-filter">Price</label>
        <select
          id="price-filter"
          value={priceBucket}
          onChange={(e) => onPriceBucketChange(e.target.value)}
        >
          {PRICE_BUCKETS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label htmlFor="rating-filter">Rating</label>
        <select
          id="rating-filter"
          value={minRating}
          onChange={(e) => onMinRatingChange(e.target.value)}
        >
          {RATING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label htmlFor="sort-by">Sort by</label>
        <select id="sort-by" value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilters && (
        <button type="button" className="filters__reset" onClick={onReset}>
          Clear filters ✕
        </button>
      )}
    </div>
  )
}

export { PRICE_BUCKETS }
