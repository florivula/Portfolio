import { createRoot, hydrateRoot } from 'react-dom/client'
import { AppRoot } from './AppRoot'
import './styles.css'

const root = document.getElementById('root')!

// A built page arrives with the app already rendered into #root (see the
// prerender plugin in vite.config.ts): hydrate it in place. The dev server
// serves an empty #root, so render from scratch there.
if (root.firstElementChild) {
  hydrateRoot(root, <AppRoot />)
} else {
  createRoot(root).render(<AppRoot />)
}
