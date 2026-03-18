import Link from 'next/link'
import { getAllSessions } from '@/lib/data'
import { QAPair } from '@/types'

export default function BrowsePage() {
  const sessions = getAllSessions()
  const totalPairs = sessions.reduce((acc, s) => acc + s.pairs.length, 0)

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Dev English Drill</h1>
          <p className="text-sm text-gray-400">{totalPairs} questions across {sessions.length} sessions</p>
        </div>
        <Link
          href="/quiz"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Start Quiz →
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-10">
        {sessions.length === 0 && (
          <p className="text-gray-500 text-center py-20">No sessions yet. Run the session-to-english skill to get started.</p>
        )}
        {sessions.map(session => (
          <section key={`${session.date}-${session.repo}`}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm font-mono text-indigo-400">{session.date}</span>
              <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">{session.repo}</span>
              <span className="text-xs text-gray-600">{session.pairs.length} Q&As</span>
            </div>
            <div className="space-y-4">
              {session.pairs.map((pair: QAPair, i: number) => (
                <div key={pair.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-3">
                  <div className="text-xs text-gray-600 font-mono">Q{i + 1}</div>
                  <div className="space-y-1">
                    <p className="text-sm text-gray-400">🇰🇷 {pair.ko_question}</p>
                    <p className="text-white font-medium">🇺🇸 {pair.en_question}</p>
                  </div>
                  <hr className="border-gray-800" />
                  <div className="space-y-1">
                    <p className="text-sm text-gray-400">{pair.ko_answer}</p>
                    <p className="text-sm text-gray-300">{pair.en_answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
