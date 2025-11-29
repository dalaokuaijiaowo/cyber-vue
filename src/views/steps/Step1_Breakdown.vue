<template>
  <div class="step1-breakdown">
    <!-- 左侧控制面板 -->
    <div class="left-panel">
      <!-- 视频比例选择 -->
      <div class="panel-section">
        <h3 class="section-title">视频比例</h3>
        <div class="video-ratio-options">
          <button
            v-for="ratio in videoRatioOptions"
            :key="ratio.value"
            :class="['ratio-option', { active: selectedRatio === ratio.value }]"
            @click="selectedRatio = ratio.value"
          >
            {{ ratio.label }}
          </button>
        </div>
      </div>

      <!-- 风格选择 -->
      <div class="panel-section">
        <h3 class="section-title">风格选择</h3>
        <div class="style-options">
          <button
            v-for="style in styleOptions"
            :key="style.value"
            :class="['style-option', { active: store.scriptStyle === style.value }]"
            @click="store.scriptStyle = style.value"
          >
            {{ style.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 右侧内容区 -->
    <div class="right-panel">
      <!-- 顶部进度条 -->
      <div class="progress-section">
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progress + '%' }"></div>
        </div>
        <div class="progress-text">步骤 1/5: 剧本拆解</div>
      </div>

      <!-- 文本框 -->
      <div class="text-input-section">
        <textarea
          class="script-textarea"
          placeholder="请输入你的视频脚本内容..."
          v-model="store.scriptRaw"
        ></textarea>
      </div>

      <!-- 底部按钮 -->
      <div class="button-section">
        <button class="script-breakdown-btn" @click="goToStep2" :disabled="!store.scriptRaw.trim()">
          剧本拆解
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'
import { computed } from 'vue'

const progress = computed(() => (store.currentStep / 5) * 100)
const store = useProjectStore()
// 视频比例选项
const selectedRatio = ref('16:9')
const videoRatioOptions = [
  { label: '16:9', value: '16:9' },
  { label: '9:16', value: '9:16' },
  { label: '1:1', value: '1:1' },
  { label: '21:9', value: '21:9' },
  { label: '4:3', value: '4:3' },
  { label: '3:4', value: '3:4' },
]

// 风格选项
// const selectedStyle = ref('realistic');
const styleOptions = [
  { label: '写实风', value: 'realistic' },
  { label: '3D风', value: '3d' },
  { label: '迪士尼', value: 'disney' },
  { label: '宫崎骏', value: 'ghibli' },
  { label: '赛博朋克', value: 'cyberpunk' },
  { label: '蒸汽波', value: 'vaporwave' },
  { label: '手绘', value: 'handdrawn' },
  { label: '像素风', value: 'pixel' },
  { label: '水彩', value: 'watercolor' },
  { label: '油画', value: 'oilpainting' },
  { label: '漫画', value: 'comic' },
  { label: '抽象', value: 'abstract' },
  { label: '黑白', value: 'blackwhite' },
  { label: '复古', value: 'vintage' },
  { label: '未来主义', value: 'futuristic' },
]

// 进度条
// const progress = ref(20);

// 脚本内容
// const scriptContent = ref('');

// 路由
const router = useRouter()

// 跳转到步骤二
const goToStep2 = () => {
  if (store.scriptRaw.trim()) {
    store.setStep(2) // 更新全局步骤状态
    router.push('/project/assets')
  }
}
</script>

<style scoped>
.step1-breakdown {
  display: flex;
  gap: 20px;
  width: 100%;
  height: calc(100% - 40px);
  padding: 20px;
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #333333 100%);
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
  overflow: hidden;
  margin: 20px 0;
}

/* 左侧控制面板 */
.left-panel {
  width: 25%;
  height: 100%;
  background: rgba(26, 26, 26, 0.9);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
  overflow-y: auto;
}

/* 右侧内容区 */
.right-panel {
  width: 75%;
  height: 100%;
  background: rgba(26, 26, 26, 0.9);
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
}

/* 面板标题 */
.panel-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #14b8a6;
  text-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
  margin-bottom: 8px;
}

/* 视频比例选项 */
.video-ratio-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.ratio-option {
  padding: 12px;
  background: rgba(59, 130, 246, 0.1);
  border: 2px solid transparent;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.ratio-option:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
}

.ratio-option.active {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(168, 85, 247, 0.2));
  border-color: #3b82f6;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

/* 风格选项 */
.style-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.style-option {
  padding: 12px;
  background: rgba(168, 85, 247, 0.1);
  border: 2px solid transparent;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.style-option:hover {
  background: rgba(20, 184, 166, 0.2);
  border-color: rgba(20, 184, 166, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 0 15px rgba(20, 184, 166, 0.3);
}

.style-option.active {
  background: linear-gradient(135deg, rgba(20, 184, 166, 0.3), rgba(13, 148, 136, 0.2));
  border-color: #14b8a6;
  box-shadow: 0 0 20px rgba(20, 184, 166, 0.5);
}

/* 进度条区域 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.progress-bar {
  height: 12px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #3b82f6, #10b981, #f59e0b);
  border-radius: 5px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 15px rgba(139, 92, 246, 0.6), 0 0 30px rgba(59, 130, 246, 0.4);
  position: relative;
  overflow: hidden;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: progressFlow 2s infinite;
}

@keyframes progressFlow {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.progress-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  font-weight: 500;
  font-weight: 500;
}

/* 文本框区域 */
.text-input-section {
  flex: 1;
  display: flex;
}

.script-textarea {
  width: 100%;
  height: calc(100% - 80px);
  padding: 20px;
  background: rgba(59, 130, 246, 0.1);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  color: #fff;
  font-size: 16px;
  font-family: 'Courier New', monospace;
  resize: none;
  transition: all 0.3s ease;
  line-height: 1.6;
  outline: none;
}

/* 底部按钮 */
.button-section {
  display: flex;
  justify-content: center;
  margin-top: 16px;
}

.script-breakdown-btn {
  width: 200px;
  height: 50px;
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
}

.script-breakdown-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 0 25px rgba(59, 130, 246, 0.8);
}

.script-breakdown-btn:disabled {
  background: rgba(59, 130, 246, 0.3);
  cursor: not-allowed;
  box-shadow: none;
}

.script-textarea:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
  background: rgba(59, 130, 246, 0.15);
}

.script-textarea::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

/* 滚动条样式 */
.left-panel::-webkit-scrollbar {
  width: 8px;
}

.left-panel::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

.left-panel::-webkit-scrollbar-thumb {
  background: rgba(59, 130, 246, 0.5);
  border-radius: 4px;
  transition: background 0.3s ease;
}

.left-panel::-webkit-scrollbar-thumb:hover {
  background: rgba(59, 130, 246, 0.8);
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .step1-breakdown {
    flex-direction: column;
    height: auto;
  }

  .left-panel,
  .right-panel {
    width: 100%;
    height: auto;
  }

  .video-ratio-options,
  .style-options {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .step1-breakdown {
    padding: 10px;
    gap: 10px;
  }

  .left-panel,
  .right-panel {
    padding: 16px;
  }

  .video-ratio-options,
  .style-options {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
