<template>
  <div class="system-console">
    <!-- 顶部导航 -->
    <header class="console-header">
      <div class="logo">
        <el-icon :size="28"><Healthy /></el-icon>
        <span>老年人健康管理系统 - 开发控制台</span>
      </div>
      <div class="header-actions">
        <el-button type="text" @click="openDocs">
          <el-icon><Document /></el-icon> 开发文档
        </el-button>
        <el-button type="text" @click="openSettings">
          <el-icon><Setting /></el-icon> 配置
        </el-button>
      </div>
    </header>

    <div class="console-body">
      <!-- 左侧菜单 -->
      <aside class="console-sidebar">
        <el-menu
            default-active="overview"
            class="sidebar-menu"
            @select="handleMenuSelect"
        >
          <el-menu-item index="overview">
            <el-icon><PieChart /></el-icon>
            <span>系统概览</span>
          </el-menu-item>
          <el-menu-item index="components">
            <el-icon><Grid /></el-icon>
            <span>组件库</span>
          </el-menu-item>
          <el-menu-item index="modules">
            <el-icon><Menu /></el-icon>
            <span>模块入口</span>
          </el-menu-item>
          <el-menu-item index="standards">
            <el-icon><CheckCircle /></el-icon>
            <span>开发规范</span>
          </el-menu-item>
        </el-menu>
      </aside>

      <!-- 主内容区 -->
      <main class="console-content">
        <div class="content-header">
          <h1>{{ currentTitle }}</h1>
          <p>{{ currentDesc }}</p>
        </div>

        <!-- 系统概览 -->
        <template v-if="currentView === 'overview'">
          <div class="card-grid">
            <!-- 模块划分卡片 -->
            <base-card title="系统模块划分">
              <el-table :data="moduleList" border>
                <el-table-column prop="name" label="模块名称" width="180" />
                <el-table-column prop="developer" label="负责前端" width="120" />
                <el-table-column prop="functions" label="核心功能" />
                <el-table-column prop="status" label="开发状态">
                  <template #default="scope">
                    <el-tag :type="scope.row.status === '开发中' ? 'warning' : 'success'">
                      {{ scope.row.status }}
                    </el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </base-card>

            <!-- 进度统计卡片 -->
            <base-card title="开发进度统计">
              <el-progress percentage="30" stroke-width="8" label="老人端页面" />
              <el-progress percentage="20" stroke-width="8" label="子女端页面" style="margin-top: 16px" />
              <el-progress percentage="10" stroke-width="8" label="机构端页面" style="margin-top: 16px" />
              <el-progress percentage="80" stroke-width="8" label="通用组件库" style="margin-top: 16px" />
            </base-card>
          </div>
        </template>

        <!-- 组件库预览 -->
        <template v-if="currentView === 'components'">
          <base-card title="通用组件示例（前端B/C请直接复用）">
            <div class="components-preview">
              <!-- 按钮组件 -->
              <div class="component-item">
                <h3>1. 基础按钮（老年友好版）</h3>
                <div class="component-demo">
                  <el-button type="primary" size="large">主要按钮</el-button>
                  <el-button size="large" style="margin-left: 10px">默认按钮</el-button>
                  <el-button type="success" size="large" style="margin-left: 10px">成功按钮</el-button>
                </div>
                <p class="component-note">按钮尺寸放大至large，便于老人点击</p>
              </div>

              <!-- 卡片组件 -->
              <div class="component-item">
                <h3>2. 健康数据卡片</h3>
                <div class="component-demo">
                  <base-card title="血压数据" class="demo-card">
                    <div class="health-data">
                      <span class="data-value">125/85</span>
                      <span class="data-unit">mmHg</span>
                      <el-tag type="info" style="margin-left: 10px">正常范围</el-tag>
                    </div>
                  </base-card>
                </div>
                <p class="component-note">使用统一卡片样式，高对比度文字</p>
              </div>

              <!-- 表单输入组件 -->
              <div class="component-item">
                <h3>3. 数据录入表单</h3>
                <div class="component-demo">
                  <el-form inline>
                    <el-form-item label="血糖值：">
                      <el-input v-model="bloodSugar" placeholder="请输入血糖值" size="large" />
                    </el-form-item>
                    <el-form-item>
                      <el-button type="primary" size="large">提交</el-button>
                    </el-form-item>
                  </el-form>
                </div>
                <p class="component-note">输入框高度增加至44px，字体放大至16px</p>
              </div>
            </div>
          </base-card>
        </template>

        <!-- 模块入口 -->
        <template v-if="currentView === 'modules'">
          <div class="card-grid">
            <base-card title="模块快速访问">
              <div class="module-entrances">
                <el-card @click="$router.push('/elderly/home')" class="entrance-card">
                  <div class="entrance-icon"><el-icon :size="40"><UserFilled /></el-icon></div>
                  <div class="entrance-info">
                    <h3>老人端</h3>
                    <p>健康数据录入、提醒查看</p>
                  </div>
                </el-card>

                <el-card @click="$router.push('/child/home')" class="entrance-card">
                  <div class="entrance-icon"><el-icon :size="40"><FamilyFilled /></el-icon></div>
                  <div class="entrance-info">
                    <h3>子女端</h3>
                    <p>健康数据查看、提醒管理</p>
                  </div>
                </el-card>

                <el-card @click="$router.push('/institution/home')" class="entrance-card">
                  <div class="entrance-icon"><el-icon :size="40"><BuildingFilled /></el-icon></div>
                  <div class="entrance-info">
                    <h3>机构端</h3>
                    <p>服务预约、批量管理</p>
                  </div>
                </el-card>
              </div>
            </base-card>
          </div>
        </template>

        <!-- 开发规范 -->
        <template v-if="currentView === 'standards'">
          <base-card title="前端开发规范（必须遵守）">
            <div class="standards-content">
              <div class="standard-section">
                <h3>1. 样式规范</h3>
                <ul>
                  <li>颜色：必须使用variables.scss中的主题变量（如$primary-color）</li>
                  <li>字体：基础字号16px，行高1.5，使用无衬线字体</li>
                  <li>组件间距：统一使用20px/16px/8px三级间距</li>
                </ul>
              </div>

              <div class="standard-section">
                <h3>2. 组件规范</h3>
                <ul>
                  <li>通用组件从src/components/common/导入，禁止重复开发</li>
                  <li>模块组件放在对应目录（如老人端组件放src/components/elderly/）</li>
                  <li>组件命名使用PascalCase（如HealthCard.vue）</li>
                </ul>
              </div>

              <div class="standard-section">
                <h3>3. 交互规范</h3>
                <ul>
                  <li>按钮点击反馈：必须有颜色变化+轻微缩放效果</li>
                  <li>表单提交：必须有加载状态和成功/失败提示</li>
                  <li>页面跳转：添加0.3s淡入淡出过渡动画</li>
                </ul>
              </div>
            </div>
          </base-card>
        </template>
      </main>
    </div>

    <!-- 页脚 -->
    <footer class="console-footer">
      <p>老年人健康管理系统 v1.0 | 前端开发规范 v1.0</p>
      <p>最后更新：2025-11-01</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  Healthy,
  Document,
  Setting,
  PieChart,
  Grid,
  Menu,
  CheckCircle,
  UserFilled,
  FamilyFilled,
  BuildingFilled
} from '@element-plus/icons-vue'
import BaseCard from '@/components/common/BaseCard.vue'

// 状态管理
const currentView = ref('overview') // 当前显示的视图
const bloodSugar = ref('') // 示例表单数据

// 菜单标题和描述
const currentTitle = ref('系统概览')
const currentDesc = ref('查看各模块划分、开发进度和负责人')

// 模块列表数据
const moduleList = [
  {
    name: '老人端-健康数据录入',
    developer: '前端B',
    functions: '血压、血糖、心率等数据手动录入',
    status: '开发中'
  },
  {
    name: '老人端-提醒中心',
    developer: '前端B',
    functions: '用药提醒、体检提醒展示',
    status: '开发中'
  },
  {
    name: '子女端-健康数据查看',
    developer: '前端C',
    functions: '查看关联老人的健康数据趋势',
    status: '未开始'
  },
  {
    name: '子女端-提醒管理',
    developer: '前端C',
    functions: '添加/编辑/删除个性化提醒',
    status: '未开始'
  },
  {
    name: '机构端-服务预约',
    developer: '前端C',
    functions: '健康服务预约与管理',
    status: '未开始'
  }
]

// 菜单切换处理
const handleMenuSelect = (key: string) => {
  currentView.value = key
  switch (key) {
    case 'overview':
      currentTitle.value = '系统概览'
      currentDesc.value = '查看各模块划分、开发进度和负责人'
      break
    case 'components':
      currentTitle.value = '组件库'
      currentDesc.value = '通用组件预览及使用说明'
      break
    case 'modules':
      currentTitle.value = '模块入口'
      currentDesc.value = '快速访问各端模块进行测试'
      break
    case 'standards':
      currentTitle.value = '开发规范'
      currentDesc.value = '前端开发必须遵守的样式、组件和交互规范'
      break
  }
}

// 打开开发文档
const openDocs = () => {
  // 实际项目中可链接到Confluence或本地MD文档
  alert('开发文档将在新窗口打开')
}

// 打开配置页面
const openSettings = () => {
  alert('配置页面开发中...')
}
</script>

<style scoped lang="scss">
@import "@/assets/styles/variables.scss";

.system-console {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: $bg-color;
}

// 头部样式
.console-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: $card-bg;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: bold;
    color: $primary-color;
  }

  .header-actions {
    display: flex;
    gap: 16px;
  }
}

// 主体内容
.console-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

// 左侧菜单
.console-sidebar {
  width: 220px;
  background-color: $card-bg;
  border-right: 1px solid #eee;

  .sidebar-menu {
    border-right: none;
    height: 100%;
  }
}

// 右侧内容区
.console-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;

  .content-header {
    margin-bottom: 20px;

    h1 {
      margin: 0;
      font-size: 24px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      margin-top: 8px;
    }
  }

  .card-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;

    @media (min-width: 1200px) {
      grid-template-columns: 2fr 1fr; // 大屏下两列布局
    }
  }
}

// 组件预览区样式
.components-preview {
  .component-item {
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px dashed #eee;

    &:last-child {
      border-bottom: none;
    }

    h3 {
      margin-bottom: 16px;
      font-size: 18px;
      color: $primary-color;
    }

    .component-demo {
      padding: 16px;
      background-color: rgba(255, 255, 255, 0.6);
      border-radius: $border-radius;
      margin-bottom: 8px;
    }

    .component-note {
      color: $text-secondary;
      font-size: 14px;
      margin: 0;
    }

    .demo-card {
      width: 300px;
      .health-data {
        display: flex;
        align-items: center;
        .data-value {
          font-size: 28px;
          font-weight: bold;
          color: $text-primary;
        }
        .data-unit {
          margin-left: 8px;
          color: $text-secondary;
        }
      }
    }
  }
}

// 模块入口样式
.module-entrances {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;

  .entrance-card {
    height: 180px;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .entrance-icon {
      color: $primary-color;
      margin-bottom: 16px;
    }

    .entrance-info h3 {
      margin: 0 0 8px 0;
      font-size: 18px;
    }

    .entrance-info p {
      color: $text-secondary;
      margin: 0;
    }
  }
}

// 开发规范样式
.standards-content {
  .standard-section {
    margin-bottom: 24px;

    h3 {
      margin-bottom: 12px;
      font-size: 18px;
      color: $primary-color;
    }

    ul {
      padding-left: 20px;
      color: $text-primary;

      li {
        margin-bottom: 8px;
        line-height: 1.6;
      }
    }
  }
}

// 页脚样式
.console-footer {
  padding: 16px 20px;
  text-align: center;
  border-top: 1px solid #eee;
  color: $text-secondary;
  font-size: 14px;

  p {
    margin: 4px 0;
  }
}
</style>