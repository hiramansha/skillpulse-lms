import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Flame, BookOpen, CheckCircle2, Sparkles, Clock, RotateCcw, Search, ArrowRight } from 'lucide-react'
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
  const [query, setQuery] = useState('')
  const [levelFilter, setLevelFilter] = useState('All')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses))
    } catch {}
  }, [courses])

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchesQuery =
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.instructor.toLowerCase().includes(query.toLowerCase())
      const matchesLevel = levelFilter === 'All' || c.level === levelFilter
      return matchesQuery && matchesLevel
    })
  }, [courses, query, levelFilter])

  const selectedCourse =
    filteredCourses.find((c) => c.id === selectedId) ||
    courses.find((c) => c.id === selectedId) ||
    courses[0]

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
    setQuery('')
    setLevelFilter('All')
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-sm dark:border-slate-800 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
              <Sparkles className="h-3.5 w-3.5" />
              Student Workspace
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Learning Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Track module completion, study streaks, and weak topics with automatic local saving.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/quiz"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-400"
            >
              Practice Quiz
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-medium text-white transition hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Average Progress</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{avgProgress}%</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Across {courses.length} enrolled courses</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Flame className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">{maxStreak} days</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Keep daily revision active</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Weak Topic Focus</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 truncate text-lg font-semibold text-slate-900 dark:text-slate-100">
            {selectedCourse.weakTopic}
          </p>
          <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
            From {selectedCourse.title}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Enrolled Courses ({filteredCourses.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search course..."
                  className="rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              >
                <option value="All">All levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Practical">Practical</option>
              </select>
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              No matching courses found. Try clearing your search or filter.
            </div>
          ) : (
            filteredCourses.map((course) => {
              const active = selectedCourse.id === course.id
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedId(course.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    active
                      ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-950/25'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                        {course.title}
                      </h3>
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
                    <span className="shrink-0 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                      {course.progress}%
                    </span>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </button>
              )
            })
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3.5 dark:border-slate-800">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  Selected Syllabus
                </span>
                <h3 className="mt-0.5 truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                  {selectedCourse.title}
                </h3>
              </div>
              <span className="shrink-0 rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
                {completedModules}/{selectedCourse.modules.length} done
              </span>
            </div>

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
                    <span className={mod.done ? 'text-slate-400 line-through dark:text-slate-500' : 'font-medium text-slate-800 dark:text-slate-200'}>
                      {mod.title}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
