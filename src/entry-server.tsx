import { renderToString } from 'react-dom/server'
import { AppRoot } from './AppRoot'

/**
 * Build time only. Renders the page to static markup for `#root` in the served
 * `index.html`, so the HTML a crawler reads first is the page itself, not an
 * empty shell. `main.tsx` hydrates that markup in place, so nothing is
 * re-created and no animation restarts. See the `prerender` plugin in
 * `vite.config.ts`.
 */
export function render(): string {
  return renderToString(<AppRoot />)
}
