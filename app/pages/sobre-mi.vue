<script setup lang="ts">
// Configuración de la página Sobre Mí
definePageMeta({
  name: 'sobre-mi'
})

// Datos personales
const aboutData = {
  name: 'Julio Cesar Hernández Pedraza',
  role: 'Desarrollador Web & Aplicaciones Móviles',
  location: 'La Habana, Cuba',
  birth: '19/09/1995',
  phone: '+53 56134605',
  email: 'juliohp1995@gmail.com',
  bio: 'Soy una persona proactiva, dinámica y orientada a resultados, con una marcada capacidad para asumir nuevos retos y adaptarme a entornos cambiantes. Disfruto trabajar en equipo, fomentar relaciones laborales sólidas y generar valor a través de la colaboración. Mi actitud emprendedora y compromiso con el aprendizaje continuo me permiten aportar soluciones innovadoras y contribuir de manera positiva al crecimiento y éxito de los proyectos en los que participo.'
}

// Tecnologías agrupadas
const techCategories = [
  {
    name: 'Frontend',
    icon: 'i-lucide-layout',
    technologies: [
      { name: 'HTML/CSS', icon: 'i-simple-icons-html5', level: 90 },
      { name: 'JavaScript', icon: 'i-simple-icons-javascript', level: 85 },
      { name: 'React', icon: 'i-simple-icons-react', level: 80 },
      { name: 'Bootstrap', icon: 'i-simple-icons-bootstrap', level: 85 },
    ]
  },
  {
    name: 'Backend',
    icon: 'i-lucide-server',
    technologies: [
      { name: 'C# / .NET', icon: 'i-simple-icons-dotnet', level: 85 },
      { name: 'ASP.NET Core', icon: 'i-simple-icons-dotnet', level: 80 },
      { name: 'Python', icon: 'i-simple-icons-python', level: 75 },
    ]
  },
  {
    name: 'Bases de Datos',
    icon: 'i-lucide-database',
    technologies: [
      { name: 'SQL Server', icon: 'i-simple-icons-microsoftsqlserver', level: 80 },
      { name: 'MySQL', icon: 'i-simple-icons-mysql', level: 75 },
      { name: 'SQLite', icon: 'i-simple-icons-sqlite', level: 70 },
      { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', level: 70 },
    ]
  },
  {
    name: 'Móvil & Cloud',
    icon: 'i-lucide-smartphone',
    technologies: [
      { name: 'React Native', icon: 'i-simple-icons-react', level: 75 },
      { name: 'Expo', icon: 'i-simple-icons-expo', level: 70 },
      { name: 'Azure', icon: 'i-simple-icons-microsoftazure', level: 65 },
      { name: 'GitHub', icon: 'i-simple-icons-github', level: 85 },
    ]
  }
]
</script>

<template>
  <UContainer class="py-16">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12 animate__animated animate__fadeInDown">
        <h1 class="text-4xl font-bold mb-4">
          <UIcon name="i-lucide-user" class="text-violet-400" />
          <span class="text-gradient"> Sobre Mí</span>
        </h1>
      </div>

      <!-- Card principal -->
      <div class="glass-card p-8 mb-12 animate__animated animate__fadeInUp">
        <div class="flex flex-col md:flex-row gap-8 items-center">
          <UAvatar 
            src="https://avatars.githubusercontent.com/u/1?v=4" 
            size="3xl"
            class="ring-4 ring-violet-500/30 shrink-0"
          />
          
          <div class="text-center md:text-left flex-1">
            <h2 class="text-2xl font-bold mb-2">{{ aboutData.name }}</h2>
            <p class="text-violet-400 mb-4">{{ aboutData.role }}</p>
            
            <div class="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-400 mb-4">
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-map-pin" />
                {{ aboutData.location }}
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-calendar" />
                {{ aboutData.birth }}
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-phone" />
                {{ aboutData.phone }}
              </span>
            </div>
            
            <p class="text-gray-300 leading-relaxed">{{ aboutData.bio }}</p>

            <div class="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
              <UButton 
                :to="`mailto:${aboutData.email}`"
                icon="i-lucide-mail"
                size="sm"
              >
                Email
              </UButton>
              <UButton 
                to="https://www.linkedin.com/in/julio-cesar-hernández-pedraza-b16684175/"
                target="_blank"
                icon="i-simple-icons-linkedin"
                color="neutral"
                variant="outline"
                size="sm"
              >
                LinkedIn
              </UButton>
              <UButton 
                to="https://wa.me/5356134605"
                target="_blank"
                icon="i-simple-icons-whatsapp"
                color="success"
                variant="outline"
                size="sm"
              >
                WhatsApp
              </UButton>
            </div>
          </div>
        </div>
      </div>

      <!-- Tecnologías por categoría -->
      <div class="grid md:grid-cols-2 gap-6">
        <div 
          v-for="(category, index) in techCategories" 
          :key="category.name"
          class="glass-card p-6 animate__animated animate__fadeInUp"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
            <UIcon :name="category.icon" class="text-violet-400" />
            {{ category.name }}
          </h3>
          
          <div class="space-y-3">
            <div 
              v-for="tech in category.technologies" 
              :key="tech.name"
              class="flex items-center gap-3"
            >
              <UIcon :name="tech.icon" class="text-xl text-violet-400 w-6" />
              <span class="w-28 text-sm">{{ tech.name }}</span>
              <div class="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  class="h-full bg-linear-to-r from-violet-500 to-purple-500 rounded-full"
                  :style="{ width: `${tech.level}%` }"
                />
              </div>
              <span class="text-xs text-gray-400 w-10">{{ tech.level }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Formación destacada -->
      <div class="glass-card p-6 mt-8 animate__animated animate__fadeInUp">
        <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
          <UIcon name="i-lucide-graduation-cap" class="text-violet-400" />
          Formación Académica
        </h3>
        <div class="flex flex-col md:flex-row md:items-center gap-4">
          <div class="flex-1">
            <h4 class="font-semibold">Ingeniero en Telecomunicaciones y Electrónica</h4>
            <p class="text-violet-400 text-sm">Universidad Tecnológica de La Habana José Antonio Echeverría (CUJAE)</p>
            <p class="text-gray-500 text-xs">2014 - 2020</p>
          </div>
          <UButton to="/cv" icon="i-lucide-file-text" variant="outline">
            Ver CV completo
          </UButton>
        </div>
      </div>
    </div>
  </UContainer>
</template>
