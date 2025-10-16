<template>
  <div class="page-content">
    <academic-section 
      title="Simulações Interativas de Lógica Proposicional"
      subtitle="Exploração prática de operadores lógicos e tabelas de verdade"
      icon="bi-cpu"
      :level="1">
      
      <academic-section title="Construtor de Tabelas de Verdade" :level="2">
        <info-box type="note" title="Como usar">
          <p>Insira uma expressão lógica usando as variáveis p, q, r e os operadores:</p>
          <ul class="mb-2">
            <li><strong>¬</strong> ou <strong>~</strong> para negação</li>
            <li><strong>∧</strong> ou <strong>&</strong> para conjunção (E)</li>
            <li><strong>∨</strong> ou <strong>|</strong> para disjunção (OU)</li>
            <li><strong>→</strong> ou <strong>></strong> para implicação</li>
            <li><strong>↔</strong> ou <strong>=</strong> para equivalência</li>
          </ul>
          <p class="small text-muted">Exemplo: (p ∧ q) → r</p>
        </info-box>

        <div class="row mb-4">
          <div class="col-md-8">
            <div class="mb-3">
              <label for="logicFormula" class="form-label fw-bold">Expressão Lógica:</label>
              <input 
                type="text" 
                class="form-control" 
                id="logicFormula"
                v-model="currentFormula"
                placeholder="Exemplo: (p ∧ q) → r"
                @input="updateTruthTable">
            </div>
          </div>
          <div class="col-md-4">
            <label class="form-label fw-bold">Variáveis:</label>
            <div class="btn-group w-100" role="group">
              <input type="checkbox" class="btn-check" id="var-p" v-model="variables.p" @change="updateTruthTable">
              <label class="btn btn-outline-primary" for="var-p">p</label>
              
              <input type="checkbox" class="btn-check" id="var-q" v-model="variables.q" @change="updateTruthTable">
              <label class="btn btn-outline-primary" for="var-q">q</label>
              
              <input type="checkbox" class="btn-check" id="var-r" v-model="variables.r" @change="updateTruthTable">
              <label class="btn btn-outline-primary" for="var-r">r</label>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="bi bi-table me-2"></i>
              Tabela de Verdade: {{ currentFormula || 'Insira uma expressão' }}
            </h6>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table class="table table-striped table-hover">
                <thead class="table-primary">
                  <tr>
                    <th v-for="variable in activeVariables" :key="variable">{{ variable }}</th>
                    <th class="text-center bg-primary text-white">{{ currentFormula || 'Resultado' }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, index) in truthTable" :key="index">
                    <td v-for="variable in activeVariables" :key="variable" class="text-center">
                      <span :class="{'text-success fw-bold': row[variable], 'text-danger': !row[variable]}">
                        {{ row[variable] ? 'V' : 'F' }}
                      </span>
                    </td>
                    <td class="text-center">
                      <span :class="{'text-success fw-bold': row.result, 'text-danger': !row.result}">
                        {{ row.result !== null ? (row.result ? 'V' : 'F') : '—' }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-if="formulaAnalysis" class="mt-3">
              <small class="text-muted">
                <strong>Análise:</strong> {{ formulaAnalysis }}
              </small>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Equivalências e Leis Lógicas" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Leis de De Morgan</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label small">Primeira Lei:</label>
                  <div class="d-flex align-items-center">
                    <code class="me-2">¬(p ∧ q)</code>
                    <span class="me-2">≡</span>
                    <code>¬p ∨ ¬q</code>
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label small">Segunda Lei:</label>
                  <div class="d-flex align-items-center">
                    <code class="me-2">¬(p ∨ q)</code>
                    <span class="me-2">≡</span>
                    <code>¬p ∧ ¬q</code>
                  </div>
                </div>
                <button class="btn btn-sm btn-outline-primary" @click="testDeMorgan">
                  Testar Equivalência
                </button>
              </div>
            </div>
          </div>

          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Leis Distributivas</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label small">Distributividade de ∧:</label>
                  <div class="d-flex align-items-center">
                    <code class="me-2">p ∧ (q ∨ r)</code>
                    <span class="me-2">≡</span>
                    <code>(p ∧ q) ∨ (p ∧ r)</code>
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label small">Distributividade de ∨:</label>
                  <div class="d-flex align-items-center">
                    <code class="me-2">p ∨ (q ∧ r)</code>
                    <span class="me-2">≡</span>
                    <code>(p ∨ q) ∧ (p ∨ r)</code>
                  </div>
                </div>
                <button class="btn btn-sm btn-outline-primary" @click="testDistributive">
                  Testar Equivalência
                </button>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Formas Normais" :level="2">
        <div class="row">
          <div class="col-md-6">
            <info-box type="definition" title="Forma Normal Disjuntiva (FND)">
              <p>Uma fórmula está em FND se é uma disjunção de conjunções de literais.</p>
              <p><strong>Exemplo:</strong> (p ∧ ¬q) ∨ (¬p ∧ q)</p>
              <div class="mt-2">
                <input 
                  type="text" 
                  class="form-control form-control-sm" 
                  v-model="fndFormula"
                  placeholder="Insira uma fórmula para converter">
                <button class="btn btn-sm btn-primary mt-2" @click="convertToFND">
                  Converter para FND
                </button>
              </div>
              <div v-if="fndResult" class="mt-2 p-2 bg-light rounded">
                <small><strong>FND:</strong> {{ fndResult }}</small>
              </div>
            </info-box>
          </div>
          <div class="col-md-6">
            <info-box type="definition" title="Forma Normal Conjuntiva (FNC)">
              <p>Uma fórmula está em FNC se é uma conjunção de disjunções de literais.</p>
              <p><strong>Exemplo:</strong> (p ∨ ¬q) ∧ (¬p ∨ q)</p>
              <div class="mt-2">
                <input 
                  type="text" 
                  class="form-control form-control-sm" 
                  v-model="fncFormula"
                  placeholder="Insira uma fórmula para converter">
                <button class="btn btn-sm btn-primary mt-2" @click="convertToFNC">
                  Converter para FNC
                </button>
              </div>
              <div v-if="fncResult" class="mt-2 p-2 bg-light rounded">
                <small><strong>FNC:</strong> {{ fncResult }}</small>
              </div>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section title="Exercícios Interativos" :level="2">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="bi bi-question-circle me-2"></i>
              Exercício {{ currentExercise + 1 }} de {{ exercises.length }}
            </h6>
          </div>
          <div class="card-body">
            <p><strong>Pergunta:</strong> {{ exercises[currentExercise]?.question }}</p>
            
            <div class="mb-3">
              <div v-for="(option, index) in exercises[currentExercise]?.options" :key="index" class="form-check">
                <input 
                  class="form-check-input" 
                  type="radio" 
                  :name="`exercise-${currentExercise}`"
                  :id="`option-${index}`"
                  :value="index"
                  v-model="selectedAnswer">
                <label class="form-check-label" :for="`option-${index}`">
                  {{ option }}
                </label>
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <button class="btn btn-outline-secondary me-2" @click="previousExercise" :disabled="currentExercise === 0">
                  <i class="bi bi-arrow-left me-1"></i>Anterior
                </button>
                <button class="btn btn-outline-secondary" @click="nextExercise" :disabled="currentExercise === exercises.length - 1">
                  Próximo<i class="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
              <div>
                <button class="btn btn-primary me-2" @click="checkAnswer">Verificar</button>
                <button class="btn btn-success" @click="showHint">Dica</button>
              </div>
            </div>

            <div v-if="answerFeedback" class="mt-3 p-3 rounded" :class="answerFeedback.correct ? 'bg-success-subtle text-success-emphasis' : 'bg-danger-subtle text-danger-emphasis'">
              <strong>{{ answerFeedback.correct ? 'Correto!' : 'Incorreto' }}</strong>
              <p class="mb-0">{{ answerFeedback.explanation }}</p>
            </div>

            <div v-if="currentHint" class="mt-3 p-3 bg-info-subtle text-info-emphasis rounded">
              <strong>Dica:</strong> {{ currentHint }}
            </div>
          </div>
        </div>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../ui/AcademicSection.vue';
import InfoBox from '../ui/InfoBox.vue';

export default {
  name: 'LogicSimulation',
  components: {
    AcademicSection,
    InfoBox
  },
  data() {
    return {
      currentFormula: '',
      variables: {
        p: true,
        q: true,
        r: false
      },
      truthTable: [],
      formulaAnalysis: '',
      fndFormula: '',
      fncFormula: '',
      fndResult: '',
      fncResult: '',
      currentExercise: 0,
      selectedAnswer: null,
      answerFeedback: null,
      currentHint: '',
      exercises: [
        {
          question: "Qual é o valor de verdade de (p ∧ q) quando p = V e q = F?",
          options: ["Verdadeiro", "Falso", "Indeterminado"],
          correct: 1,
          explanation: "A conjunção (p ∧ q) é verdadeira apenas quando ambos p e q são verdadeiros. Como q = F, o resultado é falso.",
          hint: "Lembre-se: a conjunção requer que AMBAS as proposições sejam verdadeiras."
        },
        {
          question: "A fórmula ¬(p ∨ q) é equivalente a:",
          options: ["¬p ∧ ¬q", "¬p ∨ ¬q", "p ∧ q"],
          correct: 0,
          explanation: "Pela segunda lei de De Morgan, ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
          hint: "Aplique as leis de De Morgan para negar uma disjunção."
        },
        {
          question: "Quando é que a implicação p → q é falsa?",
          options: ["Quando p = F e q = F", "Quando p = V e q = F", "Quando p = F e q = V"],
          correct: 1,
          explanation: "A implicação p → q é falsa apenas quando o antecedente (p) é verdadeiro e o consequente (q) é falso.",
          hint: "Uma implicação só 'falha' quando a premissa é verdadeira mas a conclusão é falsa."
        }
      ]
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
        // Substitui símbolos lógicos por operadores JavaScript
        let jsFormula = formula
          .replace(/¬|~/g, '!')
          .replace(/∧|&/g, '&&')
          .replace(/∨|\|/g, '||')
          .replace(/→|>/g, '=>')
          .replace(/↔|=/g, '===');

        // Substitui variáveis pelos valores
        Object.keys(values).forEach(variable => {
          if (variable !== 'result') {
            jsFormula = jsFormula.replace(new RegExp(`\\b${variable}\\b`, 'g'), values[variable]);
          }
        });

        // Trata implicação manualmente
        jsFormula = jsFormula.replace(/(\w+|true|false)\s*=>\s*(\w+|true|false)/g, '(!$1 || $2)');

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

    convertToFND() {
      // Implementação simplificada - em uma aplicação real, seria mais complexa
      this.fndResult = `Conversão de "${this.fndFormula}" para FND (implementação simplificada)`;
    },

    convertToFNC() {
      // Implementação simplificada - em uma aplicação real, seria mais complexa
      this.fncResult = `Conversão de "${this.fncFormula}" para FNC (implementação simplificada)`;
    },

    nextExercise() {
      if (this.currentExercise < this.exercises.length - 1) {
        this.currentExercise++;
        this.selectedAnswer = null;
        this.answerFeedback = null;
        this.currentHint = '';
      }
    },

    previousExercise() {
      if (this.currentExercise > 0) {
        this.currentExercise--;
        this.selectedAnswer = null;
        this.answerFeedback = null;
        this.currentHint = '';
      }
    },

    checkAnswer() {
      if (this.selectedAnswer === null) return;

      const exercise = this.exercises[this.currentExercise];
      const isCorrect = parseInt(this.selectedAnswer) === exercise.correct;

      this.answerFeedback = {
        correct: isCorrect,
        explanation: exercise.explanation
      };
    },

    showHint() {
      this.currentHint = this.exercises[this.currentExercise].hint;
    }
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
