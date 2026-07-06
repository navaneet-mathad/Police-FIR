'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  MessageCircle,
  Plus,
  Trash2,
  Menu,
  X,
  LogOut,
  Settings,
  FileText,
  Search,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MessageList } from '@/components/chat/message-list'
import { ChatInput } from '@/components/chat/chat-input'
import { ChatMessage, ChatSession, createNewChatSession, getCurrentChatSession, addMessageToChat, getAllChatSessions, setCurrentChat, deleteChatSession } from '@/lib/chat-history'
import { getSessionFromStorage, clearSession } from '@/lib/auth'

export default function DashboardPage() {
  const router = useRouter()
  const [currentChat, setCurrentChatState] = useState<ChatSession | null>(null)
  const [allChats, setAllChats] = useState<ChatSession[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userSession, setUserSession] = useState<any>(null)

  // Initialize chat and check auth
  useEffect(() => {
    const session = getSessionFromStorage()
    if (!session) {
      router.push('/login')
      return
    }

    setUserSession(session)

    // Load or create chat
    let chat = getCurrentChatSession()
    if (!chat) {
      chat = createNewChatSession()
    }

    setCurrentChatState(chat)
    setMessages(chat.messages)
    setAllChats(getAllChatSessions())
  }, [router])

  const handleSendMessage = async (userMessage: string) => {
    if (!currentChat) return

    // Add user message
    const userMsg = addMessageToChat({
      role: 'user',
      content: userMessage,
    })

    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    try {
      // Get current messages for API
      const allMessages = [...messages, userMsg]

      // Call chat API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: allMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      const assistantMessage = addMessageToChat({
        role: 'assistant',
        content: data.content,
      })

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = addMessageToChat({
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
      })
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewChat = () => {
    const newChat = createNewChatSession()
    setCurrentChatState(newChat)
    setMessages([])
    setAllChats(getAllChatSessions())
  }

  const handleSelectChat = (chatId: string) => {
    setCurrentChat(chatId)
    const chat = getAllChatSessions().find((c) => c.id === chatId)
    if (chat) {
      setCurrentChatState(chat)
      setMessages(chat.messages)
    }
  }

  const handleDeleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    deleteChatSession(chatId)
    setAllChats(getAllChatSessions())

    if (currentChat?.id === chatId) {
      handleNewChat()
    }
  }

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  if (!userSession) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } border-r border-border bg-card transition-all duration-300 overflow-hidden flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <Button onClick={handleNewChat} className="w-full bg-primary hover:bg-primary/90 justify-start">
            <Plus className="w-4 h-4 mr-2" />
            New Chat
          </Button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase px-2 mb-3">
              Chat History
            </h3>
            {allChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => handleSelectChat(chat.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between group ${
                  currentChat?.id === chat.id
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-muted text-foreground'
                }`}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate text-xs">{chat.title}</span>
                </div>
                <button
                  onClick={(e) => handleDeleteChat(chat.id, e)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                >
                  <Trash2 className="w-3 h-3 text-destructive" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="p-4 border-t border-border space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground uppercase px-2 mb-3">
            Quick Links
          </h3>
          <Button 
            variant="outline" 
            className="w-full justify-start text-xs"
            onClick={() => router.push('/firs')}
          >
            <FileText className="w-4 h-4 mr-2" />
            FIR Cases
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-xs"
            onClick={() => router.push('/search')}
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-xs"
            onClick={() => router.push('/settings')}
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-border">
          <div className="mb-3 text-xs">
            <p className="font-semibold text-foreground truncate">{userSession.user.name}</p>
            <p className="text-muted-foreground truncate">{userSession.user.designation}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full justify-start text-xs"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-border bg-card p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <h1 className="text-lg font-bold text-foreground">FIR Assistant</h1>
          </div>
          <MessageCircle className="w-6 h-6 text-primary" />
        </div>

        {/* Messages Area */}
        <MessageList messages={messages} isLoading={isLoading} />

        {/* Input Area */}
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  )
}
