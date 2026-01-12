<template>
  <div class="page-content">
    <academic-section
      title="Bibliografia"
      subtitle="Referências e recursos introdutórios"
      :level="1"
    >
      <p>
        Esta página reúne recursos online simples e acessíveis — vídeos explicativos,
        páginas educativas e documentação essencial — organizados por tema, para apoiar
        o estudo dos conteúdos abordados na unidade curricular.
      </p>

      <div class="mt-3">

        <!-- =================== RECURSOS GERAIS =================== -->
        <h5>Recursos Gerais (Ferramentas e Apoio Técnico)</h5>

        <Reference
          :authors="'Vue.js'"
          :year="2026"
          title="Vue.js — Documentation"
          type="website"
          url="https://vuejs.org/guide/introduction.html"
          show
        />
        <Reference
          :authors="'p5.js'"
          :year="2026"
          title="p5.js Reference"
          type="website"
          url="https://p5js.org/reference/"
          show
        />
        <Reference
          :authors="'MDN Web Docs'"
          :year="2026"
          title="JavaScript Guide — MDN"
          type="website"
          url="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
          show
        />
        <Reference
          :authors="'OpenAI'"
          :year="2026"
          title="GPT-5 mini — Model Documentation"
          type="website"
          url="https://platform.openai.com/docs/models/gpt-5-mini"
          show
        />
        <Reference
          :authors="'Traversy Media'"
          :year="2023"
          title="JavaScript Crash Course (YouTube)"
          type="video"
          url="https://www.youtube.com/watch?v=hdI2bqOjy3c"
          show
        />

        <!-- =================== MODELAÇÃO =================== -->
        <h5 class="mt-4">Modelação Matemática (Boids / Sistemas Multiagente)</h5>

        <!-- Removed: Daniel Shiffman (natureofcode.com/boids) -->
        <Reference
          :authors="'The Coding Train'"
          :year="2014"
          title="Boids Explained (YouTube)"
          type="video"
          url="https://www.youtube.com/watch?v=mhjuuHl6qHM"
          show
        />
        <Reference
          :authors="'p5.js Examples'"
          :year="2026"
          title="Flocking (Boids) — p5.js Example"
          type="website"
          url="https://p5js.org/examples/classes-and-objects-flocking/"
          show
        />

        <!-- =================== LÓGICA =================== -->
        <h5 class="mt-4">Lógica Matemática e Probabilidade (Monty Hall)</h5>

        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Monty Hall problem"
          type="website"
          url="https://en.wikipedia.org/wiki/Monty_Hall_problem"
          show
        />
        <Reference
          :authors="'Wikipedia (pt)'"
          :year="2026"
          title="Problema de Monty Hall"
          type="website"
          url="https://pt.wikipedia.org/wiki/Problema_de_Monty_Hall"
          show
        />
        <Reference
          :authors="'Veritasium'"
          :year="2014"
          title="The Monty Hall Problem (YouTube)"
          type="video"
          url="https://www.youtube.com/watch?v=4Lb-6rxZxx0"
          show
        />
        <!-- Removed: Numberphile Monty Hall (video) -->

        <!-- =================== RELAÇÕES =================== -->
        <h5 class="mt-4">Relações, Recorrência e Ponto Fixo</h5>

        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Relation (mathematics)"
          type="website"
          url="https://en.wikipedia.org/wiki/Relation_(mathematics)"
          show
        />
        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Recurrence relation"
          type="website"
          url="https://en.wikipedia.org/wiki/Recurrence_relation"
          show
        />
        <Reference
          :authors="'Mathologer'"
          :year="2019"
          title="Recursion Explained (YouTube)"
          type="video"
          url="https://www.youtube.com/watch?v=ngCos392W4w"
          show
        />
        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Fixed-point (mathematics)"
          type="website"
          url="https://en.wikipedia.org/wiki/Fixed-point_(mathematics)"
          show
        />

        <!-- =================== ESTRUTURAS ALGÉBRICAS =================== -->
        <h5 class="mt-4">Estruturas Algébricas e Banach–Tarski</h5>

        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Group (mathematics)"
          type="website"
          url="https://en.wikipedia.org/wiki/Group_(mathematics)"
          show
        />
        <!-- Removed: Numberphile Banach–Tarski (video) -->
        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Banach–Tarski paradox"
          type="website"
          url="https://en.wikipedia.org/wiki/Banach%E2%80%93Tarski_paradox"
          show
        />

        <!-- =================== CONGRUÊNCIAS / ENIGMA =================== -->
        <h5 class="mt-4">Congruências, Aritmética Modular e Enigma</h5>

        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Modular arithmetic"
          type="website"
          url="https://en.wikipedia.org/wiki/Modular_arithmetic"
          show
        />
        <Reference
          :authors="'Wikipedia (pt)'"
          :year="2026"
          title="Aritmética modular"
          type="website"
          url="https://pt.wikipedia.org/wiki/Aritm%C3%A9tica_modular"
          show
        />
        <!-- Removed: Computerphile Enigma (video) -->
        <Reference
          :authors="'Crypto Museum'"
          :year="2026"
          title="Enigma Cipher Machine"
          type="website"
          url="https://www.cryptomuseum.com/crypto/enigma/"
          show
        />

        <!-- =================== DIVISIBILIDADE =================== -->
        <h5 class="mt-4">Divisibilidade e Algoritmo de Euclides</h5>

        <Reference
          :authors="'Wikipedia'"
          :year="2026"
          title="Euclidean algorithm"
          type="website"
          url="https://en.wikipedia.org/wiki/Euclidean_algorithm"
          show
        />
        <Reference
          :authors="'Wikipedia (pt)'"
          :year="2026"
          title="Algoritmo de Euclides"
          type="website"
          url="https://pt.wikipedia.org/wiki/Algoritmo_de_Euclides"
          show
        />
        <Reference
          :authors="'Computerphile'"
          :year="2018"
          title="Euclid’s Algorithm (YouTube)"
          type="video"
          url="https://www.youtube.com/watch?v=JUzYl1TYMcU"
          show
        />

      </div>
    </academic-section>
  </div>
</template>

<script>
import AcademicSection from '../ui/AcademicSection.vue'
import Reference from '../ui/Reference.vue'

export default {
  name: 'References',
  components: { AcademicSection, Reference }
}
</script>
