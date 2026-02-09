/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WC_URL: string
  readonly VITE_WP_CK: string
  readonly VITE_WP_CS: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}