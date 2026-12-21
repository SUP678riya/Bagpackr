import { useRef } from 'react'
import PackageCard from '../components/packagecard.jsx'
import { packages } from '../data/packages.js'
import './home.css'
import { useNavigate } from 'react-router-dom'

function Home() {
  const rowRef = useRef(null)
  const navigate = useNavigate()

  function scroll(direction) {
    rowRef.current.scrollBy({ left: direction * 350, behavior: 'smooth' })
  }

  function handleView(pkg) {
  navigate(`/package/${pkg.id}`)
}

  return (
    <main className="page">
      <section className="section">
        <h2>Pre-planned packages</h2>
        <p className="section-sub">Ready-made trips, just pick and go.</p>

        <div className="scroller">
          <button className="arrow arrow-left" onClick={() => scroll(-1)} aria-label="Scroll left">
            ‹
          </button>

          <div className="package-row" ref={rowRef}>
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onView={handleView} />
            ))}
          </div>

          <button className="arrow arrow-right" onClick={() => scroll(1)} aria-label="Scroll right">
            ›
          </button>
        </div>
      </section>
    </main>
  )
}

export default Home