import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Global styles - Ordem otimizada através de index.css
import '../css/index.css'

// Global renderMath function like professor's approach
function renderMath(latex, displayMode = false) {
  try {
    if (typeof window !== 'undefined' && window.katex) {
      return window.katex.renderToString(latex, {
        displayMode: displayMode,
        throwOnError: false,
        trust: true
      });
    } else {
      // Fallback se KaTeX não estiver carregado
      return displayMode ? `<div>$$${latex}$$</div>` : `<span>$${latex}$</span>`;
    }
  } catch (error) {
    console.error('KaTeX error:', error);
    return displayMode ? `<div>$$${latex}$$</div>` : `<span>$${latex}$</span>`;
  }
}

const app = createApp(App);

// Make renderMath available globally like professor's code
app.config.globalProperties.renderMath = renderMath;

app
	.use(router)
	.mount('#app')
