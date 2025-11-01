<template>
  <div class="main-layout">
    <!-- 头部导航 -->
    <MainHeader />
    <div class="layout-content">
      <!-- 侧边栏（根据角色显示不同菜单） -->
      <Sidebar :menu-list="menuList" />
      <!-- 主内容区 -->
      <main class="content">
        <router-view /> <!-- 路由匹配的页面 -->
      </main>
    </div>
    <!-- 页脚 -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import MainHeader from './MainHeader.vue'
import Sidebar from './Sidebar.vue'
import Footer from './Footer.vue'
import { useUserStore } from '@/store/modules/user'

// 根据用户角色动态生成菜单（老人/子女/机构）
const userStore = useUserStore()
const menuList = computed(() => {
  switch (userStore.role) {
    case 'elderly':
      return [
        { path: '/elderly/home', name: '首页' },
        { path: '/elderly/health', name: '健康数据' },
        { path: '/elderly/reminder', name: '提醒中心' }
      ]
    case 'child':
      return [
        { path: '/child/home', name: '首页' },
        { path: '/child/elderly-health', name: '老人健康' },
        { path: '/child/reminder', name: '提醒管理' }
      ]
    default:
      return []
  }
})
</script>

<style scoped lang="scss">
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  .layout-content {
    display: flex;
    flex: 1;

    .content {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
    }
  }
}
</style>