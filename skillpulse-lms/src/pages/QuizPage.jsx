import { useEffect, useState } from 'react'
import { Timer, RotateCcw, CheckCircle2, XCircle, Sparkles } from 'lucide-react'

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
  const answeredCount = Object.keys(selected).length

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
      <section style={{ background: "linear-gradient(135deg, #070b16 0%, #1b1638 55%, #3b1548 100%)", color: "#ffffff" }} className="sp-grid-bg sp-fade-up flex flex-col gap-4 rounded-3xl border border-indigo-400/20 bg-[#0b1020] !text-white p-6 text-white shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Timed Assessment
          </span>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Quick Practice <span className="text-amber-400">Quiz</span>
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            {answeredCount}/{QUESTIONS.length} answered • Instant feedback & explanations.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-bold tabular-nums text-amber-300 backdrop-blur-md">
          <Timer className="h-4 w-4" />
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
              style={{ animationDelay: `${idx * 60}ms` }}
              className="sp-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition dark:border-white/10 dark:bg-[#0d1326] space-y-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {idx + 1}. {item.q}
                </p>
                {submitted && (
                  isCorrect ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                      <XCircle className="h-3.5 w-3.5" /> Review
                    </span>
                  )
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {item.options.map((opt, oIdx) => {
                  const picked = userPick === oIdx
                  const rightOption = submitted && oIdx === item.answer
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelected((prev) => ({ ...prev, [idx]: oIdx }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 ${
                        rightOption
                          ? 'border-emerald-500 bg-emerald-500/15 font-semibold text-emerald-900 dark:text-emerald-200'
                          : picked
                            ? 'border-purple-500 bg-gradient-to-r from-indigo-500/15 to-purple-500/15 font-semibold text-slate-900 ring-1 ring-purple-500/30 dark:text-white'
                            : 'border-slate-200 text-slate-700 hover:border-purple-300 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/5'
                      }`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <p className="rounded-xl border border-purple-500/15 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-[#070b16] dark:text-slate-300">
                  {item.explain}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <div className="sp-fade-up flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#0d1326]">
        <div className="flex items-center gap-3">
          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Retry Quiz
            </button>
          )}
        </div>

        {submitted && (
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Score:{' '}
            <span className="rounded-lg bg-amber-400/20 px-2.5 py-1 text-amber-700 dark:text-amber-300">
              {score} / {QUESTIONS.length} ({Math.round((score / QUESTIONS.length) * 100)}%)
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
