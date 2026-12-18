import { useEffect, useState } from 'react'
import { PlusCircle, Trash2, Users, BookOpen, Sparkles } from 'lucide-react'

const INSTRUCTOR_KEY = 'skillpulse_instructor_courses_v1'
const DEFAULT_COURSES = [
  { id: 1, title: 'Data Structures & Algorithms', level: 'Intermediate', students: 42 },
  { id: 2, title: 'Object-Oriented Programming', level: 'Beginner', students: 55 },
  { id: 3, title: 'Modern React & Tailwind UI', level: 'Practical', students: 68 },
]

export default function InstructorDashboard() {
  const [title, setTitle] = useState('')
  const [level, setLevel] = useState('Beginner')
  const [students, setStudents] = useState('25')
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem(INSTRUCTOR_KEY)
      return saved ? JSON.parse(saved) : DEFAULT_COURSES
    } catch {
      return DEFAULT_COURSES
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(INSTRUCTOR_KEY, JSON.stringify(courses))
    } catch {}
  }, [courses])

  const totalStudents = courses.reduce((acc, c) => acc + Number(c.students || 0), 0)

  const handleAdd = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    setCourses((prev) => [
      {
        id: Date.now(),
        title: title.trim(),
        level,
        students: Math.max(0, Number(students) || 0),
      },
      ...prev,
    ])
    setTitle('')
    setStudents('25')
  }

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="space-y-6">
      <section style={{ background: "linear-gradient(135deg, #070b16 0%, #1b1638 55%, #3b1548 100%)", color: "#ffffff" }} className="sp-grid-bg sp-fade-up relative overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-[#070b16] via-[#131b3a] to-[#3b1548] p-6 text-white shadow-xl sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          Instructor Studio
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          Course <span className="text-amber-400">Management</span>
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-slate-300">
          Publish, organize, and prune active cohorts with smooth instant persistence.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-200">
              <span>Published Courses</span>
              <BookOpen className="h-4 w-4 text-amber-300" />
            </div>
            <p className="mt-2 text-3xl font-extrabold tabular-nums text-white">{courses.length}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:-translate-y-0.5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-200">
              <span>Total Learners</span>
              <Users className="h-4 w-4 text-fuchsia-300" />
            </div>
            <p className="mt-2 text-3xl font-extrabold tabular-nums text-white">{totalStudents}</p>
          </div>
        </div>
      </section>

      <form
        onSubmit={handleAdd}
        className="sp-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0d1326] space-y-4"
      >
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <PlusCircle className="h-4 w-4 text-amber-500" />
          Create New Course
        </h2>
        <div className="grid gap-3 sm:grid-cols-12">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. SQL & Database Design"
            className="sm:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-purple-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#070b16] dark:text-white"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="sm:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition focus:border-purple-500 focus:outline-none dark:border-white/10 dark:bg-[#070b16] dark:text-white"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Practical</option>
          </select>
          <input
            type="number"
            min="0"
            value={students}
            onChange={(e) => setStudents(e.target.value)}
            placeholder="Students"
            className="sm:col-span-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-purple-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-[#070b16] dark:text-white"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
        >
          <PlusCircle className="h-4 w-4" />
          Add Course
        </button>
      </form>

      <section className="sp-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#0d1326]">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Managed Courses</h3>
          <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 text-xs font-semibold text-purple-700 dark:text-purple-300">
            {courses.length} active
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {courses.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/50 px-4 py-3.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/50 dark:border-white/10 dark:bg-white/[0.02]"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                <p className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="rounded-md bg-purple-500/10 px-2 py-0.5 font-semibold text-purple-700 dark:text-purple-300">
                    {item.level}
                  </span>
                  <span>{item.students} students</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
