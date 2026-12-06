// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],

  content: {
    experimental: {
      // Node's built-in SQLite, so no native better-sqlite3 build is needed.
      sqliteConnector: 'native',
    },
  },

  css: ['~/assets/css/main.css'],

  i18n: {
    baseUrl: 'https://zooly.dev',
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    locales: [
      {
        code: 'fr',
        display: 'Français',
        language: 'fr-FR',
      },
      {
        code: 'en',
        display: 'English',
        language: 'en-US',
      },
    ],
    vueI18n: './i18n.config.ts',
    detectBrowserLanguage: false,
  },

  app: {
    head: {
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        {
          rel: 'preload',
          href: '/fonts/cabinet-grotesk-800.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'preload',
          href: '/fonts/literata-latin-var.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
    },
  },

  compatibilityDate: '2026-12-06',
})
