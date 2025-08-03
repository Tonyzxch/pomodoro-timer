<script setup>
import PomodoroTimer from './components/PomodoroTimer.vue'
</script>

<template>
  <div id="app">
    <PomodoroTimer />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  background: linear-gradient(135deg, #D4B5A0 0%, #B8A5C4 50%, #A8C0B8 100%);
  min-height: 100vh;
  font-weight: 400;
}

#app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}
</style>
