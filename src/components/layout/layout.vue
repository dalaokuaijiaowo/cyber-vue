<template>
  <div class="cyber-layout">
    <!-- 左侧导航栏 -->
    <aside class="cyber-layout__sidebar">
      <!-- 导航栏头部 -->
      <div class="cyber-sidebar__header">
        <div class="cyber-sidebar__logo">
          <span class="cyber-logo__icon">🎬</span>
          <span class="cyber-logo__text">传智镜语</span>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav class="cyber-sidebar__nav">
        <ul class="cyber-nav__list">
          <li v-for="item in navItems" :key="item.id" class="cyber-nav__item">
            <div
              :class="['cyber-nav__link', { 'cyber-nav__link--active': item.active }]"
              @click="toggleNavItem(item)"
            >
              <span class="cyber-nav__icon">{{ item.icon }}</span>
              <span class="cyber-nav__text">{{ item.label }}</span>
              <span v-if="item.badge" class="cyber-nav__badge">{{ item.badge }}</span>
            </div>
          </li>
        </ul>
      </nav>

      <!-- 导航栏底部 -->
      <div class="cyber-sidebar__footer">
        <div class="cyber-user-info">
          <div class="cyber-user-info__avatar">👤</div>
          <div class="cyber-user-info__details">
            <div class="cyber-user-info__name">CyberUser</div>
            <div class="cyber-user-info__role">Editor</div>
          </div>
        </div>
      </div>
    </aside>

    <!-- 右侧主内容区 -->
    <main class="cyber-layout__content">
      <!-- 顶部进度条（如果有需要，可以集成之前的ProgressBar组件） -->
      <slot name="progress"></slot>

      <!-- 主内容 -->
      <div class="cyber-content__main">
        <!-- 页面标题 -->
        <slot name="header">
          <div class="cyber-page-header">
            <h1 class="cyber-page-title">{{ pageTitle }}</h1>
            <div class="cyber-page-actions">
              <slot name="actions"></slot>
            </div>
          </div>
        </slot>

        <!-- 主要内容 -->
        <div class="cyber-content__body">
          <slot></slot>
          <router-view></router-view>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const props = defineProps<{
  pageTitle?: string;
}>();

const router = useRouter();

// 导航项类型定义
interface NavItem {
  id: string;
  label: string;
  icon: string;
  active: boolean;
  badge?: number;
  path?: string;
}

// 导航数据
const navItems = ref<NavItem[]>([
  { id: 'home', label: '首页', icon: '🏠', active: false, path: '/' },
  { id: 'video-generate', label: '视频生成', icon: '🎥', active: false, path: '/project/breakdown' },
  { id: 'image-generate', label: '图片生成', icon: '🖼️', active: false, path: '/image-generate' },
  { id: 'recent-chats', label: '最近对话', icon: '💬', active: false, path: '/recent-chats' },
]);

// 切换导航项激活状态并跳转
const toggleNavItem = (item: NavItem) => {
  console.log('点击了导航项:', item);
  navItems.value.forEach(nav => nav.active = nav.id === item.id);
  if (item.path) {
    console.log('跳转到路径:', item.path);
    router.push(item.path);
  }
};

// 监听路由变化，更新导航项激活状态
import { watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const updateActiveNav = () => {
  const path = route.path;
  console.log('当前路由路径:', path);

  // 根据当前路径更新激活状态
  navItems.value.forEach(item => {
    if (item.path === '/') {
      item.active = path === '/';
    } else if (item.path === '/project/breakdown') {
      item.active = path.startsWith('/project/');
    } else {
      item.active = path === item.path;
    }
  });
};

// 初始加载时更新
onMounted(() => {
  updateActiveNav();
});

// 路由变化时更新
watch(() => route.path, () => {
  updateActiveNav();
});
</script>

<style scoped>
.cyber-layout {
  display: flex;
  min-height: 100vh;
  background: #1a1a1a;
  font-family: 'Courier New', monospace;
  overflow: hidden;
}

/* 星空背景 */
.cyber-layout::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    radial-gradient(2px 2px at 20px 30px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 40px 70px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 90px 40px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 130px 80px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 160px 120px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 200px 60px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 230px 150px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 270px 90px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 300px 180px, #ffffff, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 330px 120px, #ffffff, rgba(0, 0, 0, 0)),
    /* 紫色星星 */
    radial-gradient(1px 1px at 50px 100px, #a855f7, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 100px 150px, #a855f7, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 150px 200px, #a855f7, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 200px 250px, #a855f7, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 250px 300px, #a855f7, rgba(0, 0, 0, 0)),
    /* 粉色星星 */
    radial-gradient(1px 1px at 30px 120px, #ec4899, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 80px 170px, #ec4899, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 130px 220px, #ec4899, rgba(0, 0, 0, 0)),
    radial-gradient(2px 2px at 180px 270px, #ec4899, rgba(0, 0, 0, 0)),
    radial-gradient(1px 1px at 230px 320px, #ec4899, rgba(0, 0, 0, 0));
  background-repeat: repeat;
  background-size: 400px 400px;
  animation: twinkle 5s infinite;
  z-index: 1;
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.8;
  }
}

/* 左侧导航栏 */
.cyber-layout__sidebar {
  width: 280px;
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.98) 0%, rgba(42, 42, 42, 0.95) 100%);
  border-right: 2px solid transparent;
  background-clip: padding-box;
  box-shadow:
    0 0 30px rgba(59, 130, 246, 0.4),
    0 0 50px rgba(168, 85, 247, 0.2),
    inset 0 0 20px rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  z-index: 100;
  position: relative;
  overflow: hidden;
}

/* 侧边栏故障效果 */
.cyber-layout__sidebar::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(236, 72, 153, 0.1), transparent);
  animation: glitch 3s infinite;
  pointer-events: none;
  z-index: 10;
}

/* 导航栏头部 */
.cyber-sidebar__header {
  padding: 24px 20px;
  border-bottom: 2px solid transparent;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
  background-size: 200% 100%;
  animation: gradientShift 3s ease-in-out infinite;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

/* 导航栏头部故障效果 */
.cyber-sidebar__header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #a855f7, #ec4899, #a855f7, #3b82f6);
  background-size: 200% 100%;
  animation: gradientShift 2s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
}

.cyber-sidebar__logo {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
}

.cyber-logo__icon {
  font-size: 2em;
  filter: drop-shadow(0 0 15px rgba(236, 72, 153, 0.8));
  animation: pulse 2s infinite, glitchIcon 4s infinite;
  position: relative;
}

.cyber-logo__text {
  color: #ec4899;
  font-size: 1.4em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow:
    0 0 10px rgba(236, 72, 153, 0.8),
    0 0 20px rgba(168, 85, 247, 0.5),
    0 0 30px rgba(168, 85, 247, 0.3);
  position: relative;
  animation: glitchText 5s infinite;
}

/* 渐变动画 */
@keyframes gradientShift {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

/* 故障效果 */
@keyframes glitch {
  0%, 100% {
    left: -100%;
    opacity: 0;
  }
  10%, 15%, 30%, 35%, 50%, 55%, 70%, 75%, 90%, 95% {
    left: 100%;
    opacity: 0;
  }
  12%, 32%, 52%, 72%, 92% {
    left: 0;
    opacity: 1;
  }
  13%, 33%, 53%, 73%, 93% {
    left: 0;
    opacity: 0;
  }
}

/* 图标故障效果 */
@keyframes glitchIcon {
  0%, 100% {
    transform: none;
    filter: drop-shadow(0 0 15px rgba(236, 72, 153, 0.8));
  }
  10%, 15% {
    transform: translateX(-5px);
    filter: drop-shadow(0 0 15px rgba(255, 255, 0, 0.8));
  }
  30%, 35% {
    transform: translateX(5px);
    filter: drop-shadow(0 0 15px rgba(255, 0, 255, 0.8));
  }
  50%, 55% {
    transform: translateY(-5px);
    filter: drop-shadow(0 0 15px rgba(0, 255, 255, 0.8));
  }
  70%, 75% {
    transform: translateY(5px);
    filter: drop-shadow(0 0 15px rgba(0, 255, 0, 0.8));
  }
  90%, 95% {
    transform: translateX(-5px) translateY(-5px);
    filter: drop-shadow(0 0 15px rgba(255, 0, 0, 0.8));
  }
}

/* 文字故障效果 */
@keyframes glitchText {
  0%, 100% {
    transform: none;
    color: #ec4899;
  }
  9%, 14% {
    transform: translateX(-2px);
    color: #a855f7;
  }
  19%, 24% {
    transform: translateX(2px);
    color: #ec4899;
  }
  29%, 34% {
    transform: translateY(-2px);
    color: #a855f7;
  }
  39%, 44% {
    transform: translateY(2px);
    color: #ec4899;
  }
  49%, 54% {
    transform: translateX(-2px) translateY(-2px);
    color: #ffd700;
  }
  59%, 64% {
    transform: translateX(2px) translateY(2px);
    color: #ec4899;
  }
  69%, 74% {
    transform: translateX(-2px) translateY(2px);
    color: #a855f7;
  }
  79%, 84% {
    transform: translateX(2px) translateY(-2px);
    color: #ec4899;
  }
  89%, 94% {
    transform: translateX(-2px);
    color: #ff0055;
  }
}

/* 导航菜单 */
.cyber-sidebar__nav {
  flex: 1;
  padding: 0 12px;
}

.cyber-nav__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cyber-nav__item {
  margin: 0;
}

.cyber-nav__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.cyber-nav__link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 4px;
  background: linear-gradient(180deg, #3b82f6, #a855f7, #ec4899, #a855f7, #3b82f6);
  background-size: 100% 200%;
  transform: scaleY(0);
  transition: transform 0.3s ease;
  box-shadow: 0 0 15px rgba(59, 130, 246, 0.8);
  animation: gradientShift 2s ease-in-out infinite;
}

.cyber-nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, transparent, rgba(168, 85, 247, 0.1), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.cyber-nav__link:hover {
  background: rgba(168, 85, 247, 0.15);
  color: #a855f7;
  box-shadow:
    0 0 15px rgba(168, 85, 247, 0.4),
    0 0 30px rgba(236, 72, 153, 0.2);
  transform: translateX(2px);
}

.cyber-nav__link:hover::after {
  opacity: 1;
}

.cyber-nav__link--active {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.1));
  color: #ec4899;
  box-shadow:
    0 0 20px rgba(168, 85, 247, 0.5),
    0 0 40px rgba(236, 72, 153, 0.3);
}

.cyber-nav__link--active::before {
  transform: scaleY(1);
}

.cyber-nav__link--active::after {
  opacity: 1;
  animation: glitch 3s infinite;
}

.cyber-nav__icon {
  font-size: 1.2em;
  flex-shrink: 0;
  transition: color 0.3s ease;
}

.cyber-nav__text {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cyber-nav__badge {
  background: #ec4899;
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(236, 72, 153, 0.8);
  animation: pulse 1.5s infinite;
}

/* 导航栏底部 */
.cyber-sidebar__footer {
  padding: 20px;
  border-top: 2px solid transparent;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
  background-size: 200% 100%;
  animation: gradientShift 3s ease-in-out infinite;
  margin-top: auto;
  position: relative;
}

.cyber-sidebar__footer::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #a855f7, #ec4899, #a855f7, #3b82f6);
  background-size: 200% 100%;
  animation: gradientShift 2s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
}

.cyber-user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(236, 72, 153, 0.1));
  border-radius: 8px;
  box-shadow:
    0 0 15px rgba(168, 85, 247, 0.3),
    0 0 30px rgba(236, 72, 153, 0.2);
  position: relative;
  overflow: hidden;
  z-index: 2;
}

.cyber-user-info::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  animation: scanLine 2s infinite;
  z-index: -1;
}

/* 扫描线效果 */
@keyframes scanLine {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.cyber-user-info__avatar {
  font-size: 1.5em;
  filter: drop-shadow(0 0 10px rgba(236, 72, 153, 0.8));
}

.cyber-user-info__details {
  flex: 1;
}

.cyber-user-info__name {
  color: #ec4899;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 2px;
}

.cyber-user-info__role {
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
}

/* 右侧主内容区 */
.cyber-layout__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #333333 100%);
  position: relative;
  z-index: 2;
  overflow: hidden;
}

/* 主内容容器 */
.cyber-content__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

/* 页面头部 */
.cyber-page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 32px;
  border-bottom: 2px solid transparent;
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.9), rgba(42, 42, 42, 0.8));
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
}

.cyber-page-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #a855f7, #ec4899, #a855f7, #3b82f6);
  background-size: 200% 100%;
  animation: gradientShift 2s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
}

.cyber-page-title {
  color: #ec4899;
  font-size: 1.8em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 0;
  text-shadow:
    0 0 15px rgba(236, 72, 153, 0.8),
    0 0 30px rgba(168, 85, 247, 0.5),
    0 0 45px rgba(59, 130, 246, 0.3);
  position: relative;
}

.cyber-page-actions {
  display: flex;
  gap: 12px;
}

/* 主要内容区域 */
.cyber-content__body {
  flex: 1;
  padding: 32px;
  overflow-y: auto;
  background: rgba(26, 26, 26, 0.8);
  position: relative;
  z-index: 2;
}

/* 滚动条样式 */
.cyber-content__body::-webkit-scrollbar {
  width: 8px;
}

.cyber-content__body::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

.cyber-content__body::-webkit-scrollbar-thumb {
  background: rgba(0, 255, 255, 0.5);
  border-radius: 4px;
  transition: background 0.3s ease;
}

.cyber-content__body::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 255, 255, 0.8);
  box-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
}

/* 动画效果 */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.1);
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .cyber-layout__sidebar {
    width: 240px;
  }

  .cyber-content__body {
    padding: 24px;
  }
}

@media (max-width: 768px) {
  .cyber-layout__sidebar {
    position: fixed;
    left: -280px;
    top: 0;
    height: 100vh;
    z-index: 1000;
  }

  .cyber-layout__sidebar--open {
    left: 0;
  }
}
</style>
