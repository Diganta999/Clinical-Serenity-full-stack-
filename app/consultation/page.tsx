"use client";

import { useEffect, useState } from "react";

export default function Consultation() {
  const [timer, setTimer] = useState("14:22");

  return (
    <div className="flex flex-col h-screen bg-slate-900 overflow-hidden font-sans">
      <header className="absolute top-0 w-full z-50 bg-slate-950/20 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-6 h-16 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <span className="text-xl font-black text-white font-headline tracking-tighter">Clinical Serenity</span>
          <div className="h-4 w-[1px] bg-white/20"></div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Secure Session</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center">
          <span className="font-headline text-sm font-bold text-white">Consultation: Dr. Julianne Moore</span>
          <span className="text-[11px] text-primary font-black animate-pulse">{timer} / 30:00</span>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="hidden md:flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full border border-white/10">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></div>
            <span className="text-[10px] font-bold text-white/90 uppercase tracking-tighter">Live Recording</span>
          </div>
          <button className="p-2 rounded-xl hover:bg-white/10 transition-all text-white/70">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-8 h-8 rounded-full ring-2 ring-primary/30 overflow-hidden shadow-lg shadow-black/40">
            <img alt="Doctor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-ibtLWCqETeNFb8drTtgjyHMmLiicecaobYeqFo3kQq1EmNovwm3wZXNb-2WDMsuvwYsq7LgRZ0cE_XIfEieyab_xwWaUOt0r92lLe8zzDseVl3EuhMaIspDY-nolJJf9HNXHG9mHZ9Y_VpgJ5ISIboXyMeKQhSEn4SXRuCQI-MDuG2uZH1ZAQTvPBbsDhB2_tl50HLcYMI9savdUJlvQyqduy16CD1-erT4V64j2uV9fhVhycQ-LS1lIGVvAbLURY-OvjGGGBWw"/>
          </div>
        </div>
      </header>

      <div className="flex-1 flex pt-16 h-full relative">
        <div className="flex-1 relative bg-slate-950 overflow-hidden">
          <div className="w-full h-full relative">
            <img alt="Doctor Video Feed" className="w-full h-full object-cover opacity-90 scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwxgGQWPdimwKWl86SVz39n77udx_kml7VAyqkvmCq9IprRYX7i1nd9r0GTPKQzKKEVdz-9RKItsQHKH79dkUIMcRe52bQ0T8hK0k5a1xJlI0vWrebHLjNq7QQfuQ5S0ManMpCS25AQ4XowzbePVPT_18OI8oUSXFkBsZj1LMcxMvKa02z5woc4shHJmtdzFhswrtB5zddKZYnKoAok4ON6dUxlrz_Ip5lInSXBJhyG8SH-i7UmvrSfq0YNb8z8Ad_ePEX5oMZ2oc"/>
            
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20"></div>

            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <div className="bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>signal_cellular_alt</span>
                <span className="text-white text-xs font-bold uppercase tracking-widest">Excellent Connection</span>
              </div>
            </div>

            <div className="absolute top-6 right-6 w-48 aspect-video rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 group ring-4 ring-black/20">
              <img alt="Patient View" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5zPi4yj03zUUKWh_noxA97o9TE0yGUX8IM4fx9d263TTP5tsR7pxXwTMcLsSm3KMOhs0P8id51Rs01u_pyP8V_XjJwSUvm4Jwpj2pVaVFyzJXngGjWZUeV2o7HIONEywygMn9jNLvZTHN7GDF59v_QVmoMbkAQanNiy65bdetQpk8UPqgLYNQVsaoIq_KFkVbwK4isKiHKkNAmDJQRt1PG5JK16eAGQyAbEeuwRxdTgqYa67z8XJfCokJfkH-CF-DR_i_BJ0haJQ"/>
              <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-slate-900/60 backdrop-blur-sm rounded text-[10px] text-white font-bold uppercase tracking-widest border border-white/10">You</div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50 bg-slate-900/80 backdrop-blur-2xl shadow-2xl ring-1 ring-white/10 rounded-full px-8 py-4">
            {[
              { icon: 'mic', label: 'Mute', active: false },
              { icon: 'videocam', label: 'Camera', active: true },
              { icon: 'chat', label: 'Chat', active: false },
              { icon: 'present_to_all', label: 'Share', active: false },
            ].map(control => (
              <button key={control.label} className="flex flex-col items-center justify-center text-white/70 gap-1 hover:text-white transition-all px-3 py-1 rounded-2xl group">
                <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${control.active ? 'text-primary' : ''}`}>{control.icon}</span>
                <span className="text-[9px] font-bold uppercase tracking-widest">{control.label}</span>
              </button>
            ))}
            <button className="bg-error text-white rounded-full p-5 hover:bg-error/80 active:scale-95 duration-150 shadow-xl shadow-error/30 flex flex-col items-center gap-1 group">
              <span className="material-symbols-outlined text-2xl group-hover:-rotate-90 transition-transform">call_end</span>
            </button>
          </div>
        </div>

        <aside className="hidden lg:flex w-96 bg-surface-container-low border-l border-outline-variant/5 flex-col shadow-inner">
          <div className="flex p-4 gap-2 border-b border-outline-variant/10">
            <button className="flex-1 py-3 px-4 rounded-xl bg-surface-container-lowest text-primary text-xs font-bold shadow-sm flex items-center justify-center gap-2 border border-primary/10">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>medical_information</span>
              Medical History
            </button>
            <button className="flex-1 py-3 px-4 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-colors text-xs font-bold flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-sm">chat_bubble</span>
              Chat
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 pb-24 space-y-10 custom-scrollbar">
            <section className="space-y-4">
              <div className="flex justify-between items-end">
                <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface">Recent Vitals</h3>
                <span className="text-[10px] text-on-surface-variant font-bold">2h ago</span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { label: 'Heart Rate', value: '72', unit: 'BPM', icon: 'favorite', color: 'text-primary' },
                  { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', icon: 'water_drop', color: 'text-primary' },
                ].map((vital, idx) => (
                  <div key={idx} className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`material-symbols-outlined ${vital.color} text-base`}>{vital.icon}</span>
                      <span className="text-[10px] uppercase font-black tracking-widest text-on-surface-variant">{vital.label}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-on-surface tracking-tighter">{vital.value}</span>
                      <span className="text-xs text-on-surface-variant font-bold">{vital.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface">Active Medications</h3>
              <div className="space-y-3">
                {[
                  { name: 'Lisinopril', dose: '10mg • Once Daily', status: 'Stable', statusColor: 'bg-secondary-container text-on-secondary-container' },
                  { name: 'Metformin', dose: '500mg • Twice Daily', status: 'Ongoing', statusColor: 'bg-surface-variant text-on-surface-variant' },
                ].map((med, idx) => (
                  <div key={idx} className="bg-surface-container-lowest p-4 rounded-2xl flex items-center justify-between border border-outline-variant/5 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary border border-primary/5">
                        <span className="material-symbols-outlined text-xl">medication</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-on-surface">{med.name}</h4>
                        <p className="text-xs font-medium text-on-surface-variant">{med.dose}</p>
                      </div>
                    </div>
                    <span className={`${med.statusColor} text-[9px] font-black px-2 py-1 rounded uppercase tracking-tighter`}>{med.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 shadow-inner">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>stylus_note</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Session Notes</h3>
                </div>
                <textarea className="w-full bg-transparent border-0 border-b border-primary/20 focus:ring-0 focus:border-primary text-sm p-0 placeholder:text-slate-400 min-h-[120px] resize-none leading-relaxed font-medium" placeholder="Start typing your private notes here..."></textarea>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-[10px] text-on-surface-variant font-bold italic opacity-60">Private to you</span>
                  <button className="text-[10px] font-black uppercase text-primary tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">Auto-Save</button>
                </div>
              </div>
            </section>

            <section className="pb-10 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface">Diagnosis Context</h3>
              <div className="bg-surface-container-lowest rounded-2xl p-4 space-y-4 border border-outline-variant/5 shadow-sm">
                <div className="flex gap-4">
                  <div className="w-1 bg-primary rounded-full"></div>
                  <div>
                    <p className="text-[10px] font-black text-on-surface uppercase tracking-tight mb-1">Primary Condition</p>
                    <p className="text-sm font-bold text-on-surface-variant">Hypertension - Managed</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 bg-outline-variant/30 rounded-full"></div>
                  <div>
                    <p className="text-[10px] font-black text-on-surface uppercase tracking-tight mb-1">Recent Procedures</p>
                    <p className="text-sm font-bold text-on-surface-variant">Blood Panel (02/14)</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}