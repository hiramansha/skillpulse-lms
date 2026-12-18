import { NavLink } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, ShieldCheck, HelpCircle } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span>SkillPulse</span>
          <span className="rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            LMS
          </span>
        </NavLink>

        <nav className="flex items-center gap-1">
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
          <div className="ml-2 border-l border-slate-200 pl-2 dark:border-slate-800">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}
