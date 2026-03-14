import React, { useState, useEffect } from 'react'
import { cartContext } from './CartContext'

const CartContextProvider = ({ children }) => {
  // Load cart from localStorage when app starts
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  // Add product to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id)

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      )
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // Remove item from cart
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  // Increase quantity
  const increaseQty = (id) => {
    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)))
  }

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    )
  }

  // Calculate total price
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  // Clear cart after order
  const clearCart = () => {
    setCart([])
    localStorage.removeItem('cart')
  }

  return (
    <cartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        increaseQty,
        decreaseQty,
        totalPrice,
        clearCart,
      }}
    >
      {children}
    </cartContext.Provider>
  )
}

export default CartContextProvider
