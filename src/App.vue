<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="dark min-h-screen bg-cyber-black text-white font-sans">
    <RouterView />
  </div>
</template>

<style>
/* 确保整个页面包括容器外部都有背景色 */
html, body {
  background-color: #0a0b14;
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}
</style>
