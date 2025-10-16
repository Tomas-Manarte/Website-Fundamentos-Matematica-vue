<template>
  <div class="page-content">
    <academic-section title="Bibliografia" subtitle="Referências e leituras recomendadas" :level="1">
      <p>Lista de referências e recursos será adicionada aqui.</p>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../ui/AcademicSection.vue'
export default {
  name: 'References',
  components: { AcademicSection }
}
</script>
