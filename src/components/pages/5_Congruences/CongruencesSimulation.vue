<template>
  <div class="page-content">
    <academic-section title="Criptografia e a Máquina Enigma" icon="bi-shield-lock" :level="1">

      <academic-section title="O que é cifrar uma mensagem" :level="2">
        <p>
          <strong>Cifrar</strong> uma mensagem significa transformá-la de forma a que
          apenas quem conhece a <strong>chave</strong> consiga recuperar o texto original.
          A mensagem cifrada pode ser lida, mas não compreendida.
        </p>

        <info-box type="info" title="Termos essenciais">
          <ul class="mb-0">
            <li><strong>Texto em claro:</strong> mensagem original</li>
            <li><strong>Texto cifrado:</strong> mensagem transformada</li>
            <li><strong>Chave:</strong> configuração que controla a transformação</li>
          </ul>
        </info-box>
      </academic-section>

      <academic-section title="A máquina Enigma (contexto histórico)" :level="2">
        <p>
          A <strong>máquina Enigma</strong> foi uma máquina eletromecânica usada
          para cifrar comunicações militares.
          Cada letra digitada era transformada noutra letra, dependendo da
          configuração interna da máquina.
        </p>

        <p>
          O aspeto crucial da Enigma é que a transformação mudava a cada tecla
          pressionada, criando um sistema altamente dinâmico.
        </p>
      </academic-section>

      <academic-section title="Onde entra a aritmética modular" :level="2">
        <p>
          Internamente, a Enigma trabalha com um alfabeto de 26 letras.
          Cada letra pode ser associada a um número entre 0 e 25.
        </p>

        <info-box type="example" title="Ligação matemática">
          <ul class="mb-0">
            <li>Avançar um rotor equivale a somar 1</li>
            <li>Quando se passa do Z, volta-se ao A</li>
            <li>Isto corresponde a <code class="math-highlight">+1 (mod 26)</code></li>
          </ul>
        </info-box>

        <p>
          Assim, a Enigma pode ser vista como a composição de várias funções
          que operam em módulo 26.
        </p>
      </academic-section>

      <academic-section title="Simulação interativa da Enigma" :level="2">
        <p>
          A simulação seguinte ilustra, de forma simplificada, o funcionamento
          da Enigma. Não é uma reprodução histórica exata, mas preserva os
          princípios matemáticos essenciais.
        </p>

        <info-box type="note" title="Como interpretar">
          <ul class="mb-0">
            <li>Cada tecla altera o estado interno da máquina</li>
            <li>A mesma letra pode cifrar letras diferentes</li>
            <li>O comportamento é cíclico (modular)</li>
          </ul>
        </info-box>

        <div class="card p-3 mt-3">
          <div class="sim-area">
            <P5Component sketchSrc="enigma" />
          </div>
        </div>
      </academic-section>

      <academic-section title="Conclusão" :level="2">
        <p>
          A máquina Enigma mostra como ideias simples de aritmética modular,
          quando combinadas e repetidas, podem gerar sistemas criptográficos
          extremamente complexos.
        </p>
      </academic-section>

      <div class="mt-3">
        <router-link :to="{ name: 'congruences' }" class="btn btn-outline-secondary">
          Voltar às Congruências
        </router-link>
      </div>

    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'
import P5Component from '../../p5/P5Component.vue'

export default {
  name: 'CongruenciasSimulacao',
  components: { AcademicSection, InfoBox, P5Component }
}
</script>

<style scoped>
.sim-area {
  min-height: 760px;
  display: flex;
  align-items: flex-start; /* keep content aligned to top */
  justify-content: flex-start; /* left-align the p5 container without scaling */
}
.math-highlight {
  color: var(--bs-primary);
  font-size: 1.15rem;
  font-weight: 600;
}
</style>

