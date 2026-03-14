import React from 'react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'

const Home = () => {
  return (
    <div className="space-y-12">
      <Hero />
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Featured Products</h2>
          <div className="h-1 flex-1 bg-slate-100 mx-8 rounded-full hidden sm:block"></div>
        </div>
        <ProductCard />
      </section>
    </div>
  )
}

export default Home
