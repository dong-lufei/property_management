<template>
  <view class="property-page">
    <!-- 顶部背景图 -->
    <view class="banner-section">
      <image 
        class="banner-bg" 
        src="/static/home-banner-bg.png" 
        mode="aspectFill"
      ></image>
    </view>

    <!-- 查询卡片 -->
    <view class="query-card-wrapper">
      <view class="query-card">
        <!-- 标题 -->
        <view class="card-title">输入房号查询物业费用</view>

        <!-- 输入区域 -->
        <view class="input-section">
          <image class="input-icon" src="/static/NO..png" mode="aspectFit"></image>
          <view class="input-wrapper">
            <input
              class="room-input"
              v-model="roomNo"
              type="text"
              placeholder="输入房号快速查询费用"
              placeholder-class="input-placeholder"
            />
          </view>
        </view>

        <!-- 查询按钮 -->
        <view 
          class="query-btn"
          :class="{ 'is-loading': loading }"
          @click="handleQuery"
        >
          <view v-if="loading" class="loading-spinner">
            <view class="spinner-circle"></view>
          </view>
          <text class="btn-text">查询费用</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { usePropertyStore } from '@/stores/property.js'

const propertyStore = usePropertyStore()
const roomNo = ref('')
const loading = ref(false)

/**
 * 处理查询按钮点击
 */
async function handleQuery() {
  // 防止重复点击
  if (loading.value) return
  
  // 验证输入
  if (!roomNo.value.trim()) {
    uni.showToast({
      title: '请输入房号',
      icon: 'none'
    })
    return
  }
  
  loading.value = true
  
  try {
    // 调用查询接口
    // const result = await propertyStore.queryFee(roomNo.value.trim())
    
    // 查询成功，跳转到费用详情页
    uni.showToast({
      title: '查询成功',
      icon: 'success'
    })
    
    // 延迟跳转，让用户看到成功提示
    setTimeout(() => {
      uni.navigateTo({
        url: `/pages/property-payment-detail/property-payment-detail?roomNo=${encodeURIComponent(roomNo.value)}`
      })
    }, 500)
  } catch (error) {
    console.error('查询失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.property-page {
  min-height: 100vh;
  background: #f5f7fa;
  position: relative;

  .banner-section {
    width: 100%;
    height: 215px;

    .banner-bg {
      width: 100%;
      height: 100%;
    }
  }

  .query-card-wrapper {
    position: absolute;
    top: 183px;
    left: 15px;
    right: 15px;
    padding: 1px;
    border-radius: 8px;
    background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0px 4px 4px 0px #00000040;

    .query-card {
      background: rgba(255, 255, 255, 0.85);
      border-radius: 7px;
      padding: 15px 18px 25px;
      height: 210px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;

      .card-title {
        font-size: 18px;
        color: #063471;
        text-align: center;
        font-weight: 500;
      }

      .input-section {
        display: flex;
        align-items: center;
        margin-top: 31px;

        .input-icon {
          width: 22.06px;
          height: 22.1px;
          flex-shrink: 0;
        }

        .input-wrapper {
          flex: 1;
          margin-left: 13px;
          padding: 1px;
          border-radius: 8px;
          background: linear-gradient(151deg, #DDFAFF 0%, #5599FF 49%, #DDFAFF 100%);

          .room-input {
            height: 33px;
            border-radius: 7px;
            background: #ffffff;
            padding-left: 17px;
            font-size: 14px;
            color: #333333;
          }

          .input-placeholder {
            color: #999999;
            font-size: 14px;
          }
        }
      }

      .query-btn {
        margin-top: auto;
        height: 40px;
        border-radius: 48px;
        background: linear-gradient(90deg, #3B7FFF 0%, #396ED0 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.3s ease;

        &:active {
          opacity: 0.9;
        }

        &.is-loading {
          pointer-events: none;
        }

        .btn-text {
          font-size: 16px;
          color: #ffffff;
          font-weight: 500;
        }

        .loading-spinner {
          margin-right: 8px;

          .spinner-circle {
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-top-color: #ffffff;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
        }
      }
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
