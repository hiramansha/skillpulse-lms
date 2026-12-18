import { NavLink } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, ShieldCheck, HelpCircle } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-semibold shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-[#070b16]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-fuchsia-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>SkillPulse</span>
          <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">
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
          <div className="ml-2 border-l border-slate-200 pl-2.5 dark:border-white/15">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}
