import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


//strict mode hamlai debug    



// index .html >>>> empty stage 
// main.jsx >>>>> director 
// App.jsx >>> actor 