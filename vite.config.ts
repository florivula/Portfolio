import { defineConfig, runnerImport, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const EMPTY_ROOT = '<div id="root"></div>'

/**
 * Renders the real app into `#root` of the built `index.html`, so a crawler
 * reading the HTML before any JavaScript gets the page itself: its <h1>, the
 * current reading and the rest, from the same components and content modules.
 * The browser then hydrates that markup in place (`src/main.tsx`). Build only;
 * the dev server keeps an empty root. Fails the build loudly rather than ship
 * an empty page.
 */
function prerender(): Plugin {
  return {
    name: 'florivula:prerender',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        const { module } = await runnerImport<{ render: () => string }>('/src/entry-server.tsx', {
          configFile: false,
          plugins: [react()],
          logLevel: 'warn',
        })
        const markup = module.render()

        if (!html.includes(EMPTY_ROOT)) {
          throw new Error(`prerender: ${EMPTY_ROOT} not found in index.html`)
        }
        if (!/<h1[\s>]/.test(markup)) {
          throw new Error('prerender: the rendered page has no <h1>')
        }

        return html.replace(EMPTY_ROOT, `<div id="root">${markup}</div>`)
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), prerender()],
  build: {
    target: 'es2022',
    cssCodeSplit: false,
  },
})
