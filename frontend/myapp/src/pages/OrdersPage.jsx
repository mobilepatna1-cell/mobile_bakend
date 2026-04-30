import { useState, useEffect, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import orderAPI from '../services/orderApi'
import { storeContext } from '../contextAPI/AuthContext'
import { 
  ChevronDown, Package, Truck, CheckCircle, XCircle, 
  MapPin, Calendar, CreditCard, ShoppingBag, ArrowRight
} from 'lucide-react'
import { toast } from 'react-toastify'

export default function OrdersPage() {
  const navigate = useNavigate()
  const { user } = useContext(storeContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedOrderId, setExpandedOrderId] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (!user) {
        navigate('/login')
        return
    }
    fetchOrders()
  }, [filter, user])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const params = filter !== 'all' ? { status: filter } : {}
      const response = await orderAPI.getUserOrders(params)
      setOrders(response.data || [])
    } catch (error) {
      console.error('Failed to fetch orders:', error)
      toast.error('Failed to load your orders')
    } finally {
      setLoading(false)
    }
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { bg: '#fff7ed', text: '#f97316', icon: <Package size={16} />, label: 'Order Placed' }
      case 'confirmed':
        return { bg: '#eff6ff', text: '#3b82f6', icon: <CheckCircle size={16} />, label: 'Confirmed' }
      case 'shipped':
        return { bg: '#f5f3ff', text: '#8b5cf6', icon: <Truck size={16} />, label: 'On the Way' }
      case 'delivered':
        return { bg: '#f0fdf4', text: '#10b981', icon: <CheckCircle size={16} />, label: 'Delivered' }
      case 'cancelled':
        return { bg: '#fef2f2', text: '#ef4444', icon: <XCircle size={16} />, label: 'Cancelled' }
      default:
        return { bg: '#f8fafc', text: '#64748b', icon: <Package size={16} />, label: status }
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
  }

  if (loading) return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  )

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: 800 }}>
        
        <div className="mb-5">
           <h1 style={{ fontSize: 32, fontWeight: 900, color: '#0f172a', marginBottom: 8 }}>My Orders</h1>
           <p style={{ color: '#64748b', fontSize: 16 }}>Track and manage your recent purchases</p>
        </div>

        {/* Filters */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2 border-0" style={{ scrollbarWidth: 'none' }}>
          {['all', 'pending', 'shipped', 'delivered', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: '10px 20px', borderRadius: 12, border: 'none',
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
                background: filter === status ? '#0f172a' : '#fff',
                color: filter === status ? '#fff' : '#64748b',
                boxShadow: filter === status ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.2s', whiteSpace: 'nowrap',
                border: filter === status ? '1px solid #0f172a' : '1px solid #e2e8f0'
              }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-4 p-5 text-center border mt-4">
            <div className="bg-light d-inline-flex p-4 rounded-circle mb-4">
               <ShoppingBag size={48} className="text-muted" />
            </div>
            <h3 className="fw-bold mb-3">No orders yet</h3>
            <p className="text-muted mb-4">Looks like you haven't placed any orders. <br/>Start shopping to see your orders here!</p>
            <Link to="/shop" className="btn btn-warning btn-lg px-5 fw-bold" style={{ borderRadius: 12 }}>Check our latest collection</Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {orders.map((order) => {
              const isExpanded = expandedOrderId === order._id
              const status = getStatusInfo(order.orderStatus)

              return (
                <div key={order._id} className="bg-white rounded-4 border overflow-hidden transition-all shadow-hover">
                  
                  {/* Summary Card */}
                  <div 
                    onClick={() => setExpandedOrderId(isExpanded ? null : order._id)}
                    style={{ padding: '20px 24px', cursor: 'pointer' }}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', marginBottom: 4 }}>Order ID</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a', fontFamily: 'monospace' }}>#{order.orderNumber?.slice(-12)}</div>
                      </div>
                      <div className="text-end">
                        <div style={{ 
                           background: status.bg, color: status.text, 
                           padding: '6px 14px', borderRadius: 8, 
                           fontSize: 12, fontWeight: 800,
                           display: 'flex', alignItems: 'center', gap: 6
                        }}>
                          {status.icon} {status.label}
                        </div>
                      </div>
                    </div>

                    <div className="row g-3 align-items-center">
                      <div className="col-4 border-end">
                         <div style={{ fontSize: 11, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Placed On</div>
                         <div style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{formatDate(order.createdAt)}</div>
                      </div>
                      <div className="col-4 border-end">
                         <div style={{ fontSize: 11, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Items</div>
                         <div style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{order.items.length} Product{order.items.length > 1 ? 's' : ''}</div>
                      </div>
                      <div className="col-4">
                         <div style={{ fontSize: 11, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase' }}>Total Amount</div>
                         <div style={{ fontSize: 16, fontWeight: 900, color: '#f97316' }}>{formatPrice(order.orderSummary.total)}</div>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-3 border-top d-flex align-items-center justify-content-between">
                       <span style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>Click to view details</span>
                       <ChevronDown size={18} className="text-muted" style={{ transform: isExpanded ? 'rotate(180deg)' : '', transition: '0.3s' }} />
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="p-4 bg-light border-top border-2">
                       <div className="row g-4">
                          
                          {/* Order Items */}
                          <div className="col-md-7">
                             <h6 className="fw-bold mb-3 text-uppercase small text-muted">Items Ordered</h6>
                             <div className="d-flex flex-column gap-2">
                                {order.items.map((item, idx) => (
                                   <div key={idx} className="bg-white p-3 rounded-3 border d-flex gap-3 align-items-center">
                                      <div className="bg-light rounded d-flex align-items-center justify-content-center" style={{ width: 60, height: 60, flexShrink: 0 }}>
                                         <Package size={24} className="text-muted opacity-50" />
                                      </div>
                                      <div className="flex-grow-1">
                                         <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{item.productTitle}</div>
                                         <div style={{ fontSize: 12, color: '#64748b' }}>Qty: {item.quantity} × {formatPrice(item.price)}</div>
                                      </div>
                                      <div className="text-end">
                                         <div style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>{formatPrice(item.total)}</div>
                                      </div>
                                   </div>
                                ))}
                             </div>
                             
                             <div className="bg-white p-3 rounded-3 border mt-3">
                                <SummaryLine label="Subtotal" value={formatPrice(order.orderSummary.subtotal)} />
                                {order.orderSummary.tax > 0 && <SummaryLine label="Tax" value={formatPrice(order.orderSummary.tax)} />}
                                {order.orderSummary.discount > 0 && <SummaryLine label="Discount" value={`-${formatPrice(order.orderSummary.discount)}`} color="#10b981" />}
                                <div className="d-flex justify-content-between mt-2 pt-2 border-top">
                                   <span className="fw-bold">Total Payment</span>
                                   <span className="fw-bold text-orange" style={{ color: '#f97316' }}>{formatPrice(order.orderSummary.total)}</span>
                                </div>
                             </div>
                          </div>

                          {/* Order Info Cards */}
                          <div className="col-md-5">
                             <div className="d-flex flex-column gap-3">
                                <DetailCard icon={<MapPin size={16} />} title="Shipping Address">
                                   {order.shippingAddress.fullAddress}<br/>
                                   {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                                </DetailCard>

                                <DetailCard icon={<CreditCard size={16} />} title="Payment Details">
                                   Method: <span className="text-uppercase fw-bold">{order.paymentMethod.replace('_', ' ')}</span><br/>
                                   Status: <span className="text-capitalize fw-bold">{order.paymentStatus}</span>
                                </DetailCard>

                                {order.trackingNumber && (
                                   <DetailCard icon={<Truck size={16} />} title="Tracking Information">
                                      Track ID: <span className="fw-bold text-success">{order.trackingNumber}</span><br/>
                                      <button className="btn btn-sm btn-dark mt-2 w-100 fw-bold">Track Shipment</button>
                                   </DetailCard>
                                )}

                                {order.orderStatus === 'pending' && (
                                   <button 
                                      onClick={async () => {
                                         if (window.confirm('Cancel this order?')) {
                                            try {
                                               await orderAPI.cancelOrder(order._id)
                                               toast.success('Order cancelled')
                                               fetchOrders()
                                            } catch (e) { toast.error('Failed to cancel') }
                                         }
                                      }}
                                      className="btn btn-outline-danger w-100 fw-bold py-2" style={{ borderRadius: 10 }}
                                   >
                                      Cancel Order
                                   </button>
                                )}
                             </div>
                          </div>
                       </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

function SummaryLine({ label, value, color }) {
   return (
      <div className="d-flex justify-content-between mb-1" style={{ fontSize: 13 }}>
         <span className="text-muted">{label}</span>
         <span className="fw-bold" style={{ color: color || '#0f172a' }}>{value}</span>
      </div>
   )
}

function DetailCard({ icon, title, children }) {
   return (
      <div className="bg-white p-3 rounded-4 border">
         <div className="d-flex align-items-center gap-2 mb-2" style={{ color: '#94a3b8' }}>
            {icon}
            <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase' }}>{title}</span>
         </div>
         <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.6 }}>{children}</div>
      </div>
   )
}
