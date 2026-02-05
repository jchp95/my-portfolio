<script setup lang="ts">
// Iconos de tecnologías/frameworks
const techIcons = [
  'i-simple-icons-react',
  'i-simple-icons-vuedotjs', 
  'i-simple-icons-nuxtdotjs',
  'i-simple-icons-javascript',
  'i-simple-icons-typescript',
  'i-simple-icons-python',
  'i-simple-icons-dotnet',
  'i-simple-icons-html5',
  'i-simple-icons-css3',
  'i-simple-icons-tailwindcss',
  'i-simple-icons-nodedotjs',
  'i-simple-icons-postgresql',
  'i-simple-icons-mysql',
  'i-simple-icons-git',
  'i-simple-icons-github',
  'i-simple-icons-docker',
  'i-simple-icons-microsoftazure',
  'i-simple-icons-visualstudiocode',
]

// Generar posiciones aleatorias para los iconos
const iconPositions = techIcons.map((icon, index) => ({
  icon,
  id: index,
  left: Math.random() * 90 + 5, // 5% - 95%
  top: Math.random() * 60 + 5,   // 5% - 65% (solo parte superior)
  size: Math.random() * 24 + 32, // 32px - 56px
  delay: Math.random() * 5,      // delay de animación
  duration: Math.random() * 3 + 4, // 4s - 7s
}))

// Posición del mouse para el efecto de luz
const mouseX = ref(0)
const mouseY = ref(0)
const isMouseInView = ref(false)

// Manejar movimiento del mouse
const handleMouseMove = (event: MouseEvent) => {
  mouseX.value = event.clientX
  mouseY.value = event.clientY
  isMouseInView.value = true
}

const handleMouseLeave = () => {
  isMouseInView.value = false
}

// Montar listeners
onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('mouseleave', handleMouseLeave)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mouseleave', handleMouseLeave)
})
</script>

<template>
  <div class="background-container">
    <!-- Fondo negro base -->
    <div class="stars-background" />
    
    <!-- Partículas/estrellas animadas -->
    <div class="particles">
      <div v-for="n in 80" :key="n" class="particle" />
    </div>
    
    <!-- Efecto de luz que sigue el mouse -->
    <div 
      v-if="isMouseInView"
      class="mouse-light"
      :style="{
        left: `${mouseX}px`,
        top: `${mouseY}px`,
      }"
    />
    
    <!-- Iconos de tecnologías flotando -->
    <div class="tech-icons-container">
      <div
        v-for="item in iconPositions"
        :key="item.id"
        class="floating-icon"
        :style="{
          left: `${item.left}%`,
          top: `${item.top}%`,
          fontSize: `${item.size}px`,
          animationDelay: `${item.delay}s`,
          animationDuration: `${item.duration}s`,
        }"
      >
        <UIcon :name="item.icon" />
      </div>
      
      <!-- Gradiente que difumina los iconos de arriba a abajo -->
      <div class="icon-fade-overlay" />
    </div>
  </div>
</template>

<style scoped>
.background-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

/* Fondo negro con gradiente sutil */
.stars-background {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(ellipse at 20% 20%, rgba(88, 28, 135, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
    linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #000000 100%);
}

/* Partículas/estrellas */
.particles {
  position: absolute;
  inset: 0;
}

.particle {
  position: absolute;
  width: 2px;
  height: 2px;
  background: white;
  border-radius: 50%;
  opacity: 0;
  animation: twinkle var(--duration, 4s) infinite ease-in-out;
}

/* Generar posiciones aleatorias para partículas */
.particle:nth-child(1) { left: 5%; top: 10%; --duration: 3s; animation-delay: 0s; }
.particle:nth-child(2) { left: 15%; top: 25%; --duration: 4s; animation-delay: 0.5s; }
.particle:nth-child(3) { left: 25%; top: 5%; --duration: 3.5s; animation-delay: 1s; }
.particle:nth-child(4) { left: 35%; top: 40%; --duration: 5s; animation-delay: 1.5s; }
.particle:nth-child(5) { left: 45%; top: 15%; --duration: 4s; animation-delay: 2s; }
.particle:nth-child(6) { left: 55%; top: 35%; --duration: 3s; animation-delay: 0.3s; }
.particle:nth-child(7) { left: 65%; top: 8%; --duration: 4.5s; animation-delay: 0.8s; }
.particle:nth-child(8) { left: 75%; top: 45%; --duration: 3.5s; animation-delay: 1.2s; }
.particle:nth-child(9) { left: 85%; top: 20%; --duration: 4s; animation-delay: 1.8s; }
.particle:nth-child(10) { left: 95%; top: 30%; --duration: 5s; animation-delay: 2.3s; }
.particle:nth-child(11) { left: 10%; top: 55%; --duration: 3.5s; animation-delay: 0.2s; }
.particle:nth-child(12) { left: 20%; top: 70%; --duration: 4s; animation-delay: 0.7s; }
.particle:nth-child(13) { left: 30%; top: 60%; --duration: 3s; animation-delay: 1.1s; }
.particle:nth-child(14) { left: 40%; top: 75%; --duration: 4.5s; animation-delay: 1.6s; }
.particle:nth-child(15) { left: 50%; top: 50%; --duration: 3.5s; animation-delay: 2.1s; }
.particle:nth-child(16) { left: 60%; top: 65%; --duration: 4s; animation-delay: 0.4s; }
.particle:nth-child(17) { left: 70%; top: 80%; --duration: 3s; animation-delay: 0.9s; }
.particle:nth-child(18) { left: 80%; top: 55%; --duration: 4.5s; animation-delay: 1.4s; }
.particle:nth-child(19) { left: 90%; top: 70%; --duration: 3.5s; animation-delay: 1.9s; }
.particle:nth-child(20) { left: 3%; top: 85%; --duration: 4s; animation-delay: 2.4s; }
.particle:nth-child(21) { left: 12%; top: 38%; --duration: 3.2s; animation-delay: 0.1s; }
.particle:nth-child(22) { left: 22%; top: 92%; --duration: 4.2s; animation-delay: 0.6s; }
.particle:nth-child(23) { left: 32%; top: 18%; --duration: 3.8s; animation-delay: 1.3s; }
.particle:nth-child(24) { left: 42%; top: 88%; --duration: 4.8s; animation-delay: 1.7s; }
.particle:nth-child(25) { left: 52%; top: 28%; --duration: 3.3s; animation-delay: 2.2s; }
.particle:nth-child(26) { left: 62%; top: 95%; --duration: 4.3s; animation-delay: 0.25s; }
.particle:nth-child(27) { left: 72%; top: 12%; --duration: 3.7s; animation-delay: 0.75s; }
.particle:nth-child(28) { left: 82%; top: 68%; --duration: 4.7s; animation-delay: 1.25s; }
.particle:nth-child(29) { left: 92%; top: 42%; --duration: 3.4s; animation-delay: 1.75s; }
.particle:nth-child(30) { left: 7%; top: 62%; --duration: 4.4s; animation-delay: 2.25s; }
.particle:nth-child(31) { left: 17%; top: 48%; --duration: 3.6s; animation-delay: 0.15s; }
.particle:nth-child(32) { left: 27%; top: 82%; --duration: 4.6s; animation-delay: 0.65s; }
.particle:nth-child(33) { left: 37%; top: 22%; --duration: 3.1s; animation-delay: 1.15s; }
.particle:nth-child(34) { left: 47%; top: 58%; --duration: 4.1s; animation-delay: 1.65s; }
.particle:nth-child(35) { left: 57%; top: 78%; --duration: 3.9s; animation-delay: 2.15s; }
.particle:nth-child(36) { left: 67%; top: 32%; --duration: 4.9s; animation-delay: 0.35s; }
.particle:nth-child(37) { left: 77%; top: 88%; --duration: 3.15s; animation-delay: 0.85s; }
.particle:nth-child(38) { left: 87%; top: 15%; --duration: 4.15s; animation-delay: 1.35s; }
.particle:nth-child(39) { left: 97%; top: 52%; --duration: 3.85s; animation-delay: 1.85s; }
.particle:nth-child(40) { left: 2%; top: 35%; --duration: 4.85s; animation-delay: 2.35s; }
.particle:nth-child(41) { left: 8%; top: 78%; --duration: 3.25s; animation-delay: 0.05s; }
.particle:nth-child(42) { left: 18%; top: 12%; --duration: 4.25s; animation-delay: 0.55s; }
.particle:nth-child(43) { left: 28%; top: 45%; --duration: 3.45s; animation-delay: 1.05s; }
.particle:nth-child(44) { left: 38%; top: 68%; --duration: 4.45s; animation-delay: 1.55s; }
.particle:nth-child(45) { left: 48%; top: 92%; --duration: 3.55s; animation-delay: 2.05s; }
.particle:nth-child(46) { left: 58%; top: 8%; --duration: 4.55s; animation-delay: 0.45s; }
.particle:nth-child(47) { left: 68%; top: 55%; --duration: 3.65s; animation-delay: 0.95s; }
.particle:nth-child(48) { left: 78%; top: 38%; --duration: 4.65s; animation-delay: 1.45s; }
.particle:nth-child(49) { left: 88%; top: 82%; --duration: 3.75s; animation-delay: 1.95s; }
.particle:nth-child(50) { left: 98%; top: 18%; --duration: 4.75s; animation-delay: 2.45s; }
.particle:nth-child(51) { left: 4%; top: 52%; --duration: 3.05s; animation-delay: 0.12s; }
.particle:nth-child(52) { left: 14%; top: 88%; --duration: 4.05s; animation-delay: 0.62s; }
.particle:nth-child(53) { left: 24%; top: 32%; --duration: 3.95s; animation-delay: 1.12s; }
.particle:nth-child(54) { left: 34%; top: 8%; --duration: 4.95s; animation-delay: 1.62s; }
.particle:nth-child(55) { left: 44%; top: 42%; --duration: 3.35s; animation-delay: 2.12s; }
.particle:nth-child(56) { left: 54%; top: 72%; --duration: 4.35s; animation-delay: 0.32s; }
.particle:nth-child(57) { left: 64%; top: 25%; --duration: 3.42s; animation-delay: 0.82s; }
.particle:nth-child(58) { left: 74%; top: 62%; --duration: 4.42s; animation-delay: 1.32s; }
.particle:nth-child(59) { left: 84%; top: 95%; --duration: 3.52s; animation-delay: 1.82s; }
.particle:nth-child(60) { left: 94%; top: 5%; --duration: 4.52s; animation-delay: 2.32s; }
.particle:nth-child(61) { left: 6%; top: 22%; --duration: 3.62s; animation-delay: 0.08s; }
.particle:nth-child(62) { left: 16%; top: 58%; --duration: 4.62s; animation-delay: 0.58s; }
.particle:nth-child(63) { left: 26%; top: 75%; --duration: 3.72s; animation-delay: 1.08s; }
.particle:nth-child(64) { left: 36%; top: 98%; --duration: 4.72s; animation-delay: 1.58s; }
.particle:nth-child(65) { left: 46%; top: 35%; --duration: 3.82s; animation-delay: 2.08s; }
.particle:nth-child(66) { left: 56%; top: 85%; --duration: 4.82s; animation-delay: 0.28s; }
.particle:nth-child(67) { left: 66%; top: 48%; --duration: 3.92s; animation-delay: 0.78s; }
.particle:nth-child(68) { left: 76%; top: 2%; --duration: 4.92s; animation-delay: 1.28s; }
.particle:nth-child(69) { left: 86%; top: 45%; --duration: 3.12s; animation-delay: 1.78s; }
.particle:nth-child(70) { left: 96%; top: 78%; --duration: 4.12s; animation-delay: 2.28s; }
.particle:nth-child(71) { left: 11%; top: 3%; --duration: 3.22s; animation-delay: 0.18s; }
.particle:nth-child(72) { left: 21%; top: 52%; --duration: 4.22s; animation-delay: 0.68s; }
.particle:nth-child(73) { left: 31%; top: 85%; --duration: 3.32s; animation-delay: 1.18s; }
.particle:nth-child(74) { left: 41%; top: 28%; --duration: 4.32s; animation-delay: 1.68s; }
.particle:nth-child(75) { left: 51%; top: 65%; --duration: 3.48s; animation-delay: 2.18s; }
.particle:nth-child(76) { left: 61%; top: 12%; --duration: 4.48s; animation-delay: 0.38s; }
.particle:nth-child(77) { left: 71%; top: 72%; --duration: 3.58s; animation-delay: 0.88s; }
.particle:nth-child(78) { left: 81%; top: 28%; --duration: 4.58s; animation-delay: 1.38s; }
.particle:nth-child(79) { left: 91%; top: 58%; --duration: 3.68s; animation-delay: 1.88s; }
.particle:nth-child(80) { left: 1%; top: 92%; --duration: 4.68s; animation-delay: 2.38s; }

@keyframes twinkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.5);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.2);
    box-shadow: 0 0 6px 2px rgba(255, 255, 255, 0.6);
  }
}

/* Luz circular que sigue el mouse */
.mouse-light {
  position: fixed;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.15) 0%,
    rgba(139, 92, 246, 0.08) 25%,
    rgba(139, 92, 246, 0.03) 50%,
    transparent 70%
  );
  transition: opacity 0.3s ease;
  z-index: 1;
}

/* Contenedor de iconos */
.tech-icons-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

/* Iconos flotantes */
.floating-icon {
  position: absolute;
  color: rgba(139, 92, 246, 0.25);
  animation: float ease-in-out infinite;
  transition: color 0.3s ease, text-shadow 0.3s ease;
  filter: blur(0.5px);
}

.floating-icon:hover {
  color: rgba(139, 92, 246, 0.6);
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
  filter: blur(0px);
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  25% {
    transform: translateY(-10px) rotate(3deg);
  }
  50% {
    transform: translateY(-5px) rotate(-2deg);
  }
  75% {
    transform: translateY(-15px) rotate(2deg);
  }
}

/* Gradiente que difumina los iconos de arriba hacia abajo */
.icon-fade-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 20%,
    rgba(0, 0, 0, 0.3) 40%,
    rgba(0, 0, 0, 0.6) 60%,
    rgba(0, 0, 0, 0.85) 80%,
    #000000 100%
  );
  pointer-events: none;
}
</style>
