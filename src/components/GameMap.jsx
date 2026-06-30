export default function GameMap({ worldProgress, score, coins, onSelectWorld }) {
  const worlds = [
    {
      id: 'math',
      name: 'ממלכת המספרים',
      emoji: '🔢',
      color: 'from-blue-600 to-purple-700',
      borderColor: 'border-blue-400',
      levels: [
        { id: 1, name: 'חיבור וחיסור', emoji: '➕' },
        { id: 2, name: 'כפל', emoji: '✖️' },
        { id: 3, name: 'חילוק', emoji: '➗' },
        { id: 4, name: 'שברים', emoji: '½' },
        { id: 5, name: 'גיאומטריה', emoji: '📐' },
      ]
    },
    {
      id: 'english',
      name: 'ארץ האנגלית',
      emoji: '🌍',
      color: 'from-green-600 to-teal-700',
      borderColor: 'border-green-400',
      levels: [
        { id: 1, name: 'חיות וצבעים', emoji: '🐾' },
        { id: 2, name: 'אוכל ובית', emoji: '🏠' },
        { id: 3, name: 'דקדוק', emoji: '📝' },
        { id: 4, name: 'משפטים', emoji: '💬' },
        { id: 5, name: 'קריאה', emoji: '📖' },
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-950 to-indigo-950 p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="font-game text-4xl text-yellow-300 drop-shadow-lg">⚔️ הרפתקת הגיבור ⚔️</h1>
        <div className="flex justify-center gap-6 mt-3">
          <div className="bg-yellow-500/20 border border-yellow-400 rounded-xl px-4 py-2 text-yellow-300 font-bold">
            ⭐ {score} נקודות
          </div>
          <div className="bg-yellow-500/20 border border-yellow-400 rounded-xl px-4 py-2 text-yellow-300 font-bold">
            🪙 {coins} מטבעות
          </div>
        </div>
      </div>

      {/* Worlds */}
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        {worlds.map(world => {
          const progress = worldProgress[world.id] || 0
          return (
            <div key={world.id} className={`bg-gradient-to-br ${world.color} rounded-2xl p-4 border-2 ${world.borderColor} shadow-xl`}>
              <div className="text-center mb-4">
                <span className="text-4xl">{world.emoji}</span>
                <h2 className="text-white text-xl font-bold mt-1">{world.name}</h2>
                <div className="text-white/70 text-sm">
                  {progress >= 5 ? '✅ הושלם!' : `${progress}/5 שלבים`}
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {world.levels.map(level => {
                  const isUnlocked = level.id === 1 || level.id <= progress + 1
                  const isCompleted = level.id <= progress

                  return (
                    <button
                      key={level.id}
                      onClick={() => isUnlocked && onSelectWorld(world.id, level.id)}
                      disabled={!isUnlocked}
                      className={`
                        flex flex-col items-center p-2 rounded-xl border-2 transition-all duration-200
                        ${isCompleted
                          ? 'bg-yellow-400 border-yellow-200 shadow-lg shadow-yellow-400/30'
                          : isUnlocked
                            ? 'bg-white/20 border-white/40 hover:bg-white/30 hover:scale-105 cursor-pointer'
                            : 'bg-black/30 border-white/10 opacity-50 cursor-not-allowed'
                        }
                      `}
                    >
                      <span className="text-xl">{isCompleted ? '⭐' : isUnlocked ? level.emoji : '🔒'}</span>
                      <span className="text-white text-xs font-bold mt-1">{level.id}</span>
                      <span className="text-white/80 text-[10px] text-center leading-tight">{level.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-center text-white/40 text-sm mt-6">
        בחר עולם ושלב כדי להתחיל להילחם! 🗡️
      </p>
    </div>
  )
}
