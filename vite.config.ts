import { existsSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const CV_FILE = 'Princella_Boakye_CV.pdf'
const PORTRAIT_FILE = 'portrait.jpg'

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

/** Restarts the development server when the CV or portrait is added or removed. */
function watchOptionalFiles(): Plugin {
  return {
    name: 'watch-optional-files',
    configureServer(server) {
      const restart = (file: string) => {
        if ([CV_FILE, PORTRAIT_FILE].includes(basename(file))) void server.restart()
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
    plugins: [react(), tailwindcss(), socialUrls(siteUrl), watchOptionalFiles()],
    // The CV and portrait are optional files. The interface adapts to whether they exist,
    // so there is never a dead download link or a broken image.
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
      __HAS_CV__: JSON.stringify(inPublic(CV_FILE)),
      __HAS_PORTRAIT__: JSON.stringify(inPublic(PORTRAIT_FILE)),
    },
  }
})
