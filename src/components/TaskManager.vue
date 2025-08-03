<script setup>
defineProps({
  tasks: Array,
  newTask: String
})

defineEmits(['update:new-task', 'add-task', 'toggle-task', 'delete-task'])

const handleSubmit = (e) => {
  e.preventDefault()
  if (e.target.task.value.trim()) {
    e.target.task.value = ''
  }
}
</script>

<template>
  <div class="task-manager">
    <h3 class="section-title">📝 任务清单</h3>
    
    <form @submit.prevent="$emit('add-task')" class="task-form">
      <input
        :value="newTask"
        @input="$emit('update:new-task', $event.target.value)"
        type="text"
        placeholder="添加新任务..."
        class="task-input"
        maxlength="100"
      />
      <button type="submit" class="add-btn">添加</button>
    </form>

    <div v-if="tasks.length === 0" class="empty-state">
      <p>还没有任务，添加一个开始工作吧！</p>
    </div>

    <ul v-else class="task-list">
      <li 
        v-for="task in tasks" 
        :key="task.id" 
        :class="['task-item', { 'completed': task.completed }]"
      >
        <label class="task-label">
          <input
            type="checkbox"
            :checked="task.completed"
            @change="$emit('toggle-task', task.id)"
            class="task-checkbox"
          />
          <span class="task-text">{{ task.text }}</span>
        </label>
        <button
          @click="$emit('delete-task', task.id)"
          class="delete-btn"
          title="删除任务"
        >
          ✕
        </button>
      </li>
    </ul>

    <div v-if="tasks.length > 0" class="task-stats">
      <p>
        总计: {{ tasks.length }} 个任务 | 
        已完成: {{ tasks.filter(t => t.completed).length }} 个 |
        待完成: {{ tasks.filter(t => !t.completed).length }} 个
      </p>
    </div>
  </div>
</template>

<style scoped>
.task-manager {
  margin-top: 40px;
}

.section-title {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.task-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.task-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #E6DDD4;
  border-radius: 25px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s ease;
  background-color: #ffffff;
  color: #333;
}

.task-input:focus {
  border-color: #e8e2eb;
  background-color: #f8f9ff;
  box-shadow: 0 0 0 3px rgba(184, 165, 196, 0.1);
}

.task-input::placeholder {
  color: #999;
}

.add-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #B8A5C4 0%, #A8998C 100%);
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  letter-spacing: 0.3px;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(184, 165, 196, 0.3);
}

.empty-state {
  text-align: center;
  color: #A8998C;
  padding: 40px 20px;
  border: 2px dashed #E6DDD4;
  border-radius: 15px;
  margin: 20px 0;
}

.task-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px;
  border: 1px solid #E6DDD4;
  border-radius: 10px;
  margin-bottom: 10px;
  background: white;
  transition: all 0.3s ease;
}

.task-item:hover {
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.task-item.completed {
  background-color: #F5F2EF;
  opacity: 0.8;
}

.task-label {
  display: flex;
  align-items: center;
  flex: 1;
  cursor: pointer;
}

.task-checkbox {
  position: relative;
  margin-right: 12px;
  width: 18px;
  height: 18px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  border: 2px solid #B8A5C4;
  background-color: white;
  border-radius: 3px;
  transition: all 0.2s ease;
  outline: none;
}

.task-checkbox:hover {
  border-color: #A8998C;
  box-shadow: 0 0 0 2px rgba(184, 165, 196, 0.2);
}

.task-checkbox:checked {
  background-color: #B8A5C4;
  border-color: #B8A5C4;
}

.task-checkbox:checked::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.task-text {
  flex: 1;
  font-size: 1rem;
  transition: all 0.3s ease;
  color: #333;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #B8A5C4;
}

.delete-btn {
  background: none;
  border: none;
  color: #D4A5A5;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 5px;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background-color: #D4A5A5;
  color: white;
  transform: scale(1.1);
}

.task-stats {
  text-align: center;
  color: #A8998C;
  font-size: 0.9rem;
  margin-top: 20px;
  padding: 15px;
  background-color: #F5F2EF;
  border-radius: 10px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .task-form {
    flex-direction: column;
  }
  
  .add-btn {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .task-item {
    padding: 12px;
  }
  
  .task-text {
    font-size: 0.9rem;
  }
  
  .section-title {
    font-size: 1.3rem;
  }
}
</style>
