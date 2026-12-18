import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Flame, BookOpen, CheckCircle2, Sparkles, Clock, RotateCcw, Search, ArrowRight, Layers } from 'lucide-react'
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
      <section style={{ background: "linear-gradient(135deg, #070b16 0%, #1b1638 55%, #3b1548 100%)", color: "#ffffff" }} className="sp-grid-bg sp-fade-up relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-[#070b16] via-[#131b3a] to-[#3b1548] p-6 text-white shadow-xl sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Seamless Learning Experience
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Master Every <span className="text-amber-400">Skill</span> On All Screens
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Structured modules, live streaks, weak-topic focus, and instant quizzes — saved automatically in your browser.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link
                to="/quiz"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
              >
                Start Practice Quiz
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/instructor"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                Instructor Studio
              </Link>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-transparent px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Layers className="h-4 w-4 text-amber-300" />
                  Active Spotlight
                </span>
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-bold text-amber-300">
                  {selectedCourse.progress}% complete
                </span>
              </div>
              <p className="mt-3 text-lg font-bold text-white">{selectedCourse.title}</p>
              <p className="mt-1 text-xs text-slate-300">
                Weak topic: <span className="font-semibold text-amber-200">{selectedCourse.weakTopic}</span>
              </p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-fuchsia-400 transition-all duration-300"
                  style={{ width: `${selectedCourse.progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border p-5 dark:border-white/10 dark:bg-[#0d1326]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Average Progress</span>
            <CheckCircle2 className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2.5 text-3xl font-extrabold tabular-nums text-slate-900 dark:text-white">{avgProgress}%</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Across {courses.length} enrolled courses</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1326]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <Flame className="h-4 w-4 text-fuchsia-500" />
          </div>
          <p className="mt-2.5 text-3xl font-extrabold tabular-nums text-slate-900 dark:text-white">{maxStreak} days</p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Consistent daily study</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1326]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>Weak Topic Focus</span>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2.5 truncate text-lg font-bold text-slate-900 dark:text-white">{selectedCourse.weakTopic}</p>
          <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">From {selectedCourse.title}</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-amber-500" />
              Enrolled Courses ({filteredCourses.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search course..."
                  className="rounded-xl border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 focus:border-purple-500 focus:outline-none dark:border-white/10 dark:bg-[#0d1326] dark:text-white"
                />
              </div>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-purple-500 focus:outline-none dark:border-white/10 dark:bg-[#0d1326] dark:text-slate-200"
              >
                <option value="All">All levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Practical">Practical</option>
              </select>
            </div>
          </div>

          {filteredCourses.map((course) => {
            const active = selectedCourse.id === course.id
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedId(course.id)}
                className={`w-full rounded-2xl border p-5 text-left transition ${
                  active
                    ? 'border-purple-500 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-transparent ring-1 ring-purple-500/30 dark:bg-[#161533]'
                    : 'border-slate-200 bg-white hover:border-purple-300 dark:border-white/10 dark:bg-[#0d1326] dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{course.instructor}</span>
                      <span>•</span>
                      <span className="rounded-md bg-purple-500/10 px-2 py-0.5 font-semibold text-purple-700 dark:text-purple-300">
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-extrabold tabular-nums text-amber-700 dark:text-amber-300">
                    {course.progress}%
                  </span>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </button>
            )
          })}
        </div>

        <div className="lg:col-span-5">
          <div key={selectedCourse.id} className="sp-fade-up sp-glow sticky top-20 overflow-hidden rounded-2xl border border-purple-400/20 bg-white p-5 shadow-lg shadow-purple-950/5 transition-all dark:border-white/10 dark:bg-[#0d1326]">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
                  <Sparkles className="h-3 w-3" />
                  Interactive Syllabus
                </span>
                <h3 className="mt-1 truncate text-base font-bold text-slate-900 dark:text-white">
                  {selectedCourse.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {selectedCourse.progress}% completed
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-gradient-to-r from-indigo-500/15 to-purple-500/15 px-3 py-1 text-xs font-bold tabular-nums text-purple-700 ring-1 ring-purple-500/20 dark:text-purple-200">
                {completedModules}/{selectedCourse.modules.length} done
              </span>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-500"
                style={{ width: `${selectedCourse.progress}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2.5">
              {selectedCourse.modules.map((mod, idx) => (
                <li
                  key={mod.id}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="sp-fade-up"
                >
                  <label
                    className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                      mod.done
                        ? 'border-emerald-500/30 bg-emerald-500/5 dark:border-emerald-400/25 dark:bg-emerald-500/10'
                        : 'border-slate-200/90 bg-slate-50/50 hover:border-purple-400/50 hover:bg-purple-500/5 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-purple-400/40 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={mod.done}
                        onChange={() => toggleModule(selectedCourse.id, mod.id)}
                        className="h-4 w-4 rounded accent-amber-400 transition-transform group-active:scale-90"
                      />
                      <span
                        className={`truncate transition-colors ${
                          mod.done
                            ? 'text-slate-400 line-through dark:text-slate-400'
                            : 'font-medium text-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {mod.title}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        mod.done
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-200/70 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                      }`}
                    >
                      {mod.done ? 'Done' : `M${idx + 1}`}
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
