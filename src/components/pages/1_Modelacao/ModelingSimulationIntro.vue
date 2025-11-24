<template>
  <div class="page-content">
    <academic-section 
      title="Simulação de Cardumes: Algoritmo de Reynolds"
      subtitle="Implementação prática do modelo de boids"
      icon="bi-diagram-3"
      :level="1">
      <academic-section 
        title="Craig W. Reynolds e o Modelo de Boids"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p><strong>Craig Reynolds</strong> é um pioneiro na área de computação gráfica e inteligência artificial, conhecido pelo desenvolvimento do algoritmo de "boids" em 1987 enquanto trabalhava na empresa Symbolics. O seu trabalho demonstrou como comportamentos complexos podem emergir de regras simples.</p>
            <p>Com formação em ciências da computação, Reynolds dedicou a sua carreira à intersecção entre arte, ciência e tecnologia. Antes de desenvolver os "boids", trabalhou em sistemas de computação gráfica avançados e animação procedimental, áreas então emergentes na indústria tecnológica.</p>
            <p>O algoritmo de "boids" não teve apenas impacto na animação por computador, sendo utilizado em produções cinematográficas de Hollywood, mas também influenciou campos como robótica distribuída, teoria de jogos e modelação de sistemas sociais. Em 2020 aposentou-se mas, Reynolds continua como investigador independente, desenvolvendo projetos sobre evolução de camuflagem e mantendo o website <strong>red3d.com</strong> como repositório das suas contribuições científicas.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="researcher-profile">
              <a href="https://www.red3d.com/cwr/" target="_blank" class="text-decoration-none">
                <img src="https://www.red3d.com/cwr/images/Craig_Facebook_300x300.jpg" alt="Craig W. Reynolds" class="img-fluid rounded border border-2 border-primary shadow-sm hover-effect" style="width: 180px; height: 180px; object-fit: cover; transition: transform 0.2s ease-in-out;" @mouseover="e => e.target.style.transform='scale(1.03)'" @mouseout="e => e.target.style.transform='scale(1)'">
              </a>
              <p class="small text-muted mt-2 mb-0" style="font-size: 0.75rem;">
                <strong>Craig W. Reynolds</strong><br>
                <small>Criador do Algoritmo Boids (1987)</small><br>
                <a href="https://www.red3d.com/cwr/" target="_blank" class="text-decoration-none">
                  <small class="text-primary"><i class="bi bi-link-45deg"></i>red3d.com</small>
                </a>
              </p>
            </div>
          </div>
        </div>
        <info-box type="note" title="Contexto Histórico">
          <p><strong>Anos 1980:</strong> Era o início da computação gráfica moderna. Reynolds estava interessado em criar animações realistas de bandos de pássaros para filmes e simulações. O desafio era como programar centenas de "pássaros virtuais" sem ter que animar cada um individualmente.</p>
          <p><strong>Inspiração Biológica:</strong> Reynolds observou que na natureza, nenhum pássaro "coordena" o bando inteiro. Em vez disso, cada pássaro toma decisões baseadas apenas no que vê à sua volta - uma abordagem <em>descentralizada</em>.</p>
          <p><strong>Impacto:</strong> O modelo de boids tornou-se fundamental não só em animação (filmes como "Batman Returns" e "O Rei Leão"), mas também em robótica, biologia teórica e sistemas multiagente.</p>
        </info-box>
      </academic-section>
      <academic-section title="Do Modelo Original para Cardumes" :level="2">
        <p>Embora Reynolds tenha desenvolvido o modelo para simular <strong>bandos de pássaros</strong> (flocks), os mesmos princípios matemáticos aplicam-se perfeitamente a cardumes de peixes (schools). A diferença principal está no meio (ar vs. água) e nas constantes físicas, mas as três regras fundamentais mantêm-se universais.</p>
        <info-box type="definition" title="Universalidade do Modelo">
          <p>O modelo de Reynolds aplica-se a qualquer sistema onde:</p>
          <ul>
            <li>Agentes autónomos se deslocam num espaço</li>
            <li>Cada agente reage apenas à informação local</li>
            <li>Não existe controlo central ou "líder"</li>
            <li>O comportamento coletivo emerge da interação simples</li>
          </ul>
          <p><strong>Exemplos:</strong> Bandos de pássaros, cardumes de peixes, enxames de abelhas, multidões humanas, robôs colaborativos.</p>
        </info-box>
        <info-box type="note" title="Notação Matemática">
          <p>O modelo proposto por Reynolds baseia-se em três princípios locais que permitem a formação de padrões coletivos. Cada indivíduo no cardume segue essas regras de forma independente.</p>
          <p>Para o peixe <em>i</em> no instante <em>t</em>:</p>
          <ul>
            <li><strong>x<sub>i</sub>(t)</strong> = posição do peixe i</li>
            <li><strong>v<sub>i</sub>(t)</strong> = velocidade do peixe i</li>
            <li><strong>a<sub>i</sub>(t)</strong> = aceleração do peixe i</li>
            <li><strong>N<sub>i</sub></strong> = conjunto de peixes vizinhos de i</li>
          </ul>
        </info-box>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue';
import InfoBox from '../../ui/InfoBox.vue';

export default {
  name: 'ModelingSimulationIntro',
  components: {
    AcademicSection,
    InfoBox
  }
}
</script>


