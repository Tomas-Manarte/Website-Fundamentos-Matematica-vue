<template>
  <div class="topic-section">
    <div class="section-header">
      <div class="section-icon">
        <i class="bi bi-house"></i>
      </div>
      <div>
        <h2 class="section-title">Bem-vindos aos Fundamentos de Matemática </h2>
        <h3 class="section-subtitle">Projecto final uni. curricular Fundamentos de Matemática, ISCTE Sintra (2025)</h3>
      </div>
    </div>

    <div class="academic-text">
      <p>Este website foi desenvolvido no âmbito da unidade curricular
        <strong>Fundamentos de Matemática </strong> do ISCTE-IUL.
        Constitui um projeto académico que integra, num único espaço digital,
        os diferentes módulos trabalhados ao longo da unidade curricular.</p>

      <p> A plataforma organiza os conteúdos de forma estruturada e disponibiliza
        explicações teóricas, exemplos resolvidos e recursos interativos,
        como simulações e jogos, que permitem explorar os conceitos de forma
        mais visual e prática. Para além da componente matemática, o website
        contribui também para o treino de competências computacionais, através
        da implementação de algoritmos e da utilização de ferramentas de
        programação na resolução e visualização de problemas.</p>
      
      <p>Deste modo, o website funciona como um complemento às aulas presenciais, 
        apoiando a consolidação da matéria e promovendo uma aprendizagem mais 
        ativa e integrada.</p>

      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <i class="bi bi-diagram-3 text-primary me-2" style="font-size: 1.5rem;"></i>
                <h5 class="card-title mb-0">Modelação Matemática</h5>
              </div>
              <p class="card-text">Explore a modelação de comportamentos coletivos através da simulação de cardumes de peixes, baseada nas equações de Reynolds.</p>
              <button class="btn btn-iscte btn-sm" @click="goModeling">Explorar</button>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <div class="d-flex align-items-center mb-3">
                <i class="bi bi-cpu text-primary me-2" style="font-size: 1.5rem;"></i>
                <h5 class="card-title mb-0">Lógica Matemática</h5>
              </div>
              <p class="card-text">Compreenda os fundamentos da lógica matemática e suas aplicações na resolução sistemática de problemas.</p>
              <button class="btn btn-iscte btn-sm" @click="goLogic">Descobrir</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  
</template>

<script setup>
import { useRouter } from 'vue-router'
import FormulaBox from '../math/FormulaBox.vue'

const router = useRouter()
const goModeling = () => router.push('/modeling')
const goLogic = () => router.push('/logic')
</script>

<style scoped>
/* estilos especificos HomePage */
</style>

