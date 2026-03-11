/**
 * 物业缴费状态管理 Store
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { propertyApi } from '@/api/index.js'

export const usePropertyStore = defineStore('property', () => {
  // ============ State ============
  const roomNo = ref('') // 当前查询的房号
  const feeInfo = ref(null) // 费用信息
  const paymentHistory = ref([]) // 缴费记录
  const loading = ref(false) // 加载状态

  // ============ Getters ============
  const hasFeeInfo = computed(() => !!feeInfo.value)
  const totalAmount = computed(() => {
    if (!feeInfo.value) return 0
    return feeInfo.value.totalAmount || 0
  })

  // ============ Actions ============
  
  /**
   * 设置房号
   */
  function setRoomNo(no) {
    roomNo.value = no
  }

  /**
   * 查询物业费用
   */
  async function queryFee(no) {
    if (loading.value) return
    
    loading.value = true
    try {
      const res = await propertyApi.queryFee(no)
      feeInfo.value = res
      roomNo.value = no
      return res
    } catch (error) {
      console.error('查询费用失败:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  /**
   * 清除费用信息
   */
  function clearFeeInfo() {
    feeInfo.value = null
    roomNo.value = ''
  }

  /**
   * 获取缴费记录
   */
  async function fetchPaymentHistory(params = {}) {
    loading.value = true
    try {
      const res = await propertyApi.getPaymentHistory(params)
      paymentHistory.value = res.list || []
      return res
    } catch (error) {
      console.error('获取缴费记录失败:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    roomNo,
    feeInfo,
    paymentHistory,
    loading,
    hasFeeInfo,
    totalAmount,
    setRoomNo,
    queryFee,
    clearFeeInfo,
    fetchPaymentHistory,
    $persist: ['roomNo'] // 只持久化房号，方便下次查询
  }
})
