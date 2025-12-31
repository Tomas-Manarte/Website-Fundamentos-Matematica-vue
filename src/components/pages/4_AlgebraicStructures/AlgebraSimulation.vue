<template>
  <div class="page-content">
    <academic-section title="O Paradoxo de Banach–Tarski" icon="bi-shuffle" :level="1">

      <!-- 1) ENUNCIADO PRIMEIRO -->
      <academic-section title="O que o paradoxo afirma (intuitivamente)" :level="2">
        <p>
          O <strong>paradoxo de Banach–Tarski</strong> afirma que é possível decompor uma esfera sólida em um número finito de subconjuntos
          e, usando apenas <strong>rotações</strong> e <strong>translações</strong> (transformações que não deformam),
          reagrupá-los para obter <strong>duas esferas sólidas</strong> com o <strong>mesmo raio</strong> da esfera original.
        </p>

        <info-box type="warning" title="Leitura correta (muito importante)">
          <ul class="mb-0">
            <li><strong>Não</strong> é um processo físico: as “peças” não são regiões normais.</li>
            <li>As peças são <strong>não mensuráveis</strong> — a noção usual de “volume” não se aplica.</li>
            <li>O resultado envolve o <strong>Axioma da Escolha</strong> (no enquadramento clássico).</li>
          </ul>
        </info-box>
      </academic-section>

      <!-- 2) MECANISMO -->
      <academic-section title="O mecanismo" :level="2">
        <p class="mb-3">
          O paradoxo relaciona <strong>partições</strong>, <strong>permutações</strong> e conjuntos não mensuráveis.
        </p>

        <info-box type="example" title="Três ingredientes (visão de alto nível)">
          <div class="row">
            <div class="col-md-4">
              <h6 class="mb-1">Transformações</h6>
              <ul class="small mb-0">
                <li>Rotações e permutações</li>
                <li>Composição de ações</li>
              </ul>
            </div>
            <div class="col-md-4">
              <h6 class="mb-1">Conjuntos infinitos</h6>
              <ul class="small mb-0">
                <li>Estrutura muito rica</li>
                <li>Decomposições não usuais</li>
              </ul>
            </div>
            <div class="col-md-4">
              <h6 class="mb-1">Axioma da Escolha</h6>
              <ul class="small mb-0">
                <li>Seleção sem método explícito</li>
                <li>Construção não construtiva</li>
              </ul>
            </div>
          </div>
        </info-box>
        
        <info-box type="example" title="Ideia">
          <div class="row g-3 align-items-center">
            <div class="col-md-4">
              <ol class="mb-0">
                <li><strong>Particionamos</strong> o conjunto</li>
                <li><strong>Permutamos</strong> as partes</li>
                <li><strong>Reagrupamos</strong> para obter uma nova forma</li>
              </ol>
            </div>

            <div class="col-md-8">
              <svg viewBox="0 0 900 140" width="100%" height="140" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="arr" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
                    <path d="M0 0 L10 5 L0 10 z" fill="#333"/>
                  </marker>
                </defs>

                <circle cx="110" cy="70" r="52" fill="#e9ecef" stroke="#333"/>
                <text x="110" y="75" text-anchor="middle" font-size="14" font-weight="600">Conjunto</text>

                <line x1="170" y1="70" x2="330" y2="70" stroke="#333" stroke-width="2" marker-end="url(#arr)"/>
                <text x="250" y="52" text-anchor="middle" font-size="13" font-weight="600">Partição</text>

                <circle cx="360" cy="70" r="52" fill="#fff" stroke="#333"/>
                <circle cx="330" cy="62" r="6" fill="#0d6efd"/>
                <circle cx="370" cy="62" r="6" fill="#198754"/>
                <circle cx="340" cy="86" r="6" fill="#fd7e14"/>
                <circle cx="380" cy="86" r="6" fill="#dc3545"/>
                <text x="360" y="125" text-anchor="middle" font-size="13" font-weight="600">Partes</text>

                <line x1="420" y1="70" x2="580" y2="70" stroke="#333" stroke-width="2" marker-end="url(#arr)"/>
                <text x="500" y="52" text-anchor="middle" font-size="13" font-weight="600">Permutações</text>

                <circle cx="645" cy="55" r="36" fill="#e9ecef" stroke="#333"/>
                <circle cx="700" cy="90" r="36" fill="#e9ecef" stroke="#333"/>
                <text x="675" y="130" text-anchor="middle" font-size="13" font-weight="600">Reagrupamento</text>
              </svg>
            </div>
          </div>
        </info-box>
      </academic-section>

      <!-- 3) SIMULAÇÃO -->
      <academic-section title="Simulação (ilustração)" :level="2">
        <p>
          O resultado original é sobre uma <strong>esfera em 3D</strong>. Aqui usamos um <strong>disco em 2D</strong> com muitos pontos
          apenas para visualizar a ideia de <em>particionar</em>, <em>permutar</em> e <em>reagrupar</em>.
          <strong>Não é uma prova.</strong>
        </p>

        <info-box type="note" title="Leitura correta">
          <p class="mb-1"><strong>Isto não é uma prova matemática.</strong></p>
          <p class="mb-1">Não mostra duplicação de massa, volume ou área — é apenas uma ilustração visual.</p>
          <p class="mb-0">Serve para dar intuição sobre como permutações e reorganizações podem alterar a aparência.</p>
        </info-box>

        <info-box type="info" title="Como usar a simulação">
          <ul class="mb-0">
            <li><strong>Controlo:</strong> clique na simulação ou prima <strong>ESPAÇO</strong> para avançar etapas; use <strong>H</strong> para ajuda.</li>
            <li><strong>Observa:</strong> como as partes são selecionadas, como as permutações movem essas partes e o efeito do reagrupamento.</li>
            <li class="text-muted"><strong>Limitação:</strong> usa pontos discretos como aproximação; não constrói os conjuntos do teorema.</li>
          </ul>
        </info-box>

        <div class="card p-3 mb-3">
          <div class="sim-area">
            <P5Component sketchSrc="banachTarski" />
          </div>
        </div>

        <info-box type="info" title="O que a simulação representa">
          <ul class="mb-0">
            <li>Decomposição em partes (partição);</li>
            <li>Aplicação de permutações/transformações;</li>
            <li>Reagrupamento para formar uma configuração visualmente “semelhante”.</li>
          </ul>
        </info-box>
      </academic-section>

      <!-- 4) FECHO -->
      <academic-section title="Conclusão" :level="2">
        <p>
          Estruturas algébricas simples aplicadas a conjuntos infinitos podem conduzir a resultados profundamente contra-intuitivos.
          A simulação oferece intuição, mas a construção matemática rigorosa é mais subtil.
        </p>
      </academic-section>

      <div class="mt-3 d-flex gap-2">
        <router-link :to="{ name: 'algebra' }" class="btn btn-outline-secondary">Voltar aos Fundamentos</router-link>
        <router-link to="/" class="btn btn-outline-primary">Ir para Início</router-link>
      </div>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
import P5Component from '../../p5/P5Component.vue'

export default {
  name: 'AlgebraSimulation',
  components: { AcademicSection, InfoBox, P5Component }
}
</script>

<style scoped>
.sim-area{
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
