<template>
  <div class="cyber-stepper">
    <div 
      v-for="(step, index) in steps" 
      :key="index" 
      class="step-item"
      :class="{
        'is-completed': currentStep > index + 1,
        'is-active': currentStep === index + 1,
        'is-pending': currentStep < index + 1
      }"
    >
      <div v-if="index < steps.length - 1" class="step-connector">
        <div class="connector-line"></div>
      </div>

      <div class="step-circle-wrapper">
        <div class="step-circle">
          <el-icon v-if="currentStep > index + 1" class="icon-check"><Check /></el-icon>
          <span v-else class="step-number">{{ index + 1 }}</span>
        </div>
        <div v-if="currentStep === index + 1" class="active-glow-anim"></div>
      </div>

      <div class="step-label">{{ step }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Check } from '@element-plus/icons-vue'

defineProps<{
  currentStep: number
}>()

// 定义步骤名称
const steps = [
  '剧本拆解',
  '形象创建',
  '剧本修改',
  '分镜设计',
  '视频生成'
]
</script>

<style scoped>
.cyber-stepper {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 10px 20px;
  position: relative;
  font-family: 'Inter', sans-serif;
}

.step-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  z-index: 1;
}

/* --- 连接线样式 --- */
/* .step-item:last-child {
  flex: 0 0 auto;
} */

.step-connector {
  position: absolute;
  top: 20px; 
  left: calc(50% + 30px);
  
  width: calc(100% - 60px);
  height: 1px;
  z-index: 0; 
}

.connector-line {
  width: 100%;
  height: 100%;
  /* 细虚线 (Dotted/Dashed)，颜色极淡 */
  border-top: 1px dashed rgba(255, 255, 255, 0.15);
  background: none; /* 移除之前的背景图实现方式，改用 border 实现虚线 */
}

/* --- 圆圈容器 & 基础样式 --- */
.step-circle-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px; /* 容器留足空间给 active 状态 */
  height: 40px;
  margin-bottom: 8px;
}

.step-circle {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 2;
  box-sizing: border-box; /* 确保边框计算在内 */
}

/* --- 状态 1: 选中/进行中 (Active) --- */
.is-active .step-circle {
  width: 32px; /* 保持与其他圆圈视觉大小一致或微调 */
  height: 32px;
  
  /* 修改：微弱线性渐变 (顶部白 -> 底部冷蓝/淡紫) */
  background: linear-gradient(180deg, #FFFFFF 0%, #E0E7FF 100%);
  
  /* 修改：柔和的青蓝色/淡紫色外发光 (Neon Glow) */
  box-shadow: 0px 0px 10px rgba(100, 200, 255, 0.5);
  
  border: none;
}

.is-active .step-number {
  color: #1F2937;
  font-weight: 700;
  font-size: 16px;
  /* 强制行高为 1，消除字体自带的上下间距干扰 */
  line-height: 1;
  /* 确保 span 也是 flex 容器，实现绝对居中 */
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%; /* 撑满父容器 */
  padding-bottom: 1px; /* 微调：视觉修正，有时候数字字体视觉重心偏上 */
}

/* 修改：Label 纯白加粗 */
.is-active .step-label {
  color: #FFFFFF;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(100, 200, 255, 0.3);
}

/* 额外的呼吸动画层 (保留以增强视觉焦点) */
.active-glow-anim {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 46px;
  height: 46px;
  background: radial-gradient(circle, rgba(100, 200, 255, 0.2) 0%, transparent 70%);
  border-radius: 50%;
  z-index: 1;
  animation: pulse 2s infinite;
}

/* --- 状态 2: 未开始 (Pending) --- */
.is-pending .step-circle {
  width: 32px;
  height: 32px;
  
  /* 修改：半透明深色背景 */
  background-color: rgb(56,63,80);
  display: flex;
  justify-content: center;
  align-items: center;
  /* 修改：极细的灰色边框 */
  /* border: 1px solid rgba(255, 255, 255, 0.2); */
}

.is-pending .step-number {
  /* 修改：暗灰色数字 */
  color: #6B7280;
  font-size: 14px;
}

.is-pending .step-label {
  /* 修改：灰色文字 */
  color: rgba(255, 255, 255, 0.3); /* 视觉上接近灰色 */
  font-weight: 400;
}

/* --- 状态 3: 已完成 (Completed) --- */
/* 保持原有逻辑：颜色较暗，表示已过去 */
.is-completed .step-circle {
  width: 32px;
  height: 32px;
  background-color: rgba(255, 255, 255, 0.15); /* 稍亮一点的背景表示已激活过 */
  border: none;
  color: rgba(255, 255, 255, 0.5);
}

.is-completed .step-label {
  color: rgba(255, 255, 255, 0.4);
  font-weight: 400;
}

/* --- 文字标签通用样式 --- */
.step-label {
  font-size: 12px;
  margin-top: 6px;
  transition: all 0.3s ease;
  white-space: nowrap;
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  pointer-events: none; /* 防止遮挡下方可能的交互 */
}

/* 呼吸动画 */
@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.3; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(0.9); opacity: 0.3; }
}
</style>