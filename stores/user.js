/**
 * 用户状态管理 Store
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // ============ State ============
  const token = ref('')
  const userInfo = ref(null)
  const isLogin = computed(() => !!token.value)

  // ============ Actions ============
  
  /**
   * 设置 token
   */
  function setToken(newToken) {
    token.value = newToken
    uni.setStorageSync('token', newToken)
  }

  /**
   * 清除 token
   */
  function clearToken() {
    token.value = ''
    uni.removeStorageSync('token')
  }

  /**
   * 设置用户信息
   */
  function setUserInfo(info) {
    userInfo.value = info
  }

  /**
   * 清除用户信息
   */
  function clearUserInfo() {
    userInfo.value = null
  }

  /**
   * 退出登录
   */
  function logout() {
    clearToken()
    clearUserInfo()
    uni.navigateTo({ url: '/pages/login/login' })
  }

  /**
   * 初始化（从本地存储恢复）
   */
  function init() {
    const savedToken = uni.getStorageSync('token')
    if (savedToken) {
      token.value = savedToken
    }
  }

  /**
   * 通过 OpenID 登录后，保存 OpenID/UnionID 到 userInfo，并持久化
   * @param {string} openid
   * @param {string} unionid
   */
  function setOpenIdInfo(openid, unionid) {
    const info = userInfo.value || {}
    info.openid = openid
    if (unionid) info.unionid = unionid
    userInfo.value = info
  }

  return {
    token,
    userInfo,
    isLogin,
    setToken,
    clearToken,
    setUserInfo,
    clearUserInfo,
    logout,
    setOpenIdInfo,
    init,
    $persist: ['token', 'userInfo'] // 指定需要持久化的字段
  }
})
