/**
 * 导航栏状态管理 Store
 */

import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNavbarStore = defineStore('navbar', () => {
  const statusBarHeight = ref(0)
  const navContentHeight = ref(0)
  const menuHeight = ref(0)
  const menuRightSpace = ref(0)
  const navTotalHeight = ref(0)
  const menuTop = ref(0)
  const menuWidth = ref(0)
  const menuLeft = ref(0)
  const screenWidth = ref(0)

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
