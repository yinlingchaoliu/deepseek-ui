import React, { useState, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { sendMessage, addAssistantMessage, deleteMessage, addNewChat } from '../store/chatSlice'

const ChatWindow = ({ chat }) => {
  const dispatch = useDispatch()
  const { sidebarCollapsed } = useSelector(state => state.chat)
  const [inputValue, setInputValue] = useState('')
  const [useDeepSeek, setUseDeepSeek] = useState(true) // 默认激活深度思考
  const [useWebSearch, setUseWebSearch] = useState(true) // 默认激活联网搜索
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)
  
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      // 重置高度以获取正确的scrollHeight
      textareaRef.current.style.height = 'auto';
      // 设置最大高度为500px（与CSS保持一致）
      const maxHeight = 500;
      const scrollHeight = textareaRef.current.scrollHeight;
      
      // 根据内容是否存在调整最小高度
      let minHeight;
      if (inputValue.trim() === '') {
        // 没有输入内容时，使用较小的高度
        minHeight = 32;
      } else {
        // 有输入内容时，使用更适合阅读的高度
        minHeight = Math.min(scrollHeight, 40);
      }
      
      // 根据内容高度调整，但不超过最大高度
      const targetHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
      textareaRef.current.style.height = `${targetHeight}px`;
      
      // 移除JS设置的overflow，让CSS的overflow-y:auto生效
      textareaRef.current.style.overflowY = '';
    }
  };

  useEffect(() => {
    // 自动滚动到底部，不使用平滑过渡
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' })
  }, [chat])

  const handleSend = () => {
    if (!inputValue.trim() || !chat) return
    
    dispatch(sendMessage({
      content: inputValue.trim(),
      useDeepSeek,
      useWebSearch
    }))
    
    setInputValue('')
    // 保持选项为激活状态，不重置
    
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
        <div className="input-wrapper">
          <div className="input-content">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                adjustTextareaHeight();
              }}
              onInput={adjustTextareaHeight}
              onKeyDown={handleKeyDown}
              placeholder="给 DeepSeek 发送消息"
              rows={1}
            />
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
          </div>
          <button 
            className="send-btn"
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatWindow