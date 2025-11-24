<template>
  <div class="container-fluid p-4">
    <h1 class="mb-4">Simulações de Divisibilidade, Euclides e Primos</h1>
    
    <!-- Algoritmo de Euclides -->
    <AcademicSection title="Algoritmo de Euclides" :level="2">
      <div class="row">
        <div class="col-lg-6">
          <InfoBox type="primary" title="Cálculo do MDC">
            <div class="mb-3">
              <label class="form-label">Primeiro número (a):</label>
              <input v-model.number="euclidA" type="number" min="1" class="form-control" placeholder="Digite um número">
            </div>
            <div class="mb-3">
              <label class="form-label">Segundo número (b):</label>
              <input v-model.number="euclidB" type="number" min="1" class="form-control" placeholder="Digite um número">
            </div>
            <div class="mb-3 d-grid gap-2">
              <button @click="calculateEuclid" class="btn btn-primary">Executar Algoritmo</button>
              <button @click="stepEuclid" class="btn btn-outline-primary" :disabled="!euclidSteps.length">
                Próximo Passo
              </button>
              <button @click="resetEuclid" class="btn btn-outline-secondary">Reset</button>
            </div>
            
            <InfoBox v-if="euclidResult" type="success" title="Resultado" class="mt-3">
              <div><strong>MDC({{ euclidA }}, {{ euclidB }}) = {{ euclidResult.gcd }}</strong></div>
              <div v-if="euclidResult.bezout" class="mt-2">
                <strong>Identidade de Bézout:</strong><br>
                {{ euclidResult.bezout.x }} × {{ euclidA }} + {{ euclidResult.bezout.y }} × {{ euclidB }} = {{ euclidResult.gcd }}
              </div>
            </InfoBox>
          </InfoBox>
        </div>
        
        <div class="col-lg-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Passos do Algoritmo</h5>
            </div>
            <div class="card-body">
              <div class="steps-container">
                <div v-if="euclidSteps.length === 0" class="text-muted">
                  Execute o algoritmo para ver os passos detalhados
                </div>
                <div v-else>
                  <div 
                    v-for="(step, index) in euclidSteps.slice(0, currentStep + 1)" 
                    :key="index"
                    class="step-item"
                    :class="{ 'current-step': index === currentStep }"
                  >
                    <div class="step-number">{{ index + 1 }}</div>
                    <div class="step-content">
                      <div><strong>{{ step.operation }}</strong></div>
                      <div class="small text-muted">{{ step.explanation }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Visualização Geométrica -->
          <div class="card mt-3">
            <div class="card-header">
              <h5 class="mb-0">Representação Geométrica</h5>
            </div>
            <div class="card-body">
              <div ref="euclidCanvas" class="euclid-visualization"></div>
            </div>
          </div>
        </div>
      </div>
    </AcademicSection>

    <!-- Crivo de Eratóstenes -->
    <AcademicSection title="Crivo de Eratóstenes" :level="2">
      <div class="row">
        <div class="col-lg-4">
          <InfoBox type="warning" title="Configuração do Crivo">
            <div class="mb-3">
              <label class="form-label">Limite superior:</label>
              <input v-model.number="sieveLimit" type="number" min="10" max="200" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label">Velocidade da animação:</label>
              <select v-model.number="sieveSpeed" class="form-select">
                <option value="100">Rápida</option>
                <option value="300">Média</option>
                <option value="600">Lenta</option>
              </select>
            </div>
            <div class="mb-3 d-grid gap-2">
              <button @click="startSieve" class="btn btn-warning" :disabled="sieveRunning">
                Iniciar Crivo
              </button>
              <button @click="pauseSieve" class="btn btn-outline-warning" :disabled="!sieveRunning">
                {{ sievePaused ? 'Retomar' : 'Pausar' }}
              </button>
              <button @click="resetSieve" class="btn btn-outline-secondary">Reset</button>
            </div>
          </InfoBox>
          
          <InfoBox v-if="sieveStats" type="info" title="Estatísticas" class="mt-3">
            <div><strong>Números analisados:</strong> {{ sieveStats.analyzed }}</div>
            <div><strong>Primos encontrados:</strong> {{ sieveStats.primesFound }}</div>
            <div><strong>Densidade de primos:</strong> {{ sieveStats.density.toFixed(2) }}%</div>
            <div><strong>Primo atual:</strong> {{ sieveStats.currentPrime }}</div>
          </InfoBox>
        </div>
        
        <div class="col-lg-8">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Grid do Crivo</h5>
            </div>
            <div class="card-body">
              <div class="sieve-grid">
                <div 
                  v-for="n in sieveLimit" 
                  :key="n"
                  class="sieve-number"
                  :class="{
                    'prime': sieveNumbers[n]?.isPrime,
                    'composite': sieveNumbers[n]?.isComposite,
                    'current': sieveNumbers[n]?.isCurrent,
                    'marked': sieveNumbers[n]?.isMarked
                  }"
                >
                  {{ n }}
                </div>
              </div>
            </div>
          </div>
          
          <div class="card mt-3">
            <div class="card-header">
              <h5 class="mb-0">Lista de Primos</h5>
            </div>
            <div class="card-body">
              <div class="primes-list">
                <span v-for="prime in foundPrimes" :key="prime" class="badge bg-success me-1 mb-1">
                  {{ prime }}
                </span>
                <span v-if="foundPrimes.length === 0" class="text-muted">
                  Execute o crivo para encontrar números primos
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AcademicSection>

    <!-- Fatoração Prima -->
    <AcademicSection title="Fatoração Prima" :level="2">
      <div class="row">
        <div class="col-lg-6">
          <InfoBox type="info" title="Número para Fatorar">
            <div class="mb-3">
              <label class="form-label">Número:</label>
              <input v-model.number="factorNumber" type="number" min="2" max="10000" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label">Método:</label>
              <select v-model="factorMethod" class="form-select">
                <option value="trial">Divisão por Tentativa</option>
                <option value="optimized">Otimizado (apenas ímpares)</option>
              </select>
            </div>
            <button @click="factorize" class="btn btn-info">Fatorar</button>
          </InfoBox>
          
          <InfoBox v-if="factorResult" type="success" title="Resultado da Fatoração" class="mt-3">
            <div><strong>{{ factorNumber }} = {{ factorResult.expression }}</strong></div>
            <div class="mt-2"><strong>Fatores únicos:</strong> {{ factorResult.uniqueFactors.join(', ') }}</div>
            <div><strong>Tentativas:</strong> {{ factorResult.attempts }}</div>
            <div><strong>Tempo:</strong> {{ factorResult.time }}ms</div>
            <div><strong>É primo:</strong> {{ factorResult.isPrime ? 'Sim' : 'Não' }}</div>
          </InfoBox>
        </div>
        
        <div class="col-lg-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Árvore de Fatoração</h5>
            </div>
            <div class="card-body">
              <div ref="factorTree" class="factor-tree"></div>
            </div>
          </div>
          
          <InfoBox v-if="factorSteps.length > 0" type="secondary" title="Passos da Fatoração" class="mt-3">
            <div class="factor-steps">
              <div v-for="(step, index) in factorSteps" :key="index" class="step mb-1">
                <small>{{ step }}</small>
              </div>
            </div>
          </InfoBox>
        </div>
      </div>
    </AcademicSection>

    <!-- Testes de Primalidade -->
    <AcademicSection title="Testes de Primalidade" :level="2">
      <div class="row">
        <div class="col-lg-4">
          <InfoBox type="danger" title="Teste de Primalidade">
            <div class="mb-3">
              <label class="form-label">Número a testar:</label>
              <input v-model.number="primalityNumber" type="number" min="2" class="form-control">
            </div>
            <div class="mb-3">
              <label class="form-label">Método de teste:</label>
              <select v-model="primalityMethod" class="form-select">
                <option value="trial">Divisão por Tentativa</option>
                <option value="optimized">Otimizado (√n)</option>
                <option value="fermat">Teste de Fermat</option>
              </select>
            </div>
            <button @click="testPrimality" class="btn btn-danger">Testar Primalidade</button>
          </InfoBox>
          
          <InfoBox v-if="primalityResult" type="success" title="Resultado do Teste" class="mt-3">
            <div class="text-center">
              <div class="display-6 mb-2">
                <i class="bi" :class="primalityResult.isPrime ? 'bi-check-circle-fill text-success' : 'bi-x-circle-fill text-danger'"></i>
              </div>
              <div><strong>{{ primalityNumber }}</strong></div>
              <div class="h5">{{ primalityResult.isPrime ? 'É PRIMO' : 'NÃO É PRIMO' }}</div>
              <div v-if="!primalityResult.isPrime && primalityResult.divisor" class="small">
                Divisível por: {{ primalityResult.divisor }}
              </div>
            </div>
            <div class="mt-3">
              <div><strong>Método:</strong> {{ getMethodName(primalityMethod) }}</div>
              <div><strong>Tentativas:</strong> {{ primalityResult.attempts }}</div>
              <div><strong>Tempo:</strong> {{ primalityResult.time }}ms</div>
            </div>
          </InfoBox>
        </div>
        
        <div class="col-lg-8">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Comparação de Métodos</h5>
            </div>
            <div class="card-body">
              <button @click="runComparison" class="btn btn-outline-primary mb-3">
                Comparar Todos os Métodos
              </button>
              
              <div v-if="comparisonResults.length > 0">
                <div class="table-responsive">
                  <table class="table table-sm">
                    <thead>
                      <tr>
                        <th>Método</th>
                        <th>Resultado</th>
                        <th>Tentativas</th>
                        <th>Tempo (ms)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="result in comparisonResults" :key="result.method">
                        <td>{{ getMethodName(result.method) }}</td>
                        <td>
                          <span class="badge" :class="result.isPrime ? 'bg-success' : 'bg-danger'">
                            {{ result.isPrime ? 'PRIMO' : 'COMPOSTO' }}
                          </span>
                        </td>
                        <td>{{ result.attempts }}</td>
                        <td>{{ result.time }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          
          <div class="card mt-3">
            <div class="card-header">
              <h5 class="mb-0">Gerador de Primos</h5>
            </div>
            <div class="card-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Intervalo inicial:</label>
                  <input v-model.number="primeRangeStart" type="number" min="2" class="form-control">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Intervalo final:</label>
                  <input v-model.number="primeRangeEnd" type="number" min="2" class="form-control">
                </div>
                <div class="col-12">
                  <button @click="generatePrimesInRange" class="btn btn-outline-success">
                    Gerar Primos no Intervalo
                  </button>
                </div>
              </div>
              
              <div v-if="primesInRange.length > 0" class="mt-3">
                <div><strong>Primos encontrados ({{ primesInRange.length }}):</strong></div>
                <div class="primes-range mt-2">
                  <span v-for="prime in primesInRange" :key="prime" class="badge bg-primary me-1 mb-1">
                    {{ prime }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AcademicSection>

    <div class="mt-4 d-flex gap-3">
      <router-link to="/divisibility-simulation-intro" class="btn btn-outline-secondary">
        <i class="bi bi-arrow-left me-2"></i>
        Voltar à Introdução
      </router-link>
      <router-link to="/divisibility-euclid-primes" class="btn btn-outline-primary">
        <i class="bi bi-book me-2"></i>
        Fundamentos Teóricos
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'

// Algoritmo de Euclides
const euclidA = ref(252)
const euclidB = ref(105)
const euclidSteps = ref([])
const euclidResult = ref(null)
const currentStep = ref(-1)
const euclidCanvas = ref(null)

// Crivo de Eratóstenes
const sieveLimit = ref(50)
const sieveSpeed = ref(300)
const sieveNumbers = ref({})
const sieveRunning = ref(false)
const sievePaused = ref(false)
const sieveStats = ref(null)
const foundPrimes = ref([])
let sieveInterval = null

// Fatoração Prima
const factorNumber = ref(60)
const factorMethod = ref('trial')
const factorResult = ref(null)
const factorSteps = ref([])
const factorTree = ref(null)

// Testes de Primalidade
const primalityNumber = ref(97)
const primalityMethod = ref('trial')
const primalityResult = ref(null)
const comparisonResults = ref([])
const primeRangeStart = ref(1)
const primeRangeEnd = ref(50)
const primesInRange = ref([])

// Funções auxiliares
function gcd(a, b) {
  while (b !== 0) {
    const temp = b
    b = a % b
    a = temp
  }
  return a
}

function extendedGcd(a, b) {
  if (b === 0) {
    return { gcd: a, x: 1, y: 0 }
  }
  
  const result = extendedGcd(b, a % b)
  const x = result.y
  const y = result.x - Math.floor(a / b) * result.y
  
  return { gcd: result.gcd, x, y }
}

function isPrimeTrialDivision(n, steps = null) {
  if (n < 2) return { isPrime: false, attempts: 0, divisor: null }
  if (n === 2) return { isPrime: true, attempts: 1, divisor: null }
  if (n % 2 === 0) return { isPrime: false, attempts: 1, divisor: 2 }
  
  let attempts = 1
  for (let i = 3; i <= Math.sqrt(n); i += 2) {
    attempts++
    if (steps) steps.push(`Testando divisão por ${i}`)
    if (n % i === 0) {
      return { isPrime: false, attempts, divisor: i }
    }
  }
  return { isPrime: true, attempts, divisor: null }
}

function modPow(base, exp, mod) {
  let result = 1
  base = base % mod
  while (exp > 0) {
    if (exp % 2 === 1) {
      result = (result * base) % mod
    }
    exp = Math.floor(exp / 2)
    base = (base * base) % mod
  }
  return result
}

// Algoritmo de Euclides
function calculateEuclid() {
  if (!euclidA.value || !euclidB.value) return
  
  euclidSteps.value = []
  currentStep.value = -1
  
  let a = Math.abs(euclidA.value)
  let b = Math.abs(euclidB.value)
  
  // Garantir a >= b
  if (a < b) {
    [a, b] = [b, a]
  }
  
  while (b !== 0) {
    const quotient = Math.floor(a / b)
    const remainder = a % b
    
    euclidSteps.value.push({
      operation: `${a} = ${quotient} × ${b} + ${remainder}`,
      explanation: `Dividindo ${a} por ${b}, obtemos quociente ${quotient} e resto ${remainder}`
    })
    
    a = b
    b = remainder
  }
  
  euclidSteps.value.push({
    operation: `MDC = ${a}`,
    explanation: `Como o resto é 0, o MDC é ${a}`
  })
  
  // Calcular identidade de Bézout
  const bezoutResult = extendedGcd(euclidA.value, euclidB.value)
  
  euclidResult.value = {
    gcd: bezoutResult.gcd,
    bezout: {
      x: bezoutResult.x,
      y: bezoutResult.y
    }
  }
  
  nextTick(() => {
    drawEuclidVisualization()
  })
}

function stepEuclid() {
  if (currentStep.value < euclidSteps.value.length - 1) {
    currentStep.value++
  }
}

function resetEuclid() {
  euclidSteps.value = []
  euclidResult.value = null
  currentStep.value = -1
  if (euclidCanvas.value) {
    euclidCanvas.value.innerHTML = ''
  }
}

function drawEuclidVisualization() {
  if (!euclidCanvas.value || !euclidResult.value) return
  
  euclidCanvas.value.innerHTML = ''
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '300')
  svg.setAttribute('height', '200')
  svg.setAttribute('viewBox', '0 0 300 200')
  
  const a = euclidA.value
  const b = euclidB.value
  const gcd = euclidResult.value.gcd
  
  // Desenhar retângulos representando os números
  const maxVal = Math.max(a, b)
  const scaleA = (200 * a) / maxVal
  const scaleB = (200 * b) / maxVal
  const scaleGcd = (200 * gcd) / maxVal
  
  // Retângulo A
  const rectA = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
  rectA.setAttribute('x', '10')
  rectA.setAttribute('y', '10')
  rectA.setAttribute('width', scaleA)
  rectA.setAttribute('height', '30')
  rectA.setAttribute('fill', '#007bff')
  rectA.setAttribute('opacity', '0.7')
  svg.appendChild(rectA)
  
  const textA = document.createElementNS('http://www.w3.org/2000/svg', 'text')
  textA.setAttribute('x', 10 + scaleA / 2)
  textA.setAttribute('y', '30')
  textA.setAttribute('text-anchor', 'middle')
  textA.setAttribute('fill', 'white')
  textA.textContent = a
  svg.appendChild(textA)
  
  // Retângulo B
  const rectB = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
  rectB.setAttribute('x', '10')
  rectB.setAttribute('y', '50')
  rectB.setAttribute('width', scaleB)
  rectB.setAttribute('height', '30')
  rectB.setAttribute('fill', '#dc3545')
  rectB.setAttribute('opacity', '0.7')
  svg.appendChild(rectB)
  
  const textB = document.createElementNS('http://www.w3.org/2000/svg', 'text')
  textB.setAttribute('x', 10 + scaleB / 2)
  textB.setAttribute('y', '70')
  textB.setAttribute('text-anchor', 'middle')
  textB.setAttribute('fill', 'white')
  textB.textContent = b
  svg.appendChild(textB)
  
  // Retângulo GCD
  const rectGcd = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
  rectGcd.setAttribute('x', '10')
  rectGcd.setAttribute('y', '90')
  rectGcd.setAttribute('width', scaleGcd)
  rectGcd.setAttribute('height', '30')
  rectGcd.setAttribute('fill', '#28a745')
  rectGcd.setAttribute('opacity', '0.7')
  svg.appendChild(rectGcd)
  
  const textGcd = document.createElementNS('http://www.w3.org/2000/svg', 'text')
  textGcd.setAttribute('x', 10 + scaleGcd / 2)
  textGcd.setAttribute('y', '110')
  textGcd.setAttribute('text-anchor', 'middle')
  textGcd.setAttribute('fill', 'white')
  textGcd.textContent = `MDC: ${gcd}`
  svg.appendChild(textGcd)
  
  euclidCanvas.value.appendChild(svg)
}

// Crivo de Eratóstenes
function initializeSieve() {
  sieveNumbers.value = {}
  foundPrimes.value = []
  
  for (let i = 2; i <= sieveLimit.value; i++) {
    sieveNumbers.value[i] = {
      isPrime: false,
      isComposite: false,
      isCurrent: false,
      isMarked: false
    }
  }
}

function startSieve() {
  if (sieveRunning.value) return
  
  initializeSieve()
  sieveRunning.value = true
  sievePaused.value = false
  
  runSieveStep(2)
}

function runSieveStep(currentPrime) {
  if (!sieveRunning.value || currentPrime > Math.sqrt(sieveLimit.value)) {
    // Marcar números restantes como primos
    for (let i = 2; i <= sieveLimit.value; i++) {
      if (!sieveNumbers.value[i].isComposite) {
        sieveNumbers.value[i].isPrime = true
        if (!foundPrimes.value.includes(i)) {
          foundPrimes.value.push(i)
        }
      }
    }
    
    sieveRunning.value = false
    updateSieveStats()
    return
  }
  
  // Marcar o primo atual
  if (!sieveNumbers.value[currentPrime].isComposite) {
    sieveNumbers.value[currentPrime].isPrime = true
    sieveNumbers.value[currentPrime].isCurrent = true
    foundPrimes.value.push(currentPrime)
    
    // Marcar múltiplos como compostos
    let multiple = currentPrime * currentPrime
    const markMultiples = () => {
      if (multiple <= sieveLimit.value && sieveRunning.value && !sievePaused.value) {
        sieveNumbers.value[multiple].isComposite = true
        sieveNumbers.value[multiple].isMarked = true
        multiple += currentPrime
        
        setTimeout(markMultiples, sieveSpeed.value / 4)
      } else {
        // Remover marcação atual e continuar para próximo primo
        sieveNumbers.value[currentPrime].isCurrent = false
        
        let nextPrime = currentPrime + 1
        while (nextPrime <= sieveLimit.value && sieveNumbers.value[nextPrime].isComposite) {
          nextPrime++
        }
        
        updateSieveStats()
        setTimeout(() => runSieveStep(nextPrime), sieveSpeed.value)
      }
    }
    
    setTimeout(markMultiples, sieveSpeed.value)
  } else {
    // Pular para próximo número
    runSieveStep(currentPrime + 1)
  }
}

function pauseSieve() {
  sievePaused.value = !sievePaused.value
}

function resetSieve() {
  sieveRunning.value = false
  sievePaused.value = false
  if (sieveInterval) {
    clearInterval(sieveInterval)
  }
  initializeSieve()
  sieveStats.value = null
}

function updateSieveStats() {
  const analyzed = Object.keys(sieveNumbers.value).length
  const primesFound = foundPrimes.value.length
  const density = analyzed > 0 ? (primesFound / analyzed) * 100 : 0
  const currentPrime = foundPrimes.value[foundPrimes.value.length - 1] || 0
  
  sieveStats.value = {
    analyzed,
    primesFound,
    density,
    currentPrime
  }
}

// Fatoração Prima
function factorize() {
  if (!factorNumber.value || factorNumber.value < 2) return
  
  const startTime = Date.now()
  const steps = []
  const factors = []
  let attempts = 0
  let n = factorNumber.value
  
  if (factorMethod.value === 'trial') {
    // Divisão por tentativa completa
    for (let i = 2; i <= n; i++) {
      attempts++
      while (n % i === 0) {
        factors.push(i)
        steps.push(`${n} ÷ ${i} = ${n / i}`)
        n = n / i
      }
      if (n === 1) break
    }
  } else {
    // Método otimizado
    if (n % 2 === 0) {
      while (n % 2 === 0) {
        factors.push(2)
        steps.push(`${n} ÷ 2 = ${n / 2}`)
        n = n / 2
        attempts++
      }
    }
    
    for (let i = 3; i <= Math.sqrt(n); i += 2) {
      attempts++
      while (n % i === 0) {
        factors.push(i)
        steps.push(`${n} ÷ ${i} = ${n / i}`)
        n = n / i
      }
    }
    
    if (n > 2) {
      factors.push(n)
      steps.push(`${n} é primo`)
    }
  }
  
  const time = Date.now() - startTime
  const uniqueFactors = [...new Set(factors)]
  const expression = factors.join(' × ')
  
  factorSteps.value = steps
  factorResult.value = {
    factors,
    uniqueFactors,
    expression,
    attempts,
    time,
    isPrime: factors.length === 1
  }
  
  nextTick(() => {
    drawFactorTree()
  })
}

function drawFactorTree() {
  if (!factorTree.value || !factorResult.value) return
  
  factorTree.value.innerHTML = ''
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '400')
  svg.setAttribute('height', '300')
  svg.setAttribute('viewBox', '0 0 400 300')
  
  // Desenhar árvore de fatoração
  const factors = factorResult.value.factors
  let level = 0
  let currentNumber = factorNumber.value
  let x = 200
  
  // Raiz da árvore
  const rootCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  rootCircle.setAttribute('cx', x)
  rootCircle.setAttribute('cy', 30)
  rootCircle.setAttribute('r', '20')
  rootCircle.setAttribute('fill', '#007bff')
  svg.appendChild(rootCircle)
  
  const rootText = document.createElementNS('http://www.w3.org/2000/svg', 'text')
  rootText.setAttribute('x', x)
  rootText.setAttribute('y', '35')
  rootText.setAttribute('text-anchor', 'middle')
  rootText.setAttribute('fill', 'white')
  rootText.textContent = currentNumber
  svg.appendChild(rootText)
  
  // Desenhar fatores
  let currentY = 80
  let currentX = x
  
  for (let i = 0; i < factors.length && currentNumber > 1; i++) {
    const factor = factors[i]
    currentNumber = currentNumber / factor
    
    // Linha
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
    line.setAttribute('x1', currentX)
    line.setAttribute('y1', currentY - 30)
    line.setAttribute('x2', currentX - 30)
    line.setAttribute('y2', currentY)
    line.setAttribute('stroke', '#333')
    svg.appendChild(line)
    
    // Fator
    const factorCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    factorCircle.setAttribute('cx', currentX - 30)
    factorCircle.setAttribute('cy', currentY)
    factorCircle.setAttribute('r', '15')
    factorCircle.setAttribute('fill', '#28a745')
    svg.appendChild(factorCircle)
    
    const factorText = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    factorText.setAttribute('x', currentX - 30)
    factorText.setAttribute('y', currentY + 5)
    factorText.setAttribute('text-anchor', 'middle')
    factorText.setAttribute('fill', 'white')
    factorText.setAttribute('font-size', '12')
    factorText.textContent = factor
    svg.appendChild(factorText)
    
    if (currentNumber > 1) {
      // Linha para próximo nível
      const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'line')
      line2.setAttribute('x1', currentX)
      line2.setAttribute('y1', currentY - 30)
      line2.setAttribute('x2', currentX + 30)
      line2.setAttribute('y2', currentY)
      line2.setAttribute('stroke', '#333')
      svg.appendChild(line2)
      
      // Número restante
      const remainingCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      remainingCircle.setAttribute('cx', currentX + 30)
      remainingCircle.setAttribute('cy', currentY)
      remainingCircle.setAttribute('r', '15')
      remainingCircle.setAttribute('fill', '#007bff')
      svg.appendChild(remainingCircle)
      
      const remainingText = document.createElementNS('http://www.w3.org/2000/svg', 'text')
      remainingText.setAttribute('x', currentX + 30)
      remainingText.setAttribute('y', currentY + 5)
      remainingText.setAttribute('text-anchor', 'middle')
      remainingText.setAttribute('fill', 'white')
      remainingText.setAttribute('font-size', '12')
      remainingText.textContent = currentNumber
      svg.appendChild(remainingText)
      
      currentX = currentX + 30
    }
    
    currentY += 50
  }
  
  factorTree.value.appendChild(svg)
}

// Testes de Primalidade
function testPrimality() {
  if (!primalityNumber.value || primalityNumber.value < 2) return
  
  const startTime = Date.now()
  let result
  
  switch (primalityMethod.value) {
    case 'trial':
      result = isPrimeTrialDivision(primalityNumber.value)
      break
    case 'optimized':
      result = isPrimeOptimized(primalityNumber.value)
      break
    case 'fermat':
      result = fermatTest(primalityNumber.value)
      break
    default:
      result = isPrimeTrialDivision(primalityNumber.value)
  }
  
  result.time = Date.now() - startTime
  primalityResult.value = result
}

function isPrimeOptimized(n) {
  if (n < 2) return { isPrime: false, attempts: 0, divisor: null }
  if (n === 2) return { isPrime: true, attempts: 1, divisor: null }
  if (n % 2 === 0) return { isPrime: false, attempts: 1, divisor: 2 }
  
  let attempts = 1
  const sqrt = Math.sqrt(n)
  for (let i = 3; i <= sqrt; i += 2) {
    attempts++
    if (n % i === 0) {
      return { isPrime: false, attempts, divisor: i }
    }
  }
  return { isPrime: true, attempts, divisor: null }
}

function fermatTest(n, k = 5) {
  if (n < 2) return { isPrime: false, attempts: 0, divisor: null }
  if (n === 2) return { isPrime: true, attempts: 1, divisor: null }
  if (n % 2 === 0) return { isPrime: false, attempts: 1, divisor: 2 }
  
  let attempts = 0
  for (let i = 0; i < k; i++) {
    const a = 2 + Math.floor(Math.random() * (n - 3))
    attempts++
    if (modPow(a, n - 1, n) !== 1) {
      return { isPrime: false, attempts, divisor: null }
    }
  }
  return { isPrime: true, attempts, divisor: null }
}

function runComparison() {
  if (!primalityNumber.value) return
  
  const methods = ['trial', 'optimized', 'fermat']
  comparisonResults.value = []
  
  methods.forEach(method => {
    const startTime = Date.now()
    let result
    
    switch (method) {
      case 'trial':
        result = isPrimeTrialDivision(primalityNumber.value)
        break
      case 'optimized':
        result = isPrimeOptimized(primalityNumber.value)
        break
      case 'fermat':
        result = fermatTest(primalityNumber.value)
        break
    }
    
    result.time = Date.now() - startTime
    result.method = method
    comparisonResults.value.push(result)
  })
}

function generatePrimesInRange() {
  if (!primeRangeStart.value || !primeRangeEnd.value) return
  
  primesInRange.value = []
  
  for (let i = primeRangeStart.value; i <= primeRangeEnd.value; i++) {
    if (isPrimeOptimized(i).isPrime) {
      primesInRange.value.push(i)
    }
  }
}

function getMethodName(method) {
  const names = {
    trial: 'Divisão por Tentativa',
    optimized: 'Otimizado (√n)',
    fermat: 'Teste de Fermat'
  }
  return names[method] || method
}

onMounted(() => {
  initializeSieve()
})
</script>

<style scoped>
.steps-container {
  max-height: 300px;
  overflow-y: auto;
}

.step-item {
  display: flex;
  align-items: flex-start;
  padding: 0.5rem;
  margin: 0.25rem 0;
  border-radius: 0.25rem;
  background: #f8f9fa;
  transition: all 0.3s;
}

.step-item.current-step {
  background: #007bff;
  color: white;
}

.step-number {
  min-width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dee2e6;
  border-radius: 50%;
  font-weight: bold;
  margin-right: 0.75rem;
  font-size: 0.875rem;
}

.step-item.current-step .step-number {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.euclid-visualization {
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sieve-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(30px, 1fr));
  gap: 2px;
  max-height: 300px;
  overflow-y: auto;
}

.sieve-number {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 0.75rem;
  background: white;
  transition: all 0.3s;
}

.sieve-number.prime {
  background: #28a745;
  color: white;
}

.sieve-number.composite {
  background: #dc3545;
  color: white;
}

.sieve-number.current {
  background: #007bff;
  color: white;
  transform: scale(1.1);
}

.sieve-number.marked {
  background: #ffc107;
  color: black;
}

.primes-list {
  max-height: 100px;
  overflow-y: auto;
}

.factor-tree {
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
}

.factor-steps {
  max-height: 200px;
  overflow-y: auto;
}

.primes-range {
  max-height: 150px;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .sieve-grid {
    grid-template-columns: repeat(auto-fill, minmax(25px, 1fr));
  }
  
  .sieve-number {
    width: 25px;
    height: 25px;
    font-size: 0.7rem;
  }
}
</style>