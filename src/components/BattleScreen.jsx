import { useState, useEffect } from 'react'
import { mathQuestions } from '../data/mathQuestions'
import { englishQuestions } from '../data/englishQuestions'

const ENEMIES = {
  math: ['🐉', '🧌', '👹', '🤖', '🦂'],
  english: ['🦈', '🐙', '🦁', '🐺', '🦖'],
}

const ENEMY_NAMES = {
  math: ['דְּרָקוֹן', 'ענק', 'שד', 'רובוט', 'עקרב'],
  english: ['כריש', 'תמנון', 'אריה', 'זאב', 'דינוזאור'],
}

export default function BattleScreen({ world, level, hearts, score, streak, correctInBattle, feedback, onAnswer, onNextQuestion }) {
  const questions = world === 'math' ? mathQuestions[level] : englishQuestions[level]
  const [currentIdx, setCurrentIdx] = useState(0)
  const [shuffled, setShuffled] = useState([])
  const [enemyHp, setEnemyHp] = useState(100)
  const [heroAnim, setHeroAnim] = useState('')
  const [enemyAnim, setEnemyAnim] = useState('')

  const QUESTIONS_TO_WIN = 5
  const question = shuffled[currentIdx]
  const enemyEmoji = ENEMIES[world][level - 1]
  const enemyName = ENEMY_NAMES[world][level - 1]

  useEffect(() => {
    const q = [...questions].sort(() => Math.random() - 0.5)
    setShuffled(q)
    setCurrentIdx(0)
    setEnemyHp(100)
  }, [world, level])

  useEffect(() => {
    if (feedback === 'correct') {
      setEnemyHp(hp => Math.max(0, hp - 20))
      setHeroAnim('animate-bounce')
      setEnemyAnim('animate-shake')
      setTimeout(() => { setHeroAnim(''); setEnemyAnim('') }, 500)
    } else if (feedback === 'wrong') {
      setHeroAnim('animate-shake')
      setTimeout(() => setHeroAnim(''), 500)
    }
  }, [feedback])

  function handleAnswer(option) {
    if (feedback) return
    const correct = option === question.answer
    onAnswer(correct)
  }

  function handleNext() {
    const nextIdx = (currentIdx + 1) % shuffled.length
    setCurrentIdx(nextIdx)
    onNextQuestion(questions.length)
  }

  if (!question) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-950 to-slate-900 flex flex-col">
      {/* HUD */}
      <div className="flex justify-between items-center p-4 bg-black/40">
        <div className="flex gap-1">
          {[1,2,3].map(i => (
            <span key={i} className={`text-2xl ${i <= hearts ? '' : 'opacity-20'}`}>❤️</span>
          ))}
        </div>
        <div className="text-center">
          <div className="text-yellow-300 font-bold">⭐ {score}</div>
          {streak >= 3 && (
            <div className="text-orange-400 text-sm animate-bounce-in">🔥 רצף {streak}!</div>
          )}
        </div>
        <div className="text-white/70 text-sm">
          ✅ {correctInBattle}/{QUESTIONS_TO_WIN}
        </div>
      </div>

      {/* Battle Arena */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4">
        {/* Enemy */}
        <div className="text-center">
          <div className={`text-7xl ${enemyAnim} animate-float`}>{enemyEmoji}</div>
          <div className="text-white font-bold mt-1">{enemyName}</div>
          <div className="w-32 h-3 bg-gray-700 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-red-500 rounded-full transition-all duration-500"
              style={{ width: `${enemyHp}%` }}
            />
          </div>
        </div>

        {/* Passage (for reading comprehension) */}
        {question.passage && (
          <div dir="ltr" className="bg-white/10 border border-white/20 rounded-2xl p-4 max-w-md w-full text-white text-sm leading-relaxed text-left">
            <div dir="rtl" className="text-white/50 text-xs mb-2 text-right">📖 קרא/י:</div>
            {question.passage}
          </div>
        )}

        {/* Question */}
        <div className={`bg-white/10 border-2 ${feedback === 'correct' ? 'border-green-400' : feedback === 'wrong' ? 'border-red-400' : 'border-white/30'} rounded-2xl p-5 max-w-md w-full text-center transition-colors`}>
          <p dir="ltr" className="text-white text-xl font-bold leading-relaxed">{question.q}</p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 max-w-md w-full">
          {question.options.map((opt, i) => {
            const isCorrect = opt === question.answer
            const btnStyle = !feedback
              ? 'bg-indigo-700 border-indigo-400 hover:bg-indigo-600 hover:scale-105 cursor-pointer'
              : isCorrect
                ? 'bg-green-600 border-green-300 scale-105'
                : 'bg-red-700/50 border-red-400/50 opacity-70'

            return (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                disabled={!!feedback}
                className={`p-3 rounded-xl border-2 text-white font-bold text-sm transition-all duration-200 ${btnStyle}`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        {/* Feedback + Next */}
        {feedback && (
          <div className="animate-bounce-in text-center">
            {feedback === 'correct' ? (
              <div className="text-green-400 text-2xl font-bold">✅ כל הכבוד! 🎉</div>
            ) : (
              <div className="text-red-400 text-xl font-bold">❌ לא נכון... התשובה: {question.answer}</div>
            )}
            <button
              onClick={handleNext}
              className="mt-3 bg-yellow-400 text-black font-bold px-6 py-2 rounded-xl hover:bg-yellow-300 transition-all hover:scale-105"
            >
              המשך ▶
            </button>
          </div>
        )}

        {/* Hero */}
        <div className={`text-5xl ${heroAnim}`}>🧙</div>
      </div>
    </div>
  )
}
