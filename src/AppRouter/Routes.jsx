import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import ProductDetails from '../pages/ProductDetails'
import Header from '../components/Header'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import OrderSucess from '../pages/OrderSucess'
import SignIn from '../pages/SignIn'    
import SignUp from '../pages/SignUp'

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:name" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSucess />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
         
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default AppRoutes
