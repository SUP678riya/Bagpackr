import './packagecard.css'

function PackageCard({ pkg, onView }) {
  const imageStyle = pkg.image
    ? { backgroundImage: `url(${pkg.image})` }
    : { background: pkg.gradient }

  return (
    <article className="package-card">
      <div className="package-image" style={imageStyle}>
        {!pkg.image && <span className="package-emoji">{pkg.emoji}</span>}
      </div>
      <div className="package-body">
        <h3>{pkg.title}</h3>
        <p className="package-meta">{pkg.place} · {pkg.days} days</p>
        <p className="package-price">
          ₹{pkg.price.toLocaleString('en-IN')} <span>per person</span>
        </p>
        <button className="details-btn" onClick={() => onView(pkg)}>
          View details
        </button>
      </div>
    </article>
  )
}

export default PackageCard