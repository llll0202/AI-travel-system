<script setup>
import { ref, onMounted } from "vue"
import { useRouter, useRoute } from "vue-router"
import { fetchStream } from "../utils/request"
import { showToast } from "vant"
import ChatBubble from "../components/ChatBubble.vue"

const router = useRouter()

//头部返回
const onBack = () => {
  router.back()
}

//置底方法，滚动条一直在底部逻辑
const chatContainer = ref(null)
const scrollToBottom = () => {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

//常见问题
const quickQuestions = ref([
  "北京有哪些必去的景点？",
  "上海美食推荐",
  "成都三日游攻略",
  "如何选择旅行保险？",
])

//标签点击事件逻辑
const handleClickTag = (q) => {}

//会话数据,利用数组实现你一句我一句
const messages = ref([])

//输入的问题
const inputMessage = ref("")

//用户发送的消息
const addUserMessage = (content) => {
  messages.value.push({
    id: Date.now(),
    role: "user",
    content,
    //获取当前日期
    timestamp: new Date().toISOString(),
  })
}

//发送问题
const sendMessage = () => {
  const msg = inputMessage.value.trim()
  if (!msg || isStreaming.value) {
    return
  }
  addUserMessage(msg)
  inputMessage.value = ""
  //进行流式请求
  fetchAIResponse(msg)
}

//AI的处理状态,AI返回时禁用输入，
const isStreaming = ref(false)

//流式请求封装,获取AI响应
const fetchAIResponse = (userMsg) => {
  isStreaming.value = true
  messages.value.push({
    id: Date.now() + 1,
    role: "AI",
    content: "",
    timestamp: new Date().toISOString(),
  })
  //调用
  let fullResponse = ""
  fetchStream(
    "chat",
    { message: userMsg },
    (chunk) => {
      fullResponse += chunk
      const lastMsg = messages.value[messages.value.length - 1]
      if (lastMsg && lastMsg.role === "AI") {
        lastMsg.content = fullResponse
      }
      //滚动条置底
      scrollToBottom()
    },
    () => {
      //AI返回完成
      isStreaming.value = false
      scrollToBottom()
    },
    (errMesage) => {
      const lastMsg = messages.value[messages.value.length - 1]
      if (lastMsg && lastMsg.role === "AI") {
        lastMsg.content = "抱歉，AI出现错误"
      }
      isStreaming.value = false
      showToast("AI回复失败")
      scrollToBottom()
    },
  )
}

const route = useRoute()
onMounted(() => {
  if (route.query.scene === "detail" && route.query.city) {
    inputMessage.value = `我想了解一下${route.query.city}的旅游景点`
  }
})
</script>

<template>
  <div class="page-container chat-page">
    <!-- 头部内容 -->
    <div class="page-header">
      <van-nav-bar
        fixed
        title="AI旅游助手"
        left-arrow
        left-text="返回"
        @click-left="onBack"
      ></van-nav-bar>
    </div>

    <!-- 中间回答区域 -->
    <div class="chat-container" ref="chatContainer">
      <!-- 没有对话数据的时候 -->
      <div v-if="messages.length === 0" class="chat-empty">
        <van-empty description="开始和AI对话吧"></van-empty>
        <div class="quick-questions">
          <div class="quick-title">常见问题</div>
          <van-tag
            v-for="q in quickQuestions"
            :key="q"
            size="large"
            mark
            class="quick-tag"
            @click="handleClickTag(q)"
            >{{ q }}
          </van-tag>
        </div>
      </div>
      <div v-else class="message-list">
        <ChatBubble
          v-for="msg in messages"
          :key="msg.id"
          :message="msg"
        ></ChatBubble>
        <div class="streaming-indicator" v-if="isStreaming">
          <van-loading type="spinner" size="20px">AI正在思考中</van-loading>
        </div>
      </div>
    </div>

    <!-- 底部输入区域 -->
    <div class="chat-input-area">
      <van-field
        v-model="inputMessage"
        placeholder="请输入您的问题"
        @keyup.enter="sendMessage"
        :disabled="isStreaming"
      >
        <template #button>
          <van-button
            type="primary"
            size="small"
            :disabled="!inputMessage.trim()"
            @click="sendMessage"
            >发送
          </van-button>
        </template>
      </van-field>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  height: 46px;
}
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding-bottom: 0px !important;
}
/* !import 强制覆盖,提高优先级 */

.chat-container {
  /* flex: 1; */
  height: 650px;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 120px;
}

.chat-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.quick-questions {
  margin-top: 32px;
  text-align: center;
}

.quick-title {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.quick-tag {
  margin: 8px;
  cursor: pointer;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  color: #999;
  font-size: 14px;
}

.chat-input-area {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  background: #fff;
  padding: 8px 16px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.chat-input-area :deep(.van-field) {
  background: #f7f8fa;
  border-radius: 20px;
  padding: 8px 16px;
}
</style>
