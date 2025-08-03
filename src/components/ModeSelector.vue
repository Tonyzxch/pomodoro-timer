<script setup>
defineProps({
  currentMode: String,
  modes: Object
})

defineEmits(['switch-mode'])
</script>

<template>
  <div class="mode-selector">
    <button
      v-for="(config, mode) in modes"
      :key="mode"
      @click="$emit('switch-mode', mode)"
      :class="[
        'mode-btn',
        { 'active': currentMode === mode }
      ]"
      :style="currentMode === mode ? { 
        backgroundColor: config.color,
        borderColor: config.color,
        color: 'white'
      } : { 
        borderColor: config.color,
        color: config.color
      }"
    >
      {{ config.label }}
    </button>
  </div>
</template>

<style scoped>
.mode-selector {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.mode-btn {
  padding: 12px 20px;
  border: 2px solid;
  border-radius: 25px;
  background-color: transparent;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 100px;
  letter-spacing: 0.3px;
}

.mode-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.mode-btn.active {
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

/* 响应式设计 */
@media (max-width: 480px) {
  .mode-selector {
    flex-direction: column;
    align-items: center;
  }
  
  .mode-btn {
    width: 100%;
    max-width: 200px;
  }
}
</style>
