import { existsSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const CV_FILE = 'Princella_Boakye_CV.pdf'

const inPublic = (file: string) => existsSync(resolve(import.meta.dirname, 'public', file))

/** Social crawlers need absolute URLs, so these tags are only added once the address is known. */
function socialUrls(siteUrl: string): Plugin {
  return {
    name: 'social-urls',
    transformIndexHtml() {
      if (!siteUrl) return []
      const image = `${siteUrl}/og.png`
      return [
        { tag: 'meta', attrs: { property: 'og:url', content: siteUrl } },
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
      ]
    },
  }
}

/** Restarts the development server when the CV is added or removed. */
function watchCv(): Plugin {
  return {
    name: 'watch-cv',
    configureServer(server) {
      const restart = (file: string) => {
        if (basename(file) === CV_FILE) void server.restart()
      }
      server.watcher.on('add', restart).on('unlink', restart)
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '')
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '')

  return {
    plugins: [react(), tailwindcss(), socialUrls(siteUrl), watchCv()],
    // The CV is an optional file. The interface adapts to whether it exists,
    // so there is never a dead download link.
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
      __HAS_CV__: JSON.stringify(inPublic(CV_FILE)),
    },
  }
})
