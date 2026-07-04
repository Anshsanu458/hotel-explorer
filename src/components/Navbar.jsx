export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <div className="navbar__brand">
          <span className="navbar__gem" aria-hidden="true">◆</span>
          <span>Ratna Stays</span>
        </div>
        <nav className="navbar__links" aria-label="Primary">
          <a href="#hotels">Stays</a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Trips
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Help
          </a>
        </nav>
      </div>
    </header>
  )
}
