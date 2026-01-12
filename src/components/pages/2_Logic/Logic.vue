<template>
  <div class="page-content">
    <academic-section 
      title="Lógica Proposicional: Fundamentos e Aplicações"
      subtitle="Implementação prática de operadores lógicos e tabelas de verdade"
      icon="bi-puzzle"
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
            <li><strong>Disjunção exclusiva:</strong> p ⊕ q ("p ou exclusivo q")</li>
            <li><strong>Implicação:</strong> p → q ("se p então q")</li>
            <li><strong>Equivalência:</strong> p ↔ q ("p se e somente se q")</li>
          </ul>
        </info-box>
      </academic-section>

      <academic-section title="Simbologia" :level="2" class="simbologia-section">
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

        <div class="row align-items-stretch simbologia-row">
          <div class="col-md-6 mb-4 d-flex">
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
          <div class="col-md-6 mb-4 d-flex">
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

        <div class="row align-items-stretch simbologia-row">
          <div class="col-md-6 mb-4 d-flex">
            <info-box type="formula" title="Disjunção Exclusiva (XOR, ⊕)">
              <p>O XOR é verdadeiro quando exactamente uma das proposições é verdadeira.</p>
              <p><strong>Equivalências úteis:</strong></p>
              <ul>
                <li>A ⊕ B ≡ (A ∨ B) ∧ ¬(A ∧ B)</li>
                <li>A ⊕ B ≡ (A ∧ ¬B) ∨ (¬A ∧ B)</li>
                <li>A ⊕ B ≡ A + B (mod 2)</li>
              </ul>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary"><tr><th>A</th><th>B</th><th>A ⊕ B</th></tr></thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>F</td></tr>
                    <tr><td>V</td><td>F</td><td>V</td></tr>
                    <tr><td>F</td><td>V</td><td>V</td></tr>
                    <tr><td>F</td><td>F</td><td>F</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
          <div class="col-md-6 mb-4 d-flex">
            <info-box type="formula" title="Equivalência / XNOR (↔, ⊙)">
              <p>A equivalência (ou XNOR) é verdadeira quando ambas as proposições têm o mesmo valor de verdade.</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary"><tr><th>A</th><th>B</th><th>A ↔ B</th></tr></thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td><td>F</td></tr>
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
          <p>Insira uma expressão lógica usando as variáveis p, q e r e os operadores (sintaxe para a calculadora):</p>
          <ul class="mb-2">
            <li><strong>!</strong> para negação</li>
            <li><strong>&</strong> para conjunção (E)</li>
            <li><strong>|</strong> para disjunção (OU)</li>
            <li><strong>&gt;</strong> para implicação (se ... então ...)</li>
            <li><strong>=</strong> para equivalência (se e somente se)</li>
            <li><strong>xor</strong> para disjunção exclusiva (XOR)</li>
            <li><strong>nxor</strong> para negação da disjunção exclusiva (XNOR / equivalência)</li>
          </ul>
          <p class="small text-muted">Exemplo: (p & q) &gt; p    ou    p xor q    ou    (p & r) | (!q & r)</p>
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
                placeholder="Exemplo: (p & q) > p  ou  p xor q  ou  (p & r) | (!q & r)"
                @input="updateTruthTable">
            </div>
          </div>
            <div class="col-md-4">
            <label class="form-label fw-bold">Variáveis:</label>
            <div class="d-flex gap-2 flex-wrap">
              <div class="form-check form-check-inline">
                <input type="checkbox" class="form-check-input" id="var-p" v-model="variables.p" @change="updateTruthTable">
                <label class="form-check-label" for="var-p">p</label>
              </div>
              <div class="form-check form-check-inline">
                <input type="checkbox" class="form-check-input" id="var-q" v-model="variables.q" @change="updateTruthTable">
                <label class="form-check-label" for="var-q">q</label>
              </div>
              <div class="form-check form-check-inline">
                <input type="checkbox" class="form-check-input" id="var-r" v-model="variables.r" @change="updateTruthTable">
                <label class="form-check-label" for="var-r">r</label>
              </div>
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
                    <th v-for="variable in activeVariables" :key="variable" class="text-center">{{ variable }}</th>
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

        // Avaliar a fórmula para a linha atual (substituindo p/q/r pelos valores desta linha)
        // Se ocorrer erro na avaliação, colocamos null para indicar resultado inválido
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

      // Validação inicial: garantir que apenas variáveis selecionadas (p, q, r)
      // são utilizadas na expressão. Procuramos identificadores de uma letra
      // e rejeitamos se algum deles não estiver presente no objeto `values`.
      const singleLetterVars = (formula.match(/\b[a-zA-Z]\b/g) || []).map(s => s.toLowerCase());
      for (const v of singleLetterVars) {
        if (!(v in values)) return null;
      }

      // Normalize common logical tokens to JavaScript-friendly operators
      // Calculator symbols to support: ! & | > = xor nxor
      let jsFormula = formula
        // negation: accept ¬ or ~ (map to '!')
        .replace(/¬|~/g, '!')
        // textual operators -> map to placeholders to avoid collisions
        .replace(/\bxor\b/gi, '__XOR__')
        .replace(/\bnxor\b/gi, '__NXOR__')
        // conjunction (AND)
        .replace(/∧|&/g, '&&')
        // disjunction (OR)
        .replace(/∨|\|/g, '||')
        // implication placeholder
        .replace(/→|>/g, '__IMPL__')
        // equivalence placeholder
        .replace(/↔|=/g, '__EQUIV__');

      // Substituir as variáveis selecionadas pelos seus valores booleanos (true/false)
      // Ex.: 'p' passa a 'true' ou 'false' conforme a linha da tabela
      Object.keys(values).forEach(variable => {
        const regex = new RegExp(`\\b${variable}\\b`, 'g');
        jsFormula = jsFormula.replace(regex, values[variable]);
      });

      // Expandir marcadores temporários para expressões JS seguras
      // Implicação: A > B é transformado em (!A || B)
      // XOR/NXOR: já mapeados para !==/=== (comparação de desigualdade/igualdade)
      jsFormula = jsFormula.replace(/(\([^()]*\)|\w+)\s*__IMPL__\s*(\([^()]*\)|\w+)/g, '(!$1 || $2)');
      jsFormula = jsFormula.replace(/(\w+)\s*__XOR__\s*(\w+)/gi, '($1 !== $2)');
      jsFormula = jsFormula.replace(/(\w+)\s*__NXOR__\s*(\w+)/gi, '($1 === $2)');
      jsFormula = jsFormula.replace(/(\w+)\s*__EQUIV__\s*(\w+)/g, '($1 === $2)');

      try {
        // Whitelist de segurança: após as substituições, só devem existir tokens lógicos.
        // Removemos os tokens permitidos e, se sobrar qualquer carácter, a expressão
        // é considerada insegura/inválida e rejeitada.
        let safe = jsFormula;
        safe = safe.replace(/\btrue\b/g, '');
        safe = safe.replace(/\bfalse\b/g, '');
        safe = safe.replace(/&&|\|\||===|!==/g, '');
        safe = safe.replace(/[()\s!]/g, '');

        if (safe.length > 0) return null; // há conteúdo não-permitido

        // Avaliar expressão segura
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

/* Ensure simbologia boxes have equal height and nicer visuals */
.simbologia-row .col-md-6 {
  display: flex;
}
.simbologia-row :deep(.card) {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(20,30,60,0.06);
  border: 1px solid rgba(0,0,0,0.06);
}
.simbologia-row :deep(.card-header) {
  background: linear-gradient(90deg, #f6f9ff, #eef6ff);
  border-bottom: 1px solid rgba(0,0,0,0.04);
  color: #073763;
  font-weight: 600;
}
.simbologia-row :deep(.card-body) {
  padding: 0.8rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.simbologia-row :deep(.table-responsive) {
  flex: 1 1 auto;
  min-height: 70px;
}
.simbologia-row :deep(table) {
  margin-bottom: 0;
}
.simbologia-row info-box {
  width: 100%;
}

/* Stronger, section-scoped equal-sizing rules */
.simbologia-section .col-md-6 {
  display: flex;
}
.simbologia-section :deep(.card) {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 220px;
}
.simbologia-section :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
}
.simbologia-section :deep(.table-responsive) {
  flex: 1 1 auto;
}
.simbologia-section :deep(.info-box) {
  width: 100%;
}

/* Smaller table header and compact rows for simbologia boxes */
.simbologia-row :deep(.table-sm thead th) {
  font-size: 0.9rem;
  background: rgba(66,133,244,0.08) !important;
}
.simbologia-row :deep(.table-sm td) {
  padding: 0.45rem 0.6rem;
  vertical-align: middle;
}

/* Improve spacing of formula lists */
.simbologia-row :deep(.table-responsive) + ul {
  margin-top: 0.4rem;
}

</style>