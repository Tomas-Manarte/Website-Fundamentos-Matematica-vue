import { createRouter, createWebHistory } from 'vue-router'

// Imports das paginas
// Nota de reorganização: a numeração dos módulos no site foi atualizada para
// ficar consistente com o enunciado.
// - Módulo 4 (Estruturas Algébricas e Morfismos) usa as páginas de Álgebra
//   (os ficheiros internos mantêm a sua localização actual no repositório).
// - Módulo 5 (Congruências e Aritmética Modular) usa as páginas de Congruências.
import HomePage from './components/pages/HomePage.vue'
import AboutPage from './components/pages/AboutPage.vue'
import References from './components/pages/References.vue'
import Algebra from './components/pages/4_AlgebraicStructures/Algebra.vue'
import AlgebraSimulationIntro from './components/pages/4_AlgebraicStructures/AlgebraSimulationIntro.vue'
import AlgebraSimulation from './components/pages/4_AlgebraicStructures/AlgebraSimulation.vue'
import Logic from './components/pages/2_Logic/Logic.vue'
import LogicSimulation from './components/pages/2_Logic/LogicMontyHall.vue'
import RelationsIntro from './components/pages/3_Relations/RelationIntro.vue'
// Relations simulation pages removed or moved; use RelationsIntro only
import PontoFixo from './components/pages/3_Relations/PontoFixo.vue'
import Modeling from './components/pages/1_Modelacao/Modeling.vue'
import ModelingSimulation from './components/pages/1_Modelacao/ModelingSimulation.vue'
import ModelingSimulationIntro from './components/pages/1_Modelacao/ModelingSimulationIntro.vue'
import DivisibilityEuclidPrimes from './components/pages/6_Euclides/DivisibilityEuclidPrimes.vue'
import CongruencesModularArithmetic from './components/pages/5_Congruences/CongruencesModularArithmetic.vue'
import CongruencesSimulation from './components/pages/5_Congruences/CongruencesSimulation.vue'
import DivisibilitySimulationIntro from './components/pages/6_Euclides/DivisibilitySimulationIntro.vue'
import DivisibilitySimulation from './components/pages/6_Euclides/DivisibilitySimulation.vue'


// rotas da app
const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/about', name: 'about', component: AboutPage },
  { path: '/references', name: 'references', component: References },
  { path: '/algebra', name: 'algebra', component: Algebra },
  { path: '/algebra-simulation-intro', name: 'algebra-simulation-intro', component: AlgebraSimulationIntro },
  { path: '/algebra-simulation', name: 'algebra-simulation', component: AlgebraSimulation },
  { path: '/logic', name: 'logic', component: Logic },
  { path: '/logic-simulation', name: 'logic-simulation', component: LogicSimulation },
  { path: '/relations', name: 'relations', component: RelationsIntro },
  // relations simulation routes removed (use '/ponto-fixo' or other pages instead)
  { path: '/ponto-fixo', name: 'ponto-fixo', component: PontoFixo },
  { path: '/modeling', name: 'modeling', component: Modeling },
  { path: '/modeling-simulation-intro', name: 'modeling-simulation-intro', component: ModelingSimulationIntro },
  { path: '/modeling-simulation', name: 'modeling-simulation', component: ModelingSimulation },
  { path: '/congruences-modular-arithmetic', name: 'congruences', component: CongruencesModularArithmetic },
  { path: '/congruences-simulation-intro', name: 'congruences-simulation-intro', component: CongruencesSimulation },
  { path: '/congruences-simulation', name: 'congruences-simulation', component: CongruencesSimulation },
  { path: '/divisibility-euclid-primes', name: 'divisibility', component: DivisibilityEuclidPrimes },
  { path: '/divisibility-simulation-intro', name: 'divisibility-simulation-intro', component: DivisibilitySimulationIntro },
  { path: '/divisibility-simulation', name: 'divisibility-simulation', component: DivisibilitySimulation }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
