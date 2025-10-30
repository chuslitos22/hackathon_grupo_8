import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '/home/estudiante/Escritorio/ProyectoHackaton/src/index.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
