import { useState } from 'react';
import Header from '../components/layout/Header';
import { leaveRequests } from '../data/mockData';
import { CheckCircle, XCircle, Clock, Calendar, ChevronDown } from 'lucide-react';

const typeMap = {
  annual: { label: "Yillik ta'til", bg: 'bg-blue-100', text: 'text-blue-700' },
  sick: { label: 'Kasallik', bg: 'bg-red-100', text: 'text-red-700' },
  personal: { label: 'Shaxsiy', bg: 'bg-purple-100', text: 'text-purple-700' },
  maternity: { label: "Tug'ruq", bg: 'bg-pink-100', text: 'text-pink-700' },
};

const statusMap = {
  pending: { label: 'Kutilmoqda', bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock },
  approved: { label: 'Tasdiqlandi', bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle },
  rejected: { label: 'Rad etildi', bg: 'bg-red-100', text: 'text-red-700', icon: XCircle },
};

export default function Leave() {
  const [requests, setRequests] = useState(leaveRequests);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter);

  const approve = (id) => setRequests(r => r.map(x => x.id === id ? { ...x, status: 'approved' } : x));
  const reject = (id) => setRequests(r => r.map(x => x.id === id ? { ...x, status: 'rejected' } : x));

  const pending = requests.filter(r => r.status === 'pending').length;
  const approved = requests.filter(r => r.status === 'approved').length;
  const totalDays = requests.filter(r => r.status === 'approved').reduce((s, r) => s + r.days, 0);

  return (
    <div>
      <Header title="Ta'til boshqaruvi" subtitle="So'rovlarni ko'rib chiqing va tasdiqlang" action={{ label: "So'rov yuborish", onClick: () => {} }} />
      <div className="p-8 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center">
              <Clock size={20} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-600">{pending}</p>
              <p className="text-sm text-slate-500">Kutilayotgan so'rovlar</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center">
              <CheckCircle size={20} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-emerald-600">{approved}</p>
              <p className="text-sm text-slate-500">Tasdiqlangan</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500 flex items-center justify-center">
              <Calendar size={20} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{totalDays}</p>
              <p className="text-sm text-slate-500">Jami ta'til kunlari</p>
            </div>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {[
            { value: 'all', label: 'Barchasi' },
            { value: 'pending', label: 'Kutilmoqda' },
            { value: 'approved', label: 'Tasdiqlangan' },
            { value: 'rejected', label: 'Rad etilgan' },
          ].map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${filter === f.value ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Leave cards */}
        <div className="space-y-3">
          {filtered.map(req => {
            const { label: statusLabel, bg: statusBg, text: statusText, icon: StatusIcon } = statusMap[req.status];
            const { label: typeLabel, bg: typeBg, text: typeText } = typeMap[req.type] || typeMap.personal;
            return (
              <div key={req.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {req.employeeName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="font-semibold text-slate-900">{req.employeeName}</p>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeBg} ${typeText}`}>{typeLabel}</span>
                        <span className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${statusBg} ${statusText}`}>
                          <StatusIcon size={10} /> {statusLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={13} />
                          {req.startDate} – {req.endDate}
                        </span>
                        <span className="font-semibold text-slate-700">{req.days} kun</span>
                        <span>"{req.reason}"</span>
                      </div>
                    </div>
                  </div>
                  {req.status === 'pending' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => approve(req.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-colors"
                      >
                        <CheckCircle size={13} /> Tasdiqlash
                      </button>
                      <button
                        onClick={() => reject(req.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-xl transition-colors"
                      >
                        <XCircle size={13} /> Rad etish
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
