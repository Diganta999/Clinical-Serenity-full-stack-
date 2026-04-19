"use client";

import { useState } from "react";

export default function PatientProfile() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-8 relative">
      <section className="relative bg-surface-container-lowest medical-glow rounded-2xl p-8 flex flex-col md:flex-row items-center md:items-end gap-8 overflow-hidden shadow-sm border border-outline-variant/5">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative group">
          <img alt="Sarah Jenkins profile" className="w-32 h-32 rounded-2xl object-cover ring-4 ring-white shadow-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDRZul5IEEMbIQW42aQ-_3L3zEyB-Q37alZFxpBrMN4nE5Wg1M-aD4Fz2bhsqvTMfLvk71oqh8k_qMPKWDF-Nm6gr_0EmOIYzTJyoPKnQ16ryKEBZrrU3l8M9iMT9YDn1N7RUF8QDGQJ59-rAIGzJ35OY7ife3ACwDJRJZN8cYFNqg5_zTjLP_L_nDnj9JQWpUu26XEU0wMJzzQye8NibCxvqArYoJW_AP2_YvvFCucHslC5I4yOxJnKiegKDzXPbxELftfXQDano"/>
          <button className="absolute bottom-[-8px] right-[-8px] p-2 bg-primary text-white rounded-lg shadow-md active:scale-90 transition-transform">
            <span className="material-symbols-outlined text-sm">photo_camera</span>
          </button>
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
            <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Sarah Jenkins</h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-container text-on-secondary-container">
              Patient ID: #CS-8821
            </span>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-on-surface-variant font-medium">
            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">cake</span> 28 Years</span>
            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">person</span> Female</span>
            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-base">calendar_today</span> Member since Oct 2021</span>
          </div>
        </div>
        <div className="flex flex-shrink-0 gap-3">
          <button className="px-5 py-2.5 bg-surface-container-high text-on-primary-fixed-variant rounded-lg font-semibold text-sm hover:bg-surface-variant transition-colors active:scale-95">Update Photo</button>
          <button 
            onClick={() => setShowModal(true)}
            className="px-5 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white rounded-lg font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            Edit Profile
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-surface-container-lowest medical-glow rounded-2xl p-6 shadow-sm border border-outline-variant/5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-headline text-on-surface">Personal Information</h2>
              <button 
                onClick={() => setShowModal(true)}
                className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors cursor-pointer"
              >
                edit_note
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10">
              {[
                { label: 'Full name', value: 'Sarah Elizabeth Jenkins' },
                { label: 'Date of Birth', value: 'September 14, 1995' },
                { label: 'Phone Number', value: '+1 (555) 234-5678' },
                { label: 'Email Address', value: 's.jenkins@example.com' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{item.label}</p>
                  <p className="text-on-surface font-semibold">{item.value}</p>
                </div>
              ))}
              <div className="md:col-span-2 space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Home Address</p>
                <p className="text-on-surface font-semibold">742 Evergreen Terrace, Springfield, IL 62704</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-lowest medical-glow rounded-2xl p-6 shadow-sm border border-outline-variant/5">
              <h2 className="text-xl font-bold font-headline text-on-surface mb-6">Medical History</h2>
              <div className="space-y-5">
                {[
                  { label: 'Blood Type', value: 'A Positive (A+)', icon: 'bloodtype', bg: 'bg-red-50', color: 'text-red-600' },
                  { label: 'Allergies', value: 'Penicillin, Shellfish', icon: 'warning', bg: 'bg-amber-50', color: 'text-amber-600' },
                  { label: 'Chronic Conditions', value: 'Asthma (Mild)', icon: 'history_edu', bg: 'bg-blue-50', color: 'text-blue-600' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>
                      <span className={`material-symbols-outlined ${item.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{item.label}</p>
                      <p className={`text-on-surface font-bold ${item.label === 'Blood Type' ? 'text-lg' : 'text-base'}`}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-lowest medical-glow rounded-2xl p-6 shadow-sm border border-outline-variant/5">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold font-headline text-on-surface">Recent Vitals</h2>
                <span className="text-[10px] font-bold uppercase text-on-surface-variant bg-surface-container px-2 py-1 rounded tracking-tighter">Last checked: 2 days ago</span>
              </div>
              <div className="space-y-6">
                {[
                  { label: 'Weight', value: '64 kg', icon: 'monitor_weight' },
                  { label: 'Height', value: '168 cm', icon: 'height' },
                ].map((vital, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">{vital.icon}</span>
                      <span className="text-sm font-semibold">{vital.label}</span>
                    </div>
                    <span className="text-on-surface font-bold">{vital.value}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center p-3 bg-secondary-container/20 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-on-secondary-container">calculate</span>
                    <span className="text-sm font-semibold">BMI</span>
                  </div>
                  <div className="text-right">
                    <span className="text-on-secondary-container font-bold block leading-none">22.7</span>
                    <span className="text-[10px] text-on-secondary-container/70 font-bold uppercase tracking-tighter">Healthy</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <section className="bg-surface-container-lowest medical-glow rounded-2xl p-6 border-l-4 border-red-500 shadow-sm">
            <h2 className="text-lg font-bold font-headline text-on-surface mb-4">Emergency Contact</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img alt="Emergency Contact" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEOZgkfJP7y24CdynEujUdCU9pWEJ-fEgQMYgj7dePEBAx3woZ15lCmvZ8Ij26s_nYCfwQnAry5nDAz8N4jZF59ePcfuzeggyqSsZxQ3rmfysvpiqDqnII_lxSHQkvd9ijO4szvU-4mG8c1jYuc8uJ5HI2jXZOMVZmv8qCYhs5aJ3FAF9ZG6AQA8oU0z0L9k1N_il3DAon5ifdV5V6lCIpoeHZKRwHc7q9u3m4jVFWozSBO__X6lQc7hFnwnTnJuPnhket-0rITCI"/>
                <div>
                  <p className="font-bold text-on-surface">Robert Jenkins</p>
                  <p className="text-xs text-on-surface-variant font-medium">Spouse / Partner</p>
                </div>
              </div>
              <div className="pt-2">
                <a className="flex items-center gap-3 text-primary font-bold hover:underline transition-all" href="tel:+15550129988">
                  <span className="material-symbols-outlined">call</span>
                  +1 (555) 012-9988
                </a>
              </div>
            </div>
          </section>

          <section className="bg-primary medical-glow rounded-2xl p-6 text-white relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl">verified_user</span>
            </div>
            <h2 className="text-lg font-bold font-headline mb-4">Insurance Info</h2>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Provider</p>
                <p className="font-bold text-lg">Blue Shield Horizon</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Policy #</p>
                  <p className="font-semibold text-sm">POL-882190-X</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Group ID</p>
                  <p className="font-semibold text-sm">GRP-9921</p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-surface-container-lowest medical-glow rounded-2xl p-6 shadow-sm border border-outline-variant/5">
            <h2 className="text-lg font-bold font-headline text-on-surface mb-6">Account Settings</h2>
            <div className="space-y-2">
              {[
                { label: 'Password Management', icon: 'lock_person' },
                { label: 'Notifications (Email/SMS)', icon: 'notifications_active' },
                { label: 'Privacy Settings', icon: 'shield_with_heart' },
              ].map((setting, idx) => (
                <button key={idx} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors group">
                  <div className="flex items-center gap-3 text-on-surface font-medium">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">{setting.icon}</span>
                    <span className="text-sm font-semibold">{setting.label}</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-300">chevron_right</span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-white dark:bg-slate-950 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
            <div className="px-8 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-surface-container-lowest sticky top-0 z-10">
              <h3 className="text-xl font-bold font-headline text-on-surface">Edit Patient Profile</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors active:scale-90">
                <span className="material-symbols-outlined text-slate-500">close</span>
              </button>
            </div>
            
            <form className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">person</span> Personal Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Full Name</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="text" defaultValue="Sarah Elizabeth Jenkins"/>
                  </div>
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Date of Birth</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="date" defaultValue="1995-09-14"/>
                  </div>
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Phone Number</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="tel" defaultValue="+1 (555) 234-5678"/>
                  </div>
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Email Address</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="email" defaultValue="s.jenkins@example.com"/>
                  </div>
                  <div className="md:col-span-2 space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Home Address</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="text" defaultValue="742 Evergreen Terrace, Springfield, IL 62704"/>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">contact_emergency</span> Emergency Contact
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5 md:col-span-2 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Contact Name</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="text" defaultValue="Robert Jenkins"/>
                  </div>
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Relationship</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="text" defaultValue="Spouse / Partner"/>
                  </div>
                  <div className="space-y-1.5 text-on-surface">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-tighter ml-1">Emergency Phone</label>
                    <input className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none" type="tel" defaultValue="+1 (555) 012-9988"/>
                  </div>
                </div>
              </div>
            </form>

            <div className="px-8 py-5 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 bg-surface-container-lowest">
              <button onClick={() => setShowModal(false)} className="px-6 py-2.5 text-on-surface-variant font-bold text-sm hover:bg-surface-container-high rounded-xl transition-all">
                Cancel
              </button>
              <button onClick={() => setShowModal(false)} className="px-8 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}