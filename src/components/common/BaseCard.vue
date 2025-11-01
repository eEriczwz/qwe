<template>
  <div class="base-card" :style="{ backgroundColor: bgColor }">
    <div class="card-header" v-if="title">
      <h3>{{ title }}</h3>
      <slot name="header-extra"></slot> <!-- 头部额外内容（如按钮） -->
    </div>
    <div class="card-body">
      <slot></slot> <!-- 卡片内容 -->
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

// 定义Props（支持定制化）
const props = defineProps<{
  title?: string // 卡片标题
  bgColor?: string // 背景色（默认使用主题变量）
}>()
</script>

<style scoped lang="scss">
@import "@/assets/styles/variables.scss";

.base-card {
  border-radius: $border-radius;
  box-shadow: $box-shadow;
  background-color: $card-bg; // 默认卡片背景
  overflow: hidden;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #eee;

    h3 {
      margin: 0;
      font-size: $font-size-large;
      color: $text-primary;
    }
  }

  .card-body {
    padding: 20px;
  }
}
</style>