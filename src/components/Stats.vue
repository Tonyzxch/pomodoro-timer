<script setup>
defineProps({
  completedPomodoros: Number
})
</script>

<template>
  <div class="stats">
    <div class="stat-item">
      <span class="stat-number">{{ completedPomodoros }}</span>
      <span class="stat-label">已完成番茄钟</span>
    </div>
  </div>
</template>

<style scoped>
.stats {
  text-align: center;
}

.stat-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 15px 25px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.stat-number {
  font-size: 2.2rem;
  font-weight: 800;
  color: white;
  margin-bottom: 5px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.stat-label {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  letter-spacing: 0.3px;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .stat-number {
    font-size: 1.5rem;
  }
  
  .stat-label {
    font-size: 0.8rem;
  }
  
  .stat-item {
    padding: 12px 20px;
  }
}
</style>
