<template>
  <div
    class="cyber-progress"
    :class="{
      'cyber-progress--visible': visible,
      'cyber-progress--indeterminate': indeterminate
    }"
  >
    <div
      class="cyber-progress__bar"
      :style="{
        width: `${progress}%`,
        opacity: visible ? 1 : 0
      }"
    ></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  progress: number;
  visible?: boolean;
  indeterminate?: boolean;
  height?: number;
  color?: string;
}>();

// 计算属性
const visible = computed(() => {
  return props.visible ?? (props.progress > 0 && props.progress < 100);
});

const actualProgress = computed(() => {
  if (props.indeterminate) return 100;
  // 确保进度在0-100范围内
  return Math.max(0, Math.min(100, props.progress));
});
</script>

<style scoped>
.cyber-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: rgba(0, 0, 0, 0.8);
  z-index: 9999;
  overflow: hidden;
  transition: opacity 0.3s ease;
}

.cyber-progress__bar {
  height: 100%;
  background: linear-gradient(90deg, #00ffff, #ff00ff, #00ffff, #ff00ff);
  background-size: 200% 100%;
  transition: width 0.3s ease, opacity 0.3s ease;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.5);
  animation: glow 2s linear infinite;
}

/* 可见状态 */
.cyber-progress--visible {
  opacity: 1;
}

/* 不确定进度状态 */
.cyber-progress--indeterminate .cyber-progress__bar {
  animation: indeterminate 2s linear infinite, glow 2s linear infinite;
  width: 30%;
}

/* 进度条发光动画 */
@keyframes glow {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 200% 0;
  }
}

/* 不确定进度动画 */
@keyframes indeterminate {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(300%);
  }
}

/* 脉冲效果 */
.cyber-progress__bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transform: translateX(-100%);
  animation: pulse 2s linear infinite;
}

@keyframes pulse {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}
</style>
