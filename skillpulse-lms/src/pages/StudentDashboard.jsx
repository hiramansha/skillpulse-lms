import { useEffect, useState } from 'react'
import { Flame, BookOpen, CheckCircle2, Sparkles, Clock, RotateCcw } from 'lucide-react'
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
  const completedModules = selectedCourse.modules.filter((m) => m.done).length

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
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Student Workspace
          </p>
          <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Learning Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track module completion, study streaks, and weak topics in one place.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemo}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progress
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Average Progress</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {avgProgress}%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {maxStreak} days
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Weak Topic Focus</span>
            <Sparkles className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          </div>
          <p className="mt-2 truncate text-base font-medium text-slate-900 dark:text-slate-100">
            {selectedCourse.weakTopic}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <BookOpen className="h-4 w-4 text-slate-500" />
              Enrolled Courses
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">{courses.length} active</span>
          </div>

          {courses.map((course) => {
            const active = selectedCourse.id === course.id
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedId(course.id)}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-slate-900 bg-white ring-1 ring-slate-900/10 dark:border-slate-200 dark:bg-slate-900 dark:ring-slate-200/20'
                    : 'border-slate-200/90 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {course.title}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{course.instructor}</span>
                      <span>•</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold tabular-nums text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {course.progress}%
                  </span>
                </div>

                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-20 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {selectedCourse.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Module checklist
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                {completedModules}/{selectedCourse.modules.length} done
              </span>
            </div>

            <ul className="mt-3 space-y-2">
              {selectedCourse.modules.map((mod) => (
                <li key={mod.id}>
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200/80 px-3 py-2.5 text-sm transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60">
                    <input
                      type="checkbox"
                      checked={mod.done}
                      onChange={() => toggleModule(selectedCourse.id, mod.id)}
                      className="h-4 w-4 rounded accent-emerald-600"
                    />
                    <span className={mod.done ? 'text-slate-400 line-through dark:text-slate-500' : 'font-medium text-slate-800 dark:text-slate-200'}>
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
