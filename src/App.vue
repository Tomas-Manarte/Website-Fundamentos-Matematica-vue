<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Navbar from './components/layout/Navbar.vue'
import Sidebar from './components/layout/Sidebar.vue'
import Footer from './components/layout/Footer.vue'

const router = useRouter()
const route = useRoute()
const sidebarOpen = ref(true)
const isMobile = ref(false)

// Detectar se é mobile
function checkMobile() {
  isMobile.value = window.innerWidth <= 768
  if (!isMobile.value) {
    sidebarOpen.value = true // Desktop: sidebar sempre aberta
  } else {
    sidebarOpen.value = false // Mobile: sidebar fechada por padrão
  }
}

function handleResize() {
  checkMobile()
}

function toggleSidebar() {
  if (isMobile.value) {
    sidebarOpen.value = !sidebarOpen.value
  }
  // Em desktop, não faz nada (sidebar sempre visível)
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

function handleNavigate(section) {
  const map = {
    home: '/',
    about: '/about',
    // 1. Modelação Matemática
    modeling: '/modeling',
    'modeling-simulation-intro': '/modeling-simulation-intro',
    'modeling-simulation': '/modeling-simulation',
    // 2. Lógica Matemática
    logic: '/logic',
    'logic-simulation-intro': '/logic-simulation-intro',
    'logic-simulation': '/logic-simulation',
    // 3. Relações, Partições e Recorrência
    relations: '/relations',
    'relations-simulation-intro': '/relations-simulation-intro',
    'relations-simulation': '/relations-simulation',
    // 4. Estruturas Algébricas e Morfismos
    algebra: '/algebra',
    'algebra-simulation-intro': '/algebra-simulation-intro',
    'algebra-simulation': '/algebra-simulation',
    // 5. Congruências e Aritmética Modular
    congruences: '/congruences-modular-arithmetic',
    'congruences-simulation-intro': '/congruences-simulation-intro',
    'congruences-simulation': '/congruences-simulation',
    // 6. Divisibilidade, Euclides e Primos
    divisibility: '/divisibility-euclid-primes',
    'divisibility-simulation-intro': '/divisibility-simulation-intro',
    'divisibility-simulation': '/divisibility-simulation',
    // Recursos
    references: '/references'
  }
  router.push(map[section] || '/')
  
  // Fechar sidebar em mobile após navegação
  if (isMobile.value) {
    sidebarOpen.value = false
  }
}

// Highlight active item in Sidebar
const currentSection = computed(() => {
  // route.name already matches most sidebar keys
  return (route.name && String(route.name)) || 'home'
})
</script>

<template>
  <div class="app-layout d-flex flex-column min-vh-100">
    <Navbar @toggle-sidebar="toggleSidebar" />
    <!-- Fixed Sidebar (independente do grid) -->
    <Sidebar :sidebarOpen="sidebarOpen" :currentSection="currentSection" @navigate="handleNavigate" />
    <!-- Mobile backdrop when sidebar is open -->
    <div v-if="sidebarOpen && isMobile" class="sidebar-backdrop" :class="{ show: sidebarOpen }" @click="sidebarOpen = false"></div>
    <!-- Main content spans full width; side spacing handled by CSS vars -->
    <main class="main-content" :class="{ expanded: !sidebarOpen && !isMobile }">
      <div class="container-fluid">
        <router-view />
      </div>
    </main>
    <Footer :sidebarOpen="sidebarOpen" />
  </div>
</template>

<style>
</style>
