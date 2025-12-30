<template>
  <div class="page-content">
    <academic-section title="Relações — versão movida" icon="bi-diagram-3" :level="1">
      <p>O conteúdo desta página foi movido para <strong>/components/pages/3_Relations/RelationsSimulation.vue</strong>.</p>
      <router-link to="/relations-simulation" class="btn btn-primary">Ir para Simulação de Relações</router-link>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';

export default {
  name: 'RelationsSimulationMoved',
  components: { AcademicSection }
}
</script>

<style scoped>
.page-content p { margin-bottom: .5rem; }
</style>