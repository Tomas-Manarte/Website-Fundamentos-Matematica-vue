<template>
  <div class="page-content">
    <academic-section 
      title="Lógica Proposicional: Fundamentos e Aplicações"
      subtitle="Implementação prática de operadores lógicos e tabelas de verdade"
      icon="bi-cpu"
      :level="1">
      <academic-section 
        title="George Boole e a Álgebra Booleana"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p><strong>George Boole</strong> (1815-1864) foi um matemático e filósofo inglês que revolucionou a lógica ao criar uma álgebra matemática 
              para representar proposições lógicas. O seu trabalho "An Investigation of the Laws of Thought" (1854) estabeleceu os fundamentos da lógica moderna.</p>
            <p>Boole demonstrou que as operações lógicas podiam ser tratadas algebricamente, usando apenas dois valores: verdadeiro (1) e falso (0). 
              Esta abordagem binária tornou-se fundamental para o desenvolvimento da computação digital.</p>
            <p>A álgebra booleana não teve apenas impacto na matemática, mas tornou-se a base de toda a computação moderna. 
              Todos os processadores, circuitos digitais e linguagens de programação dependem dos princípios que Boole estabeleceu há mais de 150 anos.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="researcher-profile">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/George_Boole_color.jpg/256px-George_Boole_color.jpg" alt="George Boole" class="img-fluid rounded border border-2 border-primary shadow-sm hover-effect" style="width: 180px; height: 180px; object-fit: cover; transition: transform 0.2s ease-in-out;" @mouseover="e => e.target.style.transform='scale(1.03)'" @mouseout="e => e.target.style.transform='scale(1)'">
              <p class="small text-muted mt-2 mb-0" style="font-size: 0.75rem;">
                <strong>George Boole</strong><br>
                <small>Criador da Álgebra Booleana (1854)</small><br>
                <small class="text-primary">Matemático e Lógico</small>
              </p>
            </div>
          </div>
        </div>
        <info-box type="note" title="Contexto Histórico">
          <p><strong>Século XIX:</strong> A lógica era principalmente estudada como parte da filosofia. Boole foi pioneiro ao aplicar métodos matemáticos rigorosos ao raciocínio lógico.</p>
          <p><strong>Inspiração:</strong> Boole queria criar uma "matemática do pensamento", onde as leis da lógica pudessem ser expressas através de equações algébricas simples.</p>
          <p><strong>Impacto:</strong> A álgebra booleana tornou-se fundamental para circuitos digitais, bases de dados, motores de busca e inteligência artificial.</p>
        </info-box>
      </academic-section>

      <academic-section title="Dos Fundamentos Teóricos às Aplicações Práticas" :level="2">
        <p>A lógica proposicional, baseada nos trabalhos de Boole, estuda proposições que podem ser <strong>verdadeiras ou falsas</strong>. Através de conectivos lógicos, 
          podemos combinar proposições simples para formar proposições complexas e analisar a sua validade.</p>
        
        <info-box type="definition" title="Elementos da Lógica Proposicional">
          <p>A lógica proposicional trabalha com:</p>
          <ul>
            <li><strong>Proposições:</strong> Afirmações que podem ser verdadeiras ou falsas</li>
            <li><strong>Conectivos Lógicos:</strong> Operadores que combinam proposições (∧, ∨, ¬, →, ↔)</li>
            <li><strong>Tabelas de Verdade:</strong> Representações sistemáticas de todos os valores possíveis</li>
            <li><strong>Fórmulas:</strong> Expressões construídas com proposições e conectivos</li>
          </ul>
          <p><strong>Aplicações:</strong> Programação, circuitos digitais, sistemas especialistas, verificação formal.</p>
        </info-box>

        <info-box type="note" title="Notação Matemática">
          <p>Utilizamos a seguinte notação padrão:</p>
          <ul>
            <li><strong>Proposições:</strong> Letras minúsculas (p, q, r, ...)</li>
            <li><strong>Negação:</strong> ¬p ou ~p ("não p")</li>
            <li><strong>Conjunção:</strong> p ∧ q ("p e q")</li>
            <li><strong>Disjunção:</strong> p ∨ q ("p ou q")</li>
            <li><strong>Implicação:</strong> p → q ("se p então q")</li>
            <li><strong>Equivalência:</strong> p ↔ q ("p se e somente se q")</li>
          </ul>
        </info-box>
      </academic-section>

      <academic-section title="Simbologia" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Negação (¬)">
              <p>A negação inverte o valor de verdade de uma proposição:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>¬p</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Conjunção (∧)">
              <p>A conjunção é verdadeira apenas quando ambas as proposições são verdadeiras:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p ∧ q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td><td>F</td></tr>
                    <tr><td>F</td><td>F</td><td>F</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Disjunção (∨)">
              <p>A disjunção é falsa apenas quando ambas as proposições são falsas:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p ∨ q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>V</td></tr>
                    <tr><td>F</td><td>V</td><td>V</td></tr>
                    <tr><td>F</td><td>F</td><td>F</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Implicação (→)">
              <p>A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente é falso:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p → q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td><td>V</td></tr>
                    <tr><td>F</td><td>F</td><td>V</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
        </div>
      </academic-section>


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
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';
import InfoBox from '../../ui/InfoBox.vue';

export default {
  name: 'Logic',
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
      formulaAnalysis: ''
    }
  },
  computed: {
    activeVariables() {
      return Object.keys(this.variables).filter(key => this.variables[key]);
    }
  },
  methods: {
    updateTruthTable() {
      if (!this.currentFormula.trim()) {
        this.truthTable = [];
        this.formulaAnalysis = '';
        return;
      }

      const activeVars = this.activeVariables;
      const rows = Math.pow(2, activeVars.length);
      this.truthTable = [];

      for (let i = 0; i < rows; i++) {
        const row = {};
        
        // Generate truth values for each variable
        activeVars.forEach((variable, index) => {
          row[variable] = Boolean(Math.floor(i / Math.pow(2, activeVars.length - 1 - index)) % 2);
        });

        // Evaluate the formula
        try {
          row.result = this.evaluateFormula(this.currentFormula, row);
        } catch (error) {
          row.result = null;
        }

        this.truthTable.push(row);
      }

      this.analyzeFormula();
    },

    evaluateFormula(formula, values) {
      if (!formula) return null;

      // Replace logical symbols with JavaScript operators
      let jsFormula = formula
        .replace(/¬|~/g, '!')
        .replace(/∧|&/g, '&&')
        .replace(/∨|\|/g, '||')
        .replace(/→|>/g, ' <= ') // p → q is equivalent to !p || q, which is !(p && !q)
        .replace(/↔|=/g, ' === ');

      // Handle implication properly
      jsFormula = jsFormula.replace(/(\w+)\s*<=\s*(\w+)/g, '(!$1 || $2)');

      // Replace variables with their values
      Object.keys(values).forEach(variable => {
        const regex = new RegExp(`\\b${variable}\\b`, 'g');
        jsFormula = jsFormula.replace(regex, values[variable]);
      });

      try {
        // eslint-disable-next-line no-eval
        return eval(jsFormula);
      } catch (error) {
        return null;
      }
    },

    analyzeFormula() {
      if (!this.truthTable.length) return;

      const results = this.truthTable.map(row => row.result).filter(r => r !== null);
      
      if (results.every(r => r === true)) {
        this.formulaAnalysis = 'Tautologia - sempre verdadeira';
      } else if (results.every(r => r === false)) {
        this.formulaAnalysis = 'Contradição - sempre falsa';
      } else {
        const trueCount = results.filter(r => r === true).length;
        this.formulaAnalysis = `Contingência - verdadeira em ${trueCount}/${results.length} casos`;
      }
    }
  },
  mounted() {
    this.updateTruthTable();
  }
}
</script>

<style scoped>
.hover-effect {
  cursor: pointer;
}

.researcher-profile img:hover {
  transform: scale(1.03);
}
</style>