<template>
  <form
    class="cyber-form"
    :class="{
      'cyber-form--error': hasError,
      'cyber-form--disabled': disabled
    }"
    @submit.prevent="handleSubmit"
    @reset.prevent="handleReset"
  >
    <!-- 故障效果叠加层 -->
    <div class="cyber-form__glitch"></div>
    <!-- 表单插槽 -->
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  disabled?: boolean;
  error?: boolean;
  success?: boolean;
}>();

const emit = defineEmits<{
  (e: 'submit', event: Event): void;
  (e: 'reset', event: Event): void;
}>();

// 表单状态
const hasError = ref(false);
const hasSuccess = ref(false);

// 表单提交处理
const handleSubmit = (event: Event) => {
  if (props.disabled) return;
  emit('submit', event);
};

// 表单重置处理
const handleReset = (event: Event) => {
  if (props.disabled) return;
  emit('reset', event);
  // 重置状态
  hasError.value = false;
  hasSuccess.value = false;
};
</script>

<style scoped>
.cyber-form {
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.95), rgba(20, 15, 35, 0.9));
  border-radius: 8px;
  padding: 24px;
  box-shadow:
    0 0 20px rgba(20, 184, 166, 0.2),
    inset 0 0 30px rgba(255, 255, 255, 0.05),
    0 0 40px rgba(13, 148, 136, 0.1);
  border: 1px solid transparent;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 24px;
  font-family: 'Courier New', monospace;
  transition: all 0.3s ease;
}

/* 表单背景渐变效果 */
.cyber-form::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(20, 184, 166, 0.05), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 1;
}

.cyber-form:hover::before {
  opacity: 1;
  animation: scanLine 1s linear infinite;
}

/* 表单边框渐变效果 */
.cyber-form::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #14b8a6, #0d9488, #14b8a6, #0d9488);
  z-index: -1;
  border-radius: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
  background-size: 200% 200%;
  animation: gradientShift 2s ease-in-out infinite;
}

.cyber-form:hover::after {
  opacity: 0.8;
}

/* 故障效果叠加层 */
.cyber-form__glitch {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(236, 72, 153, 0.1),
    rgba(236, 72, 153, 0.1) 1px,
    transparent 1px,
    transparent 2px
  );
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.cyber-form:hover .cyber-form__glitch {
  opacity: 0.5;
}

@keyframes gradientShift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes scanLine {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.cyber-form:hover {
  box-shadow: 0 0 40px rgba(168, 85, 247, 0.3);
}

/* 表单状态 */
.cyber-form--error {
  border-color: rgba(236, 72, 153, 0.5);
  box-shadow: 0 0 30px rgba(236, 72, 153, 0.2);
}

.cyber-form--error:hover {
  box-shadow: 0 0 40px rgba(236, 72, 153, 0.3);
  border-color: rgba(236, 72, 153, 0.7);
}

.cyber-form--success {
  border-color: rgba(16, 185, 129, 0.5);
  box-shadow: 0 0 30px rgba(16, 185, 129, 0.2);
}

.cyber-form--success:hover {
  box-shadow: 0 0 40px rgba(16, 185, 129, 0.3);
  border-color: rgba(16, 185, 129, 0.7);
}

.cyber-form--disabled {
  opacity: 0.6;
  pointer-events: none;
}

/* 表单组样式（配合表单使用） */
.cyber-form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
  z-index: 2;
}

.cyber-form-group__label {
  color: #14b8a6;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
  transition: all 0.3s ease;
  position: relative;
  z-index: 2;
}

.cyber-form-group__label--required::after {
  content: '*';
  color: #14b8a6;
  margin-left: 4px;
}

.cyber-form-group__help {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  line-height: 1.4;
  margin-top: 4px;
  position: relative;
  z-index: 2;
}

.cyber-form-group__error {
  color: #14b8a6;
  font-size: 12px;
  line-height: 1.4;
  margin-top: 4px;
  text-shadow:
    0 0 5px rgba(236, 72, 153, 0.5),
    0 0 10px rgba(236, 72, 153, 0.3);
  position: relative;
  z-index: 2;
}

.cyber-form-group__success {
  color: #10b981;
  font-size: 12px;
  line-height: 1.4;
  margin-top: 4px;
  position: relative;
  z-index: 2;
}

/* 表单按钮组样式 */
.cyber-form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 2px solid rgba(168, 85, 247, 0.2);
  position: relative;
  z-index: 2;
}

/* 故障文本效果 */
@keyframes glitchText {
  0%, 100% {
    transform: none;
    color: #14b8a6;
  }
  9%, 14% {
    transform: translateX(-2px);
    color: #14b8a6;
  }
  19%, 24% {
    transform: translateX(2px);
    color: #14b8a6;
  }
  29%, 34% {
    transform: translateY(-2px);
    color: #14b8a6;
  }
  39%, 44% {
    transform: translateY(2px);
    color: #14b8a6;
  }
  49%, 54% {
    transform: translateX(-2px) translateY(-2px);
    color: #ffd700;
  }
  59%, 64% {
    transform: translateX(2px) translateY(2px);
    color: #14b8a6;
  }
  69%, 74% {
    transform: translateX(-2px) translateY(2px);
    color: #14b8a6;
  }
  79%, 84% {
    transform: translateX(2px) translateY(-2px);
    color: #14b8a6;
  }
  89%, 94% {
    transform: translateX(-2px);
    color: #ff0055;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .cyber-form {
    padding: 16px;
    gap: 16px;
  }

  .cyber-form-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
