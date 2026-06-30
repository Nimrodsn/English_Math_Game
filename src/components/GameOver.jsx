export default function GameOver({ score, onRetry, onMap }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-gray-900 to-red-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="animate-bounce-in">
        <div className="text-8xl mb-4">💀</div>
        <h1 className="font-game text-4xl text-red-400 mb-2">אוי לא!</h1>
        <p className="text-white text-xl mb-2">נגמרו הלבבות...</p>
        <p className="text-white/60 mb-6">אבל לא מוותרים! 💪</p>

        <div className="bg-white/10 rounded-2xl p-4 mb-6">
          <div className="text-yellow-300 text-2xl font-bold">⭐ {score} נקודות</div>
        </div>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={onRetry}
            className="bg-red-500 text-white font-bold text-lg px-6 py-3 rounded-2xl hover:bg-red-400 transition-all hover:scale-105"
          >
            🔄 נסה שוב
          </button>
          <button
            onClick={onMap}
            className="bg-indigo-600 text-white font-bold text-lg px-6 py-3 rounded-2xl hover:bg-indigo-500 transition-all hover:scale-105"
          >
            🗺️ למפה
          </button>
        </div>
      </div>
    </div>
  )
}
