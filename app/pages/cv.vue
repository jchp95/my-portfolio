<script setup lang="ts">
// Configuración de la página CV
definePageMeta({
  name: 'cv'
})

// Experiencia laboral
const experience = [
  {
    company: 'OBISOFT – República Dominicana',
    role: 'Desarrollador Web y Aplicaciones Móviles',
    period: 'Enero 2025 - Presente',
    description: 'Sistema de Gestión de Alquileres (Web + App Móvil) y Sistema de Ventas. Stack: .NET 9.0, React Native, Expo, SQL Server, Clean Architecture, JWT.',
    technologies: ['.NET 9.0', 'React Native', 'SQL Server', 'Bootstrap 5', 'REST API']
  },
  {
    company: 'Centro de Investigación del Petróleo (CEINPET) – Cuba',
    role: 'Especialista B en Informática',
    period: 'Diciembre 2024 - Presente',
    description: 'Optimización del Control de Servicios de Fluidos para Perforación de Pozos. Desarrollo con PyQt 6, Dash/Plotly, ML con scikit-learn, NLP con spaCy.',
    technologies: ['Python', 'PyQt 6', 'PostgreSQL', 'Machine Learning', 'NLP']
  },
  {
    company: 'Alpha Electronics – La Habana, Cuba',
    role: 'Jefe de Taller de Electrónica e Informática',
    period: 'Abril 2023 - Marzo 2024',
    description: 'Instalación, reparación y mantenimiento de equipos electrónicos. Gestión de equipo técnico.',
    technologies: ['Hardware', 'Sistemas Operativos', 'Diagnóstico']
  },
  {
    company: 'KBYTES – La Habana, Cuba',
    role: 'Técnico Principal de Taller',
    period: 'Enero 2022 - Marzo 2023',
    description: 'Reparación y mantenimiento de dispositivos electrónicos: celulares, tablets, laptops y computadoras.',
    technologies: ['Hardware', 'Software', 'Mantenimiento']
  },
  {
    company: 'ETECSA – La Habana, Cuba',
    role: 'Operario de Cable B en Redes Telefónicas',
    period: 'Febrero 2015 - Noviembre 2021',
    description: 'Instalación, reparación, montaje y mantenimiento de redes telefónicas. Implementación de proyectos de nuevas redes.',
    technologies: ['Telecomunicaciones', 'Redes', 'Cableado']
  }
]

// Educación
const education = [
  {
    institution: 'Universidad Tecnológica de La Habana José Antonio Echeverría (CUJAE)',
    degree: 'Ingeniero en Telecomunicaciones y Electrónica',
    period: '2014 - 2020',
    thesis: 'Diseño, simulación y construcción de un acoplador direccional de alta linealidad y banda ancha en banda L',
    grade: '3.37'
  },
  {
    institution: 'Instituto Politécnico Osvaldo Herrera',
    degree: 'Técnico Medio en Electrónica',
    period: '2009 - 2013',
    thesis: '',
    grade: ''
  }
]

// Habilidades técnicas
const skills = [
  { name: 'HTML/CSS/JS', icon: 'i-simple-icons-javascript', category: 'frontend' },
  { name: 'React / React Native', icon: 'i-simple-icons-react', category: 'frontend' },
  { name: 'C# / .NET', icon: 'i-simple-icons-dotnet', category: 'backend' },
  { name: 'ASP.NET Core', icon: 'i-simple-icons-dotnet', category: 'backend' },
  { name: 'Python', icon: 'i-simple-icons-python', category: 'backend' },
  { name: 'SQL Server', icon: 'i-simple-icons-microsoftsqlserver', category: 'database' },
  { name: 'MySQL', icon: 'i-simple-icons-mysql', category: 'database' },
  { name: 'SQLite', icon: 'i-simple-icons-sqlite', category: 'database' },
  { name: 'GitHub', icon: 'i-simple-icons-github', category: 'tools' },
  { name: 'Azure', icon: 'i-simple-icons-microsoftazure', category: 'cloud' },
  { name: 'Render', icon: 'i-simple-icons-render', category: 'cloud' },
]
</script>

<template>
  <UContainer class="py-16">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12 animate__animated animate__fadeInDown">
        <h1 class="text-4xl font-bold mb-4">
          <UIcon name="i-lucide-file-text" class="text-violet-400" />
          <span class="text-gradient"> Currículum Vitae</span>
        </h1>
        <p class="text-gray-400 mb-6">Mi trayectoria profesional y formación</p>
        
        <a 
          href="/cv-julio-cesar.pdf" 
          download="CV-Julio-Cesar-Hernandez.pdf"
          class="inline-flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-lg transition-colors"
        >
          <UIcon name="i-lucide-download" />
          Descargar PDF
        </a>
      </div>

      <!-- Info Personal -->
      <div class="glass-card p-6 mb-8 animate__animated animate__fadeInUp">
        <div class="flex flex-col md:flex-row gap-6 items-center">
          <UAvatar 
            src="https://avatars.githubusercontent.com/u/1?v=4" 
            size="3xl"
            class="ring-4 ring-violet-500/30"
          />
          <div class="text-center md:text-left flex-1">
            <h2 class="text-2xl font-bold mb-1">Julio Cesar Hernández Pedraza</h2>
            <p class="text-violet-400 mb-3">Desarrollador Web & Aplicaciones Móviles</p>
            <div class="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-400">
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-map-pin" />
                La Habana, Cuba
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-phone" />
                +53 56134605
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-mail" />
                juliohp1995@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills -->
      <div class="glass-card p-6 mb-8 animate__animated animate__fadeInUp">
        <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
          <UIcon name="i-lucide-code" class="text-violet-400" />
          Conocimientos en Programación
        </h2>
        <div class="flex flex-wrap gap-2">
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
      </div>

      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Experiencia -->
        <div class="glass-card p-6 animate__animated animate__fadeInLeft">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
            <UIcon name="i-lucide-briefcase" class="text-violet-400" />
            Experiencia Laboral
          </h2>
          
          <div class="space-y-6">
            <div 
              v-for="job in experience" 
              :key="job.company"
              class="border-l-2 border-violet-500/50 pl-4"
            >
              <h3 class="font-semibold text-white">{{ job.role }}</h3>
              <p class="text-violet-400 text-sm">{{ job.company }}</p>
              <p class="text-gray-500 text-xs mb-2">{{ job.period }}</p>
              <p class="text-gray-400 text-sm mb-2">{{ job.description }}</p>
              <div class="flex flex-wrap gap-1">
                <UBadge 
                  v-for="tech in job.technologies" 
                  :key="tech"
                  :label="tech"
                  color="neutral"
                  variant="subtle"
                  size="xs"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-8">
          <!-- Educación -->
          <div class="glass-card p-6 animate__animated animate__fadeInRight">
            <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
              <UIcon name="i-lucide-graduation-cap" class="text-violet-400" />
              Educación
            </h2>
            
            <div class="space-y-6">
              <div 
                v-for="edu in education" 
                :key="edu.institution"
                class="border-l-2 border-violet-500/50 pl-4"
              >
                <h3 class="font-semibold text-white">{{ edu.degree }}</h3>
                <p class="text-violet-400 text-sm">{{ edu.institution }}</p>
                <p class="text-gray-500 text-xs mb-1">{{ edu.period }}</p>
                <p v-if="edu.grade" class="text-gray-400 text-xs">Calificación: {{ edu.grade }}</p>
                <p v-if="edu.thesis" class="text-gray-400 text-xs italic mt-1">Tesis: {{ edu.thesis }}</p>
              </div>
            </div>
          </div>

          <!-- Idiomas -->
          <div class="glass-card p-6 animate__animated animate__fadeInRight">
            <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
              <UIcon name="i-lucide-languages" class="text-violet-400" />
              Idiomas
            </h2>
            
            <div class="space-y-3">
              <div class="flex items-center justify-between">
                <span>Español</span>
                <UBadge label="Nativo" color="success" variant="subtle" />
              </div>
              <div class="flex items-center justify-between">
                <span>Inglés</span>
                <UBadge label="A1-A2 (Básico)" color="primary" variant="subtle" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contacto -->
      <div class="glass-card p-6 mt-8 text-center animate__animated animate__fadeInUp">
        <h2 class="text-xl font-bold mb-4">¿Interesado en trabajar juntos?</h2>
        <div class="flex flex-wrap justify-center gap-4">
          <UButton 
            icon="i-lucide-mail"
            to="mailto:juliohp1995@gmail.com"
          >
            Contactar
          </UButton>
          <UButton 
            icon="i-simple-icons-linkedin"
            color="neutral"
            variant="outline"
            to="https://www.linkedin.com/in/julio-cesar-hernández-pedraza-b16684175/"
            target="_blank"
          >
            LinkedIn
          </UButton>
          <UButton 
            icon="i-simple-icons-whatsapp"
            color="success"
            variant="outline"
            to="https://wa.me/5356134605"
            target="_blank"
          >
            WhatsApp
          </UButton>
        </div>
      </div>
    </div>
  </UContainer>
</template>
