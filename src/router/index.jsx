import { createBrowserRouter } from 'react-router-dom'
import ChatPage from '../pages/ChatPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <ChatPage />,
  },
  // 可以在这里添加更多路由
  {
    path: '/chat',
    element: <ChatPage />,
  }
])

export default router