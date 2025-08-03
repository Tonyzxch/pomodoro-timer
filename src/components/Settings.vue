<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modes: Object,
  soundEnabled: Boolean,
  showSettings: Boolean
})

const emit = defineEmits(['update:modes', 'update:soundEnabled', 'close'])

// 本地状态
const localModes = ref({ ...props.modes })
const localSoundEnabled = ref(props.soundEnabled)

// 监听 props 变化
watch(() => props.modes, (newModes) => {
  localModes.value = { ...newModes }
}, { deep: true })

watch(() => props.soundEnabled, (newValue) => {
  localSoundEnabled.value = newValue
})

// 保存设置
const saveSettings = () => {
  emit('update:modes', localModes.value)
  emit('update:soundEnabled', localSoundEnabled.value)
  emit('close')
}

// 重置为默认值
const resetToDefault = () => {
  localModes.value = {
    work: { label: '工作时间', duration: 25 * 60, color: '#A8998C' },
    shortBreak: { label: '短休息', duration: 5 * 60, color: '#B8A5C4' },
    longBreak: { label: '长休息', duration: 15 * 60, color: '#A8C0B8' }
  }
  localSoundEnabled.value = true
}

// 格式化时间显示
const formatMinutes = (seconds) => {
  return Math.round(seconds / 60)
}

// 更新时长
const updateDuration = (mode, minutes) => {
  localModes.value[mode].duration = minutes * 60
}
</script>

<template>
  <div v-if="showSettings" class="settings-overlay" @click="emit('close')">
    <div class="settings-modal" @click.stop>
      <div class="settings-header">
        <h3>⚙️ 设置</h3>
        <button class="close-btn" @click="emit('close')">×</button>
      </div>
      
      <div class="settings-content">
        <div class="setting-group">
          <h4>时长设置 (分钟)</h4>
          <div class="time-settings">
            <div class="time-setting">
              <label>🍅 工作时间</label>
              <input 
                type="number" 
                :value="formatMinutes(localModes.work.duration)"
                @input="updateDuration('work', $event.target.value)"
                min="1" 
                max="120"
                class="time-input"
              >
              <span>分钟</span>
            </div>
            
            <div class="time-setting">
              <label>☕ 短休息</label>
              <input 
                type="number" 
                :value="formatMinutes(localModes.shortBreak.duration)"
                @input="updateDuration('shortBreak', $event.target.value)"
                min="1" 
                max="60"
                class="time-input"
              >
              <span>分钟</span>
            </div>
            
            <div class="time-setting">
              <label>🌴 长休息</label>
              <input 
                type="number" 
                :value="formatMinutes(localModes.longBreak.duration)"
                @input="updateDuration('longBreak', $event.target.value)"
                min="1" 
                max="120"
                class="time-input"
              >
              <span>分钟</span>
            </div>
          </div>
        </div>

        <div class="setting-group">
          <h4>音效设置</h4>
          <div class="sound-setting">
            <label class="sound-toggle">
              <input 
                type="checkbox" 
                v-model="localSoundEnabled"
                class="sound-checkbox"
              >
              <span class="sound-label">🔔 启用提醒音效</span>
            </label>
          </div>
        </div>
      </div>

      <div class="settings-footer">
        <button @click="resetToDefault" class="btn btn-outline">
          🔄 恢复默认
        </button>
        <button @click="saveSettings" class="btn btn-primary">
          💾 保存设置
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.settings-modal {
  background: white;
  border-radius: 20px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 30px;
  border-bottom: 1px solid #eee;
  background: linear-gradient(135deg, #B8A5C4 0%, #A8998C 100%);
  color: white;
  border-radius: 20px 20px 0 0;
}

.settings-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: white;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.settings-content {
  padding: 30px;
}

.setting-group {
  margin-bottom: 30px;
}

.setting-group h4 {
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 15px;
  font-weight: 600;
}

.time-settings {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.time-setting {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px solid #e9ecef;
}

.time-setting label {
  font-weight: 600;
  min-width: 80px;
  font-size: 1rem;
  color: #333;
}

.time-setting span {
  color: #666;
  font-size: 0.9rem;
}

.time-input {
  width: 80px;
  padding: 8px 12px;
  border: 2px solid #E6DDD4;
  border-radius: 8px;
  font-size: 1rem;
  text-align: center;
  outline: none;
  transition: border-color 0.3s ease;
  background-color: #ffffff;
  color: #333;
  appearance: textfield; /* 标准属性 */
  -moz-appearance: textfield; /* Firefox */
}

/* 隐藏 Chrome, Safari, Edge 的数字输入框上下按钮 */
.time-input::-webkit-outer-spin-button,
.time-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.time-input:focus {
  border-color: #B8A5C4;
  background-color: #f8f9ff;
  box-shadow: 0 0 0 3px rgba(184, 165, 196, 0.1);
}

.sound-setting {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px solid #e9ecef;
}

.sound-toggle {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.sound-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.sound-label {
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: #333;
}

.settings-footer {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  padding: 25px 30px;
  border-top: 1px solid #eee;
  background: #f8f9fa;
  border-radius: 0 0 20px 20px;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.3px;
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

.btn-primary {
  background: linear-gradient(135deg, #B8A5C4 0%, #A8998C 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(184, 165, 196, 0.3);
}

/* 响应式设计 */
@media (max-width: 480px) {
  .settings-modal {
    width: 95%;
    margin: 10px;
  }
  
  .settings-header,
  .settings-content,
  .settings-footer {
    padding: 20px;
  }
  
  .time-setting {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .time-setting label {
    min-width: auto;
  }
  
  .settings-footer {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>
