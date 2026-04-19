"use client";

export default function PatientDashboard() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-container p-10 text-on-primary">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-3xl font-bold font-headline mb-2">Welcome back, Sarah Jenkins</h2>
          <p className="text-on-primary/80 font-body leading-relaxed">
            Your health summary is up to date. You have a telehealth appointment scheduled for today at 2:00 PM.
          </p>
          <div className="mt-6 flex gap-3">
            <button className="bg-white text-primary px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-opacity-90 transition-all">View Health Profile</button>
            <button className="bg-primary-container/30 backdrop-blur-sm border border-white/20 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/10 transition-all">Download Records</button>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 -mr-20"></div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
          </div>
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Upcoming Appointments</p>
            <p className="text-2xl font-bold text-on-surface">02</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
          </div>
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Pending Consultations</p>
            <p className="text-2xl font-bold text-on-surface">01</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-on-secondary-container">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>prescriptions</span>
          </div>
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Active Prescriptions</p>
            <p className="text-2xl font-bold text-on-surface">04</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold tracking-tight text-on-surface">Main Action</h3>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm relative overflow-hidden group border border-outline-variant/5">
            <div className="absolute top-0 right-0 p-8 text-6xl text-primary/5 font-black uppercase pointer-events-none group-hover:text-primary/10 transition-colors">Telehealth</div>
            <div className="relative z-10">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full mb-6 inline-block">Confirmed - Today</span>
              <div className="flex flex-col md:flex-row md:items-center gap-8 mb-8">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg">
                  <img alt="Doctor profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB57Xnqc7qIzfztS9lvculm0TMe57LN14aAGJ9xUsYi2VFGl9IzLseTbto3oUihZH_-KZ2Rt5jURrVs66TnPgo0wE8KoMjnYhMYk7qPHxKKv-49FSgvFQNyT6a8WiUZZzRGSCFRwGGSUz98mqcfTZksKE8vQMh6j7OCRSOKi-grhh7TSSzH7J64I0yCYh5ROUtO0RJJTFpKRr3kb3MUs1TeBx0XCNF7f3iZ-vLJwpUKCLeRe4EDZG1Q8-jI2jW_FM8J2riZc3fZUqQ"/>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-on-surface mb-1">Dr. Michael Sterling</h4>
                  <p className="text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">stethoscope</span>
                    Chief Surgeon • Cardiovascular Specialist
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-primary font-semibold">
                      <span className="material-symbols-outlined">schedule</span>
                      <span>2:00 PM (45 mins)</span>
                    </div>
                    <div className="flex items-center gap-2 text-on-surface-variant">
                      <span className="material-symbols-outlined">videocam</span>
                      <span>Virtual Clinic Room 4</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="flex-1 md:flex-none px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all active:scale-95">
                  <span className="material-symbols-outlined">video_call</span>
                  Join Video Call
                </button>
                <button className="flex-1 md:flex-none px-8 py-3 bg-surface-container-high text-on-surface font-semibold rounded-xl hover:bg-surface-variant transition-all active:scale-95">
                  Reschedule
                </button>
                <button className="flex-1 md:flex-none px-8 py-3 text-error font-semibold rounded-xl hover:bg-error-container/20 transition-all">
                  Cancel
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary">analytics</span>
                Vitals Summary
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Blood Pressure</span>
                  <span className="text-sm font-bold text-on-secondary-container bg-secondary-container/30 px-2 py-0.5 rounded">120/80 Healthy</span>
                </div>
                <div className="w-full bg-surface-container rounded-full h-1.5">
                  <div className="bg-secondary h-1.5 rounded-full" style={{ width: "70%" }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Heart Rate</span>
                  <span className="text-sm font-bold text-on-secondary-container bg-secondary-container/30 px-2 py-0.5 rounded">72 bpm</span>
                </div>
                <div className="w-full bg-surface-container rounded-full h-1.5">
                  <div className="bg-secondary h-1.5 rounded-full" style={{ width: "45%" }}></div>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
              <h4 className="font-bold mb-4 flex items-center gap-2 text-on-surface">
                <span className="material-symbols-outlined text-primary">pill</span>
                Upcoming Dose
              </h4>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <span className="material-symbols-outlined text-primary">medication</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Lisinopril 10mg</p>
                  <p className="text-xs text-on-surface-variant">Take with water at 8:00 PM</p>
                </div>
              </div>
              <button className="w-full mt-6 py-2 border border-outline-variant/30 text-xs font-bold rounded-lg hover:bg-surface-container-low transition-colors text-on-surface">
                Set Reminder
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-bold tracking-tight text-on-surface">Recent Activity</h3>
            <button className="text-xs font-bold text-primary hover:underline">View All</button>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10 divide-y divide-outline-variant/5">
            <div className="p-5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <span className="material-symbols-outlined text-blue-500 bg-blue-50 p-2 rounded-full text-lg">lab_research</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Lab Results Ready</p>
                  <p className="text-xs text-on-surface-variant mt-1">Your blood panel results from Oct 12 are now available for review.</p>
                  <p className="text-[10px] uppercase font-bold text-outline mt-2">2 hours ago</p>
                </div>
              </div>
            </div>

            <div className="p-5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <span className="material-symbols-outlined text-emerald-500 bg-emerald-50 p-2 rounded-full text-lg">check_circle</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Prescription Refill</p>
                  <p className="text-xs text-on-surface-variant mt-1">Pharmacy has confirmed your prescription for Amoxicillin is ready.</p>
                  <p className="text-[10px] uppercase font-bold text-outline mt-2">Yesterday</p>
                </div>
              </div>
            </div>

            <div className="p-5 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer">
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <span className="material-symbols-outlined text-amber-500 bg-amber-50 p-2 rounded-full text-lg">medical_information</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">Consultation Request</p>
                  <p className="text-xs text-on-surface-variant mt-1">Dr. Sarah Lopez requested a follow-up for your physical therapy.</p>
                  <p className="text-[10px] uppercase font-bold text-outline mt-2">Oct 10, 2023</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
            <p className="text-sm font-bold text-primary mb-2">Need Help?</p>
            <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">Our clinical concierge is available 24/7 for technical support or scheduling queries.</p>
            <button className="w-full bg-white border border-primary/20 py-2 rounded-lg text-xs font-bold text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
              Chat with Support
            </button>
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 600" }}>add</span>
        </button>
      </div>
    </div>
  );
}