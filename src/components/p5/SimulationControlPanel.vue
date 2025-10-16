<template>
  <div class="card h-100" style="min-height: 400px;">
    <div class="card-header" style="background: linear-gradient(135deg, var(--iscte-blue) 0%, var(--iscte-light-blue) 100%); color: white;">
      <h6 class="mb-0 small"><i class="bi bi-sliders"></i> {{ title }}</h6>
    </div>
    <div class="card-body d-flex flex-column p-3">
      
      <!-- Controlos de Simulação -->
      <template v-if="showSimulationControls">
        <!-- Parar/Iniciar -->
        <div class="mb-3">
          <button class="btn btn-sm w-100" 
                  :class="values.simulationRunning ? 'btn-warning' : 'btn-success'"
                  @click="$emit('action', 'toggleSimulation')">
            <i :class="values.simulationRunning ? 'bi bi-pause-fill' : 'bi bi-play-fill'"></i>
            {{ values.simulationRunning ? 'Parar' : 'Iniciar' }}
          </button>
        </div>

        <!-- Reiniciar -->
        <div class="mb-3">
          <button class="btn btn-iscte btn-sm w-100" @click="$emit('action', 'resetAllSimulations')">
            <i class="bi bi-arrow-clockwise"></i> {{ resetButtonText }}
          </button>
        </div>
      </template>

      <!-- Controlos Dinâmicos -->
      <template v-for="control in controls" :key="control.key">
        
        <!-- Range Input -->
        <div v-if="control.type === 'range'" class="mb-3">
          <label class="form-label small fw-semibold" :style="control.labelStyle || 'color: var(--iscte-blue);'">
            {{ control.label }}: 
            <span class="badge" :style="control.badgeStyle || 'background: var(--iscte-blue);'">
              {{ formatValue(values[control.key], control) }}
            </span>
          </label>
          <input type="range" 
                 class="form-range" 
                 :min="control.min" 
                 :max="control.max" 
                 :step="control.step || 1"
                 :value="values[control.key]"
                 @input="$emit('update', control.key, $event.target.value, control.updateMethod)">
          <div v-if="control.showMinMax" class="d-flex justify-content-between small text-muted">
            <span>{{ control.minLabel || control.min }}</span>
            <span>{{ control.maxLabel || control.max }}</span>
          </div>
        </div>

        <!-- Checkbox Input -->
        <div v-if="control.type === 'checkbox'" class="mb-3">
          <div class="form-check">
            <input class="form-check-input" 
                   type="checkbox" 
                   :id="control.key"
                   :checked="values[control.key]"
                   @change="$emit('update', control.key, $event.target.checked, control.updateMethod)">
            <label class="form-check-label small" :for="control.key">
              <i v-if="control.icon" :class="control.icon"></i> {{ control.label }}
            </label>
          </div>
        </div>

        <!-- Checkbox Group -->
        <div v-if="control.type === 'checkbox-group'" class="mb-3">
          <h6 v-if="control.title" class="text-dark mb-1 small">
            <i v-if="control.titleIcon" :class="control.titleIcon"></i> {{ control.title }}
          </h6>
          <div v-for="checkbox in control.checkboxes" :key="checkbox.key" class="form-check mb-1">
            <input class="form-check-input" 
                   type="checkbox" 
                   :id="checkbox.key"
                   :checked="values[checkbox.key]"
                   @change="$emit('update', checkbox.key, $event.target.checked, control.updateMethod)">
            <label class="form-check-label small" :for="checkbox.key">
              <span v-if="checkbox.colorIndicator" :class="checkbox.colorIndicator">■</span>
              <span v-if="checkbox.iconIndicator" :class="checkbox.iconIndicator">→</span>
              {{ checkbox.label }}
            </label>
          </div>
        </div>

        <!-- Range with Side Labels -->
        <div v-if="control.type === 'range-labeled'" class="mb-3">
          <label class="form-label small">
            {{ control.label }}: 
            <span class="badge" :style="control.badgeStyle || 'background: var(--iscte-light-blue);'">
              {{ formatValue(values[control.key], control) }}
            </span>
          </label>
          <div class="d-flex align-items-center">
            <span class="small me-2">{{ control.minLabel }}</span>
            <input type="range" 
                   class="form-range flex-grow-1" 
                   :min="control.min" 
                   :max="control.max" 
                   :step="control.step || 0.05"
                   :value="values[control.key]"
                   @input="$emit('update', control.key, $event.target.value, control.updateMethod)">
            <span class="small ms-2">{{ control.maxLabel }}</span>
          </div>
        </div>

      </template>

      <!-- Info Box (slot para conteúdo customizado) -->
      <div v-if="infoContent || $slots.info" class="mt-auto">
        <div class="alert alert-info small p-2">
          <h6 class="alert-heading text-dark mb-1 small">{{ infoTitle }}:</h6>
          <slot name="info">
            <div v-html="infoContent"></div>
          </slot>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'SimulationControlPanel',
  emits: ['update', 'action'],
  props: {
    title: {
      type: String,
      default: 'Controlos Globais'
    },
    values: {
      type: Object,
      required: true
    },
    controls: {
      type: Array,
      default: () => []
    },
    showSimulationControls: {
      type: Boolean,
      default: true
    },
    resetButtonText: {
      type: String,
      default: 'Reset & Reiniciar'
    },
    infoTitle: {
      type: String,
      default: 'Como funciona'
    },
    infoContent: {
      type: String,
      default: null
    }
  },
  methods: {
    formatValue(value, control) {
      if (control.format === 'percentage') {
        return Math.round(value * 100) + '%';
      }
      if (control.format === 'suffix') {
        return value + (control.suffix || '');
      }
      if (control.format === 'decimal' && control.decimals) {
        return parseFloat(value).toFixed(control.decimals);
      }
      return value;
    }
  }
}
</script>