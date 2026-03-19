/**
 * 导航栏状态管理 Store
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNavbarStore = defineStore('navbar', () => {
  // ============ State ============
  const statusBarHeight = ref(0) // 状态栏高度
  const navContentHeight = ref(0) // 导航内容高度（含上下边距）
  const menuHeight = ref(0) // 胶囊按钮原始高度
  const menuRightSpace = ref(0) // 胶囊区域右侧空间
  const navTotalHeight = ref(0) // 导航栏总高度
  const menuTop = ref(0) // 胶囊顶部位置
  const menuWidth = ref(0) // 胶囊宽度
  const menuLeft = ref(0) // 胶囊左边距
  const screenWidth = ref(0) // 屏幕宽度

  // ============ Actions ============
  /**
   * 初始化导航栏配置
   * 获取系统窗口信息和胶囊按钮信息，计算导航栏各部分尺寸
   */
  function initNavConfig() {
    const windowInfo = uni.getWindowInfo()
    const menuButtonInfo = uni.getMenuButtonBoundingClientRect()

    const { statusBarHeight: sbHeight, screenWidth: sw } = windowInfo
    const { top: mTop, height: mHeight, width: mWidth, left: mLeft } = menuButtonInfo

    statusBarHeight.value = sbHeight
    navContentHeight.value = mHeight + (mTop - sbHeight) * 2
    menuHeight.value = mHeight
    menuRightSpace.value = sw - mLeft
    navTotalHeight.value = sbHeight + navContentHeight.value
    menuTop.value = mTop
    menuWidth.value = mWidth
    menuLeft.value = mLeft
    screenWidth.value = sw
  }

  return {
    statusBarHeight,
    navContentHeight,
    menuHeight,
    menuRightSpace,
    navTotalHeight,
    menuTop,
    menuWidth,
    menuLeft,
    screenWidth,
    initNavConfig
  }
})
