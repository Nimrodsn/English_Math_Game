import { useGameState } from './hooks/useGameState'
import GameMap from './components/GameMap'
import BattleScreen from './components/BattleScreen'
import LevelComplete from './components/LevelComplete'
import GameOver from './components/GameOver'

export default function App() {
  const { state, startBattle, answerQuestion, nextQuestion, goToMap } = useGameState()

  if (state.screen === 'map') {
    return (
      <GameMap
        worldProgress={state.worldProgress}
        score={state.score}
        coins={state.coins}
        onSelectWorld={startBattle}
      />
    )
  }

  if (state.screen === 'battle') {
    return (
      <BattleScreen
        world={state.currentWorld}
        level={state.currentLevel}
        hearts={state.hearts}
        score={state.score}
        streak={state.streak}
        correctInBattle={state.correctInBattle}
        feedback={state.feedback}
        onAnswer={answerQuestion}
        onNextQuestion={nextQuestion}
      />
    )
  }

  if (state.screen === 'levelcomplete') {
    return (
      <LevelComplete
        score={state.score}
        coins={state.coins}
        world={state.currentWorld}
        level={state.currentLevel}
        onContinue={goToMap}
      />
    )
  }

  if (state.screen === 'gameover') {
    return (
      <GameOver
        score={state.score}
        onRetry={() => startBattle(state.currentWorld, state.currentLevel)}
        onMap={goToMap}
      />
    )
  }

  return null
}
