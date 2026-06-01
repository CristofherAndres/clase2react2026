import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <App />
)

/* setInterval(() => {
  refresh()
  contador += 1
}, 1000) */