<template>
  <div class="sidebar" :class="{ 'collapsed': !sidebarOpen, 'show': sidebarOpen }">
    <div class="sidebar-header">
      <h6><i class="bi bi-book me-2"></i>Módulos de Aprendizagem</h6>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <div class="nav-section-title">Introdução</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'home' }" @click.prevent="navigate('home')">
            <i class="bi bi-house"></i>
            <span>Página Inicial</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'about' }" @click.prevent="navigate('about')">
            <i class="bi bi-info-circle"></i>
            <span>Sobre o Projeto</span>
          </a>
        </div>
      </div>
      <!-- 1. Modelação Matemática e Resolução de Problemas -->
      <div class="nav-section">
        <div class="nav-section-title">1. Modelação Matemática</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'modeling' }" @click.prevent="navigate('modeling')">
            <i class="bi bi-diagram-3-fill"></i>
            <span>Fundamentos de Modelação</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'modeling-simulation-intro' }" @click.prevent="navigate('modeling-simulation-intro')">
            <i class="bi bi-feather"></i>
            <span>Boyds: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'modeling-simulation' }" @click.prevent="navigate('modeling-simulation')">
            <i class="bi bi-water"></i>
            <span>Boyds: Simulação</span>
          </a>
        </div>
      </div>

      <!-- 2. Lógica Matemática -->
      <div class="nav-section">
        <div class="nav-section-title">2. Lógica Matemática</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'logic' }" @click.prevent="navigate('logic')">
            <i class="bi bi-puzzle"></i>
            <span>Fundamentos de Lógica Boleana</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'logic-simulation-intro' }" @click.prevent="navigate('logic-simulation-intro')">
            <i class="bi bi-door-closed-fill"></i>
            <span>Monty Hall: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'logic-simulation' }" @click.prevent="navigate('logic-simulation')">
            <i class="bi bi-door-open-fill"></i>
            <span>Monty Hall: Simulação</span>
          </a>
        </div>
      </div>

      <!-- 3. Relações, Partições e Recorrência -->
      <div class="nav-section">
        <div class="nav-section-title">3. Relações e Recorrência</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'relations' }" @click.prevent="navigate('relations')">
            <i class="bi bi-arrow-left-right"></i>
            <span>Fundamentos de Relações</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'relations-simulation-intro' }" @click.prevent="navigate('relations-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'relations-simulation' }" @click.prevent="navigate('relations-simulation')">
            <i class="bi bi-diagram-2-fill"></i>
            <span>Simulação</span>
          </a>
        </div>
      </div>

      <!-- 4. Estruturas Algébricas e Morfismos -->
      <div class="nav-section">
        <div class="nav-section-title">4. Estruturas Algébricas</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'algebra' }" @click.prevent="navigate('algebra')">
            <i class="bi bi-collection-fill"></i>
            <span>Fundamentos de Álgebra</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'algebra-simulation-intro' }" @click.prevent="navigate('algebra-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'algebra-simulation' }" @click.prevent="navigate('algebra-simulation')">
            <i class="bi bi-graph-up-arrow"></i>
            <span>Simulação</span>
          </a>
        </div>
      </div>

      <!-- 5. Congruências e Aritmética Modular -->
      <div class="nav-section">
        <div class="nav-section-title">5. Aritmética Modular</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'congruences' }" @click.prevent="navigate('congruences')">
            <i class="bi bi-clock-fill"></i>
            <span>Fundamentos de Congruências</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'congruences-simulation-intro' }" @click.prevent="navigate('congruences-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Monty Hall: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'congruences-simulation' }" @click.prevent="navigate('congruences-simulation')">
            <i class="bi bi-stopwatch-fill"></i>
            <span>Monty Hall: Simulação</span>
          </a>
        </div>
      </div>

      <!-- 6. Divisibilidade, Euclides e Primos -->
      <div class="nav-section">
        <div class="nav-section-title">6. Divisibilidade e Primos</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'divisibility' }" @click.prevent="navigate('divisibility')">
            <i class="bi bi-123"></i>
            <span>Fundamentos de Divisibilidade</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'divisibility-simulation-intro' }" @click.prevent="navigate('divisibility-simulation-intro')">
            <i class="bi bi-lightbulb-fill"></i>
            <span>Simulação: Introdução</span>
          </a>
        </div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'divisibility-simulation' }" @click.prevent="navigate('divisibility-simulation')">
            <i class="bi bi-calculator-fill"></i>
            <span>Simulação</span>
          </a>
        </div>
      </div>

      <!-- Recursos -->
      <div class="nav-section">
        <div class="nav-section-title">Recursos</div>
        <div class="nav-item">
          <a href="#" class="nav-link" :class="{ active: currentSection === 'references' }" @click.prevent="navigate('references')">
            <i class="bi bi-journal-bookmark-fill"></i>
            <span>Bibliografia</span>
          </a>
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
