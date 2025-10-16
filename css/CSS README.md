# 📋 CSS README

## Introdução

Sistema de estilos **organizado por componentes** para o projeto Fundamentos de Matemática. Cada componente Vue tem o seu próprio arquivo CSS correspondente.

## Estrutura de Arquivos

### **global.css** (192 linhas)
**Base da aplicação**
- Variáveis CSS globais (cores ISCTE, dimensões)
- Reset CSS e tipografia base
- Layout geral (containers, grid system)
- Classes utilitárias
- Media queries responsivas

### **layout/** (3 arquivos)
**Estrutura da aplicação**

#### **navbar.css** (40 linhas)
- Barra de navegação superior
- Estados hover/active
- Logo e links de navegação

#### **sidebar.css** (112 linhas)
- Menu lateral navegação
- Animações abertura/fecho
- Links hierárquicos
- Responsividade mobile

#### **footer.css** (226 linhas)
- Rodapé institucional ISCTE
- Links e informações contacto
- Layout multi-coluna
- Branding institucional

###  **components/** (6 arquivos)
**Componentes Vue específicos**

#### **AcademicSection.css** (65 linhas)
- Seções académicas estruturadas
- Ícones e títulos
- Estados colapsável/expansível
- Layout responsivo

#### **FormulaBox.css** (132 linhas)
- Caixas fórmulas KaTeX
- Suporte responsivo clamp()
- Numeração de fórmulas
- Lista de variáveis
- Componentes interativos

#### **InfoBox.css** (73 linhas)
- Caixas informação coloridas
- Tipos: info, warning, success, error
- Estados: definition, theorem, example
- Expansão/colapso

#### **P5Component.css** (62 linhas)
- Canvas p5.js responsivo
- Container simulações
- Loading states
- Overlays informativos

#### **Reference.css** (42 linhas)
- Sistema referências académicas
- Layout flexível
- Ações (copiar, link externo)
- Responsividade mobile

#### **SimulationControlPanel.css** (95 linhas)
- Painéis controlo simulações
- Sliders e checkboxes
- Cards informativos
- Estados interativos

## Mapa Vue ↔ CSS

| **Componente Vue** | **Arquivo CSS** | **Localização** | **Linhas** |
|---|---|---|---|
| `Navbar.vue` | `layout/navbar.css` | `src/components/layout/` | 40 |
| `Sidebar.vue` | `layout/sidebar.css` | `src/components/layout/` | 112 |
| `Footer.vue` | `layout/footer.css` | `src/components/layout/` | 226 |
| `AcademicSection.vue` | `components/AcademicSection.css` | `src/components/ui/` | 65 |
| `FormulaBox.vue` | `components/FormulaBox.css` | `src/components/math/` | 132 |
| `InfoBox.vue` | `components/InfoBox.css` | `src/components/ui/` | 73 |
| `P5Component.vue` | `components/P5Component.css` | `src/components/p5/` | 62 |
| `Reference.vue` | `components/Reference.css` | `src/components/ui/` | 42 |
| `SimulationControlPanel.vue` | `components/SimulationControlPanel.css` | `src/components/p5/` | 95 |

## Ordem de Carregamento

```css
/* index.css - Importação otimizada */

/* 1. Base */
@import './global.css';

/* 2. Layout estrutural */
@import './layout/navbar.css';
@import './layout/sidebar.css';  
@import './layout/footer.css';

/* 3. Componentes UI */
@import './components/AcademicSection.css';
@import './components/InfoBox.css';
@import './components/Reference.css';

/* 4. Componentes matemáticos */
@import './components/FormulaBox.css';

/* 5. Componentes p5.js */
@import './components/P5Component.css';
@import './components/SimulationControlPanel.css';
```


##  Guia de Utilização

### **Desenvolvimento Normal**
```javascript
// main.js - Única importação necessária
import '../css/index.css'
```

### **Adicionar Novo Componente**
1. **Criar componente**: `src/components/pasta/NovoComponente.vue`
2. **Criar CSS**: `css/components/NovoComponente.css`
3. **Adicionar import**: `css/index.css`
4. **Seguir convenção**: Cabeçalho documentado

### **Editar Estilos Existentes**
1. **Identificar componente**: ex. `InfoBox.vue`
2. **Editar CSS**: `css/components/InfoBox.css`
3. **Não procurar**: em múltiplos arquivos 

### 🔍 **Encontrar Estilos**
```
Componente → Arquivo CSS
InfoBox.vue → components/InfoBox.css
FormulaBox.vue → components/FormulaBox.css
Navbar.vue → layout/navbar.css
```



### **Organização de Pastas**
- **`layout/`** → Estrutura aplicação
- **`components/`** → Componentes Vue específicos
- **`global.css`** → Base e variáveis
- **`index.css`** → Ponto entrada único

