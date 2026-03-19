<template>
  <view v-if="modelValue" class="loading-overlay" aria-label="loading-overlay">
    <view class="spinner"></view>
  </view>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps({ modelValue: Boolean })
const emits = defineEmits(['update:modelValue'])
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.loading-overlay .spinner {
  width: 64rpx;
  height: 64rpx;
  border: 6rpx solid #fff;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
