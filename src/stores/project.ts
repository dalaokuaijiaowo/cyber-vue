import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { mockAssets, mockShots } from './mockData' // Day 2: 引入 Mock 数据
import { AudioManager } from '../utils/AudioManager' // Day 6: 引入音频管理器

// ==========================================
// 1. 类型定义 (Type Definitions) - 全期通用
// ==========================================

// 资产接口 (对应 Step 2)
export interface Asset {
  id: string
  type: 'character' | 'scene'
  name: string
  image: string
  gender?: 'male' | 'female' | 'unknown'
  voice?: string
}

// 分镜接口 (对应 Step 3 & 4)
export interface Shot {
  id: string
  sceneId: string
  sceneTitle: string

  // 核心内容
  text: string
  prompt: string
  duration: number

  // 视觉参数 (Step 3 下拉框)
  shotScale: 'close-up' | 'medium' | 'full' | 'long'
  cameraMove: 'static' | 'pan' | 'zoom-in' | 'zoom-out' | 'tilt'
  tone: 'cold' | 'warm' | 'dark' | 'bright'

  // 结果图与状态 (Step 4 & Day 5 AI模拟)
  image: string
  status: 'idle' | 'generating' | 'done' | 'error' // Day 5 新增状态
}

// 导出配置接口 (对应 Step 5)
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
  // --------------------------------------------------
  // State (数据层) - 融合 Day 2 持久化逻辑
  // --------------------------------------------------

  // 尝试从 localStorage 读取旧数据
  const stored = localStorage.getItem('cyber-project')
  const initData = stored ? JSON.parse(stored) : null

  // 1. 全局流程
  const currentStep = ref(initData?.currentStep || 1)

  // 2. Step 1: 剧本
  const scriptRaw = ref(initData?.scriptRaw || '')
  const scriptStyle = ref(initData?.scriptStyle || 'realistic')

  // 3. Step 2: 资产 (如果没有缓存，就加载 Mock 数据)
  const assets = ref<Asset[]>(initData?.assets || mockAssets)

  // 4. Step 3 & 4: 分镜 (如果没有缓存，就加载 Mock 数据)
  const shots = ref<Shot[]>(initData?.shots || mockShots)
  const activeShotId = ref(shots.value[0]?.id || '')

  // 5. Step 5: 配置
  const config = ref<ExportConfig>(
    initData?.config || {
      coverImage: '',
      coverTitle: '我的赛博大片',
      hasSubtitle: true,
      bgmId: 'bgm-01',
      bgmVolume: 50,
      videoRatio: '16:9',
    },
  )

  // --------------------------------------------------
  // Getters (计算属性)
  // --------------------------------------------------

  const currentShot = computed(() => {
    return shots.value.find((s) => s.id === activeShotId.value) || shots.value[0]
  })

  // --------------------------------------------------
  // Actions (逻辑层)
  // --------------------------------------------------

  // --- 基础导航 ---
  function setStep(step: number) {
    currentStep.value = step
  }

  // --- Day 3 Logic: 资产管理 (Assets) ---
  function createAsset(data: Omit<Asset, 'id'>) {
    const newAsset: Asset = {
      id: `asset-${Date.now()}`,
      ...data,
    }
    assets.value.unshift(newAsset)
  }

  function deleteAsset(id: string) {
    const index = assets.value.findIndex((a) => a.id === id)
    if (index !== -1) assets.value.splice(index, 1)
  }

  // --- Day 4 Logic: 分镜管理 (Shots) ---
  function setActiveShot(id: string) {
    activeShotId.value = id
  }

  function addShot() {
    const newId = `shot-${Date.now()}`
    shots.value.push({
      id: newId,
      sceneId: 's1',
      sceneTitle: '新场景',
      text: '请输入描述...',
      prompt: '',
      duration: 3,
      shotScale: 'medium',
      cameraMove: 'static',
      tone: 'cold',
      image: 'https://placehold.co/800x450/333/FFF?text=New+Shot',
      status: 'idle',
    })
    activeShotId.value = newId
  }

  function deleteShot(id: string) {
    if (shots.value.length <= 1) return // 至少保留一个
    shots.value = shots.value.filter((s) => s.id !== id)
    activeShotId.value = shots.value[0]?.id || ''
  }

  // 核心逻辑：克隆分镜
  function duplicateShot(id: string) {
    const index = shots.value.findIndex((s) => s.id === id)
    if (index === -1) return

    // 深拷贝
    const newShot: Shot = JSON.parse(JSON.stringify(shots.value[index]))
    newShot.id = `shot-${Date.now()}`
    newShot.text += ' (副本)'
    newShot.status = 'idle' // 重置生成状态

    shots.value.splice(index + 1, 0, newShot)
  }

  // 核心逻辑：拖拽排序
  function moveShot(fromIndex: number, toIndex: number) {
    // 安全检查：防止越界
    if (fromIndex < 0 || fromIndex >= shots.value.length) return

    // 取出元素
    const item = shots.value.splice(fromIndex, 1)[0]

    // 只有当 item 真的存在时，才插入回去
    if (item) {
      shots.value.splice(toIndex, 0, item)
    }
  }

  // --- Day 5 Logic: AI 生成模拟 ---
  async function generateShotImage(shotId: string) {
    const shot = shots.value.find((s) => s.id === shotId)
    if (!shot) return

    shot.status = 'generating' // 设置状态：Dev B 的界面会显示转圈圈

    // 模拟网络请求延迟
    await new Promise((resolve) => setTimeout(resolve, 3000))

    shot.status = 'done'
    shot.image = `https://placehold.co/800x450/${Math.floor(Math.random() * 999)}/FFF?text=AI+Result`
  }

  // --- Day 6 Logic: 音频与配置 ---
  function playBGM(url: string) {
    AudioManager.getInstance().play(url)
  }

  function stopBGM() {
    AudioManager.getInstance().stop()
  }

  function exportProjectJson() {
    const output = {
      project: 'CyberVideo',
      version: '1.0',
      data: {
        script: scriptRaw.value,
        assets: assets.value,
        shots: shots.value,
        config: config.value,
      },
    }
    console.log('Exporting Project:', output)
    return output
  }

  // --------------------------------------------------
  // Future Tasks (Day 7-12 预留空间)
  // --------------------------------------------------

  /* * [Day 8] TODO: 接入真实后端 API
   * async function fetchAIImage(prompt: string) { ... }
   */

  /* * [Day 10] TODO: 撤销/重做 (Undo/Redo) 历史记录栈
   * const historyStack = ref([])
   * function undo() { ... }
   */

  // --------------------------------------------------
  // Persistence (Day 2: 自动保存)
  // --------------------------------------------------
  watch(
    [currentStep, scriptRaw, assets, shots, config],
    () => {
      const dump = {
        currentStep: currentStep.value,
        scriptRaw: scriptRaw.value,
        scriptStyle: scriptStyle.value,
        assets: assets.value,
        shots: shots.value,
        config: config.value,
      }
      localStorage.setItem('cyber-project', JSON.stringify(dump))
    },
    { deep: true },
  )

  return {
    // State
    currentStep,
    scriptRaw,
    scriptStyle,
    assets,
    shots,
    activeShotId,
    config,

    // Getters
    currentShot,

    // Actions
    setStep,
    createAsset,
    deleteAsset,
    setActiveShot,
    addShot,
    deleteShot,
    duplicateShot,
    moveShot,
    generateShotImage,
    playBGM,
    stopBGM,
    exportProjectJson,
  }
})
