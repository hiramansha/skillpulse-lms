import { useEffect, useState } from 'react'
import { Timer, RotateCcw, CheckCircle2, XCircle } from 'lucide-react'

const QUESTIONS = [
  {
    q: 'Which data structure follows LIFO order?',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    answer: 1,
    explain: 'Stack pushes and pops from the top (Last-In, First-Out).',
  },
  {
    q: 'Which Tailwind v4 directive enables custom class-based dark mode?',
    options: ['@dark-mode', '@theme-dark', '@custom-variant', '@variant-class'],
    answer: 2,
    explain: 'Tailwind v4 uses @custom-variant dark (&:where(.dark, .dark *));.',
  },
  {
    q: 'What is the average time complexity of binary search on a sorted array?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 1,
    explain: 'Binary search halves the search space on each step.',
  },
]

export default function QuizPage() {
  const [selected, setSelected] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(120)

  useEffect(() => {
    if (submitted || secondsLeft <= 0) return
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [submitted, secondsLeft])

  const score = QUESTIONS.reduce(
    (acc, item, idx) => (selected[idx] === item.answer ? acc + 1 : acc),
    0
  )

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const rem = s % 60
    return `${m}:${String(rem).padStart(2, '0')}`
  }

  const handleRetry = () => {
    setSelected({})
    setSubmitted(false)
    setSecondsLeft(120)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Timed Assessment
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Quick Practice Quiz</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Answer all questions to review explanations and accuracy.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold tabular-nums dark:border-slate-800 dark:bg-slate-950">
          <Timer className="h-4 w-4 text-indigo-600" />
          {formatTime(secondsLeft)}
        </div>
      </section>

      <div className="space-y-4">
        {QUESTIONS.map((item, idx) => {
          const userPick = selected[idx]
          const isCorrect = submitted && userPick === item.answer
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {idx + 1}. {item.q}
                </p>
                {submitted && (
                  isCorrect ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-rose-500/10 px-2 py-0.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                      <XCircle className="h-3.5 w-3.5" /> Review
                    </span>
                  )
                )}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {item.options.map((opt, oIdx) => {
                  const picked = userPick === oIdx
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelected((prev) => ({ ...prev, [idx]: oIdx }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                        picked
                          ? 'border-indigo-600 bg-indigo-50 font-medium text-indigo-900 dark:border-indigo-500 dark:bg-indigo-950/50 dark:text-indigo-200'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <p className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-950 dark:text-slate-400">
                  {item.explain}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Quiz
            </button>
          )}
        </div>

        {submitted && (
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Score: <span className="text-emerald-600 dark:text-emerald-400">{score}</span> / {QUESTIONS.length} ({Math.round((score / QUESTIONS.length) * 100)}%)
          </div>
        )}
      </div>
    </div>
  )
}
