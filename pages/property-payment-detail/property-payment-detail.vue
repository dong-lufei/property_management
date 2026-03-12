<template>
  <view class="property-payment-detail-page">
    <view class="detail-card">
      <view class="card-header">
        <text class="company-name">{{ companyName }}</text>
      </view>
      <view class="card-body">
        <view class="info-section">
          <view class="info-row" style="margin-bottom: 5px">
            <text class="label">应缴费用</text>
            <text v-if="feeAmount" class="fee-amount">￥{{ feeAmount }}</text>
          </view>
          <view v-if="!feeAmount" class="empty-state">
            <text class="empty-text">暂无欠费账单</text>
          </view>
          <view v-if="feeAmount" class="info-row">
            <text class="label"></text>
            <text v-if="hasArrears" class="arrears-text">有欠费，请尽快缴费</text>
          </view>
          <view v-if="feeAmount && paymentPeriod" class="info-row">
            <text class="sub-label">缴费周期</text>
            <text class="sub-value">{{ paymentPeriod }}</text>
          </view>
        </view>
        <view class="divider-wrapper">
          <view class="divider-circle left"></view>
          <view class="divider"></view>
          <view class="divider-circle right"></view>
        </view>
        <view class="info-section">
          <view class="info-row">
            <text class="sub-label">住户信息</text>
            <text v-if="roomInfo" class="sub-value">{{ roomInfo }}</text>
          </view>
          <view class="info-row">
            <text class="sub-label">户主信息</text>
            <text v-if="ownerName" class="sub-value">{{ ownerName }}</text>
          </view>
          <view class="info-row">
            <text class="sub-label">手机号</text>
            <text v-if="phoneNumber" class="sub-value">{{ phoneNumber }}</text>
          </view>
        </view>
        <view class="button-group">
          <view class="btn primary-btn" :class="{ 'is-disabled': isPaying }" @click="handlePayment">
            <text class="btn-text">立即缴费</text>
          </view>
          <view class="btn secondary-btn" @click="handleQueryHistory">
            <text class="btn-text">查询缴费记录</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { usePropertyStore } from "@/stores/property.js";

const propertyStore = usePropertyStore();
const companyName = ref("物业公司全称");
const feeAmount = ref("334.1");
const hasArrears = ref(true);
const paymentPeriod = ref("2025年1月-2026年1月");
// const feeAmount = ref('')
// const hasArrears = ref(false)
// const paymentPeriod = ref('')
const roomInfo = ref("XX小区1-1-1001");
const ownerName = ref("张**");
const phoneNumber = ref("130******08");
const isPaying = ref(false);

onMounted(() => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const roomNo = currentPage.options.roomNo;

  if (roomNo) {
    loadDetail(roomNo);
  }
});

async function loadDetail(roomNo) {
  try {
    const result = await propertyStore.queryFee(roomNo);
    if (result) {
      companyName.value = result.companyName || "物业公司全称";
      feeAmount.value = result.feeAmount || "";
      hasArrears.value = result.hasArrears || false;
      paymentPeriod.value = result.paymentPeriod || "";
      roomInfo.value = result.roomInfo || "";
      ownerName.value = result.ownerName || "";
      phoneNumber.value = result.phoneNumber || "";
    }
  } catch (error) {
    console.error("加载详情失败:", error);
  }
}

async function handlePayment() {
  if (isPaying.value) return;

  isPaying.value = true;
  console.log("isPaying.value", isPaying.value);
  try {
    uni.showToast({
      title: "跳转到支付页面",
      icon: "none",
    });
  } catch (error) {
    console.error("支付失败:", error);
  } finally {
    // isPaying.value = false
  }
}

function handleQueryHistory() {
  uni.navigateTo({
    url: `/pages/property-payment-records/property-payment-records?roomNo=${encodeURIComponent(roomInfo.value)}`,
  });
}
</script>

<style lang="scss" scoped>
.property-payment-detail-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding-top: 52rpx;
  box-sizing: border-box;

  .detail-card {
    position: relative;
    margin: 0 30rpx;
    box-sizing: border-box;

    .card-header {
      height: 142rpx;
      border-radius: 16rpx;
      background: #3b7ffe;
      padding-left: 22rpx;
      padding-top: 20rpx;
      box-sizing: border-box;

      .company-name {
        font-weight: 700;
        font-size: 28rpx;
        color: #ffffff;
      }
    }

    .card-body {
      position: absolute;
      top: -56rpx;
      height: 1076rpx;
      background: #ffffff;
      box-shadow: 0rpx 8rpx 8rpx 0rpx #00000040;
      border-radius: 16rpx;
      padding: 40rpx;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      position: relative;

      .empty-state {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 36rpx 0;

        .empty-text {
          font-weight: 400;
          font-size: 48rpx;
          color: #063471;
        }
      }

      .info-section {
        display: flex;
        flex-direction: column;

        .info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;

          &:nth-child(1) {
            margin-bottom: 40rpx;
          }

          &:nth-child(2) {
            margin-bottom: 40rpx;
          }
        }

        .label {
          font-weight: 700;
          font-size: 32rpx;
          color: #333333;
        }

        .fee-amount {
          font-weight: 700;
          font-size: 48rpx;
          color: #333333;
        }

        .arrears-text {
          font-weight: 400;
          font-size: 24rpx;
          color: red;
        }

        .sub-label {
          font-family: PingFang SC;
          font-weight: 400;
          font-size: 24rpx;
          color: #999999;
        }

        .sub-value {
          font-weight: 400;
          font-size: 24rpx;
          color: #333333;
        }
      }

      .divider-wrapper {
        position: relative;
        width: 100%;
        margin-top: 42rpx;
        margin-bottom: 46rpx;

        .divider {
          width: 100%;
          height: 2rpx;
          background: #d9d9d9;
        }

        .divider-circle {
          position: absolute;
          width: 36rpx;
          height: 36rpx;
          background: #fff;
          border-radius: 50%;
          top: 100%;
          transform: translateY(-50%);
          box-shadow: inset 0rpx 8rpx 8rpx 0rpx #00000040;
          z-index: 2;

          &.left {
            left: -58rpx;
            overflow: hidden;

            &::before {
              content: "";
              position: absolute;
              left: 0;
              top: 0;
              width: 50%;
              height: 100%;
              background: #f5f7fa;
            }
          }

          &.right {
            right: -58rpx;
            overflow: hidden;

            &::before {
              content: "";
              position: absolute;
              right: 0;
              top: 0;
              width: 50%;
              height: 100%;
              background: #f5f7fa;
            }
          }
        }
      }

      .button-group {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 30rpx;

        .btn {
          height: 96rpx;
          border-radius: 96rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;

          &:active {
            opacity: 0.9;
          }

          &.primary-btn {
            background: linear-gradient(90deg, #3b7fff 0%, #396ed0 100%);

            &.is-disabled {
              background: #f9f9f9;
              pointer-events: none;
            }

            .btn-text {
              color: #ffffff;
            }
          }

          &.primary-btn.is-disabled .btn-text {
            color: #adadad;
          }

          &.secondary-btn {
            border: 2rpx solid #c2c2c2;
            background: #ffffff;
          }

          .btn-text {
            font-weight: 400;
            font-size: 28rpx;
            color: #000000;
          }
        }
      }
    }
  }
}
</style>
