"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 glass-header border-b border-outline-variant/10 shadow-sm bg-white/70 dark:bg-slate-950/70 transition-all duration-300">
      <div className="flex justify-between items-center px-6 py-3 max-w-7xl mx-auto font-['Plus_Jakarta_Sans'] tracking-tight">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white hover:opacity-80 transition-opacity">
            Clinical Serenity
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <Link 
              href="/" 
              className={`${pathname === '/' ? 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600' : 'text-slate-600 dark:text-slate-400 font-medium'} hover:text-blue-500 transition-colors duration-200`}
            >
              Home
            </Link>
            <Link 
              href="/find-doctor" 
              className={`${pathname === '/find-doctor' ? 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600' : 'text-slate-600 dark:text-slate-400 font-medium'} hover:text-blue-500 transition-colors duration-200`}
            >
              Find Doctors
            </Link>
            <Link 
              href="/services" 
              className={`${pathname === '/services' ? 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600' : 'text-slate-600 dark:text-slate-400 font-medium'} hover:text-blue-500 transition-colors duration-200`}
            >
              Services
            </Link>
            <Link 
              href="/about" 
              className={`${pathname === '/about' ? 'text-blue-600 dark:text-blue-400 font-semibold border-b-2 border-blue-600' : 'text-slate-600 dark:text-slate-400 font-medium'} hover:text-blue-500 transition-colors duration-200`}
            >
              About
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-outline text-sm">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-32" placeholder="Search..." type="text"/>
          </div>
          <div className="flex items-center gap-2">
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full active:scale-95 duration-100">notifications</button>
            <button className="material-symbols-outlined p-2 text-on-surface-variant hover:bg-surface-container transition-colors rounded-full active:scale-95 duration-100">settings</button>
          </div>
          <Link href="/login" className="hidden md:block px-5 py-2 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/5 active:scale-95 transition-all text-xs uppercase tracking-widest">
            Portal
          </Link>
          <Link href="/login" className="hidden md:block px-6 py-2.5 bg-primary text-on-primary font-black rounded-lg hover:shadow-lg shadow-primary/20 active:scale-95 transition-all text-xs uppercase tracking-widest">
            Login
          </Link>
          <Link 
            href="/emergency" 
            className="px-6 py-2.5 bg-gradient-to-br from-error to-red-800 text-white font-black rounded-lg hover:shadow-xl shadow-error/20 active:scale-95 transition-all text-xs uppercase tracking-widest text-center"
          >
            Emergency
          </Link>
        </div>
      </div>
    </nav>
  );
}
