<template>
  <div class="step1-breakdown">
    <!-- 顶部进度条 - 直接放在页面中 -->
    <el-card class="progress-section" shadow="never" :body-style="{ padding: '10px 0', backgroundColor: '#1d212d', border: 'none' }">
      <el-progress
        :percentage="progress"
        :stroke-width="10"
        :format="() => '步骤 1/5: 剧本拆解'"
        :color="['#88a2b9', '#6d8da6', '#557a95']"
      />
    </el-card>
    <el-container class="main-container">
      <!-- 左侧控制面板 -->
      <el-aside width="25%" class="left-panel">
        <!-- 视频比例选择 -->
        <div class="section-title mb-4">
          <el-icon><VideoCamera /></el-icon>
          视频比例
        </div>
        <el-row :gutter="10" class="mb-6">
          <el-col :span="12" v-for="ratio in videoRatioOptions" :key="ratio.value">
            <el-button
              type="primary"
              :plain="selectedRatio !== ratio.value"
              :round="true"
              @click="selectedRatio = ratio.value"
              class="w-full"
              :size="'large'"
            >
              {{ ratio.label }}
            </el-button>
          </el-col>
        </el-row>

        <!-- 风格选择 -->
        <div class="section-title mb-4">
          <el-icon><Brush /></el-icon>
          风格选择
        </div>
        <el-row :gutter="10">
          <el-col :span="8" v-for="style in styleOptions" :key="style.value">
            <div
              @click="store.scriptStyle = style.value"
              class="style-card"
              :class="{ 'selected': store.scriptStyle === style.value }"
            >
              <div class="style-image">
                <img src="@/assets/img/1.png" alt="风格图片" class="w-full h-full object-cover">
              </div>
              <div class="style-label">{{ style.label }}</div>
            </div>
          </el-col>
        </el-row>
      </el-aside>

      <!-- 右侧内容区 -->
      <el-main class="right-panel">

      <!-- 文本框 -->
      <div class="section-title mb-4">
        <el-icon><Document /></el-icon>
        视频脚本
      </div>
      <el-input
        v-model="store.scriptRaw"
        type="textarea"
        :rows="15"
        placeholder="请输入你的视频脚本内容..."
        class="script-textarea"
        resize="none"
        style="flex: 1;"
      />

      <!-- 底部按钮 -->
      <div class="button-section">
        <el-button
          type="primary"
          :disabled="!store.scriptRaw.trim()"
          @click="goToStep2"
          :size="'large'"
          round
          class="w-48"
        >
          <el-icon><ArrowRight /></el-icon>
          剧本拆解
        </el-button>
      </div>
    </el-main>
    </el-container>
</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'
import { computed } from 'vue'
import { VideoCamera, Brush, Document, ArrowRight } from '@element-plus/icons-vue'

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
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #333333 100%);
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(136, 162, 185, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  border: none;
}

/* 主容器 */
.main-container {
  flex: 1;
  overflow: hidden;
}

/* 进度条区域 */
.progress-section {
  width: 100%;
  margin: 0;
  border-radius: 0;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

/* 左侧控制面板 */
.left-panel {
  background: #1d212d;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-shadow: 0 0 20px rgba(136, 162, 185, 0.1);
  overflow-y: auto;
  border: none;
}

/* 右侧内容区 */
.right-panel {
  background: #1d212d;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 0 20px rgba(136, 162, 185, 0.1);
  border: none;
}

/* 面板标题 */
.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 文本框区域 */
.text-input-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.script-textarea {
  font-family: 'Courier New', monospace;
  line-height: 1.6;
  background-color: #292f3f;
  border: none;
}

/* 自定义按钮样式 */
:deep(.el-button--primary) {
  border: none;
}

/* 风格选择卡片样式 */
.style-card {
  cursor: pointer;
  border-radius: 6px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  background-color: rgba(34, 34, 34, 0.8);
  margin-bottom: 8px;
}

.style-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.style-card.selected {
  border-color: #409eff;
  box-shadow: 0 0 8px rgba(64, 158, 255, 0.5);
}

.style-image {
  width: 100%;
  height: 60px;
  overflow: hidden;
  border-bottom: 1px solid transparent;
}

.style-label {
  text-align: center;
  padding: 6px;
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
  background-color: rgba(34, 34, 34, 0.9);
}

/* 未选中状态的按钮样式 */
:deep(.el-button--primary.is-plain) {
  background-color: #292f3f;
  border: none;
  color: #c9d1d9;
}

/* 选中状态的按钮样式（保持不变） */
:deep(.el-button--primary:not(.is-plain)) {
  border: none;
}

/* 底部按钮 */
.button-section {
  display: flex;
  justify-content: center;
  margin-top: 16px;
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
  background: rgba(136, 162, 185, 0.5);
  border-radius: 4px;
  transition: background 0.3s ease;
}

.left-panel::-webkit-scrollbar-thumb:hover {
  background: rgba(136, 162, 185, 0.8);
  box-shadow: 0 0 10px rgba(136, 162, 185, 0.8);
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
}
</style>
