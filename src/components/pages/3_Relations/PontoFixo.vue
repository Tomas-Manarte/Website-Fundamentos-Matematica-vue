<template>
  <div class="page-content">
    <AcademicSection
      title="Ponto Fixo e Iteração"
      subtitle="Iteração, estabilidade e convergência em processos recursivos"
      icon="bi-bullseye"
      :level="1"
    >
      <AcademicSection title="O que é um ponto fixo?" :level="2" :numbered="true">
        <p>
          Em muitos contextos matemáticos e computacionais, interessa-nos saber se um processo repetido conduz a um
          estado estável. Essa estabilidade é descrita pelo conceito de <strong>ponto fixo</strong>.
        </p>

        <InfoBox type="definition" title="Definição (Ponto fixo)">
          <p class="mb-0">
            Seja <strong>f</strong> uma função. Dizemos que <strong>x*</strong> é um <strong>ponto fixo</strong> de
            <strong>f</strong> quando <strong>f(x*) = x*</strong>.
          </p>
          <p class="mb-0 mt-2">
            Em linguagem natural: isto significa que, se substituirmos <strong>x*</strong> na função, obtemos o próprio
            valor <strong>x*</strong>. Ou seja, aplicar a função não altera esse número — é um ponto de equilíbrio.
          </p>
        </InfoBox>

        <InfoBox type="note" title="Interpretação gráfica">
          <p class="mb-0">
            Se desenharmos as curvas <strong>y = f(x)</strong> e <strong>y = x</strong>, as interseções entre elas são
            exatamente os pontos fixos. Num ponto de interseção ambos os valores coincidem (o ponto tem a mesma
            coordenada em <em>x</em> e em <em>y</em>), por isso <strong>f(x) = x</strong> aí — é uma forma simples e
            visual de entender por que procurar um ponto fixo faz sentido.
          </p>
        </InfoBox>

        <p class="mt-2">
          Nos gráficos seguintes, vemos primeiro a interseção (ponto fixo) e depois um único passo de iteração, para
          compreender o mecanismo antes de explorar a simulação completa.
        </p>
      </AcademicSection>

      <AcademicSection title="Iteração: uma recorrência definida por uma função" :level="2" :numbered="true">
        <p>
          Tal como vimos na secção de recorrência, podemos definir uma sucessão por um processo iterativo. Um caso
          muito comum é:
        </p>

        <InfoBox type="definition" title="Processo iterativo">
          <p class="text-center mb-0">
            <strong>x<sub>n+1</sub> = f(x<sub>n</sub>)</strong>
          </p>
        </InfoBox>

        <p class="mt-4">
          Esta fórmula define uma sucessão (uma recorrência). A questão central é: <strong>o processo converge?</strong>
          E, se convergir, <strong>para onde?</strong>
        </p>
      </AcademicSection>

      <AcademicSection title="Exemplo completo: convergir para um ponto fixo" :level="2" :numbered="true">
        <p>
          Antes do exemplo numérico, um enquadramento curto: o processo iterativo não procura uma imagem qualquer da
          função, procura antes um valor estável — um equilíbrio. Começamos num valor inicial e aplicamos repetidamente
          a mesma regra para testar se os resultados se aproximam de um valor que se mantém inalterado quando a
          função é aplicada. Repetir a regra é uma forma prática de verificar convergência.
        </p>

        <p>
          Consideremos agora a função exemplo:
          <span class="ms-1"><strong>f(x) = (x + 2) / 2</strong></span>.
          Um ponto fixo satisfaz <strong>f(x) = x</strong>. Vamos identificar esse valor e observar o comportamento da
          iteração.
        </p>

        <InfoBox type="theorem" title="Cálculo do ponto fixo (neste exemplo)">
          <p class="mb-2">
            Procuramos <strong>x*</strong> tal que <strong>f(x*) = x*</strong>:
          </p>
          <p class="mb-2">
            <strong>(x* + 2) / 2 = x*</strong>
            <span class="ms-2">⇒</span>
            <strong>x* + 2 = 2x*</strong>
            <span class="ms-2">⇒</span>
            <strong>x* = 2</strong>
          </p>
          <p class="mb-0">
            Logo, <strong>2</strong> é um ponto fixo de <strong>f</strong>.
          </p>
        </InfoBox>

        <div class="mt-4">
          <p>Começamos com um valor inicial arbitrário <strong>x<sub>0</sub></strong>. Aplicamos repetidamente a mesma
          função para gerar <strong>x<sub>1</sub>, x<sub>2</sub>, ...</strong> e observamos se os valores se aproximam de
          um número que permanece inalterado pela aplicação da função.</p>
        </div>

        <InfoBox type="success" title="Iterações (x0 = 10)">
          <div class="table-responsive">
            <table class="table table-sm table-bordered mb-0">
              <thead>
                <tr>
                  <th style="width: 80px;">n</th>
                  <th>x<sub>n</sub></th>
                </tr>
              </thead>
              <tbody>
                <tr><td>0</td><td>10</td></tr>
                <tr><td>1</td><td>(10 + 2)/2 = 6</td></tr>
                <tr><td>2</td><td>(6 + 2)/2 = 4</td></tr>
                <tr><td>3</td><td>(4 + 2)/2 = 3</td></tr>
                <tr><td>4</td><td>(3 + 2)/2 = 2.5</td></tr>
                <tr><td>5</td><td>(2.5 + 2)/2 = 2.25</td></tr>
                <tr><td>6</td><td>(2.25 + 2)/2 = 2.125</td></tr>
              </tbody>
            </table>
          </div>

          <p class="mt-3 mb-0">
            Observa-se que os valores aproximam-se de <strong>2</strong>. Isto sugere convergência para o ponto fixo.
          </p>
        </InfoBox>

        <InfoBox type="note" title="Convergência e limites (nota)">
          <p class="mb-0">
            Nem todo o processo iterativo converge. Quando a sucessão converge para um valor <em>L</em>, esse valor
            verifica <strong>f(L) = L</strong> e é, portanto, um ponto fixo. Contudo, nem todos os pontos fixos são
            necessariamente estáveis: em algumas funções um ponto fixo existe mas pequenas perturbações afastam a
            iteração desse valor.
          </p>
          <p class="mb-0 mt-2">
            Estas diferenças (pontos atratores vs. repulsores, domínios de atração, etc.) são estudadas em maior detalhe
            em cursos mais avançados de análise e sistemas dinâmicos. Aqui o objectivo é dar uma intuição prática.
          </p>
        </InfoBox>
      </AcademicSection>

      <!-- Mini-canvases explicativos: interseção e passo de iteração -->
      <div class="row mb-3">
        <div class="col-md-6 mb-2">
          <InfoBox type="info" title="Ponto fixo como interseção">
            <p class="mb-2">Um ponto fixo ocorre onde <strong>y = f(x)</strong> cruza a reta <strong>y = x</strong>, pois nessa interseção <strong>f(x)=x</strong>.</p>
            <div style="height:300px; padding:0; box-sizing:border-box; display:flex;">
              <P5Component sketchSrc="pontoFixoStatic" style="flex:1; height:100%; min-height:0;" />
            </div>
          </InfoBox>
        </div>
        <div class="col-md-6 mb-2">
          <InfoBox type="info" title="Um passo de iteração">
            <p class="mb-2">Um passo aplica a função (subida vertical até <strong>y = f(x)</strong>) e volta à reta <strong>y = x</strong> (deslocamento horizontal), preparando o próximo x.</p>
            <p class="mb-0 mt-1 small text-muted">Nota: O ponto representado neste gráfico <strong>não é ainda um ponto fixo</strong>. Trata-se apenas de um passo intermédio da iteração. Apenas quando o ponto coincidir com a interseção entre <strong>y = f(x)</strong> e <strong>y = x</strong> teremos um ponto fixo.</p>
            <div style="height:300px; padding:0; box-sizing:border-box; display:flex;">
              <P5Component sketchSrc="pontoFixoStep" style="flex:1; height:100%; min-height:0;" />
            </div>
          </InfoBox>
        </div>
      </div>

      <AcademicSection title="Ponto fixo vs recorrência: a ligação essencial" :level="2" :numbered="true">
        <p>
          A recorrência define “como avançar” passo a passo; o ponto fixo descreve “onde o processo pode estabilizar”.
          Em particular:
        </p>

        <InfoBox type="info" title="Resumo conceptual">
          <ul class="mb-0">
            <li><strong>Recorrência:</strong> constrói a sucessão (por exemplo, x<sub>n+1</sub> = f(x<sub>n</sub>)).</li>
            <li><strong>Ponto fixo:</strong> valor estável que satisfaz f(x*) = x*.</li>
            <li><strong>Convergência:</strong> quando existe, aproxima a sucessão de um valor limite.</li>
            <li><strong>Ideia-chave:</strong> se x<sub>n</sub> converge para L, então L é candidato natural a ponto fixo.</li>
          </ul>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Aplicações" :level="2" :numbered="true">
        <p>
          Apesar de ser um conceito simples, o ponto fixo surge em múltiplos contextos práticos:
        </p>

        <InfoBox type="success" title="Onde aparece na prática">
          <ul class="mb-0">
            <li><strong>Algoritmos iterativos:</strong> aproximações sucessivas em cálculo numérico.</li>
            <li><strong>Equilíbrios em modelos:</strong> estados estáveis em sistemas dinâmicos simples.</li>
            <li><strong>Computação:</strong> processos que “estabilizam” após várias iterações.</li>
            <li><strong>Simulações:</strong> regras locais repetidas que conduzem a padrões estáveis.</li>
          </ul>
        </InfoBox>

        <p class="mt-4">
          Em síntese, a ideia de ponto fixo formaliza um princípio fundamental: <strong>repetir uma regra simples pode
          conduzir a estabilidade</strong>. Esta noção está no centro de muitos modelos matemáticos e de inúmeros
          algoritmos usados em ciência e tecnologia.
        </p>

        <div class="d-flex justify-content-end mt-4">
          <button class="btn btn-outline-secondary btn-sm" @click="goBack">
            <i class="bi bi-arrow-left-circle me-1"></i>Voltar a Relações e Recorrência
          </button>
        </div>
      </AcademicSection>

      <AcademicSection title="Simulação interactiva" :level="2">
        <p class="mb-2">Escolha uma função e um valor inicial x0. Observe a teia (cobweb): as linhas verticais aplicam f e as horizontais regressam à reta y=x. Se o traçado estabilizar numa interseção, encontrou um ponto fixo.</p>

        <div class="row mb-2 g-2">
          <div class="col-auto">
            <label class="form-label small mb-0">Função</label>
            <select class="form-select form-select-sm" v-model.number="funcNum" @change="updateFunc">
              <option v-for="(label, idx) in funcLabels" :key="idx" :value="idx+1">{{ label }}</option>
            </select>
          </div>
          <div class="col-auto">
            <label class="form-label small mb-0">Início x0</label>
            <input class="form-control form-control-sm" type="number" step="0.1" v-model.number="startX" @change="updateStart" />
          </div>
          <div class="col-auto">
            <label class="form-label small mb-0">Zoom</label>
            <input class="form-range" type="range" min="4" max="50" v-model.number="unitDiv" @input="updateUnit" />
            <div class="small text-muted">Divisor: {{ unitDiv }} (maior → menos zoom)</div>
          </div>
          <div class="col-auto d-flex align-items-end">
            <button class="btn btn-outline-secondary btn-sm" @click="resetStart">Reset (R)</button>
          </div>
        </div>

        <div class="simulation-canvas" style="height:65vh; width:100%;">
          <P5Component sketchSrc="pontoFixo" ref="pontoSketch" @sketch-created="onSketchCreated" />
        </div>
      </AcademicSection>
    </AcademicSection>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
import P5Component from '../../p5/P5Component.vue'
import { ref, onMounted } from 'vue'

const funcNum = ref(1)
const startX = ref(-1)
const unitDiv = ref(16)
const sketchInstance = ref(null)

// Labels/expressions for the functions (shown in selector) — simplified for Fundamentos
const funcLabels = [
  "f(x) = (x + 2)/2",
  "f(x) = cos(x)",
  "f(x) = exp(-x)"
]

function updateFunc() {
  // Preferir actualizar directamente a instância p5 (mais imediata)
  if (sketchInstance.value && sketchInstance.value.updateParameter) {
    sketchInstance.value.updateParameter('func_num', funcNum.value)
    return
  }
  const comp = pontoSketchRef()
  if (comp && comp.updateParameter) comp.updateParameter('func_num', funcNum.value)
}

function updateStart() {
  if (sketchInstance.value && sketchInstance.value.updateParameter) {
    sketchInstance.value.updateParameter('start_x', startX.value)
    return
  }
  const comp = pontoSketchRef()
  if (comp && comp.updateParameter) comp.updateParameter('start_x', startX.value)
}

function resetStart() {
  startX.value = 0
  const comp = pontoSketchRef()
  if (comp && comp.updateParameter) comp.updateParameter('start_x', startX.value)
}

function updateUnit() {
  if (sketchInstance.value && sketchInstance.value.updateParameter) {
    sketchInstance.value.updateParameter('unit_divisor', unitDiv.value)
    return
  }
  const comp = pontoSketchRef()
  if (comp && comp.updateParameter) comp.updateParameter('unit_divisor', unitDiv.value)
}

onMounted(() => {
  // ensure sketch receives initial params
    setTimeout(() => {
      // If sketch instance already exists, update directly
      if (sketchInstance.value && sketchInstance.value.updateParameter) {
        sketchInstance.value.updateParameter('func_num', funcNum.value)
        sketchInstance.value.updateParameter('start_x', startX.value)
        sketchInstance.value.updateParameter('unit_divisor', unitDiv.value)
        return
      }
      const comp = pontoSketchRef()
      if (comp && comp.updateParameter) {
        comp.updateParameter('func_num', funcNum.value)
        comp.updateParameter('start_x', startX.value)
        comp.updateParameter('unit_divisor', unitDiv.value)
      }
    }, 200)
})

// handler para o evento emitido pelo P5Component quando a instância p5 estiver pronta
function onSketchCreated(p5instance) {
  sketchInstance.value = p5instance
  // aplicar parâmetros actuais
  if (sketchInstance.value && sketchInstance.value.updateParameter) {
    sketchInstance.value.updateParameter('func_num', funcNum.value)
    sketchInstance.value.updateParameter('start_x', startX.value)
    sketchInstance.value.updateParameter('unit_divisor', unitDiv.value)
  }
}

// helper to access template ref
import { getCurrentInstance } from 'vue'
function pontoSketchRef() {
  const inst = getCurrentInstance()
  return inst && inst.refs && inst.refs.pontoSketch ? inst.refs.pontoSketch : null
}

const router = useRouter()

// Rota real de regresso: '/relations'
const goBack = () => router.push('/relations')

// alias names not needed; template uses updateFunc/updateStart/resetStart
</script>

<style scoped>
.simulation-canvas { display:block; }
/* Forçar o canvas a preencher o container desta página (ui específica) */
.simulation-canvas .p5-container { width:100%; height:100%; }
</style>
