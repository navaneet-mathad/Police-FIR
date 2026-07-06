// Simple session-based auth utilities
// In production, use a proper auth solution like NextAuth.js or Better Auth

export interface User {
  id: string
  email: string
  name: string
  designation: string
}

export interface Session {
  user: User
  token: string
  expiresAt: number
}

// Demo credentials - in production, validate against a real database
const DEMO_USERS = [
  {
    id: '1',
    email: 'officer@bengaluru.police.gov.in',
    password: 'police123',
    name: 'Inspector Sharma',
    designation: 'Inspector General',
  },
  {
    id: '2',
    email: 'constable@bengaluru.police.gov.in',
    password: 'police123',
    name: 'Constable Kumar',
    designation: 'Police Constable',
  },
  {
    id: '3',
    email: 'admin@bengaluru.police.gov.in',
    password: 'police123',
    name: 'Admin User',
    designation: 'System Administrator',
  },
]

// Generate a simple token
function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

// Login function
export async function login(
  email: string,
  password: string
): Promise<{ success: boolean; session?: Session; error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const user = DEMO_USERS.find((u) => u.email === email && u.password === password)

  if (!user) {
    return {
      success: false,
      error: 'Invalid email or password',
    }
  }

  const token = generateToken()
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days

  const session: Session = {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      designation: user.designation,
    },
    token,
    expiresAt,
  }

  return {
    success: true,
    session,
  }
}

// Get session from storage
export function getSessionFromStorage(): Session | null {
  if (typeof window === 'undefined') return null

  try {
    const sessionStr = localStorage.getItem('fir_session')
    if (!sessionStr) return null

    const session: Session = JSON.parse(sessionStr)

    // Check if session is expired
    if (session.expiresAt < Date.now()) {
      localStorage.removeItem('fir_session')
      return null
    }

    return session
  } catch {
    return null
  }
}

// Save session to storage
export function saveSessionToStorage(session: Session): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('fir_session', JSON.stringify(session))
}

// Clear session
export function clearSession(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('fir_session')
  localStorage.removeItem('chat_history')
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getSessionFromStorage() !== null
}
