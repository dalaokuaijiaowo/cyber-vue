<template>
  <Layout>
    <!-- 主内容区域 -->
    <template #default>
      <RouterView />
    </template>
  </Layout>
</template>

<script setup lang="ts">
// 导入布局组件
import Layout from '@/components/layout/layout.vue';
</script>
