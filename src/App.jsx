import { useState, useCallback } from 'react'
import { cases, CATEGORIES, DIFFICULTIES } from './cases/index.js'
import Menu from './components/Menu.jsx'
import Quiz from './components/Quiz.jsx'
import Results from './components/Results.jsx'
import Review from './components/Review.jsx'

// screen: 'menu' | 'quiz' | 'results' | 'review'
export default function App() {
  const [screen, setScreen] = useState('menu')
  const [filters, setFilters] = useState({ category: 'All', difficulty: 'All' })
  const [queue, setQueue] = useState([])
  const [scores, setScores] = useState({}) // id -> 'correct' | 'incorrect' | 'skip'
  const [reviewCase, setReviewCase] = useState(null)

  const filteredCases = cases.filter(c => {
    if (filters.category !== 'All' && c.category !== filters.category) return false
    if (filters.difficulty !== 'All' && c.difficulty !== filters.difficulty) return false
    return true
  })

  const startQuiz = useCallback((caseList) => {
    const shuffled = [...caseList].sort(() => Math.random() - 0.5)
    setQueue(shuffled)
    setScores({})
    setScreen('quiz')
  }, [])

  const handleScore = useCallback((id, result) => {
    setScores(prev => ({ ...prev, [id]: result }))
  }, [])

  const openReview = useCallback((c) => {
    setReviewCase(c)
    setScreen('review')
  }, [])

  if (screen === 'menu') {
    return (
      <Menu
        cases={cases}
        filters={filters}
        setFilters={setFilters}
        filteredCases={filteredCases}
        onStartQuiz={() => startQuiz(filteredCases)}
        onReview={() => setScreen('review')}
      />
    )
  }

  if (screen === 'quiz') {
    return (
      <Quiz
        queue={queue}
        scores={scores}
        onScore={handleScore}
        onFinish={() => setScreen('results')}
        onMenu={() => setScreen('menu')}
      />
    )
  }

  if (screen === 'results') {
    return (
      <Results
        cases={cases}
        scores={scores}
        onRetryMissed={() => {
          const missed = cases.filter(c => scores[c.id] !== 'correct')
          startQuiz(missed)
        }}
        onMenu={() => setScreen('menu')}
        onReview={openReview}
      />
    )
  }

  if (screen === 'review') {
    return (
      <Review
        cases={cases}
        initial={reviewCase}
        onBack={() => {
          setReviewCase(null)
          setScreen('menu')
        }}
      />
    )
  }
}
