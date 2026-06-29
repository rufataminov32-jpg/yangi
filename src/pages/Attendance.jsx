import { useState } from 'react';
import Header from '../components/layout/Header';
import { employees } from '../data/mockData';
import { Clock, CheckCircle2, XCircle, AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';

const today = new Date();
const days = ['Dush', 'Sesh', 'Chor', 'Pay', 'Juma', 'Shan', 'Yak'];
const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];

function generateAttendance(empId) {
  const statuses = ['present', 'present', 'present', 'late', 'absent', 'present', 'present'];
  return statuses[empId % 7];
}

const attendanceRecords = employees.map(emp => ({
  ...emp,
  status: generateAttendance(emp.id),
  checkIn: emp.id % 7 === 3 ? null : `0${8 + (emp.id % 2)}:${emp.id % 7 === 4 ? '45' : '00'}`,
  checkOut: emp.id % 7 === 3 ? null : `17:${emp.id % 2 === 0 ? '00' : '30'}`,
  hours: emp.id % 7 === 3 ? 0 : 8 + (emp.id % 2 === 0 ? 0.5 : 0),
}));

const statusMap = {
  present: { label: 'Keldi', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-100 text-emerald-700' },
  late: { label: 'Kech keldi', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-100 text-amber-700' },
  absent: { label: 'Kelmadi', icon: XCircle, color: 'text-red-500', bg: 'bg-red-100 text-red-700' },
};

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const present = attendanceRecords.filter(r => r.status === 'present').length;
  const late = attendanceRecords.filter(r => r.status === 'late').length;
  const absent = attendanceRecords.filter(r => r.status === 'absent').length;

  return (
    <div>
      <Header title="Davomat" subtitle={`${today.toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`} />
      <div className="p-8 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Jami xodimlar', value: employees.length, color: 'bg-blue-500', textColor: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Keldi', value: present, color: 'bg-emerald-500', textColor: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Kech keldi', value: late, color: 'bg-amber-500', textColor: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Kelmadi', value: absent, color: 'bg-red-500', textColor: 'text-red-600', bg: 'bg-red-50' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${s.color} flex items-center justify-center`}>
                <Clock size={20} className="text-white" />
              </div>
              <div>
                <p className={`text-2xl font-bold ${s.textColor}`}>{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Attendance table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Bugungi davomat</h3>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <ChevronLeft size={16} className="text-slate-500" />
              </button>
              <span className="text-sm font-medium text-slate-700">
                {months[today.getMonth()]} {today.getDate()}, {today.getFullYear()}
              </span>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <ChevronRight size={16} className="text-slate-500" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  {['Xodim', "Bo'lim", 'Kirish', 'Chiqish', 'Ish soat', 'Status'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((rec, i) => {
                  const { icon: Icon, bg } = statusMap[rec.status];
                  return (
                    <tr key={rec.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                            {rec.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{rec.name}</p>
                            <p className="text-xs text-slate-400">{rec.position}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{rec.department}</td>
                      <td className="px-5 py-3.5 text-sm font-mono text-slate-700">{rec.checkIn || '—'}</td>
                      <td className="px-5 py-3.5 text-sm font-mono text-slate-700">{rec.checkOut || '—'}</td>
                      <td className="px-5 py-3.5 text-sm font-semibold text-slate-700">{rec.hours ? `${rec.hours}s` : '—'}</td>
                      <td className="px-5 py-3.5">
                        <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full w-fit ${bg}`}>
                          <Icon size={11} />
                          {statusMap[rec.status].label}
                        </span>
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
