<template>
  <div class="step5-preview-wrapper">
    <!-- 顶部进度条 - 放在最外层，使用绝对定位覆盖整个容器顶部 -->
    <div class="progress-section">
      <div class="progress-container">
        <progress
          class="custom-progress"
          :value="progress"
          max="100"
        />
        <div class="progress-text">步骤 5/5: 视频生成</div>
      </div>
    </div>

    <div class="step5-preview">
    <!-- 主内容区 -->
    <div class="main-content main-container">


      <!-- 中间配置区 -->
      <div class="center-panel">
        <div class="main-content-inner">
          <div class="config-tabs">
            <!-- 标签页导航 -->
            <div class="tabs-nav">
              <button
                class="tab-btn"
                :class="{ active: activeTab === 'cover' }"
                @click="activeTab = 'cover'"
              >
                <div class="tab-label">
                  <span class="tab-icon">🎬</span>
                  <span>封面设置</span>
                </div>
              </button>
              <button
                class="tab-btn"
                :class="{ active: activeTab === 'subtitle' }"
                @click="activeTab = 'subtitle'"
              >
                <div class="tab-label">
                  <span class="tab-icon">📄</span>
                  <span>字幕设置</span>
                </div>
              </button>
              <button
                class="tab-btn"
                :class="{ active: activeTab === 'music' }"
                @click="activeTab = 'music'"
              >
                <div class="tab-label">
                  <span class="tab-icon">🎵</span>
                  <span>背景音乐</span>
                </div>
              </button>
              <button
                class="tab-btn"
                :class="{ active: activeTab === 'edit' }"
                @click="activeTab = 'edit'"
              >
                <div class="tab-label">
                  <span class="tab-icon">✂️</span>
                  <span>视频编辑</span>
                </div>
              </button>
            </div>

            <!-- 标签页内容 -->
            <div class="tabs-content">
              <!-- 封面设置 -->
              <div v-if="activeTab === 'cover'" class="config-content">
                <div class="cover-settings">
                  <div class="form-item">
                    <label class="form-label">视频比例</label>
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
                      <button
                        class="ratio-btn"
                        :class="{ active: config.videoRatio === '4:3' }"
                        @click="config.videoRatio = '4:3'"
                      >
                        4:3
                      </button>
                    </div>
                  </div>

                  <div class="form-item">
                    <label class="form-label">封面图片</label>
                    <div class="cover-image-section">
                      <input
                        type="file"
                        id="coverImage"
                        accept="image/*"
                        @change="handleCoverImageUpload"
                        class="hidden-input"
                      />
                      <label for="coverImage" class="cover-upload-btn">
                        <span class="upload-icon">📷</span>
                        <span>{{ config.coverImage ? '更换图片' : '上传图片' }}</span>
                      </label>
                      <div v-if="config.coverImage" class="cover-preview">
                        <img :src="config.coverImage" alt="封面预览" class="cover-preview-img">
                        <button class="remove-image-btn" @click="removeCoverImage">
                          <span>×</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="form-item">
                    <label class="form-label">封面标题</label>
                    <input
                      type="text"
                      v-model="config.coverTitle"
                      placeholder="输入封面标题"
                      class="setting-input"
                    />
                  </div>

                  <div class="form-item">
                    <label class="form-label">标题位置</label>
                    <div class="position-options">
                      <button
                        class="position-btn"
                        :class="{ active: config.titlePosition === 'top' }"
                        @click="config.titlePosition = 'top'"
                      >
                        顶部
                      </button>
                      <button
                        class="position-btn"
                        :class="{ active: config.titlePosition === 'center' }"
                        @click="config.titlePosition = 'center'"
                      >
                        居中
                      </button>
                      <button
                        class="position-btn"
                        :class="{ active: config.titlePosition === 'bottom' }"
                        @click="config.titlePosition = 'bottom'"
                      >
                        底部
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            <!-- 字幕设置 -->
              <div v-if="activeTab === 'subtitle'" class="config-content">
                <div class="subtitle-settings">
                  <div class="form-item">
                    <label class="setting-label">
                      <input
                        type="checkbox"
                        v-model="config.hasSubtitle"
                        class="custom-checkbox"
                      />
                      启用字幕
                    </label>
                  </div>

                  <div v-if="config.hasSubtitle" class="subtitle-styles">
                    <h4 class="subtitle-style-title">字幕样式</h4>
                    <div class="style-options-card">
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
                        <div class="style-option">
                          <div class="style-preview subtitle-style-4">科技感</div>
                          <span class="style-name">科技感</span>
                        </div>
                        <div class="style-option">
                          <div class="style-preview subtitle-style-5">电影风格</div>
                          <span class="style-name">电影风格</span>
                        </div>
                      </div>
                    </div>

                    <div class="subtitle-advanced">
                      <h4 class="subtitle-style-title">高级设置</h4>
                      
                      <div class="style-options-card">
                        <div class="form-item">
                          <label class="form-label">字体选择</label>
                          <select v-model="config.subtitleFont" class="setting-input">
                            <option value="Arial">Arial</option>
                            <option value="Helvetica">Helvetica</option>
                            <option value="Times New Roman">Times New Roman</option>
                            <option value="Courier New">Courier New</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Verdana">Verdana</option>
                          </select>
                        </div>

                        <div class="form-item">
                          <label class="form-label">字体大小: {{ config.subtitleSize }}px</label>
                          <input
                            type="range"
                            v-model.number="config.subtitleSize"
                            min="12"
                            max="36"
                            class="slider-input"
                          />
                        </div>

                        <div class="form-item">
                          <label class="form-label">字体颜色</label>
                          <input
                            type="color"
                            v-model="config.subtitleColor"
                            class="color-input"
                          />
                        </div>

                        <div class="form-item">
                          <label class="form-label">背景颜色</label>
                          <input
                            type="color"
                            v-model="config.subtitleBgColor"
                            class="color-input"
                          />
                        </div>

                        <div class="form-item">
                          <label class="form-label">位置</label>
                          <div class="position-options">
                            <button
                              class="position-btn"
                              :class="{ active: config.subtitlePosition === 'top' }"
                              @click="config.subtitlePosition = 'top'"
                            >
                              顶部
                            </button>
                            <button
                              class="position-btn"
                              :class="{ active: config.subtitlePosition === 'bottom' }"
                              @click="config.subtitlePosition = 'bottom'"
                            >
                              底部
                            </button>
                            <button
                              class="position-btn"
                              :class="{ active: config.subtitlePosition === 'custom' }"
                              @click="config.subtitlePosition = 'custom'"
                            >
                              自定义
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            <!-- 背景音乐 -->
              <div v-if="activeTab === 'music'" class="config-content">
                <div class="music-settings">
                  <div class="form-item">
                    <label class="form-label">音量调节</label>
                    <div class="volume-control">
                      <input
                        type="range"
                        v-model="config.bgmVolume"
                        min="0"
                        max="100"
                        class="volume-slider"
                      >
                      <span class="volume-value">{{ config.bgmVolume }}%</span>
                    </div>
                  </div>

                  <div class="form-item">
                    <label class="form-label">背景音乐列表</label>
                    <div class="music-list-card">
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
                        <button type="button" class="btn-primary btn-circle">
                          <span class="play-music-icon">▶</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            <!-- 视频编辑 -->
              <div v-if="activeTab === 'edit'" class="config-content">
                <div class="video-edit-settings">
                  <div class="form-item">
                    <label class="form-label">基础效果</label>
                    <div class="effect-options-card">
                      <div class="checkbox-group">
                        <div class="effect-option">
                          <input type="checkbox" id="fade" v-model="config.effects.fade" class="custom-checkbox" />
                          <label for="fade">淡入淡出</label>
                        </div>
                        <div class="effect-option">
                          <input type="checkbox" id="transition" v-model="config.effects.transition" class="custom-checkbox" />
                          <label for="transition">过渡动画</label>
                        </div>
                        <div class="effect-option">
                          <input type="checkbox" id="filter" v-model="config.effects.filter" class="custom-checkbox" />
                          <label for="filter">色彩滤镜</label>
                        </div>
                        <div class="effect-option">
                          <input type="checkbox" id="motionBlur" v-model="config.effects.motionBlur" class="custom-checkbox" />
                          <label for="motionBlur">动态模糊</label>
                        </div>
                        <div class="effect-option">
                          <input type="checkbox" id="vignette" v-model="config.effects.vignette" class="custom-checkbox" />
                          <label for="vignette">暗角效果</label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div v-if="config.effects.transition" class="form-item">
                    <label class="form-label">过渡效果</label>
                    <div class="effect-options-card">
                      <div class="transition-options">
                        <button
                          class="transition-btn"
                          :class="{ active: config.transitionType === 'crossfade' }"
                          @click="config.transitionType = 'crossfade'"
                        >
                          交叉淡入
                        </button>
                        <button
                          class="transition-btn"
                          :class="{ active: config.transitionType === 'slide' }"
                          @click="config.transitionType = 'slide'"
                        >
                          滑动
                        </button>
                        <button
                          class="transition-btn"
                          :class="{ active: config.transitionType === 'zoom' }"
                          @click="config.transitionType = 'zoom'"
                        >
                          缩放
                        </button>
                        <button
                          class="transition-btn"
                          :class="{ active: config.transitionType === 'wipe' }"
                          @click="config.transitionType = 'wipe'"
                        >
                          擦除
                        </button>
                        <button
                          class="transition-btn"
                          :class="{ active: config.transitionType === 'cube' }"
                          @click="config.transitionType = 'cube'"
                        >
                          立方体
                        </button>
                      </div>
                    </div>
                  </div>

                  <div v-if="config.effects.filter" class="form-item">
                    <label class="form-label">色彩滤镜</label>
                    <div class="effect-options-card">
                      <div class="filter-options">
                        <div class="filter-option">
                          <div class="filter-preview normal">正常</div>
                          <span class="filter-name">正常</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview vintage">复古</div>
                          <span class="filter-name">复古</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview sepia">褐色</div>
                          <span class="filter-name">褐色</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview blackWhite">黑白</div>
                          <span class="filter-name">黑白</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview cool">冷色调</div>
                          <span class="filter-name">冷色调</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview warm">暖色调</div>
                          <span class="filter-name">暖色调</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview vibrant">鲜艳</div>
                          <span class="filter-name">鲜艳</span>
                        </div>
                        <div class="filter-option">
                          <div class="filter-preview cinematic">电影感</div>
                          <span class="filter-name">电影感</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="form-item">
                    <label class="form-label">视频速度</label>
                    <div class="effect-options-card">
                      <div class="speed-control">
                        <span class="speed-label">慢</span>
                        <input
                          type="range"
                          v-model.number="config.videoSpeed"
                          min="0.5"
                          max="2"
                          step="0.1"
                          class="slider-input"
                        />
                        <span class="speed-value">{{ config.videoSpeed }}x</span>
                        <span class="speed-label">快</span>
                      </div>
                    </div>
                  </div>

                  <div class="form-item">
                    <label class="form-label">旋转</label>
                    <div class="effect-options-card">
                      <div class="rotation-control">
                        <button class="rotation-btn" @click="rotateVideo(-90)">
                          ↺
                        </button>
                        <span class="rotation-value">{{ config.rotation }}°</span>
                        <button class="rotation-btn" @click="rotateVideo(90)">
                          ↻
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 底部导航按钮 -->
          <div class="navigation-buttons">
            <button type="button" class="btn-primary btn-outline" @click="goToStep(4)">
              ← 上一步
            </button>
            <button type="button" class="btn-primary" @click="generateVideo">
              生成视频
            </button>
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
const router = useRouter()

// 计算进度条宽度
const progress = computed(() => (5 / 5) * 100)

// 活跃标签页
const activeTab = ref('cover')

// 配置项
const config = store.config

// 如果配置中没有effects属性，初始化它
if (!config.effects) {
  config.effects = {
    fade: false,
    transition: false,
    filter: false,
    motionBlur: false,
    vignette: false
  }
}

// 如果配置中没有字幕高级设置，初始化它们
if (!config.subtitleFont) config.subtitleFont = 'Arial'
if (!config.subtitleSize) config.subtitleSize = 18
if (!config.subtitleColor) config.subtitleColor = '#ffffff'
if (!config.subtitleBgColor) config.subtitleBgColor = 'rgba(0, 0, 0, 0.7)'
if (!config.subtitlePosition) config.subtitlePosition = 'bottom'

// 如果配置中没有视频编辑扩展设置，初始化它们
if (!config.transitionType) config.transitionType = 'crossfade'
if (!config.videoSpeed) config.videoSpeed = 1
if (!config.rotation) config.rotation = 0

// 封面图片处理
const handleCoverImageUpload = (event: Event) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    const file = input.files[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      config.coverImage = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}

const removeCoverImage = () => {
  config.coverImage = ''
}

// 视频旋转
const rotateVideo = (degrees: number) => {
  config.rotation = (config.rotation + degrees) % 360
}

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
  background: #1d212d;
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
  background: #1d212d;
}

/* 顶部进度条 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: #1d212d;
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

/* 中间配置区 */
.center-panel {
  flex: 1;
  background: #1d212d;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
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
  background: #292f3f;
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
  background: #3a4356;
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.tab-btn.active {
  background: #3a4356;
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
  background: #292f3f;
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

/* 位置选项 */
.position-options {
  display: flex;
  gap: 8px;
}

.position-btn {
  flex: 1;
  padding: 12px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.position-btn:hover {
  background: #3a4356;
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.position-btn.active {
  background: #292f3f;
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
}

/* 封面图片上传 */
.cover-image-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cover-upload-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(135deg, #88a2b9, #6a86a0);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cover-upload-btn:hover {
  background: linear-gradient(135deg, #7a94aa, #5a748c);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
}

.upload-icon {
  font-size: 18px;
}

.cover-preview {
  position: relative;
  width: 100%;
  height: 200px;
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-image-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 0, 0, 0.7);
  border: none;
  color: white;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.remove-image-btn:hover {
  background: rgba(255, 0, 0, 0.9);
  transform: scale(1.1);
}

/* 滑块输入 */
.slider-input {
  width: 100%;
  height: 6px;
  background: rgba(59, 130, 246, 0.2);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
}

.slider-input::-webkit-slider-thumb {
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

.slider-input::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 0 6px 16px rgba(136, 162, 185, 0.5);
}

/* 颜色输入 */
.color-input {
  width: 100%;
  height: 40px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  cursor: pointer;
  background: transparent;
}

/* 字幕高级设置 */
.subtitle-advanced {
  margin-top: 24px;
}

/* 过渡效果选项 */
.transition-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 8px;
}

.transition-btn {
  padding: 12px;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.transition-btn:hover {
  background: #3a4356;
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.transition-btn.active {
  background: #292f3f;
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
}

/* 滤镜选项 */
.filter-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
}

.filter-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.filter-preview {
  width: 100%;
  height: 80px;
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  color: white;
}

.filter-preview:hover {
  border-color: rgba(136, 162, 185, 0.8);
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
}

.filter-name {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
}

.filter-preview.normal {
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
}

.filter-preview.vintage {
  background: linear-gradient(45deg, #d4a76a, #a87c50);
  filter: sepia(50%) contrast(80%);
}

.filter-preview.sepia {
  background: linear-gradient(45deg, #704214, #d2b48c);
  filter: sepia(100%);
}

.filter-preview.blackWhite {
  background: linear-gradient(45deg, #333333, #999999);
  filter: grayscale(100%);
}

.filter-preview.cool {
  background: linear-gradient(45deg, #667eea, #764ba2);
  filter: hue-rotate(180deg) saturate(150%);
}

.filter-preview.warm {
  background: linear-gradient(45deg, #f093fb, #f5576c);
  filter: hue-rotate(-30deg) saturate(150%);
}

.filter-preview.vibrant {
  background: linear-gradient(45deg, #4facfe, #00f2fe);
  filter: saturate(200%) contrast(120%);
}

.filter-preview.cinematic {
  background: linear-gradient(45deg, #141e30, #243b55);
  filter: contrast(130%) brightness(90%);
}

/* 速度控制 */
.speed-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.speed-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
}

.speed-value {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  min-width: 40px;
  text-align: center;
}

/* 旋转控制 */
.rotation-control {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.rotation-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rotation-btn:hover {
  background: #3a4356;
  border-color: rgba(255, 255, 255, 0.5);
  transform: rotate(15deg);
}

.rotation-value {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 600;
  min-width: 50px;
  text-align: center;
}

/* 新增字幕样式 */
.subtitle-style-4 {
  background: rgba(0, 200, 255, 0.2);
  color: #00d4ff;
  border-color: rgba(0, 200, 255, 0.5);
  font-family: 'Courier New', monospace;
  text-shadow: 0 0 5px rgba(0, 200, 255, 0.8);
}

.subtitle-style-5 {
  background: rgba(0, 0, 0, 0.9);
  color: white;
  border-color: rgba(255, 215, 0, 0.5);
  font-family: 'Times New Roman', serif;
  font-style: italic;
  letter-spacing: 1px;
}

.ratio-btn {
  flex: 1;
  padding: 12px;
  background: #292f3f;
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
  background: #3a4356;
  border-color: rgba(255, 255, 255, 0.5);
  color: rgba(255, 255, 255, 0.9);
}

.ratio-btn.active {
  background: #292f3f;
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.1);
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

.style-options-card {
  background: #292f3f;
  border-radius: 12px;
  padding: 16px;
  margin-top: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  background: #292f3f;
  border: 2px solid rgba(136, 162, 185, 0.3);
  border-radius: 12px;
  padding: 8px;
  overflow-wrap: anywhere;
}

.music-list-card {
  background: #292f3f;
  border-radius: 12px;
  padding: 16px;
  margin-top: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  background: #292f3f;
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

.effect-options-card {
  background: #292f3f;
  border-radius: 12px;
  padding: 16px;
  margin-top: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.effect-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #292f3f;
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
  border-top: 1px solid transparent;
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
  border-color: transparent;
  color: #88a2b9;
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.25), rgba(106, 134, 160, 0.25));
  border-color: transparent;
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
  border-color: transparent;
}

/* 按钮点击效果 */
.nav-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* 自定义进度条样式 */
.progress-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.custom-progress {
  width: 100%;
  height: 10px;
  border-radius: 5px;
  background-color: rgba(136, 162, 185, 0.2);
  outline: none;
  -webkit-appearance: none;
}

.custom-progress::-webkit-progress-bar {
  background-color: rgba(136, 162, 185, 0.2);
  border-radius: 5px;
}

.custom-progress::-webkit-progress-value {
  background: linear-gradient(135deg, #88a2b9, #6d8da6, #557a95);
  border-radius: 5px;
}

.progress-text {
  margin-top: 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
}

/* 按钮样式 */
.btn-primary {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #88a2b9, #6d8da6);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #7a94aa, #5d7a92);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(136, 162, 185, 0.3);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 2px 6px rgba(136, 162, 185, 0.3);
}

.btn-primary.btn-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  padding: 0;
}

.btn-primary.btn-outline {
  background: transparent;
  border: 2px solid #88a2b9;
  color: #88a2b9;
}

.btn-primary.btn-outline:hover {
  background: linear-gradient(135deg, #88a2b9, #6d8da6);
  color: white;
}

/* 标签页样式 */
.tabs-nav {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.tabs-content {
  min-height: 300px;
}

/* 表单元素样式 */
.form-item {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

/* 复选框样式 */
.custom-checkbox {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(136, 162, 185, 0.5);
  border-radius: 4px;
  background-color: transparent;
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
  margin-right: 8px;
}

.custom-checkbox:checked {
  background-color: #88a2b9;
  border-color: #88a2b9;
}

.custom-checkbox:checked::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 面板头部样式 */
.panel-header {
  padding: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* 隐藏输入框 */
.hidden-input {
  display: none;
}

/* Element UI卡片组件样式覆盖 */
:deep(.el-card) {
  background: #292f3f;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

:deep(.el-card__header) {
  background: #292f3f;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

:deep(.el-card__body) {
  background: #292f3f;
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
