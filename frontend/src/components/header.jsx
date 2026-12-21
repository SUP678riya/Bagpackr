import { Link, useNavigate } from 'react-router-dom'
import './header.css'

function Header({ user, onLogout }) {
  const navigate = useNavigate()

  return (
    <header className="header">
      <Link to="/" className="brand">
        <span className="logo">B</span>
        <span className="brand-name">Bagpack</span>
      </Link>

      {user ? (
        <button className="avatar" onClick={onLogout} title="Click to log out">
          {user.name.charAt(0).toUpperCase()}
        </button>
      ) : (
        <button className="login-btn" onClick={() => navigate('/login')}>
          Login
        </button>
      )}
    </header>
  )
}

export default Header