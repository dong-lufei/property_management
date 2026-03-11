/**
 * Pinia Store 入口
 * 配置持久化插件
 */

import { createPinia } from 'pinia'

// 创建 Pinia 实例
const pinia = createPinia()

// 简单的持久化实现（不依赖外部插件，兼容 uni-app）
const persistencePlugin = ({ store }) => {
  // 从本地存储恢复状态
  const storageKey = `pinia-${store.$id}`
  const savedState = uni.getStorageSync(storageKey)
  
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState)
      // 只恢复白名单中的字段
      if (store.$persist) {
        store.$persist.forEach(key => {
          if (parsed[key] !== undefined) {
            store[key] = parsed[key]
          }
        })
      }
    } catch (e) {
      console.error('恢复 store 状态失败:', e)
    }
  }

  // 监听状态变化并保存到本地存储
  store.$subscribe((mutation, state) => {
    if (store.$persist) {
      const toSave = {}
      store.$persist.forEach(key => {
        toSave[key] = state[key]
      })
      uni.setStorageSync(storageKey, JSON.stringify(toSave))
    }
  })
}

// 使用持久化插件
pinia.use(persistencePlugin)

export default pinia
