import { useState } from 'react'
import ECGImage from './ECGImage.jsx'

export default function Quiz({ queue, scores, onScore, onFinish, onMenu }) {
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [revealed, setRevealed] = useState(false)

  const current = queue[index]
  const progress = index / queue.length
  const remaining = queue.length - index

  if (!current) {
    onFinish()
    return null
  }

  const reveal = () => setRevealed(true)

  const grade = (result) => {
    onScore(current.id, result)
    setRevealed(false)
    setInput('')
    if (index + 1 >= queue.length) {
      onFinish()
    } else {
      setIndex(i => i + 1)
    }
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '1.5rem 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <button onClick={onMenu} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '0.875rem', cursor: 'pointer' }}>
          ← Menu
        </button>
        <span style={{ color: '#64748b', fontSize: '0.875rem' }}>
          {index + 1} / {queue.length}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: '#1e293b', borderRadius: 2, marginBottom: '1.5rem' }}>
        <div style={{ height: '100%', width: `${progress * 100}%`, background: '#2563eb', borderRadius: 2, transition: 'width 0.3s' }} />
      </div>

      {/* Badges */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: 9999, background: '#1e293b', color: '#94a3b8' }}>
          {current.category}
        </span>
        <span style={{
          fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: 9999,
          background: current.difficulty === 'Hard' ? '#450a0a' : current.difficulty === 'Medium' ? '#2d1a00' : '#0a2d0a',
          color: current.difficulty === 'Hard' ? '#fca5a5' : current.difficulty === 'Medium' ? '#fcd34d' : '#86efac',
        }}>
          {current.difficulty}
        </span>
      </div>

      {/* ECG */}
      <ECGImage imageUrl={current.imageUrl} diagnosis={current.diagnosis} />

      {/* Input */}
      {!revealed && (
        <div style={{ marginTop: '1.25rem' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="What's your interpretation? Rate, rhythm, axis, intervals, ST changes..."
            rows={3}
            style={{
              width: '100%', background: '#1e293b', border: '1px solid #334155',
              borderRadius: 8, padding: '0.75rem', color: '#e2e8f0',
              fontSize: '0.9rem', resize: 'vertical', fontFamily: 'inherit',
            }}
          />
          <button
            onClick={reveal}
            style={{
              marginTop: '0.75rem', width: '100%', padding: '0.75rem',
              background: '#2563eb', color: '#fff', border: 'none',
              borderRadius: 8, fontWeight: 600, fontSize: '1rem', cursor: 'pointer',
            }}
          >
            Reveal Answer
          </button>
        </div>
      )}

      {/* Answer */}
      {revealed && (
        <div style={{ marginTop: '1.25rem' }}>
          <div style={{ background: '#0f2d0f', border: '1px solid #166534', borderRadius: 8, padding: '1rem', marginBottom: '1rem' }}>
            <p style={{ fontWeight: 700, fontSize: '1.1rem', color: '#4ade80', marginBottom: '0.75rem' }}>
              {current.diagnosis}
            </p>
            <ul style={{ paddingLeft: '1.25rem', color: '#86efac', fontSize: '0.875rem', lineHeight: 1.7 }}>
              {current.findings.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>

          <div style={{ background: '#1a1200', border: '1px solid #854d0e', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#92400e', marginBottom: '0.25rem' }}>Pearl</p>
            <p style={{ color: '#fde68a', fontSize: '0.875rem', lineHeight: 1.6 }}>{current.pearl}</p>
          </div>

          {input.trim() && (
            <div style={{ background: '#1e293b', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem' }}>
              <p style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.25rem' }}>Your answer</p>
              <p style={{ color: '#94a3b8', fontSize: '0.875rem', lineHeight: 1.5 }}>{input}</p>
            </div>
          )}

          <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem', textAlign: 'center' }}>How did you do?</p>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button onClick={() => grade('incorrect')} style={gradeBtn('#450a0a', '#fca5a5')}>Missed it</button>
            <button onClick={() => grade('partial')} style={gradeBtn('#2d1a00', '#fcd34d')}>Partial</button>
            <button onClick={() => grade('correct')} style={gradeBtn('#0a2d0a', '#4ade80')}>Got it</button>
          </div>
        </div>
      )}
    </div>
  )
}

function gradeBtn(bg, color) {
  return {
    flex: 1, padding: '0.7rem', borderRadius: 8, fontWeight: 600,
    fontSize: '0.9rem', background: bg, color, border: 'none', cursor: 'pointer',
  }
}
