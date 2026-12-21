import { useParams, Link } from 'react-router-dom'
import { packages } from '../data/packages.js'
import { packageDetails } from '../data/packagedetails.js'
import './packagedetails.css'

function PackageDetails() {
  const { id } = useParams()
  const pkg = packages.find((p) => p.id === Number(id))
  const details = packageDetails[id]

  if (!pkg || !details) {
    return (
      <main className="page">
        <p>Package not found.</p>
        <Link to="/">Back to home</Link>
      </main>
    )
  }

  const heroStyle = pkg.image
    ? { backgroundImage: `url(${pkg.image})` }
    : { background: pkg.gradient }

  return (
    <main className="page details">
      <Link to="/" className="back-link">← Back to packages</Link>

      <div className="details-hero" style={heroStyle}>
        {!pkg.image && <span className="details-emoji">{pkg.emoji}</span>}
      </div>

      <h2>{pkg.title}</h2>
      <p className="details-meta">{pkg.place} · {pkg.days} days</p>
      <p className="details-price">
        ₹{pkg.price.toLocaleString('en-IN')} <span>per person</span>
      </p>

      <section>
        <h3>Highlights</h3>
        <ul className="check-list">
          {details.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>What's included</h3>
        <ul className="check-list">
          {details.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Day-by-day plan</h3>
        <ol className="itinerary">
          {details.itinerary.map((text, i) => (
            <li key={i}>
              <span className="day-tag">Day {i + 1}</span>
              {text}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3>Best time to go</h3>
        <p>{details.bestMonths}</p>
      </section>

      <button className="book-btn" onClick={() => alert('Booking comes in a later step.')}>
        Book this trip
      </button>
    </main>
  )
}

export default PackageDetails