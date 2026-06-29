import Header from '../components/layout/Header';
import { employees } from '../data/mockData';
import { TrendingUp, Star, Award, Target } from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';

const skills = ['Texnik', 'Muloqot', 'Hamkorlik', 'Tashabbuskorlik', "Vaqt boshqaruvi", 'Sifat'];

function getSkillData(emp) {
  return skills.map((s, i) => ({
    subject: s,
    score: Math.min(100, emp.performance - 5 + Math.floor(Math.sin(emp.id * i) * 10 + 10)),
  }));
}

function StarRating({ score }) {
  const stars = Math.round(score / 20);
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={12} className={i <= stars ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'} />
      ))}
    </div>
  );
}

export default function Performance() {
  const sorted = [...employees].sort((a, b) => b.performance - a.performance);
  const avg = Math.round(employees.reduce((s, e) => s + e.performance, 0) / employees.length);

  return (
    <div>
      <Header title="Performance baholash" subtitle="Xodimlar ishlash ko'rsatkichlari" action={{ label: "Baholash boshlash", onClick: () => {} }} />
      <div className="p-8 space-y-5">
        {/* Top stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "O'rtacha ball", value: `${avg}/100`, icon: TrendingUp, color: 'bg-blue-500' },
            { label: "Eng yuqori ball", value: `${sorted[0]?.performance}/100`, icon: Award, color: 'bg-amber-500' },
            { label: 'Maqsad bajarildi', value: '78%', icon: Target, color: 'bg-emerald-500' },
            { label: 'Baholanganlar', value: employees.length, icon: Star, color: 'bg-violet-500' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center`}>
                <s.icon size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Leaderboard + Radar */}
        <div className="grid grid-cols-3 gap-4">
          {/* Leaderboard */}
          <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-4">Reyting jadvali</h3>
            <div className="space-y-3">
              {sorted.map((emp, i) => (
                <div key={emp.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                    ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-slate-200 text-slate-600' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500'}`}>
                    {i + 1}
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {emp.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold text-slate-800">{emp.name}</p>
                      <span className="text-sm font-bold text-slate-900">{emp.performance}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-100">
                        <div
                          className={`h-2 rounded-full transition-all ${emp.performance >= 90 ? 'bg-emerald-500' : emp.performance >= 80 ? 'bg-blue-500' : 'bg-amber-400'}`}
                          style={{ width: `${emp.performance}%` }}
                        />
                      </div>
                      <StarRating score={emp.performance} />
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{emp.department} · {emp.position}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Radar chart for top performer */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-1">Ko'nikma tahlili</h3>
            <p className="text-xs text-slate-400 mb-2">{sorted[0]?.name}</p>
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xl font-bold shadow-lg mb-2">
                {sorted[0]?.avatar}
              </div>
              <div className="flex items-center gap-1">
                <Award size={14} className="text-amber-500" />
                <span className="text-sm font-semibold text-amber-600">Eng yaxshi xodim</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={getSkillData(sorted[0] || employees[0])}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Radar dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip contentStyle={{ borderRadius: '10px', fontSize: 12, border: '1px solid #e2e8f0' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
