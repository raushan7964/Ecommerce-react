import React, { useContext } from 'react'
import { categoryContext } from '../context/Categorie'

const Tab = () => {
  const { categories, category, setCategory } = useContext(categoryContext)

  return (
    <div className="mb-12 overflow-x-auto pb-4 scrollbar-hide">
      <ul className="flex flex-nowrap gap-3">
        {categories.map((item) => (
          <li key={item} className="flex-shrink-0">
            <button
              onClick={() => setCategory(item === 'all' ? '' : item)}
              className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 capitalize border ${
                (category === item || (item === 'all' && category === ''))
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200'
                  : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200 hover:text-blue-600'
              }`}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Tab
