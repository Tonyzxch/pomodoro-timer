<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import Timer from './Timer.vue'
import ModeSelector from './ModeSelector.vue'
import TaskManager from './TaskManager.vue'
import Stats from './Stats.vue'
import Settings from './Settings.vue'
import { useSoundManager } from '../utils/soundManager.js'

// 音效管理
const { playComplete, playStart, playPause, setEnabled } = useSoundManager()

// 计时器状态
const isRunning = ref(false)
const timeLeft = ref(25 * 60) // 25分钟
const currentMode = ref('work') // work, shortBreak, longBreak
const completedPomodoros = ref(0)
const timer = ref(null)

// 设置状态
const showSettings = ref(false)
const soundEnabled = ref(true)

// 模式配置 - 可自定义
const modes = ref({
  work: { duration: 25 * 60, label: '工作时间', color: '#A8998C' },
  shortBreak: { duration: 5 * 60, label: '短休息', color: '#B8A5C4' },
  longBreak: { duration: 15 * 60, label: '长休息', color: '#A8C0B8' }
})

// 任务管理
const tasks = ref([])
const newTask = ref('')

// 计算属性
const currentModeConfig = computed(() => modes.value[currentMode.value])
const displayTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60)
  const seconds = timeLeft.value % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

// 监听音效设置变化
watch(soundEnabled, (enabled) => {
  setEnabled(enabled)
})

// 播放提示音
const playNotification = () => {
  if (soundEnabled.value) {
    playComplete()
  }
}

// 计时器功能
const startTimer = () => {
  if (isRunning.value) return
  
  isRunning.value = true
  if (soundEnabled.value) playStart()
  
  timer.value = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      completeSession()
    }
  }, 1000)
}

const pauseTimer = () => {
  isRunning.value = false
  if (timer.value) {
    clearInterval(timer.value)
    timer.value = null
    if (soundEnabled.value) playPause()
  }
}

const resetTimer = () => {
  pauseTimer()
  timeLeft.value = currentModeConfig.value.duration
}

const completeSession = () => {
  pauseTimer()
  playNotification()
  
  if (currentMode.value === 'work') {
    completedPomodoros.value++
    // 每4个番茄钟后进入长休息
    if (completedPomodoros.value % 4 === 0) {
      switchMode('longBreak')
    } else {
      switchMode('shortBreak')
    }
  } else {
    switchMode('work')
  }
  
  // 自动开始下一个模式
  setTimeout(() => {
    startTimer()
  }, 2000)
}

// 模式切换
const switchMode = (mode) => {
  pauseTimer()
  currentMode.value = mode
  timeLeft.value = modes.value[mode].duration
}

// 设置管理
const openSettings = () => {
  showSettings.value = true
}

const closeSettings = () => {
  showSettings.value = false
}

const updateModes = (newModes) => {
  modes.value = { ...newModes }
  // 如果当前模式的时长发生变化，更新计时器
  if (!isRunning.value) {
    timeLeft.value = modes.value[currentMode.value].duration
  }
}

const updateSoundEnabled = (enabled) => {
  soundEnabled.value = enabled
}

// 任务管理
const addTask = () => {
  if (newTask.value.trim()) {
    tasks.value.push({
      id: Date.now(),
      text: newTask.value.trim(),
      completed: false
    })
    newTask.value = ''
  }
}

const toggleTask = (taskId) => {
  const task = tasks.value.find(t => t.id === taskId)
  if (task) {
    task.completed = !task.completed
  }
}

const deleteTask = (taskId) => {
  tasks.value = tasks.value.filter(t => t.id !== taskId)
}

// 保存数据函数
const saveData = () => {
  localStorage.setItem('pomodoroData', JSON.stringify({
    completedPomodoros: completedPomodoros.value,
    tasks: tasks.value,
    modes: modes.value,
    soundEnabled: soundEnabled.value
  }))
}

// 生命周期
onMounted(() => {
  // 从localStorage恢复数据
  const savedData = localStorage.getItem('pomodoroData')
  if (savedData) {
    const data = JSON.parse(savedData)
    completedPomodoros.value = data.completedPomodoros || 0
    tasks.value = data.tasks || []
    
    // 恢复自定义设置
    if (data.modes) {
      modes.value = { ...data.modes }
      timeLeft.value = modes.value[currentMode.value].duration
    }
    if (data.soundEnabled !== undefined) {
      soundEnabled.value = data.soundEnabled
    }
  }
})

onUnmounted(() => {
  pauseTimer()
  // 保存数据到localStorage
  saveData()
})

// 监听页面关闭，保存数据
window.addEventListener('beforeunload', saveData)
</script>

<template>
  <div class="pomodoro-app">
    <div class="app-container">
      <header class="app-header">
        <h1>🍅 番茄钟</h1>
        <Stats :completed-pomodoros="completedPomodoros" />
      </header>

      <main class="app-main">
        <ModeSelector 
          :current-mode="currentMode" 
          :modes="modes"
          @switch-mode="switchMode"
        />
        
        <Timer 
          :display-time="displayTime"
          :current-mode-config="currentModeConfig"
          :is-running="isRunning"
          @start="startTimer"
          @pause="pauseTimer"
          @reset="resetTimer"
        />
        
        <TaskManager 
          :tasks="tasks"
          :new-task="newTask"
          @update:new-task="newTask = $event"
          @add-task="addTask"
          @toggle-task="toggleTask"
          @delete-task="deleteTask"
        />

        <!-- 设置区域 -->
        <div class="settings-section">
          <button @click="openSettings" class="settings-btn">
            <span class="settings-icon">⚙️</span>
            <span class="settings-text">个性化设置</span>
          </button>
        </div>
      </main>
    </div>

    <!-- 设置模态框 -->
    <Settings
      :show-settings="showSettings"
      :modes="modes"
      :sound-enabled="soundEnabled"
      @update:modes="updateModes"
      @update:sound-enabled="updateSoundEnabled"
      @close="closeSettings"
    />
  </div>
</template>

<style scoped>
.pomodoro-app {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
}

.app-container {
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.app-header {
  background: linear-gradient(135deg, #B8A5C4 0%, #A8998C 100%);
  color: white;
  padding: 30px;
  text-align: center;
}

.app-header h1 {
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.app-main {
  padding: 40px;
}

.settings-section {
  margin-top: 40px;
  text-align: center;
  padding: 20px 0;
  border-top: 1px solid #eee;
}

.settings-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 15px 25px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 2px solid #dee2e6;
  border-radius: 30px;
  font-size: 1rem;
  font-weight: 600;
  color: #495057;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.settings-btn:hover {
  background: linear-gradient(135deg, #B8A5C4 0%, #A8998C 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(184, 165, 196, 0.3);
  border-color: #B8A5C4;
}

.settings-icon {
  font-size: 1.2rem;
}

.settings-text {
  letter-spacing: 0.3px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .pomodoro-app {
    margin: 10px;
  }
  
  .app-main {
    padding: 20px;
  }
  
  .app-header h1 {
    font-size: 2rem;
  }

  .settings-section {
    margin-top: 30px;
    padding: 15px 0;
  }

  .settings-btn {
    padding: 12px 20px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding: 20px;
  }
  
  .app-main {
    padding: 15px;
  }
  
  .app-header h1 {
    font-size: 1.8rem;
  }

  .settings-section {
    margin-top: 25px;
  }

  .settings-btn {
    width: 100%;
    max-width: 250px;
    justify-content: center;
  }
}
</style>
