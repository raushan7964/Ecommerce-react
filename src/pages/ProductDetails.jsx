import React, { useState, useEffect, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { cartContext } from '../context/CartContext'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useContext(cartContext)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        const data = await response.json()
        setProduct(data)
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id])

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[600px]">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-50/50 border-t-blue-600"></div>
          <div className="mt-4 text-slate-500 font-medium animate-pulse">Fetching details...</div>
        </div>
      </div>
    )

  if (!product)
    return (
      <div className="text-center py-20 bg-slate-50 rounded-[3rem] mx-auto max-w-2xl mt-12 border border-dashed border-slate-200">
        <span className="text-6xl mb-4 block">🔍</span>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Product Not Found</h3>
        <p className="text-slate-500 mb-8">
          The product you're looking for might have been moved or removed.
        </p>
        <Link
          to="/"
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
        >
          Go Back Home
        </Link>
      </div>
    )

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 transition-colors font-medium group"
      >
        <div className="bg-white p-2 rounded-lg shadow-sm group-hover:shadow-md transition-all mr-3">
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
        </div>
        Back to shopping
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 bg-white p-8 sm:p-12 rounded-[3.5rem] premium-shadow border border-slate-100">
        {/* Image Section */}
        <div className="flex items-center justify-center bg-slate-50/50 rounded-[2.5rem] p-12 group overflow-hidden relative">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[500px] w-auto object-contain transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-6 right-6">
            <button className="bg-white/90 backdrop-blur p-3 rounded-2xl shadow-sm hover:text-red-500 transition-all">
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
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-blue-50 text-blue-700 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-100">
                <span className="text-amber-500 mr-2 font-bold text-lg">★</span>
                <span className="font-bold text-amber-700">{product.rating?.rate}</span>
                <span className="text-amber-400 mx-2">|</span>
                <span className="text-amber-600 text-xs font-semibold">
                  {product.rating?.count} reviews
                </span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.1] mb-6">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-4 mb-10">
              <span className="text-5xl font-black text-blue-600">${product.price}</span>
              <span className="text-xl text-slate-400 line-through font-medium">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-slate-900 font-bold text-lg flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h7"
                  />
                </svg>
                Description
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed bg-slate-50/50 p-6 rounded-2xl border border-slate-100 italic">
                "{product.description}"
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
            <button
              onClick={() => addToCart(product)}
              className="group relative flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-[1.5rem] transition-all duration-300 shadow-xl shadow-blue-100 active:scale-95 text-lg"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 group-hover:animate-bounce"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              Add to Bag
            </button>
            <Link
              to="/cart"
              className="flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-bold py-5 rounded-[1.5rem] transition-all duration-300 active:scale-95 text-lg group"
            >
              Go to Checkout
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform"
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

          <div className="mt-8 flex items-center justify-center gap-8 text-slate-400 text-sm font-medium">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              In Stock
            </div>
            <div className="flex items-center gap-2">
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Free Shipping
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
