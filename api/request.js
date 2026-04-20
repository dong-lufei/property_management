/**
 * alova 请求封装
 * 基于 @alova/adapter-uniapp 适配器
 * 支持：拦截器、超时、baseURL、token、请求/响应拦截、重试机制
 */

import { createAlova } from "alova";
import AdapterUniapp from "@alova/adapter-uniapp";

const BASE_URL = "http://192.168.1.123:8088/wuye-api";

const config = {
  timeout: 3000,
};

// 1. 定义一个全局的Mock开关（方便上线关闭）
const ENABLE_MOCK = true;

// 2. 定义你的Mock数据池
const mockDatabase = {
  // 物业缴费相关接口
  '/pm/bill/getUnPaidBillByHouseNumber': {
    code: 200,
    data: {
      companyName: '祥瑞物业管理有限公司',
      amountNum: '1280.50',
      pmBillList: [
        {
          id: 1,
          costName: '物业费',
          chargedAmount: '800.00',
          paymentTerm: '2026-01'
        },
        {
          id: 2,
          costName: '水费',
          chargedAmount: '120.50',
          paymentTerm: '2026-01'
        },
        {
          id: 3,
          costName: '电费',
          chargedAmount: '360.00',
          paymentTerm: '2026-01'
        }
      ],
      houseInfo: 'XX小区1-1-1001',
      ownerName: '张先生',
      phoneNumber: '138****8888'
    },
    msg: 'success'
  },
  '/pm/bill/getPayOrderDetail': {
    code: 200,
    data: (params) => {
      // 根据period参数返回不同的数据
      const period = params?.period || '1year';
      
      // 最近一月的数据
      if (period === '1month') {
        return {
          pmBillList: [
            {
              id: 1,
              month: '2026年4月',
              paymentIcon: '/static/payment.png',
              costName: '物业费',
              title: '缴费2026年4月物业费',
              paymentTime: '4-15 10:28:31',
              chargedAmount: '800.00',
              amount: '800.00',
              paymentAmount: '￥800.00',
              billIcon: '/static/property-fee-bill.png',
              billTitle: '4月物业费用账单',
              billTime: '4-10 10:28:31',
              billAmount: '￥-800.00'
            }
          ]
        };
      }
      
      // 最近三月的数据
      if (period === '3months') {
        return {
          pmBillList: [
            {
              id: 1,
              month: '2026年4月',
              paymentIcon: '/static/payment.png',
              costName: '物业费',
              title: '缴费2026年4月物业费',
              paymentTime: '4-15 10:28:31',
              chargedAmount: '800.00',
              amount: '800.00',
              paymentAmount: '￥800.00',
              billIcon: '/static/property-fee-bill.png',
              billTitle: '4月物业费用账单',
              billTime: '4-10 10:28:31',
              billAmount: '￥-800.00'
            },
            {
              id: 2,
              month: '2026年3月',
              paymentIcon: '/static/payment.png',
              costName: '水费',
              title: '缴费2026年3月水费',
              paymentTime: '3-15 10:28:31',
              chargedAmount: '120.50',
              amount: '120.50',
              paymentAmount: '￥120.50',
              billIcon: '/static/property-fee-bill.png',
              billTitle: '3月物业费用账单',
              billTime: '3-10 10:28:31',
              billAmount: '￥-120.50'
            },
            {
              id: 3,
              month: '2026年2月',
              paymentIcon: '/static/payment.png',
              costName: '电费',
              title: '缴费2026年2月电费',
              paymentTime: '2-15 10:28:31',
              chargedAmount: '360.00',
              amount: '360.00',
              paymentAmount: '￥360.00',
              billIcon: '/static/property-fee-bill.png',
              billTitle: '2月物业费用账单',
              billTime: '2-10 10:28:31',
              billAmount: '￥-360.00'
            }
          ]
        };
      }
      
      // 最近一年的数据（默认）
      return {
        pmBillList: [
          {
            id: 1,
            month: '2026年4月',
            paymentIcon: '/static/payment.png',
            costName: '物业费',
            title: '缴费2026年4月物业费',
            paymentTime: '4-15 10:28:31',
            chargedAmount: '800.00',
            amount: '800.00',
            paymentAmount: '￥800.00',
            billIcon: '/static/property-fee-bill.png',
            billTitle: '4月物业费用账单',
            billTime: '4-10 10:28:31',
            billAmount: '￥-800.00'
          },
          {
            id: 2,
            month: '2026年3月',
            paymentIcon: '/static/payment.png',
            costName: '水费',
            title: '缴费2026年3月水费',
            paymentTime: '3-15 10:28:31',
            chargedAmount: '120.50',
            amount: '120.50',
            paymentAmount: '￥120.50',
            billIcon: '/static/property-fee-bill.png',
            billTitle: '3月物业费用账单',
            billTime: '3-10 10:28:31',
            billAmount: '￥-120.50'
          },
          {
            id: 3,
            month: '2026年2月',
            paymentIcon: '/static/payment.png',
            costName: '电费',
            title: '缴费2026年2月电费',
            paymentTime: '2-15 10:28:31',
            chargedAmount: '360.00',
            amount: '360.00',
            paymentAmount: '￥360.00',
            billIcon: '/static/property-fee-bill.png',
            billTitle: '2月物业费用账单',
            billTime: '2-10 10:28:31',
            billAmount: '￥-360.00'
          },
          {
            id: 4,
            month: '2025年12月',
            paymentIcon: '/static/payment.png',
            costName: '物业费',
            title: '缴费2025年12月物业费',
            paymentTime: '12-15 10:28:31',
            chargedAmount: '800.00',
            amount: '800.00',
            paymentAmount: '￥800.00',
            billIcon: '/static/property-fee-bill.png',
            billTitle: '12月物业费用账单',
            billTime: '12-10 10:28:31',
            billAmount: '￥-800.00'
          },
          {
            id: 5,
            month: '2025年6月',
            paymentIcon: '/static/payment.png',
            costName: '水费',
            title: '缴费2025年6月水费',
            paymentTime: '6-15 10:28:31',
            chargedAmount: '150.00',
            amount: '150.00',
            paymentAmount: '￥150.00',
            billIcon: '/static/property-fee-bill.png',
            billTitle: '6月物业费用账单',
            billTime: '6-10 10:28:31',
            billAmount: '￥-150.00'
          }
        ]
      };
    },
    msg: 'success'
  },
  '/pm/bill/createPayOrder': {
    code: 200,
    data: {
      orderId: '20260420123456789',
      prepayId: 'wx20180101abcdefg'
    },
    msg: 'success'
  },
  // 用户相关接口
  '/user/login': {
    code: 200,
    data: {
      token: 'fake-token-123',
      userId: 888,
      openid: 'openid-123'
    },
    msg: 'success'
  },
  '/user/info': {
    code: 200,
    data: {
      name: '张先生',
      avatar: '',
      phone: '138****8888',
      openid: 'openid-123'
    },
    msg: 'success'
  },
  '/api/getOpenid': {
    code: 200,
    data: {
      openid: 'openid-123'
    },
    msg: 'success'
  }
};

// 创建一个包装函数来处理模拟数据
function createMockedAlova() {
  const alovaInstance = createAlova({
    baseURL: BASE_URL,
    timeout: config.timeout,
    ...AdapterUniapp(),

    beforeRequest(method) {
      const token = uni.getStorageSync("token");
      if (token) {
        method.config.headers = {
          ...method.config.headers,
          Authorization: `Bearer ${token}`,
        };
      }
    },

    responded(response, method) {
      const { statusCode, data, errMsg } = response || {};
      console.log("🚀 ~ statusCode, data, errMsg:", statusCode, data, errMsg);

      if (statusCode >= 400) {
        if (statusCode === 401) {
          uni.showToast({
            title: "登录已过期",
            icon: "none",
            duration: 3000,
          });
          uni.removeStorageSync("token");
          uni.navigateTo({
            url: "/pages/login/login",
          });
        } else if (statusCode === 500) {
          uni.showToast({
            title: "服务器错误",
            icon: "none",
            duration: 3000,
          });
        } else {
          uni.showToast({
            title: "网络请求失败",
            icon: "none",
            duration: 3000,
          });
        }
        return Promise.reject(response);
      }

      if (data.code === 200 || data.code === 0) {
        return data.data || data;
      }

      uni.showToast({
        title: data.message || "请求失败",
        icon: "none",
        duration: 3000,
      });
      return Promise.reject(data);
    },
    responsedByThrowError(err, method) {
      console.log("🚀 ~ responsedByThrowError-err:", err);
      return Promise.reject(err);
    },
  });

  // 重写alova的请求方法，添加模拟数据支持
  const originalGet = alovaInstance.Get;
  const originalPost = alovaInstance.Post;
  const originalPut = alovaInstance.Put;
  const originalDelete = alovaInstance.Delete;

  // 通用的模拟数据处理函数
  function handleMockRequest(url, options = {}) {
    if (ENABLE_MOCK) {
      // 去除baseURL，只保留路径
      let path = url;
      if (path.startsWith(BASE_URL)) {
        path = path.replace(BASE_URL, '');
      }
      
      console.log("🚀 ~ handleMockRequest ~ path:", path);
      
      if (mockDatabase[path]) {
        console.log("🚀 ~ handleMockRequest ~ 使用模拟数据:", path);
        // 创建一个模拟的method对象
        return {
          send: () => {
            return new Promise((resolve) => {
              setTimeout(() => {
                const mockData = mockDatabase[path];
                // 处理data为函数的情况
                if (typeof mockData.data === 'function') {
                  // 提取请求参数
                  const params = options?.params || {};
                  resolve(mockData.data(params));
                } else {
                  resolve(mockData.data);
                }
              }, 300);
            });
          },
          abort: () => {},
          onDownload: () => {},
          onUpload: () => {},
          headers: {},
          url,
          ...options
        };
      }
    }
    return null;
  }

  // 重写请求方法
  alovaInstance.Get = function(url, options) {
    const mockMethod = handleMockRequest(url, options);
    if (mockMethod) {
      // 为了兼容await用法，我们需要让mockMethod在被await时返回模拟数据
      // 这里通过重写Symbol.toStringTag和then方法来实现
      Object.defineProperty(mockMethod, Symbol.toStringTag, {
        value: 'Promise'
      });
      mockMethod.then = function(resolve, reject) {
        return this.send().then(resolve, reject);
      };
      return mockMethod;
    }
    return originalGet.call(this, url, options);
  };

  alovaInstance.Post = function(url, data, options) {
    const mockMethod = handleMockRequest(url, { ...options, data });
    if (mockMethod) {
      // 为了兼容await用法，我们需要让mockMethod在被await时返回模拟数据
      Object.defineProperty(mockMethod, Symbol.toStringTag, {
        value: 'Promise'
      });
      mockMethod.then = function(resolve, reject) {
        return this.send().then(resolve, reject);
      };
      return mockMethod;
    }
    return originalPost.call(this, url, data, options);
  };

  alovaInstance.Put = function(url, data, options) {
    const mockMethod = handleMockRequest(url, { ...options, data });
    if (mockMethod) {
      // 为了兼容await用法，我们需要让mockMethod在被await时返回模拟数据
      Object.defineProperty(mockMethod, Symbol.toStringTag, {
        value: 'Promise'
      });
      mockMethod.then = function(resolve, reject) {
        return this.send().then(resolve, reject);
      };
      return mockMethod;
    }
    return originalPut.call(this, url, data, options);
  };

  alovaInstance.Delete = function(url, options) {
    const mockMethod = handleMockRequest(url, options);
    if (mockMethod) {
      // 为了兼容await用法，我们需要让mockMethod在被await时返回模拟数据
      Object.defineProperty(mockMethod, Symbol.toStringTag, {
        value: 'Promise'
      });
      mockMethod.then = function(resolve, reject) {
        return this.send().then(resolve, reject);
      };
      return mockMethod;
    }
    return originalDelete.call(this, url, options);
  };

  return alovaInstance;
}

export const alovaInst = createMockedAlova();

/**
 * 重试机制配置
 * 用于重要的请求，自动处理网络波动和临时故障
 */
export const retryConfig = {
  retry: 3,
  backoff: {
    delay: 1000,
    multiplier: 2,
  },
};

/**
 * 带重试的请求方法
 * @param {Function} methodFn - 请求方法，如 () => alovaInst.Get('/xxx')
 * @param {Object} options - 重试配置，默认使用 retryConfig
 */
export async function retryRequest(methodFn, options = retryConfig) {
  return new Promise((resolve, reject) => {
    let attempt = 0;
    const maxAttempts = options.retry + 1;

    const attemptRequest = async () => {
      attempt++;
      try {
        const result = await methodFn();
        resolve(result);
      } catch (err) {
        if (attempt >= maxAttempts) {
          reject(err);
        } else {
          const delay =
            options.backoff.delay *
            Math.pow(options.backoff.multiplier, attempt - 1);
          setTimeout(attemptRequest, delay);
        }
      }
    };

    attemptRequest();
  });
}

export { config };

export default alovaInst;
