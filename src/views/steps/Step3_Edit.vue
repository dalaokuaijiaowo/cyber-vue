<template>
  <div class="step3-edit">
    <!-- 顶部进度条 -->
    <el-card class="progress-section" shadow="never" :body-style="{ padding: '20px 0', backgroundColor: 'rgba(26, 26, 26, 0.5)', border: 'none' }">
      <StepIndicator :current-step="3" />
    </el-card>

    <!-- 分镜编辑区域 - 左右布局 -->
    <div class="edit-main-container">
      <!-- 分镜内容 -->
      <div class="shots-container">
        <div
          v-for="(sceneShots, sceneIndex) in groupedShots"
          :key="sceneIndex"
          class="scene-container"
        >
          <!-- 场景头部 -->
          <div class="scene-header">
            <h2 class="scene-title">场景：{{ sceneIndex + 1 }}</h2>
            <div class="scene-actions">
              <el-button type="primary" plain @click="store.addScene">+</el-button>
              <el-button type="danger" plain @click="deleteScene(sceneShots[0]?.sceneTitle || '')" :disabled="groupedShots.length <= 1">-</el-button>
            </div>
          </div>

          <!-- 场景内的剧本内容 -->
          <div class="scene-script-content" v-if="sceneShots[0]">
            <div class="script-form">
              <!-- 剧本片段内容 -->
              <div class="form-section">
                <label class="section-label">剧本片段内容</label>
                <el-input
                  type="textarea"
                  v-model="sceneShots[0].text"
                  placeholder="步骤一中输入的文本..."
                  rows="6"
                  class="content-textarea"
                ></el-input>
              </div>

              <!-- 场景属性 -->
              <div class="form-section scene-properties">
                <label class="section-label">场景属性</label>
                <div class="properties-grid">
                  <div class="info-item">
                    <label class="info-label">地点</label>
                    <el-select v-model="sceneShots[0].sceneAssetId" class="select-input" placeholder="选择场景">
                      <el-option label="不指定" value="" />
                      <el-option
                        v-for="scene in availableScenes"
                        :key="scene.id"
                        :label="scene.name"
                        :value="scene.id"
                      />
                    </el-select>
                  </div>

                  <div class="info-item">
                    <label class="info-label">功能</label>
                    <el-select v-model="selectedFunction" class="select-input">
                      <el-option value="">选择功能</el-option>
                      <el-option value="dialogue">对话</el-option>
                      <el-option value="action">动作</el-option>
                      <el-option value="transition">过渡</el-option>
                    </el-select>
                  </div>

                  <div class="info-item">
                    <label class="info-label">角色</label>
                    <el-select v-model="sceneShots[0].characterId" class="select-input" placeholder="选择角色">
                      <el-option label="不指定" value="" />
                      <el-option
                        v-for="char in availableCharacters"
                        :key="char.id"
                        :label="char.name"
                        :value="char.id"
                      />
                    </el-select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 场景内的镜头列表 -->
          <div class="scene-shots">
            <div class="scene-shots-header">
              <h3 class="section-label">镜头容器</h3>
            </div>
            <div v-for="(shot, shotIndex) in sceneShots" :key="shot.id" class="shot-card">
              <div class="shot-header">
                <div class="shot-title-section">
                  <h3 class="shot-title">镜头 {{ shotIndex + 1 }}</h3>
                </div>
                <div class="shot-actions">
                  <el-button type="primary" plain @click="addShotToScene(shot)">+</el-button>
                  <el-button type="danger" plain @click="store.deleteShot(shot.id)" :disabled="sceneShots.length <= 1">-</el-button>
                </div>
              </div>

              <div class="shot-form">
                <div class="shot-form-container">
                  <div class="form-row">
                    <div class="media-upload">
                      <div class="shot-number-container">
                        <span class="shot-number"> 镜头 {{ shotIndex + 1 }} </span>
                      </div>
                      <label class="section-label">添加媒体</label>
                      <div class="upload-buttons">
                        <input
                          type="file"
                          accept="video/*"
                          class="hidden"
                          style="display: none"
                          @change="(e) => handleFileChange(e, 'video', shot)"
                        />
                        <input
                          type="file"
                          accept="image/*"
                          class="hidden"
                          style="display: none"
                          @change="(e) => handleFileChange(e, 'image', shot)"
                        />

                        <el-button type="primary" plain @click="triggerUpload('video', $event)">
                          <el-icon class="upload-icon text-white"><VideoPlay /></el-icon>
                          {{ shot.video ? '更换视频' : '添加视频' }}
                        </el-button>
                        <el-button type="primary" plain @click="triggerUpload('image', $event)">
                          <el-icon class="upload-icon text-white"><Picture /></el-icon>
                          {{ shot.image ? '更换图片' : '添加图片' }}
                        </el-button>
                      </div>
                      <div v-if="shot.video" class="text-xs text-green-400 mt-1" style="font-size: 12px; color: #4ade80; margin-top: 4px;">已添加视频预览</div>
                    </div>

                    <div class="camera-language">
                      <label class="section-label">镜头语言</label>
                      <div class="setting-group">
                        <div class="setting-item">
                          <label class="setting-label">景别</label>
                          <select class="select-input" v-model="shot.shotScale">
                            <option value="close-up">特写</option>
                            <option value="medium">中景</option>
                            <option value="full">全景</option>
                            <option value="long">远景</option>
                          </select>
                        </div>

                        <div class="setting-item">
                          <label class="setting-label">镜头运动</label>
                          <select class="select-input" v-model="shot.cameraMove">
                            <option value="static">静态</option>
                            <option value="pan">平移</option>
                            <option value="zoom-in">推进</option>
                            <option value="zoom-out">拉远</option>
                            <option value="tilt">俯仰</option>
                          </select>
                        </div>

                        <div class="setting-item">
                          <label class="setting-label">镜头角度</label>
                          <select class="select-input">
                            <option value="eye-level">平视</option>
                            <option value="high-angle">俯拍</option>
                            <option value="low-angle">仰拍</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="visual-style">
                    <label class="section-label">视觉风格</label>
                    <div class="setting-group">
                      <div class="setting-item">
                        <label class="setting-label">色调</label>
                        <select class="select-input" v-model="shot.tone">
                            <option value="bright">明亮</option>
                            <option value="warm">温暖</option>
                            <option value="cold">冷色调</option>
                            <option value="dark">低沉</option>
                          </select>
                      </div>

                      <div class="setting-item">
                        <label class="setting-label">氛围</label>
                        <select class="select-input">
                          <option value="peaceful">平静</option>
                          <option value="dramatic">戏剧</option>
                          <option value="suspenseful">悬疑</option>
                          <option value="romantic">浪漫</option>
                        </select>
                      </div>

                      <div class="setting-item">
                        <label class="setting-label">滤镜</label>
                        <select class="select-input">
                          <option value="realistic">写实</option>
                          <option value="vintage">复古</option>
                          <option value="cinematic">电影感</option>
                          <option value="fantasy">梦幻</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div class="video-generation">
                    <label class="section-label">视频生成方式</label>
                    <div class="setting-group">
                      <div class="setting-item">
                        <label class="setting-label">生成类型</label>
                        <select class="select-input">
                          <option value="ai">AI生成</option>
                          <option value="upload">上传视频</option>
                        </select>
                      </div>

                      <div class="setting-item">
                        <label class="setting-label">时长(秒)</label>
                        <div class="duration-control">
                          <input
                            type="range"
                            class="duration-slider"
                            min="3"
                            max="60"
                            step="1"
                            v-model.number="shot.duration"
                          />
                          <span class="duration-value">{{ shot.duration }}秒</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="visual-elements">
                    <label class="section-label">偏好视觉元素</label>
                    <div class="elements-container">
                      <div class="element-item">
                        <input type="text" class="element-input" placeholder="颜色、物体、风格..." />
                      </div>
                      <button class="add-element-btn">+</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部导航按钮 -->
    <div class="navigation-buttons">
      <el-button type="primary" plain @click="goToStep2">上一步</el-button>
      <el-button type="primary" @click="goToStep4">下一步</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProjectStore } from '../../stores/project'
import type { Shot } from '../../stores/project'
import StepIndicator from '../../components/ui/StepIndicator.vue'

const store = useProjectStore()
const router = useRouter()

// 表单数据
const selectedFunction = ref('')

const availableCharacters = computed(() => 
  store.assets.filter(a => a.type === 'character')
)
const availableScenes = computed(() => 
  store.assets.filter(a => a.type === 'scene')
)
// 计算进度条宽度
// const progress = computed(() => (3 / 5) * 100)

// 触发隐藏 input 的点击事件
const triggerUpload = (type: 'video' | 'image', event: Event) => {
  // 获取点击按钮的父容器
  const btn = event.currentTarget as HTMLElement
  const parent = btn.parentElement
  if (!parent) return
  
  // 查找对应的 input 元素并点击
  const selector = type === 'video' ? 'input[accept="video/*"]' : 'input[accept="image/*"]'
  const input = parent.querySelector(selector) as HTMLInputElement
  input?.click()
}

//  处理文件选择，生成预览链接
const handleFileChange = (event: Event, type: 'video' | 'image', shot: Shot) => {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    const file = input.files[0]
    // 使用 URL.createObjectURL 生成本地预览地址
    const url = URL.createObjectURL(file)
    
    if (type === 'video') {
      shot.video = url // 将视频 URL 存入数据模型
    } else {
      shot.image = url // 将图片 URL 存入数据模型
    }
  }
}

// 按场景分组分镜
const groupedShots = computed(() => {
  const groups: Shot[][] = []
  const sceneMap = new Map<string, Shot[]>()

  // 按场景标题分组
  store.shots.forEach((shot) => {
    if (!sceneMap.has(shot.sceneTitle)) {
      sceneMap.set(shot.sceneTitle, [])
    }
    sceneMap.get(shot.sceneTitle)?.push(shot)
  })

  // 转换为数组并按场景编号排序
  sceneMap.forEach((sceneShots) => {
    groups.push(sceneShots)
  })

  // 按场景编号排序
  groups.sort((a, b) => {
    const aMatch = (a[0]?.sceneTitle || '').match(/场景[：\s]*(\d+)/)
    const bMatch = (b[0]?.sceneTitle || '').match(/场景[：\s]*(\d+)/)
    const aNum = aMatch ? parseInt(aMatch[1] || '0') : 0
    const bNum = bMatch ? parseInt(bMatch[1] || '0') : 0
    return aNum - bNum
  })

  return groups
})

// 导航到步骤2
const goToStep2 = () => {
  store.setStep(2)
  router.push('/project/assets')
}

// 导航到步骤4
const goToStep4 = () => {
  store.setStep(4)
  router.push('/project/storyboard')
}

// 在当前场景下新增镜头
const addShotToScene = (shot: Shot) => {
  const sceneNumber = parseInt(shot.sceneTitle.match(/^场景：(\d+)$/)?.[1] || '1')
  store.addShot(sceneNumber)
}

// 删除场景
const deleteScene = (sceneTitle: string) => {
  // 找到该场景下所有镜头并删除
  const sceneShots = store.shots.filter((shot) => shot.sceneTitle === sceneTitle)
  sceneShots.forEach((shot) => {
    store.deleteShot(shot.id)
  })
}
</script>

<style scoped>
.step3-edit {
  background: #1d212d;
  border-radius: 12px;
  box-shadow: 0 0 30px rgba(59, 130, 246, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 分镜编辑主容器 - 左右布局 */
.edit-main-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 场景镜头头部 */
.scene-shots-header {
  margin-bottom: 20px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(75, 85, 99, 0.3);
}

/* 顶部进度条 */
.progress-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 16px;
  background: #1d212d;
  border: 1px solid #1d212d;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.progress-bar {
  height: 12px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid transparent;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #8b5cf6, #3b82f6, #10b981, #f59e0b);
  border-radius: 5px;
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow:
    0 0 15px rgba(139, 92, 246, 0.6),
    0 0 30px rgba(59, 130, 246, 0.4);
  position: relative;
  overflow: hidden;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: progressFlow 2s infinite;
}

@keyframes progressFlow {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

.progress-text {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  font-weight: 500;
}

/* 分镜容器 - 内容 */
.shots-container {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 0 20px;
  background: #1d212d;
}

/* 场景容器 */
.scene-container {
  background: #292f3f;
  border: 2px solid #1d212e;
  border-radius: 18px;
  padding: 24px;
  transition: all 0.3s ease;
  overflow-wrap: anywhere;
}

.scene-container:hover {
  border-color: #1d212e;
}

/* 场景头部 */
.scene-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 16px;
  background-color: #383e4e;
  border-bottom: 2px solid #1d212e;
  border-radius: 8px;
}

/* 场景标题 */
.scene-title {
  font-size: 24px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
  margin: 0;
  background: linear-gradient(90deg, #3b82f6, #14b8a6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 场景操作 */
.scene-actions {
  display: flex;
  gap: 12px;
}

/* 场景内的镜头列表 */
.scene-shots {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 分镜卡片 */
.shot-card {
  background: #292f3f;
  border: 2px solid #1d212e;
  border-radius: 16px;
  padding: 24px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  margin-left: 20px;
  overflow-wrap: anywhere;
}

.shot-card:hover {
  border-color: #1d212e;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  transform: translateY(-2px);
}

/* 分镜头部 */
.shot-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 16px;
  background-color: #383e4e;
  border-bottom: 1px solid #1d212e;
  flex-wrap: wrap;
  gap: 12px;
  border-radius: 8px;
}

/* 镜头标题 */
.shot-title {
  font-size: 18px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
}

/* 操作按钮 */
.shot-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

/* 统一操作按钮样式 */
.action-btn {
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  font-size: 14px;
  padding: 10px 18px;
  min-width: 80px;
}

/* 场景操作按钮 */
.scene-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.scene-actions .add-scene-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
}

.scene-actions .add-scene-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

.scene-actions .delete-scene-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
}

.scene-actions .delete-scene-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

.scene-actions .reset-scene-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
}

.scene-actions .reset-scene-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

.scene-actions .delete-scene-btn:hover {
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
  transform: translateY(-2px);
  border-color: rgba(239, 68, 68, 0.5);
}

/* 镜头操作按钮 */
.shot-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.shot-actions .add-shot-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
  padding: 8px 16px;
  font-size: 13px;
}

.shot-actions .add-shot-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

.shot-actions .delete-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
  padding: 8px 16px;
  font-size: 13px;
}

.shot-actions .delete-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

/* 按钮点击效果 */
.action-btn:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

/* 禁用按钮样式 */
.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
  background: linear-gradient(135deg, #6b7280, #4b5563) !important;
  border-color: transparent !important;
}

/* 场景脚本内容容器 */
.scene-script-content {
  padding: 0;
  margin-top: 16px;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}

.script-form {
  margin-bottom: 24px;
  box-sizing: border-box;
  position: relative;
}

/* 表单区块 */
.form-section {
  margin-bottom: 24px;
}

/* 场景属性网格布局 */
.scene-properties {
  background-color: rgba(29, 33, 45, 0.5);
  border-radius: 12px;
  padding: 16px;
}

.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 12px;
}

/* 剧本内容 */
.script-content {
  width: 100%;
  box-sizing: border-box;
  position: relative;
}

/* 区域标签 */
.section-label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* 内容输入框 */
.content-textarea {
  width: 100%;
  height: 266px; /* 调整高度以匹配右侧三个元素的总高度 */
  padding: 0 !important;
  background: #1d212d;
  border: none;
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  line-height: 1.5;
  resize: none; /* 禁用调整大小 */
  transition: all 0.3s ease;
  font-family: inherit;
  word-wrap: break-word;
  overflow-wrap: break-word;
  box-sizing: border-box;
  margin: 0 !important;
  overflow: hidden; /* 隐藏超出的内容 */
  position: relative;
}

/* 简化的Element Plus样式覆盖 */
.content-textarea .el-textarea {
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  box-sizing: border-box;
  overflow: hidden;
}

.content-textarea .el-textarea__wrapper {
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  box-sizing: border-box;
  border: none !important;
  background: transparent !important;
  overflow: hidden;
  border-radius: 10px !important; /* 匹配外部边框半径 */
}

.content-textarea .el-textarea__inner {
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  box-sizing: border-box;
  min-height: auto !important;
  max-height: 100% !important;
  line-height: 1.5;
  border: none !important;
  background: transparent !important;
  resize: none; /* 禁用调整大小 */
}

/* 移除Element Plus默认的底部外边距 */
.content-textarea .el-textarea {
  margin-bottom: 0 !important;
}

/* 确保文本域包装器完全填充容器 */
.content-textarea .el-textarea__wrapper {
  height: 100% !important;
  padding: 0 !important;
  box-sizing: border-box;
}

/* 确保文本域内容完全填充 */
.content-textarea .el-textarea__inner {
  height: 100% !important;
  min-height: auto !important;
  max-height: 100% !important;
  padding: 0 !important;
  line-height: 1.5;
  box-sizing: border-box;
  margin: 0 !important;
}

/* Element Plus 输入框内边距覆盖 */
.content-textarea .el-textarea__inner {
  padding: 0 !important;
  box-sizing: border-box;
  max-height: 100%;
  width: 100% !important;
}

/* Element Plus 文本框容器覆盖 */
.content-textarea {
  width: 100% !important;
  max-width: 100% !important;
}

/* Element Plus 文本框组件覆盖 */
.content-textarea .el-textarea {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box;
}

/* Element Plus 输入框组件覆盖 */
.content-textarea .el-input {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box;
  height: 100% !important;
}

/* Element Plus 文本域组件整体覆盖 */
.content-textarea .el-textarea {
  height: 100% !important;
  margin-bottom: 0 !important;
}

/* 确保文本框包装器不添加额外高度 */
.content-textarea .el-textarea__wrapper {
  height: 100% !important;
  box-sizing: border-box;
}

/* 确保文本域不添加额外高度 */
.content-textarea .el-textarea__inner {
  height: calc(100% - 4px) !important; /* 减去边框高度 */
  min-height: auto !important;
  max-height: calc(100% - 4px) !important; /* 减去边框高度 */
}

.content-textarea:focus {
  outline: none;
  border-color: rgba(75, 85, 99, 0.7);
  box-shadow: 0 0 0 3px rgba(75, 85, 99, 0.15);
}

/* 剧本信息 */
.script-info {
  width: calc(20% - 10px); /* 进一步减小地点、功能、角色区域宽度，减去一半间距 */
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 信息项 */
.info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 信息标签 */
.info-label {
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
}

/* 选择框输入 */
.select-input {
  width: 100%;
  padding: 16px 16px;
  background: #1d212d;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 14px;
  transition: all 0.3s ease;
  word-wrap: break-word;
  overflow-wrap: break-word;
  box-sizing: border-box;
}

/* Element Plus 选择器内边距覆盖 */
.select-input .el-select__input {
  padding: 0 10px;
  box-sizing: border-box;
}

.select-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.05);
}

.select-input option {
  background: #1d212d;
  color: rgba(255, 255, 255, 0.75);
}

/* 镜号表单 */
.shot-form {
  margin-top: 24px;
}

/* 新容器：镜号表单 */
.shot-form-container {
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 24px;
  background: #1d212d;
}

/* 媒体上传 */
.media-upload {
  margin-bottom: 24px;
}

/* 镜头编号容器 */
.shot-number-container {
  background: rgba(75, 85, 99, 0.2);
  padding: 8px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
  display: inline-block;
}

/* 镜头编号 */
.shot-number {
  font-size: 14px;
  font-weight: 600;
  color: rgba(156, 163, 175, 0.8);
}

/* 上传按钮组 */
.upload-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
}

/* 上传按钮 */
.upload-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border: 2px solid transparent;
  border-radius: 14px;
  color: rgba(255, 255, 255, 0.95);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(30, 30, 30, 0.8);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.upload-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.upload-btn:active {
  transform: translateY(0);
}

/* 视频按钮 */
.video-btn {
  border-color: #1d212e;
  background: rgba(30, 30, 30, 0.8);
  color: rgba(156, 163, 175, 0.8);
}

.video-btn:hover {
  border-color: #1d212e;
  background: rgba(30, 30, 30, 0.9);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

/* 图片按钮 */
.image-btn {
  border-color: #1d212e;
  background: rgba(30, 30, 30, 0.8);
  color: rgba(156, 163, 175, 0.8);
}

.image-btn:hover {
  border-color: #1d212e;
  background: rgba(30, 30, 30, 0.9);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

/* 上传图标 */
.upload-icon {
  font-size: 18px;
}

/* 镜头语言 */
.camera-language {
  margin-bottom: 24px;
}

/* 视觉风格 */
.visual-style {
  margin-bottom: 24px;
}

/* 视频生成方式 */
.video-generation {
  margin-bottom: 24px;
}

/* 设置组 */
.setting-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

/* 设置项 */
.setting-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* 设置标签 */
.setting-label {
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
}

/* 时长控制 */
.duration-control {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

/* 时长滑块 */
.duration-slider {
  flex: 1;
  height: 6px;
  background: rgba(75, 85, 99, 0.3);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}

.duration-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  background: rgba(156, 163, 175, 0.7);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(75, 85, 99, 0.4);
}

.duration-slider::-webkit-slider-thumb:hover {
  background: rgba(156, 163, 175, 0.9);
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(75, 85, 99, 0.5);
}

.duration-slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  background: rgba(156, 163, 175, 0.7);
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(75, 85, 99, 0.4);
}

.duration-slider::-moz-range-thumb:hover {
  background: rgba(255, 255, 255, 0.8);
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
}

/* 时长值 */
.duration-value {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
  min-width: 50px;
}

/* 偏好视觉元素 */
.visual-elements {
  margin-bottom: 24px;
}

/* 元素容器 */
.elements-container {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}

/* 元素项 */
.element-item {
  flex: 1;
}

/* 元素输入框 */
.element-input {
  width: 100%;
  padding: 12px 16px;
  background: rgba(30, 30, 30, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  transition: all 0.3s ease;
}

.element-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.05);
}

/* 添加元素按钮 */
.add-element-btn {
  padding: 12px 20px;
  background: linear-gradient(135deg, #6b7280, #4b5563);
  border: 2px solid transparent;
  border-radius: 12px;
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(75, 85, 99, 0.3);
}

.add-element-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: rgba(75, 85, 99, 0.5);
}

/* 底部导航按钮 */
.navigation-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid transparent;
  gap: 16px;
}

/* 导航按钮 */
.nav-btn {
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: rgba(255, 255, 255, 0.8);
  min-width: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* 上一步按钮 */
.prev-btn {
  background: linear-gradient(135deg, rgba(75, 85, 99, 0.2), rgba(75, 85, 99, 0.2));
  border-color: transparent;
  color: rgba(156, 163, 175, 0.9);
}

.prev-btn:hover {
  background: linear-gradient(135deg, rgba(75, 85, 99, 0.3), rgba(75, 85, 99, 0.3));
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
}

/* 下一步按钮 */
.next-btn {
  background: linear-gradient(135deg, #6b7280, #4b5563);
  box-shadow: 0 4px 12px rgba(75, 85, 99, 0.3);
  color: white;
}

.next-btn:hover {
  background: linear-gradient(135deg, #5b6270, #374151);
  box-shadow: 0 6px 20px rgba(75, 85, 99, 0.4);
  transform: translateY(-2px);
  border-color: transparent;
}

/* 新增场景按钮 */
.add-scene-btn {
  background: linear-gradient(90deg, #14b8a6, #0d9488);
  box-shadow: 0 2px 8px rgba(20, 184, 166, 0.3);
}

.add-scene-btn:hover {
  background: linear-gradient(90deg, #0d9488, #0f766e);
  box-shadow: 0 4px 12px rgba(20, 184, 166, 0.5);
  transform: translateY(-1px);
}

/* 滚动条样式 */
.shots-container::-webkit-scrollbar {
  width: 8px;
}

.shots-container::-webkit-scrollbar-track {
  background: rgba(20, 20, 20, 0.7);
  border-radius: 4px;
}

.shots-container::-webkit-scrollbar-thumb {
  background: rgba(136, 162, 185, 0.15);
  border-radius: 4px;
}

.shots-container::-webkit-scrollbar-thumb:hover {
  background: rgba(136, 162, 185, 0.25);
}
</style>
