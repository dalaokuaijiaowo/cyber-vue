<template>
  <div class="step2-assets w-full h-full p-8 bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
    <!-- 顶部进度条 -->
    <div class="progress-section">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="progress-text">步骤 2/5: 形象创建</div>
    </div>

    <!-- 中间标题 -->
    <div class="title-section text-center mb-12">
      <h2 class="text-3xl font-bold text-white">请设置你的角色场景</h2>
    </div>

    <!-- 操作框区域 -->
    <div class="operation-boxes flex justify-center gap-16">
      <!-- 新增角色框 -->
      <div
        class="operation-box bg-[#1e293b] border-2 border-[#3b82f6] rounded-12 p-8 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:scale-105"
        @click="showAddCharacterModal = true"
      >
        <div class="operation-icon text-4xl mb-4 text-[#3b82f6]">👤</div>
        <h3 class="text-xl font-semibold text-white text-center">新增角色</h3>
      </div>

      <!-- 新增场景框 -->
      <div
        class="operation-box bg-[#1e293b] border-2 border-[#14b8a6] rounded-12 p-8 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.5)] hover:scale-105"
        @click="showAddSceneModal = true"
      >
        <div class="operation-icon text-4xl mb-4 text-[#14b8a6]">
          🎬
        </div>
        <h3 class="text-xl font-semibold text-white text-center">新增场景</h3>
      </div>
    </div>

    <!-- 已创建角色列表 -->
    <div class="characters-list mt-16">
      <h3 class="text-xl font-semibold text-white mb-6">已创建角色</h3>
      <div class="characters-grid grid grid-cols-4 gap-6">
        <div
          v-for="(character, index) in characters"
          :key="index"
          class="character-card bg-[#1e293b] border-2 border-[#3b82f6] rounded-12 p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)]"
        >
          <div
            class="character-image h-40 bg-gray-800 rounded-8 flex items-center justify-center mb-4 overflow-hidden"
          >
            <img
              v-if="character.image"
              :src="character.image"
              alt="角色图片"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-gray-500">角色图片</span>
          </div>
          <div class="character-info">
            <h4 class="font-semibold text-white">{{ character.name }}</h4>
            <p class="text-sm text-gray-400">{{ character.gender }}</p>
            <p class="text-sm text-gray-400">{{ character.voice }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 已创建场景列表 -->
    <div class="scenes-list mt-16">
      <h3 class="text-xl font-semibold text-white mb-6">已创建场景</h3>
      <div class="scenes-grid grid grid-cols-4 gap-6">
        <div
          v-for="(scene, index) in scenes"
          :key="index"
          class="character-card bg-[#1e293b] border-2 border-[#14b8a6] rounded-12 p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(20,184,166,0.5)]"
        >
          <div
            class="character-image h-40 bg-gray-800 rounded-8 flex items-center justify-center mb-4 overflow-hidden"
          >
            <img
              v-if="scene.image"
              :src="scene.image"
              alt="场景图片"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-gray-500">场景图片</span>
          </div>
          <div class="character-info">
            <h4 class="font-semibold text-white">{{ scene.name }}</h4>
          </div>
        </div>
      </div>
    </div>

    <!-- 新增角色弹窗 -->
    <div
      v-if="showAddCharacterModal"
      class="modal-overlay fixed inset-0 bg-black bg-opacity-70 z-50"
    >
      <div class="character-modal bg-[#1e293b] rounded-12 w-full h-full m-0">
        <!-- 弹窗顶部标题 -->
        <div class="modal-header bg-[#0f172a] p-4 border-b border-gray-700">
          <h3 class="text-xl font-bold text-white">新增角色</h3>
          <button
            class="modal-close text-gray-400 hover:text-white transition-colors"
            @click="showAddCharacterModal = false"
          >
            ✕
          </button>
        </div>

        <!-- 弹窗主体内容 -->
        <div class="modal-body flex h-[calc(100%-60px)]">
          <!-- 左侧角色信息编辑区 -->
          <div class="left-panel w-1/3 p-6 border-r border-gray-700 flex flex-col h-full">
            <h4 class="text-lg font-semibold text-white mb-4 flex-shrink-0">角色信息</h4>

            <!-- 角色图片预览 -->
            <div class="character-preview mb-6 flex-shrink-0">
              <div
                class="preview-image h-28 bg-gray-800 rounded-8 flex items-center justify-center overflow-hidden mb-2"
              >
                <img
                  v-if="selectedImage"
                  :src="selectedImage"
                  alt="角色图片预览"
                  class="w-full h-full object-cover"
                />
                <span v-else class="text-white">点击右侧图片选择</span>
              </div>
            </div>

            <!-- 表单内容 -->
            <div class="form-content flex-1 space-y-4 min-h-0">
              <!-- 角色名称 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">角色名称</label>
                <input
                  type="text"
                  v-model="newCharacter.name"
                  class="w-full p-3 bg-gray-800 border border-gray-700 rounded-8 text-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                  placeholder="请输入角色名称"
                />
              </div>

              <!-- 角色性别 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">性别</label>
                <select
                  v-model="newCharacter.gender"
                  class="w-full p-3 bg-gray-800 border border-gray-700 rounded-8 text-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                >
                  <option value="">请选择性别</option>
                  <option value="male">男</option>
                  <option value="female">女</option>
                  <option value="unknown">其他</option>
                </select>
              </div>

              <!-- 角色配音 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">配音</label>
                <select
                  v-model="newCharacter.voice"
                  class="w-full p-3 bg-gray-800 border border-gray-700 rounded-8 text-white focus:outline-none focus:ring-2 focus:ring-[#3b82f6]"
                >
                  <option value="">请选择配音</option>
                  <option value="青年男声">青年男声</option>
                  <option value="青年女声">青年女声</option>
                  <option value="中年男声">中年男声</option>
                  <option value="中年女声">中年女声</option>
                  <option value="老年男声">老年男声</option>
                  <option value="老年女声">老年女声</option>
                  <option value="儿童男声">儿童男声</option>
                  <option value="儿童女声">儿童女声</option>
                </select>
              </div>
            </div>

            <!-- 保存按钮 -->
            <div class="mt-6 flex-shrink-0">
              <button
              class="save-btn w-full py-3 bg-gradient-to-r from-[#3b82f6] to-[#14b8a6] rounded-8 text-white font-semibold hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all"
              @click="saveCharacter"
              :disabled="
                !newCharacter.name ||
                !newCharacter.gender ||
                !newCharacter.voice ||
                !selectedImage
              "
            >
              保存角色
            </button>
            </div>
          </div>

          <!-- 右侧图片选择区 -->
          <div class="right-panel w-2/3 p-6">
            <h4 class="text-lg font-semibold text-white mb-4">选择角色图片</h4>

            <!-- 图片上传 input (hidden) -->
            <input
              type="file"
              multiple
              accept="image/*"
              class="hidden"
              ref="imageInput"
              @change="handleImageUpload"
            />

            <!-- 图片操作按钮 -->
            <div class="image-actions mb-4 flex gap-2">
              <button
                class="upload-btn bg-gray-800 border-2 border-dashed border-gray-600 rounded-8 p-3 flex-1 text-center text-gray-400 hover:text-white hover:border-[#3b82f6] transition-colors"
                @click="handleUploadClick"
              >
                + 上传图片
              </button>
              <button
                class="cancel-preview-btn bg-gray-800 border border-gray-600 rounded-8 p-3 flex-1 text-center text-gray-400 hover:text-white hover:border-red-500 transition-colors"
                @click="selectedImage = ''"
                :disabled="!selectedImage"
              >
                取消预览
              </button>
            </div>

            <!-- 图片列表 -->
            <div class="image-list flex flex-wrap gap-4 max-h-[50vh] overflow-y-auto">
              <div
                v-for="(image, index) in uploadedImages"
                :key="index"
                class="image-item w-24 h-24 rounded-8 overflow-hidden cursor-pointer border-2 transition-all duration-300 hover:scale-105"
                :class="{
                  'border-[#3b82f6]': selectedImage === image,
                  'border-gray-700': selectedImage !== image,
                }"
                @click="selectedImage = image"
              >
                <img :src="image" alt="上传的图片" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航按钮 -->
    <div class="navigation-buttons flex justify-between items-center mt-16 pt-20 border-t border-[rgba(59,130,246,0.3)]">
      <button class="nav-btn prev-btn" @click="goToStep1">
        ← 上一步
      </button>
      <button
        class="nav-btn next-btn"
        @click="goToStep3"
        :disabled="!canGoToNextStep"
      >
        下一步 →
      </button>
    </div>

    <!-- 新增场景弹窗 -->
    <div v-if="showAddSceneModal" class="modal-overlay fixed inset-0 bg-black bg-opacity-70 z-50">
      <div class="character-modal bg-[#1e293b] rounded-12 w-full h-full m-0">
        <!-- 弹窗顶部标题 -->
        <div class="modal-header bg-[#0f172a] p-4 border-b border-gray-700">
          <h3 class="text-xl font-bold text-white">新增场景</h3>
          <button
            class="modal-close text-gray-400 hover:text-white transition-colors"
            @click="showAddSceneModal = false"
          >
            ✕
          </button>
        </div>

        <!-- 弹窗主体内容 -->
        <div class="modal-body flex h-[calc(100%-60px)]">
          <!-- 左侧场景信息编辑区 -->
          <div class="left-panel w-1/3 p-6 border-r border-gray-700 flex flex-col h-full">
            <h4 class="text-lg font-semibold text-white mb-4 flex-shrink-0">场景信息</h4>

            <!-- 场景图片预览 -->
            <div class="character-preview mb-6 flex-shrink-0">
              <div
                class="preview-image h-28 bg-gray-800 rounded-8 flex items-center justify-center overflow-hidden mb-2"
              >
                <img
                  v-if="selectedSceneImage"
                  :src="selectedSceneImage"
                  alt="场景图片预览"
                  class="w-full h-full object-cover"
                />
                <span v-else class="text-white">点击右侧图片选择</span>
              </div>
            </div>

            <!-- 场景名称 -->
            <div class="form-content flex-1 space-y-4 min-h-0">
              <!-- 场景名称 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">场景名称</label>
                <input
                  type="text"
                  v-model="newScene.name"
                  class="w-full p-3 bg-gray-800 border border-gray-700 rounded-8 text-white focus:outline-none focus:ring-2 focus:ring-[#14b8a6]"
                  placeholder="请输入场景名称"
                />
              </div>
            </div>

            <!-- 保存按钮 -->
            <div class="mt-6 flex-shrink-0">
              <button
                class="save-btn w-full py-3 bg-gradient-to-r from-[#14b8a6] to-[#0d9488] rounded-8 text-white font-semibold hover:shadow-[0_0_15px_rgba(20,184,166,0.5)] transition-all"
                @click="saveScene"
                :disabled="!newScene.name || !selectedSceneImage"
              >
                保存场景
              </button>
            </div>
          </div>

          <!-- 右侧场景图片选择区 -->
          <div class="right-panel w-2/3 p-6">
            <h4 class="text-lg font-semibold text-white mb-4">选择场景图片</h4>

            <!-- 图片上传 input (hidden) -->
            <input
              type="file"
              multiple
              accept="image/*"
              class="hidden"
              ref="sceneImageInput"
              @change="handleSceneImageUpload"
            />

            <!-- 图片操作按钮 -->
            <div class="image-actions mb-4 flex gap-2">
              <button
                class="upload-btn bg-gray-800 border-2 border-dashed border-gray-600 rounded-8 p-3 flex-1 text-center text-gray-400 hover:text-white hover:border-[#14b8a6] transition-colors"
                @click="handleSceneUploadClick"
              >
                + 上传图片
              </button>
              <button
                class="cancel-preview-btn bg-gray-800 border border-gray-600 rounded-8 p-3 flex-1 text-center text-gray-400 hover:text-white hover:border-red-500 transition-colors"
                @click="selectedSceneImage = ''"
                :disabled="!selectedSceneImage"
              >
                取消预览
              </button>
            </div>

            <!-- 图片上传 -->
            <div class="image-upload mb-6"></div>

            <!-- 图片列表 -->
            <div class="image-list flex flex-wrap gap-4 max-h-[50vh] overflow-y-auto">
              <div
                v-for="(image, index) in uploadedSceneImages"
                :key="index"
                class="image-item w-24 h-24 rounded-8 overflow-hidden cursor-pointer border-2 transition-all duration-300 hover:scale-105"
                :class="{
                  'border-[#14b8a6]': selectedSceneImage === image,
                  'border-gray-700': selectedSceneImage !== image,
                }"
                @click="selectedSceneImage = image"
              >
                <img :src="image" alt="上传的场景图片" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'

const store = useProjectStore()
const progress = computed(() => (store.currentStep / 5) * 100)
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
const scenes = computed(() => store.assets.filter((asset) => asset.type === 'scene'))
// 新角色数据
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
/* 主容器样式 */
.step2-assets {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #0f172a;
  color: #f3f4f6;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  border-radius: 12px;
  overflow: hidden;
}

/* 进度条样式 */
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
  text-align: center;
  font-weight: 500;
}

/* 标题样式 */
.title-section {
  margin-top: 2rem;
}

/* 操作框样式 */
.operation-boxes {
  display: flex;
  justify-content: center;
  gap: 4rem;
  margin-top: 3rem;
}

.operation-box {
  width: 200px;
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* 角色列表样式 */
.characters-list {
  margin-top: 4rem;
}

.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

/* 弹窗样式 */
.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(15, 23, 42, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(8px);
}

.character-modal {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  overflow: hidden;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: 0;
  position: relative;
  background-color: #1e293b;
  border: 1px solid #334155;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #334155;
  background-color: #0f172a;
}

.modal-close {
  font-size: 1.5rem;
  cursor: pointer;
  color: #94a3b8;
  transition: all 0.3s ease;
  padding: 0.25rem;
  border-radius: 6px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  color: #ffffff;
  background-color: #334155;
}

.modal-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 左侧面板 */
.left-panel {
  background-color: #1e293b;
  border-right: 1px solid #334155;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* 右侧面板 */
.right-panel {
  background-color: #1e293b;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* 取消预览按钮样式 */
.cancel-preview-btn {
  margin-top: 0;
  background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%);
  color: white;
  border: none;
}

.cancel-preview-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.4);
  border-color: #dc2626;
}

.cancel-preview-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  background: linear-gradient(135deg, #475569 0%, #64748b 100%);
}

/* 图片操作按钮容器 */
.image-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-shrink: 0;
}

/* 角色信息标题 */
.left-panel h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* 角色图片预览 */
.character-preview {
  margin-bottom: 1rem;
}

.preview-image {
  border-radius: 12px;
  border: 2px dashed #475569;
  transition: all 0.3s ease;
}

.preview-image:hover {
  border-color: #3b82f6;
}

/* 表单内容 */
.form-content {
  width: 100%;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

/* 表单样式 */
.form-group {
  margin-bottom: 1.25rem;
  width: 100%;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 0.875rem 1rem;
  border-radius: 12px;
  border: 1px solid #374151;
  background-color: #0f172a;
  color: #ffffff;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  box-sizing: border-box;
  outline: none;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
  background-color: #1e293b;
}

.form-group input::placeholder {
  color: #64748b;
}

/* 保存按钮样式 */
.save-btn {
  margin-top: 1.5rem;
  padding: 0.875rem;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  color: white;
  cursor: pointer;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  width: 100%;
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

.save-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  background: linear-gradient(135deg, #475569 0%, #64748b 100%);
}

/* 图片上传样式 */
.image-upload {
  margin-bottom: 1.5rem;
  flex-shrink: 0;
}

.upload-btn {
  width: 100%;
  padding: 1rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #0f172a;
  border: 2px dashed #475569;
  color: #94a3b8;
  text-align: center;
  font-weight: 500;
}

.upload-btn:hover {
  background-color: #1e293b;
  border-color: #3b82f6;
  color: #ffffff;
}

/* 图片列表样式 */
.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  max-height: calc(100% - 100px);
  overflow-y: auto;
  padding: 0.5rem;
  background-color: #0f172a;
  border-radius: 12px;
  border: 1px solid #334155;
}

.image-item {
  width: 90px;
  height: 90px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
}

.image-item:hover {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.image-item.selected {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  transform: scale(1.1);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #0f172a;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #475569;
  border-radius: 4px;
  border: 1px solid #0f172a;
}

::-webkit-scrollbar-thumb:hover {
  background: #64748b;
}

/* 角色卡片样式 */
.character-card {
  position: relative;
  width: 100%;
  padding: 1rem;
  background-color: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.character-card:hover {
  background-color: #1e293b;
  border-color: #475569;
  transform: translateY(-2px) scale(1.01);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.character-card.selected {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  background-color: rgba(59, 130, 246, 0.05);
}

.character-image {
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #334155;
}

/* 新增角色按钮 */
.operation-box {
  border-radius: 12px;
  transition: all 0.3s ease;
}

.operation-box:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.4);
}

/* 导航按钮 */
.navigation-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(59, 130, 246, 0.3);
  gap: 16px;
}

/* 导航按钮 */
.nav-btn {
  padding: 14px 28px;
  border: 2px solid transparent;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: rgba(255, 255, 255, 0.95);
  min-width: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* 上一步按钮 */
.prev-btn {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(20, 184, 166, 0.15));
  border-color: rgba(59, 130, 246, 0.4);
  color: #3b82f6;
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.25), rgba(20, 184, 166, 0.25));
  border-color: rgba(59, 130, 246, 0.7);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.3);
}

/* 下一步按钮 */
.next-btn {
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  color: white;
}

.next-btn:hover {
  background: linear-gradient(135deg, #2563eb, #0d9488);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
  transform: translateY(-2px);
  border-color: rgba(59, 130, 246, 0.5);
}

/* 按钮点击效果 */
.nav-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}
</style>
