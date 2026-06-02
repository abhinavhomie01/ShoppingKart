import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './Context/CartContext.jsx'
import { SearchProvider } from './Context/SearchContext.jsx'
import { FilterProvider } from './Context/FilterContext.jsx'
import './index.css'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter as Router } from 'react-router-dom'
const Client = new QueryClient();
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <QueryClientProvider client={Client}>
    <Router>
      <FilterProvider>
      <SearchProvider>
    <CartProvider>
      <App />
    </CartProvider>
    </SearchProvider>
    </FilterProvider>
    </Router>
  </QueryClientProvider>
  </StrictMode>
)
