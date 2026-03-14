import React from 'react'
import { Link } from 'react-router-dom'

const ProductCardItem = ({ item, addToCart }) => {
  return (
    <div className="group bg-white rounded-3xl premium-shadow hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 flex flex-col h-full transform hover:-translate-y-2">
      {/* Product Image */}
      <Link to={`/product/${item.id}`} className="relative aspect-[4/5] overflow-hidden bg-slate-50/50 p-8 flex items-center justify-center">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
            {item.category}
          </span>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <Link to={`/product/${item.id}`} className="mb-2">
          <h3 className="text-slate-800 font-bold text-base line-clamp-2 min-h-[3rem] group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between mt-auto pt-4">
          <div className="flex flex-col">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Price</span>
            <span className="text-2xl font-black text-slate-900">${item.price}</span>
          </div>

          <button
            onClick={() => addToCart(item)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-2xl transition-all duration-300 shadow-lg shadow-blue-200 active:scale-90"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCardItem
