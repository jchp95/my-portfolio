// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Módulos del proyecto
  modules: ["@nuxt/ui", "@nuxt/content"],

  // Estilos globales (animate.css)
  css: ["animate.css", "~/assets/css/main.css"],

  // Configuración del tema de colores
  ui: {
    theme: {
      colors: ["primary", "secondary", "success", "error", "warning", "info"],
    },
  },

  // Modo de color por defecto: dark
  colorMode: {
    preference: "dark",
    fallback: "dark",
  },

  // Devtools y compatibilidad
  devtools: { enabled: true },
  compatibilityDate: "2024-04-03",

  // Configuración del servidor de desarrollo para túneles
  devServer: {
    host: "0.0.0.0",
  },

  // Configuración de Vite para túneles externos
  vite: {
    server: {
      hmr: {
        clientPort: 443,
        protocol: "wss",
      },
    },
  },

  // Configuración de la app
  app: {
    head: {
      title: "Mi Portfolio - Nuxt",
      meta: [
        {
          name: "description",
          content: "Portfolio personal desarrollado con Nuxt 4",
        },
        { name: "google-adsense-account", content: "ca-pub-4107404773575160" },
      ],
    },
    // Transiciones de página con animate.css
    pageTransition: {
      name: "page",
      mode: "out-in",
    },
  },
});
