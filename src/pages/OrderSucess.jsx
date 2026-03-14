import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import confetti from 'canvas-confetti'

const OrderSucess = () => {
  useEffect(() => {
    // Celebration confetti!
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min, max) => Math.random() * (max - min) + min

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } })
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } })
    }, 250)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="max-w-7xl mx-auto py-20 px-4 flex items-center justify-center min-h-[70vh]">
      <div className="bg-white p-12 sm:p-20 rounded-[4rem] premium-shadow border border-slate-50 text-center max-w-3xl w-full relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-50 rounded-br-[4rem] -translate-x-10 -translate-y-10 group-hover:translate-x-0 transition-all duration-700 opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-orange-50 rounded-tl-[4rem] translate-x-10 translate-y-10 group-hover:translate-x-0 transition-all duration-700 opacity-50"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 text-green-600 rounded-3xl mb-10 shadow-lg shadow-green-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">
            Order <span className="gradient-text">Confirmed!</span>
          </h1>
          
          <p className="text-slate-500 text-xl mb-12 leading-relaxed max-w-md mx-auto">
            Thank you for your purchase. We've sent a confirmation email with your order details and tracking information.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-5 rounded-2xl transition-all duration-300 shadow-xl shadow-blue-100 active:scale-95 text-lg"
            >
              Continue Shopping
            </Link>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-10 py-5 rounded-2xl transition-all duration-300 active:scale-95 text-lg">
              Track Order
            </button>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-100 flex flex-col items-center">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Support available 24/7</span>
             <p className="text-slate-600 font-medium">Need help? <a href="#" className="text-blue-600 font-bold hover:underline">Contact our concierge team</a></p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSucess