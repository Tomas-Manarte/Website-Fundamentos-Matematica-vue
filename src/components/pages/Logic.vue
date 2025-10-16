<template>
  <div class="topic-section">
    <div class="section-header">
      <div class="section-icon">
        <i class="bi bi-cpu"></i>
      </div>
      <div>
        <h2 class="section-title">Lógica Matemática</h2>
      </div>
    </div>
    <div class="academic-text">
      <p>
        A lógica matemática constitui o fundamento epistemológico de todo o conhecimento matemático, fornecendo os princípios e regras de inferência necessários para a construção rigorosa de teorias matemáticas. Segundo Shoenfield (1967), a lógica matemática pode ser caracterizada como "o estudo dos métodos de raciocínio utilizados na matemática, com particular atenção à precisão e completude das demonstrações".
      </p>
      <div class="reference">
        Shoenfield, J. R. (1967). Mathematical Logic. Reading, MA: Addison-Wesley.
      </div>
      <p>
        Esta disciplina abrange múltiplas dimensões do pensamento matemático, incluindo a lógica proposicional, a lógica de predicados, a teoria dos conjuntos e os fundamentos da computação. Van Dalen (2013) enfatiza que "a lógica matemática não apenas formaliza o raciocínio matemático, mas também revela as estruturas subjacentes do pensamento dedutivo".
      </p>
      <div class="reference">
        Van Dalen, D. (2013). Logic and Structure (5th ed.). London: Springer-Verlag.
      </div>
      <p>
        No contexto computacional contemporâneo, a lógica matemática assume particular relevância na conceção de algoritmos, na verificação formal de sistemas e na inteligência artificial. Mendelson (2015) destaca que "os princípios lógicos fundamentais constituem a base para a programação funcional e a demonstração automática de teoremas".
      </p>
      <div class="reference">
        Mendelson, E. (2015). Mathematical Logic (4th ed.). London: Chapman and Hall/CRC.
      </div>
      <p>
        Neste módulo, exploraremos aplicações práticas da lógica matemática através de sistemas interativos que demonstram como os princípios lógicos podem ser implementados computacionalmente para resolver problemas complexos de forma sistemática e verificável.
      </p>
    </div>
    <div class="simulation-container">
      <h4 class="simulation-title">Competências a Desenvolver</h4>
      <ul class="academic-text">
        <li><strong>Dominar</strong> os fundamentos da lógica proposicional e de predicados</li>
        <li><strong>Aplicar</strong> métodos de demonstração formal em contextos matemáticos</li>
        <li><strong>Compreender</strong> as relações entre lógica e computação</li>
        <li><strong>Desenvolver</strong> competências de raciocínio dedutivo rigoroso</li>
      </ul>
    </div>
    <div class="d-flex justify-content-end mt-4">
      <button class="btn btn-iscte" @click="$emit('navigate', 'logic')">
        Explorar Lógica <i class="bi bi-arrow-right ms-2"></i>
      </button>
    </div>
  </div>
</template>

<script>
import AcademicSection from '../ui/AcademicSection.vue';

export default {
  name: 'Logic',
  components: {
    AcademicSection
  },
  emits: ['navigate']
}
</script>

<style scoped>
/* Adicione estilos específicos da página Logic aqui se necessário */
</style>
