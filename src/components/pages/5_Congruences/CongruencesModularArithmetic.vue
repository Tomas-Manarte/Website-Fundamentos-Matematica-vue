<template>
  <div class="page-content">
    <AcademicSection title="Congruências e Aritmética Modular" icon="bi-clock-history" :level="1">

      <AcademicSection title="A ideia central: contar com restos" :level="2">
        <p>
          A <strong>aritmética modular</strong> estuda números quando apenas o
          <strong>resto da divisão</strong> é relevante.
          Em vez de olhar para o valor absoluto de um número, olhamos para
          a sua posição dentro de um <strong>ciclo finito</strong>.
        </p>

        <p>
          Esta forma de pensar surge naturalmente em situações do quotidiano,
          como a contagem das horas num relógio, e é fundamental em áreas como
          a <strong>divisibilidade</strong> e a <strong>criptografia</strong>.
        </p>

        <InfoBox type="example" title="Exemplo intuitivo: o relógio">
          <p class="mb-1">
            Num relógio de 12 horas:
          </p>
          <ul class="mb-0">
            <li><code class="math-highlight">14 ≡ 2 (mod 12)</code></li>
            <li><code class="math-highlight">23 ≡ 11 (mod 12)</code></li>
          </ul>
          <div class="small text-muted mt-1">
            Os números diferem, mas a posição no ciclo é a mesma.
          </div>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Definição de congruência" :level="2">
        <p>
          Dois números inteiros <code class="math-highlight">a</code> e
          <code class="math-highlight">b</code> dizem-se
          <strong>congruentes módulo n</strong> se a sua diferença for múltipla de
          <code class="math-highlight">n</code>.
        </p>

        <InfoBox type="formula" title="Definição formal">
          <div>
            <code class="math-highlight">a ≡ b (mod n)</code>
            ⇔ <code class="math-highlight">n | (a − b)</code>
          </div>
        </InfoBox>

        <InfoBox type="example" title="Exemplos">
          <ul class="mb-0">
            <li><code class="math-highlight">17 ≡ 2 (mod 5)</code></li>
            <li><code class="math-highlight">−3 ≡ 4 (mod 7)</code></li>
          </ul>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Cálculo prático em módulo n" :level="2">
        <p>
          Trabalhar com congruências significa substituir números grandes
          por representantes mais simples, sem alterar o resultado final.
        </p>

        <InfoBox type="example" title="Exemplo de cálculo">
          <p class="mb-2">
            Calcular <code class="math-highlight">248 + 93 (mod 7)</code>:
          </p>
          <ul class="mb-0">
            <li><code class="math-highlight">248 ≡ 3 (mod 7)</code></li>
            <li><code class="math-highlight">93 ≡ 2 (mod 7)</code></li>
            <li>Resultado: <code class="math-highlight">3 + 2 ≡ 5 (mod 7)</code></li>
          </ul>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Aplicação: divisibilidade" :level="2">
        <p>
          Muitas regras de divisibilidade podem ser explicadas usando
          congruências. Por exemplo, a divisibilidade por 9 resulta do facto de
          <code class="math-highlight">10 ≡ 1 (mod 9)</code>.
        </p>

        <InfoBox type="example" title="Divisibilidade por 9">
          <p class="mb-1">
            Seja <code class="math-highlight">N = 5409</code>.
          </p>
          <p class="mb-1">
            <code class="math-highlight">5409 ≡ 5 + 4 + 0 + 9 = 18 ≡ 0 (mod 9)</code>
          </p>
          <p class="mb-0">
            Logo, o número é divisível por 9.
          </p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Congruências e criptografia" :level="2">
        <p>
          A aritmética modular é um dos pilares matemáticos da
          <strong>criptografia</strong>.
          Ao trabalhar num conjunto finito de restos, torna-se possível criar
          transformações previsíveis para quem tem a chave, mas difíceis de inverter
          para quem não a possui.
        </p>

        <InfoBox type="info" title="Ideia-chave">
          <ul class="mb-0">
            <li>As mensagens são transformadas usando operações módulo <code>n</code>.</li>
            <li>Os resultados permanecem sempre dentro de um conjunto finito.</li>
            <li>A segurança surge da complexidade de inverter essas operações.</li>
          </ul>
        </InfoBox>

        <p class="mt-2">
          Um dos exemplos históricos mais conhecidos de aplicação destes princípios
          é a <strong>máquina Enigma</strong>, usada durante a Segunda Guerra Mundial.
        </p>

        <div class="mt-3">
          <router-link :to="{ name: 'congruences-simulation' }" class="btn btn-primary">
            Explorar a Enigma e a Criptografia
          </router-link>
        </div>
      </AcademicSection>

      <AcademicSection title="Referências" :level="2">
        <ul>
          <li>Burton, <em>Elementary Number Theory</em></li>
          <li>Singh, <em>The Code Book</em></li>
          <li>Kahn, <em>The Codebreakers</em></li>
        </ul>
      </AcademicSection>

    </AcademicSection>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'

export default {
  name: 'Congruences',
  components: { AcademicSection, InfoBox }
}
</script>

<style scoped>
.math-highlight {
  color: var(--bs-primary);
  font-size: 1.15rem;
  font-weight: 600;
}
</style>
