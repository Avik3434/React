import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux';
import authService from './appwrite/auth_service'
import { login, logout } from './features/authSlice';
import { Header, Footer } from './components/index';

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch(authService)

  console.log('DEBUG: Loading state:', loading)

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      }))
      .catch((error => {
        console.error('Error fetching user data:', error)
        dispatch(logout())
      }))
      .finally(() => setLoading(false))
  }, [])

  return !loading ? (
    <div className="min-h-screen flex flex-col items-center bg-gray-400">
      <div className="flex-1">
        <Header />

        <Footer />
      </div>
    </div>
  ) : null
}

export default App
