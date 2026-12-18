import { useEffect, useState } from 'react'
import { PlusCircle, Trash2, Users, BookOpen } from 'lucide-react'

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
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Instructor Studio
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Course Management</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Add, review, or remove courses with persistent browser storage.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span>Published Courses</span>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 text-2xl font-bold tabular-nums">{courses.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500">
              <span>Total Learners</span>
              <Users className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold tabular-nums">{totalStudents}</p>
          </div>
        </div>
      </section>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-4"
      >
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <PlusCircle className="h-4 w-4 text-indigo-600" />
          Create New Course
        </h2>
        <div className="grid gap-3 sm:grid-cols-12">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. SQL & Database Design"
            className="sm:col-span-6 rounded-xl border border-slate-200 bg-transparent px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="sm:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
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
            className="sm:col-span-3 rounded-xl border border-slate-200 bg-transparent px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Add Course
        </button>
      </form>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-semibold">Managed Courses</h3>
        <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
          {courses.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.level} • {item.students} students
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:border-slate-800 dark:hover:bg-rose-950/40"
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
