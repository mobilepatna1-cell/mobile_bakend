import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import profileAPI from '../services/profileApi'
import { storeContext } from '../contextAPI/AuthContext'
import {
  Plus, Edit2, Trash2, User, MapPin, Phone, Mail,
  ChevronRight, Camera, Shield, LogOut, Package
} from 'lucide-react'
import { toast } from 'react-toastify'
import Swal from 'sweetalert2'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user: authUser, setUser: setAuthUser, logout } = useContext(storeContext)
  const [profile, setProfile] = useState(null)
  const [activeTab, setActiveTab] = useState('personal')
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [showAddressForm, setShowAddressForm] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    gender: '',
  })

  const [addressFormData, setAddressFormData] = useState({
    label: 'Home',
    fullAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    isDefault: false,
  })

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const { user } = await profileAPI.getUserProfile()
      setProfile(user)
      setFormData({
        name: user.name || '',
        email: user.email || '',
        number: user.number || '',
        gender: user.gender || '',
      })
      // Sync with global auth user if needed
      if (authUser && authUser._id === user._id) {
        setAuthUser(prev => ({ ...prev, ...user }))
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
      toast.error('Session expired. Please login again.')
      navigate('/login')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    try {
      const response = await profileAPI.updateUserProfile(formData)
      toast.success('Profile updated successfully!')
      setProfile(response.user)
      setAuthUser(prev => ({ ...prev, ...response.user }))
      setEditing(false)
    } catch (error) {
      toast.error(error?.message || 'Failed to update profile')
    }
  }

  const handleAddAddress = async (e) => {
    e.preventDefault()
    try {
      await profileAPI.addAddress(addressFormData)
      toast.success('New address added!')
      fetchProfile()
      setShowAddressForm(false)
      resetAddressForm()
    } catch (error) {
      toast.error(error?.message || 'Failed to add address')
    }
  }

  const handleUpdateAddress = async (e) => {
    e.preventDefault()
    try {
      await profileAPI.updateAddress(editingAddress._id, addressFormData)
      toast.success('Address updated!')
      fetchProfile()
      setEditingAddress(null)
    } catch (error) {
      toast.error(error?.message || 'Failed to update address')
    }
  }

  const handleDeleteAddress = async (id) => {
    const result = await Swal.fire({
      title: 'Delete Address?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete it!'
    })

    if (result.isConfirmed) {
      try {
        await profileAPI.deleteAddress(id)
        toast.success('Address removed')
        fetchProfile()
      } catch (error) {
        toast.error('Failed to delete address')
      }
    }
  }

  const editAddress = (addr) => {
    setEditingAddress(addr)
    setAddressFormData({
      label: addr.label,
      fullAddress: addr.fullAddress,
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: addr.country,
      isDefault: addr.isDefault,
    })
    document.getElementById('address-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  const resetAddressForm = () => {
    setAddressFormData({
      label: 'Home',
      fullAddress: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
      isDefault: false,
    })
  }

  if (loading) return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  )

  const sideMenu = [
    { id: 'personal', label: 'Personal Info', icon: <User size={18} /> },
    { id: 'addresses', label: 'My Addresses', icon: <MapPin size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'orders', label: 'My Orders', icon: <Package size={18} />, action: () => navigate('/orders') },
  ]

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: 1000 }}>
        <div className="row g-4">

          {/* Left Sidebar */}
          <div className="col-lg-3">
            <div className="bg-white rounded-4 border p-4 mb-4 text-center">
              <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto 16px' }}>
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: '#0f172a', color: '#facc15',
                  fontSize: 36, fontWeight: 900,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {profile?.name?.charAt(0).toUpperCase()}
                </div>
                <button style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: 32, height: 32, borderRadius: '50%',
                  background: '#fff', border: '1px solid #e2e8f0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#64748b', cursor: 'pointer'
                }}>
                  <Camera size={16} />
                </button>
              </div>
              <h5 style={{ fontWeight: 800, margin: 0, color: '#0f172a' }}>{profile?.name}</h5>
              <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>{profile?.email}</p>
            </div>

            <div className="bg-white rounded-4 border overflow-hidden">
              {sideMenu.map(item => (
                <button
                  key={item.id}
                  onClick={item.action || (() => setActiveTab(item.id))}
                  style={{
                    width: '100%', border: 'none', padding: '14px 20px',
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: activeTab === item.id ? '#f8fafc' : 'transparent',
                    color: activeTab === item.id ? '#f97316' : '#64748b',
                    fontWeight: activeTab === item.id ? 700 : 500,
                    fontSize: 14, cursor: 'pointer',
                    transition: 'all 0.2s', borderLeft: `3px solid ${activeTab === item.id ? '#f97316' : 'transparent'}`
                  }}
                >
                  {item.icon}
                  {item.label}
                  <ChevronRight size={14} className="ms-auto" style={{ opacity: activeTab === item.id ? 1 : 0.3 }} />
                </button>
              ))}
              <div className="border-top pt-2">
                <button
                  onClick={() => {
                    logout()
                    navigate('/')
                  }}
                  style={{
                    width: '100%', border: 'none', padding: '14px 20px',
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: 'transparent', color: '#ef4444',
                    fontWeight: 600, fontSize: 14, cursor: 'pointer'
                  }}
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-lg-9">

            {activeTab === 'personal' && (
              <div className="bg-white rounded-4 border p-4 p-md-5 h-100">
                <div className="d-flex justify-content-between align-items-center mb-5">
                  <div>
                    <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: 0 }}>Personal Information</h2>
                    <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>Manage your name, number and other details</p>
                  </div>
                  {!editing && (
                    <button
                      onClick={() => setEditing(true)}
                      className="btn btn-outline-dark d-flex align-items-center gap-2"
                      style={{ borderRadius: 10, fontWeight: 700, padding: '8px 20px' }}
                    >
                      <Edit2 size={16} /> Edit Profile
                    </button>
                  )}
                </div>

                {!editing ? (
                  <div className="row g-4">
                    <InfoBox label="Full Name" value={profile?.name} icon={<User size={18} />} />
                    <InfoBox label="Email Address" value={profile?.email} icon={<Mail size={18} />} />
                    <InfoBox label="Phone Number" value={profile?.number} icon={<Phone size={18} />} />
                    <InfoBox label="Gender" value={profile?.gender || 'Not specified'} icon={<User size={18} />} />
                  </div>
                ) : (
                  <form onSubmit={handleUpdateProfile} style={{ maxWidth: 500 }}>
                    <div className="mb-4">
                      <label className="form-label fw-bold small text-muted text-uppercase">Full Name</label>
                      <input
                        type="text" className="form-control form-control-lg border-2"
                        value={formData.name} style={{ borderRadius: 12, fontSize: 15 }}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-bold small text-muted text-uppercase">Email</label>
                      <input
                        type="email" className="form-control form-control-lg border-2"
                        value={formData.email} style={{ borderRadius: 12, fontSize: 15 }}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-bold small text-muted text-uppercase">Phone</label>
                      <input
                        type="tel" className="form-control form-control-lg border-2"
                        value={formData.number} style={{ borderRadius: 12, fontSize: 15 }}
                        onChange={e => setFormData({ ...formData, number: e.target.value })}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-bold small text-muted text-uppercase">Gender</label>
                      <select
                        className="form-select form-select-lg border-2"
                        value={formData.gender} style={{ borderRadius: 12, fontSize: 15 }}
                        onChange={e => setFormData({ ...formData, gender: e.target.value })}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="d-flex gap-3 mt-5">
                      <button type="submit" className="btn btn-warning btn-lg flex-grow-1" style={{ borderRadius: 12, fontWeight: 800 }}>
                        Save Changes
                      </button>
                      <button type="button" onClick={() => setEditing(false)} className="btn btn-light btn-lg flex-grow-1" style={{ borderRadius: 12, fontWeight: 700 }}>
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div id="address-section" className="bg-white rounded-4 border p-4 p-md-5 h-100">
                <div className="d-flex justify-content-between align-items-center mb-5">
                  <div>
                    <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: 0 }}>My Addresses</h2>
                    <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>Saved locations for faster checkout</p>
                  </div>
                  {!showAddressForm && !editingAddress && (
                    <button
                      onClick={() => { resetAddressForm(); setShowAddressForm(true); }}
                      className="btn btn-warning d-flex align-items-center gap-2"
                      style={{ borderRadius: 10, fontWeight: 800, padding: '10px 24px' }}
                    >
                      <Plus size={18} /> Add New
                    </button>
                  )}
                </div>

                {(showAddressForm || editingAddress) && (
                  <div className="bg-light rounded-4 p-4 mb-5 border">
                    <h5 className="mb-4 fw-bold">{editingAddress ? 'Update' : 'Add New'} Address</h5>
                    <form onSubmit={editingAddress ? handleUpdateAddress : handleAddAddress}>
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <label className="small fw-bold text-muted mb-2">Label (e.g. Home, Office)</label>
                          <input
                            type="text" className="form-control" placeholder="Office"
                            value={addressFormData.label} onChange={e => setAddressFormData({ ...addressFormData, label: e.target.value })}
                          />
                        </div>
                        <div className="col-12">
                          <label className="small fw-bold text-muted mb-2">Street Address</label>
                          <input
                            type="text" className="form-control" placeholder="House no, Street name" required
                            value={addressFormData.fullAddress} onChange={e => setAddressFormData({ ...addressFormData, fullAddress: e.target.value })}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="small fw-bold text-muted mb-2">City</label>
                          <input
                            type="text" className="form-control" required
                            value={addressFormData.city} onChange={e => setAddressFormData({ ...addressFormData, city: e.target.value })}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="small fw-bold text-muted mb-2">State</label>
                          <input
                            type="text" className="form-control" required
                            value={addressFormData.state} onChange={e => setAddressFormData({ ...addressFormData, state: e.target.value })}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="small fw-bold text-muted mb-2">Postal Code</label>
                          <input
                            type="text" className="form-control" required
                            value={addressFormData.postalCode} onChange={e => setAddressFormData({ ...addressFormData, postalCode: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="mt-3 form-check">
                        <input
                          type="checkbox" className="form-check-input" id="defAddr"
                          checked={addressFormData.isDefault} onChange={e => setAddressFormData({ ...addressFormData, isDefault: e.target.checked })}
                        />
                        <label className="form-check-label small" htmlFor="defAddr">Set as default address</label>
                      </div>
                      <div className="d-flex gap-2 mt-4">
                        <button type="submit" className="btn btn-dark px-4 fw-bold">Save Address</button>
                        <button type="button" className="btn btn-outline-secondary px-4 fw-bold" onClick={() => { setShowAddressForm(false); setEditingAddress(null); }}>Cancel</button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="row g-3">
                  {profile?.addresses?.map(addr => (
                    <div key={addr._id} className="col-md-6">
                      <div className={`p-4 rounded-4 border h-100 ${addr.isDefault ? 'border-warning' : ''}`} style={{ background: '#fff' }}>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <span className={`px-3 py-1 rounded-pill small fw-bold ${addr.isDefault ? 'bg-warning text-dark' : 'bg-light text-muted'}`}>
                            {addr.label} {addr.isDefault && ' (Default)'}
                          </span>
                          <div className="d-flex gap-2">
                            <button onClick={() => editAddress(addr)} className="btn btn-sm btn-light border"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteAddress(addr._id)} className="btn btn-sm btn-light border text-danger"><Trash2 size={14} /></button>
                          </div>
                        </div>
                        <p style={{ fontSize: 14, color: '#0f172a', fontWeight: 600, margin: 0 }}>{addr.fullAddress}</p>
                        <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>{addr.city}, {addr.state} - {addr.postalCode}</p>
                      </div>
                    </div>
                  ))}
                  {(!profile?.addresses || profile.addresses.length === 0) && (
                    <div className="text-center py-5 text-muted">
                      <MapPin size={48} className="mb-3 opacity-25" />
                      <p>No addresses added yet.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="bg-white rounded-4 border p-4 p-md-5 h-100">
                <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', marginBottom: 32 }}>Security Settings</h2>
                <div className="bg-light rounded-4 p-4 border mb-4">
                  <h6 className="fw-bold mb-2">Change Password</h6>
                  <p className="small text-muted mb-4">Coming soon...</p>
                  <button className="btn btn-dark btn-sm text-uppercase fw-bold" style={{ borderRadius: 8 }} disabled>Request Reset</button>
                </div>
                <div className="bg-light rounded-4 p-4 border">
                  <h6 className="fw-bold mb-2 text-danger">Delete Account</h6>
                  <p className="small text-muted mb-3">Permanently delete your account and all data. This action is irreversible.</p>
                  <button className="btn btn-outline-danger btn-sm text-uppercase fw-bold" style={{ borderRadius: 8 }}>Deactivate</button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}

function InfoBox({ label, value, icon }) {
  return (
    <div className="col-md-6">
      <div className="p-4 rounded-4 border bg-light h-100 transition-all hover-shadow">
        <div style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          {icon}
          <span style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>{value || '—'}</div>
      </div>
    </div>
  )
}
