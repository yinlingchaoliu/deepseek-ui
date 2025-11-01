import { createSlice } from '@reduxjs/toolkit'
import { initialChatHistory, mockResponses } from '../mock/chatData'

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    chatHistory: initialChatHistory,
    selectedChat: null,
    confirmDialog: {
      isOpen: false,
      chatId: null
    },
    sidebarCollapsed: false
  },
  reducers: {
    setSelectedChat: (state, action) => {
      state.selectedChat = action.payload
    },
    addNewChat: (state) => {
      const newChat = {
        id: Date.now().toString(),
        title: '新会话',
        messages: [],
        inputContent: '' // 为每个会话添加输入内容字段
      }
      state.chatHistory.unshift(newChat)
      state.selectedChat = newChat.id
    },
    deleteChat: (state, action) => {
      const chatId = action.payload
      state.chatHistory = state.chatHistory.filter(chat => chat.id !== chatId)
      if (state.selectedChat === chatId) {
        state.selectedChat = null
      }
    },
    renameChat: (state, action) => {
      const { chatId, newTitle } = action.payload
      const chat = state.chatHistory.find(c => c.id === chatId)
      if (chat && newTitle.trim()) {
        chat.title = newTitle.trim()
      }
    },
    deleteMessage: (state, action) => {
      const { chatId, messageId } = action.payload
      const chat = state.chatHistory.find(c => c.id === chatId)
      if (chat) {
        chat.messages = chat.messages.filter(msg => msg.id !== messageId)
      }
    },
    sendMessage: (state, action) => {
      const { content, useDeepSeek = false, useWebSearch = false } = action.payload
      if (!state.selectedChat) return
      
      const chat = state.chatHistory.find(c => c.id === state.selectedChat)
      if (!chat) return
      
      // 生成用户消息
      const userMessage = {
        id: `${state.selectedChat}-${Date.now()}`,
        role: 'user',
        content,
        useDeepSeek,
        useWebSearch
      }
      
      chat.messages.push(userMessage)
      
      // 发送消息后清空输入框内容
      chat.inputContent = ''
      
      // 生成智能标题
      if (chat.title === '新会话') {
        chat.title = content.substring(0, 20) + (content.length > 20 ? '...' : '')
      }
    },
    addAssistantMessage: (state, action) => {
      const { chatId, useDeepSeek = false, useWebSearch = false } = action.payload
      const chat = state.chatHistory.find(c => c.id === chatId)
      if (!chat) return
      
      // 随机选择一条mock回复
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
      
      // 生成助手回复消息
      const assistantMessage = {
        id: `${chatId}-${Date.now()}`,
        role: 'assistant',
        content: randomResponse,
        useDeepSeek,
        useWebSearch
      }
      
      chat.messages.push(assistantMessage)
    },
    openConfirmDialog: (state, action) => {
      state.confirmDialog = {
        isOpen: true,
        chatId: action.payload
      }
    },
    closeConfirmDialog: (state) => {
      state.confirmDialog.isOpen = false
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    
    // 更新会话的输入框内容
    updateChatInputContent: (state, action) => {
      const { chatId, content } = action.payload
      if (!chatId) return
      
      const chat = state.chatHistory.find(c => c.id === chatId)
      if (chat) {
        chat.inputContent = content
      }
    }
  }
})

export const {
  setSelectedChat,
  addNewChat,
  deleteChat,
  renameChat,
  deleteMessage,
  sendMessage,
  addAssistantMessage,
  openConfirmDialog,
  closeConfirmDialog,
  toggleSidebar,
  updateChatInputContent
} = chatSlice.actions

export default chatSlice.reducer