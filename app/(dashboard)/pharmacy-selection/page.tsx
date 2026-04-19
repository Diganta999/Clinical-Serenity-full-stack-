"use client";

import { useState } from "react";

export default function PharmacySelection() {
  const [selectedPharmacy, setSelectedPharmacy] = useState(1);

  const pharmacies = [
    {
      id: 1,
      name: "Serenity Wellness Pharmacy",
      rating: "4.9",
      address: "124 Healing Garden Dr, Suite 200",
      distance: "0.8 miles away",
      status: "Open Now",
      closes: "Closes 9PM",
      type: "Preferred",
      isOpen: true,
      icon: "local_pharmacy",
      lat: "1/3",
      lng: "1/4"
    },
    {
      id: 2,
      name: "CVS Health",
      rating: "4.2",
      address: "8900 Main Blvd, Retail Space A",
      distance: "1.2 miles away",
      status: "Open Now",
      closes: "24/7 Service",
      isOpen: true,
      icon: "local_pharmacy",
      lat: "1/2",
      lng: "2/3"
    },
    {
      id: 3,
      name: "Walgreens",
      rating: "4.5",
      address: "4422 Wellness Way",
      distance: "2.1 miles away",
      status: "Open Now",
      isOpen: true,
      icon: "medical_services",
      lat: "1/4",
      lng: "1/4"
    },
    {
      id: 4,
      name: "Avenue Care Pharmacy",
      rating: "4.8",
      address: "312 Park Avenue South",
      distance: "3.5 miles away",
      status: "Closed",
      closes: "Opens 8AM",
      isOpen: false,
      icon: "local_pharmacy",
      lat: "2/3",
      lng: "1/2"
    }
  ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="py-8 bg-surface-container-low/30 px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-black text-on-surface tracking-tighter">Pharmacy Locator</h1>
            <p className="text-on-surface-variant max-w-lg font-medium">Choose a pharmacy for your medication refills and delivery. Your selection will be saved for all future prescriptions.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-surface-container-lowest text-on-surface-variant font-bold rounded-xl shadow-sm hover:bg-surface-container transition-all border border-outline-variant/10">
              <span className="material-symbols-outlined text-xl">tune</span>
              Filter
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden min-h-[600px] border-t border-outline-variant/10">
        <section className="w-full md:w-[400px] lg:w-[480px] flex flex-col bg-surface-container-lowest border-r border-outline-variant/15 z-10">
          <div className="p-6 space-y-4 shadow-sm relative">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
              <input className="w-full bg-surface-container-low border-none rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="Search by name or zip code..." type="text"/>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:opacity-90 flex items-center gap-2 shadow-sm">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span> Open Now
              </button>
              <button className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:bg-surface-container border border-outline-variant/5">
                24/7 Service
              </button>
              <button className="px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-full text-[10px] font-black uppercase tracking-widest transition-all hover:bg-surface-container border border-outline-variant/5">
                Drive-thru
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {pharmacies.map((pharmacy) => (
              <div 
                key={pharmacy.id}
                onClick={() => setSelectedPharmacy(pharmacy.id)}
                className={`rounded-2xl p-6 transition-all cursor-pointer relative overflow-hidden group border-2 ${
                  selectedPharmacy === pharmacy.id 
                    ? 'bg-surface-container-low border-primary medical-glow shadow-md' 
                    : 'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/30 hover:shadow-lg'
                }`}
              >
                {selectedPharmacy === pharmacy.id && (
                  <div className="absolute top-0 right-0 p-3">
                    <span className="bg-primary text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Selected</span>
                  </div>
                )}
                <div className="flex gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors ${
                    selectedPharmacy === pharmacy.id ? 'bg-white text-primary' : 'bg-surface-container-low group-hover:bg-primary/5 text-on-surface-variant group-hover:text-primary'
                  }`}>
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: selectedPharmacy === pharmacy.id ? "'FILL' 1" : "" }}>{pharmacy.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black text-on-surface font-headline text-lg tracking-tight">{pharmacy.name}</h3>
                      <div className="flex items-center text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">
                        <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="text-[10px] font-black ml-1 uppercase">{pharmacy.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-semibold">
                      {pharmacy.address}<br/>
                      <span className="text-primary font-black uppercase text-[10px] tracking-widest">{pharmacy.distance}</span>
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full shadow-[0_0_5px_rgba(0,0,0,0.1)] ${pharmacy.isOpen ? 'bg-secondary animate-pulse' : 'bg-error'}`}></div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${pharmacy.isOpen ? 'text-secondary' : 'text-error'}`}>{pharmacy.status}</span>
                        {pharmacy.closes && <span className="text-[10px] text-on-surface-variant font-bold ml-1 opacity-60">• {pharmacy.closes}</span>}
                      </div>
                      <button className={`text-[10px] font-black uppercase tracking-widest py-2 px-4 rounded-xl transition-all ${
                        selectedPharmacy === pharmacy.id 
                          ? 'text-primary bg-primary/10' 
                          : 'bg-primary text-white opacity-0 group-hover:opacity-100 shadow-lg shadow-primary/20'
                        }`}>
                        {selectedPharmacy === pharmacy.id ? 'Active' : 'Select'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex-1 relative bg-slate-200 hidden md:block border-l border-outline-variant/10">
          <div className="absolute inset-0 z-0 bg-cover bg-center grayscale-[20%] opacity-90 transition-all duration-1000" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvAJ82nCPdgEcLAg1zUnJGC2jEVhHf3gaAPk35kJVSTisPJCpMMFhJXorqV9WrMKCUrMRZvVCLA8GZGlI-l84StUNBUURG_daOfbCOXjoQ9cEHcSYOrF9bZ5106kjx4jvtPR92UjLgpyHoVBham1KRWQRagO7sFpRtE3BcUNrFVYf1eQ91MYSUdfeD_jOxYo6zgoXoDw1b9MiUD8vjCOjlgCQJXbqzV9ILUGMOQM55RAQ_3aEpz0LWxhn5DyZ9lqUepTt2VU0bGlU')" }}>
          </div>
          
          <div className="absolute inset-0 z-10 pointer-events-none">
            {pharmacies.map((pharmacy) => (
              <div 
                key={pharmacy.id} 
                className="absolute pointer-events-auto cursor-pointer group"
                style={{ top: pharmacy.id === 1 ? '30%' : pharmacy.id === 2 ? '50%' : pharmacy.id === 3 ? '25%' : '60%', 
                        left: pharmacy.id === 1 ? '25%' : pharmacy.id === 2 ? '65%' : pharmacy.id === 3 ? '45%' : '40%' }}
                onClick={() => setSelectedPharmacy(pharmacy.id)}
              >
                <div className="flex flex-col items-center">
                  <div className={`px-4 py-2 rounded-2xl shadow-2xl border-2 mb-2 flex items-center gap-3 transform transition-all duration-500 scale-90 group-hover:scale-105 group-hover:-translate-y-2 ${
                    selectedPharmacy === pharmacy.id ? 'bg-white border-primary scale-110 -translate-y-2' : 'bg-white/90 border-transparent backdrop-blur-md opacity-80 group-hover:opacity-100'
                  }`}>
                    <span className={`material-symbols-outlined text-lg ${selectedPharmacy === pharmacy.id ? 'text-primary' : 'text-on-surface-variant'}`} style={{ fontVariationSettings: selectedPharmacy === pharmacy.id ? "'FILL' 1" : "" }}>local_pharmacy</span>
                    <span className="text-xs font-black text-on-surface tracking-tight whitespace-nowrap">{pharmacy.name}</span>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    selectedPharmacy === pharmacy.id ? 'bg-primary/30 scale-125' : 'bg-primary/10 group-hover:bg-primary/20'
                  }`}>
                    <div className={`w-4 h-4 rounded-full border-2 border-white shadow-xl transition-all ${
                      selectedPharmacy === pharmacy.id ? 'bg-primary scale-110' : 'bg-primary/60 group-hover:bg-primary'
                    }`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-10 right-10 z-20 flex flex-col gap-3">
            <button className="w-14 h-14 bg-surface-container-lowest rounded-2xl shadow-2xl flex items-center justify-center text-on-surface-variant hover:text-primary transition-all active:scale-90 border border-outline-variant/10">
              <span className="material-symbols-outlined text-2xl">my_location</span>
            </button>
            <div className="bg-surface-container-lowest rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-outline-variant/10">
              <button className="w-14 h-14 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low border-b border-outline-variant/10 transition-colors">
                <span className="material-symbols-outlined text-2xl">add</span>
              </button>
              <button className="w-14 h-14 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors">
                <span className="material-symbols-outlined text-2xl">remove</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}