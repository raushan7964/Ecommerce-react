import React, { useState, useEffect } from 'react'
import { categoryContext } from './Categorie'

const CategoriesProvider = ({ children }) => {
  const [categories, setCategories] = useState([])
  //currently selected category, default is empty string which means 'all'
  const [category, setCategory] = useState('')

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products/categories')
        const data = await res.json()
        setCategories(['all', ...data])
      } catch (err) {
        console.error('Error fetching categories:', err)
      }
    }
    fetchCategories()
  }, [])

  return (
    <categoryContext.Provider value={{ categories, category, setCategory }}>
      {children}
    </categoryContext.Provider>
  )
}

export default CategoriesProvider
