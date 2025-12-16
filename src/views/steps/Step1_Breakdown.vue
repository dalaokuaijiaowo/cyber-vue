<template>
  <div class="step1-breakdown">
    <aside class="left-panel">
      <div class="section-title mb-4">
        视频比例
      </div>
      <div class="ratio-grid mb-6">
        <button
          v-for="ratio in videoRatioOptions"
          :key="ratio.value"
          class="ratio-item"
          :class="{ 'selected': selectedRatio === ratio.value }"
          @click="selectedRatio = ratio.value"
        >
          <div class="ratio-icon" :style="getIconStyle(ratio.value)"></div>
          {{ ratio.label }}
        </button>
      </div>

      <div class="section-title mb-4">
        风格选择
      </div>
      <div class="style-grid">
        <div
          v-for="style in styleOptions"
          :key="style.value"
          class="style-item"
          :class="{ 'selected': store.scriptStyle === style.value }"
          @click="store.scriptStyle = style.value"
        >
          <div class="style-img-box">
            <img 
              :src="getStyleImage(style.value)" 
              :alt="style.label" 
              class="style-img"
              loading="lazy"
            >
          </div>
          <div class="style-label">{{ style.label }}</div>
        </div>
      </div>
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
          @click="goToStep2"
          :size="'large'"
          class="breakdown-btn"
        >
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
// import { VideoCamera, Brush } from '@element-plus/icons-vue'
import StepIndicator from '../../components/ui/StepIndicator.vue'

// const progress = computed(() => (store.currentStep / 5) * 100)
const store = useProjectStore()
// 视频比例选项
const selectedRatio = ref('16:9')
const videoRatioOptions = [
  { label: '16:9', value: '16:9' }, // 第一行
  { label: '9:16', value: '9:16' },
  { label: '1:1', value: '1:1' },
  { label: '4:3', value: '4:3' },   // 第二行
  { label: '3:4', value: '3:4' },
]

const getIconStyle = (ratio: string) => {
  const sizeMap: Record<string, { width: string; height: string }> = {
    '16:9': { width: '16px', height: '9px' },
    '9:16': { width: '9px', height: '16px' },
    '1:1':  { width: '12px', height: '12px' },
    '4:3':  { width: '14px', height: '10px' }, // 约等于 1.33，微调以适配视觉
    '3:4':  { width: '10px', height: '14px' },
  }
  return sizeMap[ratio] || { width: '12px', height: '12px' }
}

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
const getStyleImage = (name: string) => {
  // 注意：这里假设你的 assets 目录在 src/assets，且当前文件在 src/views/project/ 目录下
  // ../../assets/img/ 对应的是回到 src 根目录再进入 assets/img
  return new URL(`../../assets/img/${name}.png`, import.meta.url).href
}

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
  gap: 12px; /* 卡片间距 */
  padding: 8px 10px 10px 0;
  margin: 0;
  box-sizing: border-box;
  align-items: stretch;

  border-radius: 0;
  border: none;
  box-shadow: none;
}

/* --- B区：左侧配置面板 (独立盒子) --- */
.left-panel {
  /* 宽度调整：约 1/5，建议使用固定最小宽度防止内容挤压，或 flex-basis */
  flex: 0 0 320px;
  /* height: 100%; */

  /* 独立的深色卡片 */
  background-color: rgb(28, 33, 45); /* 用户指定颜色 #1c212d */
  border-radius: 16px; /* 圆角 */
  padding: 24px 10px;       /* 内边距 */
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

  /* 深色卡片 */
  background-color: rgb(28, 33, 45); /* 颜色 #1c212d */
  border-radius: 16px;
  padding: 16px 12px 16px 16px;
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
  transform: scale(0.85);       /* 整体缩小至 85% */
  transform-origin: center top; /* 保持居中并置顶 */
  margin-bottom: -10px;         /* 抵消缩放后下方产生的多余空白，拉近与输入框距离 */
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
  padding-top: 0;
}

.breakdown-btn {
  /* 2. 形状与尺寸 */
  width: 240px !important;
  height: 48px !important;
  border-radius: 12px !important; /* 圆角 */
  border: none !important;

  /* 1. 颜色与渐变 (始终保持 青 -> 紫/粉) */
  /* 无论逻辑上是否可行，视觉上永远是这个渐变 */
  background: linear-gradient(90deg, #22d3ee 0%, #c026d3 100%) !important;

  /* 3. 文字排印 */
  font-size: 16px !important;
  font-weight: 700 !important;
  color: #FFFFFF !important;
  letter-spacing: 1px;

  /* 强制覆盖可能的默认状态 */
  opacity: 1 !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
}

/* 悬停效果：始终有效 */
.breakdown-btn:hover {
  opacity: 0.9 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(192, 38, 211, 0.4);
}

/* 点击反馈 */
.breakdown-btn:active {
  transform: translateY(0);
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
  border: none;
  border-radius: 12px !important;

  color: #e2e8f0;
  font-family: 'Courier New', monospace;
  font-size: 13px; /* 稍微加大字号 */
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
  font-size: 12px;
  font-weight: 600;
  color:rgb(199,205,213);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px !important;
  padding-left: 4px;
}

/* 面板标题 */
/* .section-title {
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 8px;
} */

/* 文本框区域 */
.text-input-section {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.script-textarea {
  font-family: 'Courier New', monospace;
  line-height: 1.6;
  /* background-color: #292f3f; */
  border: none;
}

/* 自定义按钮样式 */
:deep(.el-button--primary) {
  border: none;
}

/* 风格选择卡片样式 */
.ratio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 28px;
}

/* 让第4个和第5个元素（第二行的两个）占据合适的宽度，或者直接左对齐 */
/* 如果你想让第二行的两个按钮宽度和第一行一样，不需要额外 CSS */
/* 如果你想让第二行两个按钮平分总宽度，可以用 grid-column 技巧，但通常 3列网格下直接排列视觉最整齐 */

.ratio-item {
  height: 36px;
  border-radius: 12px;

  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  font-weight: 600;

  /* 修改：背景色改为 rgb(40, 47, 63)，与 C 区输入框一致 */
  background-color: rgb(40, 47, 63);
  border: 1px solid transparent; /* 预留边框位 */
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.ratio-item:hover {
  background-color: rgb(50, 57, 73); /* 悬停微亮 */
}

.ratio-icon {
  border: 1.5px solid currentColor; /* 使用当前文字颜色 (currentColor) */
  border-radius: 1px; /* 极小的圆角，保持矩形感但不过于尖锐 */
  margin-right: 8px;  /* 图标与文字的间距 */
  box-sizing: border-box;
  opacity: 0.8; /* 稍微降低透明度，让文字更突出 */
}

/* 选中状态 */
.ratio-item.selected {
  color: #ffffff;
  border: 2px solid transparent;
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  /* 修改：渐变底色同步为 rgb(40, 47, 63) */
  background-image: linear-gradient(rgb(40, 47, 63), rgb(40, 47, 63)), linear-gradient(90deg, #22d3ee, #c026d3);
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.15);
}


/* === 2. 风格选择 (Style Selection) - 整体卡片式宫格 === */
.style-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px 12px;
}

/* 核心修改：style-item 现在是整个卡片的容器 */
.style-item {
  /* 1. 布局模式：垂直堆叠 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;

  /* 2. 容器外观：背景色与 C 区输入框一致 */
  background-color: rgb(40, 47, 63);
  border-radius: 12px; /* 外框大圆角 */

  /* 3. 内边距！ */
  padding: 3px;

  /* 边框预留 */
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

/* 悬停效果：整体微亮或微浮起 */
.style-item:hover {
  background-color: rgb(50, 57, 73);
  transform: translateY(-2px);
}

/* --- 选中状态 (Selected) --- */
.style-item.selected {
  /* 渐变边框黑科技 */
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  /* 双层背景：内层深色，外层渐变 */
  background-image: linear-gradient(rgb(40, 47, 63), rgb(40, 47, 63)), linear-gradient(90deg, #22d3ee, #c026d3);

  box-shadow: 0 0 15px rgba(34, 211, 238, 0.15);
}

/* --- 图片区域 --- */
.style-img-box {
  width: 100%;
  /* 保持 4:3 比例，视觉重心 */
  aspect-ratio: 4 / 3;

  /* 内图圆角：稍小于外框，看起来更协调 */
  border-radius: 8px;
  overflow: hidden;

  background-color: #1d212d; /* 图片加载前的占位色 */
}

.style-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

/* 悬停时图片微放大 */
.style-item:hover .style-img {
  transform: scale(1.1);
}

/* --- 文字区域 --- */
.style-label {
  /* 布局调整：文字在 padding 内部 */
  margin-top: 8px;   /* 图文间距 */
  margin-bottom: 2px; /* 底部留白 */

  font-size: 12px;
  color: #94a3b8; /* 默认灰 */
  font-weight: 500;
  text-align: center;
  line-height: 1.2;
  transition: color 0.3s ease;
}

/* 选中状态文字高亮 */
.style-item.selected .style-label {
  color: #ffffff;
  font-weight: 700;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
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
