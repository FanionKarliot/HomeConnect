import { createRoot } from 'react-dom/client'
import './assets/css/index.css'
import './assets/scss/main.scss'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './router/AppRoutes.js'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
)
