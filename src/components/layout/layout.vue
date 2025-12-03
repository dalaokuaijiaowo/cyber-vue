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

      <!-- Element Plus 导航菜单 -->
      <el-menu
        class="cyber-nav__menu"
        :default-active="activeNav"
        background-color="transparent"
        text-color="rgba(255, 255, 255, 0.7)"
        active-text-color="#88a2b9"
        router
      >
        <el-menu-item
          v-for="item in navItems"
          :key="item.id"
          :index="item.path"
          :router="true"
        >
          <template #title>
            <el-icon>
              <HomeFilled v-if="item.icon === '🏠'" />
              <VideoCamera v-else-if="item.icon === '🎥'" />
              <Picture v-else-if="item.icon === '🖼️'" />
              <Message v-else-if="item.icon === '💬'" />
              <HomeFilled v-else />
            </el-icon>
            <span>{{ item.label }}</span>
            <el-badge v-if="item.badge" :value="item.badge" type="danger" class="ml-2" />
          </template>
        </el-menu-item>
      </el-menu>

      <!-- 导航栏底部 -->
      <div class="cyber-sidebar__footer">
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
import { ref, computed, h } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { HomeFilled, VideoCamera, Picture, Message } from '@element-plus/icons-vue';

const props = defineProps<{
  pageTitle?: string;
}>();

const router = useRouter();

// 导航项类型定义
interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
  path?: string;
}

// 导航数据
const navItems = ref<NavItem[]>([
  { id: 'home', label: '首页', icon: '🏠', path: '/' },
  { id: 'video-generate', label: '视频生成', icon: '🎥', path: '/project/breakdown' },
  { id: 'image-generate', label: '图片生成', icon: '🖼️', path: '/image-generate' },
  { id: 'recent-chats', label: '最近对话', icon: '💬', path: '/recent-chats' },
]);

// 路由信息
const route = useRoute();

// 计算当前激活的导航项
const activeNav = computed(() => {
  const path = route.path;
  for (const item of navItems.value) {
    if (item.path === '/') {
      if (path === '/') return item.path;
    } else if (item.path === '/project/breakdown') {
      if (path.startsWith('/project/')) return item.path;
    } else if (path === item.path) {
      return item.path;
    }
  }
  return navItems.value[0]?.path || '/';
});

// 不再需要getIcon函数，直接在模板中使用图标组件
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
    radial-gradient(1px 1px at 50px 100px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 100px 150px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 150px 200px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 200px 250px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 250px 300px, #14b8a6, rgba(0, 0, 0, 0)),
    /* 粉色星星 */
    radial-gradient(1px 1px at 30px 120px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 80px 170px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 130px 220px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(2px 2px at 180px 270px, #14b8a6, rgba(0, 0, 0, 0)),
      radial-gradient(1px 1px at 230px 320px, #14b8a6, rgba(0, 0, 0, 0));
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
  width: 200px;
  height: 100vh;
  background: #1a1a1a;
  border-right: none;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 5px 0 20px rgba(0, 0, 0, 0.3);
}

/* 移除侧边栏故障效果 */
.cyber-layout__sidebar::before {
  display: none;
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
  background: linear-gradient(90deg, #3b82f6, #14b8a6, #0d9488, #14b8a6, #3b82f6);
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
  filter: drop-shadow(0 0 15px rgba(59, 130, 246, 0.8));
  animation: pulse 2s infinite;
  position: relative;
}

.cyber-logo__text {
  color: #14b8a6;
  font-size: 1.4em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow:
    0 0 10px rgba(59, 130, 246, 0.8),
    0 0 20px rgba(20, 184, 166, 0.5),
    0 0 30px rgba(20, 184, 166, 0.3);
  position: relative;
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



/* Element Plus 导航菜单样式 */
.cyber-nav__menu {
  flex: 1;
  background: transparent;
  border-right: none;
}

:deep(.el-menu-item) {
  padding: 14px 16px !important;
  color: rgba(255, 255, 255, 0.7);
  border-radius: 6px;
  margin: 4px 12px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1px;
}

:deep(.el-menu-item:hover) {
  background: rgba(136, 162, 185, 0.15) !important;
  color: #88a2b9 !important;
  box-shadow:
    0 0 15px rgba(136, 162, 185, 0.4),
    0 0 30px rgba(109, 141, 166, 0.2);
  transform: translateX(2px);
}

:deep(.el-menu-item.is-active) {
  background: linear-gradient(135deg, rgba(136, 162, 185, 0.2), rgba(85, 122, 149, 0.1)) !important;
  color: #88a2b9 !important;
  box-shadow:
    0 0 20px rgba(136, 162, 185, 0.5),
    0 0 40px rgba(85, 122, 149, 0.3);
}

:deep(.el-menu-item.is-active::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 4px;
  background: linear-gradient(180deg, #88a2b9, #6d8da6, #557a95, #6d8da6, #88a2b9);
  background-size: 100% 200%;
  box-shadow: 0 0 15px rgba(136, 162, 185, 0.8);
  animation: gradientShift 2s ease-in-out infinite;
}

:deep(.el-menu-item__icon) {
  margin-right: 12px;
  font-size: 1.2em;
}

:deep(.el-badge) {
  margin-left: 8px;
}

:deep(.el-badge__content.is-fixed.is-danger) {
  background: #88a2b9;
  color: white;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(136, 162, 185, 0.8);
  animation: pulse 1.5s infinite;
}

/* 导航栏底部 */
.cyber-sidebar__footer {
  padding: 20px;
  border-top: 1px solid rgba(59, 130, 246, 0.3);
  background: rgba(26, 26, 26, 0.8);
  position: relative;
  overflow: hidden;
  margin-top: auto;
}

.cyber-app-info {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 2;
  padding: 12px 16px;
  background: rgba(42, 42, 42, 0.8);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
  border: 1px solid rgba(59, 130, 246, 0.3);
}

.cyber-app-info::before {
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

.cyber-app-icon {
  font-size: 1.5em;
  filter: drop-shadow(0 0 10px rgba(20, 184, 166, 0.8));
}

.cyber-app-details {
  flex: 1;
}

.cyber-app-name {
  color: #14b8a6;
  font-size: 16px;
  font-weight: 600;
  text-shadow: 0 0 10px rgba(20, 184, 166, 0.5);
  text-align: center;
}

/* 右侧主内容区 */
.cyber-layout__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #2a2a2a;
  position: relative;
  z-index: 2;
  overflow: hidden;
  margin-left: 200px;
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
  background: linear-gradient(90deg, #3b82f6, #14b8a6, #0d9488, #14b8a6, #3b82f6);
  background-size: 200% 100%;
  animation: gradientShift 2s ease-in-out infinite;
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
}

.cyber-page-title {
  color: #14b8a6;
  font-size: 1.8em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 0;
  text-shadow:
    0 0 15px rgba(20, 184, 166, 0.8),
    0 0 30px rgba(13, 148, 136, 0.5),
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
    width: 160px;
  }

  .cyber-content__body {
    padding: 24px;
  }
}

@media (max-width: 768px) {
  .cyber-layout__sidebar {
    position: fixed;
    left: -187px;
    top: 0;
    height: 100vh;
    z-index: 1000;
  }

  .cyber-layout__sidebar--open {
    left: 0;
  }
}
</style>
