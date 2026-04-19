"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  role: 'patient' | 'doctor';
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: role === 'patient' ? '/patient-dashboard' : '/doctor-dashboard', icon: 'dashboard' },
    { name: 'Appointments', href: '/book-appointment', icon: 'calendar_today' },
    { name: role === 'patient' ? 'Prescriptions' : 'Patients', href: role === 'patient' ? '/prescription-management' : '#', icon: role === 'patient' ? 'medication' : 'groups' },
    { name: 'Medical Records', href: '/medical-records', icon: 'description' },
    { name: 'Pharmacies', href: '/pharmacy-selection', icon: 'local_pharmacy' },
  ];

  const bottomItems = [
    { name: 'Reminders', href: '/reminders', icon: 'notifications_active' },
    { name: 'Profile', href: '/patient-profile', icon: 'account_circle' },
  ];

  return (
    <aside className="hidden md:flex h-screen w-64 bg-slate-50 dark:bg-slate-950 flex-col p-4 space-y-2 font-['Inter'] text-sm transition-all duration-200 ease-in-out border-r border-outline-variant/5">
      <div className="mb-8 px-2 py-4">
        <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white font-headline tracking-tight">
          Clinical Serenity
        </Link>
      </div>
      
      <nav className="flex flex-col space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out ${
                isActive 
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-sm' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant/10 space-y-1">
        {bottomItems.map((item) => (
          <Link 
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg transition-all"
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
        
        <div className="p-4 bg-primary/5 rounded-xl mt-4">
          <Link 
            href="/emergency"
            className="block w-full text-center py-2.5 px-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-lg text-xs active:scale-95 duration-100 shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all"
          >
            Schedule Emergency
          </Link>
        </div>
      </div>
    </aside>
  );
}
