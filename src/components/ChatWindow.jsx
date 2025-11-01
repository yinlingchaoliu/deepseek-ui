import React, { useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendMessage, addAssistantMessage, deleteMessage, addNewChat, updateChatInputContent } from '../store/chatSlice'
import InputArea from './InputArea'

const ChatWindow = ({ chat }) => {
  const dispatch = useDispatch()
  const { sidebarCollapsed } = useSelector(state => state.chat)
  const messagesEndRef = useRef(null)
  
  // 从chat对象中获取输入内容，如果不存在则使用空字符串
  const inputValue = chat?.inputContent || ''
  
  // 更新输入内容到Redux store
  const setInputValue = (content) => {
    if (chat?.id) {
      dispatch(updateChatInputContent({ chatId: chat.id, content }))
    }
  }

  useEffect(() => {
    // 自动滚动到底部，不使用平滑过渡
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' })
  }, [chat])

  const handleSend = (messageData) => {
    if (!chat) return
    
    dispatch(sendMessage({
      content: messageData.content,
      useDeepSeek: messageData.useDeepSeek,
      useWebSearch: messageData.useWebSearch
    }))
    
    // 模拟助手回复
    setTimeout(() => {
      dispatch(addAssistantMessage({
        chatId: chat.id,
        useDeepSeek: messageData.useDeepSeek,
        useWebSearch: messageData.useWebSearch
      }))
    }, 1000)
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
      
      <InputArea 
        onSend={handleSend}
        inputValue={inputValue}
        setInputValue={setInputValue}
      />
    </div>
  )
}

export default ChatWindow