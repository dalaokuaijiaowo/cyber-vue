<template>
  <div class="cyber-input-wrapper">
    <!-- 前缀图标 -->
    <span v-if="prefixIcon" class="cyber-input__icon cyber-input__icon--prefix">{{ prefixIcon }}</span>
    
    <input
      :type="type"
      :class="[
        'cyber-input',
        { 'cyber-input--has-prefix': prefixIcon },
        { 'cyber-input--has-suffix': suffixIcon || showPasswordToggle },
        { 'cyber-input--error': error },
        { 'cyber-input--success': success },
        { 'cyber-input--disabled': disabled },
        { 'cyber-input--readonly': readonly }
      ]"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :minlength="minlength"
      @input="handleInput"
      @focus="$emit('focus')"
      @blur="$emit('blur')"
    >
    
    <!-- 密码切换按钮 -->
    <button
      v-if="showPasswordToggle"
      class="cyber-input__password-toggle"
      type="button"
      @click="togglePasswordVisibility"
      :disabled="disabled"
      aria-label="Toggle password visibility"
    >
      {{ passwordVisible ? '👁️' : '👁️‍🗨️' }}
    </button>
    
    <!-- 后缀图标 -->
    <span v-else-if="suffixIcon" class="cyber-input__icon cyber-input__icon--suffix">{{ suffixIcon }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  modelValue: string | number;
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url';
  placeholder?: string;
  prefixIcon?: string;
  suffixIcon?: string;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  maxlength?: number;
  minlength?: number;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void;
  (e: 'focus'): void;
  (e: 'blur'): void;
}>();

// 密码可见性切换
const passwordVisible = ref(false);
const showPasswordToggle = computed(() => props.type === 'password');
const actualType = computed(() => {
  if (props.type === 'password' && passwordVisible.value) {
    return 'text';
  }
  return props.type || 'text';
});

// 输入处理
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value);
};

// 切换密码可见性
const togglePasswordVisibility = () => {
  passwordVisible.value = !passwordVisible.value;
};
</script>

<style scoped>
.cyber-input-wrapper {
  position: relative;
  display: inline-block;
  width: 100%;
}

/* 输入框基础样式 */
.cyber-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  font-family: 'Courier New', monospace;
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.9), rgba(20, 15, 35, 0.8));
  border: 2px solid transparent;
  border-radius: 4px;
  color: #fff;
  transition: all 0.3s ease;
  outline: none;
  box-shadow: 
    0 0 10px rgba(168, 85, 247, 0.2),
    inset 0 0 20px rgba(255, 255, 255, 0.05);
  position: relative;
  overflow: hidden;
}

/* 输入框背景渐变效果 */
.cyber-input::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 1;
}

/* 输入框状态 */
.cyber-input:focus {
  border-color: transparent;
  box-shadow: 
    0 0 20px rgba(168, 85, 247, 0.6),
    0 0 40px rgba(236, 72, 153, 0.3),
    inset 0 0 10px rgba(168, 85, 247, 0.1);
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.95), rgba(20, 15, 35, 0.9));
}

.cyber-input:focus::before {
  opacity: 1;
  animation: scanLine 1s linear infinite;
}

.cyber-input--error {
  border-color: transparent;
  box-shadow: 
    0 0 15px rgba(236, 72, 153, 0.4),
    0 0 30px rgba(236, 72, 153, 0.2),
    inset 0 0 10px rgba(236, 72, 153, 0.1);
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.9), rgba(20, 15, 35, 0.8));
}

.cyber-input--success {
  border-color: transparent;
  box-shadow: 
    0 0 15px rgba(16, 185, 129, 0.4),
    0 0 30px rgba(16, 185, 129, 0.2),
    inset 0 0 10px rgba(16, 185, 129, 0.1);
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.9), rgba(20, 15, 35, 0.8));
}

.cyber-input--disabled,
.cyber-input--readonly {
  opacity: 0.6;
  cursor: not-allowed;
  background: linear-gradient(135deg, rgba(13, 11, 26, 0.95), rgba(20, 15, 35, 0.9));
}

.cyber-input--readonly {
  cursor: default;
}

/* 输入框占位符 */
.cyber-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

/* 图标样式 */
.cyber-input__icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #a855f7;
  font-size: 1.2em;
  pointer-events: none;
  transition: all 0.3s ease;
  z-index: 2;
  text-shadow: 0 0 10px rgba(168, 85, 247, 0.8);
}

.cyber-input__icon--prefix {
  left: 16px;
}

.cyber-input__icon--suffix {
  right: 16px;
}

/* 输入框聚焦时的图标效果 */
.cyber-input:focus ~ .cyber-input__icon {
  color: #ec4899;
  text-shadow: 
    0 0 15px rgba(236, 72, 153, 0.8),
    0 0 30px rgba(236, 72, 153, 0.5);
  animation: glitchIcon 2s infinite;
}

/* 前缀和后缀间距 */
.cyber-input--has-prefix {
  padding-left: 44px;
}

.cyber-input--has-suffix {
  padding-right: 44px;
}

/* 密码切换按钮 */
.cyber-input__password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #a855f7;
  font-size: 1.2em;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  text-shadow: 0 0 10px rgba(168, 85, 247, 0.8);
}

.cyber-input__password-toggle:hover:not(:disabled) {
  background: rgba(168, 85, 247, 0.1);
  box-shadow: 
    0 0 15px rgba(168, 85, 247, 0.5),
    0 0 30px rgba(236, 72, 153, 0.3);
  transform: translateY(-50%) scale(1.1);
  color: #ec4899;
  text-shadow: 
    0 0 15px rgba(236, 72, 153, 0.8),
    0 0 30px rgba(236, 72, 153, 0.5);
  animation: glitchIcon 2s infinite;
}

.cyber-input__password-toggle:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* 霓虹发光边框效果 */
.cyber-input-wrapper::after {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #a855f7, #ec4899, #a855f7, #ec4899);
  background-size: 200% 200%;
  z-index: -1;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.3s ease;
  animation: gradientShift 2s ease-in-out infinite;
}

.cyber-input:focus ~ .cyber-input-wrapper::after,
.cyber-input-wrapper:hover::after {
  opacity: 1;
}

/* 动画效果 */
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

@keyframes glitchIcon {
  0%, 100% {
    transform: translateY(-50%) none;
    filter: drop-shadow(0 0 15px rgba(236, 72, 153, 0.8));
  }
  10%, 15% {
    transform: translateY(-50%) translateX(-5px);
    filter: drop-shadow(0 0 15px rgba(255, 255, 0, 0.8));
  }
  30%, 35% {
    transform: translateY(-50%) translateX(5px);
    filter: drop-shadow(0 0 15px rgba(255, 0, 255, 0.8));
  }
  50%, 55% {
    transform: translateY(-50%) translateY(-5px);
    filter: drop-shadow(0 0 15px rgba(0, 255, 255, 0.8));
  }
  70%, 75% {
    transform: translateY(-50%) translateY(5px);
    filter: drop-shadow(0 0 15px rgba(0, 255, 0, 0.8));
  }
  90%, 95% {
    transform: translateY(-50%) translateX(-5px) translateY(-5px);
    filter: drop-shadow(0 0 15px rgba(255, 0, 0, 0.8));
  }
}

/* 故障文本效果 */
@keyframes glitchText {
  0%, 100% {
    transform: none;
    color: #ec4899;
  }
  9%, 14% {
    transform: translateX(-2px);
    color: #a855f7;
  }
  19%, 24% {
    transform: translateX(2px);
    color: #ec4899;
  }
  29%, 34% {
    transform: translateY(-2px);
    color: #a855f7;
  }
  39%, 44% {
    transform: translateY(2px);
    color: #ec4899;
  }
  49%, 54% {
    transform: translateX(-2px) translateY(-2px);
    color: #ffd700;
  }
  59%, 64% {
    transform: translateX(2px) translateY(2px);
    color: #ec4899;
  }
  69%, 74% {
    transform: translateX(-2px) translateY(2px);
    color: #a855f7;
  }
  79%, 84% {
    transform: translateX(2px) translateY(-2px);
    color: #ec4899;
  }
  89%, 94% {
    transform: translateX(-2px);
    color: #ff0055;
  }
}
</style>