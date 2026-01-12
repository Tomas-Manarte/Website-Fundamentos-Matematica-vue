<template>
  <div class="page-content">
    <academic-section
      title="Simulação Interativa: Problema de Monty Hall"
      icon="bi-door-closed"
      :level="1"
      :numbered="false">

      <academic-section title="O Problema de Monty Hall" :level="2" :numbered="true">
        <p>
          O <strong>Problema de Monty Hall</strong> é um dos paradoxos probabilísticos mais famosos e contraintuitivos
          da matemática. Baseado no programa de televisão americano "Let's Make a Deal", apresentado por Monty Hall,
          este problema ganhou notoriedade em 1990 quando Marilyn vos Savant publicou a solução correta na revista
          Parade, gerando intensa controvérsia.
        </p>

        <info-box type="definition" title="Enunciado do Problema">
            <p><strong>Situação:</strong> Um concorrente está num programa de televisão e deve escolher uma de várias portas fechadas. 
          Atrás de uma porta está um carro (prémio), e atrás das outras estão cabras (sem valor).</p>

          <ol>
            <li>O concorrente escolhe uma porta (por exemplo, Porta 1)</li>
            <li>O apresentador, que <strong>sabe o que está atrás de cada porta</strong>, abre uma das portas restantes 
            que contém uma cabra</li>
            <li>O apresentador oferece: "Deseja <strong>trocar</strong> para a outra porta fechada ou 
            <strong>manter</strong> a sua escolha inicial?"</li>
          </ol>

          <p class="mt-3"><strong>Questão:</strong> Qual estratégia maximiza as suas chances de ganhar o carro?</p>
        </info-box>

        <p>
          A resposta é que <strong>trocar</strong> geralmente aumenta as suas chances de ganhar: por exemplo, com 3 portas
          trocar dá 2/3 contra 1/3 se mantiver a sua escolha.
        </p>
      </academic-section>

      <academic-section title="Análise Matemática Rigorosa" :level="2" :numbered="true">
        <h4 class="text-dark mb-3">Abordagem por Probabilidade Condicional</h4>

        <info-box type="theorem" title="Teorema de Byrnes das Probabilidades">
          <p><strong>Enunciado (resumo):</strong> O Teorema de Byrnes fornece uma relação entre probabilidades condicionais em contextos de eliminação de alternativas conhecidas por um observador informado, permitindo calcular a probabilidade atualizada de um evento quando um agente com conhecimento parcial remove opções incompatíveis com a sua observação.</p>

          <formula-box
            title="Fórmula (forma geral)"
            :formula="`P(A\\mid B)=\\frac{P(B\\mid A)\\,P(A)}{P(B)}`"
            description="Forma clássica do teorema de atualização de probabilidades."
            :variables="[
              { symbol: 'A', description: 'Evento cujo a probabilidade queremos atualizar' },
              { symbol: 'B', description: 'Evidência observada' },
              { symbol: 'P(B\\mid A)', description: 'Verossimilhança: probabilidade da evidência dado A' },
              { symbol: 'P(A)', description: 'Probabilidade a priori de A' },
              { symbol: 'P(B)', description: 'Probabilidade da evidência (normalização)' }
            ]"
            display-mode="block"
            :numbered="true"
          />

          <p class="mt-2"><strong>Aplicação ao Monty Hall:</strong> seja \(C\) a porta com o carro, \(E\) a porta escolhida inicialmente e \(H\) o evento "apresentador abre certas portas com cabras". Podemos escrever:</p>

          <formula-box
            title="Probabilidade condicional aplicada"
            :formula="`P(C=E\\mid H)=\\frac{P(H\\mid C=E)\\,P(C=E)}{P(H)}`"
            description="Probabilidade de o carro estar na mesma porta após a ação do apresentador."
            :variables="[
              { symbol: 'C', description: 'Porta que contém o carro' },
              { symbol: 'E', description: 'Porta escolhida inicialmente pelo jogador' },
              { symbol: 'H', description: 'Evento: apresentador abre portas com cabras conforme conhecimento prévio' }
            ]"
            display-mode="block"
            :numbered="true"
          />

          <formula-box
            title="Probabilidade complementar"
            :formula="`P(C\\neq E\\mid H)=1-P(C=E\\mid H)`"
            description="Probabilidade de o carro estar numa porta diferente após abertura de portas."
            :variables="[
              { symbol: 'C\\neq E', description: 'Evento: carro numa porta diferente da escolhida' },
              { symbol: 'P(C=E\\mid H)', description: 'Probabilidade de carro na porta escolhida após H' }
            ]"
            display-mode="block"
            :numbered="true"
          />

          <p class="mt-2"><strong>Interpretação:</strong> No Monty Hall, o apresentador escolhe deliberadamente portas com cabras para abrir, o que altera \(P(H\mid C=E)\) e concentra a probabilidade nas portas não escolhidas — justificando a estratégia de trocar.</p>

          <p class="mt-2 small text-muted">Referência: indica a fonte exacta que desejas inserir aqui; posso adicionar citações académicas (ex.: Bayes original, textos de estatística) se confirmares a referência desejada.</p>
        </info-box>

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

        </info-box>

        <h4 class="text-dark mb-3 mt-5">Explicação Intuitiva</h4>

        <info-box type="info" title="Por que Trocar é Melhor?">
          <p><strong>Raciocínio Simples:</strong></p>

          <p>1. <strong>Probabilidade Inicial:</strong> Quando o concorrente escolhe uma porta, tem 1/3 de probabilidade de estar certa 
          e 2/3 de probabilidade de estar errado.</p>

          <p>2. <strong>Informação Revelada:</strong> O apresentador <em>sempre</em> abre uma porta com cabra entre as 
          duas que o concorrente não escolheu. Esta ação não é aleatória — o apresentador está a eliminar estrategicamente uma porta sem valor.</p>

          <p>3. <strong>Concentração de Probabilidade:</strong> Se inicialmente o concorrente tinha 2/3 de probabilidade de ter escolhido 
          errado, essa probabilidade de 2/3 agora se concentra na porta restante não escolhida.</p>

          <hr />

          <p><strong>Analogia com 100 Portas:</strong></p>
          <p class="small">
            Imagine que existem 100 portas. O concorrente escolhe uma (1% de probabilidade de acertar). O apresentador abre então 98 
            portas com cabras, deixando apenas a sua escolha e uma outra porta. Faz sentido trocar? A resposta torna-se 
            óbvia: a escolha inicial tinha 1% de probabilidade, enquanto a porta restante concentra os outros 99% de 
            probabilidade!
          </p>
        </info-box>
      </academic-section>

      <!-- Simulação integrada -->
      <academic-section :level="2" :numbered="true">
        <info-box type="simulation" title="Simulação Interativa: Problema de Monty Hall" style="background: linear-gradient(135deg, #fff8e6 0%, #fff3d9 100%); border: 1px solid rgba(255, 193, 7, 0.15);">
          <p>Experimente a simulação interactiva abaixo: escolha uma porta clicando nela; o apresentador abrirá portas vazias e terá a opção de trocar.</p>

          <div class="d-flex flex-column flex-xl-row gap-3">
            <div class="flex-grow-1 border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #fffdf6 100%); flex: 1 1 72%; min-height: 620px; height: auto; max-height: none;">
              <div class="simulation-wrapper" style="width:100%; height:100%;">
                <p5-component ref="montySketch" sketch-src="MonthyHalldoors"></p5-component>
                <div class="simulation-help"><small class="text-muted">Clique numa porta para selecionar; o apresentador abrirá portas vazias e poderá optar por trocar a sua escolha.</small></div>
              </div>
            </div>

            <div style="min-width:260px; max-width:340px; width: 100%;">
              <div class="card">
                <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
                  <h6 class="mb-0 small"><i class="bi bi-sliders"></i> Controlos</h6>
                </div>
                <div class="card-body">
                  <div class="mb-3">
                    <label class="form-label small">Número de portas: <strong>{{ montyDoors }}</strong></label>
                    <input type="number" class="form-control form-control-sm" min="3" max="10" step="1" v-model.number="montyDoors" @change="updateMontyDoors">
                    <div class="form-text small">Insira um número inteiro entre 3 e 10.</div>
                  </div>

                  <div class="mb-3">
                    <label class="form-label small">Iterações automáticas: <strong>{{ montyIterations }}</strong></label>
                    <input type="number" class="form-control form-control-sm" min="0" max="10000" v-model.number="montyIterations" @change="updateMontyIterations">
                    <div class="form-text small">0 = sem iteração automática</div>
                  </div>

                  <div class="mb-3 d-grid">
                    <button class="btn btn-iscte btn-sm" @click="startMonty">Iniciar/Executar</button>
                    <button class="btn btn-outline-secondary btn-sm mt-2" @click="resetMonty">Reiniciar</button>
                  </div>

                  <div class="mt-2">
                    <small class="text-muted">Resultados exibidos no canvas: contagens de vitória/derrota e taxa de sucesso.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </info-box>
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

        <script>
        import AcademicSection from '../../ui/AcademicSection.vue';
        import InfoBox from '../../ui/InfoBox.vue';
        import Reference from '../../ui/Reference.vue';
        import FormulaBox from '../../math/FormulaBox.vue';
        import P5Component from '../../p5/P5Component.vue';

        export default {
          name: 'LogicMontyHall',
          components: {
            AcademicSection,
            InfoBox,
            Reference,
            FormulaBox,
            P5Component
          },
          data() {
            return {
              currentFormula: '',
              variables: {
                p: true,
                q: true
              },
              truthTable: [],
              formulaAnalysis: '',
              fndFormula: '',
              fncFormula: '',
              montyDoors: 3,
              montyIterations: 0,
            };
          },
          computed: {
            activeVariables() {
              return Object.keys(this.variables).filter(v => this.variables[v]).sort();
            }
          },
          methods: {
            updateTruthTable() {
              const vars = this.activeVariables;
              if (vars.length === 0) {
                this.truthTable = [];
                return;
              }

              const rows = Math.pow(2, vars.length);
              this.truthTable = [];

              for (let i = 0; i < rows; i++) {
                const row = {};
                vars.forEach((variable, index) => {
                  row[variable] = Boolean((i >> (vars.length - 1 - index)) & 1);
                });
        
                row.result = this.evaluateFormula(this.currentFormula, row);
                this.truthTable.push(row);
              }

              this.analyzeFormula();
            },

            evaluateFormula(formula, values) {
              if (!formula) return null;

              try {
                let jsFormula = formula
                  .replace(/¬|~/g, '!')
                  .replace(/\bxor\b/gi, '__XOR__')
                  .replace(/\bnxor\b/gi, '__NXOR__')
                  .replace(/∧|&/g, '&&')
                  .replace(/∨|\|/g, '||')
                  .replace(/→|>/g, '__IMPL__')
                  .replace(/↔|=/g, '__EQUIV__');

                Object.keys(values).forEach(variable => {
                  if (variable !== 'result') {
                    jsFormula = jsFormula.replace(new RegExp(`\\b${variable}\\b`, 'g'), values[variable]);
                  }
                });

                jsFormula = jsFormula.replace(/(\([^()]*\)|\w+)\s*__IMPL__\s*(\([^()]*\)|\w+)/g, '(!$1 || $2)');
                jsFormula = jsFormula.replace(/(\w+)\s*__XOR__\s*(\w+)/gi, '($1 !== $2)');
                jsFormula = jsFormula.replace(/(\w+)\s*__NXOR__\s*(\w+)/gi, '($1 === $2)');
                jsFormula = jsFormula.replace(/(\w+)\s*__EQUIV__\s*(\w+)/g, '($1 === $2)');

                return eval(jsFormula);
              } catch (error) {
                return null;
              }
            },
            updateMontyDoors() {
              // clamp to valid range and ensure integer
              let n = Math.round(Number(this.montyDoors) || 3)
              n = Math.max(3, Math.min(10, n))
              this.montyDoors = n
              if (this.$refs.montySketch) this.$refs.montySketch.updateParameter('number_of_doors', this.montyDoors)
            },
            updateMontyIterations() {
              if (this.$refs.montySketch) this.$refs.montySketch.updateParameter('number_of_iterations', this.montyIterations)
            },
            startMonty() {
              if (this.$refs.montySketch) {
                this.$refs.montySketch.updateParameter('start', true)
              }
            },
            resetMonty() {
              if (this.$refs.montySketch) this.$refs.montySketch.updateParameter('reset', true)
            },

            analyzeFormula() {
              const results = this.truthTable.map(row => row.result).filter(r => r !== null);
              if (results.length === 0) return;

              const trueCount = results.filter(r => r).length;
              const totalCount = results.length;

              if (trueCount === totalCount) {
                this.formulaAnalysis = 'Tautologia (sempre verdadeira)';
              } else if (trueCount === 0) {
                this.formulaAnalysis = 'Contradição (sempre falsa)';
              } else {
                this.formulaAnalysis = `Contingência (${trueCount}/${totalCount} casos verdadeiros)`;
              }
            }
          },

          mounted() {
            this.currentFormula = 'p ∧ q';
            this.updateTruthTable();
            this.$nextTick(() => {
              if (this.$refs.montySketch) {
                this.$refs.montySketch.updateParameter('number_of_doors', this.montyDoors)
                this.$refs.montySketch.updateParameter('number_of_iterations', this.montyIterations)
              }
            })
          }
        }
        </script>

        <style scoped>
        .form-check-input:checked {
          background-color: var(--bs-primary);
          border-color: var(--bs-primary);
        }

        .table th {
          position: sticky;
          top: 0;
          z-index: 10;
        }

        code {
          background-color: var(--bs-light);
          padding: 0.2rem 0.4rem;
          border-radius: 0.25rem;
          font-size: 0.9rem;
        }

        .simulation-wrapper {
          position: relative;
          width: 100%;
          height: auto;
          min-height: 620px;
        }

        .simulation-help {
          position: absolute;
          top: 10px;
          left: 12px;
          color: rgba(0,0,0,0.85);
          padding: 0;
          background: transparent;
          border-radius: 0;
          box-shadow: none;
          z-index: 10;
        }
        </style>
