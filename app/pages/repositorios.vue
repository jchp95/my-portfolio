<script setup lang="ts">
// Configuración de la página de repositorios
definePageMeta({
  name: 'repositorios'
})

// Proyectos basados en mi experiencia real
const projects = ref([
  {
    name: 'Sistema de Gestión de Alquileres',
    description: 'Plataforma Web completa para gestión de alquileres con arquitectura Clean Architecture y CQRS',
    language: 'C#',
    technologies: ['.NET 9.0', 'SQL Server', 'Bootstrap 5', 'JWT'],
    icon: 'i-lucide-home',
    type: 'Web'
  },
  {
    name: 'App Móvil de Alquileres',
    description: 'Aplicación móvil cross-platform (Android/iOS) conectada a la API REST del sistema de alquileres',
    language: 'JavaScript',
    technologies: ['React Native', 'Expo', 'Axios'],
    icon: 'i-lucide-smartphone',
    type: 'Mobile'
  },
  {
    name: 'Sistema de Ventas',
    description: 'Plataforma web para gestión de ventas con API RESTful y Entity Framework Core',
    language: 'C#',
    technologies: ['.NET 9.0', 'ASP.NET Core', 'SQL Server'],
    icon: 'i-lucide-shopping-cart',
    type: 'Web'
  },
  {
    name: 'Sistema de Fluidos - CEINPET',
    description: 'Optimización del Control de Servicios de Fluidos para Perforación de Pozos con ML y NLP',
    language: 'Python',
    technologies: ['PyQt 6', 'Dash', 'scikit-learn', 'PostgreSQL'],
    icon: 'i-lucide-flask-conical',
    type: 'Desktop/ML'
  },
  {
    name: 'Portfolio Personal',
    description: 'Este sitio web desarrollado con Nuxt 4 y Nuxt UI con estilos glassmorphism',
    language: 'Vue',
    technologies: ['Nuxt 4', 'Nuxt UI', 'TailwindCSS'],
    icon: 'i-lucide-user',
    type: 'Web'
  }
])

// Filtro de proyectos
const filter = ref('all')
const filteredProjects = computed(() => {
  if (filter.value === 'all') return projects.value
  return projects.value.filter(p => p.type.toLowerCase().includes(filter.value))
})

const filterOptions = [
  { label: 'Todos', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Desktop/ML', value: 'desktop' },
]
</script>

<template>
  <UContainer class="py-16">
    <div class="text-center mb-12 animate__animated animate__fadeInDown">
      <h1 class="text-4xl font-bold mb-4">
        <UIcon name="i-lucide-folder-git-2" class="text-violet-400" />
        <span class="text-gradient"> Mis Proyectos</span>
      </h1>
      <p class="text-gray-400 mb-6">Proyectos desarrollados en mi trayectoria profesional</p>
      
      <!-- Filtros -->
      <div class="flex justify-center gap-2 flex-wrap">
        <UButton 
          v-for="option in filterOptions"
          :key="option.value"
          :label="option.label"
          :color="filter === option.value ? 'primary' : 'neutral'"
          :variant="filter === option.value ? 'solid' : 'ghost'"
          size="sm"
          @click="filter = option.value"
        />
      </div>
    </div>

    <!-- Grid de proyectos -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="(project, index) in filteredProjects" 
        :key="project.name"
        class="glass-card p-6 animate__animated animate__fadeInUp"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
              <UIcon :name="project.icon" class="text-xl text-violet-400" />
            </div>
            <div>
              <h3 class="font-semibold text-white text-sm">{{ project.name }}</h3>
              <span class="text-xs text-gray-500">{{ project.type }}</span>
            </div>
          </div>
          <UBadge :label="project.language" color="primary" variant="subtle" size="xs" />
        </div>
        
        <p class="text-gray-400 text-sm mb-4">{{ project.description }}</p>
        
        <div class="flex flex-wrap gap-1">
          <UBadge 
            v-for="tech in project.technologies" 
            :key="tech"
            :label="tech"
            color="neutral"
            variant="subtle"
            size="xs"
          />
        </div>
      </div>
    </div>

    <!-- GitHub link -->
    <div class="text-center mt-12 glass-card p-8 max-w-2xl mx-auto animate__animated animate__fadeInUp">
      <UIcon name="i-simple-icons-github" class="text-5xl text-violet-400 mb-4" />
      <h2 class="text-xl font-bold mb-2">¿Quieres ver más?</h2>
      <p class="text-gray-400 mb-6">
        Visita mi perfil de GitHub para ver más proyectos y contribuciones
      </p>
      <UButton 
        to="https://github.com"
        target="_blank"
        icon="i-simple-icons-github"
        size="lg"
      >
        Ver GitHub
      </UButton>
    </div>
  </UContainer>
</template>
