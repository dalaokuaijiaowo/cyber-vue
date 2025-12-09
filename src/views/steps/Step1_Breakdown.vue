<template>
  <div class="step1-breakdown">
    <aside class="left-panel">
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
    </aside>

    <main class="right-panel">
      
      <div class="panel-header">
        <StepIndicator :current-step="1" />
      </div>

      <div class="panel-body">
        <el-input
          v-model="store.scriptRaw"
          type="textarea"
          placeholder="输入您想生成的视频内容
例如:温暖阳光下的实景摄影，两个笑容灿烂的小朋友在翠绿草坪上享受野餐，他们身穿色彩鲜艳的夏季服装，一个穿着条纹T恤，另一个则是碎花连衣裙、展现出童真的活泼与快乐、孩子们正围坐在铺开的格子野餐布旁，面前摆放着装满三明治、水果和果汁的篮子。背景是一片广阔的公园景色，远处有嬉戏的儿童和悠闲散步的家庭，营造出轻松愉快的周未氛围，采用自然光拍摄，捕捉到孩子们纯真无那的笑容和互动瞬间，展现出家庭温馨与友情的美好。中景，略微俯视的角度，以展现整个野餐场景。"
          class="script-textarea"
          resize="none"
        />
      </div>

      <div class="panel-footer">
        <el-button
          type="primary"
          :disabled="!store.scriptRaw.trim()"
          @click="goToStep2"
          :size="'large'"
          round
          class="w-48"
        >
          <el-icon class="mr-2"><ArrowRight /></el-icon>
          剧本拆解
        </el-button>
      </div>

    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'
// import { computed } from 'vue'
import { VideoCamera, Brush, ArrowRight } from '@element-plus/icons-vue'
import StepIndicator from '../../components/ui/StepIndicator.vue'

// const progress = computed(() => (store.currentStep / 5) * 100)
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
/* 全局容器：保持深色底板 */
.step1-breakdown {
  background-color: transparent; /* 底板颜色 */
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row; /* 左右布局 */
  gap: 24px; /* 卡片间距 */
  padding: 24px 0;
  box-sizing: border-box;
  align-items: stretch;

  border-radius: 0;
  border: none;
  box-shadow: none;
}

/* --- B区：左侧配置面板 (独立盒子) --- */
.left-panel {
  /* 宽度调整：约 1/5，建议使用固定最小宽度防止内容挤压，或 flex-basis */
  flex: 0 0 280px; 
  /* height: 100%; */
  
  /* 样式重构：独立的深色卡片 */
  background-color: rgb(28, 33, 45); /* 用户指定颜色 #1c212d */
  border-radius: 16px; /* 圆角 */
  padding: 20px;       /* 内边距 */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2); /* 增加立体感 */
  
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

/* --- C区：右侧工作台面板 (核心卡片) --- */
.right-panel {
  /* 宽度调整：占据剩余所有空间 */
  flex: 1;
  /* height: 100%; */
  
  /* 样式重构：与左侧一致的深色卡片 */
  background-color: rgb(28, 33, 45); /* 颜色 #1c212d */
  border-radius: 16px;
  padding: 16px; /* 内边距 */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-sizing: border-box;
}

/* C区内部结构 */
.panel-header { 
  flex: 0 0 auto; 
  width: 100%; 
}
.panel-body { 
  flex: 1;
  display: flex;
  flex-direction: column; 
  min-height: 0; 
}
.panel-footer { 
  flex: 0 0 auto;
  display: flex; 
  justify-content: center; 
  padding-top: 16px; 
}

/* 文本域样式微调，适配新背景 */
.script-textarea {
  flex: 1;
  height: 100%;
}

/* 输入框样式微调 */
:deep(.script-textarea .el-textarea__inner) {
  height: 100%;
  /* 背景色加深：使用比卡片色 rgb(28,33,45) 更黑的颜色，例如纯黑带透度或 #0f1219 */
  background-color: rgb(40, 47, 63) !important;
  /* border: 1px solid rgba(255, 255, 255, 0.08); */
  border: none !important; 
  border-radius: 12px; /* 更加圆润 */
  
  color: #e2e8f0;
  font-family: 'Courier New', monospace;
  font-size: 15px; /* 稍微加大字号 */
  line-height: 1.6;
  padding: 20px; /* 更舒适的输入间距 */
  resize: none;
  box-shadow: none !important;
}

/* 聚焦时的光效 */
/* :deep(.script-textarea .el-textarea__inner:focus) {
  background-color: rgba(0, 0, 0, 0.4);
  border-color: #3b82f6;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.4), 0 0 0 1px #3b82f6;
} */

/* 标题样式统一 */
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #94a3b8; /* 稍淡一点的标题色 */
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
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
