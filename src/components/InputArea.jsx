import React, { useState, useRef, useEffect } from 'react';

const InputArea = ({ onSend, inputValue, setInputValue }) => {
  const [useDeepSeek, setUseDeepSeek] = useState(true); // 默认激活深度思考
  const [useWebSearch, setUseWebSearch] = useState(true); // 默认激活联网搜索
  const textareaRef = useRef(null);
  
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      // 获取父元素和输入区域的引用
      const inputWrapper = textareaRef.current.closest('.input-wrapper');
      const chatInputArea = textareaRef.current.closest('.chat-input-area');
      
      // 重置高度以获取正确的scrollHeight
      textareaRef.current.style.height = 'auto';
      
      // 设置最大高度为420px（考虑到其他元素的高度）
      const maxHeight = 420;
      const scrollHeight = textareaRef.current.scrollHeight;
      
      // 根据内容是否存在调整最小高度
      const minHeight = inputValue.trim() === '' ? 32 : 40;
      
      // 根据内容高度调整，但不超过最大高度
      const targetHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
      textareaRef.current.style.height = `${targetHeight}px`;
      
      // 调整输入包装器和输入区域的高度
      if (inputWrapper && chatInputArea) {
        // 计算所需的包装器高度（包括按钮和选项）
        const wrapperHeight = Math.max(targetHeight + 40, 80); // 加上额外空间用于按钮和选项
        inputWrapper.style.height = `${wrapperHeight}px`;
        
        // 调整整个输入区域的高度
        const inputAreaHeight = wrapperHeight + 40; // 加上padding
        chatInputArea.style.height = `${Math.min(inputAreaHeight, 500)}px`;
      }
      
      // 如果内容超过最大高度，启用滚动条
      if (scrollHeight > maxHeight) {
        textareaRef.current.style.overflowY = 'auto';
      } else {
        textareaRef.current.style.overflowY = 'hidden';
      }
    }
  };

  // 组件挂载时调整高度
  useEffect(() => {
    adjustTextareaHeight();
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    onSend({
      content: inputValue.trim(),
      useDeepSeek,
      useWebSearch
    });
    
    setInputValue('');
    // 发送消息后显式重置输入区域高度
    setTimeout(() => {
      if (textareaRef.current) {
        // 获取父元素引用
        const inputWrapper = textareaRef.current.closest('.input-wrapper');
        const chatInputArea = textareaRef.current.closest('.chat-input-area');
        
        // 重置textarea高度
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = '40px'; // 设置回默认高度
        textareaRef.current.style.overflowY = 'hidden';
        
        // 重置包装器和输入区域高度
        if (inputWrapper) {
          inputWrapper.style.height = '80px'; // 重置为默认高度
        }
        if (chatInputArea) {
          chatInputArea.style.height = '200px'; // 重置为默认高度
        }
      }
    }, 0);
    // 保持选项为激活状态，不重置
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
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
  );
};

export default InputArea;