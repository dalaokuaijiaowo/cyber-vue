import { defineStore } from 'pinia'
import { ref, computed, watch, nextTick } from 'vue'
import { mockAssets, mockShots } from './mockData'
import { AudioManager } from '../utils/AudioManager'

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
  // State (数据层) - 持久化逻辑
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
  // 历史记录栈 (Undo/Redo)
  // --------------------------------------------------
  const historyStack = ref<string[]>([]) // 存储状态快照的 JSON 字符串
  const historyIndex = ref(-1) // 当前历史指针
  const isUndoing = ref(false) // 锁：防止 undo/redo 过程触发 watch

  // --------------------------------------------------
  // Getters (计算属性)
  // --------------------------------------------------

  const currentShot = computed(() => {
    return shots.value.find((s) => s.id === activeShotId.value) || shots.value[0]
  })

  // 是否可以撤销/重做
  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < historyStack.value.length - 1)

  // --------------------------------------------------
  // Actions (逻辑层)
  // --------------------------------------------------

  // --- 基础导航 ---
  function setStep(step: number) {
    currentStep.value = step
  }

  // --- 资产管理 (Assets) ---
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

  // --- 分镜管理 (Shots) ---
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

  // --- 真实 API 模拟 (Network Layer) ---
  async function fetchAIImage(prompt: string): Promise<string> {
    try {
      // 真实场景：这里会使用 fetch 发送请求
      // const res = await fetch('/api/generate', { method: 'POST', body: JSON.stringify({ prompt }) })
      // const data = await res.json()

      // 模拟网络延迟 (1.5秒 - 3.5秒随机)
      const delay = 1500 + Math.random() * 2000
      await new Promise((resolve) => setTimeout(resolve, delay))

      // 模拟随机失败 (10% 概率)
      if (Math.random() < 0.1) {
        throw new Error('Network Error: GPU Busy')
      }

      // 返回模拟的图片 URL
      const seed = Math.floor(Math.random() * 9999)
      return `https://placehold.co/800x450/${seed}/FFF?text=AI:${encodeURIComponent(prompt.slice(0, 10))}`
    } catch (error) {
      console.error('API Call Failed:', error)
      throw error // 抛出错误供上层处理
    }
  }

  // --- AI 生成业务逻辑 ---
  async function generateShotImage(shotId: string) {
    const shot = shots.value.find((s) => s.id === shotId)
    if (!shot) return

    shot.status = 'generating' // 设置 UI 状态

    try {
      // 调用 真实 API 模拟 层
      const imageUrl = await fetchAIImage(shot.prompt || 'cyberpunk scene')

      shot.image = imageUrl
      shot.status = 'done'
    } catch (error) {
      shot.status = 'error'
      // 实际项目中这里可以弹出一个 Toast 提示错误
    }
  }

  // --- 音频与配置 ---
  function playBGM(url: string) {
    AudioManager.getInstance().play(url)
  }

  function stopBGM() {
    AudioManager.getInstance().stop()
  }

  function exportProjectJson() {
    // 1. 校验：必须有剧本
    if (!scriptRaw.value || scriptRaw.value.trim() === '') {
      throw new Error('导出失败：剧本内容不能为空，请在第一步输入剧本。')
    }

    // 2. 校验：必须有分镜
    if (shots.value.length === 0) {
      throw new Error('导出失败：分镜列表为空，请至少创建一个分镜。')
    }

    // 3. 校验：必须选择背景音乐 (根据需求)
    if (!config.value.bgmId) {
      throw new Error('导出失败：未选择背景音乐，请在预览页设置。')
    }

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
  // 历史记录实现 (Undo/Redo)
  // --------------------------------------------------

  // 记录快照
  function recordHistory() {
    if (isUndoing.value) return

    // 如果当前不在栈顶（说明做过撤销），删除当前指针之后的所有记录
    if (historyIndex.value < historyStack.value.length - 1) {
      historyStack.value = historyStack.value.slice(0, historyIndex.value + 1)
    }

    // 保存核心数据快照
    const snapshot = JSON.stringify({
      scriptRaw: scriptRaw.value,
      assets: assets.value,
      shots: shots.value,
    })

    historyStack.value.push(snapshot)
    historyIndex.value++

    // 限制历史记录长度 (例如 20 步)，防止内存溢出
    if (historyStack.value.length > 20) {
      historyStack.value.shift()
      historyIndex.value--
    }
  }

  // 撤销
  function undo() {
    if (historyIndex.value > 0) {
      isUndoing.value = true // 加锁
      historyIndex.value--

      const snapshot = JSON.parse(historyStack.value[historyIndex.value] || '{}')
      // 恢复数据
      scriptRaw.value = snapshot.scriptRaw
      assets.value = snapshot.assets
      shots.value = snapshot.shots

      // 使用 nextTick 确保 DOM 更新后再解锁
      nextTick(() => {
        setTimeout(() => {
          isUndoing.value = false
        }, 100)
      })
    }
  }

  // 重做
  function redo() {
    if (historyIndex.value < historyStack.value.length - 1) {
      isUndoing.value = true // 加锁
      historyIndex.value++

      const snapshot = JSON.parse(historyStack.value[historyIndex.value] || '{}')
      // 恢复数据
      scriptRaw.value = snapshot.scriptRaw
      assets.value = snapshot.assets
      shots.value = snapshot.shots

      nextTick(() => {
        setTimeout(() => {
          isUndoing.value = false
        }, 100)
      })
    }
  }

  // --------------------------------------------------
  // Watchers (监听器)
  // --------------------------------------------------

  // Watch 1: 自动保存到 LocalStorage (Persistence)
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

  // Watch 2: 自动记录历史 (History Recorder) - Day 10
  // 监听剧本、资产、分镜的变化，自动推入历史栈
  watch(
    [scriptRaw, assets, shots],
    () => {
      // 使用 debounce (防抖) 或者是简单的锁机制
      // 这里直接调用，实际生产环境建议加防抖
      recordHistory()
    },
    { deep: true },
  )

  // 初始化：记录初始状态
  if (historyStack.value.length === 0) {
    recordHistory()
  }

  return {
    // State
    currentStep,
    scriptRaw,
    scriptStyle,
    assets,
    shots,
    activeShotId,
    config,

    // Undo/Redo State
    canUndo,
    canRedo,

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

    // Undo/Redo Actions
    undo,
    redo,
  }
})
