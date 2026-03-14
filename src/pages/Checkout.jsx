import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { cartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useContext(cartContext)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
  })

  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  })

  const handleCardChange = (e) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  // Payment method config for UI
  const paymentMethods = [
    { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
    { id: 'upi', label: 'UPI', icon: '📱' },
    { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
    { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
  ]

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-4 text-center">
        <div className="bg-white p-12 sm:p-20 rounded-[3rem] premium-shadow border border-slate-100 max-w-2xl mx-auto">
          <div className="text-7xl mb-6">🛒</div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Your bag is empty</h2>
          <p className="text-slate-500 mb-8">Add some items before checking out.</p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all inline-block"
          >
            Return to Store
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <Link
          to="/cart"
          className="bg-white p-2.5 rounded-xl shadow-sm hover:shadow-md transition-all text-slate-500 hover:text-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </Link>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column — Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Shipping */}
            <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] premium-shadow border border-slate-50">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-black">
                  1
                </span>
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="123 Fashion Blvd"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Mumbai"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    ZIP / Postal Code
                  </label>
                  <input
                    type="text"
                    name="zip"
                    required
                    value={formData.zip}
                    onChange={handleChange}
                    placeholder="400001"
                    className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] premium-shadow border border-slate-50">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-black">
                  2
                </span>
                Payment Method
              </h2>

              {/* Payment Options */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 text-center ${
                      paymentMethod === method.id
                        ? 'border-blue-600 bg-blue-50 shadow-lg shadow-blue-100'
                        : 'border-slate-100 bg-slate-50/50 hover:border-slate-200'
                    }`}
                  >
                    <div className="text-2xl mb-2">{method.icon}</div>
                    <div
                      className={`text-xs font-bold ${paymentMethod === method.id ? 'text-blue-700' : 'text-slate-500'}`}
                    >
                      {method.label}
                    </div>
                  </button>
                ))}
              </div>

              {/* Card Form */}
              {paymentMethod === 'card' && (
                <div className="space-y-5 animate-fadeIn">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                      Card Holder Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={cardData.name}
                      onChange={handleCardChange}
                      placeholder="Name on card"
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="number"
                      value={cardData.number}
                      onChange={handleCardChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none tracking-widest"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                        Expiry
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        value={cardData.expiry}
                        onChange={handleCardChange}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        name="cvv"
                        value={cardData.cvv}
                        onChange={handleCardChange}
                        placeholder="•••"
                        maxLength={4}
                        className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Card Preview */}
                  <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-blue-900 rounded-3xl p-8 text-white mt-6 shadow-xl">
                    <div className="flex justify-between items-start mb-12">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        E-Shop Card
                      </span>
                      <span className="text-2xl">💳</span>
                    </div>
                    <div className="text-xl font-mono tracking-[0.3em] mb-6">
                      {cardData.number || '•••• •••• •••• ••••'}
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">
                          Holder
                        </div>
                        <div className="font-bold">{cardData.name || 'YOUR NAME'}</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-1">
                          Expires
                        </div>
                        <div className="font-bold">{cardData.expiry || 'MM/YY'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* UPI */}
              {paymentMethod === 'upi' && (
                <div className="text-center py-6 animate-fadeIn">
                  <div className="bg-blue-50 inline-block p-6 rounded-3xl mb-6 border border-blue-100">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=yourupi@bank%26pn=Eshop%26am=${totalPrice}`}
                      alt="UPI QR Code"
                      className="w-48 h-48 mx-auto"
                    />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">Scan to Pay</h3>
                  <p className="text-slate-400 text-sm">
                    UPI ID: <span className="font-bold text-slate-600">yourupi@bank</span>
                  </p>
                  <p className="text-blue-600 font-black text-2xl mt-4">₹{totalPrice.toFixed(2)}</p>
                </div>
              )}

              {/* Net Banking */}
              {paymentMethod === 'netbanking' && (
                <div className="animate-fadeIn">
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">
                    Select Your Bank
                  </label>
                  <select className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none cursor-pointer">
                    <option value="">Choose a bank...</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                    <option value="bob">Bank of Baroda</option>
                  </select>
                </div>
              )}

              {/* COD */}
              {paymentMethod === 'cod' && (
                <div className="bg-green-50 border border-green-100 rounded-3xl p-8 text-center animate-fadeIn">
                  <div className="text-5xl mb-4">💵</div>
                  <h3 className="font-bold text-green-800 text-lg mb-2">Cash on Delivery</h3>
                  <p className="text-green-600 text-sm">
                    Pay with cash when your order arrives. No extra charges.
                  </p>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Link
              to="/order-success"
              onClick={() => clearCart()}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-6 rounded-[2rem] transition-all duration-300 shadow-2xl shadow-blue-100 active:scale-95 text-xl flex items-center justify-center gap-3"
            >
              {paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${totalPrice.toFixed(2)}`}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </Link>
          </form>
        </div>

        {/* Right Column — Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-[3rem] shadow-2xl sticky top-28">
            <h2 className="text-2xl font-bold mb-8">Review Order</h2>

            <div className="max-h-80 overflow-y-auto mb-8 pr-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-center bg-slate-800/50 p-4 rounded-2xl border border-slate-800"
                >
                  <div className="w-16 h-16 bg-white rounded-xl p-2 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{item.title}</h4>
                    <p className="text-slate-400 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-black text-blue-400">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-800 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className="text-green-400 font-bold uppercase tracking-widest text-xs">
                  Free
                </span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <span className="text-xl font-bold">Total</span>
                <span className="text-3xl font-black text-blue-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3 justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Secure payment powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
