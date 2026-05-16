// Renders the ECG image for a case, or a placeholder grid if no image is available yet.
export default function ECGImage({ imageUrl, diagnosis }) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={`12-lead ECG: ${diagnosis}`}
        style={{ width: '100%', borderRadius: 8, display: 'block', background: '#000' }}
      />
    )
  }

  // Placeholder — shows a labeled grid so the UI is testable without real images
  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '3 / 1',
        background: '#0a0a0a',
        border: '1px solid #1e293b',
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid lines */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="smallGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1a2a1a" strokeWidth="0.5" />
          </pattern>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill="url(#smallGrid)" />
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1e3a1e" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <span style={{ position: 'relative', color: '#334155', fontSize: '0.875rem', fontStyle: 'italic' }}>
        ECG image not yet loaded
      </span>
    </div>
  )
}
