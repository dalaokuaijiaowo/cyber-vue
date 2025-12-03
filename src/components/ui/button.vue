<template>
  <button
    :class="[
      'cyber-button',
      `cyber-button--${variant}`,
      `cyber-button--${size}`,
      { 'cyber-button--loading': loading },
      { 'cyber-button--disabled': disabled }
    ]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <span v-if="loading" class="cyber-button__spinner"></span>
    <span v-else-if="icon" class="cyber-button__icon">{{ icon }}</span>
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
}>();

defineEmits<{
  (e: 'click'): void;
}>();
</script>

<style scoped>
.cyber-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  font-family: 'Courier New', monospace;
}

/* 按钮变体 */
.cyber-button--primary {
  background: linear-gradient(45deg, #1a1a2e, #16213e);
  color: #e6e6e6;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.15), inset 0 0 8px rgba(255, 255, 255, 0.03);
}

.cyber-button--secondary {
  background: linear-gradient(45deg, #0f3460, #1a1a2e);
  color: #e6e6e6;
  box-shadow: 0 0 15px rgba(139, 92, 246, 0.15), inset 0 0 8px rgba(255, 255, 255, 0.03);
}

.cyber-button--outline {
  background: transparent;
  color: #e6e6e6;
  border: 2px solid rgba(59, 130, 246, 0.3);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.1);
}

.cyber-button--ghost {
  background: transparent;
  color: #e6e6e6;
  box-shadow: none;
}

/* 按钮尺寸 */
.cyber-button--sm {
  padding: 8px 16px;
  font-size: 14px;
}

.cyber-button--md {
  padding: 12px 24px;
  font-size: 16px;
}

.cyber-button--lg {
  padding: 16px 32px;
  font-size: 18px;
}

/* 按钮状态 */
.cyber-button--disabled,
.cyber-button--loading {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 悬停效果 */
.cyber-button:not(:disabled):not(.cyber-button--loading):hover {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.25);
}

/* 点击效果 */
.cyber-button:not(:disabled):not(.cyber-button--loading):active {
  transform: translateY(0);
  box-shadow: 0 0 8px rgba(59, 130, 246, 0.15);
}

/* 加载动画 */
.cyber-button__spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  border-top-color: #000;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 图标样式 */
.cyber-button__icon {
  font-size: 1.2em;
}

/* 霓虹发光效果 */
.cyber-button--primary::after,
.cyber-button--secondary::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #2563eb, #6366f1, #2563eb, #6366f1);
  z-index: -1;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.cyber-button--primary:hover::after,
.cyber-button--secondary:hover::after {
  opacity: 0.6;
  animation: glow 2s linear infinite;
}

@keyframes glow {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: 400% 0;
  }
}
</style>
