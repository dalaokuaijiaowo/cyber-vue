import { defineStore } from 'pinia'
import { ref, computed, watch, nextTick } from 'vue'
import { mockAssets, mockShots } from './mockData'
import { AudioManager } from '../utils/AudioManager'

// ==========================================
// 1. 类型定义 (Type Definitions)
// ==========================================

export interface Asset {
  id: string
  type: 'character' | 'scene'
  name: string
  image: string
  gender?: 'male' | 'female' | 'unknown'
  voice?: string
}

export interface Shot {
  id: string
  sceneId: string
  sceneTitle: string

  // 核心内容
  text: string
  prompt: string
  duration: number

  style?: string // 风格 (如 cyberpunk)
  size?: '16:9' | '9:16' | '1:1' | '4:3' // 尺寸
  referenceImage?: string // 参考图

  // 视觉参数
  shotScale: 'close-up' | 'medium' | 'full' | 'long'
  cameraMove: 'static' | 'pan' | 'zoom-in' | 'zoom-out' | 'tilt'
  tone: 'cold' | 'warm' | 'dark' | 'bright'

  // Step3 中绑定了 gender，需在此定义
  gender?: 'male' | 'female' | 'unknown'
  characterId?: string // 关联的角色 Asset ID
  sceneAssetId?: string // 关联的场景 Asset ID

  // 结果图与状态
  image: string
  video?: string // 支持视频上传预览
  status: 'idle' | 'generating' | 'done' | 'error'
}

export interface ExportConfig {
  coverImage: string
  coverTitle: string
  hasSubtitle: boolean
  bgmId: string
  bgmVolume: number
  videoRatio: '16:9' | '9:16' | '1:1' | '4:3'
  titlePosition: 'top' | 'center' | 'bottom'

  // 字幕高级设置
  subtitleFont: string
  subtitleSize: number
  subtitleColor: string
  subtitleBgColor: string
  subtitlePosition: 'top' | 'bottom' | 'custom'

  // 视频效果设置
  effects: {
    fade: boolean
    transition: boolean
    filter: boolean
    motionBlur: boolean
    vignette: boolean
  }

  // 视频编辑设置
  transitionType: 'crossfade' | 'slide' | 'zoom' | 'wipe' | 'cube'
  videoSpeed: number
  rotation: number
}

// ==========================================
// 2. Store 定义
// ==========================================

export const useProjectStore = defineStore('project', () => {
  // [新增] Security: 转义特殊字符，防止 XSS/注入
  function escapeHtml(str: string): string {
    if (typeof str !== 'string') return str
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
  }

  // [新增] Security: 深度递归清洗对象
  function sanitizePayload<T>(data: T): T {
    if (Array.isArray(data)) {
      return (data as unknown[]).map(item => sanitizePayload(item)) as unknown as T
    }
    if (data !== null && typeof data === 'object') {
      const cleanData: Record<string, unknown> = {}
      for (const key in data) {
        cleanData[key] = sanitizePayload((data as Record<string, unknown>)[key])
      }
      return cleanData as unknown as T
    }
    if (typeof data === 'string') {
      return escapeHtml(data as string) as unknown as T
    }
    return data
  }
  // --------------------------------------------------
  // State (数据层)
  // --------------------------------------------------

  const stored = localStorage.getItem('cyber-project')
  const initData = stored ? JSON.parse(stored) : null

  const currentStep = ref(initData?.currentStep || 1)
  const scriptRaw = ref(initData?.scriptRaw || '')
  const scriptStyle = ref(initData?.scriptStyle || 'realistic')
  const assets = ref<Asset[]>(initData?.assets || mockAssets)

  // 4. Step 3 & 4: 分镜 (如果没有缓存且Mock数据为空，创建默认场景和镜头)
  const initialShots = initData?.shots || mockShots
  // 如果没有初始分镜，创建一个默认场景和镜头
  if (initialShots.length === 0) {
    initialShots.push({
      id: 'shot-1-1',
      sceneId: 'scene-1',
      sceneTitle: '场景：1',
      text: scriptRaw.value,
      prompt: '默认场景描述',
      duration: 5,
      gender: 'male',
      shotScale: 'medium',
      cameraMove: 'static',
      tone: 'bright',
      image: '',
      status: 'idle',
      characterId: '',
      sceneAssetId: '',
    })
  }
  const shots = ref<Shot[]>(initialShots)
  const activeShotId = ref(shots.value[0]?.id || '')

  // 修复：新增 generatedVideo 状态 (Step 5 需要)
  const generatedVideo = ref<string>(initData?.generatedVideo || '')

  const config = ref<ExportConfig>(
    initData?.config || {
      coverImage: '',
      coverTitle: '我的赛博大片',
      hasSubtitle: true,
      bgmId: 'bgm-01',
      bgmVolume: 50,
      videoRatio: '16:9',
      titlePosition: 'center',
      subtitleFont: 'Arial',
      subtitleSize: 18,
      subtitleColor: '#ffffff',
      subtitleBgColor: 'rgba(0, 0, 0, 0.7)',
      subtitlePosition: 'bottom',
      effects: {
        fade: false,
        transition: false,
        filter: false,
        motionBlur: false,
        vignette: false
      },
      transitionType: 'crossfade',
      videoSpeed: 1,
      rotation: 0
    },
  )

  // --------------------------------------------------
  // 历史记录栈 (Undo/Redo)
  // --------------------------------------------------
  const historyStack = ref<string[]>([])
  const historyIndex = ref(-1)
  const isUndoing = ref(false)

  // --------------------------------------------------
  // Getters
  // --------------------------------------------------

  const currentShot = computed(() => {
    return shots.value.find((s) => s.id === activeShotId.value) || shots.value[0]
  })

  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < historyStack.value.length - 1)

  // --------------------------------------------------
  // Actions
  // --------------------------------------------------

  function setStep(step: number) {
    currentStep.value = step
  }

  // --- 资产管理 ---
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

  // --- 分镜管理 ---
  function setActiveShot(id: string) {
    activeShotId.value = id
  }

  // 获取当前最大场景编号
  function getMaxSceneNumber(): number {
    const sceneNumbers = shots.value.map((shot) => {
      // 匹配多种场景标题格式："场景：数字" 或 "场景数字"
      const match = shot.sceneTitle.match(/场景[：\s]*(\d+)/)
      return match ? parseInt(match[1] || '0') : 0
    })
    return Math.max(...sceneNumbers, 0)
  }

  // 获取指定场景下的最大镜头编号
  function getMaxShotNumber(sceneNumber: number): number {
    const shotNumbers = shots.value
      .filter((shot) => {
        // 匹配多种场景标题格式："场景：数字" 或 "场景数字"
        const match = shot.sceneTitle.match(/场景[：\s]*(\d+)/)
        return match ? parseInt(match[1] || '0') === sceneNumber : false
      })
      .map((shot) => {
        const match = shot.id.match(/^shot-(\d+)-(\d+)$/)
        return match ? parseInt(match[2] || '0') : 0
      })
    return Math.max(...shotNumbers, 0)
  }

  // 新增场景
  function addScene() {
    const sceneNumber = getMaxSceneNumber() + 1
    const newId = `shot-${sceneNumber}-1`
    shots.value.push({
      id: newId,
      sceneId: `scene-${Date.now()}`, // 简易生成
      sceneTitle: `场景：${sceneNumber}`,
      text: '请输入描述...',
      prompt: '',
      duration: 3,
      shotScale: 'medium',
      cameraMove: 'static',
      style: 'cyberpunk',
      size: '16:9',
      referenceImage: '',
      tone: 'cold',
      image: 'https://placehold.co/800x450/333/FFF?text=New+Shot',
      status: 'idle',
      gender: 'male', // 默认值
    })
    activeShotId.value = newId
  }

  // 新增镜头（在当前场景下）
  function addShot(sceneNumber: number) {
    const shotNumber = getMaxShotNumber(sceneNumber) + 1
    const newId = `shot-${sceneNumber}-${shotNumber}`

    // 找到当前场景的位置，在该场景最后一个镜头后插入
    const sceneShots = shots.value.filter((shot) => {
      const match = shot.sceneTitle.match(/^场景：(\d+)$/)
      return match ? parseInt(match[1] || '0') === sceneNumber : false
    })

    const lastSceneShot = sceneShots[sceneShots.length - 1]
    const lastSceneShotIndex = lastSceneShot
      ? shots.value.findIndex((shot) => shot.id === lastSceneShot.id)
      : -1

    const newShot = {
      id: newId,
      sceneId: `scene-${sceneNumber}`,
      sceneTitle: `场景：${sceneNumber}`,
      text: scriptRaw.value,
      prompt: '',
      duration: 3,
      gender: 'male' as const,
      shotScale: 'medium' as const,
      cameraMove: 'static' as const,
      tone: 'cold' as const,
      image: '',
      status: 'idle' as const,
      characterId: '',
      sceneAssetId: '',
    }

    if (lastSceneShotIndex !== -1) {
      shots.value.splice(lastSceneShotIndex + 1, 0, newShot)
    } else {
      shots.value.push(newShot)
    }

    activeShotId.value = newId
  }

  function deleteShot(id: string) {
    if (shots.value.length <= 1) return
    shots.value = shots.value.filter((s) => s.id !== id)
    activeShotId.value = shots.value[0]?.id || ''
  }

  function duplicateShot(id: string) {
    const index = shots.value.findIndex((s) => s.id === id)
    if (index === -1) return

    const newShot: Shot = JSON.parse(JSON.stringify(shots.value[index]))
    newShot.id = `shot-${Date.now()}`
    newShot.text += ' (副本)'
    newShot.status = 'idle'

    shots.value.splice(index + 1, 0, newShot)
  }

  function moveShot(fromIndex: number, toIndex: number) {
    if (fromIndex < 0 || fromIndex >= shots.value.length) return
    const item = shots.value.splice(fromIndex, 1)[0]
    if (item) {
      shots.value.splice(toIndex, 0, item)
    }
  }

  // --- API 模拟与生成 ---
  async function fetchAIImage(prompt: string): Promise<string> {
    try {
      const delay = 1500 + Math.random() * 2000
      await new Promise((resolve) => setTimeout(resolve, delay))

      if (Math.random() < 0.1) {
        throw new Error('Network Error: GPU Busy')
      }

      const seed = Math.floor(Math.random() * 9999)
      return `https://placehold.co/800x450/${seed}/FFF?text=AI:${encodeURIComponent(prompt.slice(0, 10))}`
    } catch (error) {
      console.error('API Call Failed:', error)
      throw error
    }
  }

  async function generateShotImage(shotId: string) {
    const shot = shots.value.find((s) => s.id === shotId)
    if (!shot) return

    shot.status = 'generating'

    try {
      const imageUrl = await fetchAIImage(shot.prompt || 'cyberpunk scene')
      shot.image = imageUrl
      shot.status = 'done'
    } catch (error) {
      shot.status = 'error'
    }
  }

  async function generateVideo() {
    //  Security: 在提交给后端 API 前，组装并彻底清洗数据
    const rawPayload = {
      script: scriptRaw.value,
      shots: shots.value,
      config: config.value
    }
    const safePayload = sanitizePayload(rawPayload)
    
    // TODO: 将 safePayload 发送给真实 API
    // await api.post('/generate', safePayload)
    // 模拟生成过程
    await new Promise((resolve) => setTimeout(resolve, 2000))
    // 设置生成的视频链接 (示例视频)
    generatedVideo.value =
      'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
  }

  // --- 音频与导出 ---
  function playBGM(url: string) {
    AudioManager.getInstance().play(url)
  }

  function stopBGM() {
    AudioManager.getInstance().stop()
  }

  function exportProjectJson() {
    if (!scriptRaw.value || scriptRaw.value.trim() === '') {
      throw new Error('导出失败：剧本内容不能为空，请在第一步输入剧本。')
    }
    if (shots.value.length === 0) {
      throw new Error('导出失败：分镜列表为空，请至少创建一个分镜。')
    }
    if (!config.value.bgmId) {
      throw new Error('导出失败：未选择背景音乐，请在预览页设置。')
    }

    const cleanData = sanitizePayload({
      script: scriptRaw.value,
      assets: assets.value,
      shots: shots.value,
      config: config.value,
    })

    const output = {
      project: 'CyberVideo',
      version: '1.0',
      data: cleanData,
    }
    console.log('Exporting Project:', output)
    return output
  }

  // --------------------------------------------------
  // 历史记录 (Undo/Redo)
  // --------------------------------------------------

  function recordHistory() {
    if (isUndoing.value) return

    if (historyIndex.value < historyStack.value.length - 1) {
      historyStack.value = historyStack.value.slice(0, historyIndex.value + 1)
    }

    const snapshot = JSON.stringify({
      scriptRaw: scriptRaw.value,
      assets: assets.value,
      shots: shots.value,
    })

    historyStack.value.push(snapshot)
    historyIndex.value++

    if (historyStack.value.length > 20) {
      historyStack.value.shift()
      historyIndex.value--
    }
  }

  function undo() {
    if (historyIndex.value > 0) {
      isUndoing.value = true
      historyIndex.value--

      const snapshot = JSON.parse(historyStack.value[historyIndex.value] || '{}')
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

  function redo() {
    if (historyIndex.value < historyStack.value.length - 1) {
      isUndoing.value = true
      historyIndex.value++

      const snapshot = JSON.parse(historyStack.value[historyIndex.value] || '{}')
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
  // Watchers
  // --------------------------------------------------

  // 监听scriptRaw变化，自动更新所有场景的第一个镜头文本
  watch(scriptRaw, (newScript) => {
    if (newScript && shots.value.length > 0) {
      // 按场景分组
      const sceneMap = new Map<string, Shot[]>()
      shots.value.forEach((shot) => {
        if (!sceneMap.has(shot.sceneTitle)) {
          sceneMap.set(shot.sceneTitle, [])
        }
        sceneMap.get(shot.sceneTitle)?.push(shot)
      })

      // 更新每个场景的第一个镜头的文本
      sceneMap.forEach((sceneShots) => {
        const firstShot = sceneShots[0] // 先尝试取出第一个元素
        if (firstShot) {
          // 如果它确实存在（不是 undefined）
          firstShot.text = newScript
        }
      })
    }
  })

  // Watch 1: 自动保存到 LocalStorage (Persistence)
  watch(
    [currentStep, scriptRaw, assets, shots, config, generatedVideo],
    () => {
      const dump = {
        currentStep: currentStep.value,
        scriptRaw: scriptRaw.value,
        scriptStyle: scriptStyle.value,
        assets: assets.value,
        shots: shots.value,
        config: config.value,
        generatedVideo: generatedVideo.value,
      }
      localStorage.setItem('cyber-project', JSON.stringify(dump))
    },
    { deep: true },
  )

  // Watch 2: History Recorder
  watch(
    [scriptRaw, assets, shots],
    () => {
      recordHistory()
    },
    { deep: true },
  )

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
    generatedVideo, // 导出新增状态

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
    addScene, // 导出新增方法
    deleteShot,
    duplicateShot,
    moveShot,
    generateShotImage,
    generateVideo, // 导出新增方法
    playBGM,
    stopBGM,
    exportProjectJson,

    // Undo/Redo Actions
    undo,
    redo,
  }
})
