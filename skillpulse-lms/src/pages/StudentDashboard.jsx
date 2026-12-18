import { useState } from 'react'
import { Flame, BookOpen, CheckCircle2, Sparkles } from 'lucide-react'
import { courses as initialCourses } from '../data/mockCourses'

export default function StudentDashboard() {
  const [courses, setCourses] = useState(initialCourses)
  const [selectedCourse, setSelectedCourse] = useState(initialCourses[0])

  const avgProgress = Math.round(
    courses.reduce((acc, c) => acc + c.progress, 0) / courses.length
  )
  const maxStreak = Math.max(...courses.map((c) => c.streakDays))

  const toggleModule = (courseId, moduleId) => {
    const updated = courses.map((course) => {
      if (course.id !== courseId) return course
      const modules = course.modules.map((m) =>
        m.id === moduleId ? { ...m, done: !m.done } : m
      )
      const progress = Math.round(
        (modules.filter((m) => m.done).length / modules.length) * 100
      )
      return { ...course, modules, progress }
    })
    setCourses(updated)
    const refreshed = updated.find((c) => c.id === selectedCourse.id)
    if (refreshed) setSelectedCourse(refreshed)
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>Average Progress</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl font-bold">{avgProgress}%</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold">{maxStreak} days</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>Weak Topic Focus</span>
            <Sparkles className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2 text-base font-semibold truncate">
            {selectedCourse.weakTopic}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-indigo-500" />
            Enrolled Courses
          </h2>

          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => setSelectedCourse(course)}
              className={`w-full text-left rounded-xl border p-4 transition ${
                selectedCourse.id === course.id
                  ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30'
                  : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{course.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {course.instructor} • {course.level} • {course.duration}
                  </p>
                </div>
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  {course.progress}%
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 h-fit">
          <h3 className="font-semibold">{selectedCourse.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Modules check karein — progress auto update hoga
          </p>
          <ul className="space-y-2">
            {selectedCourse.modules.map((mod) => (
              <li key={mod.id}>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 p-2.5 text-sm dark:border-slate-800">
                  <input
                    type="checkbox"
                    checked={mod.done}
                    onChange={() => toggleModule(selectedCourse.id, mod.id)}
                    className="h-4 w-4 accent-indigo-600"
                  />
                  <span className={mod.done ? 'line-through opacity-60' : ''}>
                    {mod.title}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
