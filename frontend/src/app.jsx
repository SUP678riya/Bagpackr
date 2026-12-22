import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header.jsx'
import Home from './pages/home.jsx'
import Login from './pages/login.jsx'
import PackageDetails from './pages/packagedetails.jsx'
import BottomNav from './components/bottomnav.jsx'
import History from './pages/history.jsx'
import Offers from './pages/offers.jsx'

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bagpack_user'))
    } catch {
      return null
    }
  })

  function handleLogin(newUser) {
    setUser(newUser)
    localStorage.setItem('bagpack_user', JSON.stringify(newUser))
  }

  function handleLogout() {
    setUser(null)
    localStorage.removeItem('bagpack_user')
  }

  return (
    <div>
      <Header user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/package/:id" element={<PackageDetails />} />
        <Route path="/history" element={<History />} />
        <Route path="/offers" element={<Offers />} />
      </Routes>
      <BottomNav />
    </div>
  )
}

export default App