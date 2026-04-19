"use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Login() {
  const [role, setRole] = useState<"patient" | "doctor">("patient");

  return (
    <div className="min-h-screen bg-background font-body text-on-surface overflow-x-hidden selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* TopNavBar (Restored from HTML) */}
      <nav className="fixed top-0 w-full z-50 glass-header flex justify-between items-center px-6 py-3 max-w-full shadow-sm">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold text-slate-900 font-headline tracking-tight hover:opacity-80 transition-opacity">
            Clinical Serenity
          </Link>
          <div className="hidden md:flex gap-6">
            <Link href="/" className="text-slate-600 font-medium hover:text-blue-500 transition-colors duration-200">Home</Link>
            <Link href="/find-doctor" className="text-slate-600 font-medium hover:text-blue-500 transition-colors duration-200">Find Doctors</Link>
            <Link href="/services" className="text-slate-600 font-medium hover:text-blue-500 transition-colors duration-200">Services</Link>
            <Link href="/about" className="text-slate-600 font-medium hover:text-blue-500 transition-colors duration-200">About</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-blue-600 font-semibold active:scale-95 duration-100 px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors">Patient Portal</button>
          <button className="bg-error text-on-error px-4 py-2 rounded-lg font-semibold active:scale-95 duration-100 hover:opacity-90 transition-opacity shadow-lg shadow-error/20">Emergency</button>
        </div>
      </nav>

      <main className="min-h-screen pt-20 pb-12 flex items-center justify-center px-4 md:px-0">
        <div className="w-full max-w-5xl flex flex-col md:flex-row bg-surface-container-lowest rounded-xl overflow-hidden medical-glow border border-outline-variant/5">
          
          {/* Branding/Illustration Section - Left Column */}
          <div className="hidden md:flex w-1/2 gradient-primary p-12 flex-col justify-between text-on-primary">
            <div>
              <h1 className="font-headline text-4xl font-extrabold tracking-tight mb-6">Welcome back to your Sanctuary.</h1>
              <p className="text-lg opacity-90 font-light leading-relaxed">
                Experience medical concierge services reimagined. We combine empathetic care with clinical precision to bring you the highest standard of health management.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/10">
                <div className="flex items-center gap-4 mb-3">
                  <span className="material-symbols-outlined text-secondary-fixed">verified_user</span>
                  <span className="font-headline font-semibold">Secure HIPAA Compliance</span>
                </div>
                <p className="text-sm opacity-80 leading-relaxed">Your medical data is encrypted with military-grade security protocols, ensuring privacy at every touchpoint.</p>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-widest opacity-60">
                <span>© 2024 Clinical Serenity SaaS</span>
                <span className="w-1 h-1 bg-white rounded-full"></span>
                <span>v.4.1.0</span>
              </div>
            </div>
          </div>

          {/* Login Form Section - Right Column */}
          <div className="w-full md:w-1/2 p-8 md:p-16 bg-surface-container-lowest">
            <div className="max-w-md mx-auto">
              <div className="mb-10 text-center md:text-left">
                <h2 className="font-headline text-3xl font-bold text-on-surface mb-2 tracking-tight">Login to Portal</h2>
                <p className="text-on-surface-variant font-medium text-sm">Please select your role and enter credentials.</p>
              </div>

              {/* Role Toggle */}
              <div className="flex bg-surface-container-low p-1 rounded-xl mb-8 relative">
                <button 
                  onClick={() => setRole("patient")}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 relative z-10 ${role === "patient" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container/50"}`}
                >
                  I am a Patient
                </button>
                <button 
                  onClick={() => setRole("doctor")}
                  className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all duration-300 relative z-10 ${role === "doctor" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:bg-surface-container/50"}`}
                >
                  I am a Doctor
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Email Address</label>
                  <div className="ghost-border bg-surface-container-low focus-within:bg-surface-container-lowest transition-all duration-300 px-1 py-2 flex items-center group">
                    <span className="material-symbols-outlined text-outline-variant mr-3 group-focus-within:text-primary transition-colors" style={{ fontSize: "20px" }}>mail</span>
                    <input 
                      className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline-variant outline-none font-medium" 
                      placeholder={role === "patient" ? "name@clinicalserenity.com" : "dr.name@clinicalserenity.com"} 
                      type="email"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Password</label>
                    <Link className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline" href="#">Forgot Password?</Link>
                  </div>
                  <div className="ghost-border bg-surface-container-low focus-within:bg-surface-container-lowest transition-all duration-300 px-1 py-2 flex items-center group">
                    <span className="material-symbols-outlined text-outline-variant mr-3 group-focus-within:text-primary transition-colors" style={{ fontSize: "20px" }}>lock</span>
                    <input 
                      className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline-variant outline-none font-medium" 
                      placeholder="••••••••" 
                      type="password"
                      required
                    />
                    <span className="material-symbols-outlined text-outline-variant cursor-pointer hover:text-on-surface transition-colors" style={{ fontSize: "20px" }}>visibility_off</span>
                  </div>
                </div>

                <button 
                  className="w-full py-4 gradient-primary text-on-primary rounded-lg font-black text-sm uppercase tracking-widest active:scale-[0.98] transition-all duration-100 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5" 
                  type="submit"
                >
                  Secure Login
                </button>
              </form>

              <div className="mt-10 pt-10 border-t border-outline-variant/10 text-center">
                <p className="text-on-surface-variant text-sm font-medium">
                  Don't have an account? 
                  <Link className="text-primary font-black hover:underline ml-1" href="#">Sign Up</Link>
                </p>
              </div>

              {/* Alternate Auth */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-all text-xs font-black uppercase tracking-tight border border-outline-variant/10 group active:scale-95">
                  <img 
                    alt="Google Logo" 
                    className="w-5 h-5 group-hover:scale-110 transition-transform" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDM9o6SGj2I2f_ayLACDsKd8FWLMN11y0yiRl-iHn6NDNV8mzet5jBgfwppKHl_2LOvkaqcVGR63Tx05OFF7w8DbBX8KjCef3LTJ19GkLOTJ2svW4czMo_VCMtGj7b_RS0zQsl_vCqQ9WCVo_XLa14UgDYPifySo-6I08Zdjp3pFAnxOy-wXQEpYINrW15y8TFnbY63zYyW1-9_SkSEnWW25StPtuzvw4nBBby9uHhEXErQx9qAKU7MoADIBxPl4AD4pm8HjMuVX_M"
                  />
                  Google
                </button>
                <button className="flex items-center justify-center gap-3 py-3 bg-surface-container-low rounded-lg hover:bg-surface-container transition-all text-xs font-black uppercase tracking-tight border border-outline-variant/10 group active:scale-95">
                  <span className="material-symbols-outlined text-on-surface text-xl group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>fingerprint</span>
                  Passkey
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
