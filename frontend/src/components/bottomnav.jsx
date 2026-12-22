import { NavLink } from 'react-router-dom'
import { FiHome, FiClock, FiTag } from 'react-icons/fi'
import './bottomnav.css'

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" end className="nav-item">
        <FiHome />
        <span>Home</span>
      </NavLink>
      <NavLink to="/history" className="nav-item">
        <FiClock />
        <span>Trip history</span>
      </NavLink>
      <NavLink to="/offers" className="nav-item">
        <FiTag />
        <span>Offers</span>
      </NavLink>
    </nav>
  )
}

export default BottomNav