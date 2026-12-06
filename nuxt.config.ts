// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],

  content: {
    experimental: {
      clientDB: true,
    },
  },

  css: ['~/assets/css/main.css'],

  i18n: {
    baseUrl: 'https://zooly.dev',
    strategy: 'no_prefix',
    defaultLocale: 'fr',
    locales: [
      {
        code: 'fr',
        display: 'Français',
        iso: 'fr-FR',
      },
      {
        code: 'en',
        display: 'English',
        iso: 'en-US',
      },
    ],
    vueI18n: './i18n.config.ts',
    detectBrowserLanguage: false,
  },

  app: {
    head: {
      link: [
        { rel: 'preload', href: '/fonts/cabinet-grotesk-800.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/literata-latin-var.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },

  compatibilityDate: '2024-12-24',
})
