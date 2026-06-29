import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, Clock, Calendar, DollarSign,
  TrendingUp, Briefcase, Settings, ChevronRight, Building2, Bell
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/employees', icon: Users, label: 'Xodimlar' },
  { to: '/attendance', icon: Clock, label: 'Davomat' },
  { to: '/leave', icon: Calendar, label: 'Ta\'tillar' },
  { to: '/payroll', icon: DollarSign, label: 'Ish haqi' },
  { to: '/performance', icon: TrendingUp, label: 'Baholash' },
  { to: '/recruitment', icon: Briefcase, label: 'Yollash' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-100 flex flex-col z-40 shadow-sm">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
            <Building2 size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 leading-tight">HRFlow</p>
            <p className="text-xs text-slate-400">v2.0 Pro</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Asosiy</p>
        <ul className="space-y-0.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                  ${isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={18} className={isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'} />
                    <span className="flex-1">{label}</span>
                    {isActive && <ChevronRight size={14} className="text-blue-400" />}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">Sistema</p>
          <ul className="space-y-0.5">
            <li>
              <NavLink to="/settings" className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
                ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`
              }>
                {({ isActive }) => (
                  <>
                    <Settings size={18} className={isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'} />
                    <span>Sozlamalar</span>
                  </>
                )}
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>

      {/* User Profile */}
      <div className="px-3 py-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shadow">
            GY
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">Gulnora Yusupova</p>
            <p className="text-xs text-slate-400 truncate">HR Director</p>
          </div>
          <Bell size={15} className="text-slate-400 flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
