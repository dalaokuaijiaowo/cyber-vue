<template>
  <div class="step5-preview-wrapper">
    <!-- 顶部进度条 - 放在最外层，使用绝对定位覆盖整个容器顶部 -->
    <el-card class="progress-section" shadow="never" :body-style="{ padding: '10px 0', backgroundColor: 'rgba(26, 26, 26, 0.5)', border: 'none' }">
      <el-progress
        :percentage="progress"
        :stroke-width="10"
        :format="() => '步骤 5/5: 视频生成'"
        :color="['#88a2b9', '#6d8da6', '#557a95']"
      />
    </el-card>

    <el-container class="step5-preview">
    <!-- 主内容区 -->
    <el-container class="main-content main-container">
      <!-- 左侧预览区 -->
      <el-aside width="400px" class="left-panel">
        <el-card shadow="never" class="video-preview-card">
          <template #header>
            <h3 class="panel-title">视频预览</h3>
          </template>
          <div class="video-preview">
            <!-- 封面图片 -->
            <div class="preview-cover" @click="selectCoverImage">
              <img v-if="config.coverImage" :src="config.coverImage" alt="封面图片" class="cover-image" />
              <div v-else class="cover-placeholder">
                <el-icon class="placeholder-icon text-white"><Picture /></el-icon>
                <span>点击选择封面</span>
              </div>
            </div>

            <!-- 播放控制 -->
            <div class="play-controls">
              <el-button type="primary" circle>
                <el-icon class="play-icon text-white"><VideoPlay /></el-icon>
              </el-button>
            </div>

            <!-- 封面标题 -->
            <div class="cover-title-container">
              <el-input
                v-model="config.coverTitle"
                placeholder="输入封面标题"
                class="cover-title-input"
              />
            </div>
          </div>
        </el-card>
      </el-aside>

      <!-- 中间配置区 -->
      <el-main class="center-panel">
        <div class="main-content-inner">
          <el-tabs v-model="activeTab" class="config-tabs">
            <!-- 封面设置 -->
            <el-tab-pane name="cover">
              <template #label>
                <div class="tab-label">
                  <el-icon class="text-white"><VideoPlay /></el-icon>
                  <span>封面设置</span>
                </div>
              </template>
              <div class="config-content">
                <el-form class="cover-settings">
                  <el-form-item label="视频比例">
                    <div class="ratio-options">
                      <el-button
                        class="ratio-btn"
                        :type="config.videoRatio === '16:9' ? 'primary' : 'default'"
                        @click="config.videoRatio = '16:9'"
                      >
                        16:9
                      </el-button>
                      <el-button
                        class="ratio-btn"
                        :type="config.videoRatio === '9:16' ? 'primary' : 'default'"
                        @click="config.videoRatio = '9:16'"
                      >
                        9:16
                      </el-button>
                      <el-button
                        class="ratio-btn"
                        :type="config.videoRatio === '1:1' ? 'primary' : 'default'"
                        @click="config.videoRatio = '1:1'"
                      >
                        1:1
                      </el-button>
                    </div>
                  </el-form-item>

                  <el-form-item label="封面标题">
                    <el-input
                      v-model="config.coverTitle"
                      placeholder="输入封面标题"
                      class="setting-input"
                    />
                  </el-form-item>
                </el-form>
              </div>
            </el-tab-pane>

            <!-- 字幕设置 -->
            <el-tab-pane name="subtitle">
              <template #label>
                <div class="tab-label">
                  <el-icon class="text-white"><Document /></el-icon>
                  <span>字幕设置</span>
                </div>
              </template>
              <div class="config-content">
                <el-form class="subtitle-settings">
                  <el-form-item>
                    <label class="setting-label">
                      <el-checkbox v-model="config.hasSubtitle"></el-checkbox>
                      启用字幕
                    </label>
                  </el-form-item>

                  <div v-if="config.hasSubtitle" class="subtitle-styles">
                    <h4 class="subtitle-style-title">字幕样式</h4>
                    <el-card shadow="never" class="style-options-card">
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
                    </el-card>
                  </div>
                </el-form>
              </div>
            </el-tab-pane>

            <!-- 背景音乐 -->
            <el-tab-pane name="music">
              <template #label>
                <div class="tab-label">
                  <el-icon class="text-white"><Music /></el-icon>
                  <span>背景音乐</span>
                </div>
              </template>
              <div class="config-content">
                <el-form class="music-settings">
                  <el-form-item label="音量调节">
                    <div class="volume-control">
                      <el-slider v-model="config.bgmVolume" :min="0" :max="100" class="volume-slider"></el-slider>
                      <span class="volume-value">{{ config.bgmVolume }}%</span>
                    </div>
                  </el-form-item>

                  <el-form-item label="背景音乐列表">
                    <el-card shadow="never" class="music-list-card">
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
                        <el-button type="primary" circle>
                    <el-icon class="play-music-icon text-white"><VideoPlay /></el-icon>
                  </el-button>
                      </div>
                    </el-card>
                  </el-form-item>
                </el-form>
              </div>
            </el-tab-pane>

            <!-- 视频编辑 -->
            <el-tab-pane name="edit">
              <template #label>
                <div class="tab-label">
                  <el-icon class="text-white"><Crop /></el-icon>
                  <span>视频编辑</span>
                </div>
              </template>
              <div class="config-content">
                <el-form class="video-edit-settings">
                  <el-form-item label="视频效果">
                    <el-card shadow="never" class="effect-options-card">
                      <div class="effect-options">
                        <el-checkbox-group>
                          <div class="effect-option">
                            <el-checkbox label="淡入淡出"></el-checkbox>
                          </div>
                          <div class="effect-option">
                            <el-checkbox label="过渡动画"></el-checkbox>
                          </div>
                          <div class="effect-option">
                            <el-checkbox label="色彩滤镜"></el-checkbox>
                          </div>
                        </el-checkbox-group>
                      </div>
                    </el-card>
                  </el-form-item>
                </el-form>
              </div>
            </el-tab-pane>
          </el-tabs>

          <!-- 底部导航按钮 -->
          <div class="navigation-buttons">
            <el-button type="primary" plain @click="goToStep(4)">
              ← 上一步
            </el-button>
            <el-button type="primary" @click="generateVideo">
              生成视频
            </el-button>
          </div>
        </div>
      </el-main>
    </el-container>
    <!-- 封面图片选择器 -->
    <input type="file" ref="coverInput" accept="image/*" class="hidden-input" @change="handleCoverImageChange" />
  </el-container>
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
.step5-preview-wrapper {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.step5-preview {
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #333333 100%);
  padding-top: 70px; /* 为顶部进度条留出空间 */
  height: 100%;
  overflow: hidden;
}

/* 顶部进度条 */
.progress-section {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  border-radius: 0;
}

/* 顶部进度条 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: linear-gradient(135deg, rgba(75, 85, 99, 0.1), rgba(107, 114, 128, 0.1));
  border: 1px solid rgba(75, 85, 99, 0.2);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.progress-bar {
  height: 12px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(75, 85, 99, 0.3);
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4b5563, #6b7280, #9ca3af, #d1d5db);
  border-radius: 5px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 15px rgba(75, 85, 99, 0.6), 0 0 30px rgba(107, 114, 128, 0.4);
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
  height: 100%;
}

.main-content-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
}

/* 主容器 */
.main-container {
  height: calc(100vh - 150px); /* 减去进度条的高度 */
  min-height: 600px;
  width: 100%;
}

/* 左侧预览区 */
.left-panel {
  width: 100%;
  max-width: 400px;
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 20px;
  overflow-wrap: anywhere;
}

/* 中间配置区 */
.center-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
}

/* 配置标签页 */
.config-tabs {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 导航按钮 */
.navigation-buttons {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid rgba(136, 162, 185, 0.3);
  gap: 16px;
}

.panel-title {
  font-size: 18px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(75, 85, 99, 0.3);
}

/* 视频预览 */
.video-preview {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: linear-gradient(135deg, rgba(30, 30, 30, 0.9), rgba(45, 55, 72, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.1));
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(255, 255, 255, 0.1);
}

.play-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 32px rgba(255, 255, 255, 0.15);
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
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: white;
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  outline: none;
  transition: all 0.3s ease;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.cover-title-input:focus {
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

/* 中间配置区 */
.center-panel {
  flex: 1;
  background: rgba(26, 26, 26, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.tab-btn {
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.tab-btn.active {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.15));
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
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
  background: rgba(26, 26, 26, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  color: white;
  font-size: 14px;
  outline: none;
  transition: all 0.3s ease;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.setting-input:focus {
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
}

/* 复选框 */
.setting-checkbox {
  margin-right: 8px;
  accent-color: rgba(255, 255, 255, 0.5);
}

/* 视频比例选项 */
.ratio-options {
  display: flex;
  gap: 8px;
}

.ratio-btn {
  flex: 1;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.ratio-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.ratio-btn.active {
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.8), rgba(109, 141, 166, 0.8));
  border-color: rgba(136, 162, 185, 0.8);
  color: white;
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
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
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.style-preview:hover {
  border-color: rgba(136, 162, 185, 0.8);
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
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
  background: linear-gradient(135deg, #88a2b9, #6a86a0);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
  transition: all 0.3s ease;
}

.volume-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 6px 16px rgba(136, 162, 185, 0.5);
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
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 12px;
  padding: 8px;
  overflow-wrap: anywhere;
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
  background: rgba(136, 162, 185, 0.2);
}

.music-item.active {
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.2), rgba(136, 162, 185, 0.2));
  border: 2px solid rgba(136, 162, 185, 0.5);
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
  background: rgba(136, 162, 185, 0.2);
  border: 2px solid rgba(136, 162, 185, 0.4);
  border-radius: 50%;
  color: #88a2b9;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-music-btn:hover {
  background: linear-gradient(135deg, #88a2b9, #6a86a0);
  border-color: rgba(136, 162, 185, 0.8);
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
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.effect-option:hover {
  border-color: rgba(136, 162, 185, 0.8);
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
  border-top: 1px solid rgba(136, 162, 185, 0.3);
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
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.15), rgba(106, 134, 160, 0.15));
  border-color: rgba(136, 162, 185, 0.4);
  color: #88a2b9;
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.25), rgba(106, 134, 160, 0.25));
  border-color: rgba(136, 162, 185, 0.7);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(136, 162, 185, 0.3);
}

/* 下一步按钮 */
.next-btn {
  background: linear-gradient(135deg, #88a2b9, #6a86a0);
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
  color: white;
}

.next-btn:hover {
  background: linear-gradient(135deg, #7a94aa, #5a748c);
  box-shadow: 0 6px 20px rgba(136, 162, 185, 0.4);
  transform: translateY(-2px);
  border-color: rgba(136, 162, 185, 0.5);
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
  background: rgba(20, 20, 20, 0.7);
  border-radius: 3px;
}

.music-list::-webkit-scrollbar-thumb {
  background: rgba(136, 162, 185, 0.15);
  border-radius: 3px;
}

.music-list::-webkit-scrollbar-thumb:hover {
  background: rgba(136, 162, 185, 0.25);
}
</style>
