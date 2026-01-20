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
          <info-box type="info" title="Componentes da Enigma">
          <div>
            A Emigma é constituída por várias partes que encriptam a mensagem.
            <ul class="mb-0">
              <li><strong>Rotores:</strong> Os rotores são discos com cablagem interna que substituem cada letra por outra. 
                Cada rotor possui um anel interno ajustável (Ringstellung), que desloca o alfabeto externo em relação à 
                cablagem e influencia o momento em que o rotor seguinte roda. A cada tecla premida, o rotor da direita roda sempre, 
                enquanto os restantes rodam apenas quando atingem posições específicas chamadas entalhes, podendo ocorrer o efeito 
                de dupla rotação do rotor do meio. Este movimento contínuo faz com que a encriptação mude a cada letra, tornando a 
                cifra da Enigma extremamente complexa.
              </li>
              <li><strong>Plugboard:</strong> O plugboard permite trocar pares de letras antes e depois de passarem pelos rotores.
                Por exemplo, ao ligar A com B, sempre que A é premido passa a ser tratado como B (e vice-versa).
              </li>
              <li><strong>Refletor:</strong> O refletor devolve o sinal elétrico de volta através dos rotores por um caminho diferente.
                Graças a ele, a mesma configuração da máquina pode ser usada tanto para encriptar como para desencriptar mensagens.
              </li>
            </ul>
          </div>
          <div>
            E para interagir com a enigma:
            <ul class="mb-0">
              <li><strong>Teclado:</strong> O teclado é onde o operador introduz a mensagem, letra a letra.
                Cada tecla premida envia um sinal elétrico através do plugboard, rotores e refletor.
              </li>
              <li><strong>Lampboard:</strong> O lampboard mostra o resultado da encriptação.
                Após premir uma tecla, uma lâmpada acende indicando a letra encriptada correspondente.
                O operador anota essa letra para formar a mensagem cifrada.
              </li>
            </ul>
          </div>
        </info-box>
        </p>

        <p>
          O aspeto crucial da Enigma é que a configuração da máquina muda a cada tecla pressionada, criando um sistema altamente dinâmico.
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
        <info-box type="theorem" title="Configuração da Máquina Enigma">
          <ul>
            <li><strong>Rotores (esquerda → direita):</strong> II – IV – I</li>
            <li><strong>Posições iniciais:</strong> Q – M – F</li>
            <li><strong>Anéis internos:</strong> L – G – W</li>
            <li>
              <strong>Plugboard:</strong>
              A↔G, M↔T, L↔P, R↔Z, C↔F, D↔H
            </li>
          </ul>
          <p><strong>Mensagem:</strong></p>
          <p>ZXNQX REOBX ORWS</p>
        </info-box>
      </academic-section>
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

