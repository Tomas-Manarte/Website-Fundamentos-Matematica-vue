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
    loadSketch() {
      // Limpar instancia anterior
      if (this.myp5) {
        this.myp5.remove()
        this.myp5 = null
      }

      // Carregar sketch global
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
