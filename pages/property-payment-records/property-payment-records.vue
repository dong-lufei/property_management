<template>
  <view class="property-payment-records-page">
    <CustomNavbar title="缴费明细" backgroundColor="transparent" statusBarBgColor="transparent" />
    <LoadingOverlay v-model="isLoadingOverlay" />

    <view class="header-section">
      <text class="title">缴费明细</text>
      <text class="room-info">{{ roomInfo }}</text>
      <view class="dropdown-menu" @click="toggleDropdown">
        <text class="dropdown-text">{{ selectedPeriod }}</text>
        <view class="dropdown-arrow" :class="{ 'is-open': isDropdownOpen }"></view>
      </view>
    </view>
    <view v-if="isDropdownOpen" class="dropdown-options">
      <view v-for="option in periodOptions" :key="option.value" class="dropdown-option" @click="selectPeriod(option)">
        {{ option.label }}
      </view>
    </view>

    <view class="records-list">
      <view v-for="record in recordList" :key="record.id" class="record-card">
        <view class="card-header">
          <text class="month-title">{{ record.month }}</text>
        </view>
        <view class="card-body">
          <view class="record-item">
            <image class="item-icon" :src="record.paymentIcon" mode="aspectFit"></image>
            <view class="item-info">
              <text class="item-title">{{ record.paymentTitle }}</text>
              <text class="item-time">{{ record.paymentTime }}</text>
            </view>
            <text class="item-amount">{{ record.paymentAmount }}</text>
          </view>
          <view class="divider"></view>
          <view class="record-item">
            <image class="item-icon" :src="record.billIcon" mode="aspectFit"></image>
            <view class="item-info">
              <text class="item-title">{{ record.billTitle }}</text>
              <text class="item-time">{{ record.billTime }}</text>
            </view>
            <text class="item-amount">{{ record.billAmount }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import http from '@/api/index.js'

const roomInfo = ref('XX小区1-1-1001')
const houseNumber = ref('')
const selectedPeriod = ref('最近一月')
const isDropdownOpen = ref(false)
const isLoadingOverlay = ref(false)
const periodOptions = ref([
  { label: '最近一月', value: '1month' },
  { label: '最近三月', value: '3months' },
  { label: '最近一年', value: '1year' }
])

const recordList = ref([
  {
    id: 1,
    month: '2026年1月',
    paymentIcon: '/static/payment.png',
    paymentTitle: '缴费2026年1月',
    paymentTime: '1-14 13:28:31',
    paymentAmount: '￥690.00',
    billIcon: '/static/property-fee-bill.png',
    billTitle: '1月物业费用账单',
    billTime: '1-13 13:28:31',
    billAmount: '￥-690.00'
  },
  {
    id: 2,
    month: '2025年12月',
    paymentIcon: '/static/payment.png',
    paymentTitle: '缴费2025年1月-2025年12月',
    paymentTime: '12-14 13:28:31',
    paymentAmount: '￥790.00',
    billIcon: '/static/property-fee-bill.png',
    billTitle: '12月物业费用账单',
    billTime: '12-13 13:28:31',
    billAmount: '￥-690.00'
  }
])

onMounted(() => {
  const pages = getCurrentPages()
  console.log("🚀 ~ records-pages:", pages)
  const currentPage = pages[pages.length - 1]
  const houseNo = currentPage.options.houseNumber || currentPage.query?.houseNumber
  console.log("🚀 ~ records-houseNo:", houseNo)
  // const roomNo = currentPage.options.roomNo
  if (houseNo) houseNumber.value = houseNo

  if (houseNo) {
    // 默认加载最近一年的数据
    loadRecords(houseNo, '1month')
  }
})

function toggleDropdown() {
  isDropdownOpen.value = !isDropdownOpen.value
}

function selectPeriod(option) {
  selectedPeriod.value = option.label
  isDropdownOpen.value = false
  // 切换时间范围后重新加载数据
  if (houseNumber.value) {
    loadRecords(houseNumber.value, option.value)
  }
}

async function loadRecords(roomNo, period = '1year') {
  isLoadingOverlay.value = true;
  try {
    console.log('加载缴费记录:', roomNo, '时间范围:', period)
    const res = await http.get('/pm/bill/getPayOrderDetail', { 
      houseNumber: roomNo,
      period: period
    })
    // 兼容后端字段，尽量映射到 recordList 需要的字段
    if (res) {
      if (res.pmBillList) {
        recordList.value = res.pmBillList.map((b) => ({
          id: b.id,
          month: b.month || '',
          paymentIcon: b.paymentIcon || '/static/payment.png',
          paymentTitle: b.costName || b.title || '',
          paymentTime: b.billTime || '',
          paymentAmount: b.amount ? `￥${b.amount}` : '',
          billIcon: b.billIcon || '/static/property-fee-bill.png',
          billTitle: b.billTitle || '',
          billTime: b.billTime || '',
          billAmount: b.billAmount || ''
        }))
      } else {
        // 简单兜底：直接赋值为返回的数组
        recordList.value = Array.isArray(res) ? res : []
      }
    }
  } catch (error) {
    console.error('加载缴费记录失败:', error)
  } finally {
    isLoadingOverlay.value = false;
  }
}
</script>

<style lang="scss" scoped>
.property-payment-records-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #E6F4FF 0%, #FFFFFF 30%, #F5F7FA 100%);
  box-sizing: border-box;
  position: relative;

  .header-section {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: calc(100% - 60rpx);
    margin: 42rpx auto 0;

    .room-info {
      font-weight: 400;
      font-size: 24rpx;
      color: #333333;
    }

    .dropdown-menu {
      display: flex;
      align-items: center;
      cursor: pointer;

      .dropdown-text {
        font-weight: 400;
        font-size: 26rpx;
        color: #333333;
      }

      .dropdown-arrow {
        width: 20rpx;
        height: 12rpx;
        margin-left: 16rpx;
        background: #333333;
        clip-path: polygon(50% 100%, 0 0, 100% 0);
        transition: transform 0.3s ease;

        &.is-open {
          transform: rotate(180deg);
        }
      }
    }
  }

  .dropdown-options {
    position: absolute;
    top: 180rpx;
    right: 30rpx;
    background: #FFFFFF;
    border-radius: 16rpx;
    box-shadow: 0rpx 8rpx 24rpx 0rpx rgba(0, 0, 0, 0.15);
    z-index: 100;
    overflow: hidden;

    .dropdown-option {
      padding: 24rpx 40rpx;
      font-weight: 400;
      font-size: 26rpx;
      color: #333333;
      border-bottom: 2rpx solid #F0F0F0;
      transition: background 0.2s ease;

      &:last-child {
        border-bottom: none;
      }

      &:active {
        background: #F5F5F5;
      }
    }
  }

  .records-list {
    width: calc(100% - 60rpx);
    margin: 0 auto;
    padding-bottom: 40rpx;

    .record-card {
      margin-top: 42rpx;
      position: relative;

      .card-header {
        // width: 716rpx;
        height: 142rpx;
        border-radius: 16rpx;
        padding: 30rpx 24rpx;
        background: #F5F5F599;
        box-shadow: 0rpx 4rpx 4rpx 0rpx #FFFFFF inset;
        box-sizing: border-box;

        .month-title {
          font-weight: 700;
          font-size: 24rpx;
          color: #333333;
        }
      }

      .card-body {
        position: relative;
        top: -46rpx;
        // width: 716rpx;
        height: 270rpx;
        border-radius: 16rpx;
        background: #FFFFFF;
        box-shadow: 0rpx 8rpx 8rpx 0rpx #00000040;
        padding: 30rpx;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;

        .record-item {
          display: flex;
          align-items: center;
          flex: 1;

          .item-icon {
            width: 63.25rpx;
            height: 63.25rpx;
            flex-shrink: 0;
          }

          .item-info {
            margin-left: 20rpx;
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 8rpx;

            .item-title {
              font-weight: 400;
              font-size: 28rpx;
              color: #333333;
            }

            .item-time {
              font-weight: 400;
              font-size: 24rpx;
              color: #999999;
            }
          }

          .item-amount {
            font-weight: 700;
            font-size: 28rpx;
            color: #333333;
          }
        }

        .divider {
          width: 650rpx;
          height: 2rpx;
          background: #D9D9D9;
          margin: 20rpx 0;
        }
      }
    }
  }
}
</style>
