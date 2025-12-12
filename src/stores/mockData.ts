// src/stores/mockData.ts
import type { Asset, Shot } from './project'

const getLocalImage = (imageName: string): string => {
  return new URL(`../assets/img/${imageName}`, import.meta.url).href
}
// 1. 模拟数据
export const mockAssets: Asset[] = [
  {
    id: 'c1',
    type: 'character',
    name: '赛博猫娘',
    gender: 'female',
    voice: '青年女声', 
    image: getLocalImage('4.png'),
  },
  {
    id: 'c2',
    type: 'character',
    name: '机械战警',
    gender: 'male',
    voice: '中年男声', 
    image: getLocalImage('RoboCop.png'),
  },
  {
    id: 'c3',
    type: 'character',
    name: '黑客少年',
    gender: 'male',
    voice: '青年男声', 
    image: getLocalImage('Hacker.png'),
  },
  {
    id: 's1',
    type: 'scene',
    name: '霓虹雨夜',
    image: getLocalImage('scene_rain.png'),
  },
  {
    id: 's2',
    type: 'scene',
    name: '荒坂塔顶',
    image: getLocalImage('scene_tower.png'),
  },
  {
    id: 'c4',
    type: 'character',
    name: '暗夜游侠',
    gender: 'male',
    voice: '低沉男声',
    image: getLocalImage('4.png'), // 假设你有这张图，或复用现有图
  },
  {
    id: 'c5',
    type: 'character',
    name: '全息歌姬',
    gender: 'female',
    voice: '空灵女声',
    image: getLocalImage('4.png'),
  },
  {
    id: 's3',
    type: 'scene',
    name: '地下城入口',
    image: getLocalImage('4.png'),
  },
]

// 2. 模拟初始分镜 (保持为空，或者根据需要添加)
export const mockShots: Shot[] = []