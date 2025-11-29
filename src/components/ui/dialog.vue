<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="cyber-dialog-overlay"
      @click="handleOverlayClick"
    >
      <div
        class="cyber-dialog"
        @click.stop
      >
        <!-- 弹窗头部 -->
        <div class="cyber-dialog__header">
          <h2 class="cyber-dialog__title">{{ title }}</h2>
          <button
            v-if="showClose"
            class="cyber-dialog__close"
            @click="handleClose"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <!-- 弹窗内容 -->
        <div class="cyber-dialog__content">
          <slot></slot>
        </div>

        <!-- 弹窗底部 -->
        <div v-if="showFooter" class="cyber-dialog__footer">
          <button
            v-if="showCancel"
            class="cyber-dialog__button cyber-dialog__button--cancel"
            @click="handleCancel"
          >
            {{ cancelText }}
          </button>
          <button
            v-if="showConfirm"
            class="cyber-dialog__button cyber-dialog__button--confirm"
            @click="handleConfirm"
            :disabled="loading"
          >
            <span v-if="loading" class="cyber-dialog__spinner"></span>
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
  title: string;
  showClose?: boolean;
  showFooter?: boolean;
  showConfirm?: boolean;
  showCancel?: boolean;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  closeOnOverlayClick?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void;
  (e: 'confirm'): void;
  (e: 'cancel'): void;
  (e: 'close'): void;
}>();

// 默认值
const showClose = props.showClose ?? true;
const showFooter = props.showFooter ?? true;
const showConfirm = props.showConfirm ?? true;
const showCancel = props.showCancel ?? true;
const confirmText = props.confirmText ?? 'Confirm';
const cancelText = props.cancelText ?? 'Cancel';
const closeOnOverlayClick = props.closeOnOverlayClick ?? true;

// 事件处理
const handleClose = () => {
  emit('update:modelValue', false);
  emit('close');
};

const handleConfirm = () => {
  emit('update:modelValue', false);
  emit('confirm');
};

const handleCancel = () => {
  emit('update:modelValue', false);
  emit('cancel');
};

const handleOverlayClick = () => {
  if (closeOnOverlayClick) {
    handleClose();
  }
};
</script>

<style scoped>
.cyber-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.cyber-dialog {
  background: #0a0a0a;
  border: 2px solid #00ffff;
  border-radius: 8px;
  box-shadow: 0 0 40px rgba(0, 255, 255, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1);
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  overflow: hidden;
  position: relative;
  font-family: 'Courier New', monospace;
  animation: slideIn 0.3s ease;
}

/* 弹窗头部 */
.cyber-dialog__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 2px solid #00ffff;
  background: linear-gradient(90deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1));
}

.cyber-dialog__title {
  margin: 0;
  color: #00ffff;
  font-size: 20px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.cyber-dialog__close {
  background: transparent;
  border: none;
  color: #00ffff;
  font-size: 24px;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.cyber-dialog__close:hover {
  background: rgba(0, 255, 255, 0.1);
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
  transform: rotate(90deg);
}

/* 弹窗内容 */
.cyber-dialog__content {
  padding: 24px;
  color: #fff;
  max-height: 50vh;
  overflow-y: auto;
  line-height: 1.6;
}

/* 弹窗底部 */
.cyber-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px;
  border-top: 2px solid #00ffff;
  background: linear-gradient(90deg, rgba(0, 255, 255, 0.1), rgba(255, 0, 255, 0.1));
}

/* 弹窗按钮 */
.cyber-dialog__button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Courier New', monospace;
  display: flex;
  align-items: center;
  gap: 8px;
}

.cyber-dialog__button--cancel {
  background: transparent;
  color: #00ffff;
  border: 2px solid #00ffff;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.3);  
}

.cyber-dialog__button--confirm {
  background: linear-gradient(45deg, #00ffff, #4c00ff);
  color: #000;
  box-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
}

.cyber-dialog__button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 0 25px rgba(0, 255, 255, 0.7);
}

.cyber-dialog__button:active:not(:disabled) {
  transform: translateY(0);
}

.cyber-dialog__button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 加载动画 */
.cyber-dialog__spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  border-top-color: #000;
  animation: spin 1s linear infinite;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 滚动条样式 */
.cyber-dialog__content::-webkit-scrollbar {
  width: 8px;
}

.cyber-dialog__content::-webkit-scrollbar-track {
  background: rgba(0, 255, 255, 0.1);
  border-radius: 4px;
}

.cyber-dialog__content::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #00ffff, #ff00ff);
  border-radius: 4px;
}
</style>
