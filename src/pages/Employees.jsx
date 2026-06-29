import { useState } from 'react';
import Header from '../components/layout/Header';
import { employees, departments } from '../data/mockData';
import { Search, Filter, Mail, Phone, MapPin, MoreHorizontal, Eye, Edit2, Trash2, X, Check } from 'lucide-react';

const statusMap = {
  active: { label: 'Faol', bg: 'bg-emerald-100', text: 'text-emerald-700' },
  on_leave: { label: "Ta'tilda", bg: 'bg-amber-100', text: 'text-amber-700' },
  inactive: { label: 'Faol emas', bg: 'bg-slate-100', text: 'text-slate-500' },
};

function EmployeeModal({ emp, onClose }) {
  if (!emp) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-100 flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {emp.avatar}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{emp.name}</h2>
              <p className="text-slate-500">{emp.position}</p>
              <span className={`mt-1 inline-block text-xs font-medium px-2 py-0.5 rounded-full ${statusMap[emp.status].bg} ${statusMap[emp.status].text}`}>
                {statusMap[emp.status].label}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center">
            <X size={16} className="text-slate-500" />
          </button>
        </div>
        <div className="p-6 grid grid-cols-2 gap-4">
          {[
            { label: 'Email', value: emp.email, icon: Mail },
            { label: 'Telefon', value: emp.phone, icon: Phone },
            { label: 'Joylashuv', value: emp.location, icon: MapPin },
            { label: "Bo'lim", value: emp.department },
            { label: 'Menejer', value: emp.manager },
            { label: "Qo'shilgan sana", value: emp.joinDate },
            { label: 'Ish haqi', value: `${emp.salary.toLocaleString()} so'm` },
            { label: 'Performance', value: `${emp.performance}/100` },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-slate-50 rounded-xl p-3">
              <p className="text-xs text-slate-400 mb-0.5">{label}</p>
              <p className="text-sm font-semibold text-slate-800">{value}</p>
            </div>
          ))}
        </div>
        <div className="px-6 pb-6 flex gap-2">
          <button className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors">
            Tahrirlash
          </button>
          <button className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-xl transition-colors">
            Xabar yuborish
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Employees() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('all');
  const [status, setStatus] = useState('all');
  const [view, setView] = useState('grid'); // grid | table
  const [selected, setSelected] = useState(null);
  const [addOpen, setAddOpen] = useState(false);

  const filtered = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.position.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === 'all' || e.department === dept;
    const matchStatus = status === 'all' || e.status === status;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div>
      <Header title="Xodimlar" subtitle={`${employees.length} ta xodim ro'yxatda`} action={{ label: "Xodim qo'shish", onClick: () => setAddOpen(true) }} />

      <div className="p-8 space-y-5">
        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Ism, lavozim, email..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
            />
          </div>
          <select value={dept} onChange={e => setDept(e.target.value)} className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-700">
            <option value="all">Barcha bo'limlar</option>
            {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-700">
            <option value="all">Barcha statuslar</option>
            <option value="active">Faol</option>
            <option value="on_leave">Ta'tilda</option>
            <option value="inactive">Faol emas</option>
          </select>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
            {['grid', 'table'].map(v => (
              <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${view === v ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}>
                {v === 'grid' ? 'Kartochka' : 'Jadval'}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-500">{filtered.length} ta xodim topildi</p>

        {/* Grid view */}
        {view === 'grid' ? (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(emp => (
              <div key={emp.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group" onClick={() => setSelected(emp)}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold shadow-md">
                      {emp.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{emp.name}</p>
                      <p className="text-xs text-slate-400">{emp.position}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusMap[emp.status].bg} ${statusMap[emp.status].text}`}>
                    {statusMap[emp.status].label}
                  </span>
                </div>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Mail size={12} /> {emp.email}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={12} /> {emp.location} · {emp.department}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Performance</span>
                    <span className="font-bold text-slate-700">{emp.performance}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100">
                    <div className={`h-1.5 rounded-full ${emp.performance >= 90 ? 'bg-emerald-500' : emp.performance >= 75 ? 'bg-blue-500' : 'bg-amber-400'}`} style={{ width: `${emp.performance}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Table view */
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    {['Xodim', "Bo'lim", 'Lavozim', 'Joylashuv', 'Status', 'Performance', 'Ish haqi', ''].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((emp, i) => (
                    <tr key={emp.id} className={`border-b border-slate-50 hover:bg-slate-50 transition-colors ${i % 2 === 0 ? '' : 'bg-slate-50/30'}`}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold shadow">
                            {emp.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{emp.name}</p>
                            <p className="text-xs text-slate-400">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{emp.department}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{emp.position}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{emp.location}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusMap[emp.status].bg} ${statusMap[emp.status].text}`}>
                          {statusMap[emp.status].label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 rounded-full bg-slate-100">
                            <div className={`h-1.5 rounded-full ${emp.performance >= 90 ? 'bg-emerald-500' : emp.performance >= 75 ? 'bg-blue-500' : 'bg-amber-400'}`} style={{ width: `${emp.performance}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-slate-600">{emp.performance}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{(emp.salary / 1000000).toFixed(1)}M</td>
                      <td className="px-5 py-3.5">
                        <button onClick={() => setSelected(emp)} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600">
                          <Eye size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <EmployeeModal emp={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
