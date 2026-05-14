import { useState } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import emailjs from '@emailjs/browser'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import './Page.css'

type FormData = {
  name: string
  email: string
  message: string
}

type StatusType = 'idle' | 'success' | 'error'

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [status, setStatus] = useState<string>('')
  const [statusType, setStatusType] = useState<StatusType>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const validate = (): string => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'Please fill in all fields.'
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return 'Invalid email format.'
    }
    return ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const error = validate()
    if (error) {
      setStatus(error)
      setStatusType('error')
      return
    }
    setLoading(true)
    setStatus('')
    setStatusType('idle')
    try {
      const response = await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE_ID,
        import.meta.env.VITE_EMAIL_TEMPLATE_ID,
        { from_name: formData.name, from_email: formData.email, message: formData.message },
        import.meta.env.VITE_EMAIL_PUBLIC_KEY
      )
      console.log('SUCCESS:', response)
      try {
        await addDoc(collection(db, 'messages'), {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          timestamp: serverTimestamp(),
        })
      } catch (firestoreErr) {
        console.error('Firestore save failed:', firestoreErr)
      }
      setStatus('Message sent successfully!')
      setStatusType('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      console.error('ERROR:', err)
      setStatus('Failed to send message. Please try again.')
      setStatusType('error')
    }
    setLoading(false)
  }

  return (
    <section className="page">
      <div className="page-content">
        <span className="page-tag">Contact</span>
        <h2 className="page-title">
          Let's work<br />
          <span className="accent">together.</span>
        </h2>
        <p className="page-text">
          Have a project in mind or just want to say hi? Drop me a message and I'll get back to you
          as soon as possible.
        </p>

        <Form onSubmit={handleSubmit} noValidate style={{ maxWidth: '520px' }}>
          <Form.Group className="mb-3">
            <Form.Label className="text-uppercase fw-semibold small text-secondary ls-wide">
              Your Name
            </Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="text-uppercase fw-semibold small text-secondary">
              Your Email
            </Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="text-uppercase fw-semibold small text-secondary">
              Your Message
            </Form.Label>
            <Form.Control
              as="textarea"
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              value={formData.message}
              onChange={handleChange}
            />
          </Form.Group>

          <Button
            type="submit"
            variant="warning"
            className="rounded-pill fw-bold px-4 text-dark"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send Message'}
          </Button>

          {status && (
            <Alert
              variant={statusType === 'success' ? 'success' : 'danger'}
              className="mt-3 mb-0"
            >
              {status}
            </Alert>
          )}
        </Form>
      </div>
    </section>
  )
}
