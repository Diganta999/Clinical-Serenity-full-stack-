"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Services() {
  const services = [
    {
      title: "Telehealth Consultations",
      description: "Secure, high-definition video calls with board-certified specialists from any device.",
      icon: "videocam",
      features: ["HD Video", "Encrypted Connection", "Instant Prescriptions"],
      color: "bg-blue-500"
    },
    {
      title: "Electronic Health Records",
      description: "Access your entire medical history, lab results, and imaging in one centralized vault.",
      icon: "folder_shared",
      features: ["Lab Integration", "Imaging Viewer", "History Timeline"],
      color: "bg-teal-500"
    },
    {
      title: "Medication Management",
      description: "Automated reminders and seamless pharmacy integration for effortless refills.",
      icon: "pill",
      features: ["Smart Reminders", "Refill Requests", "Pharmacy Network"],
      color: "bg-purple-500"
    },
    {
      title: "Preventative Screening",
      description: "Proactive health monitoring and AI-driven insights to detect potential risks early.",
      icon: "monitor_heart",
      features: ["AI Analysis", "Risk Scoring", "Regular Checkups"],
      color: "bg-rose-500"
    },
    {
      title: "Global Specialist Network",
      description: "Immediate access to world-leading medical professionals across all clinical disciplines.",
      icon: "public",
      features: ["24/7 Access", "Global Experts", "Multi-language"],
      color: "bg-indigo-500"
    },
    {
      title: "Emergency Response",
      description: "Dedicated priority channels for immediate medical assistance and triage support.",
      icon: "emergency",
      features: ["Instant Triage", "Emergency Dispatch", "Crisis Support"],
      color: "bg-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="px-6 max-w-7xl mx-auto mb-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter mb-6">
              Clinical <span className="text-primary italic">Excellence</span> <br />Powered by Tech
            </h1>
            <p className="text-on-surface-variant max-w-2xl mx-auto text-lg font-medium leading-relaxed">
              We bridge the gap between advanced medical science and daily life, providing a sanctuary of care through a suite of digital health services.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group bg-surface-container-lowest p-10 rounded-[2.5rem] border border-outline-variant/10 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className={`w-16 h-16 ${service.color} bg-opacity-10 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-transform`}>
                <span className={`material-symbols-outlined text-3xl font-bold`} style={{ color: service.color.replace('bg-', '') }}>
                  {service.icon}
                </span>
              </div>
              <h3 className="text-2xl font-black text-on-surface mb-4 tracking-tight">{service.title}</h3>
              <p className="text-on-surface-variant font-medium leading-relaxed mb-8">{service.description}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm font-bold text-on-surface-variant/80">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10 pt-8 border-t border-outline-variant/10">
                <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:gap-4 transition-all group/btn">
                  Explore Service 
                  <span className="material-symbols-outlined group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Clinical Standards Section */}
        <section className="mt-24 py-24 bg-on-surface text-white">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-tight">Built on the World's Highest Clinical Standards</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 shrink-0">
                    <span className="material-symbols-outlined text-primary">security</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">HIPAA compliant architecture</h4>
                    <p className="text-white/60 text-sm leading-relaxed">Your data is governed by the strictest privacy laws and military-grade encryption cycles.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 shrink-0">
                    <span className="material-symbols-outlined text-secondary">verified</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">ISO 27001 Certified</h4>
                    <p className="text-white/60 text-sm leading-relaxed">System-wide security auditing and vulnerability management performed continuously.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-[3rem]"></div>
              <div className="aspect-video bg-surface-container-high rounded-[3rem] overflow-hidden medical-glow relative z-10">
                <img 
                  alt="Clinical Interface" 
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000"
                  src="/images/clinical-interface.png" 
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
