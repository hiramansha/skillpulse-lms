import { useState } from 'react'
import { PlusCircle } from 'lucide-react'

export default function InstructorDashboard() {
  const [title, setTitle] = useState('')
  const [level, setLevel] = useState('Beginner')
  const [created, setCreated] = useState([
    { id: 1, title: 'Data Structures & Algorithms', level: 'Intermediate', students: 42 },
    { id: 2, title: 'Modern React & Tailwind UI', level: 'Practical', students: 68 },
  ])

  const handleAdd = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    setCreated((prev) => [
      { id: Date.now(), title: title.trim(), level, students: 0 },
      ...prev,
    ])
    setTitle('')
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4"
      >
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <PlusCircle className="h-5 w-5 text-indigo-500" />
          Create New Course (Draft)
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. SQL & Database Design"
            className="sm:col-span-2 rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm dark:border-slate-700"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Practical</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        >
          Add Course
        </button>
      </form>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-semibold mb-3">Managed Courses</h3>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {created.map((item) => (
            <div key={item.id} className="py-3 flex items-center justify-between text-sm">
              <span className="font-medium">{item.title}</span>
              <span className="text-slate-500 dark:text-slate-400">
                {item.level} • {item.students} students
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
