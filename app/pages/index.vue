<script setup lang="ts">
// Configuración de la página de inicio
definePageMeta({
  name: 'inicio'
})

// Mis habilidades principales
const skills = [
  { name: 'React / React Native', icon: 'i-simple-icons-react' },
  { name: 'C# / .NET', icon: 'i-simple-icons-dotnet' },
  { name: 'Python', icon: 'i-simple-icons-python' },
  { name: 'SQL Server', icon: 'i-simple-icons-microsoftsqlserver' },
  { name: 'JavaScript', icon: 'i-simple-icons-javascript' },
]
</script>

<template>
  <UContainer class="py-16">
    <!-- Hero Section -->
    <section class="text-center py-20">
      <div class="glass-card p-12 max-w-3xl mx-auto animate__animated animate__fadeInUp">
        <UAvatar 
          src="https://avatars.githubusercontent.com/u/1?v=4" 
          size="3xl"
          class="mx-auto mb-6 ring-4 ring-violet-500/30 glow"
        />
        
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          <span class="text-gradient">¡Hola! Soy Julio Cesar</span>
        </h1>
        
        <p class="text-xl text-gray-400 mb-2">
          Desarrollador Web & Aplicaciones Móviles
        </p>
        <p class="text-lg text-gray-500 mb-8">
          Ingeniero en Telecomunicaciones y Electrónica
        </p>

        <!-- Badges de skills -->
        <div class="flex flex-wrap justify-center gap-2 mb-8">
          <UBadge 
            v-for="skill in skills" 
            :key="skill.name"
            :label="skill.name"
            :icon="skill.icon"
            color="primary"
            variant="subtle"
            size="lg"
          />
        </div>

        <!-- Botones de acción -->
        <div class="flex flex-wrap justify-center gap-4">
          <UButton 
            to="/repositorios"
            icon="i-lucide-folder-git-2"
            size="lg"
          >
            Ver Proyectos
          </UButton>
          
          <UButton 
            to="/cv"
            icon="i-lucide-file-text"
            color="neutral"
            variant="outline"
            size="lg"
          >
            Ver CV
          </UButton>

          <UButton 
            to="mailto:juliohp1995@gmail.com"
            icon="i-lucide-mail"
            color="neutral"
            variant="ghost"
            size="lg"
          >
            Contactar
          </UButton>
        </div>
      </div>
    </section>

    <!-- Sección de características -->
    <section class="py-16">
      <h2 class="text-2xl font-bold text-center mb-12 text-gradient">¿Qué hago?</h2>
      
      <div class="grid md:grid-cols-3 gap-6">
        <div class="glass-card p-6 text-center animate__animated animate__fadeInUp">
          <UIcon name="i-lucide-layout" class="text-4xl text-violet-400 mb-4" />
          <h3 class="text-lg font-semibold mb-2">Frontend</h3>
          <p class="text-gray-400 text-sm">Interfaces modernas con React, Vue.js, HTML5, CSS3 y JavaScript</p>
        </div>
        
        <div class="glass-card p-6 text-center animate__animated animate__fadeInUp" style="animation-delay: 0.1s">
          <UIcon name="i-lucide-server" class="text-4xl text-violet-400 mb-4" />
          <h3 class="text-lg font-semibold mb-2">Backend</h3>
          <p class="text-gray-400 text-sm">APIs RESTful con .NET, ASP.NET Core y Python</p>
        </div>
        
        <div class="glass-card p-6 text-center animate__animated animate__fadeInUp" style="animation-delay: 0.2s">
          <UIcon name="i-lucide-database" class="text-4xl text-violet-400 mb-4" />
          <h3 class="text-lg font-semibold mb-2">Bases de Datos</h3>
          <p class="text-gray-400 text-sm">SQL Server, MySQL, PostgreSQL y SQLite</p>
        </div>
      </div>
    </section>

    <!-- Sobre mí breve -->
    <section class="py-8">
      <div class="glass-card p-8 max-w-4xl mx-auto animate__animated animate__fadeInUp">
        <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
          <UIcon name="i-lucide-user" class="text-violet-400" />
          Sobre Mí
        </h2>
        <p class="text-gray-300 leading-relaxed">
          Soy una persona proactiva, dinámica y orientada a resultados, con una marcada capacidad 
          para asumir nuevos retos y adaptarme a entornos cambiantes. Disfruto trabajar en equipo, 
          fomentar relaciones laborales sólidas y generar valor a través de la colaboración.
        </p>
        <div class="mt-4">
          <UButton to="/sobre-mi" variant="link" icon="i-lucide-arrow-right" trailing>
            Conocer más
          </UButton>
        </div>
      </div>
    </section>
  </UContainer>
</template>