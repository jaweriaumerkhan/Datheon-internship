import { useState, useEffect, useRef } from 'react'
import { Robot } from './Art'
import { TODAY, off, isOd } from '../utils'

// If you deploy your own backend (see api/chat.js), set VITE_AI_URL=/api/chat in a .env file.
// Without it, the app calls the Anthropic API directly (this only works inside Claude's preview).
const AI_URL = import.meta.env.VITE_AI_URL

export default function AIAssistant({ tasks }) {
  const [chat, setChat] = useState([])
  const [v, setV] = useState('')
  const [busy, setBusy] = useState(false)
  const [online, setOnline] = useState(null)
  const hist = useRef([])
  const box = useRef()
  const od = tasks.filter(isOd).length
  const soon = tasks.filter(t => !t.done && t.due >= TODAY && t.due <= off(3)).length

  useEffect(() => { box.current && (box.current.scrollTop = 1e9) }, [chat])

  const system = () =>
    "You are a friendly, knowledgeable assistant inside a to-do app. You can answer ANY question the user asks " +
    "(maths, science, coding, writing, study help, general knowledge) and also help with their tasks. " +
    "If the user asks you to write an answer, essay or explanation, write it fully and correctly. " +
    "Write in plain text only: no markdown, no LaTeX. Write formulas like e^(ix) = cos(x) + i*sin(x). " +
    "Use short paragraphs and simple numbered lines when helpful.\n\n" +
    `Today's date: ${TODAY}\nThe user's tasks (use them only when relevant):\n` +
    tasks.map(t => `- ${t.title} | ${t.cat} | due ${t.due} | ${t.pri} | ${t.done ? 'done' : isOd(t) ? 'OVERDUE' : 'active'}${t.notes ? ' | notes: ' + t.notes : ''}`).join('\n')

  // Used only when the AI cannot be reached. It can plan or list overdue tasks, nothing else.
  const offline = q => {
    const w = { High: 0, Medium: 1, Low: 2 }
    const open = tasks.filter(t => !t.done)
    if (/overdue|late/i.test(q)) {
      const o = tasks.filter(isOd)
      return o.length ? 'Overdue tasks:\n' + o.map(t => '• ' + t.title).join('\n') : 'Nothing is overdue 👏'
    }
    if (/plan|today|first|schedule/i.test(q) && open.length) {
      return 'AI is offline, so here is a basic plan:\n' +
        [...open].sort((a, b) => isOd(b) - isOd(a) || a.due.localeCompare(b.due) || w[a.pri] - w[b.pri])
          .slice(0, 4).map((t, i) => `${i + 1}. ${t.title} (${isOd(t) ? 'overdue, ' : ''}${t.pri}) - 25 min focus`).join('\n') +
        '\nTake a 5 minute break between blocks.'
    }
    return "⚠ The AI is not connected right now, so I can't answer that question. " +
      'I can still list overdue tasks or make a basic plan. To enable full answers, set up the backend described in the README.'
  }

  const ask = async q => {
    if (busy) return
    setBusy(true)
    setChat(c => [...c, { r: 'me', t: q }, { r: 'bot', t: 'Thinking…' }])
    hist.current.push({ role: 'user', content: q })
    let reply
    try {
      const messages = hist.current.slice(-10)
      const res = AI_URL
        ? await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ system: system(), messages }) })
        : await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'claude-sonnet-4-6', max_tokens: 1500, system: system(), messages }) })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const data = await res.json()
      reply = (data.content || []).map(c => c.text || '').join('').trim()
      if (!reply) throw new Error('Empty reply')
      hist.current.push({ role: 'assistant', content: reply })
      setOnline(true)
    } catch (e) {
      console.warn('AI request failed:', e)
      setOnline(false)
      reply = offline(q)
      hist.current.pop() // do not keep failed question in the history
    }
    setChat(c => [...c.slice(0, -1), { r: 'bot', t: reply }])
    setBusy(false)
  }

  return (
    <div className="panel ai">
      <div className="top"><b>✨ AI Assistant<span className="beta">Beta</span>{online === false && <span className="beta" style={{ color: 'var(--bad)' }}>● offline</span>}{online === true && <span className="beta" style={{ color: 'var(--ok)' }}>● online</span>}</b></div>
      <div className="bot"><Robot /><div className="m">You have {od} task overdue and {soon} tasks due in the next 3 days. Ask me anything!</div></div>
      <div ref={box} className="chat" style={{ marginTop: 10 }}>
        {chat.map((m, i) => <div key={i} className={'m ' + (m.r == 'me' ? 'me' : '')}>{m.t}</div>)}
      </div>
      <p style={{ textAlign: 'center', fontSize: '.8rem', margin: '6px 0', color: 'var(--mu)' }}>Need help planning your day?</p>
      <button className="sug" disabled={busy} onClick={() => ask('Suggest a plan for my day based on my tasks.')}>✦ Suggest a Plan</button>
      <input value={v} placeholder="Ask me anything..." onChange={e => setV(e.target.value)}
        onKeyDown={e => { if (e.key == 'Enter' && v.trim() && !busy) { ask(v.trim()); setV('') } }} />
    </div>
  )
}
