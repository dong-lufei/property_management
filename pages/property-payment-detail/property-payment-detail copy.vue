<template>
  <view class="property-payment-detail-page">
    <loading-overlay v-model="isLoadingOverlay" />
    <!-- 全屏加载遮罩 -->
    <view v-if="isLoadingOverlay" class="loading-overlay" aria-label="loading-overlay">
      <view class="spinner"></view>
    </view>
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
          <view v-if="!pmBillList || pmBillList.length === 0" class="empty-state">
            <text class="empty-text">暂无欠费账单</text>
          </view>
          <view v-if="pmBillList && pmBillList.length > 0" class="info-row">
            <text class="label"></text>
            <text class="arrears-text">有欠费，请尽快缴费</text>
          </view>
          <!-- <view v-if="feeAmount && paymentPeriod" class="info-row">
            <text class="sub-label">缴费周期</text>
            <text class="sub-value">{{ paymentPeriod }}</text>
          </view> -->
        </view>
        <!-- 账单明细表格（表格化，三列） -->
        <view class="pm-bill-table" v-if="pmBillList && pmBillList.length > 0">
          <view class="pm-bill-header" style="display:flex; font-size: 26rpx;">
            <view class="pm-bill-th"
              style="width:40%; text-align:left; padding:8rpx;border:1rpx solid #ddd;border-right: none;">费用名称</view>
            <view class="pm-bill-th" style="width:20%; text-align:right; border:1rpx solid #ddd; padding:8rpx;">金额(元)
            </view>
            <view class="pm-bill-th"
              style="width:40%; text-align:left; padding:8rpx;border:1rpx solid #ddd;border-left: none;">账期</view>
          </view>
          <scroll-view class="pm-bill-body" scroll-y="true" style="height: 170rpx; font-size: 24rpx;">
            <view class="pm-bill-row" v-for="(bill, idx) in pmBillList" :key="idx" style="display:flex;">
              <view class="pm-bill-td"
                style="width:40%; text-align:left; padding:8rpx;border-left:1px solid #eee;border-bottom:1px solid #eee;">
                {{ bill.costName }}</view>
              <view class="pm-bill-td"
                style="width:20%; text-align:right; padding:8rpx;border:1px solid #eee;border-top:none;">{{
                  formatAmount(bill.chargedAmount) }}</view>
              <view class="pm-bill-td"
                style="width:40%; text-align:left; padding:8rpx;border-right:1px solid #eee;border-bottom:1px solid #eee;">
                {{ bill.paymentTerm }}</view>
            </view>
          </scroll-view>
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
          <!-- <view class="btn primary-btn" :class="{ 'is-disabled': !canPay || isPaying }" @click="handlePayment"> -->
          <view class="btn primary-btn" :class="{ 'is-disabled': isPaying }" @click="handlePayment">
            <view v-if="isPaying" class="loading-spinner" style="margin-right:8rpx">
              <view class="spinner-circle"></view>
            </view>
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
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/user.js'
import http from '@/api/index.js'
import LoadingOverlay from '@/components/LoadingOverlay.vue'
const userStore = useUserStore()
const currentRoomNo = ref('')
const canPay = computed(() => pmBillList.value && pmBillList.value.length > 0)
import { usePropertyStore } from "@/stores/property.js";

const propertyStore = usePropertyStore();
const companyName = ref("-");
const feeAmount = ref("-");
// const paymentPeriod = ref("2025年1月-2026年1月");
const roomInfo = ref("-");
const ownerName = ref("-");
const phoneNumber = ref("-");
const isPaying = ref(false);
// 新增：账单明细数据
const pmBillList = ref([]);
const houseNumber = ref('')
const isLoadingOverlay = ref(false)
function formatAmount(value) {
  const n = Number(value);
  return Number.isNaN(n) ? '0.00' : n.toFixed(2);
}

onMounted(() => {
  const pages = getCurrentPages();
  console.log("🚀 ~ detail-pages:", pages)
  const currentPage = pages[pages.length - 1];
  const roomNo = currentPage.options.roomNo;
  console.log("🚀 ~ detail-roomNo:", roomNo)

  if (roomNo) {
       houseNumber.value = roomNo;
    loadDetail(roomNo);
  }
});

async function loadDetail(roomNo) {
  try {
    // 显示全屏加载蒙层，防止在请求进行时页面交互
    isLoadingOverlay.value = true
    const result = await propertyStore.queryFee(roomNo);
    console.log("🚀 ~ loadDetail ~ result:", result)
    if (result) {
      companyName.value = result.companyName;
      feeAmount.value = result.amountNum;
      // paymentPeriod.value = result.paymentPeriod;
      // 新增：账单列表赋值
      pmBillList.value = result.pmBillList || [];
      // houseNumber.value = roomNo;
      roomInfo.value = result.houseInfo;
      ownerName.value = result.ownerName;
      phoneNumber.value = result.phoneNumber;
    }
  } catch (error) {
    console.error("加载详情调用失败:", error);
    uni.showToast({
      title: error.message || '加载详情失败',
      icon: 'none',
      duration: 3000
    });
  } finally {
    isLoadingOverlay.value = false
    try { uni.hideLoading() } catch (e) { }
  }
}
// Loading overlay styles moved to style block

async function handlePayment() {
console.log("🚀 ~ handlePayment ~ handlePayment:", handlePayment)
  
  // if (!canPay.value || isPaying.value) return;
  isPaying.value = true;
  try {
    const billIds = (pmBillList.value || []).map(b => b.id).join(',')
    const openid = (userStore.userInfo && userStore.userInfo.openid) || uni.getStorageSync('openid') || ''
    const amount = feeAmount.value || ''
    const payOrderData = {
      billIds,
      openid,
      amount,
      remark: '备注'
    }
    console.log("🚀 ~ handlePayment ~ payOrderData:", payOrderData)
    const resp = await http.get('/pm/bill/createPayOrder', payOrderData)
    console.log("🚀 ~ handlePayment ~ resp:", resp)
    // if (resp && resp.payUrl) {
    //   uni.navigateTo({ url: resp.payUrl })
    // } else if (resp && resp.payInfo) {
    // const p = resp.payInfo || {}
    const paymentParams = {
      provider: 'wxpay',
      // timeStamp: String(p.timeStamp || p.timeStampSec || ''),
      // nonceStr: p.nonceStr || '',
      // package: p.package || '',
      // signType: p.signType || 'MD5',
      // paySign: p.paySign || '',
      timeStamp: String(Date.now()),  // 时间戳从1970年1月1日至今的秒数，即当前的时间。
      nonceStr: 'A1B2C3D4E5',  // 随机字符串，长度为32个字符以下
      package: 'prepay_id=wx20180101abcdefg', // 统一下单接口返回的 prepay_id 参数值，提交格式如：prepay_id=xx。
      signType: 'MD5', // 签名算法，应与后台下单时的值一致
      paySign: 'onlyYou',
    }
    console.log("🚀 ~ handlePayment ~ paymentParams:", paymentParams)
    uni.requestPayment({
      ...paymentParams,
      success() {
        // 支付成功后的回调可选
      },
      fail() {
        // 支付失败/取消
      }
    })
    // } else {
    // uni.showToast({ title: '未返回支付信息', icon: 'none' })
    // }
  } catch (e) {
    console.error('支付请求失败', e)
    uni.showToast({
      title: e.message || '支付请求失败',
      icon: 'none',
      duration: 3000
    });
  } finally {
    isPaying.value = false
  }
}

function handleQueryHistory() {
  console.log("传递的房号:", houseNumber.value)
  uni.navigateTo({
    url: `/pages/property-payment-records/property-payment-records?houseNumber=${encodeURIComponent(houseNumber.value)}`,
  });
}
</script>

<style lang="scss" scoped>
.property-payment-detail-page {
  min-height: 100vh;
  // background: #f5f7fa;
  background: linear-gradient(180deg, #FFFFFF 0%, #E6F4FF 40%, #F5F7FA 100%);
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

        .pm-bill-table {
          margin-top: 20rpx;
          width: 100%;
          border: 1px solid #d9d9d9;
          border-collapse: collapse;
          border-radius: 8rpx;
          overflow: hidden;
        }

        .pm-bill-thead {
          background: #f5f7fb;
        }

        .pm-bill-tr {
          display: table;
          width: 100%;
          table-layout: fixed;
        }

        .pm-bill-th {
          display: table-cell;
          padding: 12rpx 4rpx;
          width: 40%;
          font-size: 20rpx;
          font-weight: 700;
          color: #666;
          text-align: center;
          border-bottom: 1rpx solid #d9d9d9;
          border-right: 1rpx solid #d9d9d9;
        }

        .pm-bill-th:first-child {
          border-left: 1px solid #ddd;
        }

        .pm-bill-th:nth-child(2),
        .pm-bill-th:nth-child(3) {
          width: 30%;
        }

        .pm-bill-th:last-child {
          border-right: none;
        }

        .pm-bill-th-amount,
        .pm-bill-th-term {
          text-align: right;
        }

        .pm-bill-tbody {
          max-height: 300rpx;
          overflow-y: auto;
        }

        .pm-bill-tr {
          display: table;
          width: 100%;
          table-layout: fixed;
          border-bottom: 1rpx solid #eee;
        }

        .pm-bill-tr:last-child {
          border-bottom: none;
        }

        .pm-bill-td {
          display: table-cell;
          padding: 12rpx 4rpx;
          width: 40%;
          font-size: 20rpx;
          color: #333;
          text-align: center;
          border-right: 1px solid #eee;
        }

        .pm-bill-td:first-child {
          border-left: 1px solid #ddd;
        }

        .pm-bill-td:nth-child(2),
        .pm-bill-td:nth-child(3) {
          width: 30%;
        }

        .pm-bill-td:last-child {
          border-right: none;
        }

        .pm-bill-td-amount,
        .pm-bill-td-term {
          text-align: right;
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
</style>
