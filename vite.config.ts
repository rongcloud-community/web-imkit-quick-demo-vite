import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Web IMKit 使用 Web Components，标签以 rc- 开头
          isCustomElement: tag => tag.startsWith('rc-'),
        }
      }
    })
  ]
})
