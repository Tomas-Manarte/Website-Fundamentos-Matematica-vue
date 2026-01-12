<template>
  <div ref="p5container" class="p5-container"></div>
</template>

<script>
import p5 from 'p5'

export default {
  name: 'P5Component',
  emits: ['sketch-created'],
  
  props: {
    sketchSrc: { type: String, required: true },
    width: { type: Number, default: 600 },
    height: { type: Number, default: 400 }
  },
  
  data() {
    return {
      myp5: null
    }
  },
  
  methods: {
    async loadSketch() {
      // Limpar instancia anterior
      if (this.myp5) {
        this.myp5.remove()
        this.myp5 = null
      }

      // Tenta importar módulo do diretório src/sketches (preferido)
      try {
        const modules = import.meta.glob('../../sketches/*.js')
        const sketchName = this.sketchSrc || ''
        const normalize = s => String(s).replace(/[^a-z0-9]/gi, '').toLowerCase()
        const target = normalize(sketchName)
        const paths = Object.keys(modules)
        // Try to find an exact match first, then a normalized match
        let match = paths.find(p => p.endsWith(`/${sketchName}.js`))
        if (!match) {
          match = paths.find(p => normalize(p.split('/').pop().replace(/\.js$/, '')) === target)
        }
        if (match) {
            const mod = await modules[match]()
          const baseName = match.split('/').pop().replace(/\.js$/, '')
          const sketch = mod.default || mod[sketchName] || mod[baseName]
          if (sketch) {
              console.info('P5Component: loading sketch', sketchName, 'from', match)
              this.myp5 = new p5(sketch, this.$refs.p5container)
            this.$emit('sketch-created', this.myp5)
            return
          }
        }
      } catch (e) {
        console.warn('dynamic import error', e)
      }

      // Fallback: carregar sketch registado globalmente em window
      if (this.sketchSrc && window[this.sketchSrc]) {
        this.myp5 = new p5(window[this.sketchSrc], this.$refs.p5container)
        this.$emit('sketch-created', this.myp5)
      }
    },
    
    updateParameter(param, value) {
      if (this.myp5 && this.myp5.updateParameter) {
        this.myp5.updateParameter(param, value)
      }
    },
    
    startSketch() {
      if (this.myp5) {
        this.myp5.loop()
      }
    },
    
    stopSketch() {
      if (this.myp5) {
        this.myp5.noLoop()
      }
    },
    
    resetSketch() {
      this.loadSketch()
    }
  },
  
  mounted() {
    this.$nextTick(() => {
      setTimeout(() => this.loadSketch(), 100)
    })
  },
  
  beforeUnmount() {
    if (this.myp5) {
      this.myp5.remove()
    }
  },
  
  watch: {
    sketchSrc() {
      this.loadSketch()
    }
  }
}
</script>
