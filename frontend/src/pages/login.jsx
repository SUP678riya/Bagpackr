import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './login.css'

function Login({ onLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    onLogin({ name: name.trim(), email: email.trim() })
    navigate('/')
  }

  return (
    <main className="page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Welcome to Bagpack</h2>

        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="login-btn">Sign in</button>
      </form>
    </main>
  )
}

export default Login