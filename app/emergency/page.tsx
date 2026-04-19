"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const emergencyContacts = [
  { name: "Emergency Dispatch", number: "911", icon: "emergency", description: "Direct line for life-threatening emergencies." },
  { name: "Poison Control", number: "1-800-222-1222", icon: "science", description: "24/7 expert medical advice for poisoning." },
  { name: "Trauma Hotline", number: "1-888-TRAUMA-0", icon: "health_and_safety", description: "Specialized support for severe physical injuries." },
];

const nearbyHospitals = [
  { name: "City Memorial Hospital", distance: "2.4 miles", address: "400 Medical Dr, City Center", open: "24 Hours" },
  { name: "Westside Trauma Center", distance: "4.8 miles", address: "1200 Pacific Ave, Westside", open: "24 Hours" },
];

export default function EmergencyPage() {
  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-error-container selection:text-on-error-container">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        {/* Urgent Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-error/10 text-error text-xs font-black uppercase tracking-widest mb-6 animate-pulse">
            <span className="w-2 h-2 bg-error rounded-full"></span>
            Urgent Assistance Required
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">
            Emergency Triage Center
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            If you are experiencing a life-threatening medical emergency, please call **911** immediately. For other urgent concerns, use the resources below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Quick Contact Grid */}
          <div className="space-y-6">
            <h2 className="font-headline text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-error">call</span>
              Rapid Response Lines
            </h2>
            <div className="grid gap-4">
              {emergencyContacts.map((contact) => (
                <div key={contact.name} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-error/5 transition-colors">
                      <span className="material-symbols-outlined text-slate-400 group-hover:text-error transition-colors">{contact.icon}</span>
                    </div>
                    <span className="text-2xl font-black text-error font-headline">{contact.number}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 mb-1">{contact.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{contact.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Facilities */}
          <div className="space-y-6">
            <h2 className="font-headline text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">local_hospital</span>
              Nearby Emergency Rooms
            </h2>
            <div className="space-y-4">
              {nearbyHospitals.map((hospital) => (
                <div key={hospital.name} className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-900">{hospital.name}</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-black uppercase rounded-full">{hospital.open}</span>
                  </div>
                  <div className="space-y-2 text-sm text-slate-500">
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs">location_on</span>
                      {hospital.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs">near_me</span>
                      {hospital.distance} from you
                    </p>
                  </div>
                  <button className="w-full mt-6 py-3 bg-white border border-outline-variant text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all text-xs">
                    Get Directions
                  </button>
                </div>
              ))}
            </div>

            {/* AI Trauma Triage (Aesthetic Feature) */}
            <div className="mt-8 p-8 gradient-primary rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <span className="material-symbols-outlined text-7xl">psychology</span>
              </div>
              <h3 className="font-headline text-xl font-bold mb-3">AI Triage Assistant</h3>
              <p className="text-sm opacity-90 mb-6 leading-relaxed">
                Describe your symptoms to our clinical AI for an immediate severity assessment and guidance.
              </p>
              <button className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/30 transition-all">
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
