/** Injected at build time by vite.config.ts */
declare const __SITE_URL__: string
declare const __HAS_CV__: boolean
declare const __HAS_PORTRAIT__: boolean

interface ImportMetaEnv {
  readonly VITE_CONTACT_FORM_KEY?: string
}
