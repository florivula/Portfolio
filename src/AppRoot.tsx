import { StrictMode } from 'react'
import App from './App'

/** The one tree both the build-time render and the browser use, so hydration matches. */
export function AppRoot() {
  return (
    <StrictMode>
      <App />
    </StrictMode>
  )
}
