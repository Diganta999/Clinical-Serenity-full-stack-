"use client";

import Link from "next/link";

export default function PharmacyDetails() {
  return (
    <div className="max-w-[1440px] mx-auto space-y-8">
      <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
        <Link href="/pharmacy-selection" className="cursor-pointer hover:text-primary transition-colors font-bold uppercase text-[10px] tracking-widest">Pharmacies</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-bold text-on-surface uppercase text-[10px] tracking-widest">Serenity Wellness Pharmacy</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm relative border border-outline-variant/10">
          <div className="h-72 w-full relative">
            <img alt="Pharmacy Interior" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVBp75RG8vSYq0-suinlZWMgJDOnwhoq7PoAAu2L-ghDFIlXzcKiGO_vZVdMa_B9WB3vy5BVi_p9_WZciziqTbqDXsHolH5eO7fTGfFo6hFXqSzsmSw9rObPEQi2NgMbQiU08aIspoCUnKdY8pSMbgZKw_xxpfVtCcFowyAnE1RKhcaEUInEZy6cnl6_i5WTkr76zMlIwnl2oc3OjSebMR02V_6IbNvbFzIyysIG-ukgZORl8qKjnApfzDX9BftkOR9vOMJV1ViSg"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h1 className="text-4xl font-black font-headline tracking-tighter mb-4">Serenity Wellness Pharmacy</h1>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-xl px-4 py-1.5 rounded-full text-sm border border-white/10">
                  <span className="material-symbols-outlined text-yellow-400 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="font-black tracking-widest text-[10px] uppercase">4.9 Stars</span>
                </div>
                <div className="flex items-center gap-2 bg-secondary text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-secondary/20">
                  <span className="material-symbols-outlined text-lg">schedule</span>
                  <span className="font-black tracking-widest text-[10px] uppercase">Open until 9 PM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
              <div className="flex items-start gap-5">
                <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0 border border-primary/10 shadow-sm">
                  <span className="material-symbols-outlined text-3xl">location_on</span>
                </div>
                <div>
                  <h3 className="font-black text-on-surface font-headline text-xl tracking-tight">Location & Contact</h3>
                  <p className="text-on-surface-variant font-medium mt-1">124 Healing Garden Dr, Suite 200</p>
                  <p className="text-primary font-black mt-0.5 tracking-tight">(555) 882-9010</p>
                </div>
              </div>
              <button className="flex items-center justify-center gap-3 bg-surface-container-high text-on-primary-fixed-variant px-8 py-4 rounded-2xl font-black text-sm transition-all hover:bg-surface-variant active:scale-95 shadow-sm border border-outline-variant/10">
                <span className="material-symbols-outlined text-xl">directions</span>
                GET DIRECTIONS
              </button>
            </div>

            <div className="space-y-8">
              <h3 className="font-black font-headline text-lg border-b border-outline-variant/10 pb-4 text-on-surface uppercase tracking-widest">Services Offered</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Prescription Refills', icon: 'pill' },
                  { label: 'Immunizations', icon: 'vaccines' },
                  { label: 'Home Delivery', icon: 'local_shipping' },
                  { label: 'Health Consultations', icon: 'medical_information' },
                  { label: 'Drive-Thru', icon: 'time_to_leave' },
                ].map((service, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 rounded-2xl bg-surface-container-low border border-outline-variant/5 hover:border-primary/20 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-xl">{service.icon}</span>
                    </div>
                    <span className="font-bold text-on-surface text-sm">{service.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="lg:col-span-4 space-y-8">
          <section className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
            <h3 className="font-black font-headline text-xl mb-6 text-on-surface tracking-tight">Operations</h3>
            <div className="space-y-4">
              <button className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all uppercase tracking-tighter">
                Set as Preferred
              </button>
              <button className="w-full flex items-center justify-center gap-3 border-2 border-primary text-primary py-4 rounded-2xl font-black text-lg hover:bg-primary/5 transition-all active:scale-[0.98] uppercase tracking-tighter">
                <span className="material-symbols-outlined">autorenew</span>
                Transfer Meds
              </button>
            </div>
          </section>

          <section className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface">Operating Hours</h3>
              <span className="text-[10px] font-black uppercase tracking-widest text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full shadow-sm">Live Now</span>
            </div>
            <div className="space-y-4">
              {[
                { day: 'Monday', hours: '8:00 AM – 9:00 PM' },
                { day: 'Tuesday (Today)', hours: '8:00 AM – 9:00 PM', active: true },
                { day: 'Wednesday', hours: '8:00 AM – 9:00 PM' },
                { day: 'Thursday', hours: '8:00 AM – 9:00 PM' },
                { day: 'Friday', hours: '8:00 AM – 9:00 PM' },
                { day: 'Saturday', hours: '9:00 AM – 6:00 PM' },
                { day: 'Sunday', hours: 'Closed', closed: true },
              ].map((row, idx) => (
                <div key={idx} className={`flex justify-between items-center text-sm ${row.active ? 'font-black text-primary bg-primary/5 p-3 rounded-xl ring-1 ring-primary/10' : 'text-on-surface-variant font-bold px-3 py-1'}`}>
                  <span>{row.day}</span>
                  <span className={row.closed ? 'text-error' : ''}>{row.hours}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/10 group">
            <div className="h-44 bg-surface-container-high relative overflow-hidden">
              <img alt="Map" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBBTWmMGsP_In9AEA3mADFoWUbn_Nhlk6YFc5ucQNcIPXuAAGmSObBwyTR7FhLQQb9XZZPuPqTKx2P-HqlR1I5QD6lQmBjkAJL3yAwspWjTnZj4kdXGAW-EvQdfNSuWvZONicfn0aAz6el0EnSVpshMuo-DWtT1W69iVbRcC4siP2yZKr3nHWuOV8O0478QlTlftqSlf5W01zILO_p0ATleSPbovuotWdFbagQxlK1Fk0uw1QpRpB2oxNmvCu2jgY8zAozuqg08OY"/>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white p-3 rounded-full shadow-2xl border-4 border-primary animate-bounce">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                </div>
              </div>
            </div>
            <div className="p-5 text-center bg-white">
              <p className="text-[10px] font-black text-on-surface uppercase tracking-widest">124 Healing Garden Dr, Suite 200</p>
            </div>
          </section>
        </div>

        <section className="lg:col-span-12 bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-sm border border-outline-variant/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="font-black font-headline text-xl mb-8 flex items-center gap-3 text-on-surface tracking-tight">
                <span className="material-symbols-outlined text-primary text-2xl">verified_user</span>
                ACCEPTED INSURANCE
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Blue Cross Blue Shield', 'UnitedHealthcare', 'Aetna', 'Cigna', 'Kaiser Permanente', 'Medicare', '+15 More Carriers'].map(ins => (
                  <span key={ins} className="bg-surface-container px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-outline-variant/10 text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all cursor-default">
                    {ins}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-black font-headline text-xl mb-8 flex items-center gap-3 text-on-surface tracking-tight">
                <span className="material-symbols-outlined text-primary text-2xl">payments</span>
                PAYMENT METHODS
              </h3>
              <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                {[
                  { label: 'HSA / FSA Cards' },
                  { label: 'Credit & Debit' },
                  { label: 'Apple / Google Pay' },
                  { label: 'Contactless' },
                ].map((pay, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-on-surface font-black group">
                    <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="text-[11px] uppercase tracking-widest group-hover:translate-x-1 transition-transform">{pay.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}