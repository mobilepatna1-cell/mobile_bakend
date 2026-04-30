import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { storeContext } from '../contextAPI/AuthContext'

export default function AuthGuard({ children }) {
  const { user } = useContext(storeContext)

  // If user is logged in → redirect to home (or dashboard)
  if (user) {
    return <Navigate to="/" replace />
  }

  return children
}