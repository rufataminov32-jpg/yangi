import Header from '../components/layout/Header';
import { employees, leaveRequests, jobOpenings, attendanceData, salaryData, recentActivity, announcements } from '../data/mockData';
import { Users, Clock, Calendar, Briefcase, TrendingUp, TrendingDown, ArrowUpRight, CheckCircle2, AlertCircle, Info, Megaphone } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const departmentColors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];

function StatCard({ label, value, change, icon: Icon, color, sub }) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(change)}%
        </span>
      </div>
      <div>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        <p className="text-sm text-slate-500 mt-0.5">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

function ActivityIcon({ type }) {
  const map = {
    hire: { bg: 'bg-blue-100', color: 'text-blue-600', icon: Users },
    leave: { bg: 'bg-amber-100', color: 'text-amber-600', icon: Calendar },
    payroll: { bg: 'bg-emerald-100', color: 'text-emerald-600', icon: CheckCircle2 },
    recruit: { bg: 'bg-purple-100', color: 'text-purple-600', icon: Briefcase },
    performance: { bg: 'bg-pink-100', color: 'text-pink-600', icon: TrendingUp },
  };
  const { bg, color, icon: Icon } = map[type] || map.hire;
  return <div className={`w-8 h-8 rounded-full ${bg} flex items-center justify-center flex-shrink-0`}><Icon size={14} className={color} /></div>;
}

function AnnouncementBadge({ priority }) {
  const map = { high: 'bg-red-100 text-red-600', medium: 'bg-amber-100 text-amber-600', low: 'bg-slate-100 text-slate-500' };
  const labels = { high: 'Muhim', medium: "O'rta", low: 'Past' };
  return <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[priority]}`}>{labels[priority]}</span>;
}

export default function Dashboard() {
  const activeCount = employees.filter(e => e.status === 'active').length;
  const pendingLeaves = leaveRequests.filter(l => l.status === 'pending').length;
  const openJobs = jobOpenings.filter(j => j.status === 'active').length;
  const presentToday = 10;

  const deptData = [
    { name: 'Engineering', value: 4 },
    { name: 'Marketing', value: 2 },
    { name: 'Sales', value: 2 },
    { name: 'HR', value: 2 },
    { name: 'Finance', value: 1 },
    { name: 'Design', value: 1 },
  ];

  return (
    <div>
      <Header title="Dashboard" subtitle="Xush kelibsiz, Gulnora! Bugun yaxshi ish kuni." />
      <div className="p-8 space-y-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Jami xodimlar" value={employees.length} change={8} icon={Users} color="bg-blue-500" sub={`${activeCount} faol`} />
          <StatCard label="Bugun davomati" value={`${presentToday}/12`} change={-5} icon={Clock} color="bg-violet-500" sub="1 kech keldi" />
          <StatCard label="Ta'til so'rovlari" value={pendingLeaves} change={20} icon={Calendar} color="bg-amber-500" sub="Ko'rib chiqilmoqda" />
          <StatCard label="Ochiq vakansiyalar" value={openJobs} change={15} icon={Briefcase} color="bg-emerald-500" sub="138 ariza" />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Salary trend */}
          <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-slate-800">Ish haqi trendi</h3>
                <p className="text-xs text-slate-400">Million so'm (2024)</p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-600 font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                <TrendingUp size={11} /> +15.3%
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={salaryData}>
                <defs>
                  <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontSize: 12 }} />
                <Area type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2.5} fill="url(#salaryGrad)" dot={{ fill: '#3b82f6', r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Department pie */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-1">Bo'limlar</h3>
            <p className="text-xs text-slate-400 mb-3">Xodimlar taqsimoti</p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={deptData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                  {deptData.map((_, i) => <Cell key={i} fill={departmentColors[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12, border: '1px solid #e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-1">
              {deptData.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: departmentColors[i] }} />
                    <span className="text-slate-600">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-700">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Attendance + Activity + Announcements */}
        <div className="grid grid-cols-3 gap-4">
          {/* Attendance bar */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-1">Haftalik davomat</h3>
            <p className="text-xs text-slate-400 mb-4">Bu hafta statistikasi</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={attendanceData} barSize={10}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12, border: '1px solid #e2e8f0' }} />
                <Bar dataKey="present" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Keldi" />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Kelmadi" />
                <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Kech" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">So'nggi faollik</h3>
            <div className="space-y-3">
              {recentActivity.map(a => (
                <div key={a.id} className="flex items-start gap-3">
                  <ActivityIcon type={a.type} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 leading-tight">{a.action}</p>
                    <p className="text-xs text-slate-400">{a.person}</p>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">{a.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Megaphone size={16} className="text-blue-500" />
              <h3 className="font-semibold text-slate-800">E'lonlar</h3>
            </div>
            <div className="space-y-3">
              {announcements.map(a => (
                <div key={a.id} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 leading-tight mb-1">{a.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">{a.date}</span>
                      <AnnouncementBadge priority={a.priority} />
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-slate-400 flex-shrink-0 mt-0.5" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top performers */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800">Top xodimlar (Performance)</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Hammasini ko'rish →</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {employees.sort((a, b) => b.performance - a.performance).slice(0, 6).map(emp => (
              <div key={emp.id} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                  {emp.avatar}
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">{emp.name.split(' ')[0]}</p>
                  <p className="text-xs text-slate-400">{emp.department}</p>
                </div>
                <div className="w-full">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Ball</span>
                    <span className="font-bold text-slate-800">{emp.performance}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200">
                    <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${emp.performance}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
