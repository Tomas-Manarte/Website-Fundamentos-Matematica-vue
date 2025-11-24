<template>
  <div class="container-fluid p-4">
    <h1 class="mb-4">6. Divisibilidade, Euclides e Primos - Introdução às Simulações</h1>
    
    <AcademicSection 
      title="Simulações Interativas de Teoria dos Números"
      :level="2">
      
      <InfoBox type="primary" title="Sobre as Simulações">
        <p>
          As simulações interativas de teoria dos números permitem explorar conceitos fundamentais 
          como divisibilidade, algoritmo de Euclides, números primos e suas propriedades através 
          de visualizações dinâmicas e experimentação prática.
        </p>
      </InfoBox>

      <h3 class="mt-4 mb-3">Simulações Disponíveis</h3>
      
      <div class="row g-3">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-diagram-2 text-primary me-2"></i>
                Algoritmo de Euclides
              </h5>
              <p class="card-text">
                Visualize passo a passo o algoritmo de Euclides para encontrar o máximo divisor comum (MDC) 
                e explore suas propriedades e aplicações.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Execução passo a passo do algoritmo</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Identidade de Bézout</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Visualização geométrica</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-grid-3x3 text-warning me-2"></i>
                Crivo de Eratóstenes
              </h5>
              <p class="card-text">
                Descubra números primos através do famoso crivo de Eratóstenes, com visualização 
                animada do processo de eliminação de compostos.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Animação do processo de crivo</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Análise de densidade de primos</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Padrões em números primos</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-calculator text-info me-2"></i>
                Fatoração Prima
              </h5>
              <p class="card-text">
                Explore a decomposição de números em fatores primos através de diferentes algoritmos 
                e visualize a árvore de fatoração.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Árvore de fatoração visual</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Diferentes métodos de fatoração</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Análise de complexidade</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-graph-up text-danger me-2"></i>
                Testes de Primalidade
              </h5>
              <p class="card-text">
                Implemente e compare diferentes testes de primalidade, desde métodos básicos 
                até testes probabilísticos mais avançados.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Teste de divisão por tentativa</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Teste de Miller-Rabin simplificado</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Comparação de eficiência</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <h3 class="mt-4 mb-3">Conceitos Fundamentais</h3>
      
      <InfoBox type="info" title="Divisibilidade">
        <p>
          Um inteiro <code>a</code> divide um inteiro <code>b</code> (denota-se <code>a | b</code>) 
          se existe um inteiro <code>k</code> tal que <code>b = ak</code>.
        </p>
        <p class="mb-0">
          <strong>Exemplo:</strong> 3 | 12 porque 12 = 3 × 4
        </p>
      </InfoBox>

      <InfoBox type="success" title="Algoritmo de Euclides">
        <p>
          Para encontrar mdc(a, b) onde a ≥ b > 0:
        </p>
        <ol class="mb-0">
          <li>Se b = 0, então mdc(a, b) = a</li>
          <li>Caso contrário, mdc(a, b) = mdc(b, a mod b)</li>
        </ol>
      </InfoBox>

      <InfoBox type="warning" title="Números Primos">
        <p>
          Um número primo é um inteiro maior que 1 que possui exatamente dois divisores positivos: 1 e ele mesmo.
        </p>
        <p class="mb-0">
          <strong>Teorema Fundamental da Aritmética:</strong> Todo inteiro maior que 1 pode ser escrito 
          de forma única como produto de números primos.
        </p>
      </InfoBox>

      <InfoBox type="secondary" title="Identidade de Bézout">
        <p>
          Se mdc(a, b) = d, então existem inteiros x e y tais que ax + by = d.
        </p>
        <p class="mb-0">
          Esta identidade é fundamental para resolver equações diofantinas e encontrar inversos modulares.
        </p>
      </InfoBox>

      <div class="mt-4 d-flex gap-3">
        <router-link to="/divisibility-simulation" class="btn btn-primary btn-lg">
          <i class="bi bi-play-circle me-2"></i>
          Iniciar Simulações Interativas
        </router-link>
        <router-link to="/divisibility-euclid-primes" class="btn btn-outline-secondary">
          <i class="bi bi-arrow-left me-2"></i>
          Voltar aos Fundamentos
        </router-link>
      </div>
      
    </AcademicSection>
  </div>
</template>

<script setup>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
</script>

<style scoped>
.card {
  height: 100%;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-2px);
}

.bi {
  font-size: 1.2em;
}
</style>