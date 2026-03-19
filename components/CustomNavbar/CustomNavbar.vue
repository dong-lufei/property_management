<template>
  <view class="custom-navbar">
    <!-- 状态栏 -->
    <view class="status-bar" :style="{ height: navbarStore.statusBarHeight + 'px', backgroundColor: statusBarBgColor }"></view>
    <!-- 导航栏主体 -->
    <view class="navbar-content" :style="{ height: navbarStore.navContentHeight + 'px', backgroundColor: backgroundColor, borderBottom: borderBottom ? '1px solid #E5E5E5' : 'none' }">
      <!-- 返回按钮 -->
      <view v-if="backButton" class="back-btn" @click="handleBack">
        <view class="back-arrow" :style="{ borderColor: backButtonColor }"></view>
      </view>
      <!-- 左侧插槽 -->
      <slot name="left"></slot>
      <!-- 标题 -->
      <view class="title-wrapper">
        <slot name="title">
          <text class="title-text" :style="{ color: titleColor }">{{ title }}</text>
        </slot>
      </view>
      <!-- 右侧插槽 -->
      <slot name="right"></slot>
    </view>
  </view>
</template>

<script setup>
import { useNavbarStore } from '@/stores/navbar.js'

const navbarStore = useNavbarStore()

const props = defineProps({
  title: { type: String, default: '' },
  titleColor: { type: String, default: '#333333' },
  backgroundColor: { type: String, default: '#FFFFFF' },
  backButton: { type: Boolean, default: true },
  backButtonColor: { type: String, default: '#333333' },
  statusBarBgColor: { type: String, default: '#FFFFFF' },
  borderBottom: { type: Boolean, default: false }
})

const emit = defineEmits(['back'])

function handleBack() {
  emit('back')
  const pages = getCurrentPages()
  if (pages.length > 1) {
    uni.navigateBack()
  }
}
</script>

<style scoped>
.custom-navbar {
  width: 100%;
}

.status-bar {
  width: 100%;
}

.navbar-content {
  width: 100%;
  display: flex;
  align-items: center;
  position: relative;
  padding: 0 32rpx;
  box-sizing: border-box;
}

.back-btn {
  position: absolute;
  left: 32rpx;
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.back-arrow {
  width: 20rpx;
  height: 20rpx;
  border-top: 4rpx solid;
  border-left: 4rpx solid;
  transform: rotate(-45deg);
  margin-left: 8rpx;
}

.title-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title-text {
  font-size: 32rpx;
  font-weight: 500;
}
</style>
