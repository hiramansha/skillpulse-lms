import { NavLink } from 'react-router-dom'
import { GraduationCap, LayoutDashboard, ShieldCheck, HelpCircle } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
    }`

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 font-bold text-lg">
          <GraduationCap className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <span>SkillPulse LMS</span>
        </NavLink>

        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            <LayoutDashboard className="h-4 w-4" />
            Student
          </NavLink>
          <NavLink to="/instructor" className={linkClass}>
            <ShieldCheck className="h-4 w-4" />
            Instructor
          </NavLink>
          <NavLink to="/quiz" className={linkClass}><HelpCircle className="h-4 w-4" />Quiz</NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
