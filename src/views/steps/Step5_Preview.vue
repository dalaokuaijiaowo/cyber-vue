<template>
  <div class="step5-preview-wrapper">
    <div class="global-step-container">
       <StepIndicator :current-step="5" />
    </div>

    <main class="center-panel custom-scroll">
       
      <section class="nav-card">
        <div class="tabs-capsule-container">
          <button class="tab-capsule" :class="{ active: activeTab === 'cover' }" @click="activeTab = 'cover'">
            <span class="tab-icon">🎬</span> <span>封面设置</span>
          </button>
          <button class="tab-capsule" :class="{ active: activeTab === 'subtitle' }" @click="activeTab = 'subtitle'">
            <span class="tab-icon">📄</span> <span>字幕设置</span>
          </button>
          <button class="tab-capsule" :class="{ active: activeTab === 'music' }" @click="activeTab = 'music'">
            <span class="tab-icon">🎵</span> <span>背景音乐</span>
          </button>
          <button class="tab-capsule" :class="{ active: activeTab === 'edit' }" @click="activeTab = 'edit'">
            <span class="tab-icon">✂️</span> <span>视频编辑</span>
          </button>
        </div>
      </section>

      <section class="preview-card">
        <div class="preview-stage">
           <div class="preview-content" :style="{ aspectRatio: config.videoRatio ? config.videoRatio.replace(':', '/') : '16/9' }">
              <img 
                :src="config.coverImage || previewAsset" 
                class="stage-image"
              />
              
              <div v-if="config.hasSubtitle && activeTab === 'subtitle'" 
                   class="subtitle-layer" 
                   :style="getSubtitleStyle()">
                预览字幕效果 Text Preview
              </div>

              <div v-if="activeTab === 'cover'" class="cover-title-layer" :class="config.titlePosition">
                <h2 class="preview-title">{{ config.coverTitle }}</h2>
              </div>
           </div>
        </div>
      </section>
      <section class="thumbnail-strip-card">
        <div class="thumbnail-track-container">
           <button class="nav-arrow left">‹</button>
           
           <div class="thumbnail-scroll-area">
              <div v-for="i in 8" :key="i" class="thumbnail-box" :class="{ active: i === 1 }">
                 <img :src="previewAsset" alt="缩略图" />
              </div>
           </div>
           
           <button class="nav-arrow right">›</button>
        </div>
      </section>

      <div class="configuration-area">
        
        <template v-if="activeTab === 'cover'">
          <div class="pure-input-group">
            <label class="pure-label">封面标题</label>
            <input 
              type="text" 
              v-model="config.coverTitle" 
              placeholder="请输入视频封面主标题..." 
              class="glass-input" 
              maxlength="30"
            />
            </div>
          <div class="style-section mt-4">
             <label class="pure-label mb-2">选择标题样式</label>
             
             <div class="ratio-grid">
                <button class="ratio-card" :class="{ active: currentCoverStyle === 'standard' }" @click="setCoverStyle('standard')">标准白</button>
                <button class="ratio-card" :class="{ active: currentCoverStyle === 'tech' }" @click="setCoverStyle('tech')">科技蓝</button>
                <button class="ratio-card" :class="{ active: currentCoverStyle === 'movie' }" @click="setCoverStyle('movie')">电影感</button>
                <button class="ratio-card" :class="{ active: currentCoverStyle === 'retro' }" @click="setCoverStyle('retro')">综艺体</button>
             </div>
          </div>
        </template>

        <template v-if="activeTab === 'subtitle'">
          <section class="functional-card">
            <div class="card-header flex-between">
              <span>字幕生成</span>
              <label class="toggle-switch">
                <input type="checkbox" v-model="config.hasSubtitle">
                <span class="slider"></span>
              </label>
            </div>
            
            <div class="style-grid" v-if="config.hasSubtitle">
              <button class="grid-item-box" :class="{active: currentSubtitleStyle === 'standard'}" @click="setSubtitleStyle('standard')">
                <span class="font-preview" style="font-family: Arial">标准白</span>
              </button>
              <button class="grid-item-box" :class="{active: currentSubtitleStyle === 'tech'}" @click="setSubtitleStyle('tech')">
                <span class="font-preview" style="font-family: 'Courier New'; color: #00d4ff;">科技蓝</span>
              </button>
              <button class="grid-item-box" :class="{active: currentSubtitleStyle === 'movie'}" @click="setSubtitleStyle('movie')">
                <span class="font-preview" style="font-family: serif; color: #ffd700;">电影感</span>
              </button>
              <button class="grid-item-box" :class="{active: currentSubtitleStyle === 'retro'}" @click="setSubtitleStyle('retro')">
                <span class="font-preview" style="font-weight: 900;">综艺体</span>
              </button>
            </div>
            <div v-else class="empty-state-text">
              字幕生成已关闭，视频将不包含字幕轨道。
            </div>
          </section>
        </template>

        <template v-if="activeTab === 'music'">
          <section class="functional-card">
             <div class="card-header flex-between">
                <span>背景音乐</span>
                <div class="volume-control-mini">
                    <span>🔊</span>
                    <input type="range" v-model="config.bgmVolume" min="0" max="100" class="mini-slider" title="音量调节">
                    <span class="vol-text">{{ config.bgmVolume }}%</span>
                </div>
             </div>

             <div class="music-list-container custom-scroll">
                <div class="music-row" :class="{ 'active-gradient': !config.bgmId }" @click="config.bgmId = ''">
                   <div class="row-left">
                      <span class="icon">🚫</span>
                      <span>无背景音乐</span>
                   </div>
                   <div class="row-right" v-if="!config.bgmId">
                      <span class="tag-capsule">使用中</span>
                   </div>
                </div>
                
                <div v-for="m in bgmList" :key="m.id" 
                  class="music-row" 
                  :class="{ 'active-gradient': config.bgmId === m.id }"
                  @click="selectMusic(m.id)">
                   <div class="row-left">
                      <span class="icon">🎵</span>
                      <div class="meta">
                        <span class="name">{{ m.name }}</span>
                        <span class="duration">03:45</span>
                      </div>
                   </div>
                   <div class="row-right">
                      <span v-if="config.bgmId === m.id" class="tag-capsule">使用中</span>
                      <button class="play-icon-btn">▶</button>
                   </div>
                </div>
             </div>
          </section>
        </template>

        <template v-if="activeTab === 'edit'">
            <section class="functional-card">
                <div class="card-header">画面与特效</div>
                
                <div class="setting-group">
                    <label class="row-label">基础滤镜</label>
                    <div class="grid-options col-2">
                        <label class="checkbox-btn">
                            <input type="checkbox" v-model="config.effects.fade"> 
                            <span>淡入淡出</span>
                        </label>
                        <label class="checkbox-btn">
                            <input type="checkbox" v-model="config.effects.transition"> 
                            <span>智能转场</span>
                        </label>
                        <label class="checkbox-btn">
                            <input type="checkbox" v-model="config.effects.motionBlur"> 
                            <span>动态模糊</span>
                        </label>
                        <label class="checkbox-btn">
                            <input type="checkbox" v-model="config.effects.vignette"> 
                            <span>电影暗角</span>
                        </label>
                    </div>
                </div>

                <div class="setting-group mt-4">
                    <div class="flex-between mb-2">
                        <label class="row-label">播放倍速</label>
                        <span class="value-tag">{{ config.videoSpeed }}x</span>
                    </div>
                    <input type="range" v-model.number="config.videoSpeed" min="0.5" max="2.0" step="0.1" class="glass-slider full-width" />
                </div>

                <div class="setting-group mt-4">
                    <label class="row-label">画面旋转</label>
                    <div class="grid-options col-2">
                        <button class="grid-btn" @click="rotateVideo(-90)">↺ 向左 90°</button>
                        <button class="grid-btn" @click="rotateVideo(90)">↻ 向右 90°</button>
                    </div>
                </div>
            </section>
        </template>

      </div>

      <div class="panel-footer-fixed">
        <button type="button" class="btn-card-style" @click="goToStep(4)">
          上一步
        </button>
        <button type="button" class="btn-primary-glow" @click="generateVideo">
          ✨ 开始生成视频
        </button>
      </div>

    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { CSSProperties } from 'vue' 
import { useProjectStore } from '../../stores/project'
import StepIndicator from '../../components/ui/StepIndicator.vue'

const store = useProjectStore()
const router = useRouter()
const activeTab = ref('cover')
const config = store.config
const currentSubtitleStyle = ref('standard')
const currentCoverStyle = ref('standard')

const previewAsset = computed(() => {
  return new URL(`../../assets/img/timelover16_9.png`, import.meta.url).href
})

// 设置封面标题样式的方法
const setCoverStyle = (style: string) => {
  currentCoverStyle.value = style
  // 这里可以添加更多逻辑，比如改变 config.coverTitleColor 等
}

const setSubtitleStyle = (style: string) => {
  currentSubtitleStyle.value = style
  // 根据选中的风格，自动修改 config 里的具体数值
  switch (style) {
    case 'standard':
      config.subtitleFont = 'Arial'; config.subtitleColor = '#ffffff'; break
    case 'tech':
      config.subtitleFont = 'Courier New'; config.subtitleColor = '#00d4ff'; break
    case 'movie':
      config.subtitleFont = 'Times New Roman'; config.subtitleColor = '#ffd700'; break
    case 'retro':
      config.subtitleFont = 'Verdana'; config.subtitleColor = '#000000'; break
  }
}
// 辅助方法：动态生成字幕样式
const getSubtitleStyle = (): CSSProperties => {
  return {
    fontFamily: config.subtitleFont,
    fontSize: config.subtitleSize + 'px',
    color: config.subtitleColor,
    backgroundColor: config.subtitleBgColor,
    position: 'absolute', // 现在 TS 知道这是合法的 CSS position 值
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '8px 16px',
    borderRadius: '8px',
    textAlign: 'center', // 这里的 center 也会被正确识别
    width: '80%',
    top: config.subtitlePosition === 'top' ? '10%' : (config.subtitlePosition === 'custom' ? '50%' : 'auto'),
    bottom: config.subtitlePosition === 'bottom' ? '10%' : 'auto',
    ...(config.subtitlePosition === 'custom' ? { top: '50%', transform: 'translate(-50%, -50%)' } : {})
  }
}

// 初始化配置：更健壮的默认值检查
if (!config.effects) {
  config.effects = { fade: false, transition: false, filter: false, motionBlur: false, vignette: false }
}
if (!config.subtitleFont) config.subtitleFont = 'Arial'
if (!config.subtitleSize) config.subtitleSize = 24 // 增大默认字号
if (!config.subtitleColor) config.subtitleColor = '#ffffff'
if (!config.subtitleBgColor) config.subtitleBgColor = 'rgba(0, 0, 0, 0.6)'
if (!config.subtitlePosition) config.subtitlePosition = 'bottom'
if (!config.videoSpeed) config.videoSpeed = 1
if (!config.bgmVolume) config.bgmVolume = 50

// 交互逻辑：封面上传处理
// const handleCoverImageUpload = (event: Event) => {
//   const input = event.target as HTMLInputElement
//   if (input.files && input.files[0]) {
//     const file = input.files[0]
//     const reader = new FileReader()
//     reader.onload = (e) => { config.coverImage = e.target?.result as string }
//     reader.readAsDataURL(file)
//   }
// }

// 视频旋转逻辑简化
const rotateVideo = (deg: number) => { config.rotation = (config.rotation || 0) + deg }

const selectMusic = (id: string) => { config.bgmId = id }

// 模拟数据：使用 Array.from 快速生成列表，代码更简洁
const bgmList = ref(Array.from({ length: 10 }, (_, i) => ({ id: `bgm-${i+1}`, name: `Cinematic Epic Music ${i+1}` })))

// 路由与生成逻辑
const goToStep = (step: number) => {
  store.setStep(step)
  router.push('/project/storyboard') // 明确指向上一步：分镜设计
}

const generateVideo = () => {
  store.generateVideo()
  router.push('/')
}
</script>

<style scoped>
/* 容器重置 */
.step5-preview-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: rgb(28, 33, 45); /* 整体深色背景 */
  overflow: hidden;
}

/* Layer 1: 全局进度条容器 */
.global-step-container {
  padding: 24px 0;
  background: transparent;
  flex-shrink: 0;
}

/* 主工作区 - Flex Column 布局 */
.center-panel {
  flex: 1;
  width: 100%;
  max-width: 1200px; /* 限制最大宽，保持精致 */
  margin: 0 auto;
  padding: 0 20px 120px 20px; /* 底部留白给 Footer */
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px; /* 卡片间距 */
}

/* Layer 2: 胶囊导航 (Tab Navigation) */
.nav-card {
  display: flex;
  justify-content: center;
  margin-bottom: 8px; /* 增加一点下边距，让它与下方的大图有呼吸感 */
}

/* 核心优化：胶囊底座 (The Track) */
.tabs-capsule-container {
  display: inline-flex;
  gap: 6px; /* 按钮之间的间距稍微收紧 */
  background:rgb(40, 47, 63);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
}

.tab-capsule {
  position: relative;
  width: 240px;
  height: 40px;
  border-radius: 12px; /* 按钮圆角略小于容器圆角，视觉更协调 */
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.tab-capsule:hover { 
  color: white; 
  background: rgba(255, 255, 255, 0.05); /* 悬停时微微发亮 */
}

/* 选中态 */
.tab-capsule.active {
  background: linear-gradient(90deg, #D8FAFF 0%, #FFFFFF 50%, #FFEAF0 100%);

  color: #0F172A;
  font-weight: 600;
  box-shadow: 0 2px 12px rgba(255, 255, 255, 0.25);
}

/* Layer 3: 预览舞台 (The Stage) */
.preview-card {
  width: 100%;
  display: flex;
  justify-content: center;
}
.preview-stage {
  width: 940px;
  max-width: 100%;
  
  background: rgb(40,47,63);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  border: 1px solid rgba(255,255,255,0.05);
  display: flex;
  justify-content: center;
}

.preview-content {
  position: relative;
  width: 100%;
  max-width: 600px;
  background: black;
  border-radius: 8px;
  overflow: hidden;
}
.stage-image { 
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
}
.subtitle-layer {
  position: absolute; bottom: 10%; 
  left: 0; 
  width: 100%; 
  text-align: center;
  color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.8); 
  pointer-events: none;
}
.cover-title-layer {
  position: absolute; 
  width: 100%; 
  padding: 20px; 
  text-align: center; 
  pointer-events: none;
}
.cover-title-layer.top { top: 0; }
.cover-title-layer.center { top: 50%; transform: translateY(-50%); }
.cover-title-layer.bottom { bottom: 0; }
.preview-title { 
  color: white; 
  margin: 0; 
  text-shadow: 0 2px 8px rgba(0,0,0,0.8); 
}
.preview-title { 
  color: white; 
  margin: 0; 
  text-shadow: 0 2px 8px rgba(0,0,0,0.8); 
}

/* Layer 3.5: 缩略图列表 (Thumbnail Strip) */
.thumbnail-strip-card {
  width: 100%;
  display: flex;
  justify-content: center;
  /* 稍微增加一点上下间距，避免太拥挤 */
  margin-top: 0; 
}

.thumbnail-track-container {
  width: 960px;
  max-width: 100%;
  height: 84px; /* 容器总高约 80-90px (60px图 + 24px内边距) */
  
  /* 🎨 容器样式 */
  background: rgb(40, 47, 63);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 12px; /* 上下左右留白 */
  
  display: flex;
  align-items: center;
  gap: 12px; /* 导航箭头与列表的间距 */
}

.thumbnail-scroll-area {
  flex: 1;
  display: flex;
  gap: 12px; /* 图片之间的间距 */
  overflow-x: auto; /* 允许横向滚动 */
  height: 100%;
  align-items: center;
  
  /* 隐藏滚动条 */
  scrollbar-width: none; /* Firefox */
}
.thumbnail-scroll-area::-webkit-scrollbar { display: none; /* Chrome/Safari */ }

.thumbnail-box {
  flex-shrink: 0;
  /* 📏 16:9 比例: 60px * 1.77 ≈ 106px */
  width: 106px;
  height: 60px;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent; /* 预留边框位置 */
  opacity: 0.7; /* 普通态稍暗 */
  transition: all 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
}

/* Hover 态 */
.thumbnail-box:hover {
  transform: scale(1.05);
  opacity: 1;
  z-index: 10;
}

/* 选中态 */
.thumbnail-box.active {
  border-color: #22D3EE; /* 亮色边框 */
  opacity: 1;
  box-shadow: 0 0 10px rgba(34, 211, 238, 0.3); /* 外发光 */
}

.thumbnail-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 导航箭头 */
.nav-arrow {
  width: 32px; 
  height: 32px;
  border-radius: 50%;
  background: transparent;
  border: none;
  color: #9CA3AF; /* 灰色 */
  font-size: 20px;
  font-family: monospace; /* 保证箭头居中 */
  display: flex; 
  align-items: center; 
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}
.nav-arrow:hover {
  color: #FFFFFF; /* 亮白 */
  background: rgba(255,255,255,0.1); /* 隐形热区显现 */
}

/* Layer 4: 通用功能卡片 (Functional Card) */
.configuration-area {
  width: 1000px;
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  /* 确保自身不被 Flex 父级拉伸 */
  flex-shrink: 0; 
}
.functional-card {
  background:rgb(40,47,63);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(255,255,255,0.05);
}
.functional-card.input-card { padding: 24px; }
.functional-card.no-padding { padding: 0; overflow: hidden; }

.card-header {
  font-size: 14px; color: rgba(255,255,255,0.5); margin-bottom: 16px;
  display: flex; justify-content: space-between; align-items: center;
}

/* 输入框样式 */
.glass-input {
  width: 100%;
  box-sizing: border-box; 
  background: rgb(40, 47, 63);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  padding: 12px 16px;
  color: white;
  font-size: 15px;
  outline: none;
  transition: all 0.3s;
}
.glass-input:focus { 
  border-color: #22d3ee; 
  background: rgb(28,33,45);
}
.pure-input-group {
  width: 100%;
  box-sizing: border-box; 
  display: flex;
  flex-direction: column;
  gap: 8px; 
  margin-bottom: 8px; 
  padding: 0 4px; 
}

.pure-label {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  margin-left: 2px;
}
.ratio-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 4列布局 */
  gap: 6px; /* 间距 */
  width: 100%;
}

.ratio-card {
  height: 48px;
  /* 默认态 (Inactive) */
  background: rgb(40, 47, 63);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.ratio-card:hover {
  border-color: rgba(255, 255, 255, 0.3);
  color: white;
}

/* 选中态 (Active - Cyberpunk Glow) */
.ratio-card.active {
  color: white;
  background: rgb(40, 47, 63); /* 保持背景色 */
  border: 2px solid transparent; /* 透明边框占位 */
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  /* 双层背景：内层是纯色，外层是 青->粉 渐变 */
  background-image: 
    linear-gradient(rgb(40, 47, 63), rgb(40, 47, 63)), 
    linear-gradient(45deg, #06b6d4, #d946ef); 
  
  /* 氛围：同色系外发光 */
  box-shadow: 0 0 12px rgba(6, 182, 212, 0.25);
  font-weight: 600;
}


/* 封面轮播 (Carousel) */
.carousel-wrapper { display: flex; align-items: center; gap: 10px; }
.carousel-track {
  flex: 1; display: flex; gap: 12px; overflow: hidden;
}
.carousel-item {
  width: 100px; height: 60px; border-radius: 4px; overflow: hidden; opacity: 0.6; cursor: pointer; border: 2px solid transparent; transition: all 0.2s;
}
.carousel-item:hover { opacity: 1; }
.carousel-item.active { opacity: 1; border-color: #22d3ee; }
.carousel-item img { width: 100%; height: 100%; object-fit: cover; }
.carousel-nav-btn {
  background: rgba(255,255,255,0.1); border: none; color: white; width: 24px; height: 40px; border-radius: 4px; cursor: pointer;
}

/* 字幕/样式 Grid (The Grid) */
.style-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
}

.grid-item-box {
  height: 56px;
  display: flex; align-items: center; justify-content: center;
  background: #27272A;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid transparent; /* 预留位置 */
  transition: all 0.2s;
}

.grid-item-box.active {
  /* 核心技巧：双层背景，底层是渐变，上层是纯色，利用 background-clip 实现边框 */
  background: 
    linear-gradient(#1F2129, #1F2129) padding-box, /* 内部背景色 */
    linear-gradient(135deg, #06b6d4 0%, #9333ea 100%) border-box; /* 边框渐变色 */
  border: 2px solid transparent;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.2);
}

.font-preview { font-size: 14px; color: rgba(255,255,255,0.8); }

/* 音乐列表 (The List) */
.music-list-container { display: flex; flex-direction: column; }
.music-row {
  display: flex; justify-content: space-between; align-items: center;
  height: 56px; padding: 0 24px;
  cursor: pointer;
}
.music-row.zebra-dark { background: rgba(0,0,0,0.15); } /* 斑马纹深色 */
.music-row:hover { background: rgba(255,255,255,0.05); }

/* 音乐选中态：红蓝渐变细边框 */
.music-row.active-gradient {
  background: 
     linear-gradient(#1F2129, #1F2129) padding-box,
     linear-gradient(90deg, #F43F5E, #3B82F6) border-box;
  border: 1px solid transparent;
}
.row-left { 
  display: flex;
  align-items: 
  center; gap: 16px; 
  color: white; 
}
.meta { 
  display: flex; 
  flex-direction: column; 
}
.name { font-size: 14px; }
.duration { font-size: 12px; color: rgba(255,255,255,0.4); }
.tag-capsule {
  font-size: 11px; 
  padding: 2px 8px; 
  background: rgba(255,255,255,0.2); 
  border-radius: 10px; 
  color: white;
}
.play-icon { 
  background: none; 
  border: 1px solid rgba(255,255,255,0.3); 
  color: white; border-radius: 50%; 
  width: 28px; height: 28px; 
  cursor: pointer; 
}

/* Layer 5: 底部固定栏 (Footer) */
.panel-footer-fixed {
  position: fixed;
  bottom: 40px; /* ⬆️ 关键：从底部抬起，不再贴底 */
  left: 50%; /* ➡️ 配合 transform 实现居中 */
  transform: translateX(-50%); 
  width: auto; /* ⛔️ 不再全宽 (100%)，由内容撑开 */
  height: auto;
  padding: 16px 40px; /* 增加内衬，让按钮舒服地呆在容器里 */
  
  display: flex; 
  justify-content: center; 
  align-items: center; gap: 24px;
  z-index: 50;
  backdrop-filter: blur(8px);
}
.btn-card-style {
  height: 48px; 
  padding: 0 32px;
  border-radius: 12px; /* 圆润的胶囊形 */
  
  background: rgb(40, 47, 63); /* 深色背景 */
  border: 1px solid rgba(255, 255, 255, 0.1); /* 微弱边框 */
  color: rgba(255, 255, 255, 0.8);
  
  font-size: 14px; 
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-card-style:hover {
  border-color: rgba(255, 255, 255, 0.3); /* 悬停变亮 */
  color: white;
  background: rgba(255, 255, 255, 0.05);
}
.btn-secondary {
  height: 44px; padding: 0 32px; border-radius: 8px;
  background: #27272A; color: white; border: none; font-size: 14px; cursor: pointer;
  transition: background 0.2s;
}
.btn-secondary:hover { background: #3F3F46; }

.btn-primary-glow {
  height: 48px; padding: 0 48px; border-radius: 24px;
  /* 亮蓝到粉紫渐变 */
  background: linear-gradient(90deg, #22d3ee 0%, #9333ea 100%);
  color: white; border: none; font-size: 16px; font-weight: 600; cursor: pointer;
  /* 扩散阴影 */
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
  transition: transform 0.2s, box-shadow 0.2s;
}
.btn-primary-glow:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
}

/* 滚动条隐藏但可滚动 */
.custom-scroll::-webkit-scrollbar { width: 4px; }
.custom-scroll::-webkit-scrollbar-thumb { 
  background: #333; 
  border-radius: 2px; 
  }
</style>