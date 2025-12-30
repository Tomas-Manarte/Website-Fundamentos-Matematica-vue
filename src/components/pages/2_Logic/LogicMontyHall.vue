<template>
  <div class="page-content">
    <academic-section 
      title="Simulações Interativas de Lógica Proposicional"
      subtitle="Exploração prática de operadores lógicos e tabelas de verdade"
      icon="bi-cpu"
      :level="1">
      
      

      <academic-section 
        title="Regra 1: Separação (Evitar Colisões)"
        :level="3"
        section-number="1"
        :numbered="true">
        
        <p>A primeira regra é intuitiva: <strong>"Evitar colisão com os vizinhos"</strong>. Cada peixe deve evitar colidir com outros peixes próximos, aplicando uma força repulsiva inversamente proporcional à distância ao quadrado.</p>
        
        <formula-box
          title="Força de Separação"
          formula="S_i = \{j \neq i: \|\mathbf{x}_j - \mathbf{x}_i\| < r_s\} \\ \mathbf{f}_i^{\text{sep}} = k_s \sum_{j \in S_i} \frac{\mathbf{x}_i - \mathbf{x}_j}{\|\mathbf{x}_i - \mathbf{x}_j\|^2 + \varepsilon}"
          description="Define primeiro o conjunto de vizinhos próximos dentro do raio de separação, depois calcula a força repulsiva com ganho k_s."
          :variables="[
            { symbol: 'S_i', description: 'Conjunto de vizinhos próximos (dentro do raio r_s)' },
            { symbol: 'r_s', description: 'Raio de separação (≈ 25 pixels)' },
            { symbol: 'k_s', description: 'Ganho de separação (intensidade da repulsão)' },
            { symbol: 'x_i - x_j', description: 'Vetor que aponta de j para i (direção de fuga)' },
            { symbol: '||x_i - x_j||²', description: 'Distância ao quadrado (força mais intensa quando muito perto)' },
            { symbol: 'ε', description: 'Constante pequena (≈ 0.01) para evitar divisão por zero' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>

        <!-- Simulação: Separação (colision avoidance) -->
        <info-box type="simulation" title="Simulação Interativa: Separação" 
                  style="background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%); border: 1px solid rgba(66, 133, 244, 0.2);">
          <p>Nesta simulação, cada peixe aplica forças de separação para evitar colisões com vizinhos próximos. A força é inversamente proporcional à distância, sendo mais intensa quando os peixes estão muito perto.</p>
          
          <div class="row mb-4">
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Características Observáveis:</h6>
              <ul class="mb-0">
                <li>Peixes <strong>afastam-se</strong> quando muito próximos</li>
                <li>Força <strong>mais intensa</strong> a distâncias menores</li>
                <li>Previne <strong>sobreposições</strong> e colisões</li>
                <li>Peixes <strong>espalham-se</strong> uniformemente no espaço</li>
              </ul>
            </div>
          </div>

          <!-- Simulação e Controlos -->
          <div class="simulation-complete-container">
            <div class="d-flex flex-column flex-xl-row gap-3 simulation-layout">
              <div class="flex-grow-1">
                <div class="border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%); border-color: rgba(66, 133, 244, 0.3);">
                  <p5-component 
                    ref="separationSketch"
                    sketch-src="fishSeparation2">
                  </p5-component>
                </div>
              </div>
              <div class="simulation-controls-sidebar">
                <div class="card h-100" style="min-height: 400px;">
                  <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
                    <h6 class="mb-0 small"><i class="bi bi-sliders"></i> Controlos Globais</h6>
                  </div>
                  <div class="card-body d-flex flex-column p-3">
                    <!-- Parar/Iniciar -->
                    <div class="mb-3">
                      <button class="btn btn-sm w-100" 
                              :class="simulationRunning ? 'btn-warning' : 'btn-success'"
                              @click="toggleSimulation">
                        <i :class="simulationRunning ? 'bi bi-pause-fill' : 'bi bi-play-fill'"></i>
                        {{ simulationRunning ? 'Parar' : 'Iniciar' }}
                      </button>
                    </div>

                    <!-- Reiniciar -->
                    <div class="mb-3">
                      <button class="btn btn-iscte btn-sm w-100" @click="resetAllSimulations">
                        <i class="bi bi-arrow-clockwise"></i> Reiniciar
                      </button>
                    </div>

                    <!-- Número de Peixes -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Número de Peixes: <span class="badge" style="background: var(--iscte-blue);">{{ fishCount }}</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="10" 
                             max="100" 
                             v-model="fishCount"
                             @input="updateAllFishCount">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>10</span>
                        <span>100</span>
                      </div>
                    </div>

                    <!-- Velocidade -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Velocidade Máxima: <span class="badge" style="background: var(--iscte-light-blue);">{{ fishSpeed }}x</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="0.5" 
                             max="5" 
                             step="0.5"
                             v-model="fishSpeed"
                             @input="updateAllFishSpeed">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>0.5x</span>
                        <span>5x</span>
                      </div>
                    </div>

                    <!-- Mostrar Raios de Percepção -->
                    <div class="mb-3">
                      <div class="form-check">
                        <input class="form-check-input" 
                               type="checkbox" 
                               id="showPerceptionRadius"
                               v-model="showPerceptionRadius"
                               @change="togglePerceptionRadius">
                        <label class="form-check-label small" for="showPerceptionRadius">
                          <i class="bi bi-eye text-primary"></i> Mostrar Raios de Percepção
                        </label>
                      </div>
                      <div class="form-check">
                        <input class="form-check-input" 
                               type="checkbox" 
                               id="showRepulsionRadius"
                               v-model="showRepulsionRadius"
                               @change="toggleRepulsionRadius">
                        <label class="form-check-label small" for="showRepulsionRadius">
                          <i class="bi bi-eye text-danger"></i> Mostrar Raios de Repulsão
                        </label>
                      </div>
                    </div>

                    <!-- Controle do Raio de Repulsão -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Raio de Repulsão: <span class="badge" style="background: var(--iscte-light-blue);">{{ Math.round(repulsionRadiusMultiplier * 100) }}%</span>
                      </label>
                      <div class="d-flex align-items-center">
                        <span class="small me-2">25%</span>
                        <input type="range" 
                               class="form-range flex-grow-1" 
                               min="0.25" max="1.0" step="0.05"
                               v-model="repulsionRadiusMultiplier"
                               @input="updateRepulsionRadius">
                        <span class="small ms-2">100%</span>
                      </div>
                    </div>

                    <!-- Info expandida -->
                    <div class="mt-auto">
                      <div class="alert alert-info small">
                        <h6 class="alert-heading text-dark">Como funciona:</h6>
                        <p class="mb-2">• <span class="text-danger">Repulsão (vermelho)</span>: Raio onde ativa separação</p>
                        <p class="mb-2">• Força inversamente proporcional à distância²</p>
                        <p class="mb-0">• Ajuste o raio de repulsão para diferentes comportamentos</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </info-box>
      </academic-section>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';
import InfoBox from '../../ui/InfoBox.vue';

export default {
  name: 'LogicMontyHall',
  components: {
    AcademicSection,
    InfoBox
  },
  data() {
    return {
      currentFormula: '',
      variables: {
        p: true,
        q: true
      },
      truthTable: [],
      formulaAnalysis: '',
      fndFormula: '',
      fncFormula: '',

    };
  },
  computed: {
    activeVariables() {
      return Object.keys(this.variables).filter(v => this.variables[v]).sort();
    }
  },
  methods: {
    updateTruthTable() {
      const vars = this.activeVariables;
      if (vars.length === 0) {
        this.truthTable = [];
        return;
      }

      const rows = Math.pow(2, vars.length);
      this.truthTable = [];

      for (let i = 0; i < rows; i++) {
        const row = {};
        vars.forEach((variable, index) => {
          row[variable] = Boolean((i >> (vars.length - 1 - index)) & 1);
        });
        
        row.result = this.evaluateFormula(this.currentFormula, row);
        this.truthTable.push(row);
      }

      this.analyzeFormula();
    },

    evaluateFormula(formula, values) {
      if (!formula) return null;

      try {
        // Normalize tokens: support ! & | > = xor nxor using placeholders
        let jsFormula = formula
          .replace(/¬|~/g, '!')
          .replace(/\bxor\b/gi, '__XOR__')
          .replace(/\bnxor\b/gi, '__NXOR__')
          .replace(/∧|&/g, '&&')
          .replace(/∨|\|/g, '||')
          .replace(/→|>/g, '__IMPL__')
          .replace(/↔|=/g, '__EQUIV__');

        // Substitui variáveis pelos valores
        Object.keys(values).forEach(variable => {
          if (variable !== 'result') {
            jsFormula = jsFormula.replace(new RegExp(`\\b${variable}\\b`, 'g'), values[variable]);
          }
        });

        // Converte implicação para forma lógica: (!p || q)
        // Converte placeholders em expressões JS seguras (suporta parêntesis)
        jsFormula = jsFormula.replace(/(\([^()]*\)|\w+)\s*__IMPL__\s*(\([^()]*\)|\w+)/g, '(!$1 || $2)');
        jsFormula = jsFormula.replace(/(\w+)\s*__XOR__\s*(\w+)/gi, '($1 !== $2)');
        jsFormula = jsFormula.replace(/(\w+)\s*__NXOR__\s*(\w+)/gi, '($1 === $2)');
        jsFormula = jsFormula.replace(/(\w+)\s*__EQUIV__\s*(\w+)/g, '($1 === $2)');

        return eval(jsFormula);
      } catch (error) {
        return null;
      }
    },

    analyzeFormula() {
      const results = this.truthTable.map(row => row.result).filter(r => r !== null);
      if (results.length === 0) return;

      const trueCount = results.filter(r => r).length;
      const totalCount = results.length;

      if (trueCount === totalCount) {
        this.formulaAnalysis = 'Tautologia (sempre verdadeira)';
      } else if (trueCount === 0) {
        this.formulaAnalysis = 'Contradição (sempre falsa)';
      } else {
        this.formulaAnalysis = `Contingência (${trueCount}/${totalCount} casos verdadeiros)`;
      }
    },

    testDeMorgan() {
      this.currentFormula = '¬(p ∧ q)';
      this.variables = { p: true, q: true, r: false };
      this.updateTruthTable();
      
      setTimeout(() => {
        this.currentFormula = '¬p ∨ ¬q';
        this.updateTruthTable();
      }, 2000);
    },

    testDistributive() {
      this.currentFormula = 'p ∧ (q ∨ r)';
      this.variables = { p: true, q: true, r: true };
      this.updateTruthTable();
      
      setTimeout(() => {
        this.currentFormula = '(p ∧ q) ∨ (p ∧ r)';
        this.updateTruthTable();
      }, 2000);
    },

  },

  mounted() {
    // Inicializa com um exemplo
    this.currentFormula = 'p ∧ q';
    this.updateTruthTable();
  }
}
</script>

<style scoped>
.form-check-input:checked {
  background-color: var(--bs-primary);
  border-color: var(--bs-primary);
}

.table th {
  position: sticky;
  top: 0;
  z-index: 10;
}

code {
  background-color: var(--bs-light);
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.9rem;
}
</style>
