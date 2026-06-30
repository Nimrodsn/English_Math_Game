import { useState, useEffect } from 'react'
import { loadProgress, saveProgress } from '../lib/gameSync'

const INITIAL_STATE = {
  screen: 'map',
  currentWorld: null,
  currentLevel: 1,
  hearts: 3,
  score: 0,
  streak: 0,
  coins: 0,
  worldProgress: { math: 0, english: 0 },
  questionIndex: 0,
  correctInBattle: 0,
  feedback: null,
  synced: false,
}

function loadLocalState() {
  try {
    const saved = localStorage.getItem('heroquest-save')
    if (saved) {
      const parsed = JSON.parse(saved)
      return { ...INITIAL_STATE, ...parsed, screen: 'map', hearts: 3, streak: 0, feedback: null }
    }
  } catch {}
  return { ...INITIAL_STATE }
}

export function useGameState() {
  const [state, setState] = useState(loadLocalState)

  // On mount: try to load from Supabase (may have higher score from another device)
  useEffect(() => {
    loadProgress().then(remote => {
      if (!remote) return
      setState(s => {
        const useRemote = remote.score > s.score
        const merged = useRemote ? remote : { score: s.score, coins: s.coins, worldProgress: s.worldProgress }
        return { ...s, ...merged, synced: true }
      })
    })
  }, [])

  // Save to localStorage + Supabase whenever persistent state changes
  useEffect(() => {
    const { worldProgress, score, coins } = state
    localStorage.setItem('heroquest-save', JSON.stringify({ worldProgress, score, coins }))
    saveProgress({ score, coins, worldProgress })
  }, [state.worldProgress, state.score, state.coins])

  function startBattle(world, level) {
    setState(s => ({
      ...s,
      screen: 'battle',
      currentWorld: world,
      currentLevel: level,
      hearts: 3,
      streak: 0,
      questionIndex: 0,
      correctInBattle: 0,
      feedback: null,
    }))
  }

  function answerQuestion(isCorrect) {
    setState(s => {
      const newStreak = isCorrect ? s.streak + 1 : 0
      const newHearts = isCorrect ? s.hearts : s.hearts - 1
      const basePoints = s.currentLevel <= 2 ? 10 : s.currentLevel <= 4 ? 20 : 30
      const streakBonus = isCorrect && newStreak % 5 === 0 ? 50 : 0
      const pointsEarned = isCorrect ? Math.floor(basePoints * (newStreak === 1 ? 1.5 : 1)) + streakBonus : 0
      const newScore = s.score + pointsEarned
      const newCorrect = isCorrect ? s.correctInBattle + 1 : s.correctInBattle
      const QUESTIONS_TO_WIN = 5

      const nextState = {
        ...s,
        streak: newStreak,
        hearts: newHearts,
        score: newScore,
        correctInBattle: newCorrect,
        feedback: isCorrect ? 'correct' : 'wrong',
        coins: isCorrect ? s.coins + 5 : s.coins,
      }

      if (newHearts <= 0) return { ...nextState, screen: 'gameover' }

      if (newCorrect >= QUESTIONS_TO_WIN) {
        const newProgress = { ...s.worldProgress }
        if (s.currentLevel > (newProgress[s.currentWorld] || 0)) {
          newProgress[s.currentWorld] = s.currentLevel
        }
        return {
          ...nextState,
          screen: 'levelcomplete',
          worldProgress: newProgress,
          coins: nextState.coins + 20,
          score: newScore + 100,
        }
      }

      return nextState
    })
  }

  function nextQuestion(totalQuestions) {
    setState(s => ({
      ...s,
      feedback: null,
      questionIndex: (s.questionIndex + 1) % totalQuestions,
    }))
  }

  function goToMap() {
    setState(s => ({ ...s, screen: 'map', feedback: null }))
  }

  return { state, startBattle, answerQuestion, nextQuestion, goToMap }
}
