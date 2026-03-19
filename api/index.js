/**
 * API 接口汇总
 * 统一导出所有 API 请求方法
 */

import http, {
	config,
	addRequestInterceptor,
	addResponseInterceptor
} from './request.js'

// 配置基础地址（可根据环境切换）
// #ifdef H5
config.baseURL = '/api'
// #endif
// #ifndef H5
config.baseURL = 'http://192.168.1.123:8088/wuye-api'
// #endif

// ============ 请求拦截器 ============
addRequestInterceptor(
	// 请求发送前处理
	(options) => {
		// 从本地存储获取 token
		const token = uni.getStorageSync('token')
		if (token) {
			options.header = options.header || {}
			options.header.Authorization = `Bearer ${token}`
		}

		// 显示 loading（可选）
		// uni.showLoading({ title: '加载中...', mask: true })

		return options
	},
	// 请求错误处理
	(error) => {
		console.error('请求拦截器错误:', error)
		return Promise.reject(error)
	}
)

// ============ 响应拦截器 ============
addResponseInterceptor(
	// 响应成功处理
	(res) => {
		// 隐藏 loading
		// uni.hideLoading()

		const {
			statusCode,
			data
		} = res

		// 根据业务状态码处理
		if (statusCode === 200) {
			// 业务成功
			if (data.code === 200 || data.code === 0) {
				return data.data || data
			}
			// 业务错误提示
			uni.showToast({
				title: data.message || '请求失败',
				icon: 'none',
				duration: 3000
			})
			return Promise.reject(data)
		}

		// HTTP 错误处理
		if (statusCode === 401) {
			uni.showToast({
				title: '登录已过期',
				icon: 'none',
				duration: 3000
			})
			// 清除 token 并跳转登录
			uni.removeStorageSync('token')
			uni.navigateTo({
				url: '/pages/login/login'
			})
			return Promise.reject(res)
		}

		if (statusCode === 500) {
			uni.showToast({
				title: '服务器错误',
				icon: 'none',
				duration: 3000
			})
			return Promise.reject(res)
		}

		return data
	},
	// 响应错误处理
	(error) => {
		// 隐藏 loading
		// uni.hideLoading()

		uni.showToast({
			title: error.message || '网络异常',
			icon: 'none',
			duration: 3000
		})
		return Promise.reject(error)
	}
)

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
        // 将路径改为新接口，并以 Query 形式传递 houseNumber
        return http.get('/pm/bill/getUnPaidBillByHouseNumber', {
            houseNumber
        })
    },

	// /**
	//  * 获取费用详情
	//  * @param {string} id - 费用ID
	//  */
	// getFeeDetail(id) {
	// 	return http.get('/property/fee/detail', {
	// 		id
	// 	})
	// },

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

// 默认导出 http 实例
export default http
