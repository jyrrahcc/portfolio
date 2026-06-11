/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_WEBHOOK_URL: string
  readonly VITE_CONTACT_API_KEY: string
  /** Master easter-egg switch. Default off when unset. */
  readonly VITE_ENABLE_EASTER_EGGS?: string
  /** Konami + developer mode + party time + speed run. Default off when unset. */
  readonly VITE_ENABLE_PRIMARY_EASTER_EGGS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}