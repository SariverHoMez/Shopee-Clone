import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <main className='max-w-[4096px] mx-auto'>
        <App />
      </main>
    </StrictMode>,
  </BrowserRouter>
)
