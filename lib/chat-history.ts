export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: number
  updatedAt: number
}

const STORAGE_KEY = 'fir_chat_history'
const CURRENT_CHAT_KEY = 'fir_current_chat'

// Generate unique ID
function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

// Get all chat sessions
export function getAllChatSessions(): ChatSession[] {
  if (typeof window === 'undefined') return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

// Get current chat session
export function getCurrentChatSession(): ChatSession | null {
  if (typeof window === 'undefined') return null

  try {
    const chatId = localStorage.getItem(CURRENT_CHAT_KEY)
    if (!chatId) return null

    const sessions = getAllChatSessions()
    return sessions.find((s) => s.id === chatId) || null
  } catch {
    return null
  }
}

// Create new chat session
export function createNewChatSession(title?: string): ChatSession {
  const session: ChatSession = {
    id: generateId(),
    title: title || `Chat ${new Date().toLocaleDateString()}`,
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }

  const sessions = getAllChatSessions()
  sessions.unshift(session)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
  localStorage.setItem(CURRENT_CHAT_KEY, session.id)

  return session
}

// Add message to current chat
export function addMessageToChat(message: Omit<ChatMessage, 'id' | 'timestamp'>): ChatMessage {
  if (typeof window === 'undefined') return { ...message, id: '', timestamp: 0 }

  const currentChat = getCurrentChatSession()
  if (!currentChat) {
    throw new Error('No active chat session')
  }

  const newMessage: ChatMessage = {
    ...message,
    id: generateId(),
    timestamp: Date.now(),
  }

  const sessions = getAllChatSessions()
  const chatIndex = sessions.findIndex((s) => s.id === currentChat.id)

  if (chatIndex !== -1) {
    sessions[chatIndex].messages.push(newMessage)
    sessions[chatIndex].updatedAt = Date.now()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
  }

  return newMessage
}

// Update chat title
export function updateChatTitle(chatId: string, newTitle: string): void {
  if (typeof window === 'undefined') return

  const sessions = getAllChatSessions()
  const chat = sessions.find((s) => s.id === chatId)

  if (chat) {
    chat.title = newTitle
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
  }
}

// Delete chat session
export function deleteChatSession(chatId: string): void {
  if (typeof window === 'undefined') return

  let sessions = getAllChatSessions()
  sessions = sessions.filter((s) => s.id !== chatId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))

  // If deleted chat was current, select the first one
  const currentChatId = localStorage.getItem(CURRENT_CHAT_KEY)
  if (currentChatId === chatId) {
    if (sessions.length > 0) {
      localStorage.setItem(CURRENT_CHAT_KEY, sessions[0].id)
    } else {
      localStorage.removeItem(CURRENT_CHAT_KEY)
    }
  }
}

// Set current chat
export function setCurrentChat(chatId: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(CURRENT_CHAT_KEY, chatId)
}

// Clear all chat history
export function clearAllChatHistory(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(CURRENT_CHAT_KEY)
}
