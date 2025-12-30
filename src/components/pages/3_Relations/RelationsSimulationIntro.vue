<template>
  <div class="page-content">
    <academic-section 
      title="Relações: Fundamentos Matemáticos e Aplicações"
      subtitle="Análise matemática de relações binárias e suas propriedades"
      icon="bi-diagram-3"
      :level="1">
      <academic-section 
        title="Teoria das Relações na Matemática Moderna"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p>A <strong>teoria das relações</strong> é um ramo fundamental da matemática que estuda as conexões entre elementos de conjuntos. Desenvolvida ao longo dos séculos XIX e XX, esta área tornou-se essencial para compreender estruturas matemáticas, bases de dados, redes sociais e sistemas computacionais.</p>
            <p>Uma relação binária entre dois conjuntos A e B é um subconjunto do produto cartesiano A × B. Esta definição simples permite modelar uma vasta gama de situações: desde relações familiares até conexões em redes de computadores.</p>
            <p>As propriedades das relações (reflexividade, simetria, transitividade) são fundamentais para classificar e compreender diferentes tipos de estruturas matemáticas, incluindo ordens parciais, relações de equivalência e funções.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="researcher-profile">
              <div class="relation-diagram p-3 border rounded bg-light">
                <svg width="150" height="120" viewBox="0 0 150 120">
                  <!-- Set A -->
                  <ellipse cx="40" cy="60" rx="30" ry="45" fill="lightblue" opacity="0.7" stroke="blue" stroke-width="2"/>
                  <text x="40" y="25" text-anchor="middle" font-size="12" font-weight="bold">A</text>
                  <circle cx="30" cy="45" r="3" fill="blue"/>
                  <circle cx="50" cy="45" r="3" fill="blue"/>
                  <circle cx="30" cy="75" r="3" fill="blue"/>
                  
                  <!-- Set B -->
                  <ellipse cx="110" cy="60" rx="30" ry="45" fill="lightgreen" opacity="0.7" stroke="green" stroke-width="2"/>
                  <text x="110" y="25" text-anchor="middle" font-size="12" font-weight="bold">B</text>
                  <circle cx="100" cy="45" r="3" fill="green"/>
                  <circle cx="120" cy="45" r="3" fill="green"/>
                  <circle cx="110" cy="75" r="3" fill="green"/>
                  
                  <!-- Relations (arrows) -->
                  <line x1="33" y1="45" x2="97" y2="45" stroke="red" stroke-width="2" marker-end="url(#arrowhead)"/>
                  <line x1="50" y1="48" x2="117" y2="42" stroke="red" stroke-width="2" marker-end="url(#arrowhead)"/>
                  <line x1="30" y1="78" x2="107" y2="72" stroke="red" stroke-width="2" marker-end="url(#arrowhead)"/>
                  
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="red"/>
                    </marker>
                  </defs>
                </svg>
              </div>
              <p class="small text-muted mt-2 mb-0" style="font-size: 0.75rem;">
                <strong>Relação Binária R ⊆ A × B</strong><br>
                <small>Conexões entre elementos de dois conjuntos</small><br>
                <small class="text-primary">Representação gráfica</small>
              </p>
            </div>
          </div>
        </div>
        <info-box type="note" title="Desenvolvimento Histórico">
          <p><strong>Século XIX:</strong> Georg Cantor e outros matemáticos começaram a formalizar o conceito de relação no contexto da teoria dos conjuntos.</p>
          <p><strong>Século XX:</strong> A teoria das relações tornou-se fundamental na matemática discreta, álgebra abstrata e ciência da computação.</p>
          <p><strong>Aplicações Modernas:</strong> Bases de dados relacionais, teoria dos grafos, análise de redes sociais, sistemas de recomendação.</p>
        </info-box>
      </academic-section>

      <academic-section title="Definições e Conceitos Fundamentais" :level="2">
        <p>Uma <strong>relação binária</strong> estabelece correspondências entre elementos de dois conjuntos. Formalmente, uma relação R de A para B é um subconjunto do produto cartesiano A × B.</p>
        
        <info-box type="definition" title="Elementos das Relações Binárias">
          <p>Para compreender relações, trabalhamos com:</p>
          <ul>
            <li><strong>Domínio:</strong> Conjunto de origem dos elementos relacionados</li>
            <li><strong>Contradomínio:</strong> Conjunto de destino dos elementos relacionados</li>
            <li><strong>Pares Ordenados:</strong> (a,b) onde a está relacionado com b</li>
            <li><strong>Grafo da Relação:</strong> Representação visual das conexões</li>
          </ul>
          <p><strong>Notação:</strong> Se (a,b) ∈ R, escrevemos aRb (lê-se "a está relacionado com b")</p>
        </info-box>

        <info-box type="formula" title="Produto Cartesiano">
          <p>O produto cartesiano A × B é o conjunto de todos os pares ordenados (a,b) onde a ∈ A e b ∈ B:</p>
          <p><strong>A × B = {(a,b) : a ∈ A ∧ b ∈ B}</strong></p>
          <p><strong>Exemplo:</strong> Se A = {1,2} e B = {x,y}, então A × B = {(1,x), (1,y), (2,x), (2,y)}</p>
        </info-box>
      </academic-section>

      <academic-section title="Propriedades Fundamentais das Relações" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Reflexividade">
              <p>Uma relação R em A é <strong>reflexiva</strong> se todo elemento está relacionado consigo mesmo:</p>
              <p><strong>∀a ∈ A: aRa</strong></p>
              <p><strong>Exemplo:</strong> "≤" nos números reais (todo número é ≤ a si mesmo)</p>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Simetria">
              <p>Uma relação R em A é <strong>simétrica</strong> se sempre que a está relacionado com b, então b está relacionado com a:</p>
              <p><strong>∀a,b ∈ A: aRb → bRa</strong></p>
              <p><strong>Exemplo:</strong> "é irmão de" (se A é irmão de B, então B é irmão de A)</p>
            </info-box>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Transitividade">
              <p>Uma relação R em A é <strong>transitiva</strong> se sempre que a está relacionado com b e b está relacionado com c, então a está relacionado com c:</p>
              <p><strong>∀a,b,c ∈ A: (aRb ∧ bRc) → aRc</strong></p>
              <p><strong>Exemplo:</strong> "≤" nos números reais</p>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Antissimetria">
              <p>Uma relação R em A é <strong>antissimétrica</strong> se sempre que a está relacionado com b e b está relacionado com a, então a = b:</p>
              <p><strong>∀a,b ∈ A: (aRb ∧ bRa) → a = b</strong></p>
              <p><strong>Exemplo:</strong> "≤" nos números reais</p>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section title="Tipos Especiais de Relações" :level="2">
        <info-box type="note" title="Relações de Equivalência">
          <p>Uma relação que é <strong>reflexiva, simétrica e transitiva</strong> é chamada de relação de equivalência.</p>
          <p><strong>Exemplos:</strong> Igualdade (=), congruência módulo n, semelhança geométrica</p>
          <p><strong>Propriedade importante:</strong> Toda relação de equivalência partilha o conjunto em classes de equivalência disjuntas.</p>
        </info-box>

        <info-box type="note" title="Ordens Parciais">
          <p>Uma relação que é <strong>reflexiva, antissimétrica e transitiva</strong> é chamada de ordem parcial.</p>
          <p><strong>Exemplos:</strong> ≤ nos números reais, ⊆ entre conjuntos, "é divisor de" nos números naturais</p>
          <p><strong>Aplicações:</strong> Ordenação de dados, hierarquias, dependências em projetos</p>
        </info-box>
      </academic-section>

      <academic-section title="Preparação para Análise Interativa" :level="2">
        <p>Na próxima secção, iremos explorar estas propriedades através de simulações que permitem:</p>
        
        <div class="row">
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-diagram-3 display-6 text-primary mb-2"></i>
              <h6>Grafos de Relações</h6>
              <p class="small text-muted">Visualização interativa de relações através de grafos direcionados</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-grid-3x3 display-6 text-success mb-2"></i>
              <h6>Matrizes de Relações</h6>
              <p class="small text-muted">Representação matricial e verificação automática de propriedades</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-check2-square display-6 text-warning mb-2"></i>
              <h6>Verificador de Propriedades</h6>
              <p class="small text-muted">Análise automática de reflexividade, simetria e transitividade</p>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <router-link to="/relations-simulation" class="btn btn-primary btn-lg">
            Explorar Simulações de Relações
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
  name: 'RelationsSimulationIntro',
  components: {
    AcademicSection,
    InfoBox
  }
}
</script>

<style scoped>
.researcher-profile .relation-diagram {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}
</style>
