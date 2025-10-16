<template>
  <div class="page-content">
    <academic-section 
      title="Simulação de Cardumes: Algoritmo de Reynolds"
      subtitle="Implementação prática do modelo de boids"
      icon="bi-diagram-3"
      :level="1">
      <!-- Intro -->
      <academic-section title="Aplicação de Movimento com Forças Aleatórias" :level="2" section-number="0" :numbered="true">
        <p>Antes de aplicarmos as três regras dos cardumes, vamos observar como os peixes se comportam com <strong>movimentos completamente aleatórios</strong>. Isto demonstra a importância das regras de coordenação que veremos a seguir.</p>
        <p>Cada peixe move-se de acordo com a <strong>equação fundamental de movimento</strong> (integração Euler semissimplética), mas com direções aleatórias:</p>
        <formula-box
          title="Equação de Movimento (integração)"
          formula="\mathbf{a}_i^t = \text{clip}\left(\frac{1}{m}\mathbf{f}_i^{\text{total}}, a_{\text{max}}\right) \\ \mathbf{v}_i^{t+1} = \text{clip}\left(\mathbf{v}_i^t + \mathbf{a}_i^t \Delta t, v_{\text{min}}, v_{\text{max}}\right) \\ \mathbf{x}_i^{t+1} = \mathbf{x}_i^t + \mathbf{v}_i^{t+1} \Delta t"
          description="Para maior estabilidade numérica usa-se Euler semissimplético (a posição usa a nova velocidade). A aceleração é limitada e a velocidade tem limites mínimo e máximo."
          :variables="[
            { symbol: 'a_i^t', description: 'Aceleração do peixe i no passo t (limitada por a_max)' },
            { symbol: 'f_i^{total}', description: 'Força total = w_s f_sep + w_c f_coh + w_a f_ali' },
            { symbol: 'm', description: 'Massa do peixe (tipicamente m = 1)' },
            { symbol: 'v_i^{t+1}', description: 'Nova velocidade (limitada entre v_min e v_max)' },
            { symbol: 'x_i^{t+1}', description: 'Nova posição (usa a velocidade já atualizada)' },
            { symbol: 'clip(v, min, max)', description: 'Limita v ao intervalo [min, max]' },
            { symbol: 'Δt', description: 'Intervalo de tempo discreto (tipicamente 1/60s)' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>

        <p class="small text-muted mb-4">
          <strong>Onde:</strong> <em>clip(v, min, max)</em> limita o vetor v ao intervalo [min, max]; 
          <em>clip(v, max)</em> reduz |v| para max se |v| > max (mantendo direção); 
          <em>Euler semissimplético</em> é mais estável numericamente que Euler simples pois a posição usa a velocidade já atualizada.
        </p>

        <!-- Simulação: Movimento Aleatório -->
        <info-box type="simulation" title="Simulação Interativa: Movimento Aleatório" 
                  style="background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%); border: 1px solid rgba(66, 133, 244, 0.2);">
          <p>Nesta simulação, cada peixe move-se de forma completamente independente, alterando continuamente a sua direção de movimento através de forças aleatórias aplicadas a cada frame da animação.</p>
          
          <div class="row mb-4">
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Características Observáveis:</h6>
              <ul class="mb-0">
                <li>Cada peixe tem velocidade e direção próprias</li>
                <li>Movimento imprevisível e não coordenado</li>
                <li>Ausência de interação entre indivíduos</li>
                <li>Distribuição espacial uniforme ao longo do tempo</li>
              </ul>
            </div>
          </div>

          <!-- Simulação e Controlos -->
          <div class="simulation-complete-container">
            <div class="d-flex flex-column flex-xl-row gap-3 simulation-layout">
              <div class="flex-grow-1">
                <div class="border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%); border-color: rgba(66, 133, 244, 0.3);">
                  <p5-component 
                    ref="fishMovement"
                    sketch-src="fishRandomMovement">
                  </p5-component>
                </div>
              </div>
              <div class="simulation-controls-sidebar">
                <simulation-control-panel
                  title="Controlo da Simulação"
                  :values="{ simulationRunning, fishCount, fishSpeed }"
                  :controls="randomMovementControls"
                  reset-button-text="Reset & Reiniciar"
                  info-title="Como funciona"
                  @action="handleControlAction"
                  @update="handleControlUpdate">
                  <template #info>
                    <p class="mb-1 small">• Cada peixe aplica forças aleatórias continuamente</p>
                    <p class="mb-1 small">• Velocidade de cada individuo é aleatória</p>
                    <p class="mb-1 small">• Velocidade limitada pelo parâmetro máximo</p>
                    <p class="mb-0 small">• Sem interação entre indivíduos</p>
                  </template>
                </simulation-control-panel>
              </div>
            </div>
          </div>
        </info-box>
      </academic-section>

      <!-- Regra 1: Separação -->
      <academic-section 
        title="Regra 1: Separação (Evitar Colisões)"
        :level="3"
        section-number="1"
        :numbered="true">
        
        <p>A primeira regra é intuitiva: <strong>"Evitar colisão com os vizinhos"</strong>. Cada peixe deve evitar colidir com outros peixes próximos, aplicando uma força repulsiva inversamente proporcional à distância ao quadrado.</p>
        
        <formula-box
          title="Força de Separação"
          formula="S_i = \{j \neq i: \|\mathbf{x}_j - \mathbf{x}_i\| < r_s\} \\ \mathbf{f}_i^{\text{sep}} = k_s \sum_{j \in S_i} \frac{\mathbf{x}_i - \mathbf{x}_j}{\|\mathbf{x}_i - \mathbf{x}_j\|^2 + \varepsilon}"
          description="Define primeiro o conjunto de vizinhos próximos dentro do raio de separação, depois calcula a força repulsiva com ganho k_s."
          :variables="[
            { symbol: 'S_i', description: 'Conjunto de vizinhos próximos (dentro do raio r_s)' },
            { symbol: 'r_s', description: 'Raio de separação (≈ 25 pixels)' },
            { symbol: 'k_s', description: 'Ganho de separação (intensidade da repulsão)' },
            { symbol: 'x_i - x_j', description: 'Vetor que aponta de j para i (direção de fuga)' },
            { symbol: '||x_i - x_j||²', description: 'Distância ao quadrado (força mais intensa quando muito perto)' },
            { symbol: 'ε', description: 'Constante pequena (≈ 0.01) para evitar divisão por zero' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>

        <!-- Simulação: Separação (colision avoidance) -->
        <info-box type="simulation" title="Simulação Interativa: Separação" 
                  style="background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%); border: 1px solid rgba(66, 133, 244, 0.2);">
          <p>Nesta simulação, cada peixe aplica forças de separação para evitar colisões com vizinhos próximos. A força é inversamente proporcional à distância, sendo mais intensa quando os peixes estão muito perto.</p>
          
          <div class="row mb-4">
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Características Observáveis:</h6>
              <ul class="mb-0">
                <li>Peixes <strong>afastam-se</strong> quando muito próximos</li>
                <li>Força <strong>mais intensa</strong> a distâncias menores</li>
                <li>Previne <strong>sobreposições</strong> e colisões</li>
                <li>Peixes <strong>espalham-se</strong> uniformemente no espaço</li>
              </ul>
            </div>
          </div>

          <!-- Simulação e Controlos -->
          <div class="simulation-complete-container">
            <div class="d-flex flex-column flex-xl-row gap-3 simulation-layout">
              <div class="flex-grow-1">
                <div class="border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%); border-color: rgba(66, 133, 244, 0.3);">
                  <p5-component 
                    ref="separationSketch"
                    sketch-src="fishSeparation">
                  </p5-component>
                </div>
              </div>
              <div class="simulation-controls-sidebar">
                <div class="card h-100" style="min-height: 400px;">
                  <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
                    <h6 class="mb-0 small"><i class="bi bi-sliders"></i> Controlos Globais</h6>
                  </div>
                  <div class="card-body d-flex flex-column p-3">
                    <!-- Parar/Iniciar -->
                    <div class="mb-3">
                      <button class="btn btn-sm w-100" 
                              :class="simulationRunning ? 'btn-warning' : 'btn-success'"
                              @click="toggleSimulation">
                        <i :class="simulationRunning ? 'bi bi-pause-fill' : 'bi bi-play-fill'"></i>
                        {{ simulationRunning ? 'Parar' : 'Iniciar' }}
                      </button>
                    </div>

                    <!-- Reiniciar -->
                    <div class="mb-3">
                      <button class="btn btn-iscte btn-sm w-100" @click="resetAllSimulations">
                        <i class="bi bi-arrow-clockwise"></i> Reset & Reiniciar
                      </button>
                    </div>

                    <!-- Número de Peixes -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Número de Peixes: <span class="badge" style="background: var(--iscte-blue);">{{ fishCount }}</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="10" 
                             max="100" 
                             v-model="fishCount"
                             @input="updateAllFishCount">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>10</span>
                        <span>100</span>
                      </div>
                    </div>

                    <!-- Velocidade -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Velocidade Máxima: <span class="badge" style="background: var(--iscte-light-blue);">{{ fishSpeed }}x</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="0.5" 
                             max="5" 
                             step="0.5"
                             v-model="fishSpeed"
                             @input="updateAllFishSpeed">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>0.5x</span>
                        <span>5x</span>
                      </div>
                    </div>

                    <!-- Mostrar Raios de Percepção -->
                    <div class="mb-3">
                      <div class="form-check">
                        <input class="form-check-input" 
                               type="checkbox" 
                               id="showPerceptionRadius"
                               v-model="showPerceptionRadius"
                               @change="togglePerceptionRadius">
                        <label class="form-check-label small" for="showPerceptionRadius">
                          <i class="bi bi-eye text-primary"></i> Mostrar Raios de Percepção
                        </label>
                      </div>
                      <div class="form-check">
                        <input class="form-check-input" 
                               type="checkbox" 
                               id="showRepulsionRadius"
                               v-model="showRepulsionRadius"
                               @change="toggleRepulsionRadius">
                        <label class="form-check-label small" for="showRepulsionRadius">
                          <i class="bi bi-eye text-danger"></i> Mostrar Raios de Repulsão
                        </label>
                      </div>
                    </div>

                    <!-- Controle do Raio de Repulsão -->
                    <div class="mb-3">
                      <label class="form-label small">
                        Raio de Repulsão: <span class="badge" style="background: var(--iscte-light-blue);">{{ Math.round(repulsionRadiusMultiplier * 100) }}%</span>
                      </label>
                      <div class="d-flex align-items-center">
                        <span class="small me-2">25%</span>
                        <input type="range" 
                               class="form-range flex-grow-1" 
                               min="0.25" max="1.0" step="0.05"
                               v-model="repulsionRadiusMultiplier"
                               @input="updateRepulsionRadius">
                        <span class="small ms-2">100%</span>
                      </div>
                    </div>

                    <!-- Info expandida -->
                    <div class="mt-auto">
                      <div class="alert alert-info small">
                        <h6 class="alert-heading text-dark">Como funciona:</h6>
                        <p class="mb-2">• <span class="text-primary">Percepção (azul)</span>: Raio onde detecta outros peixes</p>
                        <p class="mb-2">• <span class="text-danger">Repulsão (vermelho)</span>: Raio onde ativa separação</p>
                        <p class="mb-2">• Força inversamente proporcional à distância²</p>
                        <p class="mb-0">• Ajuste o raio de repulsão para diferentes comportamentos</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </info-box>
      </academic-section>
      
      <!-- Regra 2: Coesão -->
      <academic-section 
        title="Regra 2: Coesão (Manter-se Próximo do Grupo)"
        :level="3"
        section-number="2"
        :numbered="true">
        
        <p>A segunda regra contrabalança a primeira: <strong>"Dirige-te para a posição média dos teus vizinhos"</strong>. Esta regra faz com que os peixes se movam em direção ao centro de massa (centróide) do grupo local, criando coesão no cardume.</p>
        
        <formula-box
          title="Força de Coesão"
          formula="\mathbf{C}_i = \frac{1}{|N_i|}\sum_{j \in N_i} \mathbf{x}_j \\ \mathbf{f}_i^{\text{coh}} = k_c (\mathbf{C}_i - \mathbf{x}_i)"
          description="Calcula primeiro o centro de massa dos vizinhos, depois aplica uma força proporcional ao ganho k_c na direção do centro."
          :variables="[
            { symbol: 'C_i', description: 'Centro de massa dos vizinhos próximos' },
            { symbol: 'N_i', description: 'Conjunto de vizinhos próximos (raio de percepção)' },
            { symbol: 'k_c', description: 'Ganho de coesão (intensidade da atração)' },
            { symbol: 'C_i - x_i', description: 'Vetor que aponta para o centro do grupo' },
            { symbol: '|N_i|', description: 'Número de vizinhos próximos' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>

        <!-- Simulação: Coesão -->
        <info-box type="simulation" title="Simulação: Coesão + Separação" 
                  description="Veja como a coesão atrai os peixes para o centro de massa dos vizinhos, contrabalançando a separação."
                  style="background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%); border: 1px solid rgba(66, 133, 244, 0.2);">
          
          <p>Nesta simulação, cada peixe combina duas forças: atração para o centro do grupo próximo (coesão) e repulsão dos vizinhos muito próximos (separação). O equilíbrio entre estas duas forças cria um comportamento de cardume coeso mas sem colisões.</p>

          <div class="row mb-4">
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Características Observáveis:</h6>
              <ul class="mb-0">
                <li>Peixes mantêm-se próximos do centro do grupo</li>
                <li>Evitam colisões quando muito próximos</li>
                <li>Formação de grupos coesos e estáveis</li>
                <li>Movimento coordenado do cardume como unidade</li>
              </ul>
            </div>
          </div>

          <!-- Simulação e Controlos -->
          <div class="simulation-complete-container">
            <div class="d-flex flex-column flex-xl-row gap-3 simulation-layout">
              <div class="flex-grow-1">
                <div class="border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%); border-color: rgba(66, 133, 244, 0.3);">
                  <p5-component 
                      ref="fishCohesionSimulation"
                      sketch-src="fishCohesion">
                  </p5-component>
                </div>
              </div>
              <div class="simulation-controls-sidebar">
                <div class="card h-100" style="min-height: 450px;">
                  <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
                    <h6 class="mb-0 small"><i class="bi bi-sliders"></i> Controlos da Simulação</h6>
                  </div>
                  <div class="card-body d-flex flex-column p-3">
                  <!-- Parar/Iniciar -->
                  <div class="mb-3">
                    <button class="btn btn-sm w-100" 
                            :class="isCohesionRunning ? 'btn-warning' : 'btn-success'"
                            @click="toggleCohesionSimulation">
                      <i :class="isCohesionRunning ? 'bi bi-pause-fill' : 'bi bi-play-fill'"></i>
                      {{ isCohesionRunning ? 'Parar' : 'Iniciar' }}
                    </button>
                  </div>

                  <!-- Reiniciar -->
                  <div class="mb-3">
                    <button class="btn btn-iscte btn-sm w-100" @click="resetCohesionSimulation">
                      <i class="bi bi-arrow-clockwise"></i> Reset & Reiniciar
                    </button>
                  </div>

                  <!-- Número de Peixes -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Número de Peixes: <span class="badge" style="background: var(--iscte-blue);">{{ cohesionFishCount }}</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="10" 
                           max="100" 
                           v-model="cohesionFishCount"
                           @input="updateCohesionFishCount">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>10</span>
                      <span>100</span>
                    </div>
                  </div>

                  <!-- Velocidade -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Velocidade Máxima: <span class="badge" style="background: var(--iscte-light-blue);">{{ cohesionFishSpeed }}x</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="0.5" 
                           max="5" 
                           step="0.5"
                           v-model="cohesionFishSpeed"
                           @input="updateCohesionFishSpeed">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>0.5x</span>
                      <span>5x</span>
                    </div>
                  </div>

                  <!-- Força de Separação -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Força de Separação <small class="text-muted">(intensidade)</small>: <span class="badge" style="background: var(--iscte-blue);">{{ cohesionSeparationForce }}x</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="0" 
                           max="4" 
                           step="0.1"
                           v-model="cohesionSeparationForce"
                           @input="updateCohesionSeparationForce">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>0x</span>
                      <span>4x</span>
                    </div>
                  </div>

                  <!-- Força de Coesão -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Força de Coesão <small class="text-muted">(intensidade)</small>: <span class="badge" style="background: var(--iscte-light-blue);">{{ cohesionCohesionForce }}x</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="0" 
                           max="3" 
                           step="0.1"
                           v-model="cohesionCohesionForce"
                           @input="updateCohesionCohesionForce">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>0x</span>
                      <span>3x</span>
                    </div>
                  </div>

                  <!-- Raio de Percepção -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Raio de Percepção <small class="text-muted">(onde detecta)</small>: <span class="badge" style="background: var(--iscte-blue);">{{ cohesionPerceptionRadius }}px</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="20" 
                           max="120" 
                           step="5"
                           v-model="cohesionPerceptionRadius"
                           @input="updateCohesionPerceptionRadius">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>20px</span>
                      <span>120px</span>
                    </div>
                  </div>

                  <!-- Raio de Repulsão -->
                  <div class="mb-3">
                    <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                      Raio de Repulsão <small class="text-muted">(onde foge)</small>: <span class="badge" style="background: var(--iscte-light-blue);">{{ Math.round(cohesionRepulsionRadiusMultiplier * 100) }}%</span>
                    </label>
                    <input type="range" 
                           class="form-range" 
                           min="0.25" 
                           max="1.0" 
                           step="0.05"
                           v-model="cohesionRepulsionRadiusMultiplier"
                           @input="updateCohesionRepulsionRadius">
                    <div class="d-flex justify-content-between small text-muted">
                      <span>25%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  <!-- Mostrar Raios de Percepção -->
                  <div class="mb-3">
                    <div class="form-check">
                      <input class="form-check-input" 
                             type="checkbox" 
                             id="showCohesionPerceptionRadius"
                             v-model="showCohesionPerceptionRadius"
                             @change="toggleCohesionPerceptionRadius">
                      <label class="form-check-label small" for="showCohesionPerceptionRadius">
                        <i class="bi bi-eye" style="color: #4285f4;"></i> Mostrar Raios de Percepção
                      </label>
                    </div>
                    <div class="form-check">
                      <input class="form-check-input" 
                             type="checkbox" 
                             id="showCohesionCenter"
                             v-model="showCohesionCenter"
                             @change="toggleCohesionCenter">
                      <label class="form-check-label small" for="showCohesionCenter">
                        <i class="bi bi-eye" style="color: #4285f4;"></i> Mostrar Raios de Coesão
                      </label>
                    </div>
                  </div>

                  <!-- Info expandida -->
                  <div class="mt-auto">
                    <div class="alert alert-info small">
                      <h6 class="alert-heading text-dark">Como funciona:</h6>
                      <p class="mb-2">• <span class="text-primary">Raio de percepção</span>: Distância máxima para detectar vizinhos</p>
                      <p class="mb-2">• <span class="text-danger">Raio de repulsão</span>: % do raio onde ativa separação (dentro deste raio = foge)</p>
                      <p class="mb-2">• <span class="text-primary">Força de separação</span>: Quão forte é a repulsão (maior = foge mais rápido)</p>
                      <p class="mb-2">• <span class="text-danger">Força de coesão</span>: Quão forte é a atração ao grupo (maior = junta-se mais rápido)</p>
                      <p class="mb-0"><strong>Dica:</strong> Raios definem <em>onde</em> age, forças definem <em>quão forte</em> age</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </info-box>
      </academic-section>
      
      <!-- Regra 3: Alinhamento -->
      <academic-section 
        title="Regra 3: Alinhamento (Sincronizar Direções)"
        :level="3"
        section-number="3"
        :numbered="true">
        
        <p>A terceira regra promove coordenação: <strong>"Vai na mesma direção que os teus vizinhos"</strong>. Esta regra faz com que o grupo se mova de forma sincronizada, como um cardume real.</p>
        
        <formula-box
          title="Força de Alinhamento"
          formula="\bar{\mathbf{v}}_i = \frac{1}{|N_i|}\sum_{j \in N_i}\mathbf{v}_j \\ \mathbf{f}_i^{\text{ali}} = k_a (\bar{\mathbf{v}}_i - \mathbf{v}_i)"
          description="Calcula primeiro a velocidade média dos vizinhos, depois aplica uma força proporcional ao ganho k_a para alinhar as direções. Formulação alternativa com tempo de relaxação: f = (m/t_ali)(v̄ - v)."
          :variables="[
            { symbol: 'v̄_i', description: 'Velocidade média dos vizinhos próximos' },
            { symbol: 'N_i', description: 'Conjunto de vizinhos próximos (raio de alinhamento)' },
            { symbol: 'k_a', description: 'Ganho de alinhamento (intensidade da sincronização)' },
            { symbol: 'v̄_i - v_i', description: 'Diferença para alinhar com a velocidade média' },
            { symbol: '|N_i|', description: 'Número de vizinhos próximos' },
            { symbol: 't_{ali}', description: 'Alternativa: tempo de relaxação (k_a ≈ m/t_ali)' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>
      </academic-section>

      <!-- Simulação Completa: Todas as Regras -->
      <academic-section 
        title="Simulação Completa: Cardume com Todas as Regras"
        :level="2"
        section-number="3"
        :numbered="true">
        
        <p>Agora que conhecemos as três regras fundamentais, vamos vê-las <strong>trabalhando em conjunto</strong>. Esta simulação demonstra como comportamentos complexos emergem da interação simples entre regras locais.</p>

        <!-- Simulação: Modelo Completo -->
        <info-box type="simulation" title="Simulação Completa: Cardume com Todas as Regras" 
                  description="A síntese final que combina separação, coesão e alinhamento para criar um comportamento emergente de cardume real."
                  style="background: linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%); border: 1px solid rgba(66, 133, 244, 0.2);">
          
          <p>Esta é a simulação final que demonstra como as três regras simples de Reynolds criam comportamentos complexos e emergentes. Experimente diferentes combinações de pesos para observar como o comportamento coletivo muda dramaticamente.</p>

          <div class="row mb-4">
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Comportamentos Emergentes:</h6>
              <ul class="mb-0">
                <li><strong>Cardumes coesos</strong> que se movem como uma unidade</li>
                <li><strong>Movimentos sincronizados</strong> e fluidos</li>
                <li><strong>Evitam colisões</strong> mas mantêm proximidade</li>
                <li><strong>Formação de grupos</strong> dinâmicos e adaptativos</li>
              </ul>
            </div>
            <div class="col-md-6">
              <h6 class="text-dark fw-bold mb-2">Experiências Sugeridas:</h6>
              <ul class="mb-0">
                <li><strong>Só Separação:</strong> Coesão = 0, Alinhamento = 0</li>
                <li><strong>Só Coesão:</strong> Separação = 0, Alinhamento = 0</li>
                <li><strong>Cardume Real:</strong> Separação > Coesão ≈ Alinhamento</li>
                <li><strong>Caos Ordenado:</strong> Alinhamento muito alto</li>
              </ul>
            </div>
          </div>

          <!-- Simulação e Controlos -->
          <div class="simulation-complete-container">
            <div class="d-flex flex-column flex-xl-row gap-3 simulation-layout">
              <div class="flex-grow-1">
                <div class="border rounded p-2" style="background: linear-gradient(135deg, #ffffff 0%, #f8faff 100%); border-color: rgba(66, 133, 244, 0.3);">
                  <p5-component 
                      ref="fishAlignmentSimulation"
                      sketch-src="fishAlignment">
                  </p5-component>
                </div>
              </div>
              <div class="simulation-controls-sidebar">
                <div class="card h-100" style="min-height: 500px;">
                  <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
                    <h6 class="mb-0 small">Controlo Completo</h6>
                  </div>
                  <div class="card-body d-flex flex-column p-3">
                    <!-- Parar/Iniciar -->
                    <div class="mb-3">
                      <button class="btn btn-sm w-100" 
                              :class="simulationRunning ? 'btn-warning' : 'btn-success'"
                              @click="toggleSimulation">
                        {{ simulationRunning ? 'Parar' : 'Iniciar' }}
                      </button>
                    </div>

                    <!-- Reiniciar -->
                    <div class="mb-3">
                      <button class="btn btn-iscte btn-sm w-100" @click="resetAllSimulations">
                        Reset & Reiniciar
                      </button>
                    </div>

                    <!-- Número de Peixes -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Número de Peixes: <span class="badge" style="background: var(--iscte-blue);">{{ fishCount }}</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="10" 
                             max="100" 
                             v-model="fishCount"
                             @input="updateFishCount">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>10</span>
                        <span>100</span>
                      </div>
                    </div>

                    <!-- Velocidade Máxima -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Velocidade Máxima: <span class="badge" style="background: var(--iscte-blue);">{{ maxSpeed }}x</span>
                      </label>
                      <input type="range" 
                             class="form-range" 
                             min="0.5" 
                             max="5" 
                             step="0.1"
                             v-model="maxSpeed"
                             @input="updateMaxSpeed">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>0.5x</span>
                        <span>5x</span>
                      </div>
                    </div>

                    <hr class="my-3">
                    <h6 class="small fw-semibold mb-2" style="color: var(--iscte-blue);">Pesos das Forças:</h6>

                    <!-- Força de Separação -->
                    <div class="mb-2">
                      <label class="form-label small fw-semibold text-danger">
                        Separação: <span class="badge bg-danger">{{ separationWeight.toFixed(1) }}</span>
                      </label>
                      <input type="range" class="form-range" min="0" max="3" step="0.1" v-model="separationWeight" @input="updateForceWeights">
                    </div>

                    <!-- Força de Coesão -->
                    <div class="mb-2">
                      <label class="form-label small fw-semibold text-success">
                        Coesão: <span class="badge bg-success">{{ cohesionWeight.toFixed(1) }}</span>
                      </label>
                      <input type="range" class="form-range" min="0" max="3" step="0.1" v-model="cohesionWeight" @input="updateForceWeights">
                    </div>

                    <!-- Força de Alinhamento -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold text-primary">
                        Alinhamento: <span class="badge bg-primary">{{ alignmentWeight.toFixed(1) }}</span>
                      </label>
                      <input type="range" class="form-range" min="0" max="3" step="0.1" v-model="alignmentWeight" @input="updateForceWeights">
                    </div>

                    <hr class="my-3">
                    <h6 class="small fw-semibold mb-2" style="color: var(--iscte-blue);">Raios de Atuação:</h6>

                    <!-- Raio de Percepção Principal -->
                    <div class="mb-2">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Raio Percepção: <span class="badge bg-primary">{{ perceptionRadius }}px</span>
                      </label>
                      <input type="range" class="form-range" min="30" max="100" v-model="perceptionRadius" @input="updatePerceptionRadii">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>30px</span>
                        <span>100px</span>
                      </div>
                    </div>

                    <!-- Raio de Separação (percentagem do raio de percepção) -->
                    <div class="mb-3">
                      <label class="form-label small fw-semibold" style="color: var(--iscte-blue);">
                        Separação: <span class="badge bg-danger">{{ separationRadius }}%</span> do raio percepção
                      </label>
                      <input type="range" class="form-range" min="25" max="75" v-model="separationRadius" @input="updatePerceptionRadii">
                      <div class="d-flex justify-content-between small text-muted">
                        <span>25%</span>
                        <span>75%</span>
                      </div>
                    </div>

                    <!-- Visualizações -->
                    <div class="mb-3">
                      <h6 class="small fw-semibold mb-2" style="color: var(--iscte-blue);">Visualizações:</h6>
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="showPerceptionRadius" v-model="showPerceptionRadius" @change="toggleVisualization">
                        <label class="form-check-label small" for="showPerceptionRadius">
                          <span class="text-primary">■</span> Raios de Percepção
                        </label>
                      </div>
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="showSeparationRadius" v-model="showSeparationRadius" @change="toggleVisualization">
                        <label class="form-check-label small" for="showSeparationRadius">
                          <span class="text-danger">■</span> Raios de Separação
                        </label>
                      </div>
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="showCohesionRadius" v-model="showCohesionRadius" @change="toggleVisualization">
                        <label class="form-check-label small" for="showCohesionRadius">
                          <span class="text-success">■</span> Raios de Coesão
                        </label>
                      </div>
                      <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="showAlignmentRadius" v-model="showAlignmentRadius" @change="toggleVisualization">
                        <label class="form-check-label small" for="showAlignmentRadius">
                          <span class="text-primary">■</span> Raios de Alinhamento
                        </label>
                      </div>
                    </div>

                    <!-- Info expandida -->
                    <div class="mt-auto">
                      <div class="alert alert-info small">
                        <h6 class="alert-heading text-dark">Como Funciona:</h6>
                        <p class="mb-2"><strong>Pesos equilibrados:</strong> Cardume natural e fluido</p>
                        <p class="mb-2"><strong>Separação alta:</strong> Peixes espalham-se</p>
                        <p class="mb-2"><strong>Coesão alta:</strong> Grupos muito compactos</p>
                        <p class="mb-0"><strong>Alinhamento alto:</strong> Movimentos sincronizados</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </info-box>
      </academic-section>

      <!-- Modelo Matemático: Síntese Teórica -->
      <academic-section 
        title="Modelo Matemático: Síntese e Formulação Completa"
        :level="2"
        section-number="4"
        :numbered="true">
        
        <p>Após experimentar com a simulação, podemos formalizar matematicamente o <strong>modelo completo de Reynolds</strong>. O comportamento emergente de cardume resulta da aplicação simultânea e balanceada das três forças:</p>
        
        <formula-box
          title="Força Total Resultante"
          formula="\mathbf{f}^{\text{total}}_i = w_s \cdot \mathbf{f}^{\text{sep}}_i + w_c \cdot \mathbf{f}^{\text{coh}}_i + w_a \cdot \mathbf{f}^{\text{ali}}_i"
          description="Combinação linear das três forças básicas, cada uma multiplicada pelo seu peso respectivo. Os pesos w_s, w_c, w_a podem ser interpretados como os ganhos k_s, k_c, k_a das fórmulas individuais."
          :variables="[
            { symbol: 'f^{total}_i', description: 'Força resultante aplicada ao peixe i' },
            { symbol: 'w_s', description: 'Peso da separação (tipicamente mais alto ≈ 1.5)' },
            { symbol: 'w_c', description: 'Peso da coesão (≈ 1.0)' },
            { symbol: 'w_a', description: 'Peso do alinhamento (≈ 1.0)' },
            { symbol: 'f^{sep}, f^{coh}, f^{ali}', description: 'Forças de separação, coesão e alinhamento' }
          ]"
          display-mode="block"
          :numbered="true">
        </formula-box>

        <p class="small text-muted mb-4">
          <strong>Onde:</strong> Esta formulação final integra todas as forças numa única equação. A <em>emergência</em> surge quando w_s, w_c, w_a estão equilibrados, criando comportamentos coletivos complexos a partir de regras individuais simples.
        </p>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
/**
 * ============================================
 * IMPORTS - Componentes e bibliotecas
 * ============================================
 */
import AcademicSection from '../ui/AcademicSection.vue';
import InfoBox from '../ui/InfoBox.vue';
import FormulaBox from '../math/FormulaBox.vue';
import P5Component from '../p5/P5Component.vue';
import SimulationControlPanel from '../p5/SimulationControlPanel.vue';
import p5 from 'p5';

export default {
  name: 'ModelingSimulation',
  
  /**
   * ============================================
   * COMPONENTES REGISTADOS
   * ============================================
   */
  components: {
    AcademicSection,
    InfoBox,
    FormulaBox,
    P5Component,
    SimulationControlPanel
  },
  
  /**
   * ============================================
   * DADOS REATIVOS - Estado da aplicacao
   * ============================================
   */
  data() {
    return {
      // ========== CONTROLOS GLOBAIS ==========
      simulationRunning: true,
      fishCount: 60,
      fishSpeed: 2.0,
      maxSpeed: 2.0,          // Para simulação completa
      
      // ========== PESOS DAS FORCAS (Algoritmo de Reynolds) ==========
      separationWeight: 1.5,  // Forca de separacao (evitar colisoes)
      cohesionWeight: 1.0,     // Forca de coesao (aproximar do grupo)
      alignmentWeight: 1.0,    // Forca de alinhamento (seguir direcao do grupo)
      
      // ========== RAIOS DE PERCEPCAO ==========
      perceptionRadius: 60,    // Raio principal de percepção
      separationRadius: 50,    // Percentagem do raio de percepção (para separação)
      
      // ========== OPCOES DE VISUALIZACAO ==========
      showPerceptionRadius: false,
      showSeparationRadius: false,
      showCohesionRadius: false,
      showAlignmentRadius: false,
      showAlignmentRadius: false,
      showVelocityVectors: false,
      
      // ========== CONFIGURACOES ESPECIFICAS ==========
      repulsionRadiusMultiplier: 0.5, // Controla o raio de repulsão como % do raio de percepção
      
      // ========== SIMULACAO DE COESAO ==========
      isCohesionRunning: true,
      cohesionFishCount: 50,
      cohesionFishSpeed: 2.0,
      cohesionSeparationForce: 2.0,  // Aumentado para evitar colapso
      cohesionCohesionForce: 1.5,    // Reduzido ligeiramente
      cohesionPerceptionRadius: 60,  // Aumentado
      cohesionRepulsionRadiusMultiplier: 0.5, // Controlo do raio de repulsão
      showCohesionPerceptionRadius: false,
      showCohesionCenter: false,
      
      // ========== CONTROLOS INDIVIDUAIS ==========
      // (Sem controlos individuais atualmente implementados)
      
      // ========== CONFIGURACOES DE CONTROLOS ==========
      randomMovementControls: [
        {
          type: 'range',
          key: 'fishCount',
          label: 'Número de Peixes',
          min: 10,
          max: 100,
          showMinMax: true,
          updateMethod: 'updateAllFishCount'
        },
        {
          type: 'range',
          key: 'fishSpeed',
          label: 'Velocidade Máxima',
          min: 0.5,
          max: 5,
          step: 0.5,
          showMinMax: true,
          minLabel: '0.5x',
          maxLabel: '5x',
          suffix: 'x',
          format: 'suffix',
          badgeStyle: 'background: var(--iscte-light-blue);',
          updateMethod: 'updateAllFishSpeed'
        }
      ]
    }
  },

  mounted() {
    // Inicializar simulação completa com valores corretos
    this.$nextTick(() => {
      setTimeout(() => {
        this.initializeCompleteSimulation();
      }, 500); // Dar tempo para os sketches carregarem
    });
  },

  /**
   * ============================================
   * METODOS - Logica da aplicacao
   * ============================================
   */
  methods: {
    
    // ========== INICIALIZACAO ==========
    
    /**
     * Inicializa a simulação completa com os valores corretos do Vue
     */
    initializeCompleteSimulation() {
      if (this.$refs.fishAlignmentSimulation && this.$refs.fishAlignmentSimulation.updateParameter) {
        // Enviar todos os parâmetros iniciais
        this.$refs.fishAlignmentSimulation.updateParameter('fishCount', this.fishCount);
        this.$refs.fishAlignmentSimulation.updateParameter('fishSpeed', this.maxSpeed);
        this.$refs.fishAlignmentSimulation.updateParameter('simulationRunning', this.simulationRunning);
        
        this.$refs.fishAlignmentSimulation.updateParameter('forceWeights', {
          separation: this.separationWeight,
          cohesion: this.cohesionWeight,
          alignment: this.alignmentWeight
        });
        
        // Calcular raios corretamente
        const separationRadiusPixels = (this.perceptionRadius * this.separationRadius) / 100;
        this.$refs.fishAlignmentSimulation.updateParameter('perceptionRadii', {
          separation: separationRadiusPixels,
          cohesion: this.perceptionRadius,
          alignment: this.perceptionRadius
        });
        
        console.log('Simulação completa inicializada com valores do Vue');
      } else {
        console.warn('fishAlignmentSimulation não está disponível para inicialização');
      }
    },    // ========== GESTAO DE COMPONENTES DE CONTROLO ==========
    
    /**
     * Lida com acoes dos paineis de controlo (play/pause, reset)
     */
    handleControlAction(action) {
      if (this[action]) {
        this[action]();
      }
    },
    
    /**
     * Lida com atualizacoes de valores dos controlos
     */
    handleControlUpdate(key, value, updateMethod) {
      // Converter valor para numero se necessario
      const numericValue = ['fishCount', 'fishSpeed'].includes(key) ? parseFloat(value) : value;
      this[key] = numericValue;
      
      // Executar metodo de atualizacao se especificado
      if (updateMethod && this[updateMethod]) {
        this[updateMethod]();
      }
    },
    
    // ========== CONTROLOS GLOBAIS DA SIMULACAO ==========
    
    /**
     * Alterna entre play/pause das simulacoes
     */
    toggleSimulation() {
      this.simulationRunning = !this.simulationRunning;
      this.updateAllSimulations('simulationRunning', this.simulationRunning);
    },
    
    /**
     * Reinicia todas as simulacoes para o estado inicial
     * e repoe os parametros para os valores default
     */
    resetAllSimulations() {
      // Resetar valores para defaults
      this.fishCount = 50;
      this.fishSpeed = 2.0;
      this.simulationRunning = true;
      
      // Resetar configurações específicas
      this.repulsionRadiusMultiplier = 0.5;
      this.showPerceptionRadius = false;
      this.showRepulsionRadius = false;
      
      // Atualizar simulações com valores resetados
      this.updateAllSimulations('reset', true);
      this.updateAllFishCount();
      this.updateAllFishSpeed();
      this.updateRepulsionRadius();
      this.togglePerceptionRadius();
      this.toggleRepulsionRadius();
      this.updateAllSimulations('simulationRunning', this.simulationRunning);
    },
    
    // ========== ATUALIZACAO DE PARAMETROS ==========
    
    /**
     * Atualiza numero de peixes em todas as simulacoes
     */
    updateAllFishCount() {
      this.updateAllSimulations('fishCount', this.fishCount);
    },
    
    /**
     * Atualiza velocidade maxima dos peixes
     */
    updateAllFishSpeed() {
      this.updateAllSimulations('fishSpeed', this.fishSpeed);
    },
    
    /**
     * Atualiza numero de peixes (método individual para simulação completa)
     */
    updateFishCount() {
      this.updateAllSimulations('fishCount', this.fishCount);
    },
    
    /**
     * Atualiza velocidade maxima (método individual para simulação completa)
     */
    updateMaxSpeed() {
      this.updateAllSimulations('fishSpeed', this.maxSpeed);
    },
    
    /**
     * Atualiza pesos das forcas do algoritmo de Reynolds
     */
    updateForceWeights() {
      this.updateAllSimulations('forceWeights', {
        separation: this.separationWeight,
        cohesion: this.cohesionWeight,
        alignment: this.alignmentWeight
      });
    },
    
    /**
     * Atualiza raios de percepcao para cada tipo de forca
     * Coesão e alinhamento usam o raio de percepção completo
     * Separação usa uma percentagem do raio de percepção
     */
    updatePerceptionRadii() {
      const separationRadiusPixels = (this.perceptionRadius * this.separationRadius) / 100;
      
      this.updateAllSimulations('perceptionRadii', {
        separation: separationRadiusPixels,
        cohesion: this.perceptionRadius,
        alignment: this.perceptionRadius
      });
    },
    
    // ========== OPCOES DE VISUALIZACAO ==========
    
    /**
     * Atualiza opcoes de visualizacao (raios, vetores, etc)
     */
    toggleVisualization() {
      this.updateAllSimulations('visualization', {
        showSeparationRadius: this.showSeparationRadius,
        showCohesionRadius: this.showCohesionRadius,
        showAlignmentRadius: this.showAlignmentRadius,
        showVelocityVectors: this.showVelocityVectors
      });
    },
    
    togglePerceptionRadius() {
      this.updateAllSimulations('showPerceptionRadius', this.showPerceptionRadius);
    },
    
    toggleRepulsionRadius() {
      this.updateAllSimulations('showRepulsionRadius', this.showRepulsionRadius);
    },
    
    updateRepulsionRadius() {
      this.updateAllSimulations('repulsionRadiusMultiplier', this.repulsionRadiusMultiplier);
    },
    
    // ========== PRESETS DE CONFIGURACAO ==========
    
    /**
     * Aplica configuracoes predefinidas (equilibrado, apertado, solto, caotico)
     */
    applyPreset(presetType) {
      // Apply different preset configurations
      const presets = {
        balanced: {
          separationWeight: 1.5,
          cohesionWeight: 1.0,
          alignmentWeight: 1.0,
          separationRadius: 25,
          cohesionRadius: 50,
          alignmentRadius: 50
        },
        tight: {
          separationWeight: 1.0,
          cohesionWeight: 2.5,
          alignmentWeight: 1.8,
          separationRadius: 20,
          cohesionRadius: 70,
          alignmentRadius: 60
        },
        loose: {
          separationWeight: 2.0,
          cohesionWeight: 0.5,
          alignmentWeight: 0.3,
          separationRadius: 35,
          cohesionRadius: 40,
          alignmentRadius: 30
        },
        chaotic: {
          separationWeight: 0.1,
          cohesionWeight: 0.1,
          alignmentWeight: 0.1,
          separationRadius: 15,
          cohesionRadius: 25,
          alignmentRadius: 20
        }
      };
      
      const preset = presets[presetType];
      if (preset) {
        Object.assign(this, preset);
        this.updateForceWeights();
        this.updatePerceptionRadii();
      }
    },
    
    // ========== COMUNICACAO COM SIMULACOES P5 ==========
    
    /**
     * Metodo auxiliar para comunicar com todas as simulacoes P5
     * Envia parametros atualizados para todos os sketches ativos
     */
    updateAllSimulations(property, value) {
      // Update individual simulation sketches via refs
      const simRefs = ['fishMovement', 'separationSketch', 'fishCohesionSimulation', 'fishAlignmentSimulation'];
      simRefs.forEach(refName => {
        if (this.$refs[refName] && this.$refs[refName].updateParameter) {
          this.$refs[refName].updateParameter(property, value);
        }
      });
    },

    // ========== CONTROLOS SIMULACAO COESAO ==========
    
    /**
     * Liga/desliga a simulação de coesão
     */
    toggleCohesionSimulation() {
      this.isCohesionRunning = !this.isCohesionRunning;
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('simulationRunning', this.isCohesionRunning);
      }
    },

    /**
     * Atualiza o número de peixes na simulação de coesão
     */
    updateCohesionFishCount() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('fishCount', this.cohesionFishCount);
      }
    },

    /**
     * Atualiza a velocidade dos peixes na simulação de coesão
     */
    updateCohesionFishSpeed() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('fishSpeed', this.cohesionFishSpeed);
      }
    },

    /**
     * Atualiza a força de separação na simulação de coesão
     */
    updateCohesionSeparationForce() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('separationForce', this.cohesionSeparationForce);
      }
    },

    /**
     * Atualiza a força de coesão na simulação de coesão
     */
    updateCohesionCohesionForce() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('cohesionForce', this.cohesionCohesionForce);
      }
    },

    /**
     * Atualiza o raio de percepção na simulação de coesão
     */
    updateCohesionPerceptionRadius() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('perceptionRadius', this.cohesionPerceptionRadius);
      }
    },

    /**
     * Atualiza o raio de repulsão na simulação de coesão
     */
    updateCohesionRepulsionRadius() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('repulsionRadiusMultiplier', this.cohesionRepulsionRadiusMultiplier);
      }
    },

    /**
     * Liga/desliga a visualização dos raios de percepção na simulação de coesão
     */
    toggleCohesionPerceptionRadius() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('showPerceptionRadius', this.showCohesionPerceptionRadius);
      }
    },

    /**
     * Liga/desliga a visualização dos centros de coesão
     */
    toggleCohesionCenter() {
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('showCohesionCenter', this.showCohesionCenter);
      }
    },

    /**
     * Reset da simulação de coesão
     */
    resetCohesionSimulation() {
      this.isCohesionRunning = true;
      this.cohesionFishCount = 50;
      this.cohesionFishSpeed = 2.0;
      this.cohesionSeparationForce = 2.0;  // Valores corrigidos
      this.cohesionCohesionForce = 1.5;
      this.cohesionPerceptionRadius = 60;
      this.cohesionRepulsionRadiusMultiplier = 0.5; // Reset do raio de repulsão
      this.showCohesionPerceptionRadius = false;
      this.showCohesionCenter = false;
      
      if (this.$refs.fishCohesionSimulation) {
        this.$refs.fishCohesionSimulation.updateParameter('reset', true);
      }
    }
  }
}
</script>

