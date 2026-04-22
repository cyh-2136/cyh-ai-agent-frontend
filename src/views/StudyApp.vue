<template>
  <div class="chat-container">
    <!-- 聊天头部 -->
    <div class="chat-header">
      <button class="back-btn" @click="goBack">
        ← 返回
      </button>
      <h1>AI 编程大师</h1>
      <div class="chat-id">
        会话ID: {{ chatId }}
      </div>
    </div>

    <!-- 聊天内容区域 -->
    <div ref="chatMessages" class="chat-messages">
      <!-- 聊天记录 -->
      <div 
        v-for="(msg, index) in messages" 
        :key="index"
        :class="['message', msg.sender === 'ai' ? 'ai-message' : 'user-message']"
      >
        <!-- AI 头像 -->
        <div v-if="msg.sender === 'ai'" class="ai-icon">
          💻
        </div>

        <!-- 消息内容 -->
        <div class="message-content">
          {{ msg.content }}
        </div>

        <!-- 时间 -->
        <div class="message-time">
          {{ msg.time }}
        </div>

        <!-- 用户标签 -->
        <div v-if="msg.sender === 'user'" class="user-tag">
          我
        </div>

        <!-- 用户头像 -->
        <div v-if="msg.sender === 'user'" class="user-avatar">
        </div>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="chat-input">
      <input 
        type="text" 
        v-model="inputMessage" 
        placeholder="请输入你的问题..."
        @keyup.enter="sendMessage"
      />
      <button @click="sendMessage">发送</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const chatMessages = ref(null)
const inputMessage = ref('')
const messages = ref([])
const chatId = ref('')
let eventSource = null

// 生成聊天 ID
const generateChatId = () => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 10000)
  return `study_${timestamp}${random}`
}

// 初始化
onMounted(() => {
  // 生成聊天 ID
  chatId.value = generateChatId()
  
  // 初始化欢迎消息
  messages.value.push({
    sender: 'ai',
    content: '你好！我是 AI 编程大师，很高兴为你服务。我可以帮你解决编程问题，提供代码建议，或者只是陪你聊天。有什么我可以帮助你的吗？',
    time: getCurrentTime()
  })
  
  // 滚动到底部
  scrollToBottom()
})

// 组件卸载时关闭 SSE 连接
onUnmounted(() => {
  if (eventSource) {
    eventSource.close()
  }
})

// 发送消息
const sendMessage = () => {
  if (!inputMessage.value.trim()) return

  // 添加用户消息
  messages.value.push({
    sender: 'user',
    content: inputMessage.value,
    time: getCurrentTime()
  })

  // 保存消息内容
  const message = inputMessage.value
  inputMessage.value = ''

  // 滚动到底部
  scrollToBottom()

  // 关闭之前的 SSE 连接
  if (eventSource) {
    eventSource.close()
  }

  // 建立新的 SSE 连接
  const url = `http://localhost:8123/api/ai/study_app/chat/sse?message=${encodeURIComponent(message)}&chatId=${encodeURIComponent(chatId.value)}`
  eventSource = new EventSource(url)

  // 添加一个空的 AI 消息，用于拼接流式数据
  const aiMessageIndex = messages.value.length
  messages.value.push({
    sender: 'ai',
    content: '',
    time: getCurrentTime()
  })

  eventSource.onmessage = (event) => {
    if (event.data) {
      // 检查是否是结束标记
      if (event.data === '[DONE]') {
        eventSource.close()
        return
      }
      
      // 拼接流式数据到 AI 消息
      messages.value[aiMessageIndex].content += event.data
      scrollToBottom()
    }
  }

  eventSource.onerror = (error) => {
    console.error('SSE 连接错误:', error)
    eventSource.close()
  }
}

// 滚动到聊天记录底部
const scrollToBottom = () => {
  setTimeout(() => {
    if (chatMessages.value) {
      chatMessages.value.scrollTop = chatMessages.value.scrollHeight
    }
  }, 100)
}

// 获取当前时间
const getCurrentTime = () => {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

// 返回首页
const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.chat-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: white;
  border: none;
  outline: none;
}

.chat-header {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  position: relative;
}

.back-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #333;
  margin-right: 20px;
  font-weight: bold;
}

.chat-header h1 {
  margin: 0;
  font-size: 20px;
  font-weight: bold;
  background: none;
  -webkit-background-clip: none;
  background-clip: none;
  color: #333;
  text-shadow: none;
}

.chat-id {
  font-size: 14px;
  opacity: 0.9;
  position: absolute;
  right: 20px;
  color: #333;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: white;
  border: none;
  outline: none;
}

.message {
  margin-bottom: 20px;
  display: flex;
  position: relative;
  align-items: flex-start;
  width: 100%;
}

.ai-message {
  align-items: flex-start;
}

.user-message {
  flex-direction: row-reverse;
  align-items: flex-start;
}

.ai-icon {
  font-size: 24px;
  margin-right: 10px;
  margin-top: 2px;
  flex-shrink: 0;
}

.user-avatar {
  font-size: 24px;
  margin-left: 10px;
  margin-top: 2px;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20cartoon%20style&image_size=square');
  background-size: cover;
  background-position: center;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  line-height: 1.5;
  word-wrap: break-word;
  background: white;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
}

.ai-message .message-content {
  border-bottom-left-radius: 5px;
  color: #333;
}

.user-message .message-content {
  background: #007bff;
  color: white;
  border-bottom-right-radius: 5px;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
  margin-left: 10px;
  align-self: flex-end;
}

.user-tag {
  position: absolute;
  right: 0;
  top: 0;
  background: #007bff;
  color: white;
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 12px;
  margin-top: -5px;
  margin-right: -10px;
}

.chat-input {
  display: flex;
  padding: 15px 20px;
  background: white;
  border-top: 1px solid #e0e0e0;
  gap: 10px;
}

.chat-input input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s ease;
}

.chat-input input:focus {
  border-color: #007bff;
}

.chat-input button {
  padding: 0 24px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.3s ease;
}

.chat-input button:hover {
  background: #0056b3;
}

/* 滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 8px;
}

.chat-messages::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 10px;
}

.chat-messages::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
  }
  
  .chat-header {
    padding: 10px 15px;
  }
  
  .chat-header h1 {
    font-size: 16px;
  }
  
  .chat-messages {
    padding: 15px;
  }
  
  .message-content {
    max-width: 80%;
    padding: 10px 14px;
    font-size: 14px;
  }
  
  .chat-input {
    padding: 10px 15px;
  }
  
  .chat-input input {
    padding: 10px 14px;
    font-size: 14px;
  }
  
  .chat-input button {
    padding: 0 20px;
    font-size: 14px;
  }
  
  .chat-id {
    font-size: 12px;
  }
}
</style>