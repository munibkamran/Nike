import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './components/Context/CartProvider.jsx'
import { WishlistProvider } from './components/Context/WishlistContext.jsx'

createRoot(document.getElementById('root')).render(
 <WishlistProvider>
   <CartProvider>
    <App />
  </CartProvider>
  </WishlistProvider>
)
