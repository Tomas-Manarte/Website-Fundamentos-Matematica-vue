<template>
  <div class="page-content">
    <academic-section 
      title="Lógica Proposicional: Fundamentos e Aplicações"
      subtitle="Implementação prática de operadores lógicos e tabelas de verdade"
      icon="bi-cpu"
      :level="1">
      <academic-section 
        title="George Boole e a Álgebra Booleana"
        :level="2">
        <div class="row align-items-start mb-4">
          <div class="col-md-8">
            <p><strong>George Boole</strong> (1815-1864) foi um matemático e filósofo inglês que revolucionou a lógica ao criar uma álgebra matemática para representar proposições lógicas. O seu trabalho "An Investigation of the Laws of Thought" (1854) estabeleceu os fundamentos da lógica moderna.</p>
            <p>Boole demonstrou que as operações lógicas podiam ser tratadas algebricamente, usando apenas dois valores: verdadeiro (1) e falso (0). Esta abordagem binária tornou-se fundamental para o desenvolvimento da computação digital.</p>
            <p>A álgebra booleana não teve apenas impacto na matemática, mas tornou-se a base de toda a computação moderna. Todos os processadores, circuitos digitais e linguagens de programação dependem dos princípios que Boole estabeleceu há mais de 150 anos.</p>
          </div>
          <div class="col-md-4 text-center">
            <div class="researcher-profile">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/George_Boole_color.jpg/256px-George_Boole_color.jpg" alt="George Boole" class="img-fluid rounded border border-2 border-primary shadow-sm hover-effect" style="width: 180px; height: 180px; object-fit: cover; transition: transform 0.2s ease-in-out;" @mouseover="e => e.target.style.transform='scale(1.03)'" @mouseout="e => e.target.style.transform='scale(1)'">
              <p class="small text-muted mt-2 mb-0" style="font-size: 0.75rem;">
                <strong>George Boole</strong><br>
                <small>Criador da Álgebra Booleana (1854)</small><br>
                <small class="text-primary">Matemático e Lógico</small>
              </p>
            </div>
          </div>
        </div>
        <info-box type="note" title="Contexto Histórico">
          <p><strong>Século XIX:</strong> A lógica era principalmente estudada como parte da filosofia. Boole foi pioneiro ao aplicar métodos matemáticos rigorosos ao raciocínio lógico.</p>
          <p><strong>Inspiração:</strong> Boole queria criar uma "matemática do pensamento", onde as leis da lógica pudessem ser expressas através de equações algébricas simples.</p>
          <p><strong>Impacto:</strong> A álgebra booleana tornou-se fundamental para circuitos digitais, bases de dados, motores de busca e inteligência artificial.</p>
        </info-box>
      </academic-section>

      <academic-section title="Dos Fundamentos Teóricos às Aplicações Práticas" :level="2">
        <p>A lógica proposicional, baseada nos trabalhos de Boole, estuda proposições que podem ser <strong>verdadeiras ou falsas</strong>. Através de conectivos lógicos, podemos combinar proposições simples para formar proposições complexas e analisar a sua validade.</p>
        
        <info-box type="definition" title="Elementos da Lógica Proposicional">
          <p>A lógica proposicional trabalha com:</p>
          <ul>
            <li><strong>Proposições:</strong> Afirmações que podem ser verdadeiras ou falsas</li>
            <li><strong>Conectivos Lógicos:</strong> Operadores que combinam proposições (∧, ∨, ¬, →, ↔)</li>
            <li><strong>Tabelas de Verdade:</strong> Representações sistemáticas de todos os valores possíveis</li>
            <li><strong>Fórmulas:</strong> Expressões construídas com proposições e conectivos</li>
          </ul>
          <p><strong>Aplicações:</strong> Programação, circuitos digitais, sistemas especialistas, verificação formal.</p>
        </info-box>

        <info-box type="note" title="Notação Matemática">
          <p>Utilizamos a seguinte notação padrão:</p>
          <ul>
            <li><strong>Proposições:</strong> Letras minúsculas (p, q, r, ...)</li>
            <li><strong>Negação:</strong> ¬p ou ~p ("não p")</li>
            <li><strong>Conjunção:</strong> p ∧ q ("p e q")</li>
            <li><strong>Disjunção:</strong> p ∨ q ("p ou q")</li>
            <li><strong>Implicação:</strong> p → q ("se p então q")</li>
            <li><strong>Equivalência:</strong> p ↔ q ("p se e somente se q")</li>
          </ul>
        </info-box>
      </academic-section>

      <academic-section title="Conectivos Lógicos Fundamentais" :level="2">
        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Negação (¬)">
              <p>A negação inverte o valor de verdade de uma proposição:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>¬p</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Conjunção (∧)">
              <p>A conjunção é verdadeira apenas quando ambas as proposições são verdadeiras:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p ∧ q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td><td>F</td></tr>
                    <tr><td>F</td><td>F</td><td>F</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Disjunção (∨)">
              <p>A disjunção é falsa apenas quando ambas as proposições são falsas:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p ∨ q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>V</td></tr>
                    <tr><td>F</td><td>V</td><td>V</td></tr>
                    <tr><td>F</td><td>F</td><td>F</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
          <div class="col-md-6 mb-4">
            <info-box type="formula" title="Implicação (→)">
              <p>A implicação é falsa apenas quando o antecedente é verdadeiro e o consequente é falso:</p>
              <div class="table-responsive">
                <table class="table table-sm table-bordered">
                  <thead class="table-primary">
                    <tr><th>p</th><th>q</th><th>p → q</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>V</td><td>V</td><td>V</td></tr>
                    <tr><td>V</td><td>F</td><td>F</td></tr>
                    <tr><td>F</td><td>V</td><td>V</td></tr>
                    <tr><td>F</td><td>F</td><td>V</td></tr>
                  </tbody>
                </table>
              </div>
            </info-box>
          </div>
        </div>
      </academic-section>

      <academic-section title="Preparação para Simulações Interativas" :level="2">
        <p>Na próxima secção, iremos explorar estas operações através de simulações interativas que permitem:</p>
        
        <div class="row">
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-table display-6 text-primary mb-2"></i>
              <h6>Tabelas de Verdade</h6>
              <p class="small text-muted">Construção automática de tabelas para qualquer fórmula lógica</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-diagram-3 display-6 text-success mb-2"></i>
              <h6>Circuitos Lógicos</h6>
              <p class="small text-muted">Visualização de portas lógicas e sua equivalência com operadores</p>
            </div>
          </div>
          <div class="col-md-4 mb-3">
            <div class="text-center p-3 border rounded bg-light">
              <i class="bi bi-calculator display-6 text-warning mb-2"></i>
              <h6>Calculadora Lógica</h6>
              <p class="small text-muted">Avaliação interativa de expressões lógicas complexas</p>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <router-link to="/logic-simulation" class="btn btn-primary btn-lg">
            Explorar Simulações Interativas
            <i class="bi bi-arrow-right ms-2"></i>
          </router-link>
        </div>
      </academic-section>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../ui/AcademicSection.vue';
import InfoBox from '../ui/InfoBox.vue';

export default {
  name: 'LogicSimulationIntro',
  components: {
    AcademicSection,
    InfoBox
  }
}
</script>

<style scoped>
.hover-effect {
  cursor: pointer;
}

.researcher-profile img:hover {
  transform: scale(1.03);
}
</style>