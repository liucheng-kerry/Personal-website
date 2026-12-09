// WorkBuddy 云服务客户端。
// endpoint / oauthRelayBaseUrl / publishableKey 来自 workbuddy_cloud_service 的 publicConfig，
// 只在已发布的应用域名下有效（服务端按 Origin 精确校验）。
// 如果以后重新发布换了域名，只需改这里的 endpoint。
import { createWorkBuddyCloud } from '@tencent-ai/workbuddy-cloud-sdk'

const publicConfig = {
  endpoint: 'https://liucheng-portfolio.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_b0HwgVDO1YtblMl31ZSY4X_ZXSpXKQh3mS47Az2tGTIWpJApSaJT9s0',
}

export const cloud = createWorkBuddyCloud({
  endpoint: publicConfig.endpoint,
  oauthRelayBaseUrl: publicConfig.oauthRelayBaseUrl,
  publishableKey: publicConfig.publishableKey,
})
