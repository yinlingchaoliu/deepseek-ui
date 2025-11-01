import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { 
  setSelectedChat, 
  addNewChat, 
  renameChat, 
  openConfirmDialog,
  toggleSidebar
} from '../store/chatSlice'

const Sidebar = () => {
  const dispatch = useDispatch()
  const { chatHistory, selectedChat, sidebarCollapsed } = useSelector(state => state.chat)
  const [editingChatId, setEditingChatId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  return (
    <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <h2 className={sidebarCollapsed ? 'collapsed' : ''}>DeepSeek</h2>
          <button 
            className="toggle-sidebar-btn"
            onClick={() => dispatch(toggleSidebar())}
            title={sidebarCollapsed ? '展开侧边栏' : '折叠侧边栏'}
          >
            {sidebarCollapsed ? '▶' : '◀'}
          </button>
        </div>
        <button className="new-chat-btn" onClick={() => dispatch(addNewChat())}>
          + 新会话
        </button>
      </div>
      <div className="chat-list">
        {chatHistory.map(chat => (
          <div
            key={chat.id}
            className={`chat-item ${selectedChat === chat.id ? 'selected' : ''}`}
            onClick={(e) => {
              // 如果点击的是操作按钮或输入框，不触发选择
              if (!e.target.closest('.chat-actions') && !e.target.closest('.rename-input')) {
                dispatch(setSelectedChat(chat.id));
              }
            }}
          >
            <div className="chat-content">
              {!sidebarCollapsed && (
                <>  
                  {editingChatId === chat.id ? (
                    <input
                      type="text"
                      className="rename-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onBlur={() => {
                        if (editTitle.trim()) {
                          dispatch(renameChat({ chatId: chat.id, newTitle: editTitle }));
                        }
                        setEditingChatId(null);
                        setEditTitle('');
                      }}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          if (editTitle.trim()) {
                            dispatch(renameChat({ chatId: chat.id, newTitle: editTitle }));
                          }
                          setEditingChatId(null);
                          setEditTitle('');
                        } else if (e.key === 'Escape') {
                          setEditingChatId(null);
                          setEditTitle('');
                        }
                      }}
                      autoFocus
                    />
                  ) : (
                    <div className="chat-title">{chat.title}</div>
                  )}
                  <div className="chat-preview">
                    {chat.messages && chat.messages.length > 0 ? 
                      chat.messages[chat.messages.length - 1].content.substring(0, 30) + (chat.messages[chat.messages.length - 1].content.length > 30 ? '...' : '') : 
                      '无消息'}
                  </div>
                </>
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="chat-actions">
                <button 
                  className="action-btn rename-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingChatId(chat.id);
                    setEditTitle(chat.title);
                  }}
                  title="重命名"
                >
                  ✏️
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(openConfirmDialog(chat.id));
                  }}
                  title="删除"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      {!sidebarCollapsed && (
        <div className="sidebar-footer">
          <div className="settings-btn">⚙️ 设置</div>
          <div className="about-btn">ℹ️ 关于</div>
        </div>
      )}
    </div>
  )
}

export default Sidebar