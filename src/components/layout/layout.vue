<template>
  <div class="cyber-layout">
    <aside class="cyber-sidebar">
      <div class="sidebar-logo-area">
        <div class="logo-icon-wrapper">
          <el-icon class="logo-icon"><VideoCamera /></el-icon>
        </div>
        <span class="logo-text">传智镜语</span>
      </div>

      <nav class="sidebar-nav">
        <div
          v-for="item in navItems"
          :key="item.id"
          @click="navigateTo(item.path)"
          class="nav-item group"
          :class="{ 'is-active': isActive(item.path) }"
        >
          <div v-if="isActive(item.path)" class="nav-item-bg"></div>

          <div class="nav-content">
            <el-icon class="nav-icon">
              <component :is="getIconComponent(item.icon)" />
            </el-icon>
            <span class="nav-label">{{ item.label }}</span>
            <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
          </div>
        </div>
      </nav>

      <div class="sidebar-divider"></div>

      <div class="sidebar-history">
        <div class="history-header">
          <el-icon><Clock /></el-icon>
          <span>最近对话</span>
        </div>

        <div class="history-list custom-scrollbar">
          <div v-for="(chat, index) in recentChats" :key="index" class="history-item">
            <p class="history-text">{{ chat }}</p>
          </div>
        </div>
      </div>

    </aside>

    <main class="cyber-layout__content">
      <slot name="progress"></slot>

      <div class="cyber-content__main">
        <div class="cyber-content__body">
          <slot></slot>
          <router-view></router-view>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  HomeFilled,
  VideoCamera,
  Picture,
  Message,
  Clock, // 新增
  Setting, // 新增
} from '@element-plus/icons-vue'

const props = defineProps<{
  pageTitle?: string
}>()

const router = useRouter()
const route = useRoute()

// 导航项定义
interface NavItem {
  id: string
  label: string
  icon: string // 存储图标标识符
  badge?: number
  path?: string
}

const navItems = ref<NavItem[]>([
  { id: 'home', label: '首页', icon: 'home', path: '/' },
  { id: 'video-generate', label: '视频生成', icon: 'video', path: '/project/breakdown' },
  { id: 'image-generate', label: '图片生成', icon: 'image', path: '/image-generate' },
  { id: 'recent-chats', label: '最近对话', icon: 'message', path: '/recent-chats' },
])

// 模拟最近对话数据
const recentChats = ref([
  '一只可爱胖嘟嘟的猫把切好的...',
  '侠客骑马在雨中驰骋，背景...',
  '空间飞船壮观起飞',
  '电影级运镜-赛车拍摄镜头',
  '美食广告篇',
  '赛博朋克风格的城市夜景',
  '中国水墨画风格的山水之间',
  '未命名的对话草稿 2023-10-27',
])

// 图标映射辅助函数
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'home':
      return HomeFilled
    case 'video':
      return VideoCamera
    case 'image':
      return Picture
    case 'message':
      return Message
    default:
      return HomeFilled
  }
}

// 判断激活状态
const isActive = (path?: string) => {
  if (!path) return false
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

// 路由跳转
const navigateTo = (path?: string) => {
  if (path) router.push(path)
}
</script>

<style scoped>
/* 全局布局容器
*/
.cyber-layout {
  display: flex;
  min-height: 100vh;
  background: #0a0b14; /* 整体深色背景 */
  font-family: 'Inter', system-ui, sans-serif; /* 优化字体 */
  overflow: hidden;
}

/* 侧边栏样式
*/
.cyber-sidebar {
  width: 260px; /* 舒适的宽度 */
  height: 100vh;
  background-color: #0d0e12; /* 极深蓝灰色背景 */
  /* border-right: 1px solid rgba(255, 255, 255, 0.05); 极细分割线 */
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  z-index: 50;
  box-sizing: border-box;
}

/* 1. Logo 区域 */
.sidebar-logo-area {
  height: 80px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  flex-shrink: 0;
  gap: 12px;
}

.logo-icon-wrapper {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
  background-color: transparent;
  box-shadow: none;
}

.logo-icon {
    font-size: 18px;
    color: #ffffff;
    stroke-width: 2;
  }

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1px;
}

/* 2. 导航菜单 */
.sidebar-nav {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex-shrink: 0;
}

.nav-item {
  position: relative;
  height: 48px;
  border-radius: 12px; /* 圆角胶囊 */
  cursor: pointer;
  transition: all 0.2s ease;
  color: #9ca3af; /* 默认灰色文字 */
}

/* 默认态 Hover */
.nav-item:hover:not(.is-active) {
  background-color: rgba(255, 255, 255, 0.05);
  color: #f3f4f6;
}

/* 选中态样式 */
.nav-item.is-active {
  color: #ffffff; /* 纯白文字 */
}

.nav-item.is-active .nav-icon {
  color: #8b5cf6;
  filter: drop-shadow(0 0 5px rgba(59, 130, 246, 0.9));
  transition: all 0.3s ease;
}

/* 选中态背景 (复刻图2效果：左侧高亮条 + 幽蓝渐变背景) */
.nav-item-bg {
  position: absolute;
  inset: 0;
  background-color: rgb(40, 47, 63);

  border-radius: 30px;
  /* 3. 调整阴影为柔和的蓝光，增加立体感 */
  /* box-shadow:
    inset 0 0 15px rgba(59, 130, 246, 0.1),
    0 0 10px rgba(59, 130, 246, 0.1); */
  /* 4. 添加微弱的边框光晕 */
  /* border: 1px solid rgba(59, 130, 246, 0.15); */
  z-index: 0;
}

.nav-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 16px;
  gap: 12px;
}

.nav-icon {
  font-size: 18px;
}

.nav-label {
  font-size: 15px;
  font-weight: 500;
}

/* 3. 历史记录 */
.sidebar-divider {
  height: 1px;
  background-color: rgba(255, 255, 255, 0.08);
  margin: 8px 24px;
}

.sidebar-history {
  flex: 1; /* 占据剩余空间 */
  display: flex;
  flex-direction: column;
  padding: 16px 0;
  min-height: 0; /* 关键：允许Flex子项滚动 */
}

.history-header {
  padding: 0 24px 12px;
  font-size: 12px;
  color: #6b7280;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
}

.history-item {
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.history-item:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.history-text {
  font-size: 13px;
  color: #9ca3af;
  margin: 0;
  /* 单行省略 */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.5;
}

.history-item:hover .history-text {
  color: #d1d5db;
}

/* 4. 底部用户信息 */


/* 滚动条美化
*/
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.cyber-layout__content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  /* 关键修改 1: 添加左侧圆角，消除生硬的直线边界 */
  border-top-left-radius: 30px;
  border-bottom-left-radius: 30px;

  /* 关键修改 2: 确保圆角内的子元素（如Header）也被裁切 */
  overflow: hidden;

  position: relative;
  z-index: 10;

  /* 关键修改 3: 设置一个略微不同的背景色，体现“卡片悬浮”的层次感 */
  /* 如果和侧边栏颜色完全一样，圆角是看不出来的 */
  background: #0d0e12;

  /* 可选：添加左侧阴影增强立体感 */
  box-shadow: -5px 0 20px rgba(0, 0, 0, 0.5);
}

/* 主内容容器 */
.cyber-content__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  height: 100%;
}



/* 主要内容区域 */
.cyber-content__body {
  flex: 1;
  padding: 0px 32px 32px 32px;
  overflow-y: auto;
  background: #0d0e12;
  position: relative;
  z-index: 2;
  height: calc(100vh - 88px);
}

/* 滚动条样式 */
.cyber-content__body::-webkit-scrollbar {
  width: 8px;
}

.cyber-content__body::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

/* 动画效果 */
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.1);
  }
}

/* 全局选择组件样式 */
:deep(.el-select) {
  width: 100%;
}

:deep(.el-select .el-input__wrapper) {
  background-color: #1d212d !important;
  border-color: rgba(75, 85, 99, 0.4) !important;
}

:deep(.el-select .el-input__inner) {
  color: rgba(255, 255, 255, 0.75) !important;
}

:deep(.el-select .el-select__trigger) {
  color: rgba(255, 255, 255, 0.75) !important;
}

:deep(.el-select-dropdown) {
  background-color: #1d212d !important;
  border-color: rgba(75, 85, 99, 0.4) !important;
}

:deep(.el-select-dropdown__item) {
  color: rgba(255, 255, 255, 0.75) !important;
}

:deep(.el-select-dropdown__item:hover) {
  background-color: rgba(75, 85, 99, 0.2) !important;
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
