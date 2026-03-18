/**
 * uni-app 请求封装
 * 支持：拦截器、超时、baseURL、token、请求/响应拦截
 */

// 请求配置
const config = {
  baseURL: '', // 接口基础地址
  timeout: 10000, // 默认超时时间 10秒
  header: {
    'Content-Type': 'application/json'
  }
}

// 请求拦截器列表
const requestInterceptors = []
// 响应拦截器列表
const responseInterceptors = []

/**
 * 添加请求拦截器
 * @param {Function} onFulfilled - 请求发送前处理
 * @param {Function} onRejected - 请求错误处理
 */
function addRequestInterceptor(onFulfilled, onRejected) {
  requestInterceptors.push({ onFulfilled, onRejected })
}

/**
 * 添加响应拦截器
 * @param {Function} onFulfilled - 响应成功处理
 * @param {Function} onRejected - 响应错误处理
 */
function addResponseInterceptor(onFulfilled, onRejected) {
  responseInterceptors.push({ onFulfilled, onRejected })
}

/**
 * 执行拦截器链
 * @param {Array} interceptors - 拦截器数组
 * @param {any} data - 初始数据
 * @param {boolean} isRequest - 是否为请求拦截器
 */
async function runInterceptors(interceptors, data, isRequest = true) {
  let result = data
  for (const interceptor of interceptors) {
    try {
      if (isRequest && interceptor.onFulfilled) {
        result = await interceptor.onFulfilled(result)
      } else if (!isRequest && interceptor.onFulfilled) {
        result = await interceptor.onFulfilled(result)
      }
    } catch (error) {
      if (isRequest && interceptor.onRejected) {
        result = await interceptor.onRejected(error)
      } else if (!isRequest && interceptor.onRejected) {
        throw await interceptor.onRejected(error)
      }
    }
  }
  return result
}

/**
 * 基础请求方法
 * @param {Object} options - 请求选项
 */
function request(options = {}) {
  return new Promise(async (resolve, reject) => {
    // 合并配置
    let requestOptions = {
      url: `${config.baseURL}${options.url || ''}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: { ...config.header, ...options.header },
      timeout: options.timeout || config.timeout,
      dataType: 'json'
    }
    
    try {
      // 执行请求拦截器
      requestOptions = await runInterceptors(requestInterceptors, requestOptions, true)
      
      // 发起请求
      uni.request({
        ...requestOptions,
        success: async (res) => {
          try {
            // 执行响应拦截器
            const result = await runInterceptors(responseInterceptors, res, false)
            resolve(result)
          } catch (error) {
            console.log("🚀 ~ request ~ error:", error)
            reject(error)
          }
        },
        fail: (err) => {
          console.log("🚀 ~ request ~ err:", err)
          reject({
            code: -1,
            message: '网络请求失败',
            error: err
          })
        }
      })
    } catch (error) {
      reject(error)
    }
  })
}

// HTTP 方法快捷方式
const http = {
  get(url, params = {}, options = {}) {
    return request({
      url,
      method: 'GET',
      data: params,
      ...options
    })
  },

  post(url, data = {}, options = {}) {
    return request({
      url,
      method: 'POST',
      data,
      ...options
    })
  },

  put(url, data = {}, options = {}) {
    return request({
      url,
      method: 'PUT',
      data,
      ...options
    })
  },

  delete(url, params = {}, options = {}) {
    return request({
      url,
      method: 'DELETE',
      data: params,
      ...options
    })
  }
}

// 导出
export {
  config,
  addRequestInterceptor,
  addResponseInterceptor,
  request,
  http
}

export default http
