import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const navigate = useNavigate()

  // 应用启动时，直接导航到聊天页面
  useEffect(() => {
    navigate('/chat')
  }, [navigate])

  return (
    <div className="app-loading">
      <div className="loading-content">
        <h1>DeepSeek UI</h1>
        <p>正在加载...</p>
      </div>
    </div>
  )
}

export default App
