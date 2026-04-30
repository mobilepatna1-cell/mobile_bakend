import { CartProvider } from './CartContext'
import { WishlistProvider } from './WishlistContext'
import AdminProvider from '../contextAPI/AdminContext'

export default function AppProviders({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <AdminProvider>
          {children}
        </AdminProvider>
      </WishlistProvider>
    </CartProvider>
  )
}
