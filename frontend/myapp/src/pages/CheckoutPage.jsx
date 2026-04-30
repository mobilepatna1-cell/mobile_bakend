import { useState, useEffect, useContext, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { storeContext } from '../contextAPI/AuthContext'
import profileAPI from '../services/profileApi'
import orderAPI from '../services/orderApi'
import { 
  MapPin, CreditCard, ChevronRight, CheckCircle2, 
  ShoppingBag, ShieldCheck, Truck, Plus
} from 'lucide-react'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, cartSubtotal, clearCart, user } = useContext(storeContext)
  
  const [addresses, setAddresses] = useState([])
  const [selectedAddrId, setSelectedAddrId] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [addrLoading, setAddrLoading] = useState(true)

  const delivery = cartSubtotal >= 499 || cartSubtotal === 0 ? 0 : 40
  const total = cartSubtotal + delivery

  useEffect(() => {
    if (!user) {
        navigate('/login')
        return
    }
    fetchAddresses()
  }, [user])

  const fetchAddresses = async () => {
    try {
      setAddrLoading(true)
      const data = await profileAPI.getAddresses()
      const addrList = data.addresses || []
      setAddresses(addrList)
      
      const defaultAddr = addrList.find(a => a.isDefault) || addrList[0]
      if (defaultAddr) setSelectedAddrId(defaultAddr._id)
    } catch (e) {
      console.error(e)
    } finally {
      setAddrLoading(false)
    }
  }

  const selectedAddress = useMemo(() => 
    addresses.find(a => a._id === selectedAddrId)
  , [addresses, selectedAddrId])

  if (cartItems.length === 0) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '70vh' }}>
        <ShoppingBag size={64} className="text-muted mb-4 opacity-25" />
        <h2 className="fw-bold">Your cart is empty</h2>
        <p className="text-muted">Add some items to your cart to proceed to checkout.</p>
        <Link to="/shop" className="btn btn-warning btn-lg fw-bold mt-3 px-5" style={{ borderRadius: 12 }}>Go to Shop</Link>
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.warn('Please select or add a shipping address')
      return
    }

    try {
      setLoading(true)
      
      const orderData = {
        items: cartItems.map(item => ({
          product: item.product._id,
          productTitle: item.product.title,
          quantity: item.quantity,
          price: item.product.price,
          total: item.product.price * item.quantity
        })),
        shippingAddress: {
          label: selectedAddress.label,
          fullAddress: selectedAddress.fullAddress,
          city: selectedAddress.city,
          state: selectedAddress.state,
          postalCode: selectedAddress.postalCode,
          country: selectedAddress.country
        },
        orderSummary: {
          subtotal: cartSubtotal,
          shipping: delivery,
          total: total
        },
        paymentMethod: paymentMethod
      }

      await orderAPI.createOrder(orderData)
      await clearCart()

      await Swal.fire({
        title: 'Order Placed!',
        text: 'Thank you for your purchase. Your order has been received.',
        icon: 'success',
        confirmButtonColor: '#f97316',
        confirmButtonText: 'View My Orders'
      })

      navigate('/orders')
    } catch (error) {
      console.error(error)
      toast.error(error?.message || 'Failed to place order. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: 1000 }}>
        
        <div className="d-flex align-items-center gap-3 mb-5">
           <Link to="/cart" className="btn btn-light rounded-circle shadow-sm" style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ChevronRight size={24} style={{ transform: 'rotate(180deg)' }} />
           </Link>
           <h1 style={{ fontSize: 28, fontWeight: 900, color: '#0f172a', margin: 0 }}>Checkout</h1>
        </div>

        <div className="row g-4">
          
          {/* Main Checkout Section */}
          <div className="col-lg-7">
            
            {/* 1. Shipping Address */}
            <div className="bg-white rounded-4 border p-4 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-2">
                   <div className="bg-warning text-dark rounded-circle" style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900 }}>1</div>
                   <h5 className="mb-0 fw-bold">Shipping Address</h5>
                </div>
                <Link to="/profile" className="btn btn-link text-warning fw-bold p-0 text-decoration-none small">
                   Manage Addresses
                </Link>
              </div>

              {addrLoading ? (
                 <div className="text-center py-4 text-muted small">Loading addresses...</div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {addresses.map(addr => (
                    <div 
                      key={addr._id} 
                      onClick={() => setSelectedAddrId(addr._id)}
                      className={`p-3 rounded-4 border cursor-pointer transition-all ${selectedAddrId === addr._id ? 'border-warning' : ''}`}
                      style={{ background: selectedAddrId === addr._id ? '#fffbeb' : '#fff', cursor: 'pointer' }}
                    >
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="fw-bold small">{addr.label}</span>
                        {selectedAddrId === addr._id && <CheckCircle2 size={18} className="text-warning" />}
                      </div>
                      <p className="text-muted small mb-0">{addr.fullAddress}, {addr.city}</p>
                    </div>
                  ))}
                  
                  {addresses.length === 0 && (
                     <div className="text-center py-4 bg-light rounded-4 border border-dashed">
                        <MapPin size={32} className="text-muted mb-2 opacity-50" />
                        <p className="small text-muted mb-3">No saved addresses found</p>
                        <Link to="/profile" className="btn btn-dark btn-sm fw-bold px-4" style={{ borderRadius: 8 }}>+ Add New Address</Link>
                     </div>
                  )}
                </div>
              )}
            </div>

            {/* 2. Payment Method */}
            <div className="bg-white rounded-4 border p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                 <div className="bg-warning text-dark rounded-circle" style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900 }}>2</div>
                 <h5 className="mb-0 fw-bold">Payment Method</h5>
              </div>

              <div className="d-flex flex-column gap-3">
                 <PaymentOption 
                    id="cod" label="Cash on Delivery" icon={<Truck size={20} />} 
                    active={paymentMethod === 'cod'} onSelect={() => setPaymentMethod('cod')}
                 />
                 <PaymentOption 
                    id="upi" label="UPI (PhonePe, GPay)" icon={<CreditCard size={20} />} 
                    active={paymentMethod === 'upi'} onSelect={() => setPaymentMethod('upi')}
                 />
                 <PaymentOption 
                    id="card" label="Credit / Debit Card" icon={<CreditCard size={20} />} 
                    active={paymentMethod === 'card'} onSelect={() => setPaymentMethod('card')}
                    disabled={true}
                 />
              </div>
            </div>
          </div>

          {/* Sidebar: Order Summary */}
          <div className="col-lg-5">
            <div className="bg-white rounded-4 border p-4 shadow-sm" style={{ position: 'sticky', top: 20 }}>
               <h5 className="fw-bold mb-4">Order Summary</h5>
               
               <div className="mb-4 d-flex flex-column gap-3">
                  {cartItems.map(item => (
                    <div key={item.product._id} className="d-flex gap-3 align-items-center">
                       <div className="bg-light rounded-3 d-flex align-items-center justify-content-center" style={{ width: 50, height: 50 }}>
                          <img src={item.product.image1} alt="" style={{ maxWidth: '100%', height: '100%', objectFit: 'contain' }} />
                       </div>
                       <div className="flex-grow-1 overflow-hidden">
                          <div className="fw-bold small text-truncate">{item.product.title}</div>
                          <div className="text-muted small">Qty: {item.quantity} × ₹{item.product.price.toLocaleString()}</div>
                       </div>
                       <div className="fw-bold small">₹{(item.product.price * item.quantity).toLocaleString()}</div>
                    </div>
                  ))}
               </div>

               <hr className="my-4" />

               <div className="d-flex flex-column gap-2 mb-4">
                  <div className="d-flex justify-content-between text-muted small">
                     <span>Subtotal</span>
                     <span>₹{cartSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="d-flex justify-content-between text-muted small">
                     <span>Shipping Fee</span>
                     <span>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
                  </div>
                  <div className="d-flex justify-content-between mt-2 pt-2 border-top">
                     <span className="fw-bold">Payable Amount</span>
                     <span className="fw-bold" style={{ fontSize: 20, color: '#f97316' }}>₹{total.toLocaleString()}</span>
                  </div>
               </div>

               <div className="bg-light rounded-3 p-3 mb-4 d-flex align-items-center gap-2">
                  <ShieldCheck size={20} className="text-success" />
                  <span className="small text-muted fw-semibold">Secure Checkout & SSL Encrypted</span>
               </div>

               <button 
                  onClick={handlePlaceOrder}
                  disabled={loading || addresses.length === 0}
                  className="btn btn-warning w-100 py-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                  style={{ borderRadius: 14, fontSize: 16 }}
               >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    <>Place Order <ChevronRight size={20} /></>
                  )}
               </button>

               <div className="mt-3 text-center">
                  <p className="text-muted" style={{ fontSize: 11 }}>By placing this order, you agree to our <Link to="#" className="text-dark fw-bold">Terms of Service</Link></p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PaymentOption({ id, label, icon, active, onSelect, disabled }) {
  return (
    <div 
      onClick={() => !disabled && onSelect()}
      className={`p-3 rounded-4 border d-flex align-items-center gap-3 transition-all ${active ? 'border-warning shadow-sm' : ''}`}
      style={{ 
        background: active ? '#fffbeb' : '#fff', 
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}
    >
      <div style={{ color: active ? '#f97316' : '#64748b' }}>{icon}</div>
      <div className="flex-grow-1">
        <label className="fw-bold small mb-0 d-block" style={{ cursor: 'pointer' }}>{label}</label>
        {disabled && <span className="text-muted" style={{ fontSize: 10 }}>Currently Unavailable</span>}
      </div>
      <div className={`rounded-circle border-2 d-flex align-items-center justify-content-center ${active ? 'border-warning' : 'border-light'}`} style={{ width: 22, height: 22 }}>
         {active && <div className="bg-warning rounded-circle" style={{ width: 12, height: 12 }}></div>}
      </div>
    </div>
  )
}
