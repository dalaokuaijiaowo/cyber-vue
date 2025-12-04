<template>
  <div class="step2-assets">
    <!-- 顶部进度条 - 直接放在页面中 -->
    <el-card class="progress-section" shadow="never" :body-style="{ padding: '10px 0', backgroundColor: 'rgba(26, 26, 26, 0.5)', border: 'none' }">
      <el-progress
        :percentage="progress"
        :stroke-width="10"
        :format="() => '步骤 2/5: 角色与场景设定'"
        :color="['#88a2b9', '#6d8da6', '#557a95']"
      />
    </el-card>
    <!-- 主容器 -->
    <div class="assets-container">
      <!-- 中间标题 -->
      <div class="title-section text-center mb-12">
        <h2 class="text-3xl font-bold text-white">请设置你的角色场景</h2>
      </div>

      <!-- 操作框区域 -->
      <div class="operation-boxes flex justify-center gap-16">
        <!-- 新增角色框 -->
        <div
          class="operation-box bg-[#1d212d] border-2 border-[#6b7280] rounded-12 p-8 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(107,114,128,0.5)] hover:scale-105"
          @click="showAddCharacterModal = true"
        >
          <div class="operation-icon text-4xl mb-4 text-[#6b7280]">
            <el-icon><User /></el-icon>
          </div>
          <h3 class="text-xl font-semibold text-white text-center">新增角色</h3>
        </div>

        <!-- 新增场景框 -->
        <div
          class="operation-box bg-[#1d212d] border-2 border-[#6b7280] rounded-12 p-8 cursor-pointer transition-all duration-300 hover:shadow-[0_0_20px_rgba(107,114,128,0.5)] hover:scale-105"
          @click="showAddSceneModal = true"
        >
          <div class="operation-icon text-4xl mb-4 text-[#6b7280]">
            <el-icon><Picture /></el-icon>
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
            class="character-card bg-[#1d212d] border-2 border-[#6b7280] rounded-12 p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(107,114,128,0.5)]"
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
            class="character-card bg-[#1d212d] border-2 border-[#6b7280] rounded-12 p-4 cursor-pointer transition-all duration-300 hover:shadow-[0_0_15px_rgba(107,114,128,0.5)]"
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
    </div>

    <!-- 角色添加模态框 -->
      <el-dialog
        v-model="showAddCharacterModal"
        title="新增角色"
        width="80%"
        class="character-dialog"
        :close-on-click-modal="false"
        :custom-class="'modal-custom-bg'"
      >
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
                <el-input
                  v-model="newCharacter.name"
                  placeholder="请输入角色名称"
                  size="large"
                  class="w-full"
                ></el-input>
              </div>

              <!-- 角色性别 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">性别</label>
                <el-select
                  v-model="newCharacter.gender"
                  placeholder="请选择性别"
                  size="large"
                  class="w-full"
                >
                  <el-option value="male" label="男"></el-option>
                  <el-option value="female" label="女"></el-option>
                  <el-option value="unknown" label="其他"></el-option>
                </el-select>
              </div>

              <!-- 角色配音 -->
              <div class="form-group">
                <label class="block text-sm font-medium text-gray-300 mb-1">配音</label>
                <el-select
                  v-model="newCharacter.voice"
                  placeholder="请选择配音"
                  size="large"
                  class="w-full"
                >
                  <el-option value="青年男声" label="青年男声"></el-option>
                  <el-option value="青年女声" label="青年女声"></el-option>
                  <el-option value="中年男声" label="中年男声"></el-option>
                  <el-option value="中年女声" label="中年女声"></el-option>
                  <el-option value="老年男声" label="老年男声"></el-option>
                  <el-option value="老年女声" label="老年女声"></el-option>
                  <el-option value="儿童男声" label="儿童男声"></el-option>
                  <el-option value="儿童女声" label="儿童女声"></el-option>
                </el-select>
              </div>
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
              <el-button
                type="default"
                size="large"
                plain
                class="flex-1"
                @click="handleUploadClick"
              >
                + 上传图片
              </el-button>
              <el-button
                type="default"
                size="large"
                plain
                class="flex-1"
                @click="selectedImage = ''"
                :disabled="!selectedImage"
              >
                取消预览
              </el-button>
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

        <template #footer>
          <div class="flex justify-end gap-4">
            <el-button @click="showAddCharacterModal = false">取消</el-button>
            <el-button type="primary" @click="saveCharacter" :disabled="
              !newCharacter.name ||
              !newCharacter.gender ||
              !newCharacter.voice ||
              !selectedImage
            ">保存角色</el-button>
          </div>
        </template>
      </el-dialog>

    <!-- 底部导航按钮 -->
    <div class="navigation-buttons flex justify-between items-center mt-16 pt-20 border-t border-[rgba(59,130,246,0.3)]">
      <el-button type="primary" plain @click="goToStep1">
        ← 上一步
      </el-button>
      <el-button type="primary" @click="goToStep3" :disabled="!canGoToNextStep">
        下一步 →
      </el-button>
    </div>

    <!-- 新增场景模态框 -->
      <el-dialog
        v-model="showAddSceneModal"
        title="新增场景"
        width="80%"
        class="scene-dialog"
        :close-on-click-modal="false"
        :custom-class="'modal-custom-bg'"
      >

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
                <el-input
                  v-model="newScene.name"
                  placeholder="请输入场景名称"
                  size="large"
                  class="w-full"
                ></el-input>
              </div>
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
              <el-button
                type="default"
                size="large"
                plain
                class="flex-1"
                @click="handleSceneUploadClick"
              >
                + 上传图片
              </el-button>
              <el-button
                type="default"
                size="large"
                plain
                class="flex-1"
                @click="selectedSceneImage = ''"
                :disabled="!selectedSceneImage"
              >
                取消预览
              </el-button>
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

          <template #footer>
            <div class="flex justify-end gap-4">
              <el-button @click="showAddSceneModal = false">取消</el-button>
              <el-button type="primary" @click="saveScene" :disabled="!newScene.name || !selectedSceneImage">保存场景</el-button>
            </div>
          </template>
        </el-dialog>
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
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #333333 100%);
  color: #f3f4f6;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(136, 162, 185, 0.2);
  overflow: auto;
}

/* 类似步骤三的主容器 */
.assets-container {
  border: 2px solid rgba(75, 85, 99, 0.3);
  border-radius: 16px;
  padding: 24px;
  background: rgba(30, 30, 30, 0.8);
  margin: 24px;
}

/* 进度条样式 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: rgba(30, 30, 30, 0.9);
  border: 2px solid rgba(75, 85, 99, 0.4);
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
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 16px;
  background: rgba(30, 30, 30, 0.8);
  cursor: pointer;
  transition: all 0.3s ease;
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
  background-color: rgba(29, 33, 45, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(8px);
}

.character-modal {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: hidden;
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: 0;
  position: relative;
  background-color: #1d212d;
  border: 2px solid rgba(136, 162, 185, 0.3);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}

/* 模态框自定义背景色 */
.modal-custom-bg {
  background-color: #1d212d !important;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 2px solid rgba(136, 162, 185, 0.3);
  background-color: rgba(30, 30, 30, 0.8);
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
  background-color: #1d212d;
  border-right: 2px solid rgba(136, 162, 185, 0.3);
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* 右侧面板 */
.right-panel {
  background-color: #1d212d;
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
  padding: 16px 16px;
  border-radius: 12px;
  border: 2px solid rgba(136, 162, 185, 0.3);
  background: rgba(30, 30, 30, 0.9);
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  transition: all 0.3s ease;
  box-sizing: border-box;
  outline: none;
}

.form-group input:focus,
.form-group select:focus {
  border-color: rgba(75, 85, 99, 0.6);
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.2);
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
  background: linear-gradient(135deg, #6b7280, #4b5563);
  color: white;
  cursor: pointer;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  width: 100%;
}

.save-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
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
  border-color: rgba(75, 85, 99, 0.6);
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
  background: #1d212d;
  border-radius: 12px;
  border: 2px solid rgba(136, 162, 185, 0.3);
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
  border-color: rgba(75, 85, 99, 0.7);
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.15);
  transform: scale(1.1);
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(30, 30, 30, 0.9);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(75, 85, 99, 0.5);
  border-radius: 4px;
  border: 1px solid rgba(30, 30, 30, 0.9);
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(75, 85, 99, 0.7);
}

/* 角色卡片样式 */
.character-card {
  position: relative;
  width: 100%;
  padding: 1rem;
  background: #1d212d;
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 0.75rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.character-card:hover {
  background: rgba(30, 30, 30, 0.9);
  border-color: rgba(75, 85, 99, 0.7);
  transform: translateY(-2px) scale(1.01);
  box-shadow: 0 4px 12px rgba(75, 85, 99, 0.3);
}

.character-card.selected {
  border-color: rgba(75, 85, 99, 0.7);
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.15);
  background: rgba(75, 85, 99, 0.1);
}

.character-image {
  height: 120px;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(75, 85, 99, 0.4);
}

/* 新增角色按钮 */
.operation-box {
  border-radius: 12px;
  transition: all 0.3s ease;
}

.operation-box:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 24px rgba(75, 85, 99, 0.4);
  border-color: rgba(75, 85, 99, 0.7);
}

/* 导航按钮 */
.navigation-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(75, 85, 99, 0.3);
  gap: 16px;
}

/* 导航按钮 */
.nav-btn {
  padding: 14px 28px;
  border: none;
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
  background: linear-gradient(135deg, rgba(75, 85, 99, 0.2), rgba(75, 85, 99, 0.2));
  border-color: transparent;
  color: rgba(156, 163, 175, 0.9);
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(75, 85, 99, 0.3), rgba(75, 85, 99, 0.3));
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
}

/* 下一步按钮 */
.next-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  box-shadow: 0 4px 12px rgba(75, 85, 99, 0.3);
  color: white;
}

.next-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: transparent;
}

/* 按钮点击效果 */
.nav-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}
</style>
