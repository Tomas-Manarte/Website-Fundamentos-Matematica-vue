# Website - Fundamentos de Matemática (ISCTE-SINTRA)

Simulação e material interativo para a unidade curricular *Fundamentos de Matemática*.

Autores
-------

- Tomás Manarte
- Guilherme Catoja

Resumo
------

Este repositório contém um site em Vue 3 + Vite com material didático e simulações interativas implementadas em `p5.js` (os sketches estão em `src/sketches`). A simulação da Máquina Enigma é um exemplo didático usado na secção sobre congruências e aritmética modular.

Principais tecnologias
----------------------

- Vue 3
- Vite
- p5.js (sketches em modo instância)

Requisitos
----------

- Node.js (recomendado LTS, ex.: 18.x ou 20.x)
- npm (ou Yarn)

Instalação e execução (desenvolvimento)
---------------------------------------

No terminal, a partir da raiz do projecto:

```bash
# instalar dependências (usa o lockfile para versões reproduzíveis)
npm ci

# iniciar servidor de desenvolvimento
npm run dev
```

Abra `http://localhost:5173` no navegador. Navegue para "Criptografia: Enigma" em "Congruências" para ver a simulação.

Build para produção
--------------------

```bash
npm run build
npm run preview
```

Estrutura do repositório
------------------------

- `index.html` — entrada estática
- `package.json`, `package-lock.json` — manifestos e lockfile
- `vite.config.js` — configuração Vite
- `src/` — código fonte
  - `main.js` — bootstrap do Vue
  - `router.js` — rotas do site
  - `App.vue` — componente raiz
  - `components/` — componentes Vue (UI e wrappers)
    - `p5/P5Component.vue` — wrapper que carrega sketches p5 (modo instância)
    - `ui/` — componentes de interface (AcademicSection, InfoBox, etc.)
    - `pages/` — páginas (p.ex. `5_Congruences/CongruencesSimulation.vue`)
  - `sketches/` — sketches p5 (cada ficheiro exporta `export default function(p) { ... }`)
- `css/` — estilos globais e por componente
- `public/` — assets estáticos

Notas técnicas sobre os sketches p5
----------------------------------

- Os sketches são carregados em modo instância: cada ficheiro deve `export default function(p) { ... }` e usar `p.*` para aceder a funções e variáveis p5.
- Evitar declarações duplicadas de variáveis globais em `sketches` (p.ex. `let lamps`) — se houver duplicação, surgirão erros `redeclaration` quando o Vite importar dinamicamente os módulos.
- Preferir controlar a dimensão do `canvas` via `p.resizeCanvas()` dentro do sketch em vez de escalar o elemento `<canvas>` via CSS (preserva nitidez).

```

Sugestões para o professor
--------------------------

- Usar `npm ci` para instalar versões exactas das dependências (assume `package-lock.json` existente).
- Se o servidor de desenvolvimento falhar, pedir o log do terminal (stack trace) e ficheiro referenciado — muitas vezes ajuda a localizar um erro de sintaxe ou variáveis duplicadas.

Autores
---------

Tomás Manarte — tomas.manarte@exemplo.invalid

Guilherme Catoja — guilherme.catoja@exemplo.invalid

Licença
-------

Adicionar aqui a licença (ex.: MIT) se desejarem.

---
_README criado por assistência automatizada. Verificar e completar contactos/versões antes de partilhar._
# Vue 3 + Vite

