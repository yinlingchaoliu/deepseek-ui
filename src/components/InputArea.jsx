import React, { useState, useRef, useEffect } from 'react';

const InputArea = ({ onSend, inputValue, setInputValue }) => {
  const [useDeepSeek, setUseDeepSeek] = useState(true); // 默认激活深度思考
  const [useWebSearch, setUseWebSearch] = useState(true); // 默认激活联网搜索
  const textareaRef = useRef(null);
  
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