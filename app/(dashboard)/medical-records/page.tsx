"use client";

export default function MedicalRecords() {
  return (
    <div className="space-y-10">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight mb-2">Medical Records</h1>
          <p className="text-on-surface-variant max-w-md">Access your clinical history, laboratory results, and imaging reports in one centralized secure location.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-surface-container-low px-4 py-2.5 rounded-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-outline text-lg">event</span>
            <select className="bg-transparent border-none focus:ring-0 text-sm font-semibold text-on-surface outline-none">
              <option>Last 30 Days</option>
              <option>Last 6 Months</option>
              <option>All Time</option>
            </select>
          </div>
          <div className="bg-surface-container-low px-4 py-2.5 rounded-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-outline text-lg">filter_list</span>
            <select className="bg-transparent border-none focus:ring-0 text-sm font-semibold text-on-surface outline-none">
              <option>All Types</option>
              <option>Lab Results</option>
              <option>Prescriptions</option>
              <option>Doctor's Notes</option>
            </select>
          </div>
          <button className="bg-surface-container-high text-on-primary-fixed-variant px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-surface-container-highest transition-all shadow-sm">
            <span className="material-symbols-outlined text-lg">download</span>
            Export All
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9 space-y-10">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-headline text-on-surface">Recent Records</h2>
              <button className="text-primary text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-2xl medical-glow border-b-2 border-transparent hover:border-primary transition-all group shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-2xl">biotech</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-secondary-container text-on-secondary-container rounded-full">New</span>
                </div>
                <h3 className="font-bold text-lg mb-1 text-on-surface">Blood Analysis</h3>
                <p className="text-on-surface-variant text-sm mb-4 italic">Complete Metabolic Panel</p>
                <div className="flex items-center gap-2 text-xs text-outline font-medium">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  Oct 24, 2024
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-2xl medical-glow border-b-2 border-transparent hover:border-primary transition-all group shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                    <span className="material-symbols-outlined text-2xl">prescriptions</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-surface-container-highest text-on-surface-variant rounded-full">Reviewed</span>
                </div>
                <h3 className="font-bold text-lg mb-1 text-on-surface">Amoxicillin Refill</h3>
                <p className="text-on-surface-variant text-sm mb-4 italic">500mg Oral Capsule</p>
                <div className="flex items-center gap-2 text-xs text-outline font-medium">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  Oct 20, 2024
                </div>
              </div>

              <div className="bg-surface-container-lowest p-6 rounded-2xl medical-glow border-b-2 border-transparent hover:border-primary transition-all group shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-primary-fixed-variant">
                    <span className="material-symbols-outlined text-2xl">clinical_notes</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-error-container text-on-error-container rounded-full">Pending</span>
                </div>
                <h3 className="font-bold text-lg mb-1 text-on-surface">Cardiology Note</h3>
                <p className="text-on-surface-variant text-sm mb-4 italic">Post-Op Consultation</p>
                <div className="flex items-center gap-2 text-xs text-outline font-medium">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  Oct 18, 2024
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-headline text-on-surface">Record History</h2>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl medical-glow overflow-hidden shadow-sm border border-outline-variant/5">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-outline">Date</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-outline">Record Type</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-outline">Provider</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-outline">Status</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-outline text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {[
                    { date: 'Oct 15, 2024', type: 'Chest X-Ray', icon: 'radiology', dr: 'Dr. Sarah Jenkins', status: 'Ready' },
                    { date: 'Oct 12, 2024', type: 'Lipitor Renewal', icon: 'pill', dr: 'General Practice', status: 'Reviewed' },
                    { date: 'Sep 28, 2024', type: 'ECG Report', icon: 'ecg', dr: 'Heart Center Inc.', status: 'Reviewed' },
                    { date: 'Sep 22, 2024', type: 'Urinalysis', icon: 'lab_profile', dr: 'LabCorp Express', status: 'Reviewed' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-on-surface">{row.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary">{row.icon}</span>
                          <span className="text-sm font-medium text-on-surface">{row.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-on-surface-variant font-medium">{row.dr}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${row.status === 'Ready' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-highest text-on-surface-variant'}`}>{row.status}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 hover:bg-primary-fixed rounded-lg text-primary transition-all"><span className="material-symbols-outlined text-lg">visibility</span></button>
                          <button className="p-2 hover:bg-primary-fixed rounded-lg text-primary transition-all"><span className="material-symbols-outlined text-lg">download</span></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between border-t border-outline-variant/5">
                <p className="text-xs text-outline">Showing 1 to 4 of 28 records</p>
                <div className="flex gap-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 text-outline hover:bg-white"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 bg-white text-primary font-bold text-xs shadow-sm">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 text-outline hover:bg-white font-bold text-xs transition-colors">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 text-outline hover:bg-white"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-surface-container-lowest p-6 rounded-3xl medical-glow shadow-sm border border-outline-variant/5">
            <h3 className="font-bold font-headline mb-6 text-on-surface">Quick Stats</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">folder_shared</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-outline tracking-wider">Total Records</p>
                  <p className="text-xl font-extrabold text-on-surface">124</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">stethoscope</span>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-outline tracking-wider">Last Check-up</p>
                  <p className="text-lg font-bold text-on-surface">Oct 15, 2024</p>
                </div>
              </div>
              <div className="p-4 bg-surface-container-low rounded-2xl border-l-4 border-secondary">
                <p className="text-[10px] uppercase font-bold text-secondary tracking-widest mb-1">Immunization Status</p>
                <p className="text-sm font-semibold text-on-surface">Up to Date</p>
                <div className="mt-2 w-full bg-outline-variant/20 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-secondary h-full w-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="primary-gradient p-6 rounded-3xl text-white shadow-lg">
            <span className="material-symbols-outlined text-white/50 mb-4 block text-3xl">verified_user</span>
            <h4 className="font-bold text-lg mb-2 leading-tight">Your Health Data is Secured</h4>
            <p className="text-white/80 text-xs mb-6 leading-relaxed">We use HIPAA-compliant end-to-end encryption to ensure your medical records remains private.</p>
            <button className="w-full bg-white text-primary py-2.5 rounded-xl text-xs font-bold hover:bg-blue-50 transition-colors shadow-sm">Privacy Dashboard</button>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-3xl medical-glow shadow-sm border border-outline-variant/5">
            <h3 className="font-bold text-sm mb-4 text-on-surface">Frequent Providers</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img alt="Dr. Sarah" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkDeqI8dklxt9BJsd0MgdC0DHlurmc2OFDKJFQoM08Gx5AUwGclYmBC9WAN7VkM8NHHab7Ci_PPlOybqoT2IoLKO8kH1daUhHXUCyuogHCqdAxzRkhF533AlLpUC3aMu-IDO3JN_is7xFCJeFycTp6Ck1OrLKLhGeeL8w8Djuf_iuzy5oB1JlPdMBCpsHyKX2CElpjs2xIZPZvXfqBfrabTFQxNHKSu9PBoS75A__Vx1kBXgM22p1XiWUGmNQwCrzR1FsN6WzZB5Q"/>
                <div className="flex-1">
                  <p className="text-xs font-bold text-on-surface">Dr. Sarah Jenkins</p>
                  <p className="text-[10px] text-outline">Radiologist</p>
                </div>
                <button className="material-symbols-outlined text-outline text-sm hover:text-primary transition-colors">chat_bubble</button>
              </div>
              <div className="flex items-center gap-3">
                <img alt="Dr. Sterling" className="w-8 h-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRWJw2nPoWve5bh1vQPQ7Q-CNiFbilON1SjiGDuGFnb0yBqqTc8CRUmis7pJy9CfnQbr0WOhBuiKSNW-M0N3yhr0vrGp-bbrcY2LNFi6dX7lFgF6HRxNvKi7BoiM3_dKbiGBiFI536PCxmisIcYaq5AAvNo3KzTh4tOEsUh_YLsiqzlxUvjIaYhuCt1Q8mhlOoNONqWdUtO6Q-pdnUleEHJB3fE9G_3S2ij3aBWcWIiAaOB07uq7v1TbQHtDVsTlzkHinmNGKZZyw"/>
                <div className="flex-1">
                  <p className="text-xs font-bold text-on-surface">Dr. Sterling</p>
                  <p className="text-[10px] text-outline">Chief Surgeon</p>
                </div>
                <button className="material-symbols-outlined text-outline text-sm hover:text-primary transition-colors">chat_bubble</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}