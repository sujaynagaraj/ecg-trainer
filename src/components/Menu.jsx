import { CATEGORIES, DIFFICULTIES } from '../cases/index.js'

const btn = {
  base: 'px-3 py-1 rounded-full text-sm font-medium border transition-colors',
  active: 'bg-blue-600 border-blue-600 text-white',
  inactive: 'bg-transparent border-slate-600 text-slate-400 hover:border-slate-400',
}

export default function Menu({ cases, filters, setFilters, filteredCases, onStartQuiz, onReview }) {
  const categoryOptions = ['All', ...CATEGORIES]
  const difficultyOptions = ['All', ...DIFFICULTIES]

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>ECG Trainer</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>12-lead ECG interpretation flashcards</p>

      <section style={{ marginBottom: '1.5rem' }}>
        <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', display: 'block', marginBottom: '0.5rem' }}>Category</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categoryOptions.map(cat => (
            <button
              key={cat}
              onClick={() => setFilters(f => ({ ...f, category: cat }))}
              style={{
                padding: '0.25rem 0.75rem',
                borderRadius: 9999,
                fontSize: '0.875rem',
                fontWeight: 500,
                border: '1px solid',
                background: filters.category === cat ? '#2563eb' : 'transparent',
                borderColor: filters.category === cat ? '#2563eb' : '#475569',
                color: filters.category === cat ? '#fff' : '#94a3b8',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#64748b', display: 'block', marginBottom: '0.5rem' }}>Difficulty</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {difficultyOptions.map(diff => (
            <button
              key={diff}
              onClick={() => setFilters(f => ({ ...f, difficulty: diff }))}
              style={{
                padding: '0.25rem 0.75rem',
                borderRadius: 9999,
                fontSize: '0.875rem',
                fontWeight: 500,
                border: '1px solid',
                background: filters.difficulty === diff ? '#2563eb' : 'transparent',
                borderColor: filters.difficulty === diff ? '#2563eb' : '#475569',
                color: filters.difficulty === diff ? '#fff' : '#94a3b8',
                cursor: 'pointer',
              }}
            >
              {diff}
            </button>
          ))}
        </div>
      </section>

      <p style={{ color: '#64748b', marginBottom: '1rem', fontSize: '0.875rem' }}>
        {filteredCases.length} case{filteredCases.length !== 1 ? 's' : ''} selected
      </p>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button
          onClick={onStartQuiz}
          disabled={filteredCases.length === 0}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '1rem',
            background: filteredCases.length === 0 ? '#1e293b' : '#2563eb',
            color: filteredCases.length === 0 ? '#475569' : '#fff',
            border: 'none',
            cursor: filteredCases.length === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Start Quiz
        </button>
        <button
          onClick={onReview}
          style={{
            flex: 1,
            padding: '0.75rem',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '1rem',
            background: 'transparent',
            color: '#94a3b8',
            border: '1px solid #334155',
            cursor: 'pointer',
          }}
        >
          Browse All
        </button>
      </div>
    </div>
  )
}
