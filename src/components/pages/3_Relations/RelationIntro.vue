<template>
  <div class="page-content">
    <AcademicSection
      title="Relações, Partições e Recorrência"
      subtitle="Como a Matemática organiza ligações, grupos e processos iterativos"
      icon="bi-arrow-left-right"
      :level="1"
    >
      <AcademicSection title="Relações: ligar elementos de forma rigorosa" :level="2" :numbered="true">
        <p>
          Em Matemática, muitos conceitos começam com uma ideia simples: <strong>ligar</strong> elementos.
          Quando afirmamos que “dois objetos estão relacionados”, estamos a introduzir uma estrutura que nos permite
          <u>comparar</u>, <u>agrupar</u> e <u>organizar</u> conjuntos de forma consistente.
        </p>
        <p>
          Esta secção introduz (i) o conceito de <strong>relação</strong>, (ii) a passagem natural para
          <strong>partições</strong> através de relações de equivalência e (iii) a ponte para
          <strong>recorrência</strong>, que descreve processos definidos passo a passo — base essencial para a página
          seguinte, dedicada ao <em>ponto fixo</em>.
        </p>

        <InfoBox type="definition" title="Definição (Relação)">
          <p>
            Se <strong>A</strong> e <strong>B</strong> são conjuntos, uma <strong>relação</strong> de A para B é um
            subconjunto de <strong>A × B</strong> (o produto cartesiano). Em termos simples, uma relação é um conjunto
            de <strong>pares ordenados</strong> <em>(a, b)</em> que indicam quando um elemento de A “está ligado” a um
            elemento de B.
          </p>
          <p class="mb-0">
            <strong>Exemplos intuitivos:</strong> “ter a mesma idade que”, “ser maior do que”, “ser amigo de”, “estar
            inscrito em”.
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Propriedades fundamentais</h4>
        <p>
          Algumas relações têm propriedades que as tornam especialmente úteis. Considerando uma relação definida num
          conjunto A (ou seja, de A para A), destacam-se três propriedades clássicas:
        </p>

        <div class="row">
          <div class="col-md-4">
            <InfoBox type="info" title="Reflexiva">
              <p class="small mb-0">
                Uma relação é <strong>reflexiva</strong> quando cada elemento está relacionado consigo próprio.
                Exemplo: “≤” é reflexiva, pois <em>a ≤ a</em>.
              </p>
            </InfoBox>
          </div>
          <div class="col-md-4">
            <InfoBox type="info" title="Simétrica">
              <p class="small mb-0">
                Uma relação é <strong>simétrica</strong> quando, se <em>a</em> está relacionado com <em>b</em>, então
                <em>b</em> está relacionado com <em>a</em>.
                Exemplo: “ser amigo de” (num modelo ideal) tende a ser simétrica.
              </p>
            </InfoBox>
          </div>
          <div class="col-md-4">
            <InfoBox type="info" title="Transitiva">
              <p class="small mb-0">
                Uma relação é <strong>transitiva</strong> quando, se <em>a</em> está relacionado com <em>b</em> e
                <em>b</em> com <em>c</em>, então <em>a</em> está relacionado com <em>c</em>.
                Exemplo: “≤” é transitiva.
              </p>
            </InfoBox>
          </div>
        </div>

        <InfoBox type="note" title="Nota didática">
          <p class="mb-0">
            Estas propriedades não são apenas “detalhes técnicos": elas determinam se uma relação serve para
            <strong>agrupar</strong> (equivalência) ou para <strong>ordenar</strong> (ordem) elementos de um conjunto.
          </p>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Equivalência e Partições: agrupar por classes" :level="2" :numbered="true">
        <p>
          Uma relação é dita de <strong>equivalência</strong> quando é <strong>reflexiva</strong>,
          <strong>simétrica</strong> e <strong>transitiva</strong>. Intuitivamente, isto formaliza a ideia de “ser
          do mesmo tipo” segundo um critério bem definido.
        </p>

        <InfoBox type="definition" title="Relação de equivalência e classes de equivalência">
          <p>
            Quando uma relação de equivalência está definida num conjunto A, cada elemento <em>a</em> pertence a uma
            <strong>classe de equivalência</strong>: o conjunto de todos os elementos que são equivalentes a <em>a</em>.
            Estas classes são “grupos naturais” criados pela relação.
          </p>
          <p class="mb-0">
            O conjunto de todas as classes de equivalência forma uma <strong>partição</strong> de A: cada elemento de A
            pertence a uma e só uma classe, e classes diferentes não se sobrepõem.
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Exemplo: inteiros por resto módulo 3</h4>
        <p>
          Consideremos os inteiros e a relação “ter o mesmo resto na divisão por 3”. Isto cria três classes:
          resto 0, resto 1 e resto 2. Assim, o conjunto dos inteiros fica particionado em três grupos.
        </p>

        <InfoBox type="success" title="Partição dos inteiros (exemplo ilustrativo)">
          <div class="row">
            <div class="col-md-4">
              <p class="mb-2"><strong>Classe [0]</strong> (resto 0)</p>
              <ul class="small mb-0">
                <li>..., -6, -3, 0, 3, 6, 9, ...</li>
              </ul>
            </div>
            <div class="col-md-4">
              <p class="mb-2"><strong>Classe [1]</strong> (resto 1)</p>
              <ul class="small mb-0">
                <li>..., -5, -2, 1, 4, 7, 10, ...</li>
              </ul>
            </div>
            <div class="col-md-4">
              <p class="mb-2"><strong>Classe [2]</strong> (resto 2)</p>
              <ul class="small mb-0">
                <li>..., -4, -1, 2, 5, 8, 11, ...</li>
              </ul>
            </div>
          </div>

          <p class="mt-3 mb-0">
            Este é um exemplo clássico onde a equivalência não compara “igualdade”, mas sim pertença ao mesmo padrão
            (neste caso, o mesmo resto).
          </p>
        </InfoBox>

        <h4 class="text-dark mb-3 mt-5">Relações de ordem: comparar e hierarquizar</h4>
        <p>
          Diferentemente da equivalência (que agrupa), uma <strong>relação de ordem</strong> serve para comparar
          elementos, criando hierarquias. O exemplo mais conhecido é “≤” nos inteiros, que permite dizer quando um
          número é menor ou igual a outro.
        </p>

        <InfoBox type="note" title="Equivalência vs ordem (distinção essencial)">
          <ul class="mb-0">
            <li><strong>Equivalência:</strong> agrupa elementos em classes (“mesmo tipo segundo um critério”).</li>
            <li><strong>Ordem:</strong> organiza elementos numa hierarquia (“antes/depois”, “menor/maior”).</li>
          </ul>
        </InfoBox>
      </AcademicSection>

      <AcademicSection title="Recorrência: processos definidos passo a passo" :level="2" :numbered="true">
        <p>
          Um passo natural depois de organizar elementos por relações e partições é estudar <strong>processos</strong>.
          Em muitos problemas, um valor é definido a partir de valores anteriores — é precisamente isso que acontece em
          <strong>definições recursivas</strong> ou <strong>fórmulas de recorrência</strong>.
        </p>

        <InfoBox type="definition" title="Definição (Recorrência)">
          <p class="mb-0">
            Uma <strong>recorrência</strong> define uma sucessão especificando termos iniciais e uma regra que produz
            novos termos a partir de termos anteriores. Em linguagem simples: “para obter o próximo valor, usa-se o(s)
            valor(es) anterior(es)”.
          </p>
        </InfoBox>

        <InfoBox type="note" title="Exemplo clássico: sucessão de Fibonacci">
          <p>
            A sucessão de Fibonacci é definida por:
            <strong>F<sub>0</sub> = 0</strong>, <strong>F<sub>1</sub> = 1</strong> e
            <strong>F<sub>n+1</sub> = F<sub>n</sub> + F<sub>n-1</sub></strong>.
          </p>
          <p class="mb-0">
            Primeiros termos: 0, 1, 1, 2, 3, 5, 8, 13, ...
          </p>
        </InfoBox>

        <p class="mt-4">
          A ideia de “aplicar uma regra repetidamente” será crucial na próxima página, onde estudaremos quando um
          processo iterativo pode estabilizar num valor que se mantém inalterado: o <strong>ponto fixo</strong>.
        </p>

        <div class="d-flex justify-content-end mt-4">
          <button class="btn btn-iscte" @click="goToFixedPoint">
            <i class="bi bi-arrow-right-circle me-2"></i>Avançar para Ponto Fixo
          </button>
        </div>
      </AcademicSection>
    </AcademicSection>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import AcademicSection from '../../ui/AcademicSection.vue'
import InfoBox from '../../ui/InfoBox.vue'

const router = useRouter()

// Rota real para a página do ponto fixo no projecto: '/ponto-fixo'
const goToFixedPoint = () => router.push('/ponto-fixo')
</script>

