"use client";

import Link from "next/link";

export default function PreCallRoom() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center w-full px-6 py-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight text-primary font-headline">Clinical Serenity</span>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link className="text-on-surface-variant font-bold hover:text-primary transition-colors text-sm uppercase tracking-widest" href="/patient-dashboard">Dashboard</Link>
            <Link className="text-primary font-black border-b-2 border-primary transition-colors text-sm uppercase tracking-widest" href="/book-appointment">Appointments</Link>
            <Link className="text-on-surface-variant font-bold hover:text-primary transition-colors text-sm uppercase tracking-widest" href="/medical-records">Records</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors active:scale-90">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="h-9 w-9 rounded-xl bg-surface-container overflow-hidden border border-outline-variant/20 shadow-sm">
              <img alt="User" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTm5lpzkZ3vxaPEsBWq3tihUgqwzmivWjC8NsaH-A5AdfToLasAeUu8rhzRG-1MgW8sLU1pEERhvIIfjT3WKRffcIVaEc5IkQYsTUXREc7q0wibEfiweHBKAM4rnQho-0MG7cuD1_vfQznweH03Q1TKaS7Uez52kjyK7Kzpmr5hmUgVUENObLEyV0JEPIB5ietKcf6rekLsDjwR1S34fuIXEXpaEwyCXc7RSOtiie5XfWp-Xwg7DkoMmhjAkf7RC3pxyKRVFJxTdg"/>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-28 pb-12 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-2xl ring-1 ring-white/10 group">
              <img alt="Camera preview" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[2000ms]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwcSVLFHszD8G5LgEABTSJExEEfjsgmo7Ig6NLL4nn4f57Tws3RSoU2Q1cW8HG3SRtrjUiU-vP5ug1Wus2oYc5l67meqOQxlzSQq6mBsI8uSmv_u9_HCl0DvYCuQw1VoxT_QYD-ssZkOKKGemKmflzDP7fvcTteJCcKaYF7wG5hqPpKCEvrweZkY-C0rivkA8iEWRzmOSxJfdhrMU0a1NfyTdK9jBkeyeOjtjxxfFnCfcobyA9q7tbU8i3OlAPMQFHtnW791M84g8"/>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20"></div>

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-6 items-center px-8 py-5 bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl">
                <button className="w-14 h-14 flex flex-col items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95 group/btn">
                  <span className="material-symbols-outlined text-2xl group-hover/btn:scale-110 transition-transform">videocam</span>
                </button>
                <button className="w-14 h-14 flex flex-col items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all active:scale-95 group/btn">
                  <span className="material-symbols-outlined text-2xl group-hover/btn:scale-110 transition-transform">mic</span>
                </button>
                <div className="w-[1px] h-10 bg-white/10"></div>
                <button className="w-14 h-14 flex flex-col items-center justify-center rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-all group/btn">
                  <span className="material-symbols-outlined text-2xl group-hover/btn:rotate-90 transition-transform">settings</span>
                </button>
              </div>

              <div className="absolute top-6 left-6 flex items-center gap-3 px-4 py-2 bg-slate-900/60 backdrop-blur-md rounded-full border border-white/10 text-white text-[10px] font-black uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(0,108,73,0.8)]"></span>
                Live Preview
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-surface-container-low p-10 rounded-[2.5rem] border border-primary/5 shadow-sm">
              <div className="space-y-2 text-center md:text-left">
                <h1 className="text-4xl font-headline font-black text-on-surface tracking-tighter">Ready to join?</h1>
                <p className="text-on-surface-variant font-medium text-lg">Dr. Julianne Moore is waiting for you in the consultation room.</p>
              </div>
              <Link 
                href="/consultation"
                className="bg-primary text-white px-12 py-5 rounded-2xl font-headline font-black text-xl shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-4 group"
              >
                Join Consultation
                <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-sm">
              <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-6 px-1">Appointment Details</h3>
              <div className="flex items-center gap-5 mb-8">
                <div className="w-20 h-20 rounded-3xl overflow-hidden shadow-md ring-1 ring-primary/5">
                  <img alt="Doctor" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCVLY39dElq7rNNsHeY97n6Lhv0FwDKnysDoBBiqZNc_u4EmW0-lfSgN55-lZKY59FbtU-aQyPs3rwkfZcKGcp2UxE5IJKGmbUcZEy1cWbXcHumuz2mDh4nBF2o58qimrp6sgTMj7MVO7zrVrmv3tCKUBKoHcWUbmGQgk0LaCjUnckLPXIKNrlggD-fcEJXwxSZiEpxWrEeWjss9fGR_4runPNQ8JlVnJnL20oCL-pmuclZUU1FMwDpAOE1EYEUGOhiR3yQb825E0"/>
                </div>
                <div>
                  <h4 className="text-2xl font-black text-on-surface tracking-tight">Dr. Julianne Moore</h4>
                  <p className="text-primary font-black text-sm uppercase tracking-tighter">Senior Cardiologist</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Date', value: 'Monday, Oct 24, 2023', icon: 'calendar_today' },
                  { label: 'Time', value: '10:30 AM - 11:00 AM (30 min)', icon: 'schedule' },
                ].map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-surface rounded-2xl border border-outline-variant/5">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shadow-sm border border-primary/5">
                      <span className="material-symbols-outlined text-xl">{detail.icon}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest mb-0.5">{detail.label}</p>
                      <p className="text-[13px] font-bold text-on-surface">{detail.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-[2.5rem] border border-outline-variant/10 shadow-sm">
              <div className="flex justify-between items-center mb-6 px-1">
                <h3 className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">System Check</h3>
                <span className="text-[9px] font-black text-secondary px-3 py-1 bg-secondary-container rounded-full tracking-widest shadow-sm">OPTIMIZED</span>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Microphone', icon: 'mic' },
                  { label: 'Camera', icon: 'videocam' },
                  { label: 'Internet (Excellent)', icon: 'speed' },
                ].map((check, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 hover:bg-surface/50 rounded-2xl transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container text-primary shadow-sm">
                        <span className="material-symbols-outlined text-xl">{check.icon}</span>
                      </div>
                      <span className="text-sm font-bold text-on-surface">{check.label}</span>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-secondary-container/10 border border-secondary/20 rounded-[2rem] shadow-sm group hover:bg-secondary-container/20 transition-all">
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-secondary-container text-on-secondary-container shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
              </div>
              <div>
                <p className="text-xs font-black text-on-surface uppercase tracking-tight">HIPAA Compliant</p>
                <p className="text-[11px] text-on-surface-variant font-medium">Secure Peer-to-Peer Encryption</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}