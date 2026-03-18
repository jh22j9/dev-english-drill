'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { QAPair } from '@/types'

type PairWithMeta = QAPair & { date: string; repo: string }

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

type Step = 'question' | 'answer'

export default function QuizClient({ pairs }: { pairs: PairWithMeta[] }) {
  const [queue, setQueue] = useState<PairWithMeta[]>(() => shuffle(pairs))
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState<Step>('question')
  const [input, setInput] = useState('')
  const [revealed, setRevealed] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const current = queue[index]
  const total = queue.length

  useEffect(() => {
    textareaRef.current?.focus()
  }, [index, step])

  if (!current) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-6 text-gray-100">
        <p className="text-2xl font-bold">All done! 🎉</p>
        <p className="text-gray-400">You went through all {total} questions.</p>
        <div className="flex gap-3">
          <button
            onClick={() => { setQueue(shuffle(pairs)); setIndex(0); setStep('question'); setInput(''); setRevealed(false) }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Shuffle & Restart
          </button>
          <Link href="/" className="border border-gray-700 hover:border-gray-500 text-gray-300 px-5 py-2 rounded-lg text-sm transition-colors">
            Back to Browse
          </Link>
        </div>
      </div>
    )
  }

  const handleReveal = () => setRevealed(true)

  const handleNext = () => {
    setIndex(i => i + 1)
    setStep('question')
    setInput('')
    setRevealed(false)
  }

  const correctAnswer = step === 'question' ? current.en_question : current.en_answer

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">← Browse</Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 font-mono">{index + 1} / {total}</span>
          <div className="w-40 h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-300"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </div>
        <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">{current.repo} · {current.date}</span>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        {/* Step toggle */}
        <div className="flex gap-2">
          {(['question', 'answer'] as Step[]).map(s => (
            <button
              key={s}
              onClick={() => { setStep(s); setInput(''); setRevealed(false) }}
              className={`text-xs px-3 py-1 rounded-full transition-colors ${step === s ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-gray-200'}`}
            >
              {s === 'question' ? 'Question' : 'Answer'}
            </button>
          ))}
        </div>

        {/* Korean prompt */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">
            {step === 'question' ? '한국어 질문' : '한국어 답변'}
          </p>
          <p className="text-lg text-gray-100 leading-relaxed">
            {step === 'question' ? current.ko_question : current.ko_answer}
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col gap-2">
          <p className="text-xs text-gray-500 uppercase tracking-wide">영어로 입력하세요</p>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type in English..."
            rows={3}
            className="w-full bg-gray-900 border border-gray-700 focus:border-indigo-500 rounded-xl p-4 text-gray-100 placeholder-gray-600 resize-none outline-none transition-colors text-base leading-relaxed"
          />
        </div>

        {/* Reveal / Answer */}
        {!revealed ? (
          <button
            onClick={handleReveal}
            disabled={!input.trim()}
            className="self-start bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            정답 확인
          </button>
        ) : (
          <div className="space-y-4">
            <div className="bg-gray-900 border border-green-800 rounded-xl p-5">
              <p className="text-xs text-green-500 mb-2 uppercase tracking-wide">정답</p>
              <p className="text-gray-100 leading-relaxed">{correctAnswer}</p>
            </div>
            <button
              onClick={handleNext}
              className="self-start bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              다음 →
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
