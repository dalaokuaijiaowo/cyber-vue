import { createRouter, createWebHistory } from 'vue-router'

// 引入布局组件

const ProjectLayout = () => import('../views/ProjectLayout.vue')

// 引入 5 个步骤页面
const Step1_Breakdown = () => import('../views/steps/Step1_Breakdown.vue')
const Step2_Assets = () => import('../views/steps/Step2_Assets.vue')
const Step3_Edit = () => import('../views/steps/Step3_Edit.vue')
const Step4_Storyboard = () => import('../views/steps/Step4_Storyboard.vue')
const Step5_Preview = () => import('../views/steps/Step5_Preview.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/project/breakdown', // 访问根目录自动跳到第一步
    },
    {
      path: '/project',
      component: ProjectLayout, // 使用父布局（包含侧边栏和顶部进度条）
      redirect: '/project/breakdown',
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
