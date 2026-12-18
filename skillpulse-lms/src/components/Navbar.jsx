import { NavLink } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, ShieldCheck, HelpCircle } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white shadow-xs'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/90 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-slate-100">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>SkillPulse</span>
          <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            LMS
          </span>
        </NavLink>

        <nav className="flex items-center gap-1.5">
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Student</span>
          </NavLink>
          <NavLink to="/instructor" className={linkClass}>
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Instructor</span>
          </NavLink>
          <NavLink to="/quiz" className={linkClass}>
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Quiz</span>
          </NavLink>
          <div className="ml-2 border-l border-slate-200 pl-2.5 dark:border-slate-800">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}
