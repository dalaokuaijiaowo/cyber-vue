import { createRouter, createWebHistory } from 'vue-router'

// 引入布局组件

const ProjectLayout = () => import('../views/ProjectLayout.vue')
const Layout = () => import('../components/layout/layout.vue')

// 引入 5 个步骤页面
const Step1_Breakdown = () => import('../views/steps/Step1_Breakdown.vue')
const Step2_Assets = () => import('../views/steps/Step2_Assets.vue')
const Step3_Edit = () => import('../views/steps/Step3_Edit.vue')
const Step4_Storyboard = () => import('../views/steps/Step4_Storyboard.vue')
const Step5_Preview = () => import('../views/steps/Step5_Preview.vue')

// 引入其他页面
const HomeView = () => import('../views/HomeView.vue')
const ImageGenerateView = () => import('../views/ImageGenerateView.vue')
const RecentChatsView = () => import('../views/RecentChatsView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomeView,
        },
        {
          path: 'image-generate',
          name: 'image-generate',
          component: ImageGenerateView,
        },
        {
          path: 'recent-chats',
          name: 'recent-chats',
          component: RecentChatsView,
        },
      ],
    },
    {
      path: '/project',
      component: Layout,
      children: [
        {
          path: 'breakdown', // 路径: /project/breakdown
          name: 'step1',
          component: Step1_Breakdown,
        },
        {
          path: 'assets', // 路径: /project/assets
          name: 'step2',
          component: Step2_Assets,
        },
        {
          path: 'edit', // 路径: /project/edit
          name: 'step3',
          component: Step3_Edit,
        },
        {
          path: 'storyboard', // 路径: /project/storyboard
          name: 'step4',
          component: Step4_Storyboard,
        },
        {
          path: 'preview', // 路径: /project/preview
          name: 'step5',
          component: Step5_Preview,
        },
      ],
    },
  ],
})

export default router
