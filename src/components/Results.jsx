export default function Results({ cases, scores, onRetryMissed, onMenu, onReview }) {
  const graded = cases.filter(c => scores[c.id])
  const correct = graded.filter(c => scores[c.id] === 'correct')
  const partial = graded.filter(c => scores[c.id] === 'partial')
  const missed = graded.filter(c => scores[c.id] === 'incorrect')
  const pct = graded.length ? Math.round((correct.length / graded.length) * 100) : 0

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Results</h2>
      <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>{graded.length} cases reviewed</p>

      {/* Score ring */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: '3rem', fontWeight: 800, color: pct >= 80 ? '#4ade80' : pct >= 60 ? '#fcd34d' : '#f87171' }}>
          {pct}%
        </div>
        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>
          {correct.length} correct · {partial.length} partial · {missed.length} missed
        </p>
      </div>

      {/* Missed list */}
      {missed.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', marginBottom: '0.75rem' }}>Missed</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {missed.map(c => (
              <button
                key={c.id}
                onClick={() => onReview(c)}
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: '#450a0a', border: '1px solid #7f1d1d', borderRadius: 8,
                  padding: '0.75rem 1rem', color: '#fca5a5', cursor: 'pointer', textAlign: 'left',
                }}
              >
                <span style={{ fontWeight: 600 }}>{c.diagnosis}</span>
                <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>Review →</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        {missed.length > 0 && (
          <button
            onClick={onRetryMissed}
            style={{ flex: 1, padding: '0.75rem', borderRadius: 8, fontWeight: 600, background: '#2563eb', color: '#fff', border: 'none', cursor: 'pointer' }}
          >
            Retry Missed ({missed.length})
          </button>
        )}
        <button
          onClick={onMenu}
          style={{ flex: 1, padding: '0.75rem', borderRadius: 8, fontWeight: 600, background: 'transparent', color: '#94a3b8', border: '1px solid #334155', cursor: 'pointer' }}
        >
          Main Menu
        </button>
      </div>
    </div>
  )
}
