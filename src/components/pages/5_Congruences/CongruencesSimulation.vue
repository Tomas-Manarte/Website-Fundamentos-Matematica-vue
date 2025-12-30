<template>
  <div class="container-fluid p-4">
    <h1 class="mb-4">Simulações de Congruências e Aritmética Modular</h1>
    
    <!-- Calculadora Modular -->
    <AcademicSection title="Calculadora Modular" :level="2">
      <div class="row">
        <div class="col-lg-6">
          <InfoBox type="primary" title="Operações Modulares">
            <div class="mb-3">
              <label class="form-label">Primeiro número (a):</label>
              <input v-model.number="calcA" type="number" class="form-control" placeholder="Digite um número">
            </div>
            <div class="mb-3">
              <label class="form-label">Segundo número (b):</label>
              <input v-model.number="calcB" type="number" class="form-control" placeholder="Digite um número">
            </div>
            <div class="mb-3">
              <label class="form-label">Módulo (m):</label>
              <input v-model.number="calcMod" type="number" min="2" max="20" class="form-control" placeholder="2-20">
            </div>
            <div class="mb-3">
              <label class="form-label">Operação:</label>
              <select v-model="calcOperation" class="form-select">
                <option value="add">Adição (a + b)</option>
                <option value="multiply">Multiplicação (a × b)</option>
                <option value="power">Exponenciação (a^b)</option>
              </select>
            </div>
            <button @click="calculateModular" class="btn btn-primary">Calcular</button>
          </InfoBox>
          
          <InfoBox v-if="modularResult" type="success" title="Resultado" class="mt-3">
            <div class="fs-5">
              <strong>{{ modularResult.expression }}</strong>
            </div>
            <div class="mt-2">
              <small>Cálculo: {{ modularResult.calculation }}</small>
            </div>
            <div class="mt-2">
              <small>Classe de equivalência: [{{ modularResult.result }}]</small>
            </div>
          </InfoBox>
        </div>
        
        <div class="col-lg-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Tabela de Classes (mod {{ calcMod || 12 }})</h5>
            </div>
            <div class="card-body">
              <div class="equivalence-classes">
                <div 
                  v-for="i in (calcMod || 12)" 
                  :key="i-1" 
                  class="equiv-class"
                  :class="{ 'highlight': modularResult && modularResult.result === (i-1) }"
                >
                  <strong>[{{ i-1 }}]:</strong>
                  <span class="small">
                    {{ getEquivalenceClass(i-1, calcMod || 12).join(', ') }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AcademicSection>

    <!-- Aritmética de Relógio -->
    <AcademicSection title="Aritmética de Relógio" :level="2">
      <div class="row">
        <div class="col-lg-6">
          <InfoBox type="warning" title="Configuração do Relógio">
            <div class="mb-3">
              <label class="form-label">Módulo (horas no relógio):</label>
              <select v-model.number="clockMod" class="form-select" @change="updateClock">
                <option value="12">12 horas</option>
                <option value="8">8 horas</option>
                <option value="6">6 horas</option>
                <option value="5">5 horas</option>
                <option value="4">4 horas</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Posição inicial:</label>
              <input v-model.number="clockStart" type="number" :min="0" :max="clockMod-1" class="form-control" @input="updateClock">
            </div>
            <div class="mb-3">
              <label class="form-label">Operação:</label>
              <div class="btn-group w-100" role="group">
                <input type="radio" class="btn-check" name="clockOp" id="clockAdd" value="add" v-model="clockOperation" @change="updateClock">
                <label class="btn btn-outline-primary" for="clockAdd">Somar</label>
                <input type="radio" class="btn-check" name="clockOp" id="clockMult" value="multiply" v-model="clockOperation" @change="updateClock">
                <label class="btn btn-outline-primary" for="clockMult">Multiplicar</label>
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">Valor da operação:</label>
              <input v-model.number="clockValue" type="number" min="1" max="20" class="form-control" @input="updateClock">
            </div>
          </InfoBox>
        </div>
        
        <div class="col-lg-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Relógio Modular</h5>
            </div>
            <div class="card-body d-flex justify-content-center">
              <div ref="clockCanvas" class="clock-container"></div>
            </div>
          </div>
          
          <InfoBox v-if="clockResult" type="info" title="Resultado da Operação" class="mt-3">
            <div>
              <strong>{{ clockResult.expression }}</strong>
            </div>
            <div class="small mt-1">
              Resultado: {{ clockResult.result }}
            </div>
          </InfoBox>
        </div>
      </div>
    </AcademicSection>

    <!-- RSA Simplificado -->
    <AcademicSection title="Criptografia RSA Simplificada" :level="2">
      <div class="row">
        <div class="col-lg-4">
          <InfoBox type="info" title="Geração de Chaves">
            <div class="mb-3">
              <label class="form-label">Primo p:</label>
              <select v-model.number="rsaP" class="form-select" @change="generateRSAKeys">
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="7">7</option>
                <option value="11">11</option>
                <option value="13">13</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Primo q:</label>
              <select v-model.number="rsaQ" class="form-select" @change="generateRSAKeys">
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="7">7</option>
                <option value="11">11</option>
                <option value="13">13</option>
              </select>
            </div>
            <button @click="generateRSAKeys" class="btn btn-secondary">Gerar Chaves</button>
          </InfoBox>
          
          <InfoBox v-if="rsaKeys" type="success" title="Chaves Geradas" class="mt-3">
            <div><strong>n = p × q:</strong> {{ rsaKeys.n }}</div>
            <div><strong>φ(n):</strong> {{ rsaKeys.phi }}</div>
            <div><strong>Chave pública (e, n):</strong> ({{ rsaKeys.e }}, {{ rsaKeys.n }})</div>
            <div><strong>Chave privada (d, n):</strong> ({{ rsaKeys.d }}, {{ rsaKeys.n }})</div>
          </InfoBox>
        </div>
        
        <div class="col-lg-4">
          <InfoBox type="primary" title="Cifragem/Decifragem">
            <div class="mb-3">
              <label class="form-label">Mensagem (número):</label>
              <input v-model.number="rsaMessage" type="number" :min="1" :max="rsaKeys?.n - 1" class="form-control" :disabled="!rsaKeys">
            </div>
            <div class="mb-3 d-grid gap-2">
              <button @click="encryptRSA" class="btn btn-primary" :disabled="!rsaKeys || !rsaMessage">
                Cifrar Mensagem
              </button>
              <button @click="decryptRSA" class="btn btn-warning" :disabled="!rsaCiphertext">
                Decifrar Mensagem
              </button>
            </div>
          </InfoBox>
          
          <InfoBox v-if="rsaCiphertext" type="warning" title="Resultado" class="mt-3">
            <div><strong>Texto cifrado:</strong> {{ rsaCiphertext }}</div>
            <div v-if="rsaDecrypted !== null"><strong>Texto decifrado:</strong> {{ rsaDecrypted }}</div>
            <div class="small mt-2">
              <strong>Cifragem:</strong> {{ rsaMessage }}^{{ rsaKeys.e }} mod {{ rsaKeys.n }} = {{ rsaCiphertext }}
            </div>
            <div v-if="rsaDecrypted !== null" class="small">
              <strong>Decifragem:</strong> {{ rsaCiphertext }}^{{ rsaKeys.d }} mod {{ rsaKeys.n }} = {{ rsaDecrypted }}
            </div>
          </InfoBox>
        </div>
        
        <div class="col-lg-4">
          <InfoBox type="secondary" title="Cálculos Detalhados">
            <div v-if="rsaSteps.length > 0">
              <div v-for="(step, index) in rsaSteps" :key="index" class="mb-2">
                <div class="small"><strong>Passo {{ index + 1 }}:</strong></div>
                <div class="small">{{ step }}</div>
              </div>
            </div>
            <div v-else class="text-muted small">
              Gere as chaves e cifre uma mensagem para ver os cálculos detalhados.
            </div>
          </InfoBox>
        </div>
      </div>
    </AcademicSection>

    <!-- Teoremas e Propriedades -->
    <AcademicSection title="Teoremas e Propriedades" :level="2">
      <div class="row">
        <div class="col-lg-6">
          <InfoBox type="info" title="Pequeno Teorema de Fermat">
            <p>Se <code>p</code> é primo e <code>gcd(a,p) = 1</code>, então <code>a^(p-1) ≡ 1 (mod p)</code></p>
            <div class="mb-3">
              <label class="form-label">Primo p:</label>
              <select v-model.number="fermatP" class="form-select" @change="testFermat">
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="7">7</option>
                <option value="11">11</option>
                <option value="13">13</option>
              </select>
            </div>
            <div class="mb-3">
              <label class="form-label">Base a (coprima com p):</label>
              <input v-model.number="fermatA" type="number" min="2" class="form-control" @input="testFermat">
            </div>
            <button @click="testFermat" class="btn btn-info">Testar Teorema</button>
          </InfoBox>
          
          <InfoBox v-if="fermatResult" type="success" title="Resultado do Teste" class="mt-3">
            <div><strong>{{ fermatResult.expression }}</strong></div>
            <div class="mt-2"><strong>Resultado:</strong> {{ fermatResult.result }}</div>
            <div class="mt-1 small">Cálculo: {{ fermatResult.calculation }}</div>
            <div class="mt-1">
              <span class="badge" :class="fermatResult.isValid ? 'bg-success' : 'bg-danger'">
                {{ fermatResult.isValid ? 'Teorema Verificado!' : 'Teorema Não Verificado' }}
              </span>
            </div>
          </InfoBox>
        </div>
        
        <div class="col-lg-6">
          <InfoBox type="warning" title="Função de Euler φ(n)">
            <p>φ(n) conta os números menores que n que são coprimos com n</p>
            <div class="mb-3">
              <label class="form-label">Número n:</label>
              <input v-model.number="eulerN" type="number" min="2" max="50" class="form-control" @input="calculateEuler">
            </div>
            <button @click="calculateEuler" class="btn btn-warning">Calcular φ(n)</button>
          </InfoBox>
          
          <InfoBox v-if="eulerResult" type="info" title="Resultado φ({{ eulerN }})" class="mt-3">
            <div><strong>φ({{ eulerN }}) = {{ eulerResult.phi }}</strong></div>
            <div class="mt-2">
              <strong>Números coprimos:</strong>
              <div class="small">{{ eulerResult.coprimes.join(', ') }}</div>
            </div>
            <div v-if="eulerResult.factorization" class="mt-2">
              <strong>Fatoração:</strong> {{ eulerResult.factorization }}
            </div>
          </InfoBox>
        </div>
      </div>
    </AcademicSection>

    <div class="mt-4 d-flex gap-3">
      <router-link to="/congruences-simulation-intro" class="btn btn-outline-secondary">
        <i class="bi bi-arrow-left me-2"></i>
        Voltar à Introdução
      </router-link>
      <router-link to="/congruences-modular-arithmetic" class="btn btn-outline-primary">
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

// Calculadora Modular
const calcA = ref(17)
const calcB = ref(5)
const calcMod = ref(12)
const calcOperation = ref('add')
const modularResult = ref(null)

// Aritmética de Relógio
const clockMod = ref(12)
const clockStart = ref(0)
const clockOperation = ref('add')
const clockValue = ref(3)
const clockResult = ref(null)
const clockCanvas = ref(null)

// RSA
const rsaP = ref(3)
const rsaQ = ref(11)
const rsaKeys = ref(null)
const rsaMessage = ref(5)
const rsaCiphertext = ref(null)
const rsaDecrypted = ref(null)
const rsaSteps = ref([])

// Teoremas
const fermatP = ref(7)
const fermatA = ref(2)
const fermatResult = ref(null)
const eulerN = ref(12)
const eulerResult = ref(null)

// Funções auxiliares
function mod(n, m) {
  return ((n % m) + m) % m
}

function gcd(a, b) {
  while (b !== 0) {
    const temp = b
    b = a % b
    a = temp
  }
  return a
}

function modPow(base, exp, modulus) {
  let result = 1
  base = base % modulus
  while (exp > 0) {
    if (exp % 2 === 1) {
      result = (result * base) % modulus
    }
    exp = Math.floor(exp / 2)
    base = (base * base) % modulus
  }
  return result
}

function isPrime(n) {
  if (n < 2) return false
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false
  }
  return true
}

function findModularInverse(a, m) {
  for (let i = 1; i < m; i++) {
    if ((a * i) % m === 1) return i
  }
  return null
}

// Calculadora Modular
function calculateModular() {
  if (!calcA.value || !calcB.value || !calcMod.value) return
  
  let result, calculation, expression
  
  switch (calcOperation.value) {
    case 'add':
      result = mod(calcA.value + calcB.value, calcMod.value)
      calculation = `(${calcA.value} + ${calcB.value}) mod ${calcMod.value} = ${calcA.value + calcB.value} mod ${calcMod.value}`
      expression = `${calcA.value} + ${calcB.value} ≡ ${result} (mod ${calcMod.value})`
      break
    case 'multiply':
      result = mod(calcA.value * calcB.value, calcMod.value)
      calculation = `(${calcA.value} × ${calcB.value}) mod ${calcMod.value} = ${calcA.value * calcB.value} mod ${calcMod.value}`
      expression = `${calcA.value} × ${calcB.value} ≡ ${result} (mod ${calcMod.value})`
      break
    case 'power':
      result = modPow(calcA.value, calcB.value, calcMod.value)
      calculation = `${calcA.value}^${calcB.value} mod ${calcMod.value}`
      expression = `${calcA.value}^${calcB.value} ≡ ${result} (mod ${calcMod.value})`
      break
  }
  
  modularResult.value = { result, calculation, expression }
}

function getEquivalenceClass(remainder, modulus) {
  const classes = []
  for (let i = remainder; i <= 50; i += modulus) {
    classes.push(i)
  }
  return classes.slice(0, 5)
}

// Aritmética de Relógio
function updateClock() {
  nextTick(() => {
    drawClock()
    calculateClockOperation()
  })
}

function drawClock() {
  if (!clockCanvas.value) return
  
  clockCanvas.value.innerHTML = ''
  
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '200')
  svg.setAttribute('height', '200')
  svg.setAttribute('viewBox', '0 0 200 200')
  
  // Círculo do relógio
  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  circle.setAttribute('cx', '100')
  circle.setAttribute('cy', '100')
  circle.setAttribute('r', '90')
  circle.setAttribute('fill', 'none')
  circle.setAttribute('stroke', '#333')
  circle.setAttribute('stroke-width', '2')
  svg.appendChild(circle)
  
  // Números do relógio
  for (let i = 0; i < clockMod.value; i++) {
    const angle = (i * 360 / clockMod.value) - 90
    const x = 100 + 70 * Math.cos(angle * Math.PI / 180)
    const y = 100 + 70 * Math.sin(angle * Math.PI / 180)
    
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    text.setAttribute('x', x)
    text.setAttribute('y', y)
    text.setAttribute('text-anchor', 'middle')
    text.setAttribute('dominant-baseline', 'middle')
    text.setAttribute('class', i === clockStart.value ? 'highlight-number' : '')
    text.textContent = i
    svg.appendChild(text)
  }
  
  // Ponteiro
  const startAngle = (clockStart.value * 360 / clockMod.value) - 90
  const startX = 100 + 50 * Math.cos(startAngle * Math.PI / 180)
  const startY = 100 + 50 * Math.sin(startAngle * Math.PI / 180)
  
  const pointer = document.createElementNS('http://www.w3.org/2000/svg', 'line')
  pointer.setAttribute('x1', '100')
  pointer.setAttribute('y1', '100')
  pointer.setAttribute('x2', startX)
  pointer.setAttribute('y2', startY)
  pointer.setAttribute('stroke', '#007bff')
  pointer.setAttribute('stroke-width', '3')
  svg.appendChild(pointer)
  
  // Resultado se houver operação
  if (clockResult.value) {
    const resultAngle = (clockResult.value.result * 360 / clockMod.value) - 90
    const resultX = 100 + 50 * Math.cos(resultAngle * Math.PI / 180)
    const resultY = 100 + 50 * Math.sin(resultAngle * Math.PI / 180)
    
    const resultPointer = document.createElementNS('http://www.w3.org/2000/svg', 'line')
    resultPointer.setAttribute('x1', '100')
    resultPointer.setAttribute('y1', '100')
    resultPointer.setAttribute('x2', resultX)
    resultPointer.setAttribute('y2', resultY)
    resultPointer.setAttribute('stroke', '#dc3545')
    resultPointer.setAttribute('stroke-width', '3')
    resultPointer.setAttribute('stroke-dasharray', '5,5')
    svg.appendChild(resultPointer)
  }
  
  clockCanvas.value.appendChild(svg)
}

function calculateClockOperation() {
  if (!clockStart.value && clockStart.value !== 0) return
  if (!clockValue.value) return
  
  let result, expression
  
  if (clockOperation.value === 'add') {
    result = mod(clockStart.value + clockValue.value, clockMod.value)
    expression = `${clockStart.value} + ${clockValue.value} ≡ ${result} (mod ${clockMod.value})`
  } else {
    result = mod(clockStart.value * clockValue.value, clockMod.value)
    expression = `${clockStart.value} × ${clockValue.value} ≡ ${result} (mod ${clockMod.value})`
  }
  
  clockResult.value = { result, expression }
}

// RSA
function generateRSAKeys() {
  if (rsaP.value === rsaQ.value) {
    alert('p e q devem ser diferentes!')
    return
  }
  
  const n = rsaP.value * rsaQ.value
  const phi = (rsaP.value - 1) * (rsaQ.value - 1)
  
  // Encontrar e (coprimo com phi)
  let e = 3
  while (gcd(e, phi) !== 1) {
    e += 2
  }
  
  // Encontrar d (inverso modular de e)
  const d = findModularInverse(e, phi)
  
  rsaKeys.value = { n, phi, e, d }
  
  rsaSteps.value = [
    `n = p × q = ${rsaP.value} × ${rsaQ.value} = ${n}`,
    `φ(n) = (p-1) × (q-1) = ${rsaP.value-1} × ${rsaQ.value-1} = ${phi}`,
    `e = ${e} (coprimo com φ(n))`,
    `d = ${d} (inverso de e mod φ(n))`
  ]
  
  rsaCiphertext.value = null
  rsaDecrypted.value = null
}

function encryptRSA() {
  if (!rsaKeys.value || !rsaMessage.value) return
  
  rsaCiphertext.value = modPow(rsaMessage.value, rsaKeys.value.e, rsaKeys.value.n)
  rsaDecrypted.value = null
}

function decryptRSA() {
  if (!rsaKeys.value || !rsaCiphertext.value) return
  
  rsaDecrypted.value = modPow(rsaCiphertext.value, rsaKeys.value.d, rsaKeys.value.n)
}

// Teoremas
function testFermat() {
  if (!fermatP.value || !fermatA.value) return
  
  if (gcd(fermatA.value, fermatP.value) !== 1) {
    alert('a deve ser coprimo com p!')
    return
  }
  
  const result = modPow(fermatA.value, fermatP.value - 1, fermatP.value)
  const expression = `${fermatA.value}^${fermatP.value - 1} ≡ ${result} (mod ${fermatP.value})`
  const calculation = `${fermatA.value}^${fermatP.value - 1} mod ${fermatP.value}`
  const isValid = result === 1
  
  fermatResult.value = { result, expression, calculation, isValid }
}

function calculateEuler() {
  if (!eulerN.value) return
  
  const coprimes = []
  for (let i = 1; i < eulerN.value; i++) {
    if (gcd(i, eulerN.value) === 1) {
      coprimes.push(i)
    }
  }
  
  // Fatoração simples para números pequenos
  let factorization = ''
  let temp = eulerN.value
  const factors = []
  
  for (let i = 2; i <= temp; i++) {
    if (temp % i === 0) {
      let count = 0
      while (temp % i === 0) {
        temp /= i
        count++
      }
      factors.push({ prime: i, power: count })
    }
  }
  
  if (factors.length > 0) {
    factorization = factors.map(f => 
      f.power === 1 ? `${f.prime}` : `${f.prime}^${f.power}`
    ).join(' × ')
  }
  
  eulerResult.value = {
    phi: coprimes.length,
    coprimes,
    factorization
  }
}

onMounted(() => {
  updateClock()
  calculateModular()
  generateRSAKeys()
  testFermat()
  calculateEuler()
})
</script>

<style scoped>
.equivalence-classes {
  max-height: 300px;
  overflow-y: auto;
}

.equiv-class {
  padding: 0.25rem 0.5rem;
  margin: 0.25rem 0;
  border-radius: 0.25rem;
  background: #f8f9fa;
  transition: all 0.3s;
}

.equiv-class.highlight {
  background: #007bff;
  color: white;
}

.clock-container {
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.highlight-number) {
  font-weight: bold;
  fill: #007bff;
}

.btn-group .btn {
  flex: 1;
}

.card-body canvas {
  max-width: 100%;
  height: auto;
}

@media (max-width: 768px) {
  .clock-container svg {
    width: 150px;
    height: 150px;
  }
}
</style>
