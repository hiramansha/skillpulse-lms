import { useEffect, useState } from 'react'
import { Flame, BookOpen, CheckCircle2, Sparkles, Clock } from 'lucide-react'
import { courses as initialCourses } from '../data/mockCourses'

const STORAGE_KEY = 'skillpulse_courses_v1'

export default function StudentDashboard() {
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialCourses
    } catch {
      return initialCourses
    }
  })
  const [selectedId, setSelectedId] = useState(initialCourses[0].id)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses))
    } catch {}
  }, [courses])

  const selectedCourse = courses.find((c) => c.id === selectedId) || courses[0]
  const avgProgress = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length)
  const maxStreak = Math.max(...courses.map((c) => c.streakDays))

  const toggleModule = (courseId, moduleId) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.id !== courseId) return course
        const modules = course.modules.map((m) => (m.id === moduleId ? { ...m, done: !m.done } : m))
        const progress = Math.round((modules.filter((m) => m.done).length / modules.length) * 100)
        return { ...course, modules, progress }
      })
    )
  }

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY)
    setCourses(initialCourses)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-100">Welcome back</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Learning Dashboard</h1>
          <p className="mt-1 text-sm text-indigo-100/90">
            Modules check karein — progress aur stats automatically save honge.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="w-fit rounded-xl bg-white/15 px-3.5 py-2 text-xs font-medium text-white backdrop-blur hover:bg-white/25"
        >
          Reset Progress
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span>Average Progress</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2.5 text-3xl font-bold">{avgProgress}%</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2.5 text-3xl font-bold">{maxStreak} days</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <span>Weak Topic Focus</span>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2.5 text-lg font-semibold truncate">{selectedCourse.weakTopic}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3.5 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <BookOpen className="h-4 w-4 text-indigo-500" />
            Enrolled Courses
          </h2>

          {courses.map((course) => {
            const active = selectedCourse.id === course.id
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedId(course.id)}
                className={`w-full rounded-2xl border p-5 text-left transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/60 ring-1 ring-indigo-500/30 dark:bg-indigo-950/30'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">{course.title}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{course.instructor}</span>
                      <span>•</span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-bold text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
                    {course.progress}%
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold">{selectedCourse.title}</h3>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {selectedCourse.modules.filter((m) => m.done).length}/{selectedCourse.modules.length} done
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Checklist update karte hi course aur average progress recalculate hoga.
            </p>

            <ul className="mt-4 space-y-2.5">
              {selectedCourse.modules.map((mod) => (
                <li key={mod.id}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200/90 px-3.5 py-3 text-sm transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60">
                    <input
                      type="checkbox"
                      checked={mod.done}
                      onChange={() => toggleModule(selectedCourse.id, mod.id)}
                      className="h-4 w-4 rounded accent-indigo-600"
                    />
                    <span className={mod.done ? 'text-slate-400 line-through' : 'font-medium'}>
                      {mod.title}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
