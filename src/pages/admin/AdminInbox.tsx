import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { collection, getDocs, deleteDoc, doc, orderBy, query } from 'firebase/firestore'
import { db } from '../../firebase'
import './Admin.css'

type Message = {
  id: string
  name: string
  email: string
  message: string
  timestamp: { seconds: number } | null
}

export default function AdminInbox() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem('admin_auth') !== 'true') {
      navigate('/admin/login')
      return
    }
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    setLoading(true)
    try {
      const q = query(collection(db, 'messages'), orderBy('timestamp', 'desc'))
      const snapshot = await getDocs(q)
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Message))
      setMessages(data)
    } catch (err) {
      console.error('Failed to fetch messages:', err)
    }
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return
    try {
      await deleteDoc(doc(db, 'messages', id))
      setMessages((prev) => prev.filter((m) => m.id !== id))
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth')
    navigate('/admin/login')
  }

  return (
    <div className="admin-inbox">
      <div className="admin-header">
        <h1>Inbox</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      {loading ? (
        <p className="admin-state">Loading messages...</p>
      ) : messages.length === 0 ? (
        <p className="admin-state">No messages yet.</p>
      ) : (
        <div className="message-list">
          {messages.map((msg) => (
            <div className="message-card" key={msg.id}>
              <div className="message-meta">
                <span className="message-name">{msg.name}</span>
                <span className="message-email">{msg.email}</span>
                {msg.timestamp && (
                  <span className="message-date">
                    {new Date(msg.timestamp.seconds * 1000).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                )}
              </div>
              <p className="message-body">{msg.message}</p>
              <button className="delete-btn" onClick={() => handleDelete(msg.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
