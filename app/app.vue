<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

// Navegación principal
const route = useRoute()

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Inicio',
    icon: 'i-lucide-home',
    to: '/',
    active: route.path === '/'
  },
  {
    label: 'Repositorios',
    icon: 'i-lucide-folder-git-2',
    to: '/repositorios',
    active: route.path === '/repositorios'
  },
  {
    label: 'Sobre Mí',
    icon: 'i-lucide-user',
    to: '/sobre-mi',
    active: route.path === '/sobre-mi'
  },
  {
    label: 'CV',
    icon: 'i-lucide-file-text',
    to: '/cv',
    active: route.path === '/cv'
  }
])
</script>

<template>
  <UApp>
    <!-- Fondo interactivo con partículas e iconos -->
    <BackgroundEffect />

    <!-- Header con navegación glassmorphism -->
    <UHeader class="glass-header">
      <template #title>
        <NuxtLink to="/" class="flex items-center gap-2">
          <span class="text-xl font-bold text-gradient">Julio Cesar</span>
        </NuxtLink>
      </template>

      <!-- Navegación desktop -->
      <UNavigationMenu :items="navItems" />

      <template #right>
        <!-- Botón cambiar modo de color -->
        <UColorModeButton />
      </template>

      <!-- Navegación mobile (menú hamburguesa) -->
      <template #body>
        <UNavigationMenu :items="navItems" orientation="vertical" class="-mx-2.5" />
      </template>
    </UHeader>

    <!-- Contenido principal -->
    <UMain class="min-h-screen relative z-10">
      <NuxtPage />
    </UMain>

    <!-- Footer simple -->
    <footer class="glass-header py-6 text-center text-sm text-gray-400 relative z-10">
      <UContainer>
        <p>© {{ new Date().getFullYear() }} Julio Cesar Hernández Pedraza - Hecho con 💜 usando Nuxt & Nuxt UI</p>
      </UContainer>
    </footer>
  </UApp>
</template>