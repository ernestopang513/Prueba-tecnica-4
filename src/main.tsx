import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PruebaTecnica } from './PruebaTecnica'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PruebaTecnica />
  </StrictMode>
)
