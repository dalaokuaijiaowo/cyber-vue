<template>
  <div class="step5-preview">
    <!-- 顶部进度条 -->
    <div class="progress-section">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <div class="progress-text">步骤 5/5: 视频预览</div>
    </div>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧预览区 -->
      <div class="left-panel">
        <h3 class="panel-title">视频预览</h3>
        <div class="video-preview">
          <!-- 封面图片 -->
          <div class="preview-cover" @click="selectCoverImage">
            <img v-if="config.coverImage" :src="config.coverImage" alt="封面图片" class="cover-image" />
            <div v-else class="cover-placeholder">
              <span class="placeholder-icon">🖼️</span>
              <span>点击选择封面</span>
            </div>
          </div>

          <!-- 播放控制 -->
          <div class="play-controls">
            <button class="play-btn">
              <span class="play-icon">▶</span>
            </button>
          </div>

          <!-- 封面标题 -->
          <div class="cover-title-container">
            <input
              type="text"
              v-model="config.coverTitle"
              placeholder="输入封面标题"
              class="cover-title-input"
            />
          </div>
        </div>
      </div>

      <!-- 中间配置区 -->
      <div class="center-panel">
        <div class="config-tabs">
          <!-- 封面设置 -->
          <div
            class="tab-btn"
            :class="{ active: activeTab === 'cover' }"
            @click="activeTab = 'cover'"
          >
            🎬 封面设置
          </div>

          <!-- 字幕设置 -->
          <div
            class="tab-btn"
            :class="{ active: activeTab === 'subtitle' }"
            @click="activeTab = 'subtitle'"
          >
            📝 字幕设置
          </div>

          <!-- 背景音乐 -->
          <div
            class="tab-btn"
            :class="{ active: activeTab === 'music' }"
            @click="activeTab = 'music'"
          >
            🎵 选择背景音乐
          </div>

          <!-- 视频编辑 -->
          <div
            class="tab-btn"
            :class="{ active: activeTab === 'edit' }"
            @click="activeTab = 'edit'"
          >
            ✂️ 视频编辑
          </div>
        </div>

        <!-- 配置内容 -->
        <div class="config-content">
          <!-- 封面设置 -->
          <div v-if="activeTab === 'cover'" class="cover-settings">
            <div class="setting-group">
              <label class="setting-label">视频比例</label>
              <div class="ratio-options">
                <button
                  class="ratio-btn"
                  :class="{ active: config.videoRatio === '16:9' }"
                  @click="config.videoRatio = '16:9'"
                >
                  16:9
                </button>
                <button
                  class="ratio-btn"
                  :class="{ active: config.videoRatio === '9:16' }"
                  @click="config.videoRatio = '9:16'"
                >
                  9:16
                </button>
                <button
                  class="ratio-btn"
                  :class="{ active: config.videoRatio === '1:1' }"
                  @click="config.videoRatio = '1:1'"
                >
                  1:1
                </button>
              </div>
            </div>

            <div class="setting-group">
              <label class="setting-label">封面标题</label>
              <input
                type="text"
                v-model="config.coverTitle"
                placeholder="输入封面标题"
                class="setting-input"
              />
            </div>
          </div>

          <!-- 字幕设置 -->
          <div v-if="activeTab === 'subtitle'" class="subtitle-settings">
            <div class="setting-group">
              <label class="setting-label">
                <input
                  type="checkbox"
                  v-model="config.hasSubtitle"
                  class="setting-checkbox"
                />
                启用字幕
              </label>
            </div>

            <div v-if="config.hasSubtitle" class="subtitle-styles">
              <h4 class="subtitle-style-title">字幕样式</h4>
              <div class="style-options">
                <div class="style-option">
                  <div class="style-preview no-subtitle">无字幕</div>
                  <span class="style-name">无字幕</span>
                </div>
                <div class="style-option">
                  <div class="style-preview subtitle-style-1">标题样式</div>
                  <span class="style-name">标题样式</span>
                </div>
                <div class="style-option">
                  <div class="style-preview subtitle-style-2">标准样式</div>
                  <span class="style-name">标准样式</span>
                </div>
                <div class="style-option">
                  <div class="style-preview subtitle-style-3">新酷样式</div>
                  <span class="style-name">新酷样式</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 背景音乐 -->
          <div v-if="activeTab === 'music'" class="music-settings">
            <div class="setting-group">
              <label class="setting-label">音量调节</label>
              <div class="volume-control">
                <input
                  type="range"
                  v-model.number="config.bgmVolume"
                  min="0"
                  max="100"
                  class="volume-slider"
                />
                <span class="volume-value">{{ config.bgmVolume }}%</span>
              </div>
            </div>

            <div class="setting-group">
              <label class="setting-label">背景音乐列表</label>
              <div class="music-list">
                <div
                  v-for="music in bgmList"
                  :key="music.id"
                  class="music-item"
                  :class="{ active: config.bgmId === music.id }"
                  @click="selectMusic(music.id)"
                >
                  <div class="music-info">
                    <span class="music-name">{{ music.name }}</span>
                  </div>
                  <button class="play-music-btn">
                    <span class="play-music-icon">▶</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 视频编辑 -->
          <div v-if="activeTab === 'edit'" class="video-edit-settings">
            <div class="setting-group">
              <h4 class="edit-section-title">视频效果</h4>
              <div class="effect-options">
                <div class="effect-option">
                  <span class="effect-name">淡入淡出</span>
                  <input type="checkbox" class="setting-checkbox" />
                </div>
                <div class="effect-option">
                  <span class="effect-name">过渡动画</span>
                  <input type="checkbox" class="setting-checkbox" />
                </div>
                <div class="effect-option">
                  <span class="effect-name">色彩滤镜</span>
                  <input type="checkbox" class="setting-checkbox" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航按钮 -->
    <div class="navigation-buttons">
      <button class="nav-btn prev-btn" @click="goToStep(4)">
        ← 上一步
      </button>
      <button class="nav-btn next-btn" @click="generateVideo">
        生成视频
      </button>
    </div>

    <!-- 封面图片选择器 -->
    <input
      type="file"
      ref="coverInput"
      accept="image/*"
      class="hidden-input"
      @change="handleCoverImageChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'

const store = useProjectStore()
const router = useRouter()

// 计算进度条宽度
const progress = computed(() => (5 / 5) * 100)

// 活跃标签页
const activeTab = ref('cover')

// 封面图片选择器
const coverInput = ref<HTMLInputElement | null>(null)

// 配置项
const config = store.config

// 背景音乐列表
const bgmList = ref([
  { id: 'bgm-01', name: '背景音乐1' },
  { id: 'bgm-02', name: '背景音乐2' },
  { id: 'bgm-03', name: '背景音乐3' },
  { id: 'bgm-04', name: '背景音乐4' },
  { id: 'bgm-05', name: '背景音乐5' },
  { id: 'bgm-06', name: '背景音乐6' },
  { id: 'bgm-07', name: '背景音乐7' },
  { id: 'bgm-08', name: '背景音乐8' },
  { id: 'bgm-09', name: '背景音乐9' },
  { id: 'bgm-10', name: '背景音乐10' },
])

// 选择封面图片
const selectCoverImage = () => {
  coverInput.value?.click()
}

// 处理封面图片变化
const handleCoverImageChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const file = target.files[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      store.config.coverImage = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

// 选择背景音乐
const selectMusic = (musicId: string) => {
  store.config.bgmId = musicId
}

// 跳转到指定步骤
const goToStep = (step: number) => {
  store.setStep(step)
  // 根据步骤数映射到正确的路由路径
  const stepRoutes: { [key: number]: string } = {
    1: '/project/breakdown',
    2: '/project/assets',
    3: '/project/edit',
    4: '/project/storyboard',
    5: '/project/preview'
  }
  router.push(stepRoutes[step] || '/project/breakdown')
}

// 生成视频
const generateVideo = () => {
  try {
    // 调用store生成视频
    store.generateVideo()
    alert('视频生成成功！')
    // 跳转到首页
    router.push('/')
  } catch (error) {
    alert((error as Error).message)
  }
}
</script>

<style scoped>
.step5-preview {
  padding: 20px;
  background: rgba(15, 23, 42, 0.9);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

/* 顶部进度条 */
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
  text-align: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
}

/* 主内容区 */
.main-content {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
}

/* 左侧预览区 */
.left-panel {
  flex: 1;
  background: rgba(30, 30, 30, 0.8);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 20px;
}

.panel-title {
  font-size: 18px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(59, 130, 246, 0.3);
}

/* 视频预览 */
.video-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9));
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  overflow: hidden;
}

/* 封面图片 */
.preview-cover {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cover-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.6);
}

.placeholder-icon {
  font-size: 48px;
}

/* 播放控制 */
.play-controls {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.play-btn {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(20, 184, 166, 0.9));
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.4);
}

.play-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.6);
}

/* 封面标题 */
.cover-title-container {
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
}

.cover-title-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.7);
  border: 2px solid rgba(59, 130, 246, 0.4);
  border-radius: 8px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  outline: none;
  transition: all 0.3s ease;
}

.cover-title-input:focus {
  border-color: rgba(59, 130, 246, 0.8);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}

/* 中间配置区 */
.center-panel {
  flex: 1;
  background: rgba(30, 30, 30, 0.8);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 16px;
  padding: 20px;
}

/* 配置标签页 */
.config-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  overflow-x: auto;
  padding-bottom: 8px;
  border-bottom: 2px solid rgba(59, 130, 246, 0.3);
}

.tab-btn {
  padding: 12px 20px;
  background: rgba(59, 130, 246, 0.1);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.tab-btn:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.tab-btn.active {
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  border-color: rgba(59, 130, 246, 0.8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

/* 配置内容 */
.config-content {
  min-height: 300px;
}

/* 设置组 */
.setting-group {
  margin-bottom: 24px;
}

.setting-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
}

/* 设置输入框 */
.setting-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(15, 23, 42, 0.8);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  color: white;
  font-size: 14px;
  outline: none;
  transition: all 0.3s ease;
}

.setting-input:focus {
  border-color: rgba(59, 130, 246, 0.8);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
}

/* 复选框 */
.setting-checkbox {
  margin-right: 8px;
  accent-color: #3b82f6;
}

/* 视频比例选项 */
.ratio-options {
  display: flex;
  gap: 8px;
}

.ratio-btn {
  flex: 1;
  padding: 12px;
  background: rgba(59, 130, 246, 0.1);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.ratio-btn:hover {
  background: rgba(59, 130, 246, 0.2);
  border-color: rgba(59, 130, 246, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.ratio-btn.active {
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  border-color: rgba(59, 130, 246, 0.8);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

/* 字幕样式 */
.subtitle-styles {
  margin-top: 16px;
}

.subtitle-style-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 12px;
}

.style-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}

.style-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.style-preview {
  width: 100%;
  height: 60px;
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.style-preview:hover {
  border-color: rgba(59, 130, 246, 0.8);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.style-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.no-subtitle {
  background: rgba(59, 130, 246, 0.1);
  color: rgba(255, 255, 255, 0.7);
}

.subtitle-style-1 {
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border-color: rgba(59, 130, 246, 0.5);
}

.subtitle-style-2 {
  background: rgba(0, 0, 0, 0.8);
  color: #3b82f6;
  border-color: rgba(59, 130, 246, 0.5);
  font-family: 'Arial', sans-serif;
}

.subtitle-style-3 {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(20, 184, 166, 0.8));
  color: white;
  border-color: rgba(59, 130, 246, 0.8);
  font-family: 'Courier New', monospace;
}

/* 音量控制 */
.volume-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.volume-slider {
  flex: 1;
  height: 6px;
  background: rgba(59, 130, 246, 0.2);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
}

.volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  transition: all 0.3s ease;
}

.volume-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 6px 16px rgba(59, 130, 246, 0.5);
}

.volume-value {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
  min-width: 50px;
}

/* 背景音乐列表 */
.music-list {
  max-height: 300px;
  overflow-y: auto;
  background: rgba(15, 23, 42, 0.8);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 12px;
  padding: 8px;
}

.music-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 4px;
}

.music-item:last-child {
  margin-bottom: 0;
}

.music-item:hover {
  background: rgba(59, 130, 246, 0.2);
}

.music-item.active {
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(20, 184, 166, 0.2));
  border: 2px solid rgba(59, 130, 246, 0.5);
}

.music-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.music-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.play-music-btn {
  width: 32px;
  height: 32px;
  background: rgba(59, 130, 246, 0.2);
  border: 2px solid rgba(59, 130, 246, 0.4);
  border-radius: 50%;
  color: #3b82f6;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-music-btn:hover {
  background: linear-gradient(135deg, #3b82f6, #14b8a6);
  border-color: rgba(59, 130, 246, 0.8);
  color: white;
}

/* 视频编辑设置 */
.edit-section-title {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 12px;
}

.effect-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.effect-option {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(15, 23, 42, 0.8);
  border: 2px solid rgba(59, 130, 246, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.effect-option:hover {
  border-color: rgba(59, 130, 246, 0.8);
}

.effect-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

/* 底部导航按钮 */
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

/* 隐藏输入框 */
.hidden-input {
  display: none;
}

/* 滚动条样式 */
.music-list::-webkit-scrollbar {
  width: 6px;
}

.music-list::-webkit-scrollbar-track {
  background: rgba(59, 130, 246, 0.1);
  border-radius: 3px;
}

.music-list::-webkit-scrollbar-thumb {
  background: rgba(59, 130, 246, 0.5);
  border-radius: 3px;
}

.music-list::-webkit-scrollbar-thumb:hover {
  background: rgba(59, 130, 246, 0.7);
}
</style>
