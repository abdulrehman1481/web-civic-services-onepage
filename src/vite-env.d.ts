/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ANDROID_APK_URL?: string
  readonly VITE_GITHUB_URL?: string
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
