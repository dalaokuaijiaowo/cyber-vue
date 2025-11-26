import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// ==========================================
// 1. 类型定义 (Type Definitions) - 根据设计图推导
// ==========================================

// 资产接口 (形象创建)
export interface Asset {
  id: string
  type: 'character' | 'scene' // 是角色还是场景
  name: string
  image: string // 图片URL
  gender?: 'male' | 'female' | 'unknown' // 角色专用属性
  voice?: string // 角色配音
}

// 分镜接口 (剧本修改/分镜设计)
export interface Shot {
  id: string
  sceneId: string // 所属大场景ID (如 "场景1")
  sceneTitle: string // 场景标题 (如 "星幕启航")

  // 核心内容
  text: string // 剧本旁白
  prompt: string // AI 绘画提示词
  duration: number // 持续时长(秒)

  // 视觉参数
  shotScale: 'close-up' | 'medium' | 'full' | 'long' // 景别: 特写/中景/全景/远景
  cameraMove: 'static' | 'pan' | 'zoom-in' | 'zoom-out' | 'tilt' // 运镜
  tone: 'cold' | 'warm' | 'dark' | 'bright' // 色调

  // 结果图
  image: string
}

// 导出配置接口 (生成预览)
export interface ExportConfig {
  coverImage: string
  coverTitle: string
  hasSubtitle: boolean
  bgmId: string
  bgmVolume: number
  videoRatio: '16:9' | '9:16' | '1:1'
}

// ==========================================
// 2. Store 定义
// ==========================================

export const useProjectStore = defineStore('project', () => {
  // --- State: 流程控制 ---
  const currentStep = ref(1) // 当前处于第几步 (1-5)

  // --- State: 步骤 1 (剧本拆解) ---
  const scriptRaw = ref('') // 用户输入的原始文本
  const scriptStyle = ref('realistic') // 选中的风格

  // --- State: 步骤 2 (资产库) ---
  // 预置一些假数据，方便调试界面
  const assets = ref<Asset[]>([
    {
      id: 'c1',
      type: 'character',
      name: '潮酷猫',
      gender: 'male',
      image: 'https://placehold.co/200x200/1a1a2e/FFF?text=CatBoy',
    },
    {
      id: 'c2',
      type: 'character',
      name: '滑板少女',
      gender: 'female',
      image: 'https://placehold.co/200x200/2e1a1a/FFF?text=Skater',
    },
    {
      id: 's1',
      type: 'scene',
      name: '赛博街道',
      image: 'https://placehold.co/200x200/1a2e1a/FFF?text=Street',
    },
  ])

  // --- State: 步骤 3 & 4 (分镜列表) ---
  const shots = ref<Shot[]>([
    {
      id: '1-1',
      sceneId: 's1',
      sceneTitle: '星幕启航',
      text: '银色飞船在星云与繁星间缓慢航行，尾迹划破星幕...',
      prompt: 'Silver spaceship flying in nebula, cyberpunk style, high detail...',
      duration: 3,
      shotScale: 'full',
      cameraMove: 'pan',
      tone: 'cold',
      image: 'https://placehold.co/800x450/111/FFF?text=Shot+1-1',
    },
    {
      id: '1-2',
      sceneId: 's1',
      sceneTitle: '星幕启航',
      text: '镜头推进，特写飞船驾驶舱内的仪表盘闪烁...',
      prompt: 'Cockpit dashboard close up, glowing buttons...',
      duration: 2,
      shotScale: 'close-up',
      cameraMove: 'zoom-in',
      tone: 'cold',
      image: 'https://placehold.co/800x450/222/FFF?text=Shot+1-2',
    },
  ])
  const activeShotId = ref('1-1') // 当前选中的分镜ID

  // --- State: 步骤 5 (配置) ---
  const config = ref<ExportConfig>({
    coverImage: '',
    coverTitle: '我的赛博大片',
    hasSubtitle: true,
    bgmId: 'bgm-01',
    bgmVolume: 50,
    videoRatio: '16:9',
  })

  // --- Getters (计算属性) ---
  // 自动获取当前选中的分镜对象
  const currentShot = computed(() => {
    return shots.value.find((s) => s.id === activeShotId.value) || shots.value[0]
  })

  // --- Actions (方法) ---

  // 切换步骤
  function setStep(step: number) {
    currentStep.value = step
  }

  // 添加新资产
  function addAsset(newAsset: Asset) {
    assets.value.push(newAsset)
  }

  // 添加新分镜
  function addShot() {
    const newId = `1-${shots.value.length + 1}`
    shots.value.push({
      id: newId,
      sceneId: 's1',
      sceneTitle: '新场景',
      text: '请输入分镜描述...',
      prompt: '',
      duration: 3,
      shotScale: 'medium',
      cameraMove: 'static',
      tone: 'cold',
      image: 'https://placehold.co/800x450/333/FFF?text=New+Shot',
    })
    activeShotId.value = newId // 自动选中新分镜
  }

  return {
    currentStep,
    scriptRaw,
    scriptStyle,
    assets,
    shots,
    activeShotId,
    currentShot,
    config,
    setStep,
    addAsset,
    addShot,
  }
})
