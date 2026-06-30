export default function LevelComplete({ score, coins, world, level, onContinue }) {
  const worldName = world === 'math' ? 'ממלכת המספרים' : 'ארץ האנגלית'

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-900 via-orange-950 to-yellow-900 flex flex-col items-center justify-center p-6 text-center">
      <div className="animate-bounce-in">
        <div className="text-8xl mb-4">🏆</div>
        <h1 className="font-game text-4xl text-yellow-300 mb-2">ניצחון!</h1>
        <p className="text-white text-xl mb-6">
          שלב {level} של {worldName} הושלם!
        </p>

        <div className="flex gap-4 justify-center mb-8">
          {[1,2,3].map(i => (
            <div key={i} className="text-4xl animate-star-pop" style={{ animationDelay: `${i * 0.2}s` }}>
              ⭐
            </div>
          ))}
        </div>

        <div className="bg-white/10 rounded-2xl p-4 mb-6 flex gap-6 justify-center">
          <div className="text-yellow-300">
            <div className="text-2xl font-bold">⭐ {score}</div>
            <div className="text-sm text-white/70">נקודות</div>
          </div>
          <div className="text-yellow-400">
            <div className="text-2xl font-bold">🪙 +125</div>
            <div className="text-sm text-white/70">מטבעות</div>
          </div>
        </div>

        <button
          onClick={onContinue}
          className="bg-yellow-400 text-black font-bold text-xl px-8 py-3 rounded-2xl hover:bg-yellow-300 transition-all hover:scale-105 shadow-xl"
        >
          🗺️ חזרה למפה
        </button>
      </div>
    </div>
  )
}
