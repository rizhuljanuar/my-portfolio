export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/fonts',
    '@vueuse/nuxt',
  ],

  app: {
    head: {
      title: 'Portfolio - Rizhul Januar Ramadhan',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Portfolio website showcasing my work and skills' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ],
      htmlAttrs: {
        lang: 'en',
      },
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  css: ['~/assets/css/main.css'],

  devtools: { enabled: true },

  typescript: {
    strict: true,
    typeCheck: true,
  },

  // Optimize performance
  vite: {
    css: {
      devSourcemap: true,
      preprocessorOptions: {
        scss: {
          charset: false,
        },
      },
    },
  },

  // Optimize image loading
  image: {
    quality: 80,
    format: ['webp', 'avif', 'jpeg', 'png'],
  },

  // Runtime configuration
  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    devServerUrl: process.env.DEV_SERVER_URL || 'http://localhost:3000',
  },
})
