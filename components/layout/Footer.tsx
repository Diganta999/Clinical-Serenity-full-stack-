import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-lg font-black text-slate-800 dark:text-white mb-6">Clinical Serenity</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
              World-class digital healthcare management for providers and patients alike. Experience the sanctuary of modern medicine.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">share</span>
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">mail</span>
              </Link>
              <Link href="#" className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-all">
                <span className="material-symbols-outlined text-sm">public</span>
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-label text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/find-doctor" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Find Doctors</Link></li>
              <li><Link href="/services" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Our Services</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Health Blog</Link></li>
              <li><Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Pricing Plans</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Compliance</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/privacy" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">HIPAA Compliance</Link></li>
              <li><Link href="/emergency" className="text-slate-600 dark:text-slate-400 hover:text-blue-500 underline transition-all">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-label text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex gap-2 text-slate-600 dark:text-slate-400"><span className="material-symbols-outlined text-primary text-lg">call</span> +1 (555) 000-1234</li>
              <li className="flex gap-2 text-slate-600 dark:text-slate-400"><span className="material-symbols-outlined text-primary text-lg">location_on</span> 101 Medical Center Way, CA</li>
              <li className="flex gap-2 text-slate-600 dark:text-slate-400"><span className="material-symbols-outlined text-primary text-lg">schedule</span> 24/7 Emergency Support</li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['Inter'] text-xs uppercase tracking-widest text-slate-400">© 2024 Clinical Serenity SaaS. All rights reserved.</p>
          <div className="flex gap-8">
            <img alt="App Store" className="h-8 opacity-60 hover:opacity-100 transition-opacity" data-alt="Apple App Store download badge" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbr-Bf5PcXcReYzljFO2mB7iYmFaVwjDTk4WQXzbwUzEdLYuCp9guaI8P3oi0PcLgG8G9aC9CJbTnYeU-ZDQKrow06ERHn38gtY62_-4A2Z2-pVVM0ShD7G14cu7CX0_KJ_8RmZFGUmtuZtUWQ_3f-GqfsD81c2GJCeQsGjPjAM0pf9ubgdh9YQsM77hfYHTGxFbU-Pb6SFS4YuIUxipEhBOauCmGo5s2ClyzLInMAHlceKhOSyx5JjVHNYRJ5rkqiPUDfUDAzcm4"/>
            <img alt="Play Store" className="h-8 opacity-60 hover:opacity-100 transition-opacity" data-alt="Google Play Store download badge" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXSVtNHaBLpRp6Jn9496Fgc_SpEy7-BvKiov1ojExatZS7lUz8iYm2uFWdERzJCdcXnLjlmonwL_J9e9VQLZjhUp5wFOSNvwHVNBOygUt0owqEN026-A2OMqk2Pn6xjJiBnZ50eFtHHvyYx2JaNqPYgnlVgB-OgzaVenAz8yqMG2fJvh33yvSo1NebcPIiaye9pOUCZC2MElUF9j8YGojdsj-1qJyq6mY9HVvYzWlNZsuoWYkZRCf1ch6dDt4FbgODKp_Zi7J2RyI"/>
          </div>
        </div>
      </div>
    </footer>
  );
}
