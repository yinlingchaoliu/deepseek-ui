import { useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import ConfirmDialog from './components/ConfirmDialog'
import './App.css'

function App() {
  const [selectedChat, setSelectedChat] = useState(null)
  const [chatHistory, setChatHistory] = useState([
    {
      id: '1',
      title: '如何使用DeepSeek',
      messages: [
        { id: '1-1', role: 'user', content: 'DeepSeek是什么？' },
        { id: '1-2', role: 'assistant', content: 'DeepSeek是一个先进的AI助手，可以帮助你解决各种问题。' }
      ]
    },
    {
      id: '2',
      title: '技术讨论',
      messages: [
        { id: '2-1', role: 'user', content: 'React Hooks的使用技巧' },
        { id: '2-2', role: 'assistant', content: 'React Hooks提供了很多方便的功能，比如useState、useEffect等。' }
      ]
    }
  ])
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    chatId: null
  })

  const handleNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: '新会话',
      messages: []
    }
    setChatHistory([newChat, ...chatHistory])
    setSelectedChat(newChat.id)
  }

  // Mock回复内容池
  const mockResponses = [
    "感谢您的提问！这是一个很好的问题，让我为您详细解答。根据我的理解，这个问题涉及到多个方面，包括技术实现、用户体验和系统架构等。",
    "您好！我已经收到了您的消息。针对您提出的内容，我可以提供以下信息和建议...",
    "这个问题很有意思！我来为您分析一下。首先，我们需要考虑问题的核心需求，然后再探讨可能的解决方案。",
    "感谢您的查询。根据您提供的信息，我认为最佳解决方案可能是结合多种技术手段，从不同角度来解决这个问题。",
    "您好！关于您的问题，我想从几个方面来回答：首先是基本概念的解释，然后是实际应用案例，最后是可能的发展趋势。",
    "这是一个值得深入探讨的话题。根据最新的研究和实践经验，我们可以看到这个领域正在快速发展，新的方法和技术不断涌现。",
    "感谢您的提问！我理解您的需求，让我为您提供一个全面的解答。这个问题涉及到多个技术点，我会逐一为您解释清楚。",
    "您好！针对您的问题，我可以提供一些专业的见解和建议。首先，我们需要明确问题的具体场景和约束条件...",
    "这个问题很有深度！让我从技术原理、实现方法和优化策略三个方面来为您详细阐述。",
    "感谢您的咨询。根据我的分析，这个问题的解决思路主要包括以下几个步骤：首先确定核心需求，然后选择合适的技术方案，最后进行实施和验证。"
  ]

  // 删除会话功能
  const handleDeleteChat = (chatId) => {
    // 打开确认对话框
    setConfirmDialog({
      isOpen: true,
      chatId
    })
  }

  // 确认删除会话
  const confirmDeleteChat = () => {
    const { chatId } = confirmDialog
    const updatedHistory = chatHistory.filter(chat => chat.id !== chatId)
    setChatHistory(updatedHistory)
    // 如果删除的是当前选中的会话，清空选中状态
    if (selectedChat === chatId) {
      setSelectedChat(null)
    }
    // 关闭对话框
    setConfirmDialog({ ...confirmDialog, isOpen: false })
  }

  // 取消删除
  const cancelDeleteChat = () => {
    setConfirmDialog({ ...confirmDialog, isOpen: false })
  }

  // 重命名会话功能
  const handleRenameChat = (chatId, newTitle) => {
    if (newTitle.trim()) {
      const updatedHistory = chatHistory.map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            title: newTitle.trim()
          }
        }
        return chat
      })
      setChatHistory(updatedHistory)
    }
  }

  // 删除消息功能
  const handleDeleteMessage = (chatId, messageId) => {
    const updatedHistory = chatHistory.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.filter(msg => msg.id !== messageId)
        }
      }
      return chat
    })
    setChatHistory(updatedHistory)
  }

  const handleSendMessage = (content, useDeepSeek = false, useWebSearch = false) => {
    if (!selectedChat) return
    
    // 生成用户消息
    const userMessage = {
      id: `${selectedChat}-${Date.now()}`,
      role: 'user',
      content,
      useDeepSeek,
      useWebSearch
    }
    
    // 随机选择一条mock回复
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)]
    
    // 生成助手回复消息（稍微延迟一点，更真实）
    const assistantMessage = {
      id: `${selectedChat}-${Date.now() + 1}`,
      role: 'assistant',
      content: randomResponse,
      // 如果用户使用了深度思考或联网搜索，助手回复也标记相应标签
      useDeepSeek,
      useWebSearch
    }
    
    const updatedHistory = chatHistory.map(chat => {
      if (chat.id === selectedChat) {
        return {
          ...chat,
          messages: [...chat.messages, userMessage],
          // 生成智能标题
          title: chat.title === '新会话' ? content.substring(0, 20) + (content.length > 20 ? '...' : '') : chat.title
        }
      }
      return chat
    })
    
    // 先更新用户消息
    setChatHistory(updatedHistory)
    
    // 模拟延迟回复，更符合真实对话体验
    setTimeout(() => {
      const finalHistory = chatHistory.map(chat => {
        if (chat.id === selectedChat) {
          // 找到当前聊天，添加助手回复
          const currentMessages = updatedHistory.find(c => c.id === selectedChat)?.messages || chat.messages
          return {
            ...chat,
            messages: [...currentMessages, assistantMessage]
          }
        }
        return chat
      })
      setChatHistory(finalHistory)
    }, 500 + Math.random() * 1000) // 随机延迟0.5-1.5秒
  }

  const selectedChatData = chatHistory.find(chat => chat.id === selectedChat)

  return (
    <div className="app">
      <Sidebar 
        chats={chatHistory}
        selectedChat={selectedChat}
        onSelectChat={setSelectedChat}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        onRenameChat={handleRenameChat}
      />
      <ChatWindow 
        chat={selectedChatData}
        onSendMessage={handleSendMessage}
        onNewChat={handleNewChat}
        onDeleteMessage={handleDeleteMessage}
      />
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onCancel={cancelDeleteChat}
        onConfirm={confirmDeleteChat}
        title="永久删除对话"
        message="删除后，该对话将不可恢复。确认删除吗？"
      />
    </div>
  )
}

export default App
