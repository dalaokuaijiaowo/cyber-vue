<template>
  <el-container class="step4-storyboard">
    <!-- 主内容区 -->
    <el-container class="main-content">
      <!-- 左侧分镜列表 -->
      <el-aside width="220px" class="left-panel">
        <div class="left-panel-container">
          <div class="select-box">
            <span class="select-label">旁白：</span>
            <select class="select-option">
              <option value="option1">选项1</option>
              <option value="option2">选项2</option>
              <option value="option3">选项3</option>
            </select>
          </div>
          <el-scrollbar class="shots-list">
            <!-- 按场景分组显示 -->
            <div
              v-for="(sceneShots, sceneIndex) in groupedShots"
              :key="sceneIndex"
              class="scene-group"
            >
              <div class="scene-title">场景：{{ sceneIndex + 1 }}</div>
              <div class="scene-shots">
                <div
                  v-for="(shot, shotIndex) in sceneShots"
                  :key="shot.id"
                  class="shot-thumbnail"
                  :class="{ active: activeShotId === shot.id }"
                  @click="selectShot(shot.id)"
                >
                  <div class="thumbnail-number">{{ shotIndex + 1 }}</div>
                  <div class="thumbnail-image">
                    <img v-if="shot.image" :src="shot.image" alt="分镜图片" />
                    <div v-else class="placeholder-image">
                      <el-icon class="placeholder-icon text-white"><Picture /></el-icon>
                      <span>生成图片</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </el-scrollbar>
        </div>
      </el-aside>

      <!-- 中间主预览区 -->
      <div class="center-panel">
        <div class="preview-container">
          <StepIndicator :current-step="4" class="integrated-progress" />
          <div class="preview-main" @click="openShotModal">
            <img
              v-if="currentShot.image"
              :src="currentShot.image"
              alt="当前分镜"
              class="preview-image"
            />
            <div v-else class="preview-placeholder">
              <el-icon class="placeholder-icon text-white"><Picture /></el-icon>
              <p>点击重新生成按钮创建分镜图片</p>
            </div>

            <!-- 播放控制 -->
            <div v-if="currentShot.image" class="play-controls">
                <el-button type="primary" circle>
                  <el-icon class="play-icon text-white"><VideoPlay /></el-icon>
                </el-button>
              </div>

            <!-- 点击编辑提示 -->
            <div class="edit-hint">
              <span>点击图片修改分镜</span>
            </div>
          </div>

          <!-- 图生视频提示词 -->
          <div class="shot-description">
            {{ truncateText(currentShot.prompt, 200) }}
          </div>

          <!-- 分镜图片滚动容器 -->
          <div class="shots-scroll-container">
            <div class="shots-scroll-wrapper">
              <div
                v-for="(shot, index) in store.shots"
                :key="shot.id"
                class="scroll-shot-item"
                :class="{ 'active': shot.id === activeShotId.value }"
                @click="selectShot(shot.id)"
              >
                <img
                  v-if="shot.image"
                  :src="shot.image"
                  :alt="`分镜 ${index + 1}`"
                  class="scroll-shot-image"
                />
                <div v-else class="scroll-shot-placeholder">
                  <span>{{ index + 1 }}</span>
                </div>
                <div class="scroll-shot-index">{{ index + 1 }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧属性面板 -->
      <div class="right-panel">
        <!-- 出线角色 -->
        <div class="panel-section">
          <h3 class="panel-title">出线角色</h3>
          <div class="character-item">
            <img src="https://via.placeholder.com/40" alt="角色" class="character-avatar" />
            <span class="character-name">时空猫</span>
          </div>
        </div>

        <!-- 当前分镜 -->
        <div class="panel-section">
          <h3 class="panel-title">当前分镜</h3>
          <div class="scene-preview">
            <img
              v-if="currentShot.image"
              :src="currentShot.image"
              alt="当前分镜"
              class="scene-preview-image"
            />
            <div v-else class="scene-preview-placeholder">
              <span>暂无图片</span>
            </div>
          </div>
        </div>

        <!-- 图生视频提示词 -->
        <div class="panel-section">
          <h3 class="panel-title">图生视频提示词</h3>
          <textarea
            v-model="currentShot.prompt"
            placeholder="请输入详细的提示词描述..."
            rows="4"
            class="prompt-textarea"
          ></textarea>
          <!-- 字数统计已隐藏 -->
          <div class="word-count" style="display: none;">
            {{ currentShot.prompt ? currentShot.prompt.length : 0 }}/1000
          </div>
        </div>

        <!-- 底部按钮 -->
        <div class="navigation-buttons">
          <el-button type="primary" plain @click="goToStep3">上一步</el-button>
          <el-button type="primary">
              <el-icon class="refresh-icon text-white"><Refresh /></el-icon>
              重新生成
            </el-button>
          <el-button type="primary" @click="goToStep5">下一步</el-button>
        </div>
      </div>
    </el-container>

    <!-- 分镜修改弹窗 - 重写实现 -->
    <div v-if="isModalOpen" class="modal-overlay" @click.self="closeShotModal">
      <div class="modal-container">
        <div class="modal-header">
          <h2 class="modal-title">修改分镜</h2>
          <button class="close-btn" @click="closeShotModal">&times;</button>
        </div>

        <div class="modal-content">
          <!-- 左侧控制区域 -->
          <div class="modal-left-panel">
            <!-- 提示词区域 -->
            <div class="form-section">
              <label class="form-label">提示词</label>
              <textarea
                v-model="editForm.prompt"
                placeholder="请输入详细的提示词描述..."
                rows="6"
                class="form-textarea"
              ></textarea>
            </div>

            <!-- 生成参数区域 -->
            <div class="parameters-section">
              <!-- 生成风格 -->
              <div class="form-group">
                <label class="form-label">生成风格</label>
                <select v-model="editForm.style" class="form-select">
                  <option value="" disabled>请选择风格</option>
                  <option value="general" selected>通用</option>
                  <option value="cyberpunk">赛博朋克</option>
                  <option value="realistic">写实风格</option>
                  <option value="anime">动漫风格</option>
                  <option value="watercolor">水彩画</option>
                  <option value="oilpainting">油画风格</option>
                </select>
              </div>

              <!-- 图片尺寸 -->
              <div class="form-group">
                <label class="form-label">图片尺寸</label>
                <select v-model="editForm.size" class="form-select">
                  <option value="" disabled>请选择尺寸</option>
                  <option value="16:9" selected>16:9</option>
                  <option value="9:16">9:16 (竖屏)</option>
                  <option value="1:1">1:1 (方形)</option>
                  <option value="4:3">4:3 (标准)</option>
                </select>
              </div>
            </div>

            <!-- 参考图像区域 -->
            <div class="form-section">
              <label class="form-label">参考图像</label>
              <div class="reference-images">
                <!-- 上传按钮 -->
                <div class="reference-image-item upload-item">
                  <span class="upload-icon">+</span>
                  <span class="upload-text">上传图片</span>
                </div>
                <!-- 已有参考图片示例 -->
                <div v-if="currentShot.referenceImage" class="reference-image-item">
                  <img :src="currentShot.referenceImage" alt="参考图片" class="reference-image" />
                  <button class="remove-btn" title="移除">×</button>
                </div>
              </div>
            </div>
          </div>

          <!-- 右侧图片预览区域 -->
          <div class="modal-right-panel">
            <!-- 分镜图片预览 -->
            <div class="shot-preview-container">
              <div class="current-shot-image">
                <img
                  v-if="currentShot.image"
                  :src="currentShot.image"
                  alt="当前分镜图片"
                  class="shot-image"
                />
                <div v-else class="shot-placeholder">
                  <span class="placeholder-icon">📷</span>
                  <span>暂无分镜图片</span>
                </div>
                <!-- 图片操作按钮 -->
                <div class="image-actions">
                  <button class="action-btn favorite-btn" title="收藏">★</button>
                  <button class="action-btn download-btn" title="下载">↓</button>
                </div>
              </div>

              <!-- 确认按钮 -->
              <div class="shot-preview-actions">
                <button class="confirm-btn" @click="confirmShot">确认</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 移除原有的底部按钮栏 -->
      </div>
    </div>
  </el-container>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'
import type { Shot } from '../../stores/project'
import StepIndicator from '../../components/ui/StepIndicator.vue'
const store = useProjectStore()
const router = useRouter()

// 计算进度条宽度
// const progress = computed(() => (4 / 5) * 100)

// 当前选中的分镜ID
const activeShotId = ref(
  store.activeShotId || (store.shots.length > 0 ? store.shots[0]?.id || '' : ''),
)

// 按场景分组的分镜
const groupedShots = computed(() => {
  const groups: Shot[][] = []
  const sceneMap = new Map<string, Shot[]>()

  // 按场景标题分组
  store.shots.forEach((shot) => {
    if (!sceneMap.has(shot.sceneTitle)) {
      sceneMap.set(shot.sceneTitle, [])
    }
    sceneMap.get(shot.sceneTitle)?.push(shot)
  })

  // 转换为数组并按场景编号排序
  sceneMap.forEach((sceneShots) => {
    groups.push(sceneShots)
  })

  // 按场景编号排序
  groups.sort((a, b) => {
    const aMatch = (a[0]?.sceneTitle || '').match(/场景[：\s]*(\d+)/)
    const bMatch = (b[0]?.sceneTitle || '').match(/场景[：\s]*(\d+)/)
    const aNum = aMatch ? parseInt(aMatch[1] || '0') : 0
    const bNum = bMatch ? parseInt(bMatch[1] || '0') : 0
    return aNum - bNum
  })

  return groups
})

// 当前选中的分镜
const currentShot = computed(() => {
  return (
    store.shots.find((shot) => shot.id === activeShotId.value) ||
    store.shots[0] || {
      id: '',
      sceneId: '',
      sceneTitle: '',
      text: '',
      prompt: '',
      duration: 0,
      gender: 'male',
      shotScale: 'medium',
      cameraMove: 'static',
      tone: 'bright',
      style: 'cyberpunk',
      size: '16:9',
      referenceImage: '',
      image: '',
      status: 'idle',
    }
  )
})

// 文本截断函数
const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) {
    return text
  }
  return text.substring(0, maxLength) + '...'
}

// 当前分镜索引
const currentShotIndex = computed(() => {
  return store.shots.findIndex((shot) => shot.id === activeShotId.value)
})

// 弹窗状态
const isModalOpen = ref(false)
const editForm = ref({
  text: '',
  prompt: '',
  style: 'cyberpunk',
  size: '16:9',
  referenceImage: '',
})

// 选择分镜
const selectShot = (id: string) => {
  activeShotId.value = id
  store.setActiveShot(id)
}

// 打开分镜修改弹窗
const openShotModal = () => {
  if (currentShot.value) {
    editForm.value = {
      text: currentShot.value.text || '',
      prompt: currentShot.value.prompt || '',
      style: currentShot.value.style || 'cyberpunk',
      size: '16:9',
      referenceImage: currentShot.value.referenceImage || '',
    }
    isModalOpen.value = true
  }
}

// 关闭弹窗
const closeShotModal = () => {
  isModalOpen.value = false
}

// 更新分镜
const updateShot = () => {
  // 这里实现分镜更新逻辑
  console.log('更新分镜:', editForm.value)
  closeShotModal()
}

// 确认分镜
const confirmShot = () => {
  // 这里实现分镜确认逻辑
  console.log('确认分镜:', editForm.value)
  closeShotModal()
}

// 上一个分镜
// const prevShot = () => {
//   const currentIndex = store.shots.findIndex((shot) => shot.id === activeShotId.value)
//   if (currentIndex > 0) {
//     const prevShot = store.shots[currentIndex - 1]
//     if (prevShot) {
//       activeShotId.value = prevShot.id
//     }
//   }
// }

// 弹窗内分镜导航
const navigateShot = (direction: number) => {
  const newIndex = currentShotIndex.value + direction
  if (newIndex >= 0 && newIndex < store.shots.length) {
    const newShot = store.shots[newIndex]
    if (newShot) {
      activeShotId.value = newShot.id
      // 更新表单数据
      editForm.value = {
        text: newShot.text || '',
        prompt: newShot.prompt || '',
        style: newShot.style || 'cyberpunk',
        size: newShot.size || '16:9',
        referenceImage: newShot.referenceImage || '',
      }
    }
  }
}

// 跳转到第三步
const goToStep3 = () => {
  store.setStep(3)
  router.push('/project/edit')
}

// 跳转到第五步
const goToStep5 = () => {
  store.setStep(5)
  router.push('/project/preview')
}
</script>

<style scoped>
.step4-storyboard {
  background: #0d0e12;
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(136, 162, 185, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 顶部进度条 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 0;
  padding: 16px;
  background: #1d212d;
  border: 1px solid transparent;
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
  box-shadow:
    0 0 15px rgba(139, 92, 246, 0.6),
    0 0 30px rgba(59, 130, 246, 0.4);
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
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: shimmer 2s infinite;
}

.progress-text {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.95);
  text-align: center;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

@keyframes shimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

/* 主内容区 */
.main-content {
  display: flex;
  flex: 1;
  gap: 24px;
  overflow: hidden;
  background: #0d0e12;
  border-radius: 16px;
  padding: 20px;
  box-shadow: inset 0 0 50px rgba(0, 0, 0, 0.3);
}

/* 集成进度条 */
.integrated-progress {
  margin-bottom: 20px;
}

/* 中间主内容区 */
.center-panel {
  flex: 1;
  background: #1d212d;
  padding: 24px 12px 24px 24px;
  overflow: hidden;
}

.preview-container {
  width: 100%;
  height: 100%;
  background: #1d212d;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow: hidden;
  min-height: 600px;

}

/* 左侧分镜列表 */
.left-panel {
  width: 300px;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  overflow-wrap: anywhere;
}

.left-panel-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.select-box {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.select-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

.select-option {
  background: #1d212d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  padding: 4px 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  cursor: pointer;
  outline: none;
}

.select-option:hover {
  border-color: rgba(255, 255, 255, 0.2);
}

.select-option:focus {
  border-color: rgba(64, 158, 255, 0.5);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}

.shots-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #1d212d;
}

.scene-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.scene-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.scene-shots {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shot-thumbnail {
  width: 100%;
  margin: 0 auto;
  aspect-ratio: 16/9;
  border: 2px solid transparent;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  background: rgba(0, 0, 0, 0.3);
}

.shot-thumbnail:hover {
  border-color: transparent;
  transform: translateY(-3px) scale(1.02);
}

.shot-thumbnail.active {
  border-color: transparent;
  transform: translateY(-2px) scale(1.01);
}



.thumbnail-number {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  z-index: 1;
}

.thumbnail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  background: #1d212d;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

.placeholder-icon {
  font-size: 24px;
}

/* 中间主预览区 */
.center-panel {
  flex: 1;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}



.preview-main {
  height: 400px;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: inset 0 0 50px rgba(0, 0, 0, 0.5);
}

.preview-main:hover {
  border-color: transparent;
  box-shadow:
    inset 0 0 50px rgba(0, 0, 0, 0.3),
    0 0 30px rgba(255, 255, 255, 0.05);
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 16px;
  background: #1d212d;
}

.play-controls {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

.play-btn {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.9), rgba(106, 134, 160, 0.9));
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 28px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 8px 24px rgba(136, 162, 185, 0.5),
    inset 0 1px 3px rgba(255, 255, 255, 0.3);
  animation: pulse 2s infinite;
}

.play-btn:hover {
  background: linear-gradient(135deg, rgba(136, 162, 185, 1), rgba(106, 134, 160, 1));
  transform: scale(1.15);
  box-shadow:
    0 12px 32px rgba(136, 162, 185, 0.7),
    inset 0 1px 5px rgba(255, 255, 255, 0.4);
}

@keyframes pulse {
  0%,
  100% {
    box-shadow:
      0 8px 24px rgba(136, 162, 185, 0.5),
      inset 0 1px 3px rgba(255, 255, 255, 0.3);
  }
  50% {
    box-shadow:
      0 12px 32px rgba(136, 162, 185, 0.7),
      inset 0 1px 3px rgba(255, 255, 255, 0.3);
  }
}

.play-icon {
  margin-left: 3px;
}

.shot-description {
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 20px 0 0 0;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  line-height: 1.6;
  min-height: auto;
  box-shadow: none;
  backdrop-filter: none;
  overflow-wrap: anywhere;
  position: relative;
}

.shot-description::before {
  display: none;
}

.shot-description:hover::before {
  display: none;
}

/* 右侧属性面板 */
.right-panel {
  width: 360px;
  background: #1d212d;
  border: none;
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  overflow-wrap: anywhere;
  border-radius: 8px;
}

.panel-section {
  margin-bottom: 24px;
}

.character-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 8px;
}

.character-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.character-name {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.scene-preview {
  width: 100%;
  aspect-ratio: 16/9;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 8px;
  overflow: hidden;
}

.scene-preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scene-preview-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.3);
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 500;
  border-radius: 6px;
}

.prompt-textarea {
  width: 100%;
  min-height: 120px;
  background: #292f3f;
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 12px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 8px;
  overflow-y: auto;
  box-sizing: border-box;
  resize: none;
  font-family: inherit;
  outline: none;
  transition: border-color 0.3s ease;
}

.prompt-textarea:focus {
  border-color: rgba(75, 85, 99, 0.7);
}

.word-count {
  text-align: right;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

/* 底部导航按钮 */
.navigation-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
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
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05));
  border-color: transparent;
  color: rgba(255, 255, 255, 0.7);
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1));
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.1);
}

/* 下一步按钮 */
.next-btn {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.1));
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
  border-color: transparent;
  color: white;
}

.next-btn:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.15));
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  border-color: transparent;
}

/* 重新生成按钮 */
.regenerate-btn {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.1));
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
  border-color: transparent;
  color: white;
}

.regenerate-btn:hover {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.15));
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  border-color: transparent;
}

/* 按钮点击效果 */
.nav-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* 底部导航栏 */
.bottom-nav {
  margin-top: 20px;
  padding: 16px;
  background: #1d212d;
  border: 1px solid transparent;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.shot-navigator {
  flex: 1;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 8px 0;
}

.nav-shot {
  width: 120px;
  height: 68px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.nav-shot:hover {
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.nav-shot.active {
  border-color: rgba(255, 255, 255, 0.7);
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.15);
}

.nav-shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nav-placeholder {
  width: 100%;
  height: 100%;
  background: #1d212d;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 600;
}

/* 分镜修改弹窗 - 重写样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.modal-container {
  width: 1000px;
  height: 700px;
  max-width: 90vw;
  max-height: 80vh;
  background: #1d212d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  overflow-y: auto;
  animation: slideIn 0.3s ease;
}

.modal-content {
  display: flex;
  gap: 24px;
  height: 100%;
}

/* 左侧控制面板 */
.modal-left-panel {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background: #1d212d;
  border-radius: 12px;
  border: none;
  box-sizing: border-box;
}

/* 右侧图片预览面板 */
.modal-right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  font-weight: 600;
}

/* 提示词和图片容器 */
.prompt-image-container {
  display: flex;
  gap: 12px; /* 提示词区域和右侧预览的间距 */
  align-items: flex-start;
}

.form-textarea {
  min-width: 290px;
  box-sizing: border-box; /* 包含 padding 和 border 在宽度内，防止溢出 */
  min-height: 120px;
  padding: 12px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.9);
  resize: vertical;
}

.form-textarea:focus {
  outline: none;
  border-color: rgba(100, 116, 139, 0.6);
  box-shadow: 0 0 0 2px rgba(100, 116, 139, 0.08);
}

/* 分镜图片预览 */
.shot-preview-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #1d212d; /* 容器背景 */
  border: none; /* 去掉外边框 */
  border-radius: 12px;
  padding: 12px;
  box-sizing: border-box;
}

.current-shot-image {
  width: 100%;
  height: 500px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shot-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.shot-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
}

.placeholder-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

/* 图片操作按钮 */
.image-actions {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
}

.action-btn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.7);
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn:hover {
  background: rgba(0, 0, 0, 0.9);
  color: white;
  transform: scale(1.05);
}

.favorite-btn:hover {
  color: #ffd700;
}

.download-btn:hover {
  color: #4ade80;
}

/* 参数区域 */
.parameters-section {
  /* 移除margin-bottom，使用.modal-content的gap控制间距 */
  display: flex;
  flex-direction: column;
}

/* 选择框 */
/* 选择框容器 */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.form-select {
  min-width: 290px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.9);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.6)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
}

.form-select:focus {
  outline: none;
  border-color: rgba(100, 116, 139, 0.6);
  box-shadow: 0 0 0 2px rgba(100, 116, 139, 0.2);
}

/* 参考图像区域 */
.reference-images {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.reference-image-item {
  width: 80px;
  height: 80px;
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
}

.reference-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  background: rgba(220, 38, 38, 0.9);
}

/* 上传按钮 */
.upload-item {
  width: 80px;
  height: 80px;
  border: 2px dashed rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-item:hover {
  border-color: rgba(255, 255, 255, 0.4);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.8);
}

.upload-icon {
  font-size: 20px;
  margin-bottom: 4px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: -20px;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.modal-title {
  font-size: 20px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-btn:hover {
  color: rgba(255, 255, 255, 0.9);
  transform: rotate(90deg);
}

.modal-content {
  display: flex;
  gap: 24px;
  height: 100%;
  align-items: flex-start;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-textarea {
  width: 100%;
  min-height: 120px;
  padding: 16px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  line-height: 1.6;
  resize: vertical;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(5px);
}

.form-row {
  display: flex;
  gap: 16px;
  align-items: flex-end;
}

.form-col {
  flex: 1;
}

.form-select {
  width: 20px;
  padding: 14px 16px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(5px);
}

.form-select:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

/* 参考图片上传区域 */
.reference-images {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.reference-image-item {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.reference-image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.reference-image-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 上传按钮 */
.upload-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px dashed rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.upload-item .upload-icon {
  font-size: 24px;
  color: rgba(255, 255, 255, 0.6);
}

.upload-item .upload-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

/* 参考图片移除按钮 */
.reference-image-remove {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reference-image-remove:hover {
  background: rgba(255, 0, 0, 0.8);
}

.hidden-input {
  display: none;
}

.shot-preview-actions {
  display: flex;
  width: 100%;
  justify-content: flex-end;
  padding: 0;
  margin-top: 12px; /* 置于图片下方并向右对齐 */
  box-sizing: border-box;
}

/* 移除不再使用的modal-footer样式 */
/* .modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
} */

/* 底部按钮 */
.update-btn, .confirm-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.update-btn {
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
}

.update-btn:hover {
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(47, 64, 88, 0.9));
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.confirm-btn {
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
}

.confirm-btn:hover {
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(47, 64, 88, 0.9));
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 分镜描述文本框 */
.shot-description {
  background-color: #292f3f;
  padding: 12px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  height: 120px;
  overflow-y: auto;
  box-sizing: border-box;
}

/* 分镜图片滚动容器 */
.shots-scroll-container {
  background-color: #292f3f;
  border-radius: 8px;
  padding: 12px;
  overflow: hidden;
  margin-top: auto;
}

.shots-scroll-wrapper {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 8px;
}

/* 隐藏水平滚动条 */
.shots-scroll-wrapper::-webkit-scrollbar {
  height: 6px;
}

.shots-scroll-wrapper::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.shots-scroll-wrapper::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.shots-scroll-wrapper::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.3);
}

.scroll-shot-item {
  position: relative;
  width: 140px;
  height: 80px;
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
  background-color: rgba(0, 0, 0, 0.2);
  margin: 0 3px;
}

.scroll-shot-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.scroll-shot-item.active {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.5);
}

.scroll-shot-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scroll-shot-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.3);
  color: rgba(255, 255, 255, 0.6);
  font-size: 24px;
  font-weight: 600;
}

.scroll-shot-index {
  position: absolute;
  bottom: 4px;
  right: 4px;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
}

/* 点击编辑提示 */
.edit-hint {
  position: absolute;
  bottom: 16px;
  right: 16px;
  background: rgba(136, 162, 185, 0.8);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.preview-main:hover .edit-hint {
  opacity: 1;
}

/* 动画 */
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
    transform: translateY(-20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(20, 20, 20, 0.7);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: rgba(136, 162, 185, 0.15);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(136, 162, 185, 0.25);
}

/* 弹窗内图片预览 */
.preview-image {
  cursor: pointer;
  transition: all 0.3s ease;
}

.preview-image:hover {
  transform: scale(1.01);
  box-shadow: 0 8px 24px rgba(75, 85, 99, 0.3);
}

/* 当前分镜图片显示 */
.current-shot-image {
  width: 100%;
  height: 340px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(41, 47, 63, 0.15);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #292f3f; /* 内部框背景 */
  box-sizing: border-box;
}

.shot-preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.shot-preview-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: #9ca3af;
  font-size: 0.875rem;
  background: #292f3f; /* 保持与内部框一致 */
  width: 100%;
  height: 100%;
}

.shot-preview-placeholder .placeholder-icon {
  font-size: 2rem;
}
</style>
