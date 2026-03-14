import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { searchContext } from '../context/SearchContext'
import { categoryContext } from '../context/Categorie'
import { PriceContext } from '../context/PriceContext'
import { cartContext } from '../context/CartContext'

const Header = () => {
  const { search, setSearch } = useContext(searchContext)
  const { categories, category, setCategory } = useContext(categoryContext)
  const { price, setPrice } = useContext(PriceContext)
  const { cart } = useContext(cartContext)

  return (
    <header className="sticky top-0 z-50 glass premium-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <span className="text-3xl font-extrabold gradient-text tracking-tighter transition-transform group-hover:scale-105 duration-300">
              E-Shop
            </span>
          </Link>

          {/* Search + Category */}
          <div className="hidden md:flex items-center gap-4 flex-1 max-w-2xl mx-12">
            <div className="relative flex-1 group">
              <input
                type="text"
                placeholder="Find your style..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-100/50 border-none rounded-2xl pl-12 pr-4 py-3 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 outline-none"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-slate-100/50 border-none rounded-xl px-4 py-3 text-xs font-semibold focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer outline-none capitalize"
              >
                <option value="">All Categories</option>
                {categories.filter(c => c !== 'all').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="bg-slate-100/50 border-none rounded-xl px-4 py-3 text-xs font-semibold focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all cursor-pointer outline-none"
              >
                <option value="">Sort</option>
                <option value="low to high">Price: Low-High</option>
                <option value="high to low">Price: High-Low</option>
              </select>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative group p-2">
              <div className="bg-slate-100 group-hover:bg-blue-50 p-2.5 rounded-xl transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm animate-bounce">
                  {cart.length}
                </span>
              )}
            </Link>

            <Link to="/signin" className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-6 py-2.5 rounded-xl transition-all duration-300 premium-shadow active:scale-95">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
