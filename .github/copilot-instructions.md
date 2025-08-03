<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# 番茄钟应用项目说明

这是一个基于 Vue3 + Vite 的番茄钟应用项目。

## 技术栈
- Vue 3 (Composition API)
- Vite
- 原生 CSS (响应式设计)
- JavaScript

## 功能特性
- 三种工作模式：工作模式(25分钟)、短休息(5分钟)、长休息(15分钟)
- 计时功能：开始/暂停/重置，自动模式切换
- 任务管理：添加、完成、删除任务
- 统计功能：显示已完成的番茄钟数量
- 响应式设计：适配不同屏幕尺寸
- 数据持久化：使用localStorage保存数据

## 组件结构
- `PomodoroTimer.vue` - 主组件，管理整体状态
- `Timer.vue` - 计时器组件
- `ModeSelector.vue` - 模式选择器
- `TaskManager.vue` - 任务管理组件
- `Stats.vue` - 统计显示组件

## 开发规范
- 使用 Vue 3 Composition API
- 组件化开发
- 响应式设计优先
- 简体中文界面
- 现代化 UI 设计
