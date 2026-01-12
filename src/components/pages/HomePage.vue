<template>
  <div class="topic-section">
    <div class="section-header">
      <div class="section-icon">
        <i class="bi bi-house"></i>
      </div>
      <div>
        <h2 class="section-title">Bem-vindos aos Fundamentos de Matemática</h2>
        <h3 class="section-subtitle">
          Projecto final da unidade curricular Fundamentos de Matemática, ISCTE Sintra (2025)
        </h3>
      </div>
    </div>

    <div class="academic-text">
      <p>
        Este website foi desenvolvido no âmbito da unidade curricular
        <strong>Fundamentos de Matemática</strong> do ISCTE-IUL. Integra conteúdos teóricos,
        exemplos resolvidos e simulações interativas, com o objetivo de apoiar a aprendizagem
        e consolidar competências.
      </p>

      <div class="modules-grid mt-4">
        <!-- Modelação Matemática -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goModeling"
             @keyup.enter="goModeling"
             @keyup.space.prevent="goModeling">
          <div class="module-icon"><i class="bi bi-diagram-3-fill"></i></div>
          <h5>Modelação Matemática</h5>
          <p>Modelos e simulações para sistemas multiagente (ex.: cardumes). Código e visualizações.</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goModeling">Explorar</button>
          </div>
        </div>

        <!-- Lógica Matemática -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goLogic"
             @keyup.enter="goLogic"
             @keyup.space.prevent="goLogic">
          <div class="module-icon"><i class="bi bi-puzzle"></i></div>
          <h5>Lógica Matemática</h5>
          <p>Conectivos, tabelas de verdade e exemplos interativos (ex.: Monty Hall).</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goLogic">Explorar</button>
          </div>
        </div>

        <!-- Relações e Recorrência -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goRelations"
             @keyup.enter="goRelations"
             @keyup.space.prevent="goRelations">
          <div class="module-icon"><i class="bi bi-arrow-left-right"></i></div>
          <h5>Relações e Recorrência</h5>
          <p>Relações de equivalência, partições e processos iterativos com exemplos práticos.</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goRelations">Explorar</button>
          </div>
        </div>

        <!-- Estruturas Algébricas -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goAlgebra"
             @keyup.enter="goAlgebra"
             @keyup.space.prevent="goAlgebra">
          <div class="module-icon"><i class="bi bi-collection-fill"></i></div>
          <h5>Estruturas Algébricas</h5>
          <p>Grupos, anéis e morfismos com ilustrações e uma simulação demonstrativa.</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goAlgebra">Explorar</button>
          </div>
        </div>

        <!-- Aritmética Modular -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goCongruences"
             @keyup.enter="goCongruences"
             @keyup.space.prevent="goCongruences">
          <div class="module-icon"><i class="bi bi-clock-history"></i></div>
          <h5>Aritmética Modular</h5>
          <p>Congruências, cálculo modular e aplicações em criptografia (ex.: Enigma).</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goCongruences">Explorar</button>
          </div>
        </div>

        <!-- Divisibilidade e Primos -->
        <div class="module-card"
             role="button"
             tabindex="0"
             @click="goDivisibility"
             @keyup.enter="goDivisibility"
             @keyup.space.prevent="goDivisibility">
          <div class="module-icon"><i class="bi bi-hash"></i></div>
          <h5>Divisibilidade e Primos</h5>
          <p>MDC, algoritmo de Euclides e factorização com demonstrações e simulações.</p>
          <div class="module-action">
            <button class="btn btn-iscte btn-module" @click.stop="goDivisibility">Explorar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const goModeling = () => router.push({ name: 'modeling' })
const goLogic = () => router.push({ name: 'logic' })
const goRelations = () => router.push({ name: 'relations' })
const goAlgebra = () => router.push({ name: 'algebra' })
const goCongruences = () => router.push({ name: 'congruences' })
const goDivisibility = () => router.push({ name: 'divisibility' })
</script>

<style scoped>
.modules-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
  gap:1rem;
}

.module-card{
  background:var(--card-bg,#fff);
  border:1px solid rgba(0,0,0,0.06);
  border-radius:8px;
  padding:1rem;
  box-shadow:0 1px 6px rgba(16,24,40,0.04);
  cursor:pointer;
  transition:transform .12s ease,box-shadow .12s;
  display:flex;
  flex-direction:column;
  min-height:190px;
}

.module-card:hover{
  transform:translateY(-4px);
  box-shadow:0 8px 20px rgba(16,24,40,0.08);
}

.module-card:focus{
  outline:2px solid rgba(13,110,253,0.18);
  outline-offset:3px;
}

.module-icon{
  font-size:1.5rem;
  color:var(--bs-primary,#0d6efd);
  margin-bottom:0.5rem;
}

.module-card h5{
  margin:0 0 .25rem 0;
}

.module-card p{
  flex:1;
  margin:0 0 .75rem 0;
  color:var(--muted,#555);
  font-size:0.95rem;
}

.module-action{
  margin-top:auto;
}

.btn-module{
  width:100%;
  height:36px;
  font-weight:600;
  display:inline-flex;
  align-items:center;
  justify-content:center;
}

/* 👉 AQUI está a alteração pedida: 2 cards por linha em desktop */
@media (min-width: 992px){
  .modules-grid{
    grid-template-columns:repeat(2,1fr);
  }
}
</style>

