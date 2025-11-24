<template>
  <div class="page-content">
    <academic-section 
      title="O Problema de Monty Hall"
      subtitle="Um paradoxo probabilístico que desafia a intuição"
      icon="bi-dice-3"
      :level="1">
      
      <academic-section title="Introdução ao Problema" :level="2" :numbered="true">
        <p>
          O <strong>Problema de Monty Hall</strong> é um dos paradoxos probabilísticos mais famosos e contraintuitivos
          da matemática. Baseado no programa de televisão americano "Let's Make a Deal", apresentado por Monty Hall,
          este problema ganhou notoriedade em 1990 quando Marilyn vos Savant publicou a solução correta na revista
          Parade, gerando intensa controvérsia, incluindo críticas de diversos matemáticos que erroneamente discordavam
          da sua análise.
        </p>

        <info-box type="definition" title="Enunciado do Problema">
          <p><strong>Situação:</strong> Você está num programa de televisão e deve escolher uma de três portas fechadas. 
          Atrás de uma porta está um carro (prémio), e atrás das outras duas estão cabras (sem valor).</p>
          
          <ol>
            <li>Você escolhe uma porta (por exemplo, Porta 1)</li>
            <li>O apresentador, que <strong>sabe o que está atrás de cada porta</strong>, abre uma das portas restantes 
            que contém uma cabra (por exemplo, Porta 3)</li>
            <li>O apresentador oferece: "Deseja <strong>trocar</strong> para a outra porta fechada (Porta 2) ou 
            <strong>manter</strong> a sua escolha inicial?"</li>
          </ol>

          <p class="mt-3"><strong>Questão:</strong> Qual estratégia maximiza as suas chances de ganhar o carro?</p>
        </info-box>

        <p>
          A resposta surpreendente é que <strong>trocar sempre duplica as suas chances de ganhar</strong>, aumentando
          a probabilidade de 1/3 (se mantiver) para 2/3 (se trocar). Este resultado desafia fortemente a intuição
          humana, levando muitas pessoas a acreditar erroneamente que ambas as estratégias têm probabilidade igual de 50%.
        </p>
      </academic-section>

      <academic-section title="Análise Matemática Rigorosa" :level="2" :numbered="true">
        <h4 class="text-dark mb-3">Abordagem por Probabilidade Condicional</h4>
        
        <info-box type="theorem" title="Demonstração Formal">
          <p><strong>Notação:</strong></p>
          <ul class="small">
            <li>Seja C a porta com o carro (escolhida aleatoriamente antes do jogo)</li>
            <li>Seja E a porta escolhida inicialmente pelo concorrente</li>
            <li>Seja A a porta aberta pelo apresentador (sempre contém uma cabra)</li>
          </ul>

          <p class="mt-3"><strong>Cenários Possíveis (após escolher Porta 1):</strong></p>
          
          <div class="table-responsive mt-3">
            <table class="table table-bordered table-sm">
              <thead class="table-primary">
                <tr>
                  <th>Localização do Carro</th>
                  <th>Porta Escolhida</th>
                  <th>Porta Aberta</th>
                  <th>Resultado se MANTER</th>
                  <th>Resultado se TROCAR</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="text-center">Porta 1</td>
                  <td class="text-center">Porta 1</td>
                  <td class="text-center">Porta 2 ou 3</td>
                  <td class="text-center text-success fw-bold">GANHA (Carro)</td>
                  <td class="text-center text-danger">PERDE (Cabra)</td>
                </tr>
                <tr>
                  <td class="text-center">Porta 2</td>
                  <td class="text-center">Porta 1</td>
                  <td class="text-center">Porta 3</td>
                  <td class="text-center text-danger">PERDE (Cabra)</td>
                  <td class="text-center text-success fw-bold">GANHA (Carro)</td>
                </tr>
                <tr>
                  <td class="text-center">Porta 3</td>
                  <td class="text-center">Porta 1</td>
                  <td class="text-center">Porta 2</td>
                  <td class="text-center text-danger">PERDE (Cabra)</td>
                  <td class="text-center text-success fw-bold">GANHA (Carro)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="mt-3"><strong>Conclusão:</strong></p>
          <ul>
            <li><strong>Probabilidade de ganhar mantendo:</strong> P(Ganhar | Manter) = 1/3 ≈ 33.3%</li>
            <li><strong>Probabilidade de ganhar trocando:</strong> P(Ganhar | Trocar) = 2/3 ≈ 66.7%</li>
          </ul>

          <p class="mt-3">
            <em>Portanto, a estratégia de trocar é matematicamente superior, duplicando as chances de vitória.</em>
          </p>
        </info-box>

        <h4 class="text-dark mb-3 mt-5">Explicação Intuitiva</h4>
        
        <info-box type="info" title="Por que Trocar é Melhor?">
          <p><strong>Raciocínio Simples:</strong></p>
          
          <p>1. <strong>Probabilidade Inicial:</strong> Quando você escolhe uma porta, tem 1/3 de chance de estar certa 
          e 2/3 de chance de estar errada.</p>
          
          <p>2. <strong>Informação Revelada:</strong> O apresentador <em>sempre</em> abre uma porta com cabra entre as 
          duas que você não escolheu. Esta ação não é aleatória - ele está eliminando estrategicamente uma opção ruim.</p>
          
          <p>3. <strong>Concentração de Probabilidade:</strong> Se inicialmente você tinha 2/3 de chance de ter escolhido 
          errado, essa probabilidade de 2/3 agora se concentra na porta restante não escolhida.</p>

          <hr />

          <p><strong>Analogia com 100 Portas:</strong></p>
          <p class="small">
            Imagine que existem 100 portas. Você escolhe uma (1% de chance de acertar). O apresentador então abre 98 
            portas com cabras, deixando apenas a sua escolha e uma outra porta. Faz sentido trocar? A resposta torna-se 
            óbvia: sua escolha inicial tinha 1% de chance, enquanto a porta restante concentra os outros 99% de 
            probabilidade!
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Demonstração por Teorema de Bayes" :level="2" :numbered="true">
        <p>
          Podemos formalizar o problema usando o <strong>Teorema de Bayes</strong>, que relaciona probabilidades 
          condicionais:
        </p>

        <info-box type="formula" title="Aplicação do Teorema de Bayes">
          <p><strong>Teorema de Bayes:</strong></p>
          <p class="text-center">P(A|B) = [P(B|A) × P(A)] / P(B)</p>

          <hr />

          <p><strong>No Problema de Monty Hall:</strong></p>
          <p>Queremos calcular P(Carro na Porta 2 | Apresentador abre Porta 3), dado que escolhemos Porta 1.</p>

          <ul class="small mt-3">
            <li><strong>P(Carro na Porta 2):</strong> 1/3 (probabilidade a priori)</li>
            <li><strong>P(Apresentador abre Porta 3 | Carro na Porta 2):</strong> 1 (certeza - ele deve abrir a Porta 3)</li>
            <li><strong>P(Apresentador abre Porta 3):</strong> 1/2 (pode abrir Porta 2 ou 3 se carro na Porta 1; deve abrir Porta 3 se carro na Porta 2)</li>
          </ul>

          <p class="mt-3">Aplicando Bayes:</p>
          <p class="text-center">P(Carro na Porta 2 | Abre Porta 3) = (1 × 1/3) / (1/2) = 2/3</p>

          <p class="mt-3">
            <em>A probabilidade de o carro estar na Porta 2 (a outra porta) é 2/3, confirmando que trocar duplica 
            as chances de ganhar.</em>
          </p>
        </info-box>
      </academic-section>

      <academic-section title="Contexto Histórico e Controvérsia" :level="2" :numbered="true">
        <div class="row">
          <div class="col-md-8">
            <p>
              Em setembro de 1990, <strong>Marilyn vos Savant</strong> (listada no Guinness World Records como tendo 
              o QI mais alto registado) respondeu a esta questão na sua coluna "Ask Marilyn" na revista Parade. 
              Ela corretamente afirmou que trocar de porta aumenta as chances de ganhar para 2/3.
            </p>
            
            <p>
              A resposta provocou uma avalanche de cartas, incluindo de matemáticos profissionais, alegando que ela 
              estava errada. Cerca de 10.000 leitores escreveram, incluindo aproximadamente 1.000 com doutoramento, 
              muitos insistindo que a probabilidade era 50/50.
            </p>

            <info-box type="note" title="Citações da Controvérsia">
              <p class="small fst-italic">
                "Você está completamente errada... Quantos matemáticos furiosos são necessários para mudar a sua opinião?"<br>
                <small class="text-muted">- E. Ray Bobo, Ph.D., Georgetown University</small>
              </p>
              <p class="small fst-italic mt-2">
                "Você é a cabra!"<br>
                <small class="text-muted">- Scott Smith, Ph.D., University of Florida</small>
              </p>
            </info-box>

            <p>
              Eventualmente, simulações computacionais e experimentos empíricos confirmaram inequivocamente que 
              vos Savant estava correta. Este episódio tornou-se um caso de estudo sobre viés cognitivo e a 
              importância de verificação rigorosa, mesmo por especialistas.
            </p>
          </div>
          <div class="col-md-4">
            <info-box type="success" title="Impacto Cultural">
              <ul class="small">
                <li>Aparece em séries (Brooklyn Nine-Nine, 21)</li>
                <li>Usado em ensino de probabilidade</li>
                <li>Exemplo de viés cognitivo</li>
                <li>Demonstra importância de simulações</li>
                <li>Inspirou pesquisas em psicologia cognitiva</li>
              </ul>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section title="Variações e Generalizações" :level="2" :numbered="true">
        <info-box type="theorem" title="Generalização para n Portas">
          <p><strong>Com n portas:</strong> Se existem n portas e o apresentador abre (n-2) portas com cabras:</p>
          
          <ul>
            <li><strong>Probabilidade de ganhar mantendo:</strong> P = 1/n</li>
            <li><strong>Probabilidade de ganhar trocando:</strong> P = (n-1)/n</li>
          </ul>

          <p class="mt-3"><strong>Exemplos:</strong></p>
          <ul class="small">
            <li>n = 3: Trocar dá 2/3 ≈ 66.7%</li>
            <li>n = 10: Trocar dá 9/10 = 90%</li>
            <li>n = 100: Trocar dá 99/100 = 99%</li>
            <li>n = 1000: Trocar dá 999/1000 = 99.9%</li>
          </ul>

          <p class="mt-3">
            <em>Quanto maior o número de portas, mais óbvia se torna a vantagem de trocar!</em>
          </p>
        </info-box>
      </academic-section>

      <info-box type="note" title="Explore a Simulação Interativa">
        <p>
          Experimente o problema de Monty Hall através da nossa simulação interativa. Jogue múltiplas vezes
          usando ambas as estratégias e veja as estatísticas acumuladas confirmando a análise matemática.
        </p>
        <p class="small text-muted">
          A simulação permite visualizar empiricamente as probabilidades e compreender por que trocar é a 
          estratégia ótima.
        </p>
        <div class="mt-3">
          <button class="btn btn-iscte" @click="goToSimulation">
            <i class="bi bi-play-circle me-2"></i>Explorar Simulação do Monty Hall
          </button>
        </div>
      </info-box>

      <academic-section title="Referências" :level="2" :numbered="true">
        <reference
          authors="vos Savant, M."
          :year="1990"
          title="Ask Marilyn"
          journal="Parade Magazine"
          pages="16"
          type="article"
          style="apa"
        />
        <reference
          authors="Selvin, S."
          :year="1975"
          title="A problem in probability (letter to the editor)"
          journal="The American Statistician"
          :volume="29"
          :issue="1"
          pages="67"
          type="article"
          url="https://doi.org/10.2307/2683689"
          style="apa"
        />
        <reference
          authors="Gill, R. D."
          :year="2011"
          title="The Monty Hall Problem is not a probability puzzle"
          journal="Statistica Neerlandica"
          :volume="65"
          :issue="1"
          pages="58-71"
          type="article"
          url="https://doi.org/10.1111/j.1467-9574.2010.00474.x"
          style="apa"
        />
        <reference
          authors="Granberg, D., & Brown, T. A."
          :year="1995"
          title="The Monty Hall dilemma"
          journal="Personality and Social Psychology Bulletin"
          :volume="21"
          :issue="7"
          pages="711-723"
          type="article"
          url="https://doi.org/10.1177/0146167295217006"
          style="apa"
        />
      </academic-section>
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
  router.push('/logic-simulation')
}
</script>

<script>
export default {
  name: 'LogicSimIntro'
}
</script>

<style scoped>
/* Adicione estilos específicos se necessário */
</style>
