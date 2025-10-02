import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { TrainerProvider } from './context/TrainerContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TrainerProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TrainerProvider>
  </React.StrictMode>
)