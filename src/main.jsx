import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import {ContextProvider} from "./components/context.jsx"
import { CartProvider } from './components/context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    {/* <ContextProvider> */}
    <App />
    {/* </ContextProvider> */}
    </CartProvider>
   
  </StrictMode>,
)
