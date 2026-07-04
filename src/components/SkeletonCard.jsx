export default function SkeletonCard() {
  return (
    <div className="hotel-card hotel-card--skeleton" aria-hidden="true">
      <div className="skeleton skeleton--media" />
      <div className="hotel-card__body">
        <div className="skeleton skeleton--line" style={{ width: '70%' }} />
        <div className="skeleton skeleton--line" style={{ width: '40%' }} />
        <div className="skeleton skeleton--line" style={{ width: '90%' }} />
      </div>
    </div>
  )
}
