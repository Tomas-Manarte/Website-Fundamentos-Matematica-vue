<template>
  <section 
    :id="sectionId" 
    class="academic-section" 
    :class="{ 'collapsible': collapsible, 'collapsed': !isExpanded }"
    role="region"
    :aria-expanded="collapsible ? String(isExpanded) : 'true'"
    ref="sectionContainer">
    <div
      class="section-header"
      @click="toggleSection"
      :class="{ 'clickable': collapsible }"
      :role="collapsible ? 'button' : null"
      :tabindex="collapsible ? 0 : null"
      @keydown.enter.prevent="toggleSection"
      @keydown.space.prevent="toggleSection"
      :aria-controls="contentId"
    >
      <div class="section-icon">
        <i :class="icon"></i>
      </div>
      <div class="section-title-container">
        <component :is="headerTag" class="section-title">
          {{ displayTitle }}
        </component>
        <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
      </div>
      <button v-if="collapsible" class="btn btn-sm btn-ghost section-toggle">
        <i :class="isExpanded ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
      </button>
    </div>
    <div :id="contentId" class="section-content" :class="{ 'collapsed': !isExpanded }">
      <slot></slot>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AcademicSection',
  emits: ['section-toggled'],
  props: {
    title: {
      type: String,
      required: true
    },
    subtitle: {
      type: String,
      default: ''
    },
    icon: {
      type: String,
      default: 'bi-book'
    },
    level: {
      type: Number,
      default: 2,
      validator: value => value >= 1 && value <= 6
    },
    numbered: {
      type: Boolean,
      default: false
    },
    sectionNumber: {
      type: String,
      default: ''
    },
    collapsible: {
      type: Boolean,
      default: false
    },
    initiallyExpanded: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      isExpanded: this.initiallyExpanded,
      sectionId: `section-${Math.random().toString(36).substr(2, 9)}`
    }
  },
  computed: {
    headerTag() {
      return `h${Math.min(this.level, 6)}`;
    },
    displayTitle() {
      if (this.numbered && this.sectionNumber) {
        return `${this.sectionNumber}. ${this.title}`;
      }
      return this.title;
    },
    contentId() {
      return `${this.sectionId}-content`;
    }
  },
  methods: {
    toggleSection() {
      if (this.collapsible) {
        this.isExpanded = !this.isExpanded;
        this.$emit('section-toggled', {
          sectionId: this.sectionId,
          expanded: this.isExpanded
        });
      }
    },
    scrollToSection() {
      const element = this.$refs.sectionContainer;
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }
  }
}
</script>

<!-- styles are defined globally in css/advanced-components.css or other global stylesheets -->
