import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
    state: () => ({
        isElderlyMode: false // 是否开启老年人模式（字体放大、高对比）
    }),
    actions: {
        // 切换老年人模式
        toggleElderlyMode() {
            this.isElderlyMode = !this.isElderlyMode
            // 后续可添加：修改全局样式变量
        }
    }
})