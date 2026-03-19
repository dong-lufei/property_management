/**
 * API 接口汇总
 * 统一导出所有 API 请求方法
 * 使用 alova 实例
 */

import { alovaInst } from './request.js'

// 统一错误处理函数
function handleRequestError(err) {
  const errMsg = err?.errMsg || err?.message || ''
  // console.log("🚀 ~ handleRequestError ~ errMsg:", errMsg,typeof errMsg)
  if (errMsg.includes('timeout')) {
    uni.showToast({ title: '请求超时，请稍后重试', icon: 'none', duration: 3000 })
  } else if (errMsg.includes('abort')) {
    // 主动取消的请求，不提示用户
  } else {
    uni.showToast({ title: '网络异常，请检查网络连接', icon: 'none', duration: 3000 })
  }
}

// HTTP 方法快捷方式（带统一错误处理）
const http = {
  async get(url, params = {}, options = {}) {
    try {
      return await alovaInst.Get(url, { params, ...options })
    } catch (err) {
      // console.log("🚀 ~ http-catch-err:", err)
      handleRequestError(err)
      throw err
    }
  },

  async post(url, data = {}, options = {}) {
    try {
      return await alovaInst.Post(url, data, options)
    } catch (err) {
      handleRequestError(err)
      throw err
    }
  },

  async put(url, data = {}, options = {}) {
    try {
      return await alovaInst.Put(url, data, options)
    } catch (err) {
      handleRequestError(err)
      throw err
    }
  },

  async delete(url, params = {}, options = {}) {
    try {
      return await alovaInst.Delete(url, { params, ...options })
    } catch (err) {
      handleRequestError(err)
      throw err
    }
  }
}

// ============ API 接口定义 ============

/**
 * 物业缴费相关接口
 */
export const propertyApi = {
  /**
   * 查询未付账单（按房号）
   * @param {string} houseNumber - 房号
   * 备注：参数以 Query 形式传递，键名为 houseNumber
   */
  queryFee(houseNumber) {
    return http.get('/pm/bill/getUnPaidBillByHouseNumber', {
      houseNumber
    })
  },

  /**
   * 获取缴费记录
   */
  getPaymentHistory(params = {}) {
    return http.get('/property/payment/history', params)
  }
}

/**
 * 用户相关接口
 */
export const userApi = {
  /**
   * 用户登录
   * @param {Object} data - 登录信息
   */
  login(data) {
    return http.post('/user/login', data)
  },

  /**
   * 获取用户信息
   */
  getUserInfo() {
    return http.get('/user/info')
  },

  /**
   * 更新用户信息
   * @param {Object} data - 用户信息
   */
  updateUserInfo(data) {
    return http.put('/user/info', data)
  },

  /**
   * 获取 OpenID（通过 code 换取 openid）
   * @param {string} code - 微信登录 code
   */
  getOpenid(code) {
    return http.get('/api/getOpenid', { code })
  }
}

export default http
