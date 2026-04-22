<template>
  <div class="chat-container">
    <div class="chat-header">
      <router-link to="/" class="back-button">← 返回</router-link>
      <h1>AI超级智能体</h1>
      <div class="chat-id">会话ID: {{ chatId }}</div>
    </div>
    <div class="chat-messages" ref="chatMessages">
      <div
        v-for="(message, index) in messages"
        :key="index"
        :class="['message', message.sender === 'user' ? 'user-message' : 'ai-message']"
      >
        <div v-if="message.sender === 'ai'" class="ai-icon">🤖</div>
        <div v-else class="user-avatar"></div>
        <div class="message-content">{{ message.content }}</div>
        <div class="message-time">{{ message.time }}</div>
        <div v-if="message.sender === 'user'" class="user-tag">我</div>
      </div>
    </div>
    <div class="chat-input">
      <input
        v-model="inputMessage"
        @keyup.enter="sendMessage"
        placeholder="输入消息..."
        type="text"
      />
      <button @click="sendMessage">发送</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios'

export default {
  name: 'ManusApp',
  setup() {
    const chatMessages = ref(null)
    const inputMessage = ref('')
    const messages = ref([])
    const chatId = ref('')
    let eventSource = null

    // 生成唯一的聊天室 ID
    const generateChatId = () => {
      return 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
    }

    // 获取当前时间
    const getCurrentTime = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, '0')
      const minutes = now.getMinutes().toString().padStart(2, '0')
      return `${hours}:${minutes}`
    }

    // 发送消息并建立 SSE 连接
    const sendMessage = () => {
      if (!inputMessage.value.trim()) return

      // 添加用户消息到聊天记录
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
      const url = `http://localhost:8123/api/ai/manus/chat?message=${encodeURIComponent(message)}`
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
          
          // 拼接流式数据到 AI 消息，并添加换行
          messages.value[aiMessageIndex].content += event.data + '\n'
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

    // 监听消息变化，自动滚动到底部
    watch(messages, () => {
      scrollToBottom()
    }, { deep: true })

    // 组件挂载时生成 chatId 并添加问候语
    onMounted(() => {
      chatId.value = generateChatId()
      // 添加 AI 问候语和自我介绍
      messages.value.push({
        sender: 'ai',
        content: '欢迎来到AI超级智能体，我可以回答你的问题，提供各种信息，或者帮你完成各种任务。有什么我可以帮助你的吗？',
        time: getCurrentTime()
      })
      scrollToBottom()
    })

    return {
      chatMessages,
      inputMessage,
      messages,
      chatId,
      sendMessage
    }
  }
}
</script>

<style scoped>
.chat-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: white;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  border: none;
  outline: none;
}

.chat-header {
  background: white;
  color: #333;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid #e0e0e0;
}

.back-button {
  color: #333;
  text-decoration: none;
  font-size: 18px;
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
  white-space: pre-wrap;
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

@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
    border-radius: 0;
  }
  
  .message-content {
    max-width: 80%;
  }
  
  .chat-header {
    padding: 12px 15px;
  }
  
  .chat-header h1 {
    font-size: 18px;
  }
  
  .chat-id {
    font-size: 12px;
  }
  
  .chat-messages {
    padding: 15px;
  }
  
  .chat-input {
    padding: 12px 15px;
  }
}
</style>
