<template>
  <div class="page-content">
    <academic-section title="Divisibilidade, Euclides e Primos" icon="bi-hash" :level="1">

      <academic-section title="Divisibilidade (ideia-base)" :level="2">
        <p>
          Dizemos que um inteiro <code class="math-highlight">a</code> é divisível por
          <code class="math-highlight">b</code> (com <code class="math-highlight">b ≠ 0</code>)
          se existir um inteiro <code class="math-highlight">k</code> tal que
          <code class="math-highlight">a = b·k</code>. Escrevemos <code class="math-highlight">b | a</code>.
        </p>

        <info-box type="example" title="Exemplos rápidos">
          <ul class="mb-0">
            <li><code class="math-highlight">3 | 21</code> porque <code class="math-highlight">21 = 3·7</code></li>
            <li><code class="math-highlight">4 ∤ 14</code> porque não existe inteiro <code class="math-highlight">k</code> com <code class="math-highlight">14 = 4·k</code></li>
          </ul>
        </info-box>
      </academic-section>

      <academic-section title="MDC e o algoritmo de Euclides" :level="2">
        <p>
          O <strong>MDC</strong> (máximo divisor comum) de dois inteiros positivos
          <code class="math-highlight">a</code> e <code class="math-highlight">b</code>
          é o maior inteiro que divide ambos.
        </p>

        <p>
          O <strong>algoritmo de Euclides</strong> calcula o MDC de forma eficiente,
          usando divisões sucessivas com resto.
        </p>

        <info-box type="formula" title="Regra-chave">
          <div>
            Se <code class="math-highlight">a = bq + r</code> (com <code class="math-highlight">0 ≤ r &lt; b</code>),
            então <code class="math-highlight">MDC(a,b) = MDC(b,r)</code>.
          </div>
        </info-box>

        <info-box type="example" title="Exemplo: MDC(252, 105)">
          <ul class="mb-0">
            <li><code class="math-highlight">252 = 105·2 + 42</code></li>
            <li><code class="math-highlight">105 = 42·2 + 21</code></li>
            <li><code class="math-highlight">42 = 21·2 + 0</code> ⇒ <strong>MDC = 21</strong></li>
          </ul>
        </info-box>

        <div class="mt-3">
          <router-link :to="{ name: 'divisibility-simulation' }" class="btn btn-primary">
            Ver Simulação: Euclides passo a passo
          </router-link>
        </div>
      </academic-section>

      <academic-section title="Primos e fatorização" :level="2">
        <p>
          Um número natural maior que 1 é <strong>primo</strong> se tiver exatamente dois divisores:
          <strong>1</strong> e ele próprio. Caso contrário é <strong>composto</strong>.
        </p>

        <p>
          A <strong>fatorização em primos</strong> consiste em escrever um número como produto de primos.
          Esta decomposição é fundamental em matemática e em aplicações.
        </p>

        <info-box type="example" title="Exemplo: fatorizar 84">
          <p class="mb-2">
            <code class="math-highlight">84 = 2·42 = 2·2·21 = 2·2·3·7</code>
          </p>
          <p class="mb-0">
            Logo <code class="math-highlight">84 = 2² · 3 · 7</code>.
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Porque é que os primos importam?" :level="2">
        <p>
          Os primos são os “blocos de construção” dos números naturais, porque qualquer número
          (maior que 1) pode ser decomposto em produto de primos.
        </p>

        <info-box type="info" title="Aplicação (visão de alto nível)">
          <p class="mb-0">
            Em criptografia moderna, primos grandes são usados para construir chaves seguras,
            porque certos problemas associados à fatorização tornam-se impraticáveis em grande escala.
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Referências" :level="2">
        <ul>
          <li>Burton, <em>Elementary Number Theory</em></li>
          <li>Rosen, <em>Discrete Mathematics and Its Applications</em></li>
        </ul>
      </academic-section>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'

export default {
  name: 'DivisibilidadePrimos',
  components: { AcademicSection, InfoBox }
}
</script>

<style scoped>
.math-highlight {
  color: var(--bs-primary);
  font-weight: 600;
}
</style>
