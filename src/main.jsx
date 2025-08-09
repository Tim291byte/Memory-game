import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MemoryApp from './MemoryApp'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MemoryApp />
  </React.StrictMode>
)