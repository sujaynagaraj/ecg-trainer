import { useState } from 'react'
import ECGImage from './ECGImage.jsx'

export default function Review({ cases, initial, onBack }) {
  const [index, setIndex] = useState(initial ? cases.findIndex(c => c.id === initial.id) : 0)
  const current = cases[index]

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '1.5rem 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '0.875rem', cursor: 'pointer' }}>
          ← Back
        </button>
        <span style={{ color: '#64748b', fontSize: '0.875rem' }}>{index + 1} / {cases.length}</span>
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

      <ECGImage imageUrl={current.imageUrl} diagnosis={current.diagnosis} />

      <div style={{ marginTop: '1.25rem', background: '#0f2d0f', border: '1px solid #166534', borderRadius: 8, padding: '1rem', marginBottom: '1rem' }}>
        <p style={{ fontWeight: 700, fontSize: '1.1rem', color: '#4ade80', marginBottom: '0.75rem' }}>{current.diagnosis}</p>
        <ul style={{ paddingLeft: '1.25rem', color: '#86efac', fontSize: '0.875rem', lineHeight: 1.7 }}>
          {current.findings.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </div>

      <div style={{ background: '#1a1200', border: '1px solid #854d0e', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#92400e', marginBottom: '0.25rem' }}>Pearl</p>
        <p style={{ color: '#fde68a', fontSize: '0.875rem', lineHeight: 1.6 }}>{current.pearl}</p>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button
          onClick={() => setIndex(i => Math.max(0, i - 1))}
          disabled={index === 0}
          style={{ flex: 1, padding: '0.7rem', borderRadius: 8, fontWeight: 600, background: 'transparent', color: index === 0 ? '#334155' : '#94a3b8', border: '1px solid #334155', cursor: index === 0 ? 'not-allowed' : 'pointer' }}
        >
          ← Prev
        </button>
        <button
          onClick={() => setIndex(i => Math.min(cases.length - 1, i + 1))}
          disabled={index === cases.length - 1}
          style={{ flex: 1, padding: '0.7rem', borderRadius: 8, fontWeight: 600, background: 'transparent', color: index === cases.length - 1 ? '#334155' : '#94a3b8', border: '1px solid #334155', cursor: index === cases.length - 1 ? 'not-allowed' : 'pointer' }}
        >
          Next →
        </button>
      </div>
    </div>
  )
}
