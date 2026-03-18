import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import pinia from './stores/index.js'
import { useUserStore } from './stores/user.js'
import http from './api/index.js'

export function createApp() {
  const app = createSSRApp(App)
  
  // 使用 Pinia
  app.use(pinia)
  
  // 初始化用户状态
  const userStore = useUserStore()
  userStore.init()
  // 静默登录：通过微信登录拿 code，换取 OpenID，并写入用户信息中
  // 若已有 openid 则跳过
  trySilentLoginIfNeeded(userStore)
  
  return {
    app
  }
}
// #endif

// 静默登录实现：在应用启动时通过 uni.login 获取 code，再调用后端获取 OpenID
async function trySilentLoginIfNeeded(userStore) {
  const hasOpenId = userStore.userInfo && (userStore.userInfo.openid || userStore.userInfo.openidCache);
  if (hasOpenId) return
  await trySilentLogin(userStore)
}

async function trySilentLogin(userStore) {
  if (typeof uni === 'undefined' || typeof uni.login !== 'function') {
    return
  }
  try {
    uni.login({
      fail: () => {
        // 登录失败不影响应用启动
      },
      success: async (loginRes) => {
        const code = loginRes && loginRes.code
        if (!code) return
        try {
          // 将 code 以查询参数形式传递
          const resp = await http.get('/api/getOpenid', {
            code
          })
          // 预期返回 { openid, unionid } 等信息
          const openid = resp && resp.openid
          const unionid = resp && resp.unionid
          if (openid) {
            // 使用 userStore 持久化保存
            userStore.setOpenIdInfo(openid, unionid)
          }
        } catch (e) {
          console.error('Openid 获取失败', e)
          uni.showToast({
            title: e.message || '获取Openid失败',
            icon: 'none',
            duration: 3000
          })
        }
      }
    })
  } catch (e) {
    // 忽略，以免影响应用启动
    console.error('Silent login error', e)
  }
}
