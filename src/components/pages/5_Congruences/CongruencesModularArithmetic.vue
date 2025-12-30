<template>
  <div class="page-content">
    <AcademicSection title="Congruências e Aritmética Modular" icon="bi-diagram-3" :level="1">

      <AcademicSection title="Definição e leitura natural" :level="2">
        <p>
          Dizemos que dois inteiros <strong>a</strong> e <strong>b</strong> são congruentes módulo <strong>n</strong>
          quando têm o mesmo resto ao dividir por <strong>n</strong>. Escrevemos:
        </p>
        <InfoBox type="definition" title="Notação">
          <p class="mb-0"><strong>a ≡ b (mod n)</strong> — lê‑se: "a é congruente com b módulo n".</p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Interpretação: mesmo resto" :level="2">
        <InfoBox type="info" title="Critério prático">
          <p class="mb-0">A congruência significa que <strong>n | (a − b)</strong>, ou seja, <strong>a − b</strong> é divisível por <strong>n</strong>.</p>
          <p class="mt-2 mb-0"><strong>Exemplo:</strong> 17 ≡ 5 (mod 12) porque 17 − 5 = 12 e 12 é múltiplo de 12.</p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Congruência como relação de equivalência" :level="2">
        <InfoBox type="warning" title="Propriedades">
          <ul class="mb-0">
            <li><strong>Reflexiva:</strong> para todo a, temos a ≡ a (mod n).</li>
            <li><strong>Simétrica:</strong> se a ≡ b (mod n) então b ≡ a (mod n).</li>
            <li><strong>Transitiva:</strong> se a ≡ b (mod n) e b ≡ c (mod n) então a ≡ c (mod n).</li>
          </ul>
          <p class="mt-2 mb-0">Isto quer dizer que a congruência define classes de equivalência (as chamadas classes residuais) — conceito ligado à secção de <router-link to="/relations">Relações</router-link>.</p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Propriedades básicas (operações)" :level="2">
        <InfoBox type="success" title="Compatibilidade com operações">
          <p class="mb-0">Se a ≡ b (mod n) e c ≡ d (mod n), então as seguintes afirmações valem (mod n):</p>
          <ul class="mb-0 mt-2">
            <li><strong>Soma:</strong> a + c ≡ b + d (mod n). Ex.: 7 ≡ 3 (mod 4) e 5 ≡ 1 (mod 4) ⇒ 12 ≡ 4 ≡ 0 (mod 4).</li>
            <li><strong>Subtração:</strong> a − c ≡ b − d (mod n). Ex.: 7 − 5 = 2 e 3 − 1 = 2 ⇒ 2 ≡ 2 (mod 4).</li>
            <li><strong>Multiplicação:</strong> a·c ≡ b·d (mod n). Ex.: 3 ≡ 8 (mod 5) e 2 ≡ 7 (mod 5) ⇒ 3·2 = 6 ≡ 8·7 = 56 ≡ 1 (mod 5).</li>
          </ul>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Exemplos intuitivos" :level="2">
        <InfoBox type="info" title="Relógio: mod 12">
          <p class="mb-0">No relógio de 12 horas, as horas são consideradas módulo 12: por exemplo, 15 ≡ 3 (mod 12) — as 15:00 são as 3:00 no mostrador.</p>
        </InfoBox>

        <InfoBox type="info" title="Dias da semana: mod 7" class="mt-3">
          <p class="mb-0">Os dias da semana podem ser vistos módulo 7: se hoje é segunda (índice 1), daqui a 9 dias será: 1 + 9 ≡ 3 (mod 7) — quarta.</p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Ponte para Criptografia (módulo 5)" :level="2">
        <InfoBox type="note" title="Motivação prática">
          <p class="mb-0">A aritmética modular é fundamental em algoritmos de cifragem simples e avançada. Como exemplo motivador, cifras clássicas como a de Cesar e a forma afim usam operações modulares para deslocar símbolos dentro de um conjunto finito.</p>
          <p class="mb-0 mt-2">Se quiseres explorar aplicações práticas, segue para o módulo de Criptografia.</p>
        </InfoBox>

        <div class="mt-3 d-flex gap-3">
          <router-link to="/congruences-simulation-intro" class="btn btn-primary">
            <i class="bi bi-play-circle me-2"></i>Ver Simulações Interativas
          </router-link>
          <router-link to="/algebra" class="btn btn-outline-secondary">
            <i class="bi bi-lock me-2"></i>Ir para Criptografia (módulo 5)
          </router-link>
        </div>
      </AcademicSection>

      <AcademicSection title="Aplicação: Cifra de César (curto)" :level="2">
        <InfoBox type="info" title="Cifra de César">
          <p class="mb-0">A cifra de César desloca cada letra um número fixo de posições no alfabeto; matematicamente isso é uma operação módulo 26 sobre índices de letras. Por exemplo, com deslocamento 3, A → D, B → E, etc.</p>
        </InfoBox>
        <InfoBox type="note" title="Nota histórica sobre a Enigma" class="mt-2">
          <p class="mb-0">A máquina Enigma é historicamente importante na criptologia, mas a sua operação envolve permutações e rotores eletromecânicos — não se reduz diretamente a simples congruências. É apresentada aqui apenas como referência histórica.</p>
        </InfoBox>
      </AcademicSection>

    </AcademicSection>
  </div>
</template>

<script setup>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
</script>

<style scoped>
/* Mantemos o estilo geral do site; não adicionar estilos globais */
</style>
