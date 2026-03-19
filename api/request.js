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

export const alovaInst = createAlova({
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
    // // 处理请求级错误（timeout、网络断开等）
    // const errMsg = err?.errMsg || err?.message || "";
    // console.log("🚀 ~ xxx-errMsg:", errMsg)
    // if (errMsg.includes("timeout")) {
    //   uni.showToast({
    //     title: "请求超时，请稍后重试",
    //     icon: "none",
    //     duration: 3000,
    //   });
    // } else {
    //   uni.showToast({
    //     title: "网络异常，请检查网络连接",
    //     icon: "none",
    //     duration: 3000,
    //   });
    // }
    return Promise.reject(err);
  },
});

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
