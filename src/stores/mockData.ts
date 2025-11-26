// src/stores/mockData.ts
import type { Asset, Shot } from './project'

// 1. 模拟 10 个角色数据
export const mockAssets: Asset[] = [
  {
    id: 'c1',
    type: 'character',
    name: '赛博猫娘',
    gender: 'female',
    image: 'https://placehold.co/200x200/220033/FFF?text=Cat+Girl',
  },
  {
    id: 'c2',
    type: 'character',
    name: '机械战警',
    gender: 'male',
    image: 'https://placehold.co/200x200/003344/FFF?text=RoboCop',
  },
  {
    id: 'c3',
    type: 'character',
    name: '黑客少年',
    gender: 'male',
    image: 'https://placehold.co/200x200/111111/FFF?text=Hacker',
  },
  {
    id: 's1',
    type: 'scene',
    name: '霓虹雨夜',
    image: 'https://placehold.co/200x200/000033/FFF?text=Rainy+Night',
  },
  {
    id: 's2',
    type: 'scene',
    name: '荒坂塔顶',
    image: 'https://placehold.co/200x200/331100/FFF?text=Tower+Top',
  },
  // ... 你可以复制更多
]

// 2. 模拟初始分镜
export const mockShots: Shot[] = [
  {
    id: 'shot-1',
    sceneId: 'scene-1',
    sceneTitle: '序幕：觉醒',
    text: '镜头缓慢推进，黑暗中亮起一双蓝色的电子眼...',
    prompt: 'Extreme close up, blue electronic eyes glowing in dark...',
    duration: 3,
    shotScale: 'close-up',
    cameraMove: 'zoom-in',
    tone: 'dark',
    image: 'https://placehold.co/800x450/000/FFF?text=Shot+1',
    status: 'idle',
  },
  {
    id: 'shot-2',
    sceneId: 'scene-1',
    sceneTitle: '序幕：觉醒',
    text: '主角站起身，看向窗外的霓虹城市。',
    prompt: 'Wide shot, cyberpunk city skyline from window...',
    duration: 5,
    shotScale: 'full',
    cameraMove: 'pan',
    tone: 'cold',
    image: 'https://placehold.co/800x450/112/FFF?text=Shot+2',
    status: 'idle',
  },
]
