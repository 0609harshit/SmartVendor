import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeContextProvider } from './context/ThemeContext'
import { StoreStatusContextProvider } from './context/StoreStatusContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeContextProvider>
      <StoreStatusContextProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </StoreStatusContextProvider>
    </ThemeContextProvider>
  </StrictMode>,
)
