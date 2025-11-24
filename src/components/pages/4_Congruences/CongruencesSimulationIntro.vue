<template>
  <div class="container-fluid p-4">
    <h1 class="mb-4">5. Congruências e Aritmética Modular - Introdução às Simulações</h1>
    
    <AcademicSection 
      title="Simulações Interativas de Aritmética Modular"
      :level="2">
      
      <InfoBox type="primary" title="Sobre as Simulações">
        <p>
          As simulações interativas de aritmética modular permitem explorar os conceitos fundamentais 
          de congruências, operações modulares e suas aplicações práticas de forma visual e experimental.
        </p>
      </InfoBox>

      <h3 class="mt-4 mb-3">Simulações Disponíveis</h3>
      
      <div class="row g-3">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-calculator text-primary me-2"></i>
                Calculadora Modular
              </h5>
              <p class="card-text">
                Explore operações aritméticas em diferentes módulos, visualize classes de equivalência 
                e entenda o comportamento das congruências.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Operações modulares básicas</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Visualização de classes de equivalência</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Tabelas de operação modular</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-clock text-warning me-2"></i>
                Aritmética de Relógio
              </h5>
              <p class="card-text">
                Visualize a aritmética modular através da metáfora do relógio, explorando conceitos 
                como periodicidade e equivalência modular.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Representação visual em relógio</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Operações de adição e multiplicação</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Diferentes módulos (3, 5, 7, 12...)</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-shield-check text-info me-2"></i>
                Criptografia RSA Simplificada
              </h5>
              <p class="card-text">
                Demonstre os princípios básicos da criptografia RSA através de exemplos com números pequenos 
                e visualização dos passos do algoritmo.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Geração de chaves RSA</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Processo de cifragem/decifragem</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Visualização dos cálculos modulares</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="bi bi-diagram-3 text-danger me-2"></i>
                Teoremas e Propriedades
              </h5>
              <p class="card-text">
                Explore visualmente teoremas importantes como o Teorema de Fermat, Teorema de Euler 
                e suas aplicações em aritmética modular.
              </p>
              <ul class="list-unstyled small">
                <li><i class="bi bi-check2 text-success me-1"></i> Pequeno Teorema de Fermat</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Função de Euler φ(n)</li>
                <li><i class="bi bi-check2 text-success me-1"></i> Testes de primalidade</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <h3 class="mt-4 mb-3">Conceitos Fundamentais</h3>
      
      <InfoBox type="info" title="Congruência Modular">
        <p>
          Dois inteiros <code>a</code> e <code>b</code> são congruentes módulo <code>m</code> se 
          <code>m</code> divide <code>a - b</code>. Escrevemos: <code>a ≡ b (mod m)</code>
        </p>
        <p class="mb-0">
          <strong>Exemplo:</strong> 17 ≡ 5 (mod 12) porque 12 divide (17 - 5) = 12
        </p>
      </InfoBox>

      <InfoBox type="success" title="Classes de Equivalência">
        <p>
          Para um módulo <code>m</code>, existem exatamente <code>m</code> classes de equivalência: 
          {0, 1, 2, ..., m-1}. Cada inteiro pertence a uma dessas classes.
        </p>
      </InfoBox>

      <InfoBox type="warning" title="Propriedades das Congruências">
        <ul class="mb-0">
          <li><strong>Reflexiva:</strong> a ≡ a (mod m)</li>
          <li><strong>Simétrica:</strong> Se a ≡ b (mod m), então b ≡ a (mod m)</li>
          <li><strong>Transitiva:</strong> Se a ≡ b (mod m) e b ≡ c (mod m), então a ≡ c (mod m)</li>
          <li><strong>Compatível com operações:</strong> Se a ≡ b (mod m), então a + c ≡ b + c (mod m) e ac ≡ bc (mod m)</li>
        </ul>
      </InfoBox>

      <div class="mt-4 d-flex gap-3">
        <router-link to="/congruences-simulation" class="btn btn-primary btn-lg">
          <i class="bi bi-play-circle me-2"></i>
          Iniciar Simulações Interativas
        </router-link>
        <router-link to="/congruences-modular-arithmetic" class="btn btn-outline-secondary">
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