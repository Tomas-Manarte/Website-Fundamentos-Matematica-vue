<template>
  <div class="page-content">
    <academic-section title="Estruturas Algébricas" icon="bi-collection-fill" :level="1">

      <academic-section title="O que é uma estrutura algébrica" :level="2">
        <p>Uma <strong>estrutura algébrica</strong> é, de forma simples, um par (<em>S</em>, ∘) onde <em>S</em> é um conjunto e ∘ é uma operação binária sobre <em>S</em>.</p>
        <p>Escrevemos: <strong>(S, ∘)</strong>. A operação tem a forma
          <code class="math-highlight">∘ : S × S → S</code>, o que significa que aplicar ∘ a dois elementos de <em>S</em> produz outro elemento de <em>S</em> (fecho).</p>

        <info-box type="example" title="Exemplo simples">
          <table class="table table-sm">
            <thead>
              <tr><th>Conjunto S</th><th>Operação ∘</th><th>Resultado</th></tr>
            </thead>
            <tbody>
              <tr><td>Números inteiros</td><td>+</td><td>Inteiros</td></tr>
              <tr><td>Funções</td><td>Composição</td><td>Função</td></tr>
              <tr><td>Rotações</td><td>Aplicar uma após outra</td><td>Rotação</td></tr>
            </tbody>
          </table>
        </info-box>
      </academic-section>

      <academic-section title="Operações e composição" :level="2">
        <p>As operações podem ser compostas — por exemplo, para funções <code class="math-highlight">f</code> e <code class="math-highlight">g</code>,</p>
        <p class="mb-2"><code class="math-highlight">(f ∘ g)(x) = f(g(x))</code></p>
        <p>Operações podem ser repetidas; a ordem em que aplicamos transformações normalmente importa.</p>

        <div class="mt-2">
          <strong>Exemplo curto:</strong>
          <p>Rodar 90° quatro vezes devolve o objeto à posição inicial.</p>
        </div>

        <info-box type="example" title="Esquema de composição">
          <svg viewBox="0 0 720 120" width="100%" height="90" preserveAspectRatio="xMidYMid meet"
               xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
                <path d="M0 0 L10 5 L0 10 z" fill="#333" />
              </marker>
            </defs>

            <!-- x -->
            <rect x="20" y="30" width="110" height="60" rx="10" fill="#f8f9fa" stroke="#333"/>
            <text x="75" y="60" text-anchor="middle" dominant-baseline="middle" font-size="14">x</text>

            <!-- -> g -->
            <line x1="130" y1="60" x2="170" y2="60" stroke="#333" stroke-width="2" marker-end="url(#arrow)"/>
            <rect x="180" y="30" width="110" height="60" rx="10" fill="#f8f9fa" stroke="#333"/>
            <text x="235" y="60" text-anchor="middle" dominant-baseline="middle" font-size="14">g</text>

            <!-- -> g(x) -->
            <line x1="290" y1="60" x2="330" y2="60" stroke="#333" stroke-width="2" marker-end="url(#arrow)"/>
            <rect x="340" y="30" width="130" height="60" rx="10" fill="#f8f9fa" stroke="#333"/>
            <text x="405" y="60" text-anchor="middle" dominant-baseline="middle" font-size="14">g(x)</text>

            <!-- -> f -->
            <line x1="470" y1="60" x2="510" y2="60" stroke="#333" stroke-width="2" marker-end="url(#arrow)"/>
            <rect x="520" y="30" width="110" height="60" rx="10" fill="#f8f9fa" stroke="#333"/>
            <text x="575" y="60" text-anchor="middle" dominant-baseline="middle" font-size="14">f</text>

            <!-- -> f(g(x)) -->
            <line x1="630" y1="60" x2="670" y2="60" stroke="#333" stroke-width="2" marker-end="url(#arrow)"/>
            <rect x="680" y="30" width="170" height="60" rx="10" fill="#f8f9fa" stroke="#333"/>
            <text x="765" y="60" text-anchor="middle" dominant-baseline="middle" font-size="14">f(g(x))</text>
          </svg>

          <div class="small text-muted mt-1">
            Primeiro aplicamos <strong>g</strong>, depois aplicamos <strong>f</strong> ao resultado.
          </div>
        </info-box>

          <div class="mt-2 small">
          <div>Em geral, <code class="math-highlight">f ∘ g ≠ g ∘ f</code> — a ordem importa.</div>
        </div>
      </academic-section>

      <academic-section title="Grupos (visão geral)" :level="2">
        <p>Intuitivamente, um <strong>grupo</strong> é uma estrutura onde existe uma operação que podemos aplicar e desfazer. A ideia central é a existência de identidade e inversos:</p>
        <info-box type="formula" title="Propriedades-chave">
          <div><code class="math-highlight">a ∘ e = a</code> — existe um elemento neutro <code class="math-highlight">e</code></div>
          <div class="mt-2"><code class="math-highlight">a ∘ a<sup>-1</sup> = e</code> — cada elemento tem um inverso</div>
        </info-box>
        
        <info-box type="example" title="Exemplo: rotações">
          <p>Rodar 90° quatro vezes devolve o objeto à posição inicial.</p>
          <p><code class="math-highlight">90° ∘ 90° ∘ 90° ∘ 90° = identidade</code></p>
        </info-box>
        <p>Estas ideias explicam porque podemos compor transformações e voltar atrás quando necessário.</p>
      </academic-section>

      <academic-section title="Estruturas algébricas e transformações geométricas" :level="2">
        <p>Muitas estruturas algébricas são formadas por transformações geométricas: rotações, reflexões e simetrias compõem um conjunto de transformações que se comportam como uma estrutura.</p>
        <p>Falamos de <em>isometrias</em> quando essas transformações preservam distâncias — isto é, reorganizam sem deformar.</p>

        <div class="mt-2 d-flex align-items-center gap-3">
          <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="10" width="25" height="25" fill="#0d6efd" />
            <g transform="translate(45,0) rotate(25 12.5 12.5)">
              <rect x="10" y="10" width="25" height="25" fill="#0d6efd" opacity="0.85" />
            </g>
          </svg>
          <div>
            <div><strong>Mesma forma, nova posição</strong></div>
            <div class="text-muted">A álgebra não estuda a forma — estuda as regras da transformação.</div>
          </div>
        </div>
      </academic-section>

      <academic-section title="O papel dos conjuntos infinitos" :level="2">
        <p>Em conjuntos finitos, podemos seleccionar elementos de forma construtiva (um algoritmo simples). Em conjuntos infinitos, muitas selecções exigem um princípio extra.</p>
        <p>O <strong>Axioma da Escolha</strong> permite fazer selecções de colecções infinitas sem indicar um método concreto; serve para resultados teóricos e construções que seriam difíceis de descrever explicitamente.</p>

        <info-box type="example" title="Comparação: finito × infinito">
          <div class="row">
            <div class="col-md-6">
              <h6 class="mb-2">Conjunto finito</h6>
              <ul class="small">
                <li>Podemos listar ou percorrer elementos</li>
                <li>Seleção por método explícito (algoritmo simples)</li>
                <li>Exemplos: {1,2,3}, alunos numa turma</li>
              </ul>
            </div>

            <div class="col-md-6">
              <h6 class="mb-2">Conjunto infinito</h6>
              <ul class="small">
                <li>Nem sempre existe uma lista completa</li>
                <li>Algumas escolhas exigem um princípio adicional</li>
                <li>Exemplos: ℕ, ℝ, pontos de uma esfera</li>
              </ul>
            </div>
          </div>

          <div class="small text-muted mt-2">
            No infinito, certas seleções não podem ser definidas por um algoritmo simples.
          </div>
        </info-box>

        <info-box type="info" title="Ideia-chave do módulo (numa frase)">
          <p class="mb-1">
            Uma estrutura algébrica descreve <strong>regras de combinação</strong> (operações) e como essas regras
            se comportam quando as repetimos (composição) — frequentemente em transformações geométricas.
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Ligação ao paradox e simulação" :level="2">
        <p>Sem provar nada, o paradoxo surge da combinação de:</p>
        <ul>
          <li>estruturas algébricas (grupos de transformações),</li>
          <li>transformações geométricas (rotações, permutações),</li>
          <li>comportamento de conjuntos infinitos (Axioma da Escolha).</li>
        </ul>
        <p><strong>Importante:</strong> Não envolve duplicação física nem violação de leis da física — é um fenómeno matemático sobre conjuntos e transformações.</p>

        <p class="mt-3">Segue-se uma simulação interativa que ilustra como decomposições e permutações podem reorganizar pontos. A simulação não é uma prova formal, mas ajuda a entender o mecanismo algébrico subjacente.</p>

        <div class="mt-3">
          <router-link :to="{ name: 'algebra-simulation' }" class="btn btn-primary">
            Ver Simulação: Banach–Tarski
          </router-link>
        </div>
      </academic-section>

      <academic-section title="Referências académicas" :level="2">
        <ul>
          <li>Wagon, The Banach–Tarski Paradox</li>
          <li>Gallian, Contemporary Abstract Algebra</li>
          <li>Tao, An Introduction to Measure Theory</li>
        </ul>
      </academic-section>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'

export default {
  name: 'Algebra',
  components: { AcademicSection, InfoBox }
}
</script>

<style scoped>
/* No changes to global styles — keep project visual identity */

.math-highlight {
  color: var(--bs-primary);
  font-size: 1.15rem;
  font-weight: 600;
}
</style>
