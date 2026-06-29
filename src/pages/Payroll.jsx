import Header from '../components/layout/Header';
import { employees } from '../data/mockData';
import { DollarSign, TrendingUp, Users, Download, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun'];
const payrollData = months.map((month, i) => ({
  month,
  gross: Math.round((85 + i * 2) * 1e6 / 1e6),
  net: Math.round((72 + i * 1.7) * 1e6 / 1e6),
}));

export default function Payroll() {
  const totalSalary = employees.reduce((s, e) => s + e.salary, 0);
  const avgSalary = Math.round(totalSalary / employees.length);

  return (
    <div>
      <Header title="Ish haqi" subtitle="Iyun 2024 oylik hisoboti" action={{ label: "Ish haqi to'lash", onClick: () => {} }} />
      <div className="p-8 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Jami ish haqi fondi", value: `${(totalSalary / 1e6).toFixed(1)}M so'm`, icon: DollarSign, color: 'bg-blue-500' },
            { label: "O'rtacha ish haqi", value: `${(avgSalary / 1e6).toFixed(1)}M so'm`, icon: TrendingUp, color: 'bg-violet-500' },
            { label: "Xodimlar soni", value: employees.length, icon: Users, color: 'bg-emerald-500' },
            { label: "To'langan", value: `${employees.filter(e => e.status === 'active').length}`, icon: CheckCircle, color: 'bg-amber-500' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center flex-shrink-0`}>
                <s.icon size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-slate-800">Ish haqi trendi</h3>
              <p className="text-xs text-slate-400">Million so'm hisobida</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-500" />Brutto</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-emerald-500" />Netto</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={payrollData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: 12 }} formatter={v => `${v}M so'm`} />
              <Bar dataKey="gross" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Brutto" />
              <Bar dataKey="net" fill="#10b981" radius={[6, 6, 0, 0]} name="Netto" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Payroll table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Iyun 2024 — Xodimlar ish haqi</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
              <Download size={14} /> Yuklab olish
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  {['Xodim', "Bo'lim", 'Asosiy ish haqi', 'Soliq (12%)', 'Netto', 'Status'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => {
                  const tax = Math.round(emp.salary * 0.12);
                  const net = emp.salary - tax;
                  const paid = emp.status === 'active' || emp.status === 'on_leave';
                  return (
                    <tr key={emp.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                            {emp.avatar}
                          </div>
                          <p className="text-sm font-semibold text-slate-800">{emp.name}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{emp.department}</td>
                      <td className="px-5 py-3.5 text-sm font-medium text-slate-700">{emp.salary.toLocaleString()} so'm</td>
                      <td className="px-5 py-3.5 text-sm text-red-500">-{tax.toLocaleString()} so'm</td>
                      <td className="px-5 py-3.5 text-sm font-bold text-slate-900">{net.toLocaleString()} so'm</td>
                      <td className="px-5 py-3.5">
                        {paid
                          ? <span className="flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full w-fit"><CheckCircle size={11} /> To'landi</span>
                          : <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">Faol emas</span>
                        }
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
