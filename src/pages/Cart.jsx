import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'
const Cart = () => {
  const { cart, removeItem, increaseQty, decreaseQty, totalPrice } = useContext(cartContext)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const handleCheckout = () => {
    const storeData = JSON.parse(localStorage.getItem('storeData')) || []
    storeData.push({ cart, totalPrice })
    localStorage.setItem('storeData', JSON.stringify(storeData))

    if (!login) {
      navigate('/SignIn')
    } else {
      navigate('/checkout')
    }
  }
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-20 px-4 text-center">
        <div className="bg-white p-12 sm:p-20 rounded-[3rem] premium-shadow border border-slate-100 max-w-3xl mx-auto">
          <div className="text-8xl mb-8 animate-bounce inline-block">🛒</div>
          <h1 className="text-4xl font-black text-slate-900 mb-4">Your bag is empty</h1>
          <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">
            Looks like you haven't added anything to your bag yet. Start exploring our latest
            collections!
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-100 active:scale-95"
          >
            Start Shopping
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
        <span className="text-slate-400 font-bold bg-slate-100 px-4 py-2 rounded-full text-sm">
          {cart.reduce((acc, item) => acc + item.quantity, 0)} Items
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="group bg-white p-6 rounded-[2rem] premium-shadow border border-slate-50 flex flex-col sm:flex-row items-center gap-8 transition-all hover:border-blue-100"
            >
              <div className="w-32 h-32 bg-slate-50 rounded-2xl p-4 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-slate-900 font-bold text-lg mb-1 line-clamp-1">{item.title}</h3>
                <p className="text-slate-400 text-sm font-medium mb-4 uppercase tracking-widest">
                  {item.category}
                </p>

                <div className="flex items-center justify-center sm:justify-start gap-6">
                  <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition-all font-bold text-xl"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-bold text-slate-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg transition-all font-bold text-xl"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-2xl font-black text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.id)}
                className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Remove Item"
              >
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
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 text-white p-8 sm:p-10 rounded-[3rem] shadow-2xl sticky top-28">
            <h2 className="text-2xl font-bold mb-8">Order Summary</h2>

            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span className="text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium border-b border-slate-800 pb-6">
                <span>Shipping</span>
                <span className="text-green-400 font-bold uppercase tracking-widest text-xs">
                  Free
                </span>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-xl font-bold">Total Pay</span>
                <span className="text-3xl font-black text-blue-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Checkout
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </button>

            <div className="mt-8 flex items-center justify-center gap-4 grayscale opacity-40">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
                alt="Visa"
                className="h-4"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                alt="Mastercard"
                className="h-6"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
                alt="PayPal"
                className="h-5"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
