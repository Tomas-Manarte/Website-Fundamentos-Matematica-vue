<template>
  <div class="page-content">
    <academic-section 
      title="Divisibilidade, Euclides e Primos" 
      subtitle="A teoria de Euclides na aritmética dos números inteiros"
      icon="bi-diagram-3" 
      :level="1">
      <!-- Conteúdo da página de Divisibilidade, Euclides e Primos -->
    
    
      <AcademicSection
        title="Divisibilidade e Propriedades Fundamentais"
        :level="2"
        :numbered="true"
      >
        <p>
          A <strong>divisibilidade</strong> constitui um dos conceitos fundamentais da teoria dos números,
          estabelecendo relações estruturais entre números inteiros. Este conceito é essencial para compreender
          a estrutura multiplicativa dos números e forma a base para algoritmos criptográficos modernos e
          teoria algébrica avançada.
        </p>

        <p>
          Dizemos que um inteiro <em>a</em> divide um inteiro <em>b</em> (denotado por <em>a | b</em>) se
          existe um inteiro <em>k</em> tal que <em>b = ka</em>. Esta relação estabelece uma estrutura
          ordenada parcial no conjunto dos números inteiros positivos e permite classificar números
          através das suas propriedades divisivas.
        </p>

        <InfoBox type="definition" title="Propriedades Fundamentais da Divisibilidade">
          <ol>
            <li>
              <strong>Reflexividade:</strong> Para todo inteiro <em>a</em>, tem-se <em>a | a</em>
            </li>
            <li>
              <strong>Transitividade:</strong> Se <em>a | b</em> e <em>b | c</em>, então <em>a | c</em>
            </li>
            <li>
              <strong>Combinação Linear:</strong> Se <em>a | b</em> e <em>a | c</em>, então <em>a | (bx + cy)</em>
              para quaisquer inteiros <em>x</em> e <em>y</em>
            </li>
            <li>
              <strong>Divisão por Unidade:</strong> Para todo inteiro <em>a</em>, tem-se <em>1 | a</em> e <em>a | 0</em>
            </li>
            <li>
              <strong>Antisimetria Parcial:</strong> Se <em>a | b</em> e <em>b | a</em>, então <em>a = ±b</em>
            </li>
          </ol>

          <p class="mt-3">
            <em>
              Estas propriedades formam a base axiomática da teoria da divisibilidade e são fundamentais
              para a demonstração de teoremas mais avançados em teoria dos números.
            </em>
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Algoritmo de Euclides</h4>
        <p>
          O <strong>Algoritmo de Euclides</strong>, descrito nos "Elementos" de Euclides (c. 300 a.C.),
          constitui um dos algoritmos mais antigos e elegantes da matemática. Este método eficiente
          determina o máximo divisor comum (MDC) de dois números inteiros através de divisões sucessivas.
        </p>

        <InfoBox type="theorem" title="Algoritmo de Euclides">
          <p><strong>Procedimento:</strong> Para calcular mdc(a, b) com a ≥ b > 0:</p>
          <ol>
            <li>Divida <em>a</em> por <em>b</em>, obtendo quociente <em>q</em> e resto <em>r</em>: <em>a = bq + r</em> com <em>0 ≤ r < b</em></li>
            <li>Se <em>r = 0</em>, então mdc(a, b) = b</li>
            <li>Caso contrário, substitua <em>a</em> por <em>b</em> e <em>b</em> por <em>r</em>, e repita o processo</li>
          </ol>

          <p class="mt-3"><strong>Exemplo:</strong> Calcular mdc(252, 105)</p>
          <ul class="small">
            <li>252 = 105 × 2 + 42</li>
            <li>105 = 42 × 2 + 21</li>
            <li>42 = 21 × 2 + 0</li>
            <li>Portanto, mdc(252, 105) = 21</li>
          </ul>

          <p class="mt-3">
            <em>
              A complexidade do algoritmo é O(log min(a, b)), tornando-o extremamente eficiente
              mesmo para números muito grandes, sendo fundamental em criptografia moderna.
            </em>
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Números Primos</h4>
        <p>
          Um <strong>número primo</strong> é um inteiro maior que 1 que possui exatamente dois divisores
          positivos distintos: 1 e ele próprio. Os números primos constituem os "átomos" da aritmética,
          já que todo número inteiro maior que 1 pode ser expresso de forma única como produto de primos.
        </p>

        <InfoBox type="success" title="Propriedades e Teoremas sobre Números Primos">
          <p><strong>Teorema Fundamental da Aritmética:</strong></p>
          <p class="small">
            Todo inteiro n > 1 pode ser escrito de forma única (a menos da ordem dos fatores) como
            produto de números primos: n = p₁^(a₁) × p₂^(a₂) × ... × pₖ^(aₖ)
          </p>

          <hr />

          <p><strong>Infinitude dos Primos (Euclides):</strong></p>
          <p class="small">
            Existem infinitos números primos. A demonstração clássica de Euclides utiliza redução ao
            absurdo: se existissem apenas finitos primos p₁, p₂, ..., pₙ, o número N = p₁p₂...pₙ + 1
            seria primo ou divisível por um primo não na lista, contradição.
          </p>

          <hr />

          <p><strong>Crivo de Eratóstenes:</strong></p>
          <p class="small">
            Algoritmo eficiente para encontrar todos os primos até um dado número n. Elimina-se
            sucessivamente os múltiplos de cada primo, começando por 2.
          </p>

          <hr />

          <div class="row mt-3">
            <div class="col-md-6">
              <p><strong>Aplicações Modernas:</strong></p>
              <ul class="small">
                <li>Criptografia RSA</li>
                <li>Funções hash criptográficas</li>
                <li>Geração de números pseudo-aleatórios</li>
                <li>Códigos de correção de erros</li>
              </ul>
            </div>
            <div class="col-md-6">
              <p><strong>Problemas em Aberto:</strong></p>
              <ul class="small">
                <li>Conjetura de Goldbach</li>
                <li>Hipótese de Riemann</li>
                <li>Existência de infinitos primos gêmeos</li>
                <li>Distribuição de primos</li>
              </ul>
            </div>
          </div>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Fatorização em Números Primos</h4>
        <p>
          A <strong>fatorização em números primos</strong> é o processo de decompor um número inteiro
          positivo no produto de números primos. Este processo é único para cada número (exceto pela ordem
          dos fatores) conforme garante o Teorema Fundamental da Aritmética, e constitui a base de muitos
          algoritmos criptográficos modernos.
        </p>

        <InfoBox type="info" title="Métodos de Fatorização">
          <p><strong>Divisão por Tentativa (Trial Division):</strong></p>
          <p class="small">
            O método mais simples consiste em testar sucessivamente a divisibilidade por números primos
            até √n. Se n não for divisível por nenhum primo até √n, então n é primo.
          </p>

          <p class="mt-3"><strong>Exemplo:</strong> Fatorizar 360</p>
          <ul class="small">
            <li>360 ÷ 2 = 180 → fator: 2</li>
            <li>180 ÷ 2 = 90 → fator: 2</li>
            <li>90 ÷ 2 = 45 → fator: 2</li>
            <li>45 ÷ 3 = 15 → fator: 3</li>
            <li>15 ÷ 3 = 5 → fator: 3</li>
            <li>5 é primo → fator: 5</li>
            <li><strong>Resultado: 360 = 2³ × 3² × 5</strong></li>
          </ul>

          <hr />

          <p><strong>Complexidade Computacional:</strong></p>
          <div class="row">
            <div class="col-md-6">
              <p class="small"><u>Algoritmos Clássicos:</u></p>
              <ul class="small">
                <li><strong>Divisão por tentativa:</strong> O(√n)</li>
                <li><strong>Rho de Pollard:</strong> O(n^(1/4))</li>
                <li><strong>Curvas elíticas:</strong> sub-exponencial</li>
              </ul>
            </div>
            <div class="col-md-6">
              <p class="small"><u>Implicações:</u></p>
              <ul class="small">
                <li>Fatorizar números grandes é computacionalmente difícil</li>
                <li>Base da segurança RSA</li>
                <li>Computação quântica pode quebrar RSA (Algoritmo de Shor)</li>
              </ul>
            </div>
          </div>

          <hr />

          <p class="mt-3"><strong>Aplicações da Fatorização:</strong></p>
          <ul class="small">
            <li><strong>Criptografia:</strong> RSA baseia-se na dificuldade de fatorizar produtos de primos grandes</li>
            <li><strong>Simplificação de Frações:</strong> MDC obtido através da fatorização prima</li>
            <li><strong>Resolução de Congruências:</strong> Teorema Chinês dos Restos utiliza fatorização</li>
            <li><strong>Teoria dos Números:</strong> Estudo de propriedades multiplicativas dos inteiros</li>
          </ul>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Teste de Primalidade</h4>
        <p>
          Determinar se um número é primo é fundamental em criptografia e teoria dos números. Existem
          diversos métodos com diferentes níveis de eficiência e certeza.
        </p>

        <InfoBox type="theorem" title="Métodos de Teste de Primalidade">
          <p><strong>1. Teste Determinístico (Trial Division):</strong></p>
          <p class="small">
            Para verificar se n é primo, testa-se divisibilidade por todos os primos até √n.
            Complexidade: O(√n), garantia: 100% certeza.
          </p>

          <hr />

          <p><strong>2. Teste de Fermat (Probabilístico):</strong></p>
          <p class="small">
            Baseado no Pequeno Teorema de Fermat: se p é primo e a não é divisível por p,
            então a^(p-1) ≡ 1 (mod p). Rápido mas existem números compostos que passam (números de Carmichael).
          </p>

          <hr />

          <p><strong>3. Teste de Miller-Rabin (Probabilístico):</strong></p>
          <p class="small">
            Versão melhorada do teste de Fermat que evita os números de Carmichael. Com k iterações,
            a probabilidade de erro é no máximo 4^(-k). Usado em aplicações práticas de criptografia.
          </p>

          <hr />

          <p><strong>4. Teste AKS (Determinístico Polinomial):</strong></p>
          <p class="small">
            Descoberto em 2002 por Agrawal, Kayal e Saxena. Primeiro teste determinístico com
            complexidade polinomial: O((log n)^12). Importância teórica, mas na prática Miller-Rabin é mais rápido.
          </p>
        </InfoBox>
      </AcademicSection>

      <!-- Exemplo Prático -->
      <InfoBox type="note" title="Exemplo Prático">
        <p>
          Explore interativamente o Algoritmo de Euclides, teste de primalidade e visualize a
          distribuição de números primos através de simulações práticas.
        </p>
        <p class="small text-muted">
          Simulações interativas disponíveis para exploração prática dos conceitos.
        </p>
        <div class="mt-2">
          <button class="btn btn-outline-secondary btn-sm" @click="goToSimulation">
            <i class="bi bi-arrow-right-circle me-1"></i>Explorar Simulações
          </button>
        </div>
      </InfoBox>

      <!-- Referências -->
      <AcademicSection title="Referências" :level="2" :numbered="true">
        <Reference
          authors="Euclides"
          :year="-300"
          title="Os Elementos"
          publisher="Dover Publications"
          location="New York"
          type="book"
          style="apa"
        />
        <Reference
          authors="Hardy, G. H., & Wright, E. M."
          :year="2008"
          title="An Introduction to the Theory of Numbers"
          publisher="Oxford University Press"
          location="Oxford"
          type="book"
          url="https://global.oup.com/academic/product/an-introduction-to-the-theory-of-numbers-9780199219858"
          style="apa"
        />
        <Reference
          authors="Rosen, K. H."
          :year="2019"
          title="Elementary Number Theory and Its Applications"
          publisher="Pearson"
          location="Boston"
          :edition="7"
          type="book"
          style="apa"
        />
        <Reference
          authors="Knuth, D. E."
          :year="1997"
          title="The Art of Computer Programming, Volume 2: Seminumerical Algorithms"
          publisher="Addison-Wesley"
          location="Reading, MA"
          :edition="3"
          type="book"
          style="apa"
        />
        <Reference
          authors="Ribenboim, P."
          :year="2004"
          title="The Little Book of Bigger Primes"
          publisher="Springer"
          location="New York"
          :edition="2"
          type="book"
          url="https://doi.org/10.1007/978-0-387-20169-6"
          style="apa"
        />
      </AcademicSection>

      <div class="d-flex justify-content-end mt-4">
        <button class="btn btn-iscte" @click="goToSimulation">
          <i class="bi bi-play-circle me-2"></i>Ver Simulações de Divisibilidade
        </button>
      </div>
    </academic-section>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
import Reference from '../../ui/Reference.vue'

const router = useRouter()

const goToSimulation = () => {
  router.push('/divisibility-simulation-intro')
}
</script>

<script>
export default {
  name: 'DivisibilityEuclidPrimes'
}
</script>

<style scoped>
/* Adicione estilos específicos da página DivisibilityEuclidPrimes aqui se necessário */
</style>
