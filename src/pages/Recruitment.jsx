import { useState } from 'react';
import Header from '../components/layout/Header';
import { jobOpenings } from '../data/mockData';
import { Briefcase, Users, Clock, MapPin, Building2, ExternalLink, Search } from 'lucide-react';

const typeMap = {
  'full-time': { label: 'To\'liq stavka', bg: 'bg-blue-100', text: 'text-blue-700' },
  'contract': { label: 'Shartnoma', bg: 'bg-purple-100', text: 'text-purple-700' },
  'part-time': { label: 'Yarim stavka', bg: 'bg-amber-100', text: 'text-amber-700' },
};

const candidates = [
  { id: 1, name: "Bobur Nazarov", position: "Senior React Developer", stage: "Intervyu", score: 85, avatar: "BN" },
  { id: 2, name: "Zulfiya Karimova", position: "Product Manager", stage: "Test topshiriq", score: 72, avatar: "ZK" },
  { id: 3, name: "Akbar Toshev", position: "Senior React Developer", stage: "HR suhbati", score: 90, avatar: "AT" },
  { id: 4, name: "Munira Yusupova", position: "Digital Marketing Specialist", stage: "Taklif", score: 88, avatar: "MY" },
  { id: 5, name: "Dilshod Rahimov", position: "Sales Representative", stage: "Suhbat", score: 65, avatar: "DR" },
];

const stages = ["Ariza", "HR suhbati", "Test topshiriq", "Intervyu", "Taklif"];

function KanbanColumn({ stage, items }) {
  const stageColors = {
    "Ariza": "bg-slate-100 text-slate-600",
    "HR suhbati": "bg-blue-100 text-blue-700",
    "Test topshiriq": "bg-purple-100 text-purple-700",
    "Intervyu": "bg-amber-100 text-amber-700",
    "Taklif": "bg-emerald-100 text-emerald-700",
  };
  return (
    <div className="flex-1 min-w-0">
      <div className={`flex items-center gap-2 mb-3 px-3 py-1.5 rounded-lg ${stageColors[stage]}`}>
        <span className="text-xs font-semibold">{stage}</span>
        <span className="ml-auto w-5 h-5 rounded-full bg-white/60 flex items-center justify-center text-xs font-bold">{items.length}</span>
      </div>
      <div className="space-y-2">
        {items.map(c => (
          <div key={c.id} className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                {c.avatar}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">{c.name}</p>
                <p className="text-xs text-slate-400 truncate">{c.position.split(' ').slice(0, 2).join(' ')}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">Ball: {c.score}</span>
              <div className="h-1.5 w-16 rounded-full bg-slate-100">
                <div className="h-1.5 rounded-full bg-blue-500" style={{ width: `${c.score}%` }} />
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center text-xs text-slate-400">Bo'sh</div>
        )}
      </div>
    </div>
  );
}

export default function Recruitment() {
  const [search, setSearch] = useState('');
  const [view, setView] = useState('jobs'); // jobs | pipeline

  const filtered = jobOpenings.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.department.toLowerCase().includes(search.toLowerCase())
  );

  const totalApplicants = jobOpenings.reduce((s, j) => s + j.applicants, 0);

  return (
    <div>
      <Header title="Yollash" subtitle="Vakansiyalar va nomzodlar boshqaruvi" action={{ label: "Vakansiya qo'shish", onClick: () => {} }} />
      <div className="p-8 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Ochiq vakansiyalar', value: jobOpenings.length, icon: Briefcase, color: 'bg-blue-500' },
            { label: 'Jami arizalar', value: totalApplicants, icon: Users, color: 'bg-violet-500' },
            { label: 'O\'rtacha muddat', value: '18 kun', icon: Clock, color: 'bg-amber-500' },
            { label: 'Nomzodlar pipeline', value: candidates.length, icon: Building2, color: 'bg-emerald-500' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center`}>
                <s.icon size={20} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View toggle + search */}
        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Vakansiya qidirish..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <div className="flex gap-1 bg-white border border-slate-200 p-1 rounded-xl">
            {[{ value: 'jobs', label: 'Vakansiyalar' }, { value: 'pipeline', label: 'Pipeline' }].map(v => (
              <button key={v.value} onClick={() => setView(v.value)} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${view === v.value ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {view === 'jobs' ? (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(job => {
              const { label: typeLabel, bg, text } = typeMap[job.type] || typeMap['full-time'];
              return (
                <div key={job.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center">
                      <Briefcase size={20} className="text-blue-600" />
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${bg} ${text}`}>{typeLabel}</span>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{job.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="flex items-center gap-1"><Building2 size={11} /> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
                  </div>
                  <p className="text-sm font-semibold text-blue-600 mb-3">{job.salary}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Users size={12} />
                      <span className="font-semibold text-slate-700">{job.applicants}</span> ariza
                    </div>
                    <span className="text-xs text-slate-400">Muddat: {job.deadline}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Nomzodlar pipeline</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {stages.map(stage => (
                <KanbanColumn
                  key={stage}
                  stage={stage}
                  items={candidates.filter(c => c.stage === stage)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
