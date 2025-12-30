<template>
  <div class="page-content">
    <academic-section 
      title="Simulações Interativas de Relações"
      subtitle="Análise visual de propriedades e tipos de relações binárias"
      icon="bi-diagram-3"
      :level="1">
      
      <academic-section title="Construtor de Relações" :level="2">
        <div class="row">
          <div class="col-md-6">
            <info-box type="note" title="Como criar relações">
              <p>Defina conjuntos A e B e depois especifique os pares ordenados da relação:</p>
              <ul class="mb-2">
                <li><strong>Conjuntos:</strong> Elementos separados por vírgulas</li>
                <li><strong>Pares:</strong> Use formato (a,b) para cada par</li>
                <li><strong>Análise:</strong> As propriedades são calculadas automaticamente</li>
              </ul>
            </info-box>

            <div class="mb-3">
              <label for="setA" class="form-label fw-bold">Conjunto A:</label>
              <input 
                type="text" 
                class="form-control" 
                id="setA"
                v-model="setAInput"
                placeholder="1, 2, 3, 4"
                @input="updateSets">
            </div>

            <div class="mb-3">
              <label for="setB" class="form-label fw-bold">Conjunto B:</label>
              <input 
                type="text" 
                class="form-control" 
                id="setB"
                v-model="setBInput"
                placeholder="a, b, c, d"
                @input="updateSets">
            </div>

            <div class="mb-3">
              <label for="relation" class="form-label fw-bold">Relação R (pares ordenados):</label>
              <textarea 
                class="form-control" 
                id="relation"
                v-model="relationInput"
                rows="3"
                placeholder="(1,a), (2,b), (3,a), (4,c)"
                @input="updateRelation"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold">Exemplos pré-definidos:</label>
              <div class="d-grid gap-2">
                <button class="btn btn-outline-secondary btn-sm" @click="loadExample('identity')">
                  Relação de Identidade
                </button>
                <button class="btn btn-outline-secondary btn-sm" @click="loadExample('order')">
                  Relação de Ordem (≤)
                </button>
                <button class="btn btn-outline-secondary btn-sm" @click="loadExample('equivalence')">
                  Relação de Equivalência
                </button>
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">
                  <i class="bi bi-graph-up me-2"></i>
                  Representação Visual
                </h6>
              </div>
              <div class="card-body text-center">
                <div id="relationGraph" style="min-height: 300px; border: 1px solid #ddd; border-radius: 0.375rem;">
                  <svg width="100%" height="300" viewBox="0 0 400 300">
                    <!-- Conjunto A -->
                    <g v-if="setA.length > 0">
                      <text x="80" y="30" text-anchor="middle" class="fw-bold">Conjunto A</text>
                      <ellipse cx="80" cy="150" rx="60" ry="100" fill="lightblue" opacity="0.3" stroke="blue" stroke-width="2"/>
                      <circle 
                        v-for="(element, index) in setA" 
                        :key="`a-${index}`"
                        :cx="80" 
                        :cy="80 + index * 30" 
                        r="15" 
                        fill="lightblue" 
                        stroke="blue" 
                        stroke-width="2"/>
                      <text 
                        v-for="(element, index) in setA" 
                        :key="`a-text-${index}`"
                        :x="80" 
                        :y="87 + index * 30" 
                        text-anchor="middle" 
                        class="small fw-bold">{{ element }}</text>
                    </g>

                    <!-- Conjunto B -->
                    <g v-if="setB.length > 0">
                      <text x="320" y="30" text-anchor="middle" class="fw-bold">Conjunto B</text>
                      <ellipse cx="320" cy="150" rx="60" ry="100" fill="lightgreen" opacity="0.3" stroke="green" stroke-width="2"/>
                      <circle 
                        v-for="(element, index) in setB" 
                        :key="`b-${index}`"
                        :cx="320" 
                        :cy="80 + index * 30" 
                        r="15" 
                        fill="lightgreen" 
                        stroke="green" 
                        stroke-width="2"/>
                      <text 
                        v-for="(element, index) in setB" 
                        :key="`b-text-${index}`"
                        :x="320" 
                        :y="87 + index * 30" 
                        text-anchor="middle" 
                        class="small fw-bold">{{ element }}</text>
                    </g>

                    <!-- Relações (setas) -->
                    <g v-for="(pair, index) in validPairs" :key="`rel-${index}`">
                      <line 
                        :x1="95" 
                        :y1="80 + getIndexInSet(pair[0], setA) * 30" 
                        :x2="305" 
                        :y2="80 + getIndexInSet(pair[1], setB) * 30" 
                        stroke="red" 
                        stroke-width="2" 
                        marker-end="url(#arrowhead)"/>
                    </g>

                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="red"/>
                      </marker>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Análise de Propriedades" :level="2">
        <div class="row">
          <div class="col-md-3 mb-3">
            <div class="card" :class="properties.reflexive ? 'border-success' : 'border-danger'">
              <div class="card-body text-center">
                <i :class="properties.reflexive ? 'bi bi-check-circle-fill text-success' : 'bi bi-x-circle-fill text-danger'" style="font-size: 2rem;"></i>
                <h6 class="card-title mt-2">Reflexiva</h6>
                <p class="card-text small">{{ properties.reflexive ? 'Sim' : 'Não' }}</p>
                <small class="text-muted">∀a ∈ A: aRa</small>
              </div>
            </div>
          </div>

          <div class="col-md-3 mb-3">
            <div class="card" :class="properties.symmetric ? 'border-success' : 'border-danger'">
              <div class="card-body text-center">
                <i :class="properties.symmetric ? 'bi bi-check-circle-fill text-success' : 'bi bi-x-circle-fill text-danger'" style="font-size: 2rem;"></i>
                <h6 class="card-title mt-2">Simétrica</h6>
                <p class="card-text small">{{ properties.symmetric ? 'Sim' : 'Não' }}</p>
                <small class="text-muted">aRb → bRa</small>
              </div>
            </div>
          </div>

          <div class="col-md-3 mb-3">
            <div class="card" :class="properties.transitive ? 'border-success' : 'border-danger'">
              <div class="card-body text-center">
                <i :class="properties.transitive ? 'bi bi-check-circle-fill text-success' : 'bi bi-x-circle-fill text-danger'" style="font-size: 2rem;"></i>
                <h6 class="card-title mt-2">Transitiva</h6>
                <p class="card-text small">{{ properties.transitive ? 'Sim' : 'Não' }}</p>
                <small class="text-muted">aRb ∧ bRc → aRc</small>
              </div>
            </div>
          </div>

          <div class="col-md-3 mb-3">
            <div class="card" :class="properties.antisymmetric ? 'border-success' : 'border-danger'">
              <div class="card-body text-center">
                <i :class="properties.antisymmetric ? 'bi bi-check-circle-fill text-success' : 'bi bi-x-circle-fill text-danger'" style="font-size: 2rem;"></i>
                <h6 class="card-title mt-2">Antissimétrica</h6>
                <p class="card-text small">{{ properties.antisymmetric ? 'Sim' : 'Não' }}</p>
                <small class="text-muted">aRb ∧ bRa → a=b</small>
              </div>
            </div>
          </div>
        </div>

        <div class="row mt-3">
          <div class="col-md-6">
            <info-box :type="relationType.type" :title="relationType.title">
              <p>{{ relationType.description }}</p>
              <ul v-if="relationType.examples">
                <li v-for="example in relationType.examples" :key="example">{{ example }}</li>
              </ul>
            </info-box>
          </div>
          <div class="col-md-6">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Matriz da Relação</h6>
              </div>
              <div class="card-body">
                <div class="table-responsive">
                  <table class="table table-sm table-bordered">
                    <thead>
                      <tr>
                        <th></th>
                        <th v-for="b in setB" :key="`header-${b}`" class="text-center">{{ b }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="a in setA" :key="`row-${a}`">
                        <th>{{ a }}</th>
                        <td v-for="b in setB" :key="`cell-${a}-${b}`" class="text-center">
                          <span :class="isRelated(a, b) ? 'text-success fw-bold' : 'text-muted'">
                            {{ isRelated(a, b) ? '1' : '0' }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Operações com Relações" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Relação Inversa (R⁻¹)</h6>
              </div>
              <div class="card-body">
                <p class="small">A relação inversa contém os pares (b,a) para cada (a,b) em R:</p>
                <div class="bg-light p-2 rounded">
                  <code>R⁻¹ = {{ getInverseRelation() }}</code>
                </div>
                <button class="btn btn-sm btn-outline-primary mt-2" @click="applyInverse">
                  Aplicar R⁻¹
                </button>
              </div>
            </div>
          </div>

          <div class="col-md-6 mb-4">
            <div class="card">
              <div class="card-header">
                <h6 class="card-title mb-0">Fecho Transitivo (R⁺)</h6>
              </div>
              <div class="card-body">
                <p class="small">A menor relação transitiva que contém R:</p>
                <div class="bg-light p-2 rounded">
                  <code>R⁺ = {{ getTransitiveClosure() }}</code>
                </div>
                <button class="btn btn-sm btn-outline-primary mt-2" @click="applyTransitiveClosure">
                  Aplicar R⁺
                </button>
              </div>
            </div>
          </div>
        </div>
      </academic-section>

      <academic-section title="Exercícios Práticos" :level="2">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">
              <i class="bi bi-puzzle me-2"></i>
              Exercício {{ currentExercise + 1 }} de {{ relationExercises.length }}
            </h6>
          </div>
          <div class="card-body">
            <p><strong>{{ relationExercises[currentExercise]?.question }}</strong></p>
            
            <div v-if="relationExercises[currentExercise]?.relation" class="mb-3 p-2 bg-light rounded">
              <small><strong>Relação:</strong> R = {{ relationExercises[currentExercise].relation }}</small><br>
              <small><strong>Conjunto:</strong> A = {{ relationExercises[currentExercise].set }}</small>
            </div>
            
            <div class="mb-3">
              <div v-for="(option, index) in relationExercises[currentExercise]?.options" :key="index" class="form-check">
                <input 
                  class="form-check-input" 
                  type="radio" 
                  :name="`relation-exercise-${currentExercise}`"
                  :id="`rel-option-${index}`"
                  :value="index"
                  v-model="selectedRelationAnswer">
                <label class="form-check-label" :for="`rel-option-${index}`">
                  {{ option }}
                </label>
              </div>
            </div>

            <div class="d-flex justify-content-between align-items-center">
              <div>
                <button class="btn btn-outline-secondary me-2" @click="previousRelationExercise" :disabled="currentExercise === 0">
                  <i class="bi bi-arrow-left me-1"></i>Anterior
                </button>
                <button class="btn btn-outline-secondary" @click="nextRelationExercise" :disabled="currentExercise === relationExercises.length - 1">
                  Próximo<i class="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
              <div>
                <button class="btn btn-primary me-2" @click="checkRelationAnswer">Verificar</button>
                <button class="btn btn-success" @click="showRelationHint">Dica</button>
              </div>
            </div>

            <div v-if="relationAnswerFeedback" class="mt-3 p-3 rounded" :class="relationAnswerFeedback.correct ? 'bg-success-subtle text-success-emphasis' : 'bg-danger-subtle text-danger-emphasis'">
              <strong>{{ relationAnswerFeedback.correct ? 'Correto!' : 'Incorreto' }}</strong>
              <p class="mb-0">{{ relationAnswerFeedback.explanation }}</p>
            </div>

            <div v-if="currentRelationHint" class="mt-3 p-3 bg-info-subtle text-info-emphasis rounded">
              <strong>Dica:</strong> {{ currentRelationHint }}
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
  name: 'RelationsSimulation',
  components: {
    AcademicSection,
    InfoBox
  },
  data() {
    return {
      setAInput: '1, 2, 3',
      setBInput: '1, 2, 3',
      relationInput: '(1,1), (2,2), (3,3), (1,2), (2,3), (1,3)',
      setA: [],
      setB: [],
      validPairs: [],
      properties: {
        reflexive: false,
        symmetric: false,
        transitive: false,
        antisymmetric: false
      },
      currentExercise: 0,
      selectedRelationAnswer: null,
      relationAnswerFeedback: null,
      currentRelationHint: '',
      relationExercises: [
        {
          question: "Considere a relação R = {(1,1), (2,2), (3,3)} no conjunto A = {1,2,3}. Esta relação é:",
          relation: "{(1,1), (2,2), (3,3)}",
          set: "{1,2,3}",
          options: ["Apenas reflexiva", "Reflexiva e simétrica", "Reflexiva, simétrica e transitiva", "Nenhuma das anteriores"],
          correct: 2,
          explanation: "Esta é a relação de igualdade, que é reflexiva (todos os elementos se relacionam consigo mesmos), simétrica (se a=b então b=a) e transitiva (se a=b e b=c então a=c).",
          hint: "Verifique cada propriedade: todos os elementos estão relacionados consigo mesmos?"
        },
        {
          question: "A relação R = {(1,2), (2,1), (2,3), (3,2)} em A = {1,2,3} é:",
          relation: "{(1,2), (2,1), (2,3), (3,2)}",
          set: "{1,2,3}",
          options: ["Reflexiva", "Simétrica", "Transitiva", "Antissimétrica"],
          correct: 1,
          explanation: "A relação é simétrica porque para cada par (a,b) existe o par (b,a): (1,2) e (2,1), (2,3) e (3,2).",
          hint: "Para cada par (a,b) na relação, existe o par (b,a)?"
        },
        {
          question: "Quantas relações diferentes podem ser definidas entre os conjuntos A = {1,2} e B = {a,b}?",
          relation: "A×B = {(1,a), (1,b), (2,a), (2,b)}",
          set: "A = {1,2}, B = {a,b}",
          options: ["4", "8", "16", "32"],
          correct: 2,
          explanation: "Uma relação é um subconjunto do produto cartesiano A×B. Como |A×B| = 4, existem 2⁴ = 16 subconjuntos possíveis, logo 16 relações diferentes.",
          hint: "Uma relação é um subconjunto de A×B. Quantos subconjuntos tem um conjunto com 4 elementos?"
        }
      ]
    };
  },
  computed: {
    relationType() {
      const { reflexive, symmetric, transitive, antisymmetric } = this.properties;
      
      if (reflexive && symmetric && transitive) {
        return {
          type: 'success',
          title: 'Relação de Equivalência',
          description: 'Esta relação partilha o conjunto em classes de equivalência.',
          examples: ['Igualdade (=)', 'Congruência módulo n', 'Semelhança geométrica']
        };
      } else if (reflexive && antisymmetric && transitive) {
        return {
          type: 'info',
          title: 'Ordem Parcial',
          description: 'Esta relação define uma ordenação parcial no conjunto.',
          examples: ['Menor ou igual (≤)', 'Divisibilidade', 'Inclusão de conjuntos (⊆)']
        };
      } else if (symmetric && transitive) {
        return {
          type: 'warning',
          title: 'Relação Simétrica e Transitiva',
          description: 'Quase uma equivalência, falta apenas a reflexividade.'
        };
      } else {
        return {
          type: 'note',
          title: 'Relação Geral',
          description: 'Esta relação não se enquadra nos tipos especiais mais comuns.'
        };
      }
    }
  },
  methods: {
    updateSets() {
      this.setA = this.parseSet(this.setAInput);
      this.setB = this.parseSet(this.setBInput);
      this.updateRelation();
    },

    parseSet(input) {
      return input.split(',').map(item => item.trim()).filter(item => item.length > 0);
    },

    updateRelation() {
      this.validPairs = this.parseRelation(this.relationInput);
      this.analyzeProperties();
    },

    parseRelation(input) {
      const pairs = [];
      const regex = /\(([^,]+),([^)]+)\)/g;
      let match;
      
      while ((match = regex.exec(input)) !== null) {
        const a = match[1].trim();
        const b = match[2].trim();
        pairs.push([a, b]);
      }
      
      return pairs;
    },

    analyzeProperties() {
      this.properties.reflexive = this.isReflexive();
      this.properties.symmetric = this.isSymmetric();
      this.properties.transitive = this.isTransitive();
      this.properties.antisymmetric = this.isAntisymmetric();
    },

    isReflexive() {
      // Para uma relação em A×A (assumindo A = B para simplicidade)
      if (JSON.stringify(this.setA.sort()) !== JSON.stringify(this.setB.sort())) {
        return false; // Não é reflexiva se A ≠ B
      }
      
      return this.setA.every(element => 
        this.validPairs.some(pair => pair[0] === element && pair[1] === element)
      );
    },

    isSymmetric() {
      return this.validPairs.every(pair => 
        this.validPairs.some(otherPair => 
          otherPair[0] === pair[1] && otherPair[1] === pair[0]
        )
      );
    },

    isTransitive() {
      for (let pair1 of this.validPairs) {
        for (let pair2 of this.validPairs) {
          if (pair1[1] === pair2[0]) {
            // Se aRb e bRc, então deve existir aRc
            const hasTransitive = this.validPairs.some(pair3 => 
              pair3[0] === pair1[0] && pair3[1] === pair2[1]
            );
            if (!hasTransitive) {
              return false;
            }
          }
        }
      }
      return true;
    },

    isAntisymmetric() {
      for (let pair of this.validPairs) {
        const hasSymmetric = this.validPairs.some(otherPair => 
          otherPair[0] === pair[1] && otherPair[1] === pair[0]
        );
        if (hasSymmetric && pair[0] !== pair[1]) {
          return false;
        }
      }
      return true;
    },

    getIndexInSet(element, set) {
      return set.indexOf(element);
    },

    isRelated(a, b) {
      return this.validPairs.some(pair => pair[0] === a && pair[1] === b);
    },

    loadExample(type) {
      switch (type) {
        case 'identity':
          this.setAInput = '1, 2, 3';
          this.setBInput = '1, 2, 3';
          this.relationInput = '(1,1), (2,2), (3,3)';
          break;
        case 'order':
          this.setAInput = '1, 2, 3, 4';
          this.setBInput = '1, 2, 3, 4';
          this.relationInput = '(1,1), (1,2), (1,3), (1,4), (2,2), (2,3), (2,4), (3,3), (3,4), (4,4)';
          break;
        case 'equivalence':
          this.setAInput = 'a, b, c, d';
          this.setBInput = 'a, b, c, d';
          this.relationInput = '(a,a), (b,b), (c,c), (d,d), (a,b), (b,a), (c,d), (d,c)';
          break;
      }
      this.updateSets();
    },

    getInverseRelation() {
      return '{' + this.validPairs.map(pair => `(${pair[1]},${pair[0]})`).join(', ') + '}';
    },

    getTransitiveClosure() {
      // Implementação simplificada do fecho transitivo
      const closure = [...this.validPairs];
      let changed = true;
      
      while (changed) {
        changed = false;
        for (let i = 0; i < closure.length; i++) {
          for (let j = 0; j < closure.length; j++) {
            if (closure[i][1] === closure[j][0]) {
              const newPair = [closure[i][0], closure[j][1]];
              if (!closure.some(pair => pair[0] === newPair[0] && pair[1] === newPair[1])) {
                closure.push(newPair);
                changed = true;
              }
            }
          }
        }
      }
      
      return '{' + closure.map(pair => `(${pair[0]},${pair[1]})`).join(', ') + '}';
    },

    applyInverse() {
      const inversePairs = this.validPairs.map(pair => `(${pair[1]},${pair[0]})`);
      this.relationInput = inversePairs.join(', ');
      this.updateRelation();
    },

    applyTransitiveClosure() {
      this.relationInput = this.getTransitiveClosure().slice(1, -1); // Remove { }
      this.updateRelation();
    },

    nextRelationExercise() {
      if (this.currentExercise < this.relationExercises.length - 1) {
        this.currentExercise++;
        this.selectedRelationAnswer = null;
        this.relationAnswerFeedback = null;
        this.currentRelationHint = '';
      }
    },

    previousRelationExercise() {
      if (this.currentExercise > 0) {
        this.currentExercise--;
        this.selectedRelationAnswer = null;
        this.relationAnswerFeedback = null;
        this.currentRelationHint = '';
      }
    },

    checkRelationAnswer() {
      if (this.selectedRelationAnswer === null) return;

      const exercise = this.relationExercises[this.currentExercise];
      const isCorrect = parseInt(this.selectedRelationAnswer) === exercise.correct;

      this.relationAnswerFeedback = {
        correct: isCorrect,
        explanation: exercise.explanation
      };
    },

    showRelationHint() {
      this.currentRelationHint = this.relationExercises[this.currentExercise].hint;
    }
  },

  mounted() {
    this.updateSets();
  }
}
</script>

<style scoped>
.card.border-success {
  border-color: var(--bs-success) !important;
}

.card.border-danger {
  border-color: var(--bs-danger) !important;
}

svg text {
  font-size: 12px;
  font-family: var(--bs-font-sans-serif);
}

code {
  background-color: var(--bs-light);
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.85rem;
  word-break: break-all;
}
</style>
