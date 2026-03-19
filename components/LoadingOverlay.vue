<template>
  <view v-if="modelValue" class="loading-overlay" :style="overlayStyle" @click="overlayClicked" aria-label="loading-overlay">
    <view class="spinner" :style="spinnerStyle" @click.stop></view>
  </view>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  overlayOpacity: { type: Number, default: 0.5 },
  spinnerSize: { type: Number, default: 64 },
  canClose: { type: Boolean, default: false }
})
const emits = defineEmits(['update:modelValue'])

const overlayStyle = computed(() => ({
  background: `rgba(0,0,0,${Math.max(0, Math.min(1, props.overlayOpacity))})`
}))

const spinnerStyle = computed(() => ({
  width: props.spinnerSize + 'rpx',
  height: props.spinnerSize + 'rpx',
  borderWidth: Math.max(2, Math.floor(props.spinnerSize / 8)) + 'rpx'
}))

function overlayClicked() {
  if (props.canClose) {
    emits('update:modelValue', false)
  }
}
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.loading-overlay .spinner {
  border-color: #fff;
  border-style: solid;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
