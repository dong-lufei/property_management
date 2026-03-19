<script setup>
import { onLaunch } from "@dcloudio/uni-app"
import { useUserStore } from './stores/user.js'
import { useNavbarStore } from './stores/navbar.js'
import { userApi } from './api/index.js'

const userStore = useUserStore()
const navbarStore = useNavbarStore()

async function silentLoginIfNeeded() {
  const info = userStore.userInfo
  const hasOpenId = info && (info.openid || info.openidCache)
  if (hasOpenId) return
  await silentLogin()
}

async function silentLogin() {
  if (typeof uni === 'undefined' || typeof uni.login !== 'function') return
  try {
    const loginRes = await new Promise((resolve, reject) => {
      uni.login({ success: resolve, fail: reject })
    })
    const code = loginRes?.code
    if (!code) return
    const resp = await userApi.getOpenid(code)
    const openid = resp?.openid
    const unionid = resp?.unionid
    if (openid) {
      if (typeof userStore.setOpenIdInfo === 'function') {
        userStore.setOpenIdInfo(openid, unionid)
      } else if (typeof userStore.setUserInfo === 'function') {
        userStore.setUserInfo({ openid, unionid })
      }
    }
  } catch (error) {
    console.error('silentLogin-catch-error:', error)
    // if (!error.includes('timeout')) {
    //   setTimeout(() => {
    //     uni.showToast({
    //       title: error.message || "加载详情失败",
    //       icon: "none",
    //       duration: 3000,
    //     });
    //   });
    // }
  }
}

onLaunch((e) => {
  const { extraData } = e?.referrerInfo ?? {}
  console.log("【extraData 值是】：", JSON.stringify(extraData))
  if (typeof userStore.init === 'function') userStore.init()
  silentLoginIfNeeded()
  navbarStore.initNavConfig()
})
</script>

<style>
/*每个页面公共css */
</style>
