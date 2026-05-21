<template>
  <div class="app-root">
    <!-- 登录面板 -->
    <div v-if="!connected" class="login-panel">
      <h1>Web IMKit Quick Demo</h1>
      <input v-model="appkey" type="text" placeholder="App Key" />
      <input v-model="token" type="text" placeholder="Token" />
      <button :disabled="connecting" @click="handleConnect">
        {{ connecting ? '连接中...' : '连接' }}
      </button>
      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
    </div>

    <!-- 聊天容器：IMKit Web Component -->
    <div v-else class="chat-container">
      <rc-imkit-app-provider
        style="width: 100%; height: 100%"
      ></rc-imkit-app-provider>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import * as RongIMLib from '@rongcloud/imlib-next'
import * as RCIMKit from '@rongcloud/im-kit'

const appkey = ref('')
const token = ref('')
const connected = ref(false)
const connecting = ref(false)
const errorMsg = ref('')

// Hooks 定义：最简实现，返回 ID 作为名称
const hooks: RCIMKit.IRCKitServiceHooks = {
  async reqUserProfiles(userIds: string[]) {
    return userIds.map(userId => ({
      userId,
      name: userId,
      portraitUri: ''
    }))
  },
  async reqGroupProfiles(groupIds: string[]) {
    return groupIds.map(groupId => ({
      groupId,
      name: groupId,
      memberCount: 0,
      portraitUri: ''
    }))
  },
  async reqGroupMembers(groupId: string) {
    return []
  },
  async reqSystemProfiles(systemIds: string[]) {
    return systemIds.map(systemId => ({
      systemId,
      name: systemId,
      portraitUri: ''
    }))
  }
}

async function handleConnect() {
  if (!appkey.value.trim() || !token.value.trim()) {
    errorMsg.value = '请填写 App Key 和 Token'
    return
  }
  errorMsg.value = ''
  connecting.value = true

  try {
    // 初始化 IMLib
    RongIMLib.init({ appkey: appkey.value.trim() })

    // 初始化 Web IMKit
    const kitApp = RongIMLib.installPlugin(RCIMKit.RCKitInstaller, { hooks })
    if (!kitApp) {
      errorMsg.value = 'IMKit 初始化失败'
      return
    }
    kitApp.ready()

    // 连接 IM
    const { code, data } = await RongIMLib.connect(token.value.trim())
    if (code === RongIMLib.ErrorCode.SUCCESS) {
      console.log('连接成功，用户 ID：', data!.userId)
      connected.value = true
    } else {
      errorMsg.value = '连接失败，错误码：' + code
    }
  } catch (err: any) {
    errorMsg.value = '连接异常：' + err.message
  } finally {
    connecting.value = false
  }
}
</script>

<style scoped>
.app-root {
  width: 100%;
  height: 100vh;
}
.login-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 12px;
  background: #f5f5f5;
}
.login-panel h1 {
  font-size: 20px;
  margin-bottom: 8px;
}
.login-panel input {
  width: 320px;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}
.login-panel button {
  width: 320px;
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #0066ff;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}
.login-panel button:hover {
  background: #0052cc;
}
.login-panel button:disabled {
  background: #999;
  cursor: not-allowed;
}
.error {
  color: #e53935;
  font-size: 13px;
}
.chat-container {
  width: 100%;
  height: 100%;
}
</style>
