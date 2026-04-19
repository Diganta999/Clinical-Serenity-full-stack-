"use client";

import { usePathname } from "next/navigation";

export default function DashboardHeader() {
  const pathname = usePathname();
  
  // Basic title mapping
  const titles: Record<string, string> = {
    '/patient-dashboard': 'Patient Dashboard',
    '/doctor-dashboard': 'Doctor Dashboard',
    '/prescription-management': 'Prescriptions',
    '/medical-records': 'Medical Records',
    '/book-appointment': 'Appointments',
    '/reminders': 'Settings',
    '/consultation': 'Video Consultation'
  };

  const title = titles[pathname] || 'Clinical Serenity';

  return (
    <header className="glass-header sticky top-0 z-40 w-full px-8 py-4 flex justify-between items-center border-b border-outline-variant/10">
      <div className="flex items-center gap-4">
        <div className="md:hidden text-primary">
          <span className="material-symbols-outlined cursor-pointer">menu</span>
        </div>
        <h1 className="text-xl md:text-2xl font-extrabold text-on-surface font-headline tracking-tight">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-full border-b-2 border-transparent focus-within:border-primary transition-all shadow-inner">
          <span className="material-symbols-outlined text-outline mr-2 text-sm">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-sm w-48 lg:w-64" placeholder="Search records..." type="text"/>
        </div>
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors text-xl p-1 rounded-full hover:bg-surface-container-low">
            notifications
          </button>
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-white shadow-sm ring-1 ring-outline-variant/10">
            <img 
              alt="User" 
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuuiUp5s0nd6-uAV6__HIq_QIdLTWtiGjwjr7JbDgxro0EjlFvtvpS4E2ma1PMzl5DCSyo-3Rk4h9-hukKrQoFvnWz_unTMYBUZuwcuk-oHSloMNd9NilvejT4uyua3u1vAks-u3eGrNySBLyfUc79Wyc-b_WcGTZguPYtR8E2HD8K7MoCvhZYfkP2vAZ1_yC6HwlXtO1SmOeRoHiuF8FeuEopYXGBg47njmEn89UXyJlsEktDYMxnZl5b17fskdpbVFeaFfV0pfA"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
