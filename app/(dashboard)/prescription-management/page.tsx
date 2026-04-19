"use client";

import { useState } from "react";

export default function PrescriptionManagement() {
  const [showModal, setShowModal] = useState(true);

  return (
    <div className="space-y-8 relative">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Healthcare Management</span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface">Prescription Management</h1>
          <p className="text-on-surface-variant max-w-xl">Review your current medications, request refills, and manage your pharmacy preferences in one centralized medical sanctuary.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-primary-fixed-variant rounded-lg font-semibold hover:bg-surface-variant transition-colors shadow-sm">
            <span className="material-symbols-outlined text-lg">download</span>
            Prescription History PDF
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/15 shadow-sm flex flex-col md:flex-row gap-6 items-start">
          <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden relative shrink-0">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKb9A70mBjGfzVAebd5Gp3RhZmTh3xmWbOXTzQQ_CZeOiIsZutODfBagvJuKQtuUz3C9Pb7nhHi8AW9urAwrtjucr5Uqm3SbqZiJ2Yi2g5WF58BwC_6f88TxKBMVOfsbhJYfsyxuJxGH5gzj5RnZtM2yOJd_oDe2TrV2pnK10CjukCW7BMQsGd5-AJhTuXinxVEEY0Xi7JI94m4dD_xUudcdkGsjciCER99QgPtEiNZbobXxHkJj23B8zUepr7gRdaRX_tSVIp-O0"/>
            <div className="absolute inset-0 bg-primary/10 backdrop-blur-[1px]"></div>
          </div>
          <div className="space-y-4 flex-1">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Preferred Pharmacy</span>
                <h3 className="text-xl font-bold text-on-surface">Serenity Wellness Pharmacy</h3>
              </div>
              <button className="text-primary font-bold text-sm hover:underline">Change</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-on-surface-variant font-medium">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">location_on</span>
                <span>1242 Medical Plaza, Ste 402, SF</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">call</span>
                <span>(555) 012-3456</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-primary-container text-white relative overflow-hidden group shadow-lg">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-3xl">pill</span>
              <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded uppercase tracking-wider">Update</span>
            </div>
            <div>
              <p className="text-4xl font-black mb-1">02</p>
              <p className="text-sm font-medium opacity-90">Prescriptions due for refill</p>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold text-on-surface flex items-center gap-2">
            Active Medications
            <span className="bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-widest">Stable</span>
          </h2>
          <button className="text-sm text-on-surface-variant hover:text-primary font-semibold transition-colors">View detailed instructions</button>
        </div>
        <div className="space-y-4">
          <div className="group bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary-fixed transition-colors">
                  <span className="material-symbols-outlined text-2xl">medication</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-on-surface">Lisinopril 10mg</h4>
                  <p className="text-sm text-on-surface-variant">Take 1 tablet daily by mouth</p>
                  <div className="mt-2 flex gap-3 text-[10px] font-bold uppercase tracking-tighter">
                    <span className="text-secondary flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Active
                    </span>
                    <span className="text-on-surface-variant">Refills Remaining: 3</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2 bg-surface-container-low rounded-xl">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase">Prescribed By</p>
                  <p className="text-sm font-semibold text-on-surface">Dr. Sarah Sterling</p>
                </div>
                <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-sm hover:shadow-lg hover:bg-primary-container transition-all active:scale-95">
                  Request Refill
                </button>
                <button className="p-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors">
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-outline-variant/10 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-2">
                <p className="font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">info</span>
                  Usage Instructions
                </p>
                <p className="text-on-surface-variant leading-relaxed font-medium">Recommended to take in the morning with a full glass of water. Can be taken with or without food. Monitor blood pressure weekly.</p>
              </div>
              <div className="space-y-2">
                <p className="font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-error text-lg">warning</span>
                  Common Side Effects
                </p>
                <p className="text-on-surface-variant leading-relaxed font-medium">Dry cough, dizziness, or headache. Seek medical attention if you experience swelling of the lips, tongue, or throat.</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary-fixed transition-colors">
                  <span className="material-symbols-outlined text-2xl">medication_liquid</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-on-surface">Atorvastatin 20mg</h4>
                  <p className="text-sm text-on-surface-variant">Take 1 tablet every night at bedtime</p>
                  <div className="mt-2 flex gap-3 text-[10px] font-bold uppercase tracking-tighter">
                    <span className="text-primary-container flex items-center gap-1 font-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-container"></span> Ending Soon
                    </span>
                    <span className="text-on-surface-variant">Refills Remaining: 0</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2 bg-surface-container-low rounded-xl">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase">Prescribed By</p>
                  <p className="text-sm font-semibold text-on-surface">Dr. James Wilson</p>
                </div>
                <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-sm hover:shadow-lg hover:bg-primary-container transition-all active:scale-95">
                  Request Renewal
                </button>
                <button className="p-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors">
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-on-surface px-2">Prescription History</h2>
        <div className="bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                <th className="px-6 py-4">Medication</th>
                <th className="px-6 py-4">Completed On</th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 text-sm">
              {[
                { name: 'Amoxicillin 500mg', desc: 'Antibiotic Cycle', date: 'May 12, 2024', dr: 'Dr. Sterling' },
                { name: 'Prednisone 5mg', desc: 'Inflammation Support', date: 'Jan 04, 2024', dr: 'Dr. Wilson' },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-white/50 dark:hover:bg-slate-900/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-on-surface">{row.name}</p>
                    <p className="text-xs text-on-surface-variant">{row.desc}</p>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">{row.date}</td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">{row.dr}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary font-bold hover:underline transition-all">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden shadow-xl mt-10">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h3 className="text-3xl font-black leading-[1.1]">Daily Wellness<br/>Sequence</h3>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">Synchronize your medications with our precision tracking nodes for optimal health recovery.</p>
          </div>
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-6 group">
              <div className="relative flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20"></div>
                <div className="w-0.5 h-16 bg-slate-700 mt-2"></div>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl flex-1 group-hover:bg-slate-700/80 transition-all border border-slate-700/50">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">Morning (08:00 AM)</p>
                <p className="font-bold text-sm">Lisinopril 10mg - <span className="font-normal text-slate-400">1 Tablet</span></p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="relative flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-slate-600 ring-4 ring-slate-800"></div>
                <div className="w-0.5 h-16 bg-slate-700 mt-2"></div>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl flex-1 opacity-60 grayscale border border-slate-700/50">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Noon (12:00 PM)</p>
                <p className="font-bold text-sm text-slate-500">No scheduled medication</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="relative flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-secondary ring-4 ring-secondary/20"></div>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl flex-1 group-hover:bg-slate-700/80 transition-all border border-slate-700/50">
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Evening (09:00 PM)</p>
                <p className="font-bold text-sm">Atorvastatin 20mg - <span className="font-normal text-slate-400">1 Tablet</span></p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-primary/20 rounded-full blur-[100px]"></div>
      </section>

      {/* Modal - Conditional Rendering handled by showModal state */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-outline-variant/20 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-8 py-5 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
              <h3 className="text-xl font-bold text-on-surface font-headline">Confirm Refill Request</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="material-symbols-outlined text-on-surface-variant hover:text-error transition-all p-1.5 rounded-full hover:bg-surface-container-high active:scale-90"
              >
                close
              </button>
            </div>
            <div className="p-8 space-y-8">
              <div className="space-y-4">
                <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10 shadow-inner">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Medication to Refill</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-primary text-2xl">medication</span>
                    </div>
                    <p className="font-extrabold text-on-surface text-xl">Lisinopril 10mg</p>
                  </div>
                </div>
                <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10 shadow-inner">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Selected Pharmacy</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-secondary text-2xl">local_pharmacy</span>
                    </div>
                    <div>
                      <p className="font-bold text-on-surface text-sm">Serenity Wellness Pharmacy</p>
                      <p className="text-xs text-on-surface-variant font-medium">1242 Medical Plaza, Ste 402, SF</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-2 bg-secondary-container/10 rounded-xl border border-secondary/20">
                <div className="flex items-center h-5 mt-0.5">
                  <input className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary/20 accent-primary" id="confirm-terms" type="checkbox"/>
                </div>
                <label className="text-[13px] text-on-surface-variant leading-relaxed font-medium" htmlFor="confirm-terms">
                  I confirm that I have reviewed the usage instructions and understand that this refill request is subject to physician approval.
                </label>
              </div>
            </div>
            <div className="px-8 py-5 bg-surface-container-lowest border-t border-outline-variant/10 flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button 
                onClick={() => setShowModal(false)}
                className="px-8 py-3 rounded-xl text-sm font-bold text-on-surface-variant bg-surface-container-high hover:bg-surface-variant transition-all active:scale-95"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="px-8 py-3 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-container shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
              >
                Confirm Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}