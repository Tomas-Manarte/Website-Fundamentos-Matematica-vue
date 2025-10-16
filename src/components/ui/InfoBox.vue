<template>
  <div :class="boxClass">
    <div class="info-box-header" @click="toggleCollapse" :class="{ 'clickable': collapsible }">
      <div class="info-box-title">
        <i :class="defaultIcon + ' me-2'"></i>
        {{ title }}
      </div>
      <button v-if="collapsible" class="btn btn-sm btn-ghost">
        <i :class="isCollapsed ? 'bi bi-chevron-down' : 'bi bi-chevron-up'"></i>
      </button>
    </div>
    <div class="info-box-content" :class="{ 'collapsed': isCollapsed }">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InfoBox',
  emits: [],
  props: {
    type: {
      type: String,
      default: 'info',
      validator: value => ['info', 'warning', 'success', 'error', 'note', 'definition', 'theorem', 'example'].includes(value)
    },
    title: {
      type: String,
      default: ''
    },
    icon: {
      type: String,
      default: ''
    },
    collapsible: {
      type: Boolean,
      default: false
    },
    initiallyCollapsed: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      isCollapsed: this.initiallyCollapsed
    }
  },
  computed: {
    boxClass() {
      return `info-box info-box-${this.type}`;
    },
    defaultIcon() {
      const icons = {
        info: 'bi-info-circle',
        warning: 'bi-exclamation-triangle',
        success: 'bi-check-circle',
        error: 'bi-x-circle',
        note: 'bi-pencil-square',
        definition: 'bi-book',
        theorem: 'bi-gear',
        example: 'bi-lightbulb'
      };
      return this.icon || icons[this.type] || 'bi-info-circle';
    }
  },
  methods: {
    toggleCollapse() {
      if (this.collapsible) {
        this.isCollapsed = !this.isCollapsed;
      }
    }
  }
}
</script>

<!-- styles are defined globally in css/advanced-components.css -->
