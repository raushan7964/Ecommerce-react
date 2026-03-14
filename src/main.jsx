import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SearchContextProvider from './context/SearchContextProvider.jsx'
import CategoriesProvider from './context/CategoriesProvider.jsx'
import PriceContextProvider from './context/PriceContextProvider.jsx'
import CartContextProvider from './context/CartContextProvider.jsx'
import AuthContextProvider from './context/AuthContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchContextProvider>
      <CategoriesProvider>
        <PriceContextProvider>
          <CartContextProvider>
            <AuthContextProvider>
              <App />
            </AuthContextProvider>
          </CartContextProvider>
        </PriceContextProvider>
      </CategoriesProvider>
    </SearchContextProvider>
  </StrictMode>
)
