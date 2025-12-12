<template>
  <div class="step2-assets step-layout">

    <main class="right-panel">
      <div class="panel-header">
         <StepIndicator :current-step="2" />
      </div>

      <div class="panel-body custom-scroll">
        <div class="title-section text-center mb-12">
          <h2 class="text-3xl font-bold text-white">请设置你的角色场景</h2>
        </div>

        <div class="cards-container">
          
          <div
            v-for="asset in store.assets"
            :key="asset.id"
            class="asset-card"
          >
            <div class="asset-image-box">
              <img :src="asset.image" class="asset-bg-img" alt="preview" />
            </div>
            
            <div class="asset-info-below">
              <div class="asset-name-row">{{ asset.name }}</div>
              
              <template v-if="asset.type === 'character'">
                <div class="asset-meta-row" :style="{ color: getGenderColor(asset.gender) }">
                  <el-icon><component :is="getGenderIcon(asset.gender)" /></el-icon>
                  <span class="ml-1">{{ asset.gender === 'male' ? '男' : (asset.gender === 'female' ? '女' : '未知') }}</span>
                </div>
                
                <div class="asset-meta-row voice-text">
                  <el-icon><Microphone /></el-icon>
                  <span class="ml-1">{{ asset.voice || '未设置配音' }}</span>
                </div>
              </template>
              
              </div>
          </div>

          <div
            v-for="(card, index) in actionCards"
            :key="'action-' + index"
            class="operation-card"
            @click="card.action"
          >
            <div class="card-icon">
              <el-icon><component :is="card.icon" /></el-icon>
            </div>
            <span class="card-label">{{ card.label }}</span>
          </div>

        </div>
      </div>

      <div class="panel-footer">
        <el-button 
          type="primary" 
          plain 
          @click="goToStep1"
          class="prev-step-btn"
        >
          上一步
        </el-button>
        
        <el-button 
          type="primary" 
          @click="goToStep3" 
          :disabled="!canGoToNextStep"
          class="breakdown-btn"
        >
          下一步
        </el-button>
      </div>
    </main>

    <el-dialog
        v-model="showAddCharacterModal"
        title="新增角色"
        width="65%" 
        :close-on-click-modal="false"
        class="asset-management-dialog"
        append-to-body
      >
        <div class="modal-layout">
          <div class="config-panel">
            <h4 class="section-title">角色预览</h4>
            
            <div class="preview-card character-ratio">
              <img
                v-if="selectedImage"
                :src="selectedImage"
                class="preview-img"
                alt="角色预览"
              />
              <div v-else class="empty-preview">
                <div class="text-center">
                  <el-icon class="text-3xl mb-2"><User /></el-icon>
                  <div>请在右侧选择图片</div>
                </div>
              </div>
            </div>

            <div class="form-section custom-scroll">
              <div class="form-group">
                <label>角色名称</label>
                <el-input
                  v-model="newCharacter.name"
                  placeholder="请输入角色名称"
                  maxlength="10"
                  show-word-limit
                  size="large"
                ></el-input>
              </div>

              <div class="form-group">
                <label>性别</label>
                <el-select v-model="newCharacter.gender" placeholder="请选择性别" size="large">
                  <el-option value="male" label="男"></el-option>
                  <el-option value="female" label="女"></el-option>
                  <el-option value="unknown" label="其他"></el-option>
                </el-select>
              </div>

              <div class="form-group">
                <label>配音</label>
                <el-select v-model="newCharacter.voice" placeholder="请选择配音" size="large">
                  <el-option value="青年男声" label="青年男声"></el-option>
                  <el-option value="青年女声" label="青年女声"></el-option>
                  <el-option value="童声" label="童声"></el-option>
                </el-select>
              </div>
            </div>
          </div>

          <div class="library-panel custom-scroll">
            <h4 class="section-title">选择形象</h4>
            
            <input
              type="file"
              multiple
              accept="image/*"
              class="hidden"
              ref="imageInput"
              @change="handleImageUpload"
            />

            <div class="assets-grid">
              <div class="grid-item char-item upload-card" @click="handleUploadClick">
                <el-icon class="upload-icon"><Plus /></el-icon>
                <span class="upload-text">上传图片</span>
              </div>

              <div
                v-for="(image, index) in uploadedImages"
                :key="index"
                class="grid-item char-item image-card"
                :class="{ 'is-selected': selectedImage === image }"
                @click="selectedImage = image"
              >
                <img :src="image" loading="lazy" />
              </div>
            </div>
          </div>
        </div>

        <template #footer>
          <div class="flex justify-end gap-3">
            <el-button @click="showAddCharacterModal = false" plain>取消</el-button>
            <el-button 
              type="primary" 
              class="px-8"
              @click="saveCharacter" 
              :disabled="!newCharacter.name || !newCharacter.gender || !selectedImage"
            >
              保存角色
            </el-button>
          </div>
        </template>
    </el-dialog>

    <el-dialog
        v-model="showAddSceneModal"
        title="新增场景"
        width="65%"
        :close-on-click-modal="false"
        class="asset-management-dialog"
        append-to-body
      >
        <div class="modal-layout">
          <div class="config-panel">
            <h4 class="section-title">场景预览</h4>
            
            <div class="preview-card scene-ratio">
              <img
                v-if="selectedSceneImage"
                :src="selectedSceneImage"
                class="preview-img"
                alt="场景预览"
              />
              <div v-else class="empty-preview">
                <div class="text-center">
                  <el-icon class="text-3xl mb-2"><Picture /></el-icon>
                  <div>请在右侧选择场景</div>
                </div>
              </div>
            </div>

            <div class="form-section mt-4">
              <div class="form-group">
                <label>场景名称</label>
                <el-input
                  v-model="newScene.name"
                  placeholder="例如：赛博朋克街道"
                  maxlength="10"
                  show-word-limit
                  size="large"
                ></el-input>
              </div>
            </div>
          </div>

          <div class="library-panel custom-scroll">
            <h4 class="section-title">选择场景图</h4>
            
            <input
              type="file"
              multiple
              accept="image/*"
              class="hidden"
              ref="sceneImageInput"
              @change="handleSceneImageUpload"
            />

            <div class="assets-grid">
              <div class="grid-item scene-item upload-card" @click="handleSceneUploadClick">
                <el-icon class="upload-icon"><Plus /></el-icon>
                <span class="upload-text">上传场景</span>
              </div>

              <div
                v-for="(image, index) in uploadedSceneImages"
                :key="index"
                class="grid-item scene-item image-card"
                :class="{ 'is-selected': selectedSceneImage === image }"
                @click="selectedSceneImage = image"
              >
                <img :src="image" loading="lazy" />
              </div>
            </div>
          </div>
        </div>

        <template #footer>
          <div class="flex justify-end gap-3">
            <el-button @click="showAddSceneModal = false" plain>取消</el-button>
            <el-button 
              type="primary" 
              class="px-8"
              @click="saveScene" 
              :disabled="!newScene.name || !selectedSceneImage"
            >
              保存场景
            </el-button>
          </div>
        </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'

import StepIndicator from '../../components/ui/StepIndicator.vue'
import { User, Picture, Male, Female, Microphone, Plus } from '@element-plus/icons-vue'

const store = useProjectStore()
// const progress = computed(() => (store.currentStep / 5) * 100)

const actionCards = [
  {
    label: '新增角色',
    icon: User,
    action: () => { showAddCharacterModal.value = true }
  },
  {
    label: '新增场景',
    icon: Picture,
    action: () => { showAddSceneModal.value = true }
  }
]

const getGenderIcon = (gender?: string) => {
  if (gender === 'male') return Male
  if (gender === 'female') return Female
  return User
}

const getGenderColor = (gender?: string) => {
  if (gender === 'male') return '#3b82f6' 
  if (gender === 'female') return '#ec4899'
  return '#94a3b8'
}
// 角色数据类型
interface Character {
  name: string
  gender: string
  voice: string
  image: string
}

// 场景数据类型
interface Scene {
  name: string
  image: string
}

// 状态管理
const showAddCharacterModal = ref(false)
const showAddSceneModal = ref(false)
const uploadedImages = ref<string[]>([])
const selectedImage = ref<string>('')
// const characters = ref<Character[]>([]);
const uploadedSceneImages = ref<string[]>([])
const selectedSceneImage = ref<string>('')
// const scenes = ref<Scene[]>([]);
const characters = computed(() => store.assets.filter((asset) => asset.type === 'character'))
// const scenes = computed(() => store.assets.filter((asset) => asset.type === 'scene'))
// // 新角色数据
const newCharacter = ref<Character>({
  name: '',
  gender: '',
  voice: '',
  image: '',
})

// 新场景数据
const newScene = ref<Scene>({
  name: '',
  image: '',
})

// 图片输入ref
const imageInput = ref<HTMLInputElement | null>(null)
const sceneImageInput = ref<HTMLInputElement | null>(null)

// 路由实例
const router = useRouter()

// 是否可以进入下一步的计算属性
const canGoToNextStep = computed(() => {
  return characters.value.length > 0
})

// 跳转到第一步
const goToStep1 = () => {
  store.setStep(1)
  router.push('/project/breakdown')
}

// 跳转到第三步
const goToStep3 = () => {
  store.setStep(3)
  router.push('/project/edit')
}

// 处理角色上传点击
const handleUploadClick = () => {
  if (imageInput.value) {
    imageInput.value.click()
  }
}

// 处理场景上传点击
const handleSceneUploadClick = () => {
  if (sceneImageInput.value) {
    sceneImageInput.value.click()
  }
}

// 角色图片上传处理
const handleImageUpload = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files) {
    for (let i = 0; i < input.files.length; i++) {
      const file = input.files[i]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          uploadedImages.value.push(e.target?.result as string)
        }
        reader.readAsDataURL(file)
      }
    }
  }
}

// 场景图片上传处理
const handleSceneImageUpload = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files) {
    for (let i = 0; i < input.files.length; i++) {
      const file = input.files[i]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          uploadedSceneImages.value.push(e.target?.result as string)
        }
        reader.readAsDataURL(file)
      }
    }
  }
}

// 保存角色
const saveCharacter = () => {
  if (
    newCharacter.value.name &&
    newCharacter.value.gender &&
    newCharacter.value.voice &&
    selectedImage.value
  ) {
    // 将新角色添加到全局状态
    store.createAsset({
      type: 'character',
      name: newCharacter.value.name,
      gender: newCharacter.value.gender as 'male' | 'female' | 'unknown',
      voice: newCharacter.value.voice,
      image: selectedImage.value,
    })

    // 重置表单
    newCharacter.value = {
      name: '',
      gender: '',
      voice: '',
      image: '',
    }
    selectedImage.value = ''

    // 关闭弹窗
    showAddCharacterModal.value = false
  }
}

// 保存场景
const saveScene = () => {
  if (newScene.value.name && selectedSceneImage.value) {
    store.createAsset({
      type: 'scene',
      name: newScene.value.name,
      image: selectedSceneImage.value,
    })

    // 重置表单
    newScene.value = {
      name: '',
      image: '',
    }
    selectedSceneImage.value = ''

    // 关闭弹窗
    showAddSceneModal.value = false
  }
}
</script>

<style scoped>
/* 1. 布局框架 - 左右双栏 */
.step-layout {
  width: calc(100% + 20px);
  height: calc(100vh - 40px);
  display: flex;
  flex-direction: row;
  /* gap: 12px; */
  padding: 4px 0;
  margin-right: -20px;
  box-sizing: border-box;
  align-items: stretch;
  overflow: hidden; /* 强制内部滚动，防止撑开页面 */
}
/* Area B: 右侧内容区 */
.right-panel {
  flex: 1;
  background-color: rgb(28, 33, 45);
  border-radius: 16px;
  padding: 16px 12px 16px 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden; /* 防止双滚动条 */
  min-height: 0;    /* 允许 flex 容器收缩，激活内部滚动 */
  position: relative; /* 确保子元素的定位基准 */
}

/* Panel Header: 放置进度条 */
.panel-header {
  flex: 0 0 auto; /* [新增] 防止头部被挤压 */
  width: 100%;
  transform: scale(0.85);
  transform-origin: center top;
  margin-bottom: -10px;
  z-index: 10;
}

/* Panel Body: 内容滚动区 */
.panel-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  padding-bottom: 100px; 
  min-height: 0;
  scroll-behavior: smooth;
}

/* Panel Footer: 按钮区 */
.panel-footer {
  position: absolute; 
  bottom: 0;
  left: 0;
  width: 100%; /* 强制占满容器宽度 */
  
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px 24px 20px 24px;
  background-color: rgba(28, 33, 45, 0.98); 
  backdrop-filter: blur(10px);
  z-index: 50;
  box-sizing: border-box;
}

.prev-step-btn {
  position: absolute !important; /* 强制绝对定位 */
  left: 24px !important;       /* 钉在左侧 padding 位置 */
  height: 40px !important;
  border-radius: 8px !important;
  font-weight: 500 !important;
}

/* 2. 下一步按钮样式的元素 */
.breakdown-btn {
  /* 形状与尺寸 */
  width: 240px !important;
  height: 48px !important;
  border-radius: 12px !important;
  border: none !important;
  
  /* 颜色与渐变 (青 -> 紫/粉) */
  background: linear-gradient(90deg, #22d3ee 0%, #c026d3 100%) !important;
  
  /* 文字排印 */
  font-size: 16px !important;
  font-weight: 700 !important;
  color: #FFFFFF !important;
  letter-spacing: 1px;
  
  opacity: 1 !important;
  cursor: pointer !important;
  transition: all 0.3s ease !important;
}

.breakdown-btn:hover {
  opacity: 0.9 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(192, 38, 211, 0.4);
}

.breakdown-btn:active {
  transform: translateY(0);
}

.breakdown-btn:disabled {
  opacity: 0.5 !important;
  cursor: not-allowed !important;
  transform: none !important;
  box-shadow: none !important;
  background: #4b5563 !important; /* 覆盖渐变，显示为灰色 */
}

/* 3. 滚动条美化 (保留) */
.custom-scroll::-webkit-scrollbar {
  width: 8px;
}
.custom-scroll::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: rgba(136, 162, 185, 0.5);
  border-radius: 4px;
}
.custom-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(136, 162, 185, 0.8);
}

/* 4. 保留原有内容样式 (Step 2 Original CSS) */
/* --- 模态框重命名样式，防止冲突 --- */
.left-panel-modal {
  background-color: #1d212d;
  border-right: 2px solid rgba(136, 162, 185, 0.3);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.right-panel-modal {
  background-color: #1d212d;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* 原有样式保留 */
.step2-assets {
  /* 背景透明交由 flex 子项控制 */
  background: transparent;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #f3f4f6;
}

.title-section {
  margin-top: 1rem;
}

/* --- 统一容器布局 --- */
.cards-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start; /* 关键修改：顶部对齐，保证新增按钮和图片顶部对齐 */
  gap: 30px;               /* 水平间距 */
  row-gap: 40px;           /* 垂直间距 */
  width: 100%;
  max-width: 1600px;
  margin: 4vh auto 0;
  padding-bottom: 40px;
}

/* --- 卡片基础尺寸定义 --- */
/* asset-card 现在是整体包装器，高度由内容撑开 */
.asset-card {
  flex: 0 0 180px;
  display: flex;
  flex-direction: column;
}

/* operation-card 保持原有尺寸和样式，作为基准高度 */
.operation-card {
  flex: 0 0 180px;
  height: 245px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-sizing: border-box;
  /* 样式保持不变 */
  background-color: rgb(40, 47, 63);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 90px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.operation-card:hover {
  transform: translateY(-4px);
  background-color: rgb(50, 58, 75);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  border-color: rgba(136, 162, 185, 0.2);
}

.operation-card:active {
  transform: translateY(-1px);
}

/* --- 资产卡片的新样式 (图文分离) --- */

/* 1. 图片盒子：承载原本的卡片视觉效果 */
.asset-image-box {
  width: 180px;
  height: 245px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  background-color: #1d212d;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

/* 悬停效果作用于图片盒子 */
.asset-image-box:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
  border-color: rgba(136, 162, 185, 0.5);
}

/* 图片全填充 */
.asset-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.asset-image-box:hover .asset-bg-img {
  transform: scale(1.05);
}

/* 2. 下方文字区域 */
.asset-info-below {
  margin-top: 12px; /* 需求：距图片 12px */
  padding: 0 4px;   /* 微调左右留白，防止文字贴边 */
  display: flex;
  flex-direction: column;
}

/* 第一行：标题 */
.asset-name-row {
  color: #FFFFFF;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}

/* 后续行：属性 (性别/声音) */
.asset-meta-row {
  margin-top: 6px; /* 需求：距上一行 6px */
  display: flex;
  align-items: center;
  font-size: 13px;
  line-height: 1;
}

.voice-text {
  color: #fb923c; /* 橙色表示声音 */
}

/* 图标通用样式 */
.card-icon {
  font-size: 40px;
  color: #e2e8f0;
  margin-bottom: 12px;
}

.card-label {
  font-size: 14px;
  color: #94a3b8;
  font-weight: 500;
  letter-spacing: 0.05em;
}


/* 内部布局框架 */
.modal-layout {
  display: flex;
  height: 100%;
  width: 100%;
}

/* 左侧：配置面板 */
.config-panel {
  width: 260px; 
  flex-shrink: 0;
  border-right: 1px solid rgba(255, 255, 255, 0.15); /* 右侧分割线 */
  display: flex; 
  flex-direction: column;
  padding: 24px;
  box-sizing: border-box;
}

/* 预览卡片 (通用) */
.preview-card {
  width: 75%; 
  margin: 0 auto 12px auto; 
  border-radius: 12px;
  background-color: #2b303b;
  overflow: hidden;
  position: relative;
  border: 2px dashed rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}

/* 角色预览比例 3:4 */
.preview-card.character-ratio {
  aspect-ratio: 3/4;
}

/* 场景预览比例  */
.preview-card.scene-ratio {
  aspect-ratio: 3/4;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.empty-preview {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.3);
  font-size: 14px;
}

/* 表单区域 */
.form-section {
  flex: 1;
  padding-right: 4px; /* 滚动条留白 */
}

/* 右侧：素材库面板 */
.library-panel {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
  background-color: transparent; 
}

.section-title {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
  display: block;
}

/* 素材网格 */
.assets-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); 
  padding-bottom: 20px;
}

/* 网格项 */
.grid-item {
  width: 100%;
  border-radius: 12px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.2s ease;
  background-color: #2b303b;
}

.grid-item.char-item {
  aspect-ratio: 3/4;
}

/* 场景项比例 */
.grid-item.scene-item {
  aspect-ratio: 3/4;
}

/* 上传按钮卡片 */
.upload-card {
  border: 2px dashed rgba(136, 162, 185, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}

.upload-card:hover {
  border-color: #22d3ee;
  color: #22d3ee;
  background-color: rgba(34, 211, 238, 0.05);
}

.upload-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.upload-text {
  font-size: 12px;
}

/* 图片卡片 */
.image-card {
  border: 2px solid transparent; /* 默认透明边框 */
}

.image-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.image-card:hover img {
  transform: scale(1.05);
}

/* 选中态：渐变边框 */
.image-card.is-selected {
  /* 使用 background-clip 技巧模拟渐变边框 */
  background: linear-gradient(#1d212d, #1d212d) padding-box,
              linear-gradient(135deg, #22d3ee 0%, #c026d3 100%) border-box;
  border: 2px solid transparent;
}

.form-group {
  margin-bottom: 6px;
}

.form-group:last-child {
  margin-bottom: 0;
}

/* 表单组件微调 */
.form-group label {
  color: #94a3b8;
  margin-bottom: 6px;
}

:deep(.el-input__wrapper),
:deep(.el-select__wrapper) {
  background-color: #151921 !important; /* 更深的输入框背景 */
  box-shadow: none !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #22d3ee;
}

:deep(.el-input__count) {
  background: transparent !important;
  color: #64748b;
}
</style>

<style>
/* 遮罩层背景模糊 */
.el-overlay {
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
}

/* 针对特定类名的弹窗样式 */
.asset-management-dialog.el-dialog {
  background-color: rgb(34, 39, 51) !important; 
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  position: absolute !important; 
  margin: 0 !important;       
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 70vh;
  max-height: 800px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 头部样式修复 - 恢复 T 字连接 */
.asset-management-dialog .el-dialog__header {
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15); /* 这里的边框线 */
  margin-right: 0;
}

.asset-management-dialog .el-dialog__title {
  color: #fff;
  font-weight: 600;
  font-size: 18px;
}

/* 内容区修复 - 去除默认 Padding，恢复 Flex 布局 */
.asset-management-dialog .el-dialog__body {
  padding: 0 !important; /* 核心：移除 padding 才能让内部布局撑满 */
  flex: 1;
  overflow: hidden;
  height: 100%;
  display: flex; /* 确保内部 .modal-layout 能生效 */
  flex-direction: column;
}

/* 底部修复 */
.asset-management-dialog .el-dialog__footer {
  background-color: rgb(34, 39, 51);
  border-top: none;
  padding: 16px 24px;
}
</style>