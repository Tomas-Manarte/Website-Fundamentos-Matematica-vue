<template>
  <div class="page-content">
    <academic-section title="Álgebra" icon="bi-diagram-3" :level="1">
      <!-- Conteúdo da página de Álgebra -->
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';

export default {
  name: 'Algebra',
  components: {
    AcademicSection
  }
}
</script>

<style scoped>
/* Adicione estilos específicos da página Algebra aqui se necessário */
</style>
