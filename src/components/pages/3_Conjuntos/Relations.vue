<template>
  <div class="page-content">
    <academic-section title="Relações (moved)" icon="bi-diagram-3" :level="1">
      <p>Esta página foi movida para <strong>/components/pages/3_Relations/Relations.vue</strong>.</p>
      <p>Use o link abaixo para abrir a versão actualizada:</p>
      <router-link to="/relations" class="btn btn-primary">Ir para Relações</router-link>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';

export default {
  name: 'RelationsMoved',
  components: { AcademicSection }
}
</script>

<style scoped>
.page-content p { margin-bottom: .5rem; }
</style>
