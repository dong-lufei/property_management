<template>
  <view class="property-payment-records-page">
    <view class="header-section">
      <text class="title">缴费明细</text>
      <text class="room-info">{{ roomInfo }}</text>
      <view class="dropdown-menu" @click="toggleDropdown">
        <text class="dropdown-text">{{ selectedPeriod }}</text>
        <view 
          class="dropdown-arrow" 
          :class="{ 'is-open': isDropdownOpen }"
        ></view>
      </view>
    </view>
    
    <view v-if="isDropdownOpen" class="dropdown-options">
      <view 
        v-for="option in periodOptions" 
        :key="option.value"
        class="dropdown-option"
        @click="selectPeriod(option)"
      >
        {{ option.label }}
      </view>
    </view>

    <view class="records-list">
      <view 
        v-for="record in recordList" 
        :key="record.id"
        class="record-card"
      >
        <view class="card-header">
          <text class="month-title">{{ record.month }}</text>
        </view>
        <view class="card-body">
          <view class="record-item">
            <image 
              class="item-icon" 
              :src="record.paymentIcon" 
              mode="aspectFit"
            ></image>
            <view class="item-info">
              <text class="item-title">{{ record.paymentTitle }}</text>
              <text class="item-time">{{ record.paymentTime }}</text>
            </view>
            <text class="item-amount">{{ record.paymentAmount }}</text>
          </view>
          <view class="divider"></view>
          <view class="record-item">
            <image 
              class="item-icon" 
              :src="record.billIcon" 
              mode="aspectFit"
            ></image>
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
import { ref, onMounted } from 'vue'

const roomInfo = ref('XX小区1-1-1001')
const selectedPeriod = ref('最近一年')
const isDropdownOpen = ref(false)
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
  const currentPage = pages[pages.length - 1]
  const roomNo = currentPage.options.roomNo
  
  if (roomNo) {
    loadRecords(roomNo)
  }
})

function toggleDropdown() {
  isDropdownOpen.value = !isDropdownOpen.value
}

function selectPeriod(option) {
  selectedPeriod.value = option.label
  isDropdownOpen.value = false
}

async function loadRecords(roomNo) {
  try {
    console.log('加载缴费记录:', roomNo)
  } catch (error) {
    console.error('加载缴费记录失败:', error)
  }
}
</script>

<style lang="scss" scoped>
.property-payment-records-page {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 0 15px;
  box-sizing: border-box;
  position: relative;
  padding-top: 21px;
}

.header-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title {
  font-family: PingFang SC;
  font-weight: 700;
  font-size: 16px;
  color: #333333;
  padding-left: 21px;
}

.room-info {
  font-weight: 400;
  font-size: 12px;
  color: #333333;
}

.dropdown-menu {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.dropdown-text {
  font-weight: 400;
  font-size: 13px;
  color: #333333;
}

.dropdown-arrow {
  width: 10px;
  height: 6px;
  margin-left: 8px;
  background: #333333;
  clip-path: polygon(50% 100%, 0 0, 100% 0);
  transition: transform 0.3s ease;
}

.dropdown-arrow.is-open {
  transform: rotate(180deg);
}

.dropdown-options {
  position: absolute;
  top: 50px;
  right: 15px;
  background: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0px 4px 12px 0px rgba(0, 0, 0, 0.15);
  z-index: 100;
  overflow: hidden;
}

.dropdown-option {
  padding: 12px 20px;
  font-weight: 400;
  font-size: 13px;
  color: #333333;
  border-bottom: 1px solid #F0F0F0;
  transition: background 0.2s ease;
}

.dropdown-option:last-child {
  border-bottom: none;
}

.dropdown-option:active {
  background: #F5F5F5;
}

.records-list {
  padding-bottom: 20px;
}

.record-card {
  margin-top: 21px;
  position: relative;
}

.card-header {
  width: 358px;
  height: 71px;
  border-radius: 8px;
  padding: 15px 12px;
  background: #F5F5F599;
  box-shadow: 0px 2px 2px 0px #FFFFFF inset;
// box-shadow: 0px 2px 2px 0px #FFFFFF;

  box-sizing: border-box;
}

.month-title {
  font-weight: 700;
  font-size: 12px;
  color: #333333;
}

.card-body {
  position: relative;
  top: -23px;
  width: 358px;
  height: 135px;
  border-radius: 8px;
  background: #FFFFFF;
  // box-shadow: 0px 2px 2px 0px #FFFFFF inset;
  box-shadow: 0px 4px 4px 0px #00000040;

  padding: 15px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.record-item {
  display: flex;
  align-items: center;
  flex: 1;
}

.item-icon {
  width: 31.625px;
  height: 31.625px;
  flex-shrink: 0;
}

.item-info {
  margin-left: 10px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-title {
  font-weight: 400;
  font-size: 14px;
  color: #333333;
}

.item-time {
  font-weight: 400;
  font-size: 12px;
  color: #999999;
}

.item-amount {
  font-weight: 700;
  font-size: 14px;
  color: #333333;
}

.divider {
  width: 325px;
  height: 1px;
  background: #D9D9D9;
  margin: 10px 0;
}
</style>
