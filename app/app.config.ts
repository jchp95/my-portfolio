// Configuración de la aplicación - Tema y UI
export default defineAppConfig({
  // Título de la app
  title: 'Mi Portfolio',
  
  // Configuración de Nuxt UI
  ui: {
    // Iconos para el modo de color
    icons: {
      light: 'i-lucide-sun',
      dark: 'i-lucide-moon'
    },
    // Colores del tema
    colors: {
      primary: 'violet',
      neutral: 'slate'
    }
  }
})
