<template>
  <div class="page-content">
    <!-- Secção principal -->
    <AcademicSection
      title="Modelação Matemática de Cardumes"
      subtitle="Teoria e implementação computacional"
      icon="bi-diagram-3-fill"
      :level="1"
    >
      <!-- Fundamentos da Modelação Matemática -->
      <AcademicSection
        title="Fundamentos da Modelação Matemática"
        :level="2"
        :numbered="true"
      >
        <p>
          A <strong>modelação matemática</strong> constitui uma disciplina
          interdisciplinar que emprega métodos matemáticos formais para
          <u>representar</u>, <u>analisar</u> e <u>prever</u> o comportamento de
          sistemas complexos do mundo real (Blum & Niss, 1991; Blum et al., 2007; Matos, 1995).
          Esta metodologia científica estabelece uma correspondência sistemática entre fenómenos
          observáveis e estruturas abstractas matemáticas, permitindo a quantificação, simulação e
          previsão de processos naturais, tecnológicos e sociais.
        </p>

        <!-- parágrafo redundante removido: o tema já está exposto anteriormente -->

        <h4 class="text-dark mb-3">Metodologia Científica</h4>
        <p>
          A metodologia da modelação matemática, consolidada pela literatura especializada
          (Ponte et al., 2009; Blum & Niss, 1991; Kaiser & Sriraman, 2006), estrutura-se em oito
          etapas sequenciais e iterativas:
        </p>

        <InfoBox type="definition" title="Protocolo Metodológico da Modelação Matemática">
          <ol>
            <li>
              <strong>Problematização:</strong> Identificação e definição clara do problema real,
              estabelecimento do contexto e âmbito de aplicação, formulação de questões de
              investigação específicas
            </li>
            <li>
              <strong>Análise Empírica:</strong> Recolha e organização de dados relevantes, aplicação
              de técnicas estatísticas descritivas, avaliação da qualidade e representatividade da
              informação disponível
            </li>
            <li>
              <strong>Conceptualização:</strong> Identificação das variáveis fundamentais, estabelecimento
              de relações causais, simplificação controlada do sistema através de hipóteses justificadas
            </li>
            <li>
              <strong>Tradução Matemática:</strong> Representação formal do problema através de estruturas
              matemáticas apropriadas (sistemas de equações, modelos estocásticos, grafos, etc.)
            </li>
            <li>
              <strong>Resolução Matemática:</strong> Aplicação de métodos analíticos ou numéricos,
              implementação computacional, análise da existência e unicidade de soluções
            </li>
            <li>
              <strong>Validação Empírica:</strong> Confronto entre previsões do modelo e observações reais,
              aplicação de testes de hipóteses, análise de discrepâncias
            </li>
            <li>
              <strong>Refinamento Iterativo:</strong> Ajuste de parâmetros, modificação de hipóteses,
              incorporação de novos factores baseada na análise de validação
            </li>
            <li>
              <strong>Aplicação Prática:</strong> Implementação de soluções, desenvolvimento de ferramentas
              computacionais, comunicação de resultados à comunidade científica
            </li>
          </ol>

          <p class="mt-3">
            <em>
              Esta abordagem metodológica assegura a conformidade com os padrões científicos internacionais,
              promovendo rigor, reprodutibilidade e aplicabilidade dos modelos desenvolvidos.
            </em>
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Domínios de Aplicação</h4>
        <p>A modelação matemática encontra aplicação transversal em múltiplas disciplinas científicas e tecnológicas:</p>

        <InfoBox type="success" title="Áreas de Aplicação da Modelação Matemática">
          <div class="row">
            <div class="col-md-6">
              <p><strong>Ciências Naturais:</strong></p>
              <ul>
                <li>Dinâmica populacional (modelos de Lotka-Volterra)</li>
                <li>Propagação de epidemias (modelos SIR)</li>
                <li>Dinâmica climática e meteorologia</li>
                <li>Processos biogeoquímicos</li>
                <li>Ecologia de populações</li>
              </ul>

              <p><strong>Engenharia e Tecnologia:</strong></p>
              <ul>
                <li>Sistemas de controlo automatizado</li>
                <li>Mecânica de fluidos computacional</li>
                <li>Análise e optimização estrutural</li>
                <li>Processamento digital de sinais</li>
                <li>Robótica e sistemas autónomos</li>
              </ul>
            </div>
            <div class="col-md-6">
              <p><strong>Ciências Económicas e Sociais:</strong></p>
              <ul>
                <li>Modelos econométricos avançados</li>
                <li>Análise quantitativa de risco financeiro</li>
                <li>Optimização de carteiras de investimento</li>
                <li>Teoria dos jogos aplicada</li>
                <li>Demografia e sociologia quantitativa</li>
              </ul>

              <p><strong>Medicina e Biologia:</strong></p>
              <ul>
                <li>Farmacocinética e farmacodinâmica</li>
                <li>Modelação de órgãos e tecidos</li>
                <li>Análise genómica e proteómica</li>
                <li>Neurociência computacional</li>
                <li>Biologia de sistemas</li>
              </ul>
            </div>
          </div>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Sistemas Multiagente: Fundamentos Teóricos</h4>
        <p>
          Um <strong>sistema multiagente</strong> constitui uma estrutura computacional ou natural composta por
          múltiplas entidades autónomas que interagem num ambiente partilhado. A teoria dos sistemas multiagente,
          desenvolvida na confluência da inteligência artificial, teoria dos sistemas e matemática aplicada, identifica
          características fundamentais específicas.
        </p>

        <InfoBox type="info" title="Características Fundamentais dos Agentes">
          <div class="row">
            <div class="col-md-6">
              <p><strong>Autonomia:</strong></p>
              <p class="small">
                Capacidade de tomar decisões independentes baseadas no estado interno e percepção ambiental, sem
                necessidade de controlo externo directo.
              </p>

              <p><strong>Reactividade:</strong></p>
              <p class="small">
                Habilidade de responder apropriadamente e em tempo útil a alterações nas condições ambientais,
                adaptando o comportamento conforme necessário.
              </p>
            </div>
            <div class="col-md-6">
              <p><strong>Proactividade:</strong></p>
              <p class="small">
                Aptidão para tomar iniciativa na prossecução de objectivos, demonstrando comportamento dirigido por
                metas em vez de puramente reactivo.
              </p>

              <p><strong>Sociabilidade:</strong></p>
              <p class="small">
                Capacidade de interacção com outros agentes através de protocolos de comunicação explícitos ou
                influência indirecta via modificação do ambiente partilhado.
              </p>
            </div>
          </div>

          <hr />

          <p><strong>Exemplos de Sistemas Multiagente:</strong></p>
          <div class="row">
            <div class="col-md-6">
              <p><u>Sistemas Naturais:</u></p>
              <ul class="small">
                <li>Cardumes de peixes</li>
                <li>Enxames de abelhas</li>
                <li>Bandos de pássaros</li>
                <li>Colónias de formigas</li>
                <li>Mercados financeiros</li>
              </ul>
            </div>
            <div class="col-md-6">
              <p><u>Sistemas Artificiais:</u></p>
              <ul class="small">
                <li>Redes de sensores distribuídos</li>
                <li>Sistemas de controlo de tráfego</li>
                <li>Algoritmos de optimização por enxames</li>
                <li>Jogos com NPCs inteligentes</li>
                <li>Robótica colaborativa</li>
              </ul>
            </div>
          </div>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Emergência em Sistemas Complexos</h4>
        <p>
          No contexto de sistemas multiagente, observa-se frequentemente o fenómeno da <strong>emergência</strong>,
          caracterizado pelo surgimento espontâneo de comportamentos complexos e organizados resultantes da interacção
          de regras simples aplicadas localmente.
        </p>

        <p>
          Esta propriedade fundamental dos sistemas complexos constitui um dos pilares da modelação matemática
          contemporânea, demonstrando como sistemas aparentemente elementares podem produzir comportamentos de
          extraordinária sofisticação.
        </p>

        <InfoBox type="theorem" title="Princípio da Emergência em Sistemas Complexos">
          <p>
            <strong>Definição Formal:</strong> Seja S um sistema composto por n agentes {a₁, a₂, ..., aₙ}, onde cada
            agente aᵢ segue um conjunto de regras locais Rᵢ. O comportamento emergente E(S) manifesta-se quando:
          </p>

          <p class="text-center"><strong>E(S) ∉ ⋃ᵢ₌₁ⁿ Rᵢ</strong></p>

          <p>
            Esta formulação expressa que as propriedades emergentes não podem ser deduzidas directamente do conhecimento
            das regras individuais de cada agente.
          </p>

          <hr />

          <div class="row">
            <div class="col-md-6">
              <p><strong>Não-linearidade:</strong></p>
              <p class="small">
                Pequenas alterações locais podem produzir mudanças globais desproporcionalmente grandes, evidenciando
                sensibilidade amplificada a perturbações menores.
              </p>

              <p><strong>Auto-organização:</strong></p>
              <p class="small">
                Padrões ordenados emergem espontaneamente sem necessidade de controlo centralizado, demonstrando
                capacidade endógena de estruturação.
              </p>
            </div>
            <div class="col-md-6">
              <p><strong>Irredutibilidade:</strong></p>
              <p class="small">
                O comportamento global transcende a simples soma das componentes individuais, manifestando propriedades
                qualitativamente distintas.
              </p>

              <p><strong>Sensibilidade a condições iniciais:</strong></p>
              <p class="small">
                Estados iniciais ligeiramente diferentes podem conduzir a resultados evolutivos drasticamente distintos,
                reflectindo a natureza caótica subjacente.
              </p>
            </div>
          </div>
        </InfoBox>
      </AcademicSection>

      <!-- Exemplo Prático -->
      <InfoBox type="note" title="Exemplo Prático">
        <p>
          Os conceitos teóricos de modelação matemática ganham vida através da implementação prática. O algoritmo de
          Reynolds exemplifica como regras matemáticas simples produzem comportamentos complexos emergentes.
        </p>
        <p class="small text-muted">
          Simulação interativa com implementação p5.js disponível para exploração prática.
        </p>
        <div class="mt-2">
          <button class="btn btn-outline-secondary btn-sm" @click="goToSimulation">
            <i class="bi bi-arrow-right-circle me-1"></i>Explorar Simulação
          </button>
        </div>
      </InfoBox>

      <!-- References centralized on the References page; removed inline references -->

      <div class="d-flex justify-content-end mt-4">
        <button class="btn btn-iscte" @click="goToSimulation">
          <i class="bi bi-play-circle me-2"></i>Ver Exemplo de Modelação
        </button>
      </div>
    </AcademicSection>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
  // Reference component removed (centralized bibliography)

const router = useRouter()
const goToSimulation = () => router.push('/modeling-simulation')
</script>