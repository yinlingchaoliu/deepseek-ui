import { useDispatch, useSelector } from 'react-redux'
import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/ChatWindow'
import ConfirmDialog from '../components/ConfirmDialog'
import { 
  closeConfirmDialog, 
  deleteChat 
} from '../store/chatSlice'
import '../App.css'

function ChatPage() {
  const dispatch = useDispatch()
  const {
    chatHistory,
    selectedChat,
    confirmDialog
  } = useSelector(state => state.chat)

  const selectedChatData = chatHistory.find(chat => chat.id === selectedChat)

  // 确认删除会话
  const handleConfirmDelete = () => {
    if (confirmDialog?.chatId) {
      dispatch(deleteChat(confirmDialog.chatId))
      dispatch(closeConfirmDialog())
    }
  }

  // 取消删除
  const handleCancelDelete = () => {
    dispatch(closeConfirmDialog())
  }

  return (
    <div className="app">
      <Sidebar />
      <ChatWindow chat={selectedChatData} />
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="永久删除对话"
        message="删除后，该对话将不可恢复。确认删除吗？"
      />
    </div>
  )
}

export default ChatPage