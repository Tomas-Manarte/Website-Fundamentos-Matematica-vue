<template>
  <div class="sidebar" :class="{ 'collapsed': !sidebarOpen, 'show': sidebarOpen }">
    <div class="sidebar-header">
      <h6><i class="bi bi-book me-2"></i>Módulos de Aprendizagem</h6>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <div class="nav-section-title">Introdução</div>
        <div class="nav-item">
          <router-link :to="{ name: 'home' }" class="nav-link" :class="{ active: currentSection === 'home' }" @click="navigate('home')">
            <i class="bi bi-house"></i>
            <span>Página Inicial</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'about' }" class="nav-link" :class="{ active: currentSection === 'about' }" @click="navigate('about')">
            <i class="bi bi-info-circle"></i>
            <span>Sobre o Projeto</span>
          </router-link>
        </div>
      </div>
      <!-- 1. Modelação Matemática e Resolução de Problemas -->
      <div class="nav-section">
        <div class="nav-section-title">1. Modelação Matemática</div>
        <div class="nav-item">
          <router-link :to="{ name: 'modeling' }" class="nav-link" :class="{ active: currentSection === 'modeling' }" @click="navigate('modeling')">
            <i class="bi bi-diagram-3-fill"></i>
            <span>Fundamentos de Modelação</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'modeling-simulation-intro' }" class="nav-link" :class="{ active: currentSection === 'modeling-simulation-intro' }" @click="navigate('modeling-simulation-intro')">
            <i class="bi bi-feather"></i>
            <span>Boyds: Introdução</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'modeling-simulation' }" class="nav-link" :class="{ active: currentSection === 'modeling-simulation' }" @click="navigate('modeling-simulation')">
            <i class="bi bi-water"></i>
            <span>Boyds: Simulação</span>
          </router-link>
        </div>
      </div>

      <!-- 2. Lógica Matemática -->
      <div class="nav-section">
        <div class="nav-section-title">2. Lógica Matemática</div>
        <div class="nav-item">
          <router-link :to="{ name: 'logic' }" class="nav-link" :class="{ active: currentSection === 'logic' }" @click="navigate('logic')">
            <i class="bi bi-puzzle"></i>
            <span>Fundamentos de Lógica Boleana</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'logic-simulation' }" class="nav-link" :class="{ active: currentSection === 'logic-simulation' }" @click="navigate('logic-simulation')">
            <i class="bi bi-door-open-fill"></i>
            <span>Monty Hall: Introdução & Simulação</span>
          </router-link>
        </div>
      </div>

      <!-- 3. Relações, Partições e Recorrência -->
      <div class="nav-section">
        <div class="nav-section-title">3. Relações e Recorrência</div>
        <div class="nav-item">
          <router-link :to="{ name: 'relations' }" class="nav-link" :class="{ active: currentSection === 'relations' }" @click="navigate('relations')">
            <i class="bi bi-arrow-left-right"></i>
            <span>Fundamentos de Relações</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'ponto-fixo' }" class="nav-link" :class="{ active: currentSection === 'ponto-fixo' }" @click="navigate('ponto-fixo')">
            <i class="bi bi-bullseye"></i>
            <span>Ponto fixo</span>
          </router-link>
        </div>
      </div>

      <!-- 4. Estruturas Algébricas e Morfismos -->
      <div class="nav-section">
        <div class="nav-section-title">4. Estruturas Algébricas e Morfismos</div>
        <div class="nav-item">
          <router-link :to="{ name: 'algebra' }" class="nav-link" :class="{ active: currentSection === 'algebra' }" @click="navigate('algebra')">
            <i class="bi bi-collection-fill"></i>
            <span>Fundamentos de Álgebra</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'algebra-simulation-intro' }" class="nav-link" :class="{ active: currentSection === 'algebra-simulation-intro' }" @click="navigate('algebra-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'algebra-simulation' }" class="nav-link" :class="{ active: currentSection === 'algebra-simulation' }" @click="navigate('algebra-simulation')">
            <i class="bi bi-graph-up-arrow"></i>
            <span>Simulação</span>
          </router-link>
        </div>
      </div>

      <!-- 5. Congruências e Aritmética Modular -->
      <div class="nav-section">
        <div class="nav-section-title">5. Aritmética Modular</div>
        <div class="nav-item">
          <router-link :to="{ name: 'congruences' }" class="nav-link" :class="{ active: currentSection === 'congruences' }" @click="navigate('congruences')">
            <i class="bi bi-clock-fill"></i>
            <span>Fundamentos de Congruências</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'congruences-simulation-intro' }" class="nav-link" :class="{ active: currentSection === 'congruences-simulation-intro' }" @click="navigate('congruences-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'congruences-simulation' }" class="nav-link" :class="{ active: currentSection === 'congruences-simulation' }" @click="navigate('congruences-simulation')">
            <i class="bi bi-calculator-fill"></i>
            <span>Simulação</span>
          </router-link>
        </div>
      </div>

      <!-- 6. Divisibilidade, Euclides e Primos -->
      <div class="nav-section">
        <div class="nav-section-title">6. Divisibilidade e Primos</div>
        <div class="nav-item">
          <router-link :to="{ name: 'divisibility' }" class="nav-link" :class="{ active: currentSection === 'divisibility' }" @click="navigate('divisibility')">
            <i class="bi bi-123"></i>
            <span>Fundamentos de Divisibilidade</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'divisibility-simulation-intro' }" class="nav-link" :class="{ active: currentSection === 'divisibility-simulation-intro' }" @click="navigate('divisibility-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </router-link>
        </div>
        <div class="nav-item">
          <router-link :to="{ name: 'divisibility-simulation' }" class="nav-link" :class="{ active: currentSection === 'divisibility-simulation' }" @click="navigate('divisibility-simulation')">
            <i class="bi bi-calculator-fill"></i>
            <span>Simulação</span>
          </router-link>
        </div>
      </div>

      <!-- Recursos -->
      <div class="nav-section">
        <div class="nav-section-title">Recursos</div>
        <div class="nav-item">
          <router-link :to="{ name: 'references' }" class="nav-link" :class="{ active: currentSection === 'references' }" @click="navigate('references')">
            <i class="bi bi-journal-bookmark-fill"></i>
            <span>Bibliografia</span>
          </router-link>
        </div>
      </div>
    </nav>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  props: ['sidebarOpen', 'currentSection'],
  emits: ['navigate'],
  methods: {
    navigate(section) {
      this.$emit('navigate', section);
    }
  }
}
</script>

<!-- styles are defined globally in css/sidebar.css -->
