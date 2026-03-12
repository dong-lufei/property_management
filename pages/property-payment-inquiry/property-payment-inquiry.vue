<template>
  <view class="property-page">
    <!-- 顶部背景图 -->
    <view class="banner-section">
      <image class="banner-bg" src="/static/home-banner-bg.png" mode="aspectFill"></image>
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
            <input class="room-input" v-model="roomNo" type="text" placeholder="输入房号快速查询费用"
              placeholder-class="input-placeholder" />
          </view>
        </view>

        <!-- 查询按钮 -->
        <view class="query-btn" :class="{ 'is-loading': loading }" @click="handleQuery">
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
import { usePropertyStore } from "@/stores/property.js";

const propertyStore = usePropertyStore();
const roomNo = ref("");
const loading = ref(false);

/**
 * 处理查询按钮点击
 */
async function handleQuery() {
  // 防止重复点击
  if (loading.value) return;

  // 验证输入
  if (!roomNo.value.trim()) {
    uni.showToast({
      title: "请输入房号",
      icon: "none",
    });
    return;
  }

  loading.value = true;

  try {
    // 调用查询接口
    // const result = await propertyStore.queryFee(roomNo.value.trim())

    // 查询成功，跳转到费用详情页
    uni.showToast({
      title: "查询成功",
      icon: "success",
    });

    // 延迟跳转，让用户看到成功提示
    setTimeout(() => {
      uni.navigateTo({
        url: `/pages/property-payment-detail/property-payment-detail?roomNo=${encodeURIComponent(roomNo.value)}`,
      });
    }, 500);
  } catch (error) {
    console.error("查询失败:", error);
  } finally {
    loading.value = false;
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
    height: 430rpx;

    .banner-bg {
      width: 100%;
      height: 100%;
    }
  }

  .query-card-wrapper {
    position: absolute;
    top: 366rpx;
    left: 30rpx;
    right: 30rpx;
    padding: 2rpx;
    border-radius: 16rpx;
    background: linear-gradient(135deg,
        rgba(255, 255, 255, 0.4) 0%,
        rgba(255, 255, 255, 0.1) 100%);
    backdrop-filter: blur(20rpx);
    -webkit-backdrop-filter: blur(20rpx);
    box-shadow: 0rpx 8rpx 8rpx 0rpx #00000040;

    .query-card {
      background: rgba(255, 255, 255, 0.85);
      border-radius: 14rpx;
      padding: 30rpx 36rpx 50rpx;
      height: 420rpx;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;

      .card-title {
        font-size: 36rpx;
        color: #063471;
        text-align: center;
        font-weight: 500;
      }

      .input-section {
        display: flex;
        align-items: center;
        margin-top: 62rpx;

        .input-icon {
          width: 44.12rpx;
          height: 44.2rpx;
          flex-shrink: 0;
        }

        .input-wrapper {
          flex: 1;
          margin-left: 26rpx;
          padding: 2rpx;
          border-radius: 16rpx;
          background: linear-gradient(151deg,
              #ddfaff 0%,
              #5599ff 49%,
              #ddfaff 100%);

          .room-input {
            height: 66rpx;
            border-radius: 14rpx;
            background: #ffffff;
            padding-left: 34rpx;
            font-size: 28rpx;
            color: #333333;
          }

          .input-placeholder {
            color: #999999;
            font-size: 28rpx;
          }
        }
      }

      .query-btn {
        margin-top: auto;
        height: 80rpx;
        border-radius: 96rpx;
        background: linear-gradient(90deg, #3b7fff 0%, #396ed0 100%);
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
          font-size: 32rpx;
          color: #ffffff;
          font-weight: 500;
        }

        .loading-spinner {
          margin-right: 16rpx;

          .spinner-circle {
            width: 32rpx;
            height: 32rpx;
            border: 4rpx solid rgba(255, 255, 255, 0.3);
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
