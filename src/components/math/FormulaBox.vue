<template>
  <!-- Container principal da caixa de formula -->
  <div class="formula-box border rounded p-3 mb-3 bg-light">
    
    <!-- Titulo da formula (so aparece se fornecido) -->
    <h6 v-if="title" class="mb-2">{{ title }}</h6>
    
    <!-- Descricao explicativa da formula (so aparece se fornecida) -->
    <p v-if="description" class="text-muted mb-3">{{ description }}</p>

    <!-- Area onde a formula matematica e renderizada pelo KaTeX -->
    <div ref="formulaElement" class="formula-display text-center p-3 bg-white rounded border"></div>

    <!-- Lista de variaveis com explicacoes (so aparece se houver variaveis) -->
    <div v-if="variables && variables.length > 0" class="variables-list mt-3">
      <strong>Onde:</strong>
      <ul class="list-unstyled ms-3 mt-2">
        <!-- Loop por cada variavel da lista -->
        <li v-for="(variable, index) in variables" :key="index" class="mb-1">
          
          <!-- Se a variavel e um objeto com simbolo e descricao -->
          <template v-if="variable && typeof variable === 'object' && variable.symbol">
            <!-- Simbolo matematico renderizado com KaTeX -->
            <span :ref="`symbol-${index}`" class="math-symbol"></span> = {{ variable.description }}
            <!-- Unidade opcional (metros, segundos, etc) -->
            <span v-if="variable.unit" class="text-muted">({{ variable.unit }})</span>
          </template>
          
          <!-- Se a variavel e apenas texto simples -->
          <template v-else>
            {{ variable }}
          </template>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FormulaBox',
  
  // Propriedades que o componente recebe do componente pai
  props: {
    formula: { type: String, required: true },    // Formula LaTeX (obrigatorio)
    title: { type: String, default: '' },         // Titulo da formula
    description: { type: String, default: '' },   // Descricao da formula
    variables: { type: Array, default: () => [] } // Lista de variaveis
  },
  
  // Executado quando o componente e criado na pagina
  mounted() {
    this.renderFormula()
  },
  
  // Metodos do componente
  methods: {
    /**
     * Renderiza a formula LaTeX usa a lib KaTeX
     * - Verifica se KaTeX esta disponivel global
     * - Verifica se o elemento DOM existe
     * - Renderiza a formula ou erro
     */
    renderFormula() {
      // Verificar se temos o elemento DOM e a lib KaTeX
      if (this.$refs.formulaElement && window.katex) {
        try {
          // Renderiza formula LaTeX tipo eq. matematica
          window.katex.render(this.formula, this.$refs.formulaElement, {
            displayMode: true,      // Modo bloco (centralizada e grande)
            throwOnError: false     // Nao para se houver erro de sintaxe
          })
        } catch (error) {
          // Se falhar, mostrar o LaTeX original tipo texto
          this.$refs.formulaElement.textContent = this.formula
        }
      }
      
      // Renderizar simbolos matematicos na lista de variaveis
      this.renderVariableSymbols()
    },
    
    /**
     * Renderiza os simbolos matematicos na lista de variaveis
     */
    renderVariableSymbols() {
      if (!window.katex || !this.variables) return
      
      this.variables.forEach((variable, index) => {
        if (variable && variable.symbol) {
          const symbolElement = this.$refs[`symbol-${index}`]
          if (symbolElement && symbolElement[0]) {
            try {
              window.katex.render(variable.symbol, symbolElement[0], {
                displayMode: false,    // Modo inline (pequeno)
                throwOnError: false
              })
            } catch (error) {
              symbolElement[0].textContent = variable.symbol
            }
          }
        }
      })
    }
  }
}
</script>

<style scoped>

/* reduzem tamanho conforme espaco disponivel */
.formula-display :deep(.katex) {
  font-size: clamp(0.8rem, 2.5vw, 1.4rem); 
  max-width: 100%;
  overflow-wrap: break-word;
}

/* Quebra de linha em formulas muito longas */
.formula-display :deep(.katex-display) {
  margin: 0.5rem 0 ;
  text-align: center;
  overflow-wrap: break-word;
  word-break: break-word;
}

/* Simbolos matematicos na lista de variaveis */
.math-symbol {
  display: inline-block;
  margin-right: 0.3rem;
}

.math-symbol :deep(.katex) {
  font-size: 1rem !important;
  color: #2c3e50 !important;
}
</style>