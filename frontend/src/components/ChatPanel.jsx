import { useState, useRef, useEffect } from 'react'
import { sendMessage } from '../services/api'

const ChatPanel = ({ csvPath }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const threadId = useRef(`thread-${Date.now()}`)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading || !csvPath) return

    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const data = await sendMessage(input, threadId.current, csvPath)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        chart: data.chart_base64
      }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Error al conectar con el servidor.'
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!csvPath) {
    return (
      <div className="empty-state">
        <h2>Sube un CSV para empezar</h2>
        <p>El agente analizará tus datos y generará gráficas automáticamente</p>
      </div>
    )
  }

  return (
    <>
      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="empty-state">
            <h2>¡Listo para analizar!</h2>
            <p>Pregúntame sobre tus datos</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.role}`}>
            <div className="message-bubble">{msg.content}</div>
            {msg.chart && (
              <div className="message-chart">
                <img
                  src={`data:image/png;base64,${msg.chart}`}
                  alt="Gráfica generada"
                />
              </div>
            )}
          </div>
        ))}
        {loading && <div className="thinking">Analizando datos...</div>}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ej: ¿Cuál fue el mes con más ventas? Genera una gráfica de barras"
          disabled={loading}
          rows={2}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          Analizar
        </button>
      </div>
    </>
  )
}

export default ChatPanel