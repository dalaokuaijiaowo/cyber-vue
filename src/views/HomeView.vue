<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProjectStore } from '../stores/project'

const store = useProjectStore()
const videoRef = ref<HTMLVideoElement | null>(null)

// 组件挂载后，自动播放视频
onMounted(() => {
  if (store.generatedVideo && videoRef.value) {
    videoRef.value.play().catch(error => {
      console.log('自动播放被阻止:', error)
      // 自动播放被浏览器阻止时，不做处理，等待用户交互
    })
  }
})
</script>

<template>
  <div class="home-view">
    <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
      Cyber Video Studio
    </h1>
    
    <!-- 视频播放区域 -->
    <div class="video-section" v-if="store.generatedVideo">
      <h2 class="video-title">生成的视频</h2>
      <div class="video-container">
        <video 
          ref="videoRef"
          :src="store.generatedVideo" 
          controls 
          autoplay 
          muted="false" 
          class="generated-video"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>
    </div>
    
    <!-- 未生成视频时的提示 -->
    <div v-else class="no-video-section">
      <p class="text-gray-400">
        暂无生成的视频，请先创建并生成视频。
      </p>
      <button class="mt-4 px-6 py-2 bg-neon-blue text-white rounded hover:bg-blue-600 transition" @click="$router.push('/steps/step1')">
        开始创建视频
      </button>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  padding: 20px;
  color: #fff;
  background: rgba(26, 26, 26, 0.9);
  border-radius: 12px;
  height: 100%;
}

.video-section {
  margin-top: 20px;
}

.video-title {
  font-size: 1.5rem;
  margin-bottom: 10px;
  color: #fff;
}

.video-container {
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.generated-video {
  width: 100%;
  height: auto;
  display: block;
}

.no-video-section {
  margin-top: 20px;
  text-align: center;
  padding: 40px 0;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
}
</style>