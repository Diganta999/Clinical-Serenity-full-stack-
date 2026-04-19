"use client";

export default function Reminders() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="mb-12">
        <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight mb-2">Medication Reminders</h2>
        <p className="text-on-surface-variant text-lg">Manage how and when you receive alerts for your prescriptions.</p>
      </header>

      <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="bg-surface-container-lowest p-8 rounded-xl medical-glow border border-outline-variant/10 flex flex-col space-y-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">notifications_active</span>
              <h3 className="text-xl font-bold font-headline text-on-surface">Reminder Methods</h3>
            </div>
            <div className="space-y-5">
              {[
                { label: 'Push Notifications', icon: 'smartphone', checked: true },
                { label: 'SMS Alerts', icon: 'sms', checked: true },
                { label: 'Email Reminders', icon: 'mail', checked: false },
              ].map((method, idx) => (
                <label key={idx} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-xl">{method.icon}</span>
                    <span className="font-semibold text-on-surface">{method.label}</span>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input defaultChecked={method.checked} className="sr-only peer" type="checkbox"/>
                    <div className="w-11 h-6 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-low p-8 rounded-xl flex flex-col space-y-6 shadow-sm border border-outline-variant/5">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">timer</span>
              <h3 className="text-xl font-bold font-headline text-on-surface">Notification Timing</h3>
            </div>
            <p className="text-on-surface-variant text-sm font-medium">Select how early you want to be notified before a scheduled dose.</p>
            <div className="grid grid-cols-2 gap-3">
              <button className="py-3 px-4 bg-surface-container-lowest text-primary font-bold rounded-lg border-2 border-primary transition-all shadow-sm">15 mins</button>
              <button className="py-3 px-4 bg-surface-container-lowest text-on-surface-variant font-bold rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-all">30 mins</button>
              <button className="py-3 px-4 bg-surface-container-lowest text-on-surface-variant font-bold rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-all">1 hour</button>
              <button className="py-3 px-4 bg-surface-container-lowest text-on-surface-variant font-bold rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-all">At Time</button>
            </div>
          </section>

          <section className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl medical-glow border border-outline-variant/10 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-error">emergency_home</span>
              <h3 className="text-xl font-bold font-headline text-on-surface">Missed Dose Protocol</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-bold text-on-surface">Escalated Alerts</p>
                    <p className="text-sm text-on-surface-variant font-medium">Remind again every 10 minutes if medication is not marked as taken.</p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input defaultChecked className="sr-only peer" type="checkbox"/>
                    <div className="w-11 h-6 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-bold text-on-surface">Emergency Contact Notification</p>
                    <p className="text-sm text-on-surface-variant font-medium">Notify your primary contact if a critical dose is missed by more than 1 hour.</p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input className="sr-only peer" type="checkbox"/>
                    <div className="w-11 h-6 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="md:col-span-2 bg-surface-container-low p-8 rounded-xl shadow-sm border border-outline-variant/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-surface-container-highest rounded-full shadow-sm">
                  <span className="material-symbols-outlined text-primary">bedtime</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-headline text-on-surface">Quiet Hours</h3>
                  <p className="text-on-surface-variant text-sm font-medium">Suppress non-critical reminders during rest.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-1 ml-1">Start Time</label>
                  <input className="bg-surface-container-lowest border border-outline-variant/20 rounded-lg text-primary font-bold px-4 py-2 focus:ring-2 focus:ring-primary shadow-sm outline-none" type="time" defaultValue="22:00"/>
                </div>
                <span className="material-symbols-outlined text-outline-variant mt-4">arrow_forward</span>
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant mb-1 ml-1">End Time</label>
                  <input className="bg-surface-container-lowest border border-outline-variant/20 rounded-lg text-primary font-bold px-4 py-2 focus:ring-2 focus:ring-primary shadow-sm outline-none" type="time" defaultValue="07:00"/>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center justify-end gap-4 pt-8 border-t border-outline-variant/10">
          <button className="w-full md:w-auto px-8 py-3 text-primary font-bold hover:bg-surface-container-high transition-colors rounded-xl">
            Reset to Defaults
          </button>
          <button className="w-full md:w-auto px-12 py-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg hover:shadow-primary/20 transition-all active:scale-95">
            Save Changes
          </button>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 hidden xl:block">
        <div className="bg-surface-container-lowest p-4 rounded-2xl medical-glow border border-outline-variant/10 flex items-center gap-4 max-w-xs shadow-xl animate-in slide-in-from-right duration-500">
          <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm border border-secondary/10">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>health_and_safety</span>
          </div>
          <div>
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-tight">Compliance Score</p>
            <p className="text-xl font-black text-secondary">98% Accurate</p>
          </div>
        </div>
      </div>
    </div>
  );
}