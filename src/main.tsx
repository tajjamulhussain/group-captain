// import { StrictMode } from 'react'
import { App } from '@src/App'
import { createRoot } from 'react-dom/client'

window.addEventListener('vite:preloadError', () => {
  window.location.reload()
})
createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  <App />,
  // </StrictMode>,
)
