import React, { useState, useEffect, useContext } from 'react'
import { searchContext } from '../context/SearchContext'
import { categoryContext } from '../context/Categorie'
import { PriceContext } from '../context/PriceContext'
import { cartContext } from '../context/CartContext'
import ProductCardItem from './ProductCardItem'
import Tab from './Tab'
const ProductCard = () => {
  const [products, setProducts] = useState([])
  const [filterProducts, setFilterProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { search } = useContext(searchContext)
  const { category } = useContext(categoryContext)
  const { price } = useContext(PriceContext)
  const { addToCart } = useContext(cartContext)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 8

  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage

  const currentProducts = filterProducts.slice(indexOfFirstProduct, indexOfLastProduct)

  const totalPages = Math.ceil(filterProducts.length / productsPerPage)

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()

        setProducts(data)
        setFilterProducts(data)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Filters
  useEffect(() => {
    const timer = setTimeout(() => {
      let filtered = [...products]

      // search filter
      if (search) {
        filtered = filtered.filter((item) =>
          item.title.toLowerCase().includes(search.toLowerCase())
        )
      }

      // category filter
      if (category && category !== 'all') {
        filtered = filtered.filter((item) => item.category === category)
      }

      // price sort
      if (price === 'low to high') {
        filtered.sort((a, b) => a.price - b.price)
      }

      if (price === 'high to low') {
        filtered.sort((a, b) => b.price - a.price)
      }

      setFilterProducts(filtered)
    }, 400)

    return () => clearTimeout(timer)
  }, [search, category, price, products])

  // Loading UI
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Error UI
  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error.message}</div>
  }

  return (
    <>
      <div>
        <Tab />
      </div>
      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentProducts.map((item) => (
          <ProductCardItem key={item.id} item={item} addToCart={addToCart} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3 mt-10">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`px-4 py-2 border rounded-lg transition ${
              currentPage === index + 1 ? 'bg-black text-white' : 'bg-white hover:bg-gray-100'
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </>
  )
}

export default ProductCard
