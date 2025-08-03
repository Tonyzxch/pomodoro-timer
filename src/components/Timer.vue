<script setup>
defineProps({
  displayTime: String,
  currentModeConfig: Object,
  isRunning: Boolean
})

defineEmits(['start', 'pause', 'reset'])
</script>

<template>
  <div class="timer-container">
    <div 
      class="timer-circle" 
      :style="{ borderColor: currentModeConfig.color }"
    >
      <div class="timer-display">
        <div class="mode-label">{{ currentModeConfig.label }}</div>
        <div class="time">{{ displayTime }}</div>
        <div class="timer-controls">
          <button 
            v-if="!isRunning" 
            @click="$emit('start')"
            class="btn btn-primary"
            :style="{ backgroundColor: currentModeConfig.color }"
          >
            开始
          </button>
          <button 
            v-else 
            @click="$emit('pause')"
            class="btn btn-secondary"
          >
            暂停
          </button>
          <button 
            @click="$emit('reset')"
            class="btn btn-outline"
            :style="{ borderColor: currentModeConfig.color, color: currentModeConfig.color }"
          >
            重置
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timer-container {
  text-align: center;
  margin: 40px 0;
}

.timer-circle {
  width: 300px;
  height: 300px;
  border: 8px solid #A8998C;
  border-radius: 50%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.timer-circle:hover {
  transform: scale(1.02);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.timer-display {
  text-align: center;
}

.mode-label {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.time {
  font-size: 3.8rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'SF Pro Display', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', system-ui, monospace;
  letter-spacing: 3px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.timer-controls {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 80px;
  letter-spacing: 0.5px;
}

.btn-primary {
  background-color: #A8998C;
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(168, 153, 140, 0.3);
}

.btn-secondary {
  background-color: #B8A5C4;
  color: white;
}

.btn-secondary:hover {
  background-color: #A8998C;
  transform: translateY(-2px);
}

.btn-outline {
  background-color: transparent;
  border: 2px solid #A8998C;
  color: #A8998C;
}

.btn-outline:hover {
  background-color: rgba(168, 153, 140, 0.1);
  transform: translateY(-2px);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .timer-circle {
    width: 250px;
    height: 250px;
  }
  
  .time {
    font-size: 2.8rem;
  }
}

@media (max-width: 480px) {
  .timer-circle {
    width: 200px;
    height: 200px;
    border-width: 6px;
  }
  
  .time {
    font-size: 2.2rem;
  }
  
  .timer-controls {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 120px;
  }
}
</style>
