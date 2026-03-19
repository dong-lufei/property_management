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
  const searchHistory = ref([]) // 房号搜索历史（最多5条）
  const loading = ref(false) // 加载状态

  const MAX_SEARCH_HISTORY = 5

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
      // console.error('查询费用被调用失败:', error)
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
   * 添加搜索历史
   */
  function addSearchHistory(value) {
    if (!value || !value.trim()) return
    
    const trimmedValue = value.trim()
    const now = Date.now()
    
    // 检查是否已存在，存在则更新时间戳
    const existingIndex = searchHistory.value.findIndex(item => item.value === trimmedValue)
    if (existingIndex !== -1) {
      searchHistory.value[existingIndex].timestamp = now
    } else {
      // 添加新记录
      searchHistory.value.push({ value: trimmedValue, timestamp: now })
    }
    
    // 保持最多5条，按时间戳降序排列
    searchHistory.value.sort((a, b) => b.timestamp - a.timestamp)
    if (searchHistory.value.length > MAX_SEARCH_HISTORY) {
      searchHistory.value = searchHistory.value.slice(0, MAX_SEARCH_HISTORY)
    }
  }

  /**
   * 清除搜索历史
   */
  function clearSearchHistory() {
    searchHistory.value = []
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
    searchHistory,
    loading,
    hasFeeInfo,
    totalAmount,
    setRoomNo,
    queryFee,
    clearFeeInfo,
    fetchPaymentHistory,
    addSearchHistory,
    clearSearchHistory,
    $persist: ['roomNo', 'searchHistory']
  }
})
