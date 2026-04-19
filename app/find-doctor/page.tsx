"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function FindDoctor() {
  const doctors = [
    {
      name: "Dr. Sarah Jenkins",
      specialty: "Senior Cardiologist",
      experience: "12y Exp.",
      rating: "4.9",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTRht2UKvg2xf3OTzhceXAgIHMwV6vQx77bvRs0NvnjG0fdRDAXcW_YCipgYw83olA357JAm6UtSK-nmWocEo93Z0oh9jZoi59Xpmb5oBwkJ8SeuT_notPRc_FIZJt9tcvbesMGDjGIvgG1J1lgZOSKOb2I5FmOkzQOzscLN_CaTHuT7Br6qd3P4zK_nXBh1QeutQ3PbAIUNlTSrZ7BsEcQFmixLGbg-57OFcugz1KNbJ00284JS-1MGauy3yS8CiJ3IVsurFvLGw"
    },
    {
      name: "Dr. Marcus Thorne",
      specialty: "Neurosurgeon",
      experience: "15y Exp.",
      rating: "4.8",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoESayceLSTnN2lOsHHOil1BEKLtHQg_LSgTxARSPJsNsX_5Gg1jIbnfsCGBG22X-Qx1VkpK_oB1ql_6mWxbwAPVqH6-kj3vDkv63IIty50C1oY34ERFHbbmxGw8uFM_eG0zzkr2vlUkaVAbWNZwO-wRYr-QwMNi0TywcY-VrtqLPjcJWK0Gu0zTrrjtcBafq-2nk5FZa6EZHw5o5-i8zjYjOVaafKQ415IuJk2kf1Xwn9gHL-zSnzwi9QFV6MNwftCJircGFDKfE"
    },
    {
      name: "Dr. Elena Rodriguez",
      specialty: "Pediatric Specialist",
      experience: "8y Exp.",
      rating: "5.0",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDilFni0dBLqkOe9yO-gjVZlrBpowHzyndclRJ0Wswvjg8pvdlFf8V3k19HQjlXcCqfRQud2stkg4GRJIF1kAteo4DuiwLY0-WF2KoYJFaIXNlb_G_xaRJZIr-ZSGZN5eHnvvTx00fNYPKqMak6z9Z2J9mwCLrnco6bHCS7HdnqBEonux1cVbCKbmt9MhSRJsKg4shVtPYG5GIQwzuZpVQB-YySEfUT7ii3NMaSvnyzb-bNCelYTMkL5DFa5-gJS0Kgzg3hRb3R7cQ"
    },
    {
      name: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      experience: "20y Exp.",
      rating: "4.7",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRHyiQu03XO8V65r344qk9y6qkFEoVD3hDzHZFMQviIVg1UVsHQfe_oTN8k-06OTZXBB5Rk9-1b6jv5PYm7tgahLlO-JG8jDGZs6tArzum-UCalV_oruyrkK4JOoPnjleLLxFTUBzsHuB4_JeG32lnGz1weVEPmaTsCJJQQzIhx8Ug0cryr5VdFUkKtjcHUf3EjgUax1xKb4M9WMxm5wfT5byiz7dM7pJd1pHJM3kIk6w2VZCpO9JKgv_0RjnGKwBRwtNeUHzeeBU"
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-on-surface tracking-tighter mb-4">Find Your Specialist</h1>
          <p className="text-on-surface-variant max-w-2xl font-medium text-lg">Browse our network of world-class medical professionals committed to providing personalized, high-precision care.</p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-surface-container-low p-8 rounded-3xl border border-outline-variant/10 shadow-sm">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant mb-6">Search Filters</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase text-on-surface">Specialty</label>
                  <select className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary shadow-sm outline-none">
                    <option>All Specialties</option>
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Pediatrics</option>
                    <option>Orthopedics</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-black uppercase text-on-surface">Availability</label>
                  <div className="space-y-2">
                    {['Today', 'This Week', 'Available Online'].map(filter => (
                      <label key={filter} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary/20" />
                        <span className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">{filter}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button className="w-full bg-primary text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all">Apply Filters</button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-3xl text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xl font-black mb-4 relative z-10">Need Instant Help?</h3>
              <p className="text-sm opacity-90 mb-6 relative z-10">Connect with a general practitioner via video call in less than 5 minutes.</p>
              <button className="w-full bg-white text-primary py-3 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all relative z-10">Start Telehealth</button>
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {doctors.map((doctor, idx) => (
              <div key={idx} className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="flex gap-6 mb-6">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md ring-4 ring-primary/5">
                    <img alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={doctor.image} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-xl font-black text-on-surface tracking-tight">{doctor.name}</h3>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                        <span className="material-symbols-outlined text-amber-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="text-[10px] font-black text-amber-900">{doctor.rating}</span>
                      </div>
                    </div>
                    <p className="text-primary font-black text-[10px] uppercase tracking-widest mb-3">{doctor.specialty}</p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-surface-container text-[9px] font-black uppercase tracking-widest rounded-full">{doctor.experience}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-6 border-t border-outline-variant/5 flex gap-3">
                  <button className="flex-1 py-4 bg-surface-container-high text-on-surface font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-surface-container-highest transition-colors active:scale-95">View Profile</button>
                  <button className="flex-1 py-4 bg-primary text-white font-black text-[10px] uppercase tracking-widest rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/30 active:scale-95 transition-all">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
