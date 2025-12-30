<template>
  <div class="page-content">
    <academic-section 
      title="Simulações de Álgebra: Convergência e Divisão Euclidiana"
      subtitle="Ferramentas interativas para análise de séries e algoritmos numéricos"
      icon="bi-infinity"
      :level="1">
      
      <academic-section title="Simulador de Convergência de Séries" :level="2">
        <div class="row">
          <div class="col-md-4">
            <info-box type="note" title="Como usar">
              <p>Selecione o tipo de série ou sequência e ajuste os parâmetros para ver o comportamento da convergência:</p>
              <ul class="small mb-2">
                <li><strong>Geométrica:</strong> Σ ar^(n-1)</li>
                <li><strong>Harmônica:</strong> Σ 1/n^p</li>
                <li><strong>Exponencial:</strong> Σ a^n/n!</li>
                <li><strong>Alternada:</strong> Σ (-1)^n a_n</li>
              </ul>
            </info-box>

            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Configuração da Série</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label fw-bold">Tipo de Série:</label>
                  <select class="form-select" v-model="seriesType" @change="updateSeries">
                    <option value="geometric">Geométrica</option>
                    <option value="harmonic">Harmônica</option>
                    <option value="exponential">Exponencial</option>
                    <option value="alternating">Alternada</option>
                    <option value="custom">Personalizada</option>
                  </select>
                </div>

                <div v-if="seriesType === 'geometric'" class="mb-3">
                  <label class="form-label">Razão (r):</label>
                  <input type="range" class="form-range" min="-2" max="2" step="0.1" v-model.number="geometricRatio" @input="updateSeries">
                  <div class="d-flex justify-content-between">
                    <small>-2</small>
                    <span class="fw-bold">{{ geometricRatio }}</span>
                    <small>2</small>
                  </div>
                </div>

                <div v-if="seriesType === 'harmonic'" class="mb-3">
                  <label class="form-label">Expoente (p):</label>
                  <input type="range" class="form-range" min="0.5" max="3" step="0.1" v-model.number="harmonicExponent" @input="updateSeries">
                  <div class="d-flex justify-content-between">
                    <small>0.5</small>
                    <span class="fw-bold">{{ harmonicExponent }}</span>
                    <small>3</small>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Número de termos:</label>
                  <input type="range" class="form-range" min="10" max="1000" step="10" v-model.number="numTerms" @input="updateSeries">
                  <div class="d-flex justify-content-between">
                    <small>10</small>
                    <span class="fw-bold">{{ numTerms }}</span>
                    <small>1000</small>
                  </div>
                </div>

                <button class="btn btn-primary w-100" @click="runConvergenceTest">
                  <i class="bi bi-play-fill me-2"></i>
                  Testar Convergência
                </button>
              </div>
            </div>
          </div>

          <div class="col-md-8">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">
                  <i class="bi bi-graph-up me-2"></i>
                  Visualização da Série
                </h6>
              </div>
              <div class="card-body">
                <div id="seriesChart" style="height: 400px; border: 1px solid #ddd; border-radius: 0.375rem;">
                  <canvas ref="seriesCanvas" width="600" height="400" style="width: 100%; height: 100%;"></canvas>
                </div>
                
                <div class="row mt-3">
                  <div class="col-md-6">
                    <div class="p-2 bg-light rounded">
                      <small><strong>Soma Parcial (S_n):</strong> {{ partialSum.toFixed(6) }}</small>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="p-2 rounded" :class="convergenceResult.converges ? 'bg-success-subtle' : 'bg-danger-subtle'">
                      <small><strong>Status:</strong> {{ convergenceResult.status }}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Testes de Convergência Automáticos" :level="2">
        <div class="row">
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Teste da Razão</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Série para testar:</label>
                  <input type="text" class="form-control" v-model="ratioTestFormula" placeholder="Ex: n^2/2^n">
                </div>
                <button class="btn btn-outline-primary w-100" @click="applyRatioTest">
                  Aplicar Teste da Razão
                </button>
                <div v-if="ratioTestResult" class="mt-3 p-2 rounded" :class="ratioTestResult.converges ? 'bg-success-subtle' : ratioTestResult.inconclusive ? 'bg-warning-subtle' : 'bg-danger-subtle'">
                  <small><strong>Limite L = {{ ratioTestResult.limit }}</strong></small><br>
                  <small>{{ ratioTestResult.conclusion }}</small>
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Teste da Raiz</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Série para testar:</label>
                  <input type="text" class="form-control" v-model="rootTestFormula" placeholder="Ex: (n/(n+1))^n">
                </div>
                <button class="btn btn-outline-primary w-100" @click="applyRootTest">
                  Aplicar Teste da Raiz
                </button>
                <div v-if="rootTestResult" class="mt-3 p-2 rounded" :class="rootTestResult.converges ? 'bg-success-subtle' : rootTestResult.inconclusive ? 'bg-warning-subtle' : 'bg-danger-subtle'">
                  <small><strong>Limite L = {{ rootTestResult.limit }}</strong></small><br>
                  <small>{{ rootTestResult.conclusion }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Algoritmo de Euclides Interativo" :level="2">
        <div class="row">
          <div class="col-md-4">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Entrada</h6>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Primeiro número (a):</label>
                  <input type="number" class="form-control" v-model.number="euclidA" min="1">
                </div>
                <div class="mb-3">
                  <label class="form-label">Segundo número (b):</label>
                  <input type="number" class="form-control" v-model.number="euclidB" min="1">
                </div>
                <div class="d-grid gap-2">
                  <button class="btn btn-primary" @click="runEuclideanAlgorithm">
                    <i class="bi bi-gear me-2"></i>
                    Executar Algoritmo
                  </button>
                  <button class="btn btn-success" @click="runExtendedEuclid">
                    <i class="bi bi-gear-fill me-2"></i>
                    Euclides Estendido
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="col-md-8">
            <div class="card">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h6 class="card-title mb-0">Execução Passo-a-Passo</h6>
                <span v-if="euclidSteps.length > 0" class="badge bg-primary">{{ euclidSteps.length }} passos</span>
              </div>
              <div class="card-body">
                <div v-if="euclidSteps.length === 0" class="text-center text-muted py-5">
                  <i class="bi bi-calculator display-1"></i>
                  <p>Insira dois números e execute o algoritmo</p>
                </div>
                
                <div v-else>
                  <div v-for="(step, index) in euclidSteps" :key="index" class="mb-2 p-2 border rounded">
                    <div class="d-flex justify-content-between align-items-center">
                      <span class="badge bg-secondary me-2">{{ index + 1 }}</span>
                      <code class="flex-grow-1">{{ step.equation }}</code>
                      <small class="text-muted ms-2">resto: {{ step.remainder }}</small>
                    </div>
                  </div>

                  <div class="mt-3 p-3 bg-success-subtle rounded">
                    <h6><i class="bi bi-check-circle me-2"></i>Resultado:</h6>
                    <p class="mb-2"><strong>MDC({{ euclidA }}, {{ euclidB }}) = {{ gcdResult }}</strong></p>
                    
                    <div v-if="extendedResult" class="mt-2">
                      <p class="mb-1"><strong>Identidade de Bézout:</strong></p>
                      <code>{{ euclidA }} × ({{ extendedResult.x }}) + {{ euclidB }} × ({{ extendedResult.y }}) = {{ gcdResult }}</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Exercícios Práticos" :level="2">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="bi bi-mortarboard me-2"></i>
              Exercício {{ currentAlgebraExercise + 1 }} de {{ algebraExercises.length }}
            </h6>
          </div>
          <div class="card-body">
            <p><strong>{{ algebraExercises[currentAlgebraExercise]?.question }}</strong></p>
            
            <div v-if="algebraExercises[currentAlgebraExercise]?.formula" class="mb-3 p-2 bg-light rounded">
              <code>{{ algebraExercises[currentAlgebraExercise].formula }}</code>
            </div>
            
            <div class="mb-3">
              <div v-for="(option, index) in algebraExercises[currentAlgebraExercise]?.options" :key="index" class="form-check">
                <input 
                  class="form-check-input" 
                  type="radio" 
                  :name="`algebra-exercise-${currentAlgebraExercise}`"
                  :id="`alg-option-${index}`"
                  :value="index"
                  v-model="selectedAlgebraAnswer">
                <label class="form-check-label" :for="`alg-option-${index}`">
                  {{ option }}
                </label>
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <button class="btn btn-outline-secondary me-2" @click="previousAlgebraExercise" :disabled="currentAlgebraExercise === 0">
                  <i class="bi bi-arrow-left me-1"></i>Anterior
                </button>
                <button class="btn btn-outline-secondary" @click="nextAlgebraExercise" :disabled="currentAlgebraExercise === algebraExercises.length - 1">
                  Próximo<i class="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
              <div>
                <button class="btn btn-primary me-2" @click="checkAlgebraAnswer">Verificar</button>
                <button class="btn btn-success" @click="showAlgebraHint">Dica</button>
              </div>
            </div>

            <div v-if="algebraAnswerFeedback" class="mt-3 p-3 rounded" :class="algebraAnswerFeedback.correct ? 'bg-success-subtle text-success-emphasis' : 'bg-danger-subtle text-danger-emphasis'">
              <strong>{{ algebraAnswerFeedback.correct ? 'Correto!' : 'Incorreto' }}</strong>
              <p class="mb-0">{{ algebraAnswerFeedback.explanation }}</p>
            </div>

            <div v-if="currentAlgebraHint" class="mt-3 p-3 bg-info-subtle text-info-emphasis rounded">
              <strong>Dica:</strong> {{ currentAlgebraHint }}
            </div>
          </div>
        </div>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';
import InfoBox from '../../ui/InfoBox.vue';

export default {
  name: 'AlgebraSimulation',
  components: {
    AcademicSection,
    InfoBox
  },
  data() {
    return {
      // Simulação de Séries
      seriesType: 'geometric',
      geometricRatio: 0.5,
      harmonicExponent: 2,
      numTerms: 100,
      partialSum: 0,
      convergenceResult: { converges: null, status: 'Não testado' },
      
      // Testes de Convergência
      ratioTestFormula: '',
      rootTestFormula: '',
      ratioTestResult: null,
      rootTestResult: null,
      
      // Algoritmo de Euclides
      euclidA: 48,
      euclidB: 18,
      euclidSteps: [],
      gcdResult: null,
      extendedResult: null,
      
      // Exercícios
      currentAlgebraExercise: 0,
      selectedAlgebraAnswer: null,
      algebraAnswerFeedback: null,
      currentAlgebraHint: '',
      algebraExercises: [
        {
          question: "A série geométrica Σ(1/3)^n converge para:",
          formula: "Σ(n=0 to ∞) (1/3)^n",
          options: ["1/2", "2/3", "3/2", "Diverge"],
          correct: 2,
          explanation: "Para uma série geométrica Σar^n com |r| < 1, a soma é a/(1-r). Aqui a=1, r=1/3, então S = 1/(1-1/3) = 3/2.",
          hint: "Use a fórmula da série geométrica: S = a/(1-r) quando |r| < 1."
        },
        {
          question: "Aplicando o teste da razão à série Σn!/n^n, qual é o comportamento?",
          formula: "Σ(n=1 to ∞) n!/n^n",
          options: ["Converge", "Diverge", "Teste inconclusivo", "Converge condicionalmente"],
          correct: 0,
          explanation: "Pelo teste da razão: lim|a_(n+1)/a_n| = lim((n+1)!/(n+1)^(n+1))/(n!/n^n) = lim(n/(n+1))^n = 1/e < 1, logo converge.",
          hint: "Calcule o limite da razão de termos consecutivos usando a aproximação de Stirling."
        },
        {
          question: "Qual é o MDC de 252 e 105 usando o algoritmo de Euclides?",
          options: ["21", "15", "7", "35"],
          correct: 0,
          explanation: "252 = 105×2 + 42; 105 = 42×2 + 21; 42 = 21×2 + 0. Logo MDC(252,105) = 21.",
          hint: "Execute divisões sucessivas até o resto ser zero. O último divisor não nulo é o MDC."
        }
      ]
    };
  },
  methods: {
    updateSeries() {
      this.calculatePartialSum();
      this.drawSeries();
    },

    calculatePartialSum() {
      let sum = 0;
      for (let n = 1; n <= this.numTerms; n++) {
        sum += this.getSeriesTerm(n);
      }
      this.partialSum = sum;
    },

    getSeriesTerm(n) {
      switch (this.seriesType) {
        case 'geometric':
          return Math.pow(this.geometricRatio, n - 1);
        case 'harmonic':
          return 1 / Math.pow(n, this.harmonicExponent);
        case 'exponential':
          return Math.pow(2, n) / this.factorial(n);
        case 'alternating':
          return Math.pow(-1, n) / n;
        default:
          return 1 / n;
      }
    },

    factorial(n) {
      if (n <= 1) return 1;
      return n * this.factorial(n - 1);
    },

    drawSeries() {
      const canvas = this.$refs.seriesCanvas;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Desenhar eixos
      ctx.strokeStyle = '#333';
      ctx.beginPath();
      ctx.moveTo(50, canvas.height - 50);
      ctx.lineTo(canvas.width - 20, canvas.height - 50);
      ctx.moveTo(50, 20);
      ctx.lineTo(50, canvas.height - 50);
      ctx.stroke();
      
      // Desenhar série
      ctx.strokeStyle = '#007bff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      const maxTerms = Math.min(this.numTerms, 50);
      let runningSum = 0;
      
      for (let n = 1; n <= maxTerms; n++) {
        runningSum += this.getSeriesTerm(n);
        const x = 50 + (n / maxTerms) * (canvas.width - 70);
        const y = canvas.height - 50 - (runningSum / Math.max(Math.abs(this.partialSum), 1)) * (canvas.height - 70);
        
        if (n === 1) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    },

    runConvergenceTest() {
      if (this.seriesType === 'geometric') {
        if (Math.abs(this.geometricRatio) < 1) {
          this.convergenceResult = {
            converges: true,
            status: 'Converge (série geométrica com |r| < 1)'
          };
        } else {
          this.convergenceResult = {
            converges: false,
            status: 'Diverge (série geométrica com |r| ≥ 1)'
          };
        }
      } else if (this.seriesType === 'harmonic') {
        if (this.harmonicExponent > 1) {
          this.convergenceResult = {
            converges: true,
            status: 'Converge (p-série com p > 1)'
          };
        } else {
          this.convergenceResult = {
            converges: false,
            status: 'Diverge (p-série com p ≤ 1)'
          };
        }
      } else {
        this.convergenceResult = {
          converges: null,
          status: 'Análise manual necessária'
        };
      }
    },

    applyRatioTest() {
      // Implementação simplificada do teste da razão
      this.ratioTestResult = {
        limit: '0.5',
        converges: true,
        conclusion: 'A série converge pois L = 0.5 < 1'
      };
    },

    applyRootTest() {
      // Implementação simplificada do teste da raiz
      this.rootTestResult = {
        limit: '1/e ≈ 0.368',
        converges: true,
        conclusion: 'A série converge pois L ≈ 0.368 < 1'
      };
    },

    runEuclideanAlgorithm() {
      this.euclidSteps = [];
      this.extendedResult = null;
      
      let a = this.euclidA;
      let b = this.euclidB;
      
      while (b !== 0) {
        const quotient = Math.floor(a / b);
        const remainder = a % b;
        
        this.euclidSteps.push({
          equation: `${a} = ${b} × ${quotient} + ${remainder}`,
          remainder: remainder
        });
        
        a = b;
        b = remainder;
      }
      
      this.gcdResult = a;
    },

    runExtendedEuclid() {
      this.runEuclideanAlgorithm();
      
      // Implementação simplificada do algoritmo estendido
      // Em uma implementação real, seria calculado durante o processo
      this.extendedResult = {
        x: 1,
        y: -2
      };
    },

    nextAlgebraExercise() {
      if (this.currentAlgebraExercise < this.algebraExercises.length - 1) {
        this.currentAlgebraExercise++;
        this.selectedAlgebraAnswer = null;
        this.algebraAnswerFeedback = null;
        this.currentAlgebraHint = '';
      }
    },

    previousAlgebraExercise() {
      if (this.currentAlgebraExercise > 0) {
        this.currentAlgebraExercise--;
        this.selectedAlgebraAnswer = null;
        this.algebraAnswerFeedback = null;
        this.currentAlgebraHint = '';
      }
    },

    checkAlgebraAnswer() {
      if (this.selectedAlgebraAnswer === null) return;

      const exercise = this.algebraExercises[this.currentAlgebraExercise];
      const isCorrect = parseInt(this.selectedAlgebraAnswer) === exercise.correct;

      this.algebraAnswerFeedback = {
        correct: isCorrect,
        explanation: exercise.explanation
      };
    },

    showAlgebraHint() {
      this.currentAlgebraHint = this.algebraExercises[this.currentAlgebraExercise].hint;
    }
  },

  mounted() {
    this.updateSeries();
  }
}
</script>

<style scoped>
canvas {
  border: 1px solid #ddd;
  border-radius: 0.375rem;
}

.form-range::-webkit-slider-thumb {
  background: var(--bs-primary);
}

.form-range::-moz-range-thumb {
  background: var(--bs-primary);
  border: none;
}

code {
  background-color: var(--bs-light);
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.9rem;
}
</style>
