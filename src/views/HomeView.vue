<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { VideoPlay } from '@element-plus/icons-vue'

const router = useRouter()
//模拟获取资源图片路径
const getAssetImage = (name: string) => {
  return new URL(`../assets/img/${name}`, import.meta.url).href
}

// 模拟精选作品数据 (用于瀑布流)
const featuredWorks = ref([
  { id: 1, title: '赛博猫娘', cover: getAssetImage('7.png'), height: 'h-64', duration: '03:12' },
  { id: 2, title: '小王子', cover: getAssetImage('6.png'), height: 'h-48', duration: '01:05' },
  { id: 3, title: '功夫熊猫', cover: getAssetImage('5.png'), height: 'h-40', duration: '02:45' },
  { id: 4, title: '雨中侠客', cover: getAssetImage('10.png'), height: 'h-56', duration: '04:20' },
  { id: 5, title: '未来城市', cover: getAssetImage('8.png'), height: 'h-44', duration: '02:15' },
  { id: 6, title: '水墨山水', cover: getAssetImage('11.png'), height: 'h-60', duration: '03:30' },
  { id: 7, title: '极光废墟', cover: getAssetImage('9.png'), height: 'h-52', duration: '01:50' },
  { id: 8, title: '深海探秘', cover: getAssetImage('4.png'), height: 'h-36', duration: '02:00' },
  { id: 9, title: '机械之心', cover: getAssetImage('12.png'), height: 'h-48', duration: '03:10' },
])

const navigateToVideo = () => {
  router.push('/project/breakdown')
}

const navigateToImage = () => {
  router.push('/image-generate')
}
</script>

<template>
  <div class="home-view custom-scrollbar">
    <div class="content-container">
    <header class="header-section">
      <h1 class="main-slogan">
        叙事不只是文字，运镜不只是画面--
        <span class="highlight-text">让每段创作都有传媒级质感</span>
      </h1>
    </header>

    <section class="action-cards-section">
      <div class="action-card video-card" @click="navigateToVideo">
        <div class="card-bg">
          <img src="../assets/img/2.png" alt="Video BG" />
          <div class="card-overlay"></div>
        </div>
        <div class="card-content">
          <h2 class="card-title">视频生成</h2>
          <p class="card-desc">内容描述内容描述内容描述内容描述内容描述</p>
          <button class="action-btn">立即创作</button>
        </div>
      </div>

      <div class="action-card image-card disabled" @click="navigateToImage">
        <div class="card-bg">
          <img src="../assets/img/3.png" alt="Image BG" />
          <div class="card-overlay"></div>
        </div>
        
        <div class="card-content">
          <h2 class="card-title">图片生成</h2>
          <p class="card-desc">内容描述内容描述内容描述内容描述内容描述</p>
          
          <span class="expect-text">敬请期待~</span>
        </div>
      </div>
    </section>

    <section class="gallery-section">
      <h3 class="section-title">精选作品</h3>
      
      <div class="masonry-grid">
        <div 
          v-for="work in featuredWorks" 
          :key="work.id" 
          class="gallery-item group"
        >
          <div class="image-wrapper">
            <img :src="work.cover" :alt="work.title" loading="lazy" />
            
            <div class="play-icon-badge">
              <el-icon><VideoPlay /></el-icon>
            </div>
            
            <div class="duration-badge">{{ work.duration }}</div>
            
            <div class="hover-overlay">
              <span class="play-text">点击播放</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  
  /* padding: 0 20px 40px 20px; */
  padding: 0;
  color: #fff;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
  overflow-y: auto;
  /* 1. 基础背景色 */
  background-color: rgb(26, 29, 39);
  
  /* 2. 关键：设置为相对定位，为了限制里面的光晕位置 */
  position: relative;
  /* 3. 关键：隐藏溢出，防止光晕撑出滚动条 */
  overflow-x: hidden;
  
  /* (如果你不想让背景挡住内容，确保内容有 z-index，但在 flex 布局中通常不需要) */
}
.content-container {
  padding: 0px 20px 40px 20px; 
  
  /* 恢复布局属性 */
  display: flex;
  flex-direction: column;
  gap: 32px;
  
  /* 确保内容在背景光晕之上 */
  position: relative; 
  z-index: 1;
}
/* 使用伪元素创建光晕 */
.home-view::before {
  content: '';
  position: absolute;
  /* 定位在右上角，稍微往外移一点，只露出光晕边缘 */
  top: -150px;
  right: -100px;
  /* 光源大小 */
  width: 600px;
  height: 500px;
  /* 你的紫粉色 */
  background-color: #7a69a3;
  /* 核心魔法：巨大的模糊半径，实现“弥漫” */
  filter: blur(100px);
  /* 降低透明度，让它更通透，融合进背景 */
  opacity: 0.8; 
  /* 变成圆形 */
  border-radius: 50%;
  /* 确保它在内容之下 */
  z-index: 0; 
  /* 防止鼠标事件被光晕挡住 */
  pointer-events: none;
}

/* 确保你的内容（如标题、卡片）浮在光晕上面 */
.home-view > * {
  position: relative;
  z-index: 1;
}

/* --- 1. 顶部标语区 --- */
.header-section {
  padding-top: 20px;
}

.main-slogan {
  font-size: 28px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1px;
}

.highlight-text {
  /* 线性渐变文字核心代码 */
  background: linear-gradient(90deg, #22d3ee 0%, #c026d3 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent; /* 文字颜色透明，显示背景渐变 */
  position: relative;
}

/* --- 2. 功能入口卡片区 --- */
.action-cards-section {
  display: flex;
  gap: 24px;
  width: 100%;
  height: 160px;
}

.action-card {
  flex: 1;
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* 视频卡片悬停效果 */
.video-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 30px rgba(34, 211, 238, 0.2);
  border-color: rgba(34, 211, 238, 0.5);
}

/* 卡片背景图 */
.card-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.card-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.video-card:hover .card-bg img {
  transform: scale(1.05); /* 悬停时背景微放大 */
}

/* 渐变遮罩：保证文字可读性 */
.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg, 
    rgb(40, 47, 63) 0%, 
    rgb(40, 47, 63) 25%, 
    rgba(40, 47, 63, 0) 45%, 
    transparent 100%
  );
  
  /* 确保遮罩层在图片之上 */
  z-index: 1; 
}
/* 禁用状态遮罩 */
.card-overlay-disabled {
  position: absolute;
  inset: 0;
  background: rgba(13, 14, 18, 0.7); /* 深色压暗 */
  backdrop-filter: grayscale(100%);
}

.image-card.disabled {
  cursor: not-allowed;
  opacity: 0.8;
}

/* 卡片内容布局 */
.card-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 40px;
  max-width: 60%;
}

.card-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 4px;
  color: white;
}

.card-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 12px;
  line-height: 1.5;
}

/* 按钮样式 */
.action-btn {
  /* --- 1. 基础架构 --- */
  position: relative;
  width: fit-content;
  padding: 8px 24px;
  border-radius: 9999px;
  border: none;
  cursor: pointer;

  font-family: system-ui, -apple-system, sans-serif;
  font-weight: 600;
  font-size: 14px;
  color: #334155;
  letter-spacing: 0.5px;
  -webkit-font-smoothing: antialiased;
  background: linear-gradient(
    100deg,         /* 100度角，略微倾斜的横向光 */
    #E0F7FA 0%,     /* [起始] 冰川青：对应左侧冷色调 */
    #FFFFFF 25%,    /* [高光] 纯白：模拟材质反光 */
    #FCE7F3 60%,    /* [主体] 樱花粉：对应右侧暖色调 */
    #F3E8FF 100%    /* [收尾] 丁香紫：极淡的紫色余韵 */
  );
  
  background-size: 200% auto; /* 拉伸背景，为流动做准备 */
  background-position: 0% center; /* 初始位置 */

  /* --- 4. 极其细腻的阴影 (Subtle Glow) --- */
  /* 图片中按钮没有硬边框，而是靠微弱的辉光与背景区分 */
  box-shadow: 
    0 2px 5px -1px rgba(236, 72, 153, 0.15), /* 极淡的粉色漫射光 */
    0 1px 3px -1px rgba(6, 182, 212, 0.1);   /* 极淡的青色漫射光 */

  /* --- 5. 动画物理引擎 --- */
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
  overflow: hidden; /* 防止内部光效溢出 */
}

/* --- 交互态：流动的光泽 --- */
.action-btn:hover {
  /* 1. 背景流动：让那抹白色高光从左滑向右 */
  background-position: 100% center;
  
  /* 2. 文字加深：悬停时让文字略微变深，增加聚焦感 */
  color: #0f172a; /* Slate-900 */
  
  /* 3. 阴影浮起：增强立体感 */
  transform: translateY(-1px);
  box-shadow: 
    0 4px 12px -2px rgba(236, 72, 153, 0.25),
    0 2px 6px -1px rgba(6, 182, 212, 0.2);
}

.action-btn:active {
  transform: translateY(0.5px); /* 微弱的按压下沉 */
  filter: brightness(0.98); /* 整体稍微变暗 */
}
.expect-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

/* --- 3. 精选作品瀑布流 --- */
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #ffb84d; /* 金色标题 */
  margin-bottom: 16px;
}

.masonry-grid {
  /* 核心：CSS Column 布局实现纯 CSS 瀑布流 */
  column-count: 5;
  column-gap: 20px; /* 列间距 */
}

/* 响应式列数 */
@media (max-width: 1600px) { .masonry-grid { column-count: 4; } } /* 【新增】中大屏回退到 4 列 */
@media (max-width: 1400px) { .masonry-grid { column-count: 3; } }
@media (max-width: 1024px) { .masonry-grid { column-count: 2; } }

.gallery-item {
  /* 防止元素在列之间断裂 */
  break-inside: avoid;
  margin-bottom: 20px; /* 行间距 */
  border-radius: 12px;
  overflow: hidden;
  background: #1d212d;
  position: relative;
  cursor: pointer;
  transform: translateZ(0); /* 开启硬件加速 */
}

.image-wrapper {
  position: relative;
  width: 100%;
}

.image-wrapper img {
  width: 100%;
  height: auto; /* 高度自适应 */
  display: block;
  transition: transform 0.5s ease;
}

.gallery-item:hover .image-wrapper img {
  transform: scale(1.05);
}

/* 播放图标 (左上) */
.play-icon-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 24px;
  height: 24px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* 时长 (右下) */
.duration-badge {
  position: absolute;
  bottom: 12px;
  right: 12px;
  padding: 2px 6px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  border-radius: 4px;
  color: white;
  font-size: 12px;
  font-family: 'Courier New', monospace;
}

/* 悬停遮罩 */
.hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover .hover-overlay {
  opacity: 1;
}

.play-text {
  color: white;
  font-weight: 600;
  padding: 8px 16px;
  border: 1px solid white;
  border-radius: 20px;
  font-size: 14px;
}
</style>