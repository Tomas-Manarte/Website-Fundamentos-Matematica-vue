<template>
  <div class="page-content">
    <academic-section 
      title="Álgebra: Convergência e Divisão Euclidiana"
      subtitle="Fundamentos algébricos com aplicações em análise e teoria dos números"
      icon="bi-infinity"
      :level="1">
      <academic-section 
        title="Convergência de Sequências e Séries"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p>A <strong>convergência</strong> é um conceito fundamental em análise matemática que descreve o comportamento de sequências e séries quando o número de termos tende para infinito. Uma sequência converge para um limite L se, para qualquer epsilon maior que 0, existe um N tal que a diferença entre o termo e L é menor que epsilon para todo n maior que N.</p>
            <p>As <strong>séries</strong> são somas infinitas de termos de uma sequência. A convergência de séries é crucial em muitas áreas da matemática, desde o cálculo até a análise funcional e a teoria da probabilidade.</p>
            <p>Os testes de convergência, como o teste da razão, teste da raiz e teste integral, fornecem ferramentas poderosas para determinar se uma série converge ou diverge sem calcular explicitamente a soma.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="convergence-visual">
              <svg width="180" height="160" viewBox="0 0 180 160">
                <!-- Eixos -->
                <line x1="20" y1="140" x2="160" y2="140" stroke="black" stroke-width="1"/>
                <line x1="20" y1="140" x2="20" y2="20" stroke="black" stroke-width="1"/>
                
                <!-- Limite L -->
                <line x1="20" y1="60" x2="160" y2="60" stroke="red" stroke-width="2" stroke-dasharray="5,5"/>
                <text x="165" y="65" text-anchor="start" font-size="12" fill="red">L</text>
                
                <!-- Sequência convergente -->
                <circle cx="30" cy="100" r="2" fill="blue"/>
                <circle cx="40" cy="80" r="2" fill="blue"/>
                <circle cx="50" cy="70" r="2" fill="blue"/>
                <circle cx="60" cy="65" r="2" fill="blue"/>
                <circle cx="70" cy="62" r="2" fill="blue"/>
                <circle cx="80" cy="61" r="2" fill="blue"/>
                <circle cx="90" cy="60.5" r="2" fill="blue"/>
                <circle cx="100" cy="60.2" r="2" fill="blue"/>
                <circle cx="110" cy="60.1" r="2" fill="blue"/>
                <circle cx="120" cy="60" r="2" fill="blue"/>
                <circle cx="130" cy="60" r="2" fill="blue"/>
                <circle cx="140" cy="60" r="2" fill="blue"/>
                
                <!-- Labels -->
                <text x="90" y="155" text-anchor="middle" font-size="10">n</text>
                <text x="5" y="100" text-anchor="middle" font-size="10">aₙ</text>
              </svg>
              <p class="small text-muted mt-2 mb-0" style="font-size: 0.75rem;">
                <strong>Convergência de Sequência</strong><br>
                <small>lim(n→∞) aₙ = L</small><br>
                <small class="text-primary">Comportamento assintótico</small>
              </p>
            </div>
          </div>
        </div>
        <info-box type="definition" title="Definições Fundamentais">
          <p><strong>Sequência:</strong> Uma função f: ℕ → ℝ, geralmente denotada {aₙ} = {a₁, a₂, a₃, ...}</p>
          <p><strong>Convergência:</strong> lim(n→∞) a_n = L se para todo ε &gt; 0, existe N tal que n &gt; N implica |a_n - L| &lt; ε</p>
          <p><strong>Série:</strong> Σ(n=1 to ∞) aₙ = a₁ + a₂ + a₃ + ... (soma infinita)</p>
          <p><strong>Convergência Absoluta:</strong> Se Σ|aₙ| converge, então Σaₙ converge</p>
        </info-box>
      </academic-section>

      <academic-section title="Testes de Convergência para Séries" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Teste da Razão (D'Alembert)">
              <p>Para a série Σa_n, seja:</p>
              <p><strong>L = lim(n→∞) |a_(n+1)/a_n|</strong></p>
              <ul class="small">
                <li>Se L &lt; 1: a série converge</li>
                <li>Se L &gt; 1: a série diverge</li>
                <li>Se L = 1: teste inconclusivo</li>
              </ul>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Teste da Raiz (Cauchy)">
              <p>Para a série Σa_n, seja:</p>
              <p><strong>L = lim(n→∞) n-ésima raiz de |a_n|</strong></p>
              <ul class="small">
                <li>Se L &lt; 1: a série converge</li>
                <li>Se L &gt; 1: a série diverge</li>
                <li>Se L = 1: teste inconclusivo</li>
              </ul>
            </info-box>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Teste Integral">
              <p>Se f(x) é positiva, contínua e decrescente para x ≥ 1, então:</p>
              <p><strong>Σ(n=1 to ∞) f(n) e ∫₁^∞ f(x)dx</strong></p>
              <p>convergem ou divergem simultaneamente.</p>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Teste da Comparação">
              <p>Para séries Σaₙ e Σbₙ com aₙ, bₙ ≥ 0:</p>
              <p>Se <strong>0 ≤ aₙ ≤ bₙ</strong> e Σbₙ converge, então Σaₙ converge.</p>
              <p>Se aₙ ≥ bₙ ≥ 0 e Σbₙ diverge, então Σaₙ diverge.</p>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section 
        title="Divisão Euclidiana e Algoritmo de Euclides"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p>A <strong>divisão euclidiana</strong> é um dos teoremas fundamentais da aritmética. Para quaisquer inteiros a e b com b &gt; 0, existem únicos inteiros q (quociente) e r (resto) tais que a = bq + r, onde 0 ≤ r &lt; b.</p>
            <p>O <strong>algoritmo de Euclides</strong> utiliza sucessivas divisões euclidianas para encontrar o máximo divisor comum (mdc) de dois números. Este algoritmo é extremamente eficiente e forma a base de muitos algoritmos em teoria dos números e criptografia.</p>
            <p>As aplicações incluem simplificação de frações, resolução de equações diofantinas e algoritmos criptográficos como RSA.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="euclidean-visual p-3 border rounded bg-light">
              <div class="mb-2">
                <strong>Exemplo: mdc(48, 18)</strong>
              </div>
              <div class="small text-start">
                <div>48 = 18 × 2 + 12</div>
                <div>18 = 12 × 1 + 6</div>
                <div>12 = 6 × 2 + 0</div>
                <div class="text-success fw-bold">mdc(48, 18) = 6</div>
              </div>
            </div>
          </div>
        </div>

        <info-box type="note" title="Teorema da Divisão Euclidiana">
          <p><strong>Teorema:</strong> Dados inteiros a e b com b > 0, existem únicos q, r ∈ ℤ tais que:</p>
          <p class="text-center"><strong>a = bq + r, onde 0 ≤ r &lt; b</strong></p>
          <p><strong>Prova:</strong> A existência segue do princípio da boa ordenação, e a unicidade é provada por contradição.</p>
        </info-box>
      </academic-section>

      <academic-section title="Algoritmo de Euclides Estendido" :level="2">
        <info-box type="formula" title="Identidade de Bézout">
          <p>Para inteiros a e b, o algoritmo de Euclides estendido encontra inteiros x e y tais que:</p>
          <p class="text-center"><strong>ax + by = mdc(a,b)</strong></p>
          <p>Esta identidade é fundamental para resolver equações diofantinas e construir algoritmos criptográficos.</p>
        </info-box>

        <div class="row">
          <div class="col-md-6">
            <info-box type="note" title="Aplicações Práticas">
              <ul>
                <li><strong>Criptografia:</strong> Algoritmo RSA</li>
                <li><strong>Frações:</strong> Simplificação automática</li>
                <li><strong>Equações:</strong> Soluções de ax + by = c</li>
                <li><strong>Calendários:</strong> Cálculos de periodicidade</li>
              </ul>
            </info-box>
          </div>
          <div class="col-md-6">
            <info-box type="note" title="Complexidade Computacional">
              <p><strong>Tempo:</strong> O(log min(a,b))</p>
              <p><strong>Eficiência:</strong> Muito eficiente mesmo para números grandes</p>
              <p><strong>Propriedade:</strong> Número de passos ≤ 5 × número de dígitos</p>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section title="Preparação para Simulações Interativas" :level="2">
        <p>Na próxima secção, iremos explorar estes conceitos através de simulações que permitem:</p>
        
        <div class="row">
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-graph-up display-6 text-primary mb-2"></i>
              <h6>Visualização de Convergência</h6>
              <p class="small text-muted">Gráficos interativos de sequências e séries convergentes/divergentes</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-calculator display-6 text-success mb-2"></i>
              <h6>Testes de Convergência</h6>
              <p class="small text-muted">Aplicação automática dos testes da razão, raiz e comparação</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-gear display-6 text-warning mb-2"></i>
              <h6>Algoritmo de Euclides</h6>
              <p class="small text-muted">Execução passo-a-passo e visualização do processo</p>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <router-link to="/algebra-simulation" class="btn btn-primary btn-lg">
            Explorar Simulações de Álgebra
            <i class="bi bi-arrow-right ms-2"></i>
          </router-link>
        </div>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';
import InfoBox from '../../ui/InfoBox.vue';

export default {
  name: 'AlgebraSimulationIntro',
  components: {
    AcademicSection,
    InfoBox
  }
}
</script>

<style scoped>
.convergence-visual svg {
  border: 1px solid #ddd;
  border-radius: 0.375rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.euclidean-visual {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  font-family: 'Courier New', monospace;
}
</style>
