<template>
  <div class="page-content">
    <academic-section title="Simulação — Algoritmo de Euclides" icon="bi-diagram-2" :level="1">

      <academic-section title="Objetivo da simulação" :level="2">
        <p>
          Esta simulação mostra, passo a passo, como o algoritmo de Euclides calcula o
          <strong>MDC(a,b)</strong> repetindo divisões do tipo <strong>a = b·q + r</strong>
          até o resto <strong>r</strong> ser 0.
        </p>

        <info-box type="info" title="Como usar">
          <ul class="mb-0">
            <li>Clique em <strong>STEP</strong> (no painel da simulação) para avançar um passo.</li>
            <li>Clique em <strong>RESET</strong> para reiniciar o exemplo.</li>
            <li>Observe o quociente <strong>q</strong>, o resto <strong>r</strong> e o histórico das divisões.</li>
          </ul>
        </info-box>

        <info-box type="note" title="Ligação matemática">
          <p class="mb-0">
            Se <code class="math-highlight">a = bq + r</code>, então
            <code class="math-highlight">MDC(a,b) = MDC(b,r)</code>.
          </p>
        </info-box>

        <info-box type="note" title="Nota sobre os valores">
          <p class="mb-0">
            Nesta versão, a simulação começa com um exemplo fixo (<strong>a = 252</strong> e <strong>b = 105</strong>)
            para tornar o processo mais fácil de acompanhar.
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Simulação interativa" :level="2">
        <div class="card p-3">
          <div class="sim-area">
            <P5Component sketchSrc="euclides" />
          </div>
        </div>
      </academic-section>

      <academic-section title="Conclusão" :level="2">
        <p>
          O algoritmo termina quando o resto é 0. O último valor não nulo é o MDC.
          Este método é rápido e está na base de muitos procedimentos em teoria dos números.
        </p>
      </academic-section>

      <div class="mt-3">
        <router-link :to="{ name: 'divisibility' }" class="btn btn-outline-secondary">
          Voltar ao tema
        </router-link>
      </div>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
import P5Component from '../../p5/P5Component.vue'

export default {
  name: 'PrimosSimulacao',
  components: { AcademicSection, InfoBox, P5Component }
}
</script>

<style scoped>
.sim-area{
  min-height: 420px;
  display: flex;
  align-items: flex-start; /* ensure the canvas sits at the top, not vertically centered */
  justify-content: center;
  overflow: visible; /* allow canvas to expand if needed */
}
.math-highlight {
  color: var(--bs-primary);
  font-weight: 600;
}

/* Local rules to ensure the sketch's canvas scales visually without affecting others */
.sim-area .p5-container {
  width: 100%;
  height: auto !important;
  display: block;
}

.sim-area .p5-container canvas {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 0 auto;
}
</style>
