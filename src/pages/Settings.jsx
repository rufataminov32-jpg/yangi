import Header from '../components/layout/Header';
import { Bell, Shield, Globe, Palette, Users, Building2, Save } from 'lucide-react';

const sections = [
  {
    icon: Building2,
    title: 'Kompaniya ma\'lumotlari',
    fields: [
      { label: 'Kompaniya nomi', value: 'TechCorp LLC', type: 'text' },
      { label: 'Manzil', value: 'Toshkent, O\'zbekiston', type: 'text' },
      { label: 'Telefon', value: '+998 71 123 45 67', type: 'tel' },
      { label: 'Email', value: 'hr@techcorp.uz', type: 'email' },
    ]
  },
  {
    icon: Bell,
    title: 'Bildirishnomalar',
    toggles: [
      { label: 'Yangi ta\'til so\'rovi', desc: 'Xodim ta\'til so\'raganda xabar olish', enabled: true },
      { label: "Ish haqi to'landi", desc: 'Ish haqi to\'langandan keyin', enabled: true },
      { label: 'Yangi xodim', desc: 'Yangi xodim qo\'shilganda', enabled: true },
      { label: 'Performance eslatmasi', desc: 'Baholash muddati kelganda', enabled: false },
    ]
  },
  {
    icon: Globe,
    title: 'Til va mintaqa',
    selects: [
      { label: 'Til', value: "O'zbek tili", options: ["O'zbek tili", 'Русский', 'English'] },
      { label: 'Valyuta', value: "O'zbek so'mi (UZS)", options: ["O'zbek so'mi (UZS)", 'US Dollar (USD)', 'Euro (EUR)'] },
      { label: "Vaqt mintaqasi", value: 'Asia/Tashkent (UTC+5)', options: ['Asia/Tashkent (UTC+5)', 'Europe/Moscow (UTC+3)'] },
    ]
  },
];

function Toggle({ enabled, onChange }) {
  return (
    <button onClick={onChange} className={`relative w-10 h-5.5 rounded-full transition-colors ${enabled ? 'bg-blue-600' : 'bg-slate-200'}`}>
      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  );
}

export default function Settings() {
  return (
    <div>
      <Header title="Sozlamalar" subtitle="Tizim va kompaniya sozlamalari" />
      <div className="p-8 space-y-5">
        {sections.map(section => (
          <div key={section.title} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <section.icon size={16} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-800">{section.title}</h3>
            </div>
            <div className="p-6">
              {section.fields && (
                <div className="grid grid-cols-2 gap-4">
                  {section.fields.map(f => (
                    <div key={f.label}>
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">{f.label}</label>
                      <input type={f.type} defaultValue={f.value} className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 text-slate-800" />
                    </div>
                  ))}
                </div>
              )}
              {section.toggles && (
                <div className="space-y-4">
                  {section.toggles.map(t => (
                    <div key={t.label} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{t.label}</p>
                        <p className="text-xs text-slate-400">{t.desc}</p>
                      </div>
                      <Toggle enabled={t.enabled} onChange={() => {}} />
                    </div>
                  ))}
                </div>
              )}
              {section.selects && (
                <div className="grid grid-cols-2 gap-4">
                  {section.selects.map(s => (
                    <div key={s.label}>
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">{s.label}</label>
                      <select defaultValue={s.value} className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 text-slate-800">
                        {s.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-sm shadow-blue-200 transition-all active:scale-95">
            <Save size={15} /> Saqlash
          </button>
        </div>
      </div>
    </div>
  );
}
