import React, { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendMessage, addAssistantMessage, deleteMessage, addNewChat } from '../store/chatSlice'

const ChatWindow = ({ chat }) => {
  const dispatch = useDispatch()
  const { sidebarCollapsed } = useSelector(state => state.chat)
  const [inputValue, setInputValue] = useState('')
  const [useDeepSeek, setUseDeepSeek] = useState(false)
  const [useWebSearch, setUseWebSearch] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // 自动滚动到底部
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chat?.messages])

  const handleSend = () => {
    if (!inputValue.trim() || !chat) return
    
    dispatch(sendMessage({
      content: inputValue.trim(),
      useDeepSeek,
      useWebSearch
    }))
    
    setInputValue('')
    // 重置选项
    setUseDeepSeek(false)
    setUseWebSearch(false)
    
    // 模拟助手回复
    setTimeout(() => {
      dispatch(addAssistantMessage({
        chatId: chat.id,
        useDeepSeek,
        useWebSearch
      }))
    }, 1000)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleDeleteMessage = (messageId) => {
    if (chat && chat.id) {
      dispatch(deleteMessage({ chatId: chat.id, messageId }))
    }
  }

  if (!chat) {
    return (
      <div className="chat-window empty">
        <div className="empty-state">
          <h3>欢迎使用DeepSeek</h3>
          <p>开始一个新的会话，探索无限可能</p>
          <button className="start-chat-btn" onClick={() => dispatch(addNewChat())}>
            开始聊天
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`chat-window ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="chat-header">
        <h3>{chat.title}</h3>
        <div className="header-actions">
          <button className="new-chat-btn-small" onClick={() => dispatch(addNewChat())}>
            +
          </button>
        </div>
      </div>
      
      <div className="chat-messages">
        {chat.messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.role}`}
          >
            <div className="message-header">
              <span className="message-role">
                {message.role === 'user' ? '你' : '助手'}
              </span>
            </div>
            <div className="message-content">{message.content}</div>
            <div className="message-actions">
              {/* 复制按钮始终在最前面 */}
              <button
                className="copy-message-btn"
                onClick={() => {
                  navigator.clipboard.writeText(message.content)
                  // 可以添加一个复制成功的提示
                }}
                title="复制消息"
              >
                📋 复制
              </button>
              
              {/* 对于助手回复，添加喜欢和不喜欢按钮 */}
              {message.role === 'assistant' && (
                <>
                  <button
                    className="like-btn"
                    onClick={() => {
                      // 可以实现喜欢功能的逻辑
                      console.log('喜欢消息:', message.id)
                    }}
                    title="喜欢"
                  >
                    👍 喜欢
                  </button>
                  <button
                    className="dislike-btn"
                    onClick={() => {
                      // 可以实现不喜欢功能的逻辑
                      console.log('不喜欢消息:', message.id)
                    }}
                    title="不喜欢"
                  >
                    👎 不喜欢
                  </button>
                </>
              )}
              
              {/* 删除按钮在最后 */}
              <button
                className="delete-message-btn"
                onClick={() => handleDeleteMessage(message.id)}
                title="删除消息"
              >
                🗑️ 删除
              </button>
            </div>
            <div className="message-tags">
              {message.useDeepSeek && (
                <div className="message-tag">深度思考</div>
              )}
              {message.useWebSearch && (
                <div className="message-tag">联网搜索</div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input-area">
        <div className="input-options">
          <button 
            className={`option-btn ${useDeepSeek ? 'active' : ''}`}
            onClick={() => setUseDeepSeek(!useDeepSeek)}
          >
            🧠 深度思考
          </button>
          <button 
            className={`option-btn ${useWebSearch ? 'active' : ''}`}
            onClick={() => setUseWebSearch(!useWebSearch)}
          >
            🔍 联网搜索
          </button>
        </div>
        <div className="input-wrapper">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入你的问题..."
            rows={1}
          />
          <button 
            className="send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            发送
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatWindow